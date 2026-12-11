import { Pool, PoolClient } from 'pg';
import { randomUUID, createHash } from 'node:crypto';

type OrderStatus='OPEN'|'MATCHED'|'DISPUTED'|'COMPLETED'|'CANCELLED';
type Decision='release'|'refund';
let pool: Pool | null = null;
const requirePool=()=>{if(!process.env.DATABASE_URL)throw new Error('DATABASE_URL Neon est obligatoire pour le séquestre.');if(!pool)pool=new Pool({connectionString:process.env.DATABASE_URL,max:4,idleTimeoutMillis:10000,connectionTimeoutMillis:10000,ssl:{rejectUnauthorized:true}});return pool;};
const ensureSchema=async(db:Pool|PoolClient)=>{
 await db.query(`CREATE TABLE IF NOT EXISTS public.certified_escrow_orders(
 id text PRIMARY KEY,seller_id text NOT NULL,seller_name text NOT NULL,seller_code text NOT NULL,buyer_id text,buyer_name text,buyer_code text,
 currency_code text NOT NULL,app_amount_minor bigint NOT NULL CHECK(app_amount_minor>0),app_amount numeric(20,6) NOT NULL,
 mobile_amount_xaf bigint NOT NULL CHECK(mobile_amount_xaf>0),provider text NOT NULL CHECK(provider IN('MTN_MOMO','ORANGE_MONEY')),
 seller_phone text NOT NULL,seller_account_name text NOT NULL,status text NOT NULL CHECK(status IN('OPEN','MATCHED','DISPUTED','COMPLETED','CANCELLED')),
 buyer_paid_confirmed boolean NOT NULL DEFAULT false,seller_received_confirmed boolean NOT NULL DEFAULT false,
 expires_at timestamptz NOT NULL,created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),dispute_reason text,closed_at timestamptz)`);
 await db.query(`CREATE INDEX IF NOT EXISTS certified_escrow_orders_status_expiry_idx ON public.certified_escrow_orders(status,expires_at)`);
 await db.query(`CREATE TABLE IF NOT EXISTS public.certified_escrow_accounts(currency_code text PRIMARY KEY,account_code text NOT NULL DEFAULT 'CERTI-PAY-ESCROW',account_name text NOT NULL DEFAULT 'CERTI-PAY ESCROW',balance_minor bigint NOT NULL DEFAULT 0 CHECK(balance_minor>=0),updated_at timestamptz NOT NULL DEFAULT now())`);
 await db.query(`ALTER TABLE public.certified_escrow_accounts ADD COLUMN IF NOT EXISTS account_code text NOT NULL DEFAULT 'CERTI-PAY-ESCROW'`);
 await db.query(`ALTER TABLE public.certified_escrow_accounts ADD COLUMN IF NOT EXISTS account_name text NOT NULL DEFAULT 'CERTI-PAY ESCROW'`);
 await db.query(`CREATE TABLE IF NOT EXISTS public.certified_escrow_ledger(id bigserial PRIMARY KEY,order_id text NOT NULL,entry_type text NOT NULL CHECK(entry_type IN('RESERVE','RELEASE','REFUND','DISPUTE','EXPIRE')),currency_code text NOT NULL,amount_minor bigint NOT NULL,actor_user_id text,details jsonb NOT NULL DEFAULT '{}'::jsonb,created_at timestamptz NOT NULL DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS public.certified_escrow_sms_references(reference text PRIMARY KEY,order_id text NOT NULL,created_at timestamptz NOT NULL DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS public.certified_escrow_proofs(id text PRIMARY KEY,order_id text NOT NULL REFERENCES public.certified_escrow_orders(id),uploaded_by text NOT NULL,file_name text NOT NULL,mime_type text NOT NULL,content bytea NOT NULL,sha256 text NOT NULL,transaction_reference text,note text,created_at timestamptz NOT NULL DEFAULT now())`);
};
async function lockState(client:PoolClient):Promise<any>{
 const r=await client.query('SELECT state FROM public.certified_financial_state WHERE singleton_id=1 FOR UPDATE');
 if(!r.rows.length||!r.rows[0].state)throw new Error('État financier Neon indisponible.');
 return r.rows[0].state;
}
function adjustState(state:any,userId:string,currency:string,delta:number){
 const balances=Array.isArray(state.balances)?state.balances:[];
 let row=balances.find((b:any)=>b.userId===userId);
 if(!row){if(delta<0)throw new Error('Portefeuille introuvable.');row={userId,balances:{}};balances.push(row);}
 row.balances=row.balances||{};
 const current=Number(row.balances[currency]||0),next=current+delta;
 if(!Number.isSafeInteger(next)||next<0)throw new Error('Solde disponible insuffisant ou montant invalide.');
 row.balances[currency]=next;state.balances=balances;return next;
}
async function saveState(client:PoolClient,state:any,actor:string,event:string,orderId:string,payload:any){
 const r=await client.query(`UPDATE public.certified_financial_state SET state=$1::jsonb,revision=revision+1,updated_at=now() WHERE singleton_id=1 RETURNING revision`,[JSON.stringify(state)]);
 const revision=Number(r.rows[0]?.revision||0);
 await client.query(`INSERT INTO public.certified_sync_events(revision,event_type,actor_user_id,entity_type,entity_id,payload) VALUES($1,$2,$3,'escrow_order',$4,$5::jsonb)`,[revision,event,actor,orderId,JSON.stringify(payload)]);
}
async function accountDelta(client:PoolClient,currency:string,delta:number){
 if(delta>=0){
  await client.query(`INSERT INTO public.certified_escrow_accounts(account_code,account_name,currency_code,balance_minor) VALUES('CERTI-PAY-ESCROW','CERTI-PAY ESCROW',$1,$2) ON CONFLICT(currency_code) DO UPDATE SET balance_minor=public.certified_escrow_accounts.balance_minor+$2,updated_at=now()`,[currency,delta]);
 }else{
  const upd=await client.query(`UPDATE public.certified_escrow_accounts SET balance_minor=balance_minor+$2,updated_at=now() WHERE currency_code=$1 AND balance_minor+$2>=0 RETURNING balance_minor`,[currency,delta]);
  if(!upd.rows.length)throw new Error('Solde du compte technique escrow incohérent.');
 }
}
function publicOrder(row:any,includePhone=false){return {id:row.id,seller_id:row.seller_id,seller_name:row.seller_name,seller_code:row.seller_code,buyer_id:row.buyer_id,buyer_name:row.buyer_name,buyer_code:row.buyer_code,currency_code:row.currency_code,app_amount:Number(row.app_amount),mobile_amount_xaf:Number(row.mobile_amount_xaf),provider:row.provider,status:row.status,buyer_paid_confirmed:row.buyer_paid_confirmed,seller_received_confirmed:row.seller_received_confirmed,expires_at:row.expires_at,created_at:row.created_at,dispute_reason:row.dispute_reason,...(includePhone?{seller_phone:row.seller_phone,seller_account_name:row.seller_account_name}:{})};}

