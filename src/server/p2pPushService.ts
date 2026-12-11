import { createCipheriv, createECDH, createHmac, createSign, generateKeyPairSync, randomBytes } from 'node:crypto';
import { Pool, PoolClient } from 'pg';
import { getNeonEscrowPool } from './neonEscrowStore.js';

type VapidConfig={public_key:string;private_key:string;subject:string};

let pushSchemaReady:Promise<void>|null=null;
async function ensurePushSchema(db:Pool|PoolClient) {
  if(pushSchemaReady){await pushSchemaReady;return;}
  pushSchemaReady=(async()=>{
  await db.query(`CREATE TABLE IF NOT EXISTS public.certified_p2p_push_config (
    singleton_id integer PRIMARY KEY DEFAULT 1 CHECK(singleton_id=1),
    public_key text NOT NULL, private_key text NOT NULL, subject text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`);
  await db.query(`CREATE TABLE IF NOT EXISTS public.certified_p2p_push_subscriptions (
    id bigserial PRIMARY KEY, user_id text NOT NULL, endpoint text NOT NULL UNIQUE,
    p256dh text NOT NULL, auth text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`);
  await db.query(`CREATE INDEX IF NOT EXISTS certified_p2p_push_user_idx ON public.certified_p2p_push_subscriptions(user_id)`);
  })().catch(error=>{pushSchemaReady=null;throw error;});
  await pushSchemaReady;
}

function generateVapidConfig() {
  const pair=generateKeyPairSync('ec',{namedCurve:'prime256v1'});
  const jwk=pair.privateKey.export({format:'jwk'});
  const publicKey=Buffer.concat([Buffer.from([4]),Buffer.from(jwk.x as string,'base64url'),Buffer.from(jwk.y as string,'base64url')]).toString('base64url');
  const privateKey=pair.privateKey.export({format:'pem',type:'pkcs8'}).toString();
  return {publicKey,privateKey};
}

async function getVapidConfig():Promise<VapidConfig> {
  const db=getNeonEscrowPool();await ensurePushSchema(db);const c=await db.connect();
  try {
    await c.query('BEGIN');
    const q=await c.query('SELECT public_key,private_key,subject FROM public.certified_p2p_push_config WHERE singleton_id=1 FOR UPDATE');
    let keys=q.rows[0];
    if(!keys) {
      const generated=generateVapidConfig();
      const subject=process.env.CERTI_PAY_PUSH_SUBJECT||'https://github.com/uf-o/certi-pay';
      const ins=await c.query('INSERT INTO public.certified_p2p_push_config(singleton_id,public_key,private_key,subject) VALUES(1,$1,$2,$3) ON CONFLICT(singleton_id) DO NOTHING RETURNING public_key,private_key,subject',[generated.publicKey,generated.privateKey,subject]);
      if(ins.rows[0])keys=ins.rows[0];
      else {const again=await c.query('SELECT public_key,private_key,subject FROM public.certified_p2p_push_config WHERE singleton_id=1');keys=again.rows[0];}
    }
    await c.query('COMMIT');return keys as VapidConfig;
  } catch(e) {await c.query('ROLLBACK');throw e;} finally {c.release();}
}

function vapidJwt(audience:string,config:VapidConfig) {
  const encode=(value:any)=>Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned=encode({typ:'JWT',alg:'ES256'})+'.'+encode({aud:audience,exp:Math.floor(Date.now()/1000)+12*60*60,sub:config.subject});
  const signer=createSign('SHA256');signer.update(unsigned);signer.end();
  const signature=signer.sign({key:config.private_key,dsaEncoding:'ieee-p1363'}).toString('base64url');
  return unsigned+'.'+signature;
}

function hkdfExpand(prk:Buffer,info:Buffer,length:number) {
  let output=Buffer.alloc(0),previous=Buffer.alloc(0),counter=1;
  while(output.length<length) {
    previous=createHmac('sha256',prk).update(Buffer.concat([previous,info,Buffer.from([counter])])).digest();
    output=Buffer.concat([output,previous]);counter++;
  }
  return output.subarray(0,length);
}

