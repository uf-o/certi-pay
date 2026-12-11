import webpush from 'web-push';
import { Pool } from 'pg';

let pool: Pool | null = null;
const db = () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL Neon est obligatoire pour les notifications push.');
  if (!pool) pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000, ssl: { rejectUnauthorized: true } });
  return pool;
};
let schemaReady: Promise<void> | null = null;
async function ensureSchema() {
  if (!schemaReady) schemaReady = (async () => {
    await db().query(`CREATE TABLE IF NOT EXISTS public.certified_push_subscriptions (
      id bigserial PRIMARY KEY, user_id text NOT NULL, endpoint text NOT NULL UNIQUE,
      p256dh text NOT NULL, auth text NOT NULL, expiration_time bigint,
      created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
      last_success_at timestamptz, last_error_at timestamptz
    )`);
    await db().query('CREATE INDEX IF NOT EXISTS certified_push_subscriptions_user_idx ON public.certified_push_subscriptions(user_id)');
  })().catch(error => { schemaReady = null; throw error; });
  return schemaReady;
}
const vapidReady = () => {
  const publicKey = process.env.VAPID_PUBLIC_KEY || '';
  const privateKey = process.env.VAPID_PRIVATE_KEY || '';
  const subject = process.env.VAPID_SUBJECT || '';
  if (!publicKey || !privateKey || !/^mailto:|^https:\/\//.test(subject)) return false;
  try {
    webpush.setVapidDetails(subject, publicKey, privateKey);
    return true;
  } catch (error: any) {
    console.warn('[WebPush] Invalid VAPID configuration:', error?.message || error);
    return false;
  }
};
const isAllowedPushEndpoint = (value: string) => {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const allowedHost = host === 'fcm.googleapis.com'
      || host === 'web.push.apple.com'
      || host === 'push.services.mozilla.com'
      || host === 'updates.push.services.mozilla.com'
      || host.endsWith('.push.services.mozilla.com')
      || host.endsWith('.notify.windows.com');
    return url.protocol === 'https:' && !url.username && !url.password && allowedHost;
  } catch {
    return false;
  }
};
export class NeonPushStore {
  static publicKey() {
    return vapidReady() ? (process.env.VAPID_PUBLIC_KEY || '') : '';
  }
  static async save(userId: string, subscription: any) {
    await ensureSchema();
    const endpoint = String(subscription?.endpoint || '');
    const p256dh = String(subscription?.keys?.p256dh || '');
    const auth = String(subscription?.keys?.auth || '');
    if (!isAllowedPushEndpoint(endpoint) || endpoint.length > 4096 || !p256dh || !auth || p256dh.length > 256 || auth.length > 256) throw new Error('Abonnement push invalide ou fournisseur non pris en charge.');
    await db().query(`INSERT INTO public.certified_push_subscriptions(user_id,endpoint,p256dh,auth,expiration_time)
      VALUES($1,$2,$3,$4,$5) ON CONFLICT(endpoint) DO UPDATE SET user_id=EXCLUDED.user_id,p256dh=EXCLUDED.p256dh,auth=EXCLUDED.auth,expiration_time=EXCLUDED.expiration_time,updated_at=now()`,
      [userId, endpoint, p256dh, auth, subscription.expirationTime ? Number(subscription.expirationTime) : null]);
  }
  static async remove(userId: string, endpoint: string) {
    await ensureSchema();
    await db().query('DELETE FROM public.certified_push_subscriptions WHERE user_id=$1 AND endpoint=$2', [userId, endpoint]);
  }
  static async sendToUser(userId: string, payload: Record<string, unknown>) {
    if (!vapidReady()) return { sent: 0, disabled: true };
    await ensureSchema();
    const result = await db().query('SELECT id,endpoint,p256dh,auth FROM public.certified_push_subscriptions WHERE user_id=$1', [userId]);
    let sent = 0;
    await Promise.all(result.rows.map(async (row: any) => {
      try {
        await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, JSON.stringify(payload), { TTL: 60 * 60, urgency: 'normal' });
        sent++;
        await db().query('UPDATE public.certified_push_subscriptions SET last_success_at=now() WHERE id=$1', [row.id]);
      } catch (error: any) {
        const status = Number(error?.statusCode || 0);
        if (status === 404 || status === 410) {
          await db().query('DELETE FROM public.certified_push_subscriptions WHERE id=$1', [row.id]);
        } else {
          await db().query('UPDATE public.certified_push_subscriptions SET last_error_at=now() WHERE id=$1', [row.id]).catch(() => {});
          console.warn('[WebPush] Delivery failed:', status || error?.message || 'unknown error');
        }
      }
    }));
    return { sent, disabled: false };
  }
  static async sendToUsers(userIds: string[], payload: Record<string, unknown>) {
    const ids = [...new Set(userIds.filter(Boolean))];
    const results = await Promise.all(ids.map(userId => this.sendToUser(userId, payload)));
    return results.reduce((sum, item) => sum + item.sent, 0);
  }
}
