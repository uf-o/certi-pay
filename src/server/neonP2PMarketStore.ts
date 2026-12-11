import { randomUUID } from 'node:crypto';
import { Pool, PoolClient } from 'pg';
import { ensureNeonEscrowSchema, getNeonEscrowPool, getNeonEscrowState, adjustNeonEscrowState, changeNeonEscrowAccount, saveNeonEscrowState } from './neonEscrowStore.js';

export type P2PDirection = 'SELL_CERTI' | 'BUY_CERTI';
export type P2PProvider = 'MTN_MOMO' | 'ORANGE_MONEY';

let marketSchemaReady:Promise<void>|null=null;
async function ensureMarketSchema(db: Pool | PoolClient) {
  if(marketSchemaReady){await marketSchemaReady;return;}
  marketSchemaReady=(async()=>{
  await ensureNeonEscrowSchema(db);
  await db.query(`CREATE TABLE IF NOT EXISTS public.certified_p2p_offers (
    id text PRIMARY KEY, owner_id text NOT NULL, owner_name text NOT NULL, owner_code text NOT NULL,
    direction text NOT NULL CHECK(direction IN ('SELL_CERTI','BUY_CERTI')),
    offer_format text NOT NULL CHECK(offer_format IN ('SINGLE','LONG_TERM')),
    currency_code text NOT NULL, currency_decimals integer NOT NULL DEFAULT 0, total_minor bigint NOT NULL CHECK(total_minor > 0),
    total_amount numeric(20,6) NOT NULL, remaining_minor bigint NOT NULL CHECK(remaining_minor >= 0),
    reserved_remaining_minor bigint NOT NULL DEFAULT 0 CHECK(reserved_remaining_minor >= 0),
    mobile_total_xaf bigint NOT NULL CHECK(mobile_total_xaf > 0), min_tranche_minor bigint NOT NULL CHECK(min_tranche_minor > 0),
    max_tranche_minor bigint NOT NULL CHECK(max_tranche_minor >= min_tranche_minor), providers text[] NOT NULL, mobile_phone text NOT NULL,
    mobile_account_name text NOT NULL, duration_minutes integer NOT NULL DEFAULT 30,
    reserve_mode text NOT NULL CHECK(reserve_mode IN ('ADVANCE','PER_REQUEST')),
    status text NOT NULL DEFAULT 'OPEN' CHECK(status IN ('OPEN','CLOSED')),
    created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
  )`);
  await db.query(`ALTER TABLE public.certified_p2p_offers ADD COLUMN IF NOT EXISTS currency_decimals integer NOT NULL DEFAULT 0`);
  await db.query(`CREATE INDEX IF NOT EXISTS certified_p2p_offers_open_idx ON public.certified_p2p_offers(status,created_at DESC)`);
  await db.query(`CREATE TABLE IF NOT EXISTS public.certified_p2p_offer_requests (
    id text PRIMARY KEY, offer_id text NOT NULL REFERENCES public.certified_p2p_offers(id),
    requester_id text NOT NULL, requester_name text NOT NULL, requester_code text NOT NULL,
    amount_minor bigint NOT NULL CHECK(amount_minor > 0), app_amount numeric(20,6) NOT NULL,
    mobile_amount_xaf bigint NOT NULL CHECK(mobile_amount_xaf > 0),
    provider text NOT NULL CHECK(provider IN ('MTN_MOMO','ORANGE_MONEY')),
    mobile_phone text, mobile_account_name text, status text NOT NULL DEFAULT 'PENDING'
      CHECK(status IN ('PENDING','ACCEPTED','DECLINED','CANCELLED')),
    order_id text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
  )`);
  await db.query(`CREATE TABLE IF NOT EXISTS public.certified_p2p_offer_allocations (
    order_id text PRIMARY KEY, offer_id text NOT NULL, request_id text NOT NULL,
    amount_minor bigint NOT NULL CHECK(amount_minor > 0), created_at timestamptz NOT NULL DEFAULT now()
  )`);
  await db.query(`CREATE INDEX IF NOT EXISTS certified_p2p_requests_offer_idx ON public.certified_p2p_offer_requests(offer_id,status,created_at DESC)`);
  })().catch(error=>{marketSchemaReady=null;throw error;});
  await marketSchemaReady;
}