function encryptWebPush(subscription:{keys:{p256dh:string;auth:string}},payload:any) {
  const clientPublic=Buffer.from(subscription.keys.p256dh,'base64url');
  const authSecret=Buffer.from(subscription.keys.auth,'base64url');
  if(clientPublic.length!==65||authSecret.length===0)throw new Error('Clés de notification invalides.');
  const ecdh=createECDH('prime256v1');ecdh.generateKeys();
  const serverPublic=ecdh.getPublicKey();
  const sharedSecret=ecdh.computeSecret(clientPublic);
  const authPrk=createHmac('sha256',authSecret).update(sharedSecret).digest();
  const keyInfo=Buffer.concat([Buffer.from('WebPush: info\0','utf8'),clientPublic,serverPublic]);
  const inputKeyMaterial=hkdfExpand(authPrk,keyInfo,32);
  const salt=randomBytes(16);
  const prk=createHmac('sha256',salt).update(inputKeyMaterial).digest();
  const cek=hkdfExpand(prk,Buffer.from('Content-Encoding: aes128gcm\0','utf8'),16);
  const nonce=hkdfExpand(prk,Buffer.from('Content-Encoding: nonce\0','utf8'),12);
  const plaintext=Buffer.concat([Buffer.from(JSON.stringify(payload),'utf8'),Buffer.from([2])]);
  if(plaintext.length+16>4096)throw new Error('Notification trop volumineuse.');
  const cipher=createCipheriv('aes-128-gcm',cek,nonce);
  const ciphertext=Buffer.concat([cipher.update(plaintext),cipher.final(),cipher.getAuthTag()]);
  const header=Buffer.alloc(21);salt.copy(header,0);header.writeUInt32BE(4096,16);header[20]=serverPublic.length;
  return Buffer.concat([header,serverPublic,ciphertext]);
}

export async function getP2PVapidPublicKey() {
  const config=await getVapidConfig();return config.public_key;
}

function isTrustedPushEndpoint(endpoint:string) {
  try {const host=new URL(endpoint).hostname.toLowerCase();return host==='fcm.googleapis.com'||host==='web.push.apple.com'||host==='push.services.mozilla.com'||host.endsWith('.push.services.mozilla.com')||host.endsWith('.notify.windows.com');}catch{return false;}
}

export async function saveP2PPushSubscription(userId:string,subscription:any) {
  const db=getNeonEscrowPool();await ensurePushSchema(db);
  const endpoint=String(subscription?.endpoint||''),p256dh=String(subscription?.keys?.p256dh||''),auth=String(subscription?.keys?.auth||'');
  if(!endpoint.startsWith('https://')||!isTrustedPushEndpoint(endpoint)||!p256dh||!auth)throw new Error('Abonnement de notification invalide.');
  const saved=await db.query(`INSERT INTO public.certified_p2p_push_subscriptions(user_id,endpoint,p256dh,auth)
    VALUES($1,$2,$3,$4) ON CONFLICT(endpoint) DO UPDATE SET p256dh=EXCLUDED.p256dh,auth=EXCLUDED.auth,updated_at=now()
    WHERE public.certified_p2p_push_subscriptions.user_id=EXCLUDED.user_id RETURNING id`,[userId,endpoint,p256dh,auth]);
  if(!saved.rows.length)throw new Error('Cet abonnement de notification appartient déjà à un autre compte.');
  return {success:true};
}

export async function sendP2PPushToUser(userId:string,payload:{title:string;body:string;url?:string;tag?:string}) {
  const config=await getVapidConfig(),db=getNeonEscrowPool();
  const q=await db.query('SELECT id,endpoint,p256dh,auth FROM public.certified_p2p_push_subscriptions WHERE user_id=$1',[userId]);
  const results=await Promise.all(q.rows.map(async(row:any)=>{
    try {
      const endpoint=new URL(row.endpoint),body=encryptWebPush({keys:{p256dh:row.p256dh,auth:row.auth}},{title:payload.title,body:payload.body,url:payload.url||'/app?module=pay&tab=p2p',tag:payload.tag||'certipay-p2p',icon:'/icon-192.png',badge:'/favicon.svg'});
      const authorization=vapidJwt(endpoint.origin,config);
      const response=await fetch(endpoint.toString(),{method:'POST',redirect:'error',headers:{Authorization:'vapid t='+authorization+', k='+config.public_key,'Content-Type':'application/octet-stream','Content-Encoding':'aes128gcm','TTL':'60','Urgency':'normal'},body,signal:AbortSignal.timeout(10000)});
      if(response.status===404||response.status===410){await db.query('DELETE FROM public.certified_p2p_push_subscriptions WHERE id=$1',[row.id]);return false;}
      if(!response.ok)throw new Error('Push endpoint returned '+response.status);
      return true;
    } catch(error:any) {
      console.warn('[P2P Push] Delivery failed:',error?.message||error);return false;
    }
  }));
  return {sent:results.filter(Boolean).length,registered:results.length,publicKeyConfigured:Boolean(config.public_key)};
}
