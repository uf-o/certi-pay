import crypto from 'node:crypto';
import { Pool } from 'pg';

export type NexusEnvironment = 'production' | 'sandbox';

export interface NexusHealthReport {
  configured: boolean;
  connected: boolean;
  cardsOperational: boolean;
  environment: NexusEnvironment;
  baseUrl: string;
  databaseConnected: boolean;
  missingSecrets: string[];
  nationalitiesCount: number;
  latencyMs: number | null;
  httpStatus: number | null;
  errorMessage?: string;
  checkedAt: string;
}

export interface NexusKycPartyInput {
  firstName: string;
  familyName: string;
  givenName?: string;
  birthDate: string;
  idDocumentType: 'ID_CARD' | 'PASSPORT' | 'RESIDENT_CARD' | 'DRIVER_LICENSE';
  idDocumentNumber: string;
  taxIdNumber?: string;
  nationality: string;
  address1: string;
  city: string;
  region?: string;
  country: string;
  birthCity?: string;
  birthRegion?: string;
  birthCountry?: string;
  email: string;
  phoneNumber: string;
}

const MAX_DOC_BYTES = 10 * 1024 * 1024; // 10 MB Nexus limit
const ALLOWED_DOC_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf'
]);

let sharedPool: Pool | null = null;
let tablesInitialized = false;

function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL est requis pour la persistance KYC et Cartes Nexus.');
  }
  if (!sharedPool) {
    sharedPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 15000,
      connectionTimeoutMillis: 10000,
      ssl: { rejectUnauthorized: true }
    });
  }
  return sharedPool;
}

function getNexusConfig() {
  const rawEnv = String(process.env.NEXUS_ENV || '').trim().toLowerCase();
  const secretKey = String(process.env.NEXUS_SECRET_KEY || '').trim();
  const merchantKey = String(process.env.NEXUS_MERCHANT_KEY || '').trim();
  const webhookSecret = String(process.env.NEXUS_WEBHOOK_SECRET || '').trim();

  // Respect explicit NEXUS_ENV; fall back to sandbox only if explicitly sandbox or key clearly prefixed test_
  const environment: NexusEnvironment =
    rawEnv === 'sandbox' || rawEnv === 'test' || (!rawEnv && secretKey.startsWith('test_'))
      ? 'sandbox'
      : 'production';

  const baseUrl =
    environment === 'sandbox'
      ? 'https://api.dev.neero.io/baas-gateway'
      : 'https://api.neero.tech/baas-gateway';

  const missingSecrets: string[] = [];
  if (!secretKey) missingSecrets.push('NEXUS_SECRET_KEY');
  if (!merchantKey) missingSecrets.push('NEXUS_MERCHANT_KEY');
  if (!webhookSecret) missingSecrets.push('NEXUS_WEBHOOK_SECRET');
  if (!process.env.DATABASE_URL) missingSecrets.push('DATABASE_URL');

  return {
    environment,
    baseUrl,
    secretKey,
    merchantKey,
    webhookSecret,
    missingSecrets
  };
}

function getBasicAuthHeader(secretKey: string): string {
  return 'Basic ' + Buffer.from(`${secretKey}:`, 'utf8').toString('base64');
}