export class NeonP2PMarketStore {
  static async createOffer(p: {ownerId:string;ownerName:string;ownerCode:string;direction:P2PDirection;format:'SINGLE'|'LONG_TERM';currency:string;currencyDecimals:number;totalMinor:number;totalAmount:number;mobileTotalXaf:number;minMinor:number;maxMinor:number;providers:P2PProvider[];phone:string;accountName:string;durationMinutes:number;reserveMode:'ADVANCE'|'PER_REQUEST'}) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db); const c=await db.connect(); const id='p2p_'+randomUUID();
    try {
      await c.query('BEGIN'); let reserved=0;
      if(p.direction==='SELL_CERTI' && p.reserveMode==='ADVANCE') {
        const state=await getNeonEscrowState(c); adjustNeonEscrowState(state,p.ownerId,p.currency,-p.totalMinor);
        await changeNeonEscrowAccount(c,p.currency,p.totalMinor);
        await saveNeonEscrowState(c,state,p.ownerId,'p2p_offer_reserved',id,{currency:p.currency,amount_minor:p.totalMinor}); reserved=p.totalMinor;
      }
      const q=await c.query(`INSERT INTO public.certified_p2p_offers
        (id,owner_id,owner_name,owner_code,direction,offer_format,currency_code,currency_decimals,total_minor,total_amount,remaining_minor,reserved_remaining_minor,mobile_total_xaf,min_tranche_minor,max_tranche_minor,providers,mobile_phone,mobile_account_name,duration_minutes,reserve_mode)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$9,$11,$12,$13,$14,$15,$16,$17,$18,$19) RETURNING *`,
        [id,p.ownerId,p.ownerName,p.ownerCode,p.direction,p.format,p.currency,p.currencyDecimals,p.totalMinor,p.totalAmount,reserved,p.mobileTotalXaf,p.minMinor,p.maxMinor,p.providers,p.phone,p.accountName,p.durationMinutes,p.reserveMode]);
      if(reserved) await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'RESERVE',$2,$3,$4,$5::jsonb)`,
        [id,p.currency,reserved,p.ownerId,JSON.stringify({from:'USER_WALLET',to:'CERTI-PAY-ESCROW',kind:'LONG_TERM_OFFER'})]);
      await c.query('COMMIT'); return q.rows[0];
    } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
  }

  static async listOffers(userId:string) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db);
    const q=await db.query(`SELECT o.id,o.owner_id,o.owner_name,o.owner_code,o.direction,o.offer_format,o.currency_code,o.currency_decimals,o.total_minor,o.total_amount,o.remaining_minor,o.mobile_total_xaf,o.min_tranche_minor,o.max_tranche_minor,o.providers,o.duration_minutes,o.reserve_mode,o.created_at,
      (SELECT COUNT(*)::int FROM public.certified_escrow_orders x WHERE x.status='COMPLETED' AND (x.seller_id=o.owner_id OR x.buyer_id=o.owner_id)) AS completed_trades,
      (SELECT COUNT(*)::int FROM public.certified_escrow_orders x WHERE x.seller_id=o.owner_id OR x.buyer_id=o.owner_id) AS total_trades
      FROM public.certified_p2p_offers o WHERE o.status='OPEN' AND o.remaining_minor>0
      ORDER BY (o.owner_id=$1) DESC,o.created_at DESC LIMIT 150`,[userId]); return q.rows;
  }

  static async requestOffer(p:{offerId:string;requesterId:string;requesterName:string;requesterCode:string;amountMinor:number;amount:number;provider:P2PProvider;phone?:string;accountName?:string}) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db); const c=await db.connect(); const id='req_'+randomUUID();
    try {
      await c.query('BEGIN'); const q=await c.query("SELECT * FROM public.certified_p2p_offers WHERE id=$1 AND status='OPEN' FOR UPDATE",[p.offerId]); const o=q.rows[0];
      if(!o || o.owner_id===p.requesterId) throw new Error('Cette offre n’est plus disponible.');
      if(!Number.isSafeInteger(p.amountMinor)||p.amountMinor<=0||!Number.isFinite(p.amount)||p.amount<=0)throw new Error('Montant demandé invalide.');
      if(!o.providers.includes(p.provider)) throw new Error('Ce réseau Mobile Money n’est pas proposé.');
      if(p.amountMinor<Number(o.min_tranche_minor)||p.amountMinor>Number(o.max_tranche_minor)||p.amountMinor>Number(o.remaining_minor)) throw new Error('Le montant demandé est hors des limites de cette offre.');
      if(o.direction==='BUY_CERTI' && (!p.phone || !p.accountName)) throw new Error('Indiquez le numéro et le nom du compte Mobile Money qui recevra le paiement.');
      const mobileAmount=Math.max(1,Math.round(Number(o.mobile_total_xaf)*p.amountMinor/Number(o.total_minor)));
      const ins=await c.query(`INSERT INTO public.certified_p2p_offer_requests(id,offer_id,requester_id,requester_name,requester_code,amount_minor,app_amount,mobile_amount_xaf,provider,mobile_phone,mobile_account_name)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
        [id,o.id,p.requesterId,p.requesterName,p.requesterCode,p.amountMinor,p.amount,mobileAmount,p.provider,p.phone||null,p.accountName||null]);
      await c.query('COMMIT'); return {request:ins.rows[0],owner_id:o.owner_id,owner_name:o.owner_name,offer:o};
    } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
  }

  static async listRequests(userId:string) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db);
    const q=await db.query(`SELECT r.id,r.offer_id,r.requester_id,r.requester_name,r.requester_code,r.amount_minor,r.app_amount,r.mobile_amount_xaf,r.provider,r.status AS request_status,r.order_id,r.created_at,
      o.owner_id,o.owner_name,o.direction,o.currency_code,o.offer_format
      FROM public.certified_p2p_offer_requests r JOIN public.certified_p2p_offers o ON o.id=r.offer_id
      WHERE o.owner_id=$1 OR r.requester_id=$1 ORDER BY r.created_at DESC LIMIT 150`,[userId]); return q.rows;
  }

  static async acceptRequest(requestId:string, ownerId:string) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db); const c=await db.connect(); const orderId='esc_'+randomUUID();
    try {
      await c.query('BEGIN');
      const rq=await c.query(`SELECT r.id AS request_id,r.requester_id,r.requester_name,r.requester_code,r.amount_minor,r.app_amount,r.mobile_amount_xaf,r.provider,r.mobile_phone AS request_phone,r.mobile_account_name AS request_account_name,r.status AS request_status,
        o.id AS offer_id,o.owner_id,o.owner_name,o.owner_code,o.direction,o.currency_code,o.remaining_minor,o.reserved_remaining_minor,o.mobile_phone AS offer_phone,o.mobile_account_name AS offer_account_name,o.duration_minutes,o.reserve_mode,o.status AS offer_status
        FROM public.certified_p2p_offer_requests r JOIN public.certified_p2p_offers o ON o.id=r.offer_id
        WHERE r.id=$1 FOR UPDATE OF r,o`,[requestId]);
      const x=rq.rows[0]; if(!x || x.owner_id!==ownerId || x.request_status!=='PENDING' || x.offer_status!=='OPEN') throw new Error('Cette demande ne peut plus être acceptée.');
      const amount=Number(x.amount_minor); if(amount>Number(x.remaining_minor)) throw new Error('Le montant restant de cette offre est insuffisant.');
      const sellerId=x.direction==='SELL_CERTI'?x.owner_id:x.requester_id;
      const sellerName=x.direction==='SELL_CERTI'?x.owner_name:x.requester_name;
      const sellerCode=x.direction==='SELL_CERTI'?x.owner_code:x.requester_code;
      const buyerId=x.direction==='SELL_CERTI'?x.requester_id:x.owner_id;
      const buyerName=x.direction==='SELL_CERTI'?x.requester_name:x.owner_name;
      const buyerCode=x.direction==='SELL_CERTI'?x.requester_code:x.owner_code;
      const phone=x.direction==='SELL_CERTI'?x.offer_phone:x.request_phone;
      const accountName=x.direction==='SELL_CERTI'?x.offer_account_name:x.request_account_name;
      if(!phone || !accountName) throw new Error('Coordonnées Mobile Money du vendeur manquantes.');
      const reservedPool=x.direction==='SELL_CERTI' && x.reserve_mode==='ADVANCE';
      if(reservedPool) {
        if(Number(x.reserved_remaining_minor)<amount) throw new Error('La réserve disponible ne couvre plus cette demande.');
        await c.query('UPDATE public.certified_p2p_offers SET reserved_remaining_minor=reserved_remaining_minor-$2 WHERE id=$1',[x.offer_id,amount]);
      } else {
        const state=await getNeonEscrowState(c); adjustNeonEscrowState(state,sellerId,x.currency_code,-amount);
        await changeNeonEscrowAccount(c,x.currency_code,amount);
        await saveNeonEscrowState(c,state,sellerId,'p2p_offer_match_reserved',orderId,{offer_id:x.offer_id,amount_minor:amount});
      }
      const minutes=Math.max(10,Math.min(120,Number(x.duration_minutes)||30));
      await c.query(`INSERT INTO public.certified_escrow_orders
        (id,seller_id,seller_name,seller_code,buyer_id,buyer_name,buyer_code,currency_code,app_amount_minor,app_amount,mobile_amount_xaf,provider,seller_phone,seller_account_name,status,expires_at)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,'MATCHED',now()+($15::text||' minutes')::interval)`,
        [orderId,sellerId,sellerName,sellerCode,buyerId,buyerName,buyerCode,x.currency_code,amount,Number(x.app_amount),x.mobile_amount_xaf,x.provider,phone,accountName,minutes]);
      if(!reservedPool) await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'RESERVE',$2,$3,$4,$5::jsonb)`,
        [orderId,x.currency_code,amount,sellerId,JSON.stringify({offer_id:x.offer_id,request_id:requestId,from:'USER_WALLET',to:'CERTI-PAY-ESCROW'})]);
      await c.query('INSERT INTO public.certified_p2p_offer_allocations(order_id,offer_id,request_id,amount_minor) VALUES($1,$2,$3,$4)',[orderId,x.offer_id,requestId,amount]);
      await c.query(`UPDATE public.certified_p2p_offers SET remaining_minor=remaining_minor-$2,status=CASE WHEN remaining_minor-$2<=0 THEN 'CLOSED' ELSE status END,updated_at=now() WHERE id=$1`,[x.offer_id,amount]);
      await c.query("UPDATE public.certified_p2p_offer_requests SET status='ACCEPTED',order_id=$2,updated_at=now() WHERE id=$1",[requestId,orderId]);
      await c.query('COMMIT');
      return {order:{id:orderId,seller_id:sellerId,buyer_id:buyerId,app_amount:Number(x.app_amount),currency_code:x.currency_code,mobile_amount_xaf:Number(x.mobile_amount_xaf),provider:x.provider,status:'MATCHED',expires_at:new Date(Date.now()+minutes*60000).toISOString()},buyer_id:buyerId,seller_id:sellerId};
    } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
  }

  static async declineRequest(requestId:string, ownerId:string) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db);
    const q=await db.query(`UPDATE public.certified_p2p_offer_requests r SET status='DECLINED',updated_at=now()
      FROM public.certified_p2p_offers o WHERE r.offer_id=o.id AND r.id=$1 AND o.owner_id=$2 AND r.status='PENDING' RETURNING r.id`,[requestId,ownerId]);
    if(!q.rows.length) throw new Error('Demande introuvable.'); return {success:true};
  }

  static async cancelOffer(offerId:string, ownerId:string) {
    const db=getNeonEscrowPool(); await ensureMarketSchema(db); const c=await db.connect();
    try {
      await c.query('BEGIN'); const q=await c.query('SELECT * FROM public.certified_p2p_offers WHERE id=$1 FOR UPDATE',[offerId]); const o=q.rows[0];
      if(!o||o.owner_id!==ownerId||o.status!=='OPEN') throw new Error('Offre introuvable ou déjà fermée.');
      const refund=Number(o.reserved_remaining_minor||0);
      if(refund>0) {
        const state=await getNeonEscrowState(c); adjustNeonEscrowState(state,ownerId,o.currency_code,refund);
        await changeNeonEscrowAccount(c,o.currency_code,-refund);
        await saveNeonEscrowState(c,state,ownerId,'p2p_offer_reserve_returned',offerId,{amount_minor:refund});
        await c.query(`INSERT INTO public.certified_escrow_ledger(order_id,entry_type,currency_code,amount_minor,actor_user_id,details) VALUES($1,'REFUND',$2,$3,$4,$5::jsonb)`,
          [offerId,o.currency_code,refund,ownerId,JSON.stringify({reason:'offer_closed',to:ownerId})]);
      }
      await c.query("UPDATE public.certified_p2p_offers SET status='CLOSED',remaining_minor=0,reserved_remaining_minor=0,updated_at=now() WHERE id=$1",[offerId]);
      await c.query("UPDATE public.certified_p2p_offer_requests SET status='DECLINED',updated_at=now() WHERE offer_id=$1 AND status='PENDING'",[offerId]);
      await c.query('COMMIT'); return {success:true,returned_minor:refund};
    } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
  }

  static async getPublicCompletedOrder(orderId:string) {
    const db=getNeonEscrowPool(); await ensureNeonEscrowSchema(db);
    const q=await db.query(`SELECT id,seller_name,buyer_name,currency_code,app_amount,mobile_amount_xaf,provider,created_at
      FROM public.certified_escrow_orders WHERE id=$1 AND status='COMPLETED'`,[orderId]);
    return q.rows[0]||null;
  }

  static async listDisputedOrders() {
    const db=getNeonEscrowPool();
    const q=await db.query("SELECT id,seller_id,seller_name,buyer_id,buyer_name,currency_code,app_amount,mobile_amount_xaf,provider,status,expires_at,dispute_reason FROM public.certified_escrow_orders WHERE status='DISPUTED' ORDER BY updated_at ASC LIMIT 200");
    return q.rows;
  }
}
