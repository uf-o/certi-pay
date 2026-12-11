import { Pool } from 'pg';

let pool: Pool | null = null;
let schemaReady: Promise<void> | null = null;

function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL est requis pour enregistrer les comptes CERTI-PAY.');
  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 4,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
      ssl: { rejectUnauthorized: true }
    });
  }
  return pool;
}

async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getPool().query(`
      CREATE TABLE IF NOT EXISTS public.certi_pay_auth_accounts (
        user_id text PRIMARY KEY,
        email text NOT NULL UNIQUE,
        username text NOT NULL UNIQUE,
        code text NOT NULL UNIQUE,
        pin_lookup text UNIQUE,
        pin_hash text,
        secret_question_id text,
        secret_answer_hash text,
        profile jsonb NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS certi_pay_auth_accounts_pin_lookup_idx
        ON public.certi_pay_auth_accounts(pin_lookup);
    `).then(() => undefined).catch(error => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

export class NeonAuthStore {
  static async createPinAccount(input: {
    user: Record<string, any>;
    pinLookup: string;
    pinHash: string;
    secretQuestionId: string;
    secretAnswerHash: string;
  }): Promise<boolean> {
    await ensureSchema();
    const result = await getPool().query(
      `INSERT INTO public.certi_pay_auth_accounts
        (user_id, email, username, code, pin_lookup, pin_hash, secret_question_id, secret_answer_hash, profile)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
       ON CONFLICT DO NOTHING
       RETURNING user_id`,
      [
        input.user.id, input.user.email, input.user.username, input.user.code,
        input.pinLookup, input.pinHash, input.secretQuestionId, input.secretAnswerHash,
        JSON.stringify(input.user)
      ]
    );
    return result.rowCount === 1;
  }

  static async isCodeTaken(code: string): Promise<boolean> {
    await ensureSchema();
    const result = await getPool().query(
      'SELECT 1 FROM public.certi_pay_auth_accounts WHERE upper(code) = upper($1) LIMIT 1',
      [code]
    );
    return result.rowCount > 0;
  }

  static async updateAccountCode(userId: string, code: string, profile: Record<string, any>): Promise<boolean> {
    await ensureSchema();
    const result = await getPool().query(
      'UPDATE public.certi_pay_auth_accounts SET code=$2, profile=$3::jsonb, updated_at=now() WHERE user_id=$1 RETURNING user_id',
      [userId, code, JSON.stringify(profile)]
    );
    return result.rowCount === 1;
  }

  static async findByPinLookup(pinLookup: string): Promise<any | null> {
    await ensureSchema();
    const result = await getPool().query(
      `SELECT profile, pin_hash, pin_lookup, secret_question_id, secret_answer_hash
       FROM public.certi_pay_auth_accounts WHERE pin_lookup = $1 LIMIT 1`,
      [pinLookup]
    );
    if (!result.rows.length) return null;
    return { ...result.rows[0].profile, pin_hash: result.rows[0].pin_hash,
      pin_lookup: result.rows[0].pin_lookup,
      secret_question_id: result.rows[0].secret_question_id,
      secret_answer_hash: result.rows[0].secret_answer_hash };
  }

  static async savePinCredentials(input: {
    userId: string;
    pinLookup: string;
    pinHash: string;
    secretQuestionId: string;
    secretAnswerHash: string;
    user: Record<string, any>;
  }): Promise<boolean> {
    await ensureSchema();
    const result = await getPool().query(
      `UPDATE public.certi_pay_auth_accounts
       SET pin_lookup=$2, pin_hash=$3, secret_question_id=$4, secret_answer_hash=$5,
           profile=$6::jsonb, updated_at=now()
       WHERE user_id=$1 RETURNING user_id`,
      [input.userId, input.pinLookup, input.pinHash, input.secretQuestionId,
       input.secretAnswerHash, JSON.stringify(input.user)]
    );
    return result.rowCount === 1;
  }

  static async listAllProfiles(): Promise<Record<string, any>[]> {
    if (!process.env.DATABASE_URL) return [];
    await ensureSchema();
    const result = await getPool().query(
      `SELECT user_id, email, username, code, profile, created_at, updated_at
       FROM public.certi_pay_auth_accounts
       ORDER BY created_at DESC`
    );
    return result.rows.map((row: any) => ({
      ...(row.profile || {}),
      id: row.user_id,
      email: row.email,
      username: row.username,
      code: row.code,
      created_at: row.profile?.created_at || (row.created_at ? new Date(row.created_at).toISOString() : undefined),
      updated_at: row.profile?.updated_at || (row.updated_at ? new Date(row.updated_at).toISOString() : undefined)
    }));
  }
}