export class NeonEscrowStore{
 static async createOrder(p:{sellerId:string;sellerName:string;sellerCode:string;currency:string;amountMinor:number;amount:number;mobileAmountXaf:number;provider:string;phone:string;accountName:string;durationMinutes:number}){
  const db=requirePool();await ensureSchema(db);const c=await db.connect();const id='esc_'+randomUUID();
  try{await c.query('BEGIN');const state=await lockState(c);adjustState(state,p.sellerId,p.currency,-p.amountMinor);await accountDelta(c,p.currency,p.amountMinor);
   const ins=await c.query(`INSERT INTO public.certified_escrow_orders(id,seller_id,seller_name,seller_code,currency_code,app_amount_minor,app_amount,mobile_amount_xaf,provider,seller_phone,seller_account_name,status,expires_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'OPEN',now()+($12::text||' minutes')::interval) RETURNING *`,[id,p.sellerId,p.sellerName,p.sellerCode,p.currency,p.amountMinor,p.amount,p.mobileAmountXaf,p.provider,p.phone,p.accountName,p.durationMinutes]);
   await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'RESERVE',$2,$3,$4,$5::jsonb)`,[id,p.currency,p.amountMinor,p.sellerId,JSON.stringify({provider:p.provider,mobile_amount_xaf:p.mobileAmountXaf,from:'USER_WALLET',to:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW'})]);
   await saveState(c,state,p.sellerId,'escrow_reserved',id,{currency:p.currency,amount_minor:p.amountMinor});await c.query('COMMIT');return publicOrder(ins.rows[0]);
  }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 static async expireOrders(){
  const db=requirePool();await ensureSchema(db);const c=await db.connect();const expiredMatched:any[]=[];
  try{await c.query('BEGIN');const due=await c.query(`SELECT * FROM public.certified_escrow_orders WHERE status IN('OPEN','MATCHED') AND expires_at<=now() FOR UPDATE`);
   for(const o of due.rows){if(o.status==='OPEN'){const state=await lockState(c);adjustState(state,o.seller_id,o.currency_code,Number(o.app_amount_minor));await accountDelta(c,o.currency_code,-Number(o.app_amount_minor));await c.query(`UPDATE public.certified_escrow_orders SET status='CANCELLED',updated_at=now(),closed_at=now() WHERE id=$1`,[o.id]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,details) VALUES($1,'EXPIRE',$2,$3,$4::jsonb)`,[o.id,o.currency_code,o.app_amount_minor,JSON.stringify({reason:'unmatched_timeout',from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:o.seller_id})]);await saveState(c,state,'system','escrow_expired_refunded',o.id,{reason:'unmatched_timeout',from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:o.seller_id});}
   else{expiredMatched.push({id:o.id,seller_id:o.seller_id,buyer_id:o.buyer_id});await c.query(`UPDATE public.certified_escrow_orders SET status='DISPUTED',dispute_reason='Délai dépassé après acceptation; fonds conservés en séquestre.',updated_at=now() WHERE id=$1`,[o.id]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,details) VALUES($1,'DISPUTE',$2,$3,'{"reason":"matched_timeout"}')`,[o.id,o.currency_code,o.app_amount_minor]);}}
   await c.query('COMMIT');return expiredMatched;
  }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 static async listOrders(userId:string){await this.expireOrders();const r=await requirePool().query(`SELECT * FROM public.certified_escrow_orders WHERE status='OPEN' OR seller_id=$1 OR buyer_id=$1 ORDER BY created_at DESC LIMIT 100`,[userId]);return r.rows.map((o:any)=>publicOrder(o));}
 static async getOrder(id:string,userId:string,admin=false){await this.expireOrders();const db=requirePool();const r=await db.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1',[id]);const o=r.rows[0];if(!o)return null;const participant=[o.seller_id,o.buyer_id].includes(userId);if(!participant&&o.status!=='OPEN'&&!admin)return null;const proofs=(participant||admin)?await db.query('SELECT id,uploaded_by,file_name,mime_type,sha256,transaction_reference,note,created_at,encode(content,\'base64\') AS data_base64 FROM public.certified_escrow_proofs WHERE order_id=$1 ORDER BY created_at',[id]):{rows:[]};return {...publicOrder(o,admin||o.buyer_id===userId),proofs:proofs.rows};}
 static async joinOrder(id:string,buyerId:string,buyerName:string,buyerCode:string){await this.expireOrders();const r=await requirePool().query(`UPDATE public.certified_escrow_orders SET buyer_id=$2,buyer_name=$3,buyer_code=$4,status='MATCHED',updated_at=now() WHERE id=$1 AND status='OPEN' AND seller_id<>$2 AND expires_at>now() RETURNING *`,[id,buyerId,buyerName,buyerCode]);if(!r.rows.length)throw new Error('Ordre indisponible, expiré ou déjà accepté.');return publicOrder(r.rows[0],true);}
 static async addProof(p:{orderId:string;userId:string;fileName:string;mimeType:string;dataBase64:string;transactionReference:string;note:string}){
  const db=requirePool();await ensureSchema(db);const clean=p.dataBase64.replace(/^data:[^;]+;base64,/,'');const content=Buffer.from(clean,'base64');
  const reference=String(p.transactionReference||'').trim().toUpperCase().replace(/\s+/g,'');
  if(!reference)throw new Error('La référence du SMS Mobile Money est obligatoire.');
  if(!content.length||content.length>5*1024*1024)throw new Error('La preuve doit faire moins de 5 Mo.');
  if(!['image/jpeg','image/png','image/webp','application/pdf'].includes(p.mimeType))throw new Error('Format accepté : JPG, PNG, WEBP ou PDF.');
  const id='prf_'+randomUUID(),hash=createHash('sha256').update(content).digest('hex'),c=await db.connect();
  try{
   await c.query('BEGIN');
   const order=await c.query(`SELECT 1 FROM public.certified_escrow_orders WHERE id=$1 AND status IN('MATCHED','DISPUTED') AND (seller_id=$2 OR buyer_id=$2) FOR UPDATE`,[p.orderId,p.userId]);
   if(!order.rows.length)throw new Error('Ordre non accessible.');
   try{await c.query('INSERT INTO public.certified_escrow_sms_references(reference,order_id) VALUES($1,$2)',[reference,p.orderId]);}
   catch(error:any){if(error?.code==='23505')throw new Error('Cette référence Mobile Money a déjà été utilisée.');throw error;}
   await c.query(`INSERT INTO public.certified_escrow_proofs(id,order_id,uploaded_by,file_name,mime_type,content,sha256,transaction_reference,note) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[id,p.orderId,p.userId,p.fileName,p.mimeType,content,hash,reference,p.note]);
   await c.query('COMMIT');return {id,sha256:hash,file_name:p.fileName,mime_type:p.mimeType,transaction_reference:reference};
  }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 static async confirmSide(id:string,userId:string){
  await this.expireOrders();const db=requirePool(),c=await db.connect();
  try{await c.query('BEGIN');const q=await c.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1 FOR UPDATE',[id]);const o=q.rows[0];if(!o||o.status!=='MATCHED')throw new Error('Ordre non confirmable.');if(![o.seller_id,o.buyer_id].includes(userId))throw new Error('Accès refusé.');
   if(userId===o.buyer_id){const p=await c.query('SELECT 1 FROM public.certified_escrow_proofs WHERE order_id=$1 AND uploaded_by=$2 LIMIT 1',[id,userId]);if(!p.rows.length)throw new Error('Ajoutez une preuve Mobile Money avant de confirmer l’envoi.');await c.query('UPDATE public.certified_escrow_orders SET buyer_paid_confirmed=true,updated_at=now() WHERE id=$1',[id]);}
   else await c.query('UPDATE public.certified_escrow_orders SET seller_received_confirmed=true,updated_at=now() WHERE id=$1',[id]);
   const latest=await c.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1',[id]);const n=latest.rows[0];
   if(n.buyer_paid_confirmed&&n.seller_received_confirmed){const state=await lockState(c);adjustState(state,n.buyer_id,n.currency_code,Number(n.app_amount_minor));await accountDelta(c,n.currency_code,-Number(n.app_amount_minor));await c.query(`UPDATE public.certified_escrow_orders SET status='COMPLETED',updated_at=now(),closed_at=now() WHERE id=$1`,[id]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'RELEASE',$2,$3,$4,$5::jsonb)`,[id,n.currency_code,n.app_amount_minor,userId,JSON.stringify({reason:'mutual_confirmation',from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:n.buyer_id})]);await saveState(c,state,userId,'escrow_released',id,{beneficiary:n.buyer_id,amount_minor:n.app_amount_minor});}
   await c.query('COMMIT');const done=await db.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1',[id]);return {order:publicOrder(done.rows[0]),released:done.rows[0].status==='COMPLETED'};
  }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
 }
 static async dispute(id:string,userId:string,reason:string){const db=requirePool(),c=await db.connect();try{await c.query('BEGIN');const q=await c.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1 FOR UPDATE',[id]);const o=q.rows[0];if(!o||!['MATCHED','DISPUTED'].includes(o.status)||![o.seller_id,o.buyer_id].includes(userId))throw new Error('Impossible d’ouvrir le litige.');const r=await c.query(`UPDATE public.certified_escrow_orders SET status='DISPUTED',dispute_reason=$3,updated_at=now() WHERE id=$1 RETURNING *`,[id,userId,reason]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'DISPUTE',$2,$3,$4,$5::jsonb)`,[id,o.currency_code,o.app_amount_minor,userId,JSON.stringify({reason})]);await c.query('COMMIT');return publicOrder(r.rows[0]);}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
 static async cancelOpenOrder(id:string,userId:string){const db=requirePool(),c=await db.connect();try{await c.query('BEGIN');const q=await c.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1 FOR UPDATE',[id]);const o=q.rows[0];if(!o||o.seller_id!==userId||o.status!=='OPEN')throw new Error('Seul le créateur peut annuler un ordre encore non accepté.');const state=await lockState(c);adjustState(state,userId,o.currency_code,Number(o.app_amount_minor));await accountDelta(c,o.currency_code,-Number(o.app_amount_minor));await c.query(`UPDATE public.certified_escrow_orders SET status='CANCELLED',updated_at=now(),closed_at=now() WHERE id=$1`,[id]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'REFUND',$2,$3,$4,$5::jsonb)`,[id,o.currency_code,o.app_amount_minor,userId,JSON.stringify({from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:userId})]);await saveState(c,state,userId,'escrow_cancelled_refunded',id,{amount_minor:o.app_amount_minor,from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:userId});await c.query('COMMIT');return publicOrder({...o,status:'CANCELLED'});}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
 static async resolveDispute(id:string,adminId:string,decision:Decision){const db=requirePool(),c=await db.connect();try{await c.query('BEGIN');const q=await c.query('SELECT * FROM public.certified_escrow_orders WHERE id=$1 FOR UPDATE',[id]);const o=q.rows[0];if(!o||o.status!=='DISPUTED')throw new Error('Aucun litige actif.');const state=await lockState(c);const beneficiary=decision==='release'?o.buyer_id:o.seller_id;if(!beneficiary)throw new Error('Bénéficiaire introuvable.');adjustState(state,beneficiary,o.currency_code,Number(o.app_amount_minor));await accountDelta(c,o.currency_code,-Number(o.app_amount_minor));const status=decision==='release'?'COMPLETED':'CANCELLED';await c.query('UPDATE public.certified_escrow_orders SET status=$2,updated_at=now(),closed_at=now() WHERE id=$1',[id,status]);await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,$2,$3,$4,$5,$6::jsonb)`,[id,decision==='release'?'RELEASE':'REFUND',o.currency_code,o.app_amount_minor,adminId,JSON.stringify({admin_resolution:true,from:'CERTI-PAY-ESCROW',escrow_account_name:'CERTI-PAY ESCROW',to:beneficiary})]);await saveState(c,state,adminId,'escrow_dispute_resolved',id,{decision,beneficiary});await c.query('COMMIT');return {order:publicOrder({...o,status}),decision};}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
}

// Shared primitives for the P2P offer marketplace; financial writes remain on the same Neon pool and ledger.
export const ensureNeonEscrowSchema = ensureSchema;
export const getNeonEscrowPool = requirePool;
export const getNeonEscrowState = lockState;
export const adjustNeonEscrowState = adjustState;
export const changeNeonEscrowAccount = accountDelta;
export const saveNeonEscrowState = saveState;