async function nexusFetch(
  path: string,
  init: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: any; rawText: string }> {
  const cfg = getNexusConfig();
  if (!cfg.secretKey) {
    throw new Error('NEXUS_SECRET_KEY non configurée sur le serveur.');
  }

  const url = `${cfg.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const headers = new Headers(init.headers || {});
  headers.set('Authorization', getBasicAuthHeader(cfg.secretKey));
  if (!(init.body instanceof FormData) && !headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json, text/plain, */*');
  }

  const response = await fetch(url, {
    ...init,
    headers,
    signal: AbortSignal.timeout(20000)
  });

  const rawText = await response.text();
  let data: any = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText;
    }
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
    rawText
  };
}

function extractNexusErrorMessage(data: any, rawText: string, fallbackStatus: number): string {
  if (data && typeof data === 'object') {
    const code = data.code ? `[${data.code}] ` : '';
    const msg = data.message || data.detail || data.error || '';
    if (msg) return `${code}${msg}`;
  }
  if (typeof data === 'string' && data.trim()) return data.trim();
  if (rawText && rawText.trim()) return rawText.trim().slice(0, 240);
  return `Erreur API Nexus (HTTP ${fallbackStatus})`;
}

export class NexusBaaSCardsService {
  public static async ensureTables(): Promise<void> {
    if (tablesInitialized) return;
    const pool = getPool();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS public.nexus_kyc_profiles (
        user_id text PRIMARY KEY,
        nexus_party_key text,
        onboarding_session_id text,
        kyc_status text NOT NULL DEFAULT 'UNVERIFIED',
        nationality text,
        party_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
        required_documents jsonb NOT NULL DEFAULT '[]'::jsonb,
        uploaded_documents jsonb NOT NULL DEFAULT '[]'::jsonb,
        rejection_reason text,
        last_synced_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE INDEX IF NOT EXISTS nexus_kyc_session_idx
        ON public.nexus_kyc_profiles(onboarding_session_id);
      CREATE INDEX IF NOT EXISTS nexus_kyc_party_idx
        ON public.nexus_kyc_profiles(nexus_party_key);

      CREATE TABLE IF NOT EXISTS public.nexus_virtual_cards (
        card_id text PRIMARY KEY,
        user_id text NOT NULL,
        party_key text NOT NULL,
        card_name text NOT NULL,
        card_category text NOT NULL DEFAULT 'VIRTUAL',
        last4 text NOT NULL,
        expiration_date text,
        status text NOT NULL DEFAULT 'PRE_ACTIVE',
        payment_method_id text,
        store_id text,
        merchant_key text,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE INDEX IF NOT EXISTS nexus_virtual_cards_user_idx
        ON public.nexus_virtual_cards(user_id, created_at DESC);

      CREATE TABLE IF NOT EXISTS public.nexus_card_transactions (
        event_id text PRIMARY KEY,
        card_id text NOT NULL,
        user_id text,
        last4 text,
        card_category text,
        transaction_name text,
        reference text,
        transaction_type text,
        base_amount numeric(18,2),
        total_amount numeric(18,2),
        fee_amount numeric(18,2),
        currency_code text DEFAULT 'XAF',
        merchant_country text,
        running_balance numeric(18,2),
        status text,
        raw_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_at timestamptz NOT NULL DEFAULT now()
      );

      CREATE INDEX IF NOT EXISTS nexus_card_tx_user_idx
        ON public.nexus_card_transactions(user_id, created_at DESC);

      CREATE TABLE IF NOT EXISTS public.nexus_webhook_events (
        event_id text PRIMARY KEY,
        event_type text NOT NULL,
        processed_at timestamptz NOT NULL DEFAULT now(),
        payload jsonb NOT NULL DEFAULT '{}'::jsonb
      );
    `);
    tablesInitialized = true;
  }

  /**
   * Vérification en direct de la connexion à l'API BaaS Gateway Cartes + PostgreSQL
   */
  public static async checkHealth(): Promise<NexusHealthReport> {
    const cfg = getNexusConfig();
    const checkedAt = new Date().toISOString();
    let databaseConnected = false;

    if (process.env.DATABASE_URL) {
      try {
        await getPool().query('SELECT 1');
        await this.ensureTables();
        databaseConnected = true;
      } catch (err: any) {
        return {
          configured: cfg.missingSecrets.length === 0,
          connected: false,
          cardsOperational: false,
          environment: cfg.environment,
          baseUrl: cfg.baseUrl,
          databaseConnected: false,
          missingSecrets: cfg.missingSecrets,
          nationalitiesCount: 0,
          latencyMs: null,
          httpStatus: null,
          errorMessage: `PostgreSQL inaccessible : ${err?.message || 'Erreur de connexion'}`,
          checkedAt
        };
      }
    }

    if (!cfg.secretKey) {
      return {
        configured: false,
        connected: false,
        cardsOperational: false,
        environment: cfg.environment,
        baseUrl: cfg.baseUrl,
        databaseConnected,
        missingSecrets: cfg.missingSecrets,
        nationalitiesCount: 0,
        latencyMs: null,
        httpStatus: null,
        errorMessage: 'Clés API Nexus manquantes dans les secrets serveur.',
        checkedAt
      };
    }

    const started = Date.now();
    try {
      const natRes = await nexusFetch('/v1/api/party/config/nationalities', { method: 'GET' });
      const latencyMs = Date.now() - started;

      if (!natRes.ok) {
        return {
          configured: cfg.missingSecrets.length === 0,
          connected: false,
          cardsOperational: false,
          environment: cfg.environment,
          baseUrl: cfg.baseUrl,
          databaseConnected,
          missingSecrets: cfg.missingSecrets,
          nationalitiesCount: 0,
          latencyMs,
          httpStatus: natRes.status,
          errorMessage: extractNexusErrorMessage(natRes.data, natRes.rawText, natRes.status),
          checkedAt
        };
      }

      // Secondary check on /party/search to verify merchant permissions on BaaS Cards
      const partySearchRes = await nexusFetch('/v1/api/party/search?limit=1', { method: 'GET' });
      const totalLatency = Date.now() - started;
      const nationalitiesCount = Array.isArray(natRes.data) ? natRes.data.length : 0;

      if (!partySearchRes.ok) {
        return {
          configured: cfg.missingSecrets.length === 0,
          connected: true,
          cardsOperational: false,
          environment: cfg.environment,
          baseUrl: cfg.baseUrl,
          databaseConnected,
          missingSecrets: cfg.missingSecrets,
          nationalitiesCount,
          latencyMs: totalLatency,
          httpStatus: partySearchRes.status,
          errorMessage: `Nationalités OK, mais accès BaaS Cartes refusé (${extractNexusErrorMessage(partySearchRes.data, partySearchRes.rawText, partySearchRes.status)})`,
          checkedAt
        };
      }

      const allReady = databaseConnected && cfg.missingSecrets.length === 0;
      return {
        configured: cfg.missingSecrets.length === 0,
        connected: true,
        cardsOperational: allReady,
        environment: cfg.environment,
        baseUrl: cfg.baseUrl,
        databaseConnected,
        missingSecrets: cfg.missingSecrets,
        nationalitiesCount,
        latencyMs: totalLatency,
        httpStatus: 200,
        errorMessage: !allReady
          ? `Connexion API Nexus OK, mais secrets manquants : ${cfg.missingSecrets.join(', ')}`
          : undefined,
        checkedAt
      };
    } catch (err: any) {
      return {
        configured: cfg.missingSecrets.length === 0,
        connected: false,
        cardsOperational: false,
        environment: cfg.environment,
        baseUrl: cfg.baseUrl,
        databaseConnected,
        missingSecrets: cfg.missingSecrets,
        nationalitiesCount: 0,
        latencyMs: Date.now() - started,
        httpStatus: null,
        errorMessage: err?.message || 'Impossible de joindre les serveurs Nexus BaaS.',
        checkedAt
      };
    }
  }

  public static async getNationalities() {
    const res = await nexusFetch('/v1/api/party/config/nationalities', { method: 'GET' });
    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }
    return Array.isArray(res.data) ? res.data : [];
  }

  public static async getRequiredDocs(nationality: string, partyType = 'PERSON') {
    const nat = encodeURIComponent(String(nationality || 'CM').toUpperCase());
    const pt = encodeURIComponent(String(partyType || 'PERSON').toUpperCase());
    const res = await nexusFetch(`/v1/api/party/config/required-doc?nationality=${nat}&partyType=${pt}`, {
      method: 'GET'
    });
    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }
    return Array.isArray(res.data) ? res.data : [];
  }

  public static async getUserKycProfile(userId: string) {
    await this.ensureTables();
    const pool = getPool();
    const result = await pool.query(
      `SELECT user_id, nexus_party_key, onboarding_session_id, kyc_status, nationality,
              party_payload, required_documents, uploaded_documents, rejection_reason,
              last_synced_at, created_at, updated_at
       FROM public.nexus_kyc_profiles
       WHERE user_id = $1
       LIMIT 1`,
      [userId]
    );
    if (!result.rowCount) {
      return {
        user_id: userId,
        nexus_party_key: null,
        onboarding_session_id: null,
        kyc_status: 'UNVERIFIED',
        nationality: 'CM',
        party_payload: {},
        required_documents: [],
        uploaded_documents: [],
        rejection_reason: null,
        last_synced_at: null
      };
    }
    return result.rows[0];
  }

  public static async createOnboardingSession(userId: string, input: NexusKycPartyInput) {
    await this.ensureTables();
    const pool = getPool();

    const nationality = String(input.nationality || 'CM').trim().toUpperCase();
    const country = String(input.country || nationality).trim().toUpperCase();
    const birthCountry = String(input.birthCountry || country).trim().toUpperCase();
    const cleanPhone = String(input.phoneNumber || '').replace(/\s+/g, '').replace(/^\+?237/, '');

    const partyobject = {
      type: 'PERSON',
      partyInfo: {
        firstName: String(input.firstName || '').trim(),
        familyName: String(input.familyName || '').trim(),
        givenName: String(input.givenName || '').trim(),
        birthDate: String(input.birthDate || '').trim(),
        idDocumentType: String(input.idDocumentType || 'ID_CARD').trim(),
        idDocumentNumber: String(input.idDocumentNumber || '').trim(),
        taxIdNumber: String(input.taxIdNumber || '').trim(),
        nationality
      },
      locations: [
        {
          address1: String(input.address1 || '').trim(),
          city: String(input.city || '').trim(),
          region: String(input.region || input.city || '').trim(),
          country,
          type: 'DOMICILEADDRESS'
        },
        {
          address1: String(input.address1 || input.birthCity || input.city || '').trim(),
          city: String(input.birthCity || input.city || '').trim(),
          region: String(input.birthRegion || input.region || input.city || '').trim(),
          country: birthCountry,
          type: 'PLACEOFBIRTH'
        }
      ],
      contactPoints: [
        {
          type: 'EMAIL',
          country,
          value: String(input.email || '').trim()
        },
        {
          type: 'PHONENUMBER',
          country,
          value: cleanPhone
        }
      ],
      capacities: [
        {
          code: 'CAN_MANAGE_CARDS',
          enabled: true
        }
      ]
    };

    const res = await nexusFetch('/v1/api/party/onboarding/session', {
      method: 'POST',
      body: JSON.stringify({ partyobject })
    });

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const sessionData = res.data || {};
    const sessionId = String(sessionData.key || sessionData.sessionId || '');
    const partyKey = String(sessionData.partyKey || sessionData.partyId || '');
    const status = String(sessionData.status || 'INIT');
    let requiredDocuments = Array.isArray(sessionData.requiredDocument) ? sessionData.requiredDocument : [];

    // Fallback to config/required-doc if session response leaves requiredDocument empty
    if (requiredDocuments.length === 0) {
      try {
        requiredDocuments = await this.getRequiredDocs(nationality, 'PERSON');
      } catch {
        requiredDocuments = [];
      }
    }

    const saved = await pool.query(
      `INSERT INTO public.nexus_kyc_profiles
         (user_id, nexus_party_key, onboarding_session_id, kyc_status, nationality, party_payload, required_documents, uploaded_documents, rejection_reason, last_synced_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, '[]'::jsonb, NULL, now(), now())
       ON CONFLICT (user_id) DO UPDATE SET
         nexus_party_key = EXCLUDED.nexus_party_key,
         onboarding_session_id = EXCLUDED.onboarding_session_id,
         kyc_status = EXCLUDED.kyc_status,
         nationality = EXCLUDED.nationality,
         party_payload = EXCLUDED.party_payload,
         required_documents = EXCLUDED.required_documents,
         uploaded_documents = '[]'::jsonb,
         rejection_reason = NULL,
         last_synced_at = now(),
         updated_at = now()
       RETURNING *`,
      [
        userId,
        partyKey || null,
        sessionId || null,
        status,
        nationality,
        JSON.stringify(partyobject),
        JSON.stringify(requiredDocuments)
      ]
    );

    return saved.rows[0];
  }

  public static async uploadKycDocument(params: {
    userId: string;
    sessionId: string;
    documentType: string;
    fileName: string;
    mimeType: string;
    fileBase64: string;
  }) {
    await this.ensureTables();
    const pool = getPool();

    const profile = await this.getUserKycProfile(params.userId);
    if (!profile.onboarding_session_id || profile.onboarding_session_id !== params.sessionId) {
      throw new Error('Session d’onboarding introuvable pour ce compte.');
    }

    const mime = String(params.mimeType || '').toLowerCase().trim();
    if (!ALLOWED_DOC_MIMES.has(mime)) {
      throw new Error('Format de fichier non autorisé. Formats acceptés : JPG, PNG, WEBP ou PDF.');
    }

    const base64Clean = String(params.fileBase64 || '').replace(/^data:[^;]+;base64,/, '');
    const buffer = Buffer.from(base64Clean, 'base64');
    if (!buffer.length) {
      throw new Error('Fichier vide ou corrompu.');
    }
    if (buffer.length > MAX_DOC_BYTES) {
      throw new Error('Le fichier dépasse la limite maximale de 10 Mo imposée par Nexus.');
    }

    const safeFileName = (params.fileName || `${params.documentType.toLowerCase()}.jpg`).replace(/[^a-zA-Z0-9._-]/g, '_');
    const formData = new FormData();
    formData.append('documentType', String(params.documentType || '').trim());
    formData.append('files', new Blob([buffer], { type: mime }), safeFileName);

    const res = await nexusFetch(
      `/v1/api/party/onboarding/session/${encodeURIComponent(params.sessionId)}/upload-doc`,
      {
        method: 'POST',
        body: formData
      }
    );

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const currentUploaded: any[] = Array.isArray(profile.uploaded_documents) ? profile.uploaded_documents : [];
    const filtered = currentUploaded.filter((d: any) => d?.documentType !== params.documentType);
    filtered.push({
      documentType: params.documentType,
      fileName: safeFileName,
      mimeType: mime,
      sizeBytes: buffer.length,
      uploadedAt: new Date().toISOString()
    });

    const updated = await pool.query(
      `UPDATE public.nexus_kyc_profiles
       SET uploaded_documents = $1::jsonb, updated_at = now()
       WHERE user_id = $2
       RETURNING *`,
      [JSON.stringify(filtered), params.userId]
    );

    return updated.rows[0];
  }

  public static async submitOnboardingSession(userId: string, sessionId: string) {
    await this.ensureTables();
    const pool = getPool();

    const profile = await this.getUserKycProfile(userId);
    if (!profile.onboarding_session_id || profile.onboarding_session_id !== sessionId) {
      throw new Error('Session d’onboarding introuvable pour ce compte.');
    }

    const res = await nexusFetch(
      `/v1/api/party/onboarding/session/${encodeURIComponent(sessionId)}/submit`,
      { method: 'POST' }
    );

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const data = res.data || {};
    const newStatus = String(data.status || 'UNDER_VERIFICATION');
    const partyKey = String(data.partyKey || profile.nexus_party_key || '');

    const updated = await pool.query(
      `UPDATE public.nexus_kyc_profiles
       SET kyc_status = $1,
           nexus_party_key = COALESCE(NULLIF($2, ''), nexus_party_key),
           last_synced_at = now(),
           updated_at = now()
       WHERE user_id = $3
       RETURNING *`,
      [newStatus, partyKey, userId]
    );

    return updated.rows[0];
  }

  public static async syncOnboardingSession(userId: string) {
    await this.ensureTables();
    const pool = getPool();

    const profile = await this.getUserKycProfile(userId);
    if (!profile.onboarding_session_id) {
      return profile;
    }

    const res = await nexusFetch(
      `/v1/api/party/onboarding/session/${encodeURIComponent(profile.onboarding_session_id)}`,
      { method: 'GET' }
    );

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const data = res.data || {};
    const newStatus = String(data.status || profile.kyc_status);
    const partyKey = String(data.partyKey || profile.nexus_party_key || '');
    const requiredDocuments = Array.isArray(data.requiredDocument) && data.requiredDocument.length > 0
      ? data.requiredDocument
      : profile.required_documents;

    const updated = await pool.query(
      `UPDATE public.nexus_kyc_profiles
       SET kyc_status = $1,
           nexus_party_key = COALESCE(NULLIF($2, ''), nexus_party_key),
           required_documents = $3::jsonb,
           last_synced_at = now(),
           updated_at = now()
       WHERE user_id = $4
       RETURNING *`,
      [newStatus, partyKey, JSON.stringify(requiredDocuments || []), userId]
    );

    return updated.rows[0];
  }

  public static async listUserCards(userId: string) {
    await this.ensureTables();
    const pool = getPool();
    const cardsRes = await pool.query(
      `SELECT card_id, user_id, party_key, card_name, card_category, last4,
              expiration_date, status, payment_method_id, store_id, merchant_key,
              created_at, updated_at
       FROM public.nexus_virtual_cards
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const txRes = await pool.query(
      `SELECT event_id, card_id, last4, card_category, transaction_name, reference,
              transaction_type, base_amount, total_amount, fee_amount, currency_code,
              merchant_country, running_balance, status, created_at
       FROM public.nexus_card_transactions
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [userId]
    );

    return {
      cards: cardsRes.rows,
      transactions: txRes.rows
    };
  }

  public static async issueVirtualCard(userId: string, cardName: string) {
    await this.ensureTables();
    const pool = getPool();

    const cleanName = String(cardName || '').trim();
    if (!cleanName || cleanName.length < 2) {
      throw new Error('Veuillez saisir le nom à afficher sur la carte.');
    }

    const profile = await this.getUserKycProfile(userId);
    if (profile.kyc_status !== 'VERIFIED' || !profile.nexus_party_key) {
      throw new Error('Votre KYC doit être validé (VERIFIED) par Nexus avant de pouvoir émettre une carte.');
    }

    // Confirm active party directly with Nexus before issuing
    const activePartyRes = await nexusFetch(
      `/v1/api/party/object/${encodeURIComponent(profile.nexus_party_key)}/active`,
      { method: 'GET' }
    );
    if (!activePartyRes.ok) {
      throw new Error(extractNexusErrorMessage(activePartyRes.data, activePartyRes.rawText, activePartyRes.status));
    }
    const activeParty = activePartyRes.data || {};
    const partyStatus = String(activeParty.onboardingSessionStatus || '');
    const hasCardCap = Array.isArray(activeParty.capacities)
      ? activeParty.capacities.some((c: any) => c?.code === 'CAN_MANAGE_CARDS' && c?.enabled)
      : true;

    if (partyStatus && partyStatus !== 'VERIFIED') {
      throw new Error(`Statut Party Nexus invalide pour émission (${partyStatus}).`);
    }
    if (!hasCardCap) {
      throw new Error('La capacité CAN_MANAGE_CARDS n’est pas activée sur votre Party Nexus.');
    }

    const res = await nexusFetch('/v1/api/cards/virtual-registration', {
      method: 'POST',
      body: JSON.stringify({
        cardName: cleanName,
        partyId: profile.nexus_party_key
      })
    });

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const card = res.data || {};
    const cardId = String(card.cardId ?? '');
    if (!cardId) {
      throw new Error('Réponse Nexus invalide : cardId manquant.');
    }

    const inserted = await pool.query(
      `INSERT INTO public.nexus_virtual_cards
         (card_id, user_id, party_key, card_name, card_category, last4, expiration_date, status, payment_method_id, store_id, merchant_key, updated_at)
       VALUES ($1, $2, $3, $4, 'VIRTUAL', $5, $6, $7, $8, $9, $10, now())
       ON CONFLICT (card_id) DO UPDATE SET
         status = EXCLUDED.status,
         card_name = EXCLUDED.card_name,
         last4 = EXCLUDED.last4,
         expiration_date = EXCLUDED.expiration_date,
         payment_method_id = EXCLUDED.payment_method_id,
         updated_at = now()
       RETURNING *`,
      [
        cardId,
        userId,
        profile.nexus_party_key,
        String(card.cardName || cleanName),
        String(card.last4Digits || '••••'),
        String(card.expirationDate || ''),
        String(card.status || 'PRE_ACTIVE'),
        card.paymentMethodId ? String(card.paymentMethodId) : null,
        card.storeId ? String(card.storeId) : null,
        card.merchantKey ? String(card.merchantKey) : null
      ]
    );

    return inserted.rows[0];
  }

  private static async getOwnedCard(userId: string, cardId: string) {
    await this.ensureTables();
    const pool = getPool();
    const res = await pool.query(
      'SELECT * FROM public.nexus_virtual_cards WHERE card_id = $1 AND user_id = $2 LIMIT 1',
      [String(cardId), userId]
    );
    if (!res.rowCount) {
      throw new Error('Carte Nexus introuvable pour cet utilisateur.');
    }
    return res.rows[0];
  }

  public static async toggleFreezeCard(userId: string, cardId: string, freeze: boolean) {
    const owned = await this.getOwnedCard(userId, cardId);
    if (owned.status === 'TERMINATED' || owned.status === 'IN_TERMINATION') {
      throw new Error('Une carte résiliée ne peut plus être modifiée.');
    }

    const numericId = Number(cardId);
    const res = await nexusFetch('/v1/api/cards/freeze', {
      method: 'PUT',
      body: JSON.stringify({
        cardId: Number.isFinite(numericId) ? numericId : cardId,
        cardCategory: owned.card_category || 'VIRTUAL',
        freeze: Boolean(freeze)
      })
    });

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const newStatus = freeze ? 'FROZEN' : 'ACTIVE';
    const updated = await getPool().query(
      'UPDATE public.nexus_virtual_cards SET status = $1, updated_at = now() WHERE card_id = $2 AND user_id = $3 RETURNING *',
      [newStatus, String(cardId), userId]
    );
    return updated.rows[0];
  }

  public static async getSecureCardViewUrl(userId: string, cardId: string): Promise<string> {
    const owned = await this.getOwnedCard(userId, cardId);
    const category = encodeURIComponent(owned.card_category || 'VIRTUAL');
    const res = await nexusFetch(`/v1/api/cards/${encodeURIComponent(cardId)}/view-details?cardCategory=${category}`, {
      method: 'GET'
    });

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    if (typeof res.data === 'string' && res.data.startsWith('http')) {
      return res.data.trim();
    }
    if (res.data && typeof res.data === 'object') {
      const candidate = res.data.url || res.data.viewUrl || res.data.redirectUrl || res.data.link;
      if (typeof candidate === 'string' && candidate.startsWith('http')) {
        return candidate.trim();
      }
    }
    if (typeof res.rawText === 'string' && res.rawText.trim().startsWith('http')) {
      return res.rawText.trim();
    }
    throw new Error('URL sécurisée PCI DSS non renvoyée par Nexus.');
  }

  public static async terminateCard(userId: string, cardId: string) {
    const owned = await this.getOwnedCard(userId, cardId);
    const numericId = Number(cardId);

    const res = await nexusFetch('/v1/api/cards/terminate', {
      method: 'DELETE',
      body: JSON.stringify({
        cardId: Number.isFinite(numericId) ? numericId : cardId,
        cardCategory: owned.card_category || 'VIRTUAL'
      })
    });

    if (!res.ok) {
      throw new Error(extractNexusErrorMessage(res.data, res.rawText, res.status));
    }

    const updated = await getPool().query(
      "UPDATE public.nexus_virtual_cards SET status = 'TERMINATED', updated_at = now() WHERE card_id = $1 AND user_id = $2 RETURNING *",
      [String(cardId), userId]
    );
    return updated.rows[0];
  }

  public static verifyWebhookSignature(
    headers: Record<string, string | string[] | undefined>,
    rawBody: string
  ): boolean {
    const { webhookSecret } = getNexusConfig();
    if (!webhookSecret) return false;

    const sigRaw = headers['x-signature'] ?? headers['X-SIGNATURE'];
    const tsRaw = headers['x-timestamp'] ?? headers['X-TIMESTAMP'];
    const signature = Array.isArray(sigRaw) ? sigRaw[0] : sigRaw;
    const timestamp = Array.isArray(tsRaw) ? tsRaw[0] : tsRaw;

    if (!signature || !timestamp) return false;

    const expected = crypto
      .createHmac('sha512', webhookSecret)
      .update(String(timestamp) + String(rawBody))
      .digest('hex');

    const a = Buffer.from(String(signature).trim(), 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }

  public static async handleWebhookEvent(
    headers: Record<string, string | string[] | undefined>,
    rawBody: string
  ): Promise<{ accepted: boolean; duplicate?: boolean; eventType?: string }> {
    if (!this.verifyWebhookSignature(headers, rawBody)) {
      throw new Error('INVALID_SIGNATURE');
    }

    const payload = JSON.parse(rawBody);
    const eventId = String(payload?.id || crypto.createHash('sha256').update(rawBody).digest('hex'));
    const eventType = String(payload?.type || 'unknown');

    // Optional merchantKey cross-check if configured
    const { merchantKey } = getNexusConfig();
    const payloadMerchantKey = payload?.operatorDetails?.merchantKey || payload?.data?.object?.apiOperatorDetails?.merchantKey;
    if (merchantKey && payloadMerchantKey && String(payloadMerchantKey) !== merchantKey) {
      throw new Error('MERCHANT_KEY_MISMATCH');
    }

    await this.ensureTables();
    const pool = getPool();

    // Idempotency guard
    const existing = await pool.query(
      'SELECT event_id FROM public.nexus_webhook_events WHERE event_id = $1 LIMIT 1',
      [eventId]
    );
    if (existing.rowCount) {
      return { accepted: true, duplicate: true, eventType };
    }

    await pool.query(
      'INSERT INTO public.nexus_webhook_events (event_id, event_type, payload) VALUES ($1, $2, $3::jsonb) ON CONFLICT (event_id) DO NOTHING',
      [eventId, eventType, JSON.stringify(payload)]
    );

    const obj = payload?.data?.object || {};

    if (eventType === 'partyOnboardingSession.statusUpdated') {
      const sessionId = String(obj.onboardingSessionId || obj.sessionId || obj.key || '');
      const partyKey = String(obj.partyKey || obj.partyId || '');
      const newStatus = String(obj.newStatus || obj.status || '');
      const reason = obj.reason || obj.rejectionReason || null;

      if (newStatus && (sessionId || partyKey)) {
        await pool.query(
          `UPDATE public.nexus_kyc_profiles
           SET kyc_status = $1,
               nexus_party_key = COALESCE(NULLIF($2, ''), nexus_party_key),
               rejection_reason = COALESCE($3, rejection_reason),
               last_synced_at = now(),
               updated_at = now()
           WHERE ($4 <> '' AND onboarding_session_id = $4)
              OR ($2 <> '' AND nexus_party_key = $2)`,
          [newStatus, partyKey, reason ? String(reason) : null, sessionId]
        );
      }
    } else if (eventType === 'cardManagement.onlineTransactions') {
      const cardId = String(obj.cardId ?? '');
      let ownerUserId: string | null = null;
      if (cardId) {
        const cardRes = await pool.query(
          'SELECT user_id FROM public.nexus_virtual_cards WHERE card_id = $1 LIMIT 1',
          [cardId]
        );
        if (cardRes.rowCount) {
          ownerUserId = cardRes.rows[0].user_id;
        }
      }

      await pool.query(
        `INSERT INTO public.nexus_card_transactions
           (event_id, card_id, user_id, last4, card_category, transaction_name, reference,
            transaction_type, base_amount, total_amount, fee_amount, currency_code,
            merchant_country, running_balance, status, raw_payload)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb)
         ON CONFLICT (event_id) DO NOTHING`,
        [
          eventId,
          cardId,
          ownerUserId,
          obj.lastFourDigits ? String(obj.lastFourDigits) : null,
          obj.cardCategory ? String(obj.cardCategory) : 'VIRTUAL',
          obj.transactionName ? String(obj.transactionName) : null,
          obj.reference ? String(obj.reference) : null,
          obj.transactionType ? String(obj.transactionType) : null,
          Number.isFinite(Number(obj.baseAmount)) ? Number(obj.baseAmount) : null,
          Number.isFinite(Number(obj.totalAmount)) ? Number(obj.totalAmount) : null,
          Number.isFinite(Number(obj.fees?.totalFees)) ? Number(obj.fees.totalFees) : null,
          obj.fees?.currencyCode ? String(obj.fees.currencyCode) : 'XAF',
          obj.merchantCountry ? String(obj.merchantCountry) : null,
          Number.isFinite(Number(obj.runningBalance)) ? Number(obj.runningBalance) : null,
          obj.status ? String(obj.status) : null,
          JSON.stringify(payload)
        ]
      );
    }

    return { accepted: true, eventType };
  }
}
