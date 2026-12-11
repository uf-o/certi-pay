import webpush from 'web-push';
import { Pool, PoolClient } from 'pg';
import { getNeonEscrowPool } from './neonEscrowStore.js';

async function ensurePushSchema(db:Pool|PoolClient) {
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
}

export async function getP2PVapidPublicKey() {
  const db=getNeonEscrowPool(); await ensurePushSchema(db);
  const c=await db.connect();
  try {
    await c.query('BEGIN');
    const q=await c.query('SELECT public_key,private_key,subject FROM public.certified_p2p_push_config WHERE singleton_id=1 FOR UPDATE');
    let keys=q.rows[0];
    if(!keys) {
      const generated=webpush.generateVAPIDKeys();
      const subject=process.env.CERTI_PAY_PUSH_SUBJECT || 'https://monetic.ai.studio';
      const ins=await c.query('INSERT INTO public.certified_p2p_push_config(singleton_id,public_key,private_key,subject) VALUES(1,$1,$2,$3) ON CONFLICT(singleton_id) DO NOTHING RETURNING public_key,private_key,subject',[generated.publicKey,generated.privateKey,subject]);
      if(ins.rows[0]) keys=ins.rows[0];
      else { const again=await c.query('SELECT public_key,private_key,subject FROM public.certified_p2p_push_config WHERE singleton_id=1'); keys=again.rows[0]; }
    }
    await c.query('COMMIT');
    webpush.setVapidDetails(keys.subject,keys.public_key,keys.private_key);
    return keys.public_key as string;
  } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
}

export async function saveP2PPushSubscription(userId:string, subscription:any) {
  const db=getNeonEscrowPool(); await ensurePushSchema(db);
  const endpoint=String(subscription?.endpoint||'');
  const p256dh=String(subscription?.keys?.p256dh||'');
  const auth=String(subscription?.keys?.auth||'');
  if(!endpoint.startsWith('https://')||!p256dh||!auth) throw new Error('Abonnement de notification invalide.');
  await db.query(`INSERT INTO public.certified_p2p_push_subscriptions(user_id,endpoint,p256dh,auth)
    VALUES($1,$2,$3,$4) ON CONFLICT(endpoint) DO UPDATE SET user_id=EXCLUDED.user_id,p256dh=EXCLUDED.p256dh,auth=EXCLUDED.auth,updated_at=now()`,
    [userId,endpoint,p256dh,auth]);
  return {success:true};
}

export async function sendP2PPushToUser(userId:string,payload:{title:string;body:string;url?:string;tag?:string}) {
  const publicKey=await getP2PVapidPublicKey();
  const db=getNeonEscrowPool();
  const q=await db.query('SELECT id,endpoint,p256dh,auth FROM public.certified_p2p_push_subscriptions WHERE user_id=$1',[userId]);
  const result=await Promise.all(q.rows.map(async(row:any)=>{
    try {
      await webpush.sendNotification({endpoint:row.endpoint,keys:{p256dh:row.p256dh,auth:row.auth}},JSON.stringify({
        title:payload.title,body:payload.body,url:payload.url||'/app?module=pay&tab=p2p',tag:payload.tag||'certipay-p2p',icon:'/icon-192.png',badge:'/favicon.svg'
      }));
      return true;
    } catch(error:any) {
      if(error?.statusCode===404||error?.statusCode===410) await db.query('DELETE FROM public.certified_p2p_push_subscriptions WHERE id=$1',[row.id]);
      console.warn('[P2P Push] Delivery failed:',error?.statusCode||error?.message||error);
      return false;
    }
  }));
  return {sent:result.filter(Boolean).length,registered:result.length,publicKeyConfigured:Boolean(publicKey)};
}
