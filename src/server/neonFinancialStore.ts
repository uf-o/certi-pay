import { Pool } from 'pg';
import type { Transaction } from '../types.js';

let pool: Pool | null = null;
let schemaReady: Promise<void> | null = null;

async function ensureSchema(db: Pool): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_financial_state (
          singleton_id integer PRIMARY KEY CHECK (singleton_id = 1),
          schema_version integer NOT NULL DEFAULT 1,
          revision bigint NOT NULL DEFAULT 1,
          state jsonb NOT NULL DEFAULT '{}'::jsonb,
          updated_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_sync_events (
          id bigserial PRIMARY KEY,
          revision bigint NOT NULL,
          event_type text NOT NULL,
          entity_type text NOT NULL,
          entity_id text NOT NULL,
          payload jsonb NOT NULL DEFAULT '{}'::jsonb,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_financial_ledger (
          tx_id text PRIMARY KEY,
          payload jsonb NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.query(`
        CREATE TABLE IF NOT EXISTS public.certified_monetic_claims (
          token text NOT NULL,
          user_id text NOT NULL,
          amount_xaf bigint NOT NULL CHECK (amount_xaf > 0),
          claimed_at timestamptz NOT NULL DEFAULT now(),
          PRIMARY KEY (token, user_id)
        )
      `);
      await db.query('CREATE INDEX IF NOT EXISTS certified_sync_events_revision_idx ON public.certified_sync_events (revision, id)');
      await db.query('CREATE INDEX IF NOT EXISTS certified_financial_ledger_created_at_idx ON public.certified_financial_ledger (created_at DESC)');
    })().catch(error => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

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
      connectionTimeoutMillis: 10000,
      ssl: { rejectUnauthorized: true }
    });
  }
  return pool;
}

export class NeonFinancialStore {
  static async saveState(state: Record<string, any[]>): Promise<boolean> {
    const db = getPool();
    if (!db) return false;
    await ensureSchema(db);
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
      await ensureSchema(db);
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

  // Atomic, server-side idempotency for the permanent closed-loop monetic credit.
  // Unique (token, user_id) guarantees one grant per account even across concurrent instances.
  static async grantMoneticCredit(token: string, userId: string, amountXaf: number): Promise<{ credited: boolean; balanceXaf: number } | null> {
    const db = getPool();
    if (!db) return null;
    await ensureSchema(db);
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
      await ensureSchema(db);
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
      await ensureSchema(db);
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
    await ensureSchema(db);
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
