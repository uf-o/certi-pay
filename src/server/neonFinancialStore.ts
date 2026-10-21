import { Pool } from 'pg';
import type { Transaction } from '../types.js';

let pool: Pool | null = null;
let userPool: Pool | null = null;
let usersTableReady: Promise<void> | null = null;
let collectionsTableReady: Promise<void> | null = null;

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('[NeonFinancialStore] DATABASE_URL is not configured; financial persistence is unavailable.');
    return null;
  }
  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 5000,
      ssl: { rejectUnauthorized: true },
      application_name: 'certi-pay-financial'
    });
  }
  return pool;
}

// Reserve separate connections for account credentials so a burst of ledger/snapshot
// writes cannot starve signup and login-related persistence.
function getUserPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (!userPool) {
    userPool = new Pool({
      connectionString,
      max: 2,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 5000,
      ssl: { rejectUnauthorized: true },
      application_name: 'certi-pay-accounts'
    });
  }
  return userPool;
}

export class NeonFinancialStore {
  // Accounts are stored independently from the frequently updated financial snapshot.
  // This prevents signup from contending with simulator/ledger snapshot writes.
  private static async ensureUsersTable(db: Pool): Promise<void> {
    if (!usersTableReady) {
      usersTableReady = db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_user_accounts (
          user_id text PRIMARY KEY,
          user_data jsonb NOT NULL,
          updated_at timestamptz NOT NULL DEFAULT now()
        )
      `).then(() => undefined).catch((error) => {
        usersTableReady = null;
        throw error;
      });
    }
    await usersTableReady;
  }

  static async saveUser(user: Record<string, any>): Promise<boolean> {
    const db = getUserPool();
    if (!db) return false;
    try {
      await this.ensureUsersTable(db);
      await db.query(
        `INSERT INTO public.certified_user_accounts (user_id, user_data, updated_at)
         VALUES ($1, $2::jsonb, now())
         ON CONFLICT (user_id) DO UPDATE
           SET user_data = EXCLUDED.user_data, updated_at = now()`,
        [String(user.id), JSON.stringify(user)]
      );
      return true;
    } catch (error) {
      console.error('[NeonFinancialStore] Failed to save user account:', error);
      return false;
    }
  }

  static async loadUsers(): Promise<Record<string, any>[] | null> {
    const db = getUserPool();
    if (!db) return null;
    try {
      await this.ensureUsersTable(db);
      const result = await db.query(
        'SELECT user_data FROM public.certified_user_accounts ORDER BY updated_at ASC'
      );
      return result.rows.map(row => row.user_data as Record<string, any>);
    } catch (error) {
      console.error('[NeonFinancialStore] Failed to load user accounts:', error);
      return null;
    }
  }

  static async saveState(state: Record<string, any[]>): Promise<boolean> {
    const db = getPool();
    if (!db) return false;
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      const saved = await client.query(
        `INSERT INTO public.certified_financial_state (singleton_id, schema_version, revision, state, updated_at)
         VALUES (1, 1, 1, $1::jsonb, now())
         ON CONFLICT (singleton_id) DO UPDATE
           SET schema_version = 1,
               revision = public.certified_financial_state.revision + 1,
               state = EXCLUDED.state,
               updated_at = now()
         RETURNING revision`,
        [JSON.stringify(state)]
      );
      const revision = Number(saved.rows[0]?.revision ?? 1);
      await client.query(
        `INSERT INTO public.certified_sync_events
           (revision, event_type, entity_type, entity_id, payload)
         VALUES ($1, 'financial_snapshot_updated', 'financial_state', 'singleton', $2::jsonb)`,
        [revision, JSON.stringify({ revision, keys: Object.keys(state) })]
      );
      await client.query('COMMIT');
      return true;
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('[NeonFinancialStore] Failed to save financial state:', error);
      return false;
    } finally {
      client.release();
    }
  }

  static async loadState(): Promise<Record<string, any[]> | null> {
    const db = getPool();
    if (!db) return null;
    try {
      const result = await db.query(
        'SELECT state FROM public.certified_financial_state WHERE singleton_id = 1'
      );
      if (!result.rows.length) return null;
      const state = result.rows[0].state as Record<string, any[]>;
      if (!state || Object.keys(state).length === 0) return null;
      return state;
    } catch (error) {
      console.error('[NeonFinancialStore] Failed to load financial state:', error);
      return null;
    }
  }

  private static async ensureCollectionsTable(db: Pool): Promise<void> {
    if (!collectionsTableReady) {
      collectionsTableReady = db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_app_collections (
          collection_key text PRIMARY KEY,
          payload jsonb NOT NULL,
          updated_at timestamptz NOT NULL DEFAULT now()
        )
      `).then(() => undefined).catch((error) => {
        collectionsTableReady = null;
        throw error;
      });
    }
    await collectionsTableReady;
  }

  static async saveCollection(key: string, payload: unknown): Promise<boolean> {
    const db = getPool();
    if (!db) return false;
    try {
      await this.ensureCollectionsTable(db);
      await db.query(
        `INSERT INTO public.certified_app_collections (collection_key, payload, updated_at)
         VALUES ($1, $2::jsonb, now())
         ON CONFLICT (collection_key) DO UPDATE
           SET payload = EXCLUDED.payload, updated_at = now()`,
        [key, JSON.stringify(payload)]
      );
      return true;
    } catch (error) {
      console.error(`[NeonFinancialStore] Failed to save collection ${key}:`, error);
      return false;
    }
  }

  static async loadCollection<T = unknown>(key: string): Promise<T | null> {
    const db = getPool();
    if (!db) return null;
    try {
      await this.ensureCollectionsTable(db);
      const result = await db.query(
        'SELECT payload FROM public.certified_app_collections WHERE collection_key = $1',
        [key]
      );
      return result.rows.length ? result.rows[0].payload as T : null;
    } catch (error) {
      console.error(`[NeonFinancialStore] Failed to load collection ${key}:`, error);
      throw error;
    }
  }

  // Atomic, server-side idempotency for the permanent closed-loop monetic credit.
  // Unique (token, user_id) guarantees one grant per account even across concurrent instances.
  static async grantMoneticCredit(token: string, userId: string, amountXaf: number): Promise<{ credited: boolean; balanceXaf: number } | null> {
    const db = getPool();
    if (!db) return null;
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      await client.query(`
        CREATE TABLE IF NOT EXISTS public.certified_monetic_claims (
          token text NOT NULL,
          user_id text NOT NULL,
          amount_xaf bigint NOT NULL CHECK (amount_xaf > 0),
          claimed_at timestamptz NOT NULL DEFAULT now(),
          PRIMARY KEY (token, user_id)
        )
      `);
      const inserted = await client.query(
        `INSERT INTO public.certified_monetic_claims (token, user_id, amount_xaf)
         VALUES ($1, $2, $3)
         ON CONFLICT (token, user_id) DO NOTHING
         RETURNING user_id`,
        [token, userId, Math.floor(amountXaf)]
      );
      const balance = await client.query(
        'SELECT COALESCE(SUM(amount_xaf), 0)::bigint AS balance_xaf FROM public.certified_monetic_claims WHERE user_id = $1',
        [userId]
      );
      await client.query('COMMIT');
      return {
        credited: inserted.rowCount === 1,
        balanceXaf: Number(balance.rows[0]?.balance_xaf || 0)
      };
    } catch (error) {
      await client.query('ROLLBACK');
      console.error('[NeonFinancialStore] Atomic monetic credit claim failed:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  static async appendTransaction(transaction: Transaction): Promise<boolean> {
    const db = getPool();
    if (!db) return false;
    try {
      const result = await db.query(
        `INSERT INTO public.certified_financial_ledger (tx_id, payload, created_at)
         VALUES ($1, $2::jsonb, COALESCE($3::timestamptz, now()))
         ON CONFLICT (tx_id) DO NOTHING
         RETURNING tx_id`,
        [transaction.id, JSON.stringify(transaction), transaction.created_at ?? null]
      );
      return true;
    } catch (error) {
      console.error('[NeonFinancialStore] Failed to append immutable transaction:', error);
      return false;
    }
  }

  static async loadTransactions(): Promise<Transaction[]> {
    const db = getPool();
    if (!db) return [];
    try {
      const result = await db.query(
        'SELECT payload FROM public.certified_financial_ledger ORDER BY created_at DESC'
      );
      return result.rows.map(row => row.payload as Transaction)
        .filter(tx => !!tx?.id && !!tx?.created_at);
    } catch (error) {
      console.error('[NeonFinancialStore] Failed to load transaction ledger:', error);
      return [];
    }
  }

  static async getSyncStatus(sinceRevision = 0): Promise<{
    revision: number;
    events: Array<{ revision: number; event_type: string; created_at: string }>;
  }> {
    const db = getPool();
    if (!db) throw new Error('Central database is not configured');
    const status = await db.query(
      'SELECT revision FROM public.certified_financial_state WHERE singleton_id = 1'
    );
    const revision = Number(status.rows[0]?.revision ?? 0);
    const events = await db.query(
      `SELECT revision, event_type, created_at
       FROM public.certified_sync_events
       WHERE revision > $1
       ORDER BY revision ASC
       LIMIT 200`,
      [Math.max(0, Math.floor(sinceRevision))]
    );
    return { revision, events: events.rows };
  }
}
