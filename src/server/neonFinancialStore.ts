import { Pool } from 'pg';
import type { Transaction } from '../types.js';

let pool: Pool | null = null;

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
