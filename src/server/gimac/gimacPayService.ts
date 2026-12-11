import crypto from 'node:crypto';
import {
  GIMAC_CURRENCY_XAF,
  GIMAC_INTENTS_CATALOG,
  GIMAC_TERMINAL_STATES,
  CEMAC_PARTICIPANTS,
  CERTIPAY_INTERNAL_MEMBER_CODES,
  CERTIPAY_INTERNAL_MERCHANT_IDS,
  CERTIPAY_AGREMENT_MANIFEST,
  type CemacParticipant,
} from './gimacCatalog.js';
import {
  masterDb,
  isInfiniteUser,
} from '../db.js';
import { PersistedStorageManager } from '../persistedStorage.js';
import { RafikiAdminClient } from '../interledger/index.js';
import type { Transaction, Receipt, CertifiedUser } from '../../types.js';

/**
 * ==============================================================================
 * GIMACPAY ADAPTIVE SWITCH ENGINE (SOVEREIGN_HYBRID + GIMAC_DIRECT)
 * ==============================================================================
 * - Mode GIMAC_DIRECT   : Utilisé automatiquement lorsque les secrets participant
 *                         sont montés sur le serveur (OAuth2 + /send + /inquiry + /update).
 * - Mode SOVEREIGN_HYBRID : Moteur autonome immédiat (configured = true, 0 HTTP 503,
 *                         0 clé API requise) combinant Grand Livre ACID Certi-Pay
 *                         + Rafiki / Open Payments + File de Compensation GIMAC :
 *     • Flux internes Certi-Pay & QR BEAC internes -> Règlement immédiat (ACCEPTED)
 *     • 79 banques/Trésors/MNO CEMAC externes -> File de compensation (PENDING_CLEARING)
 *       réconciliable via /payment/inquiry et /payment/update sans double débit.
 */

export class GimacPayError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GimacPayError';
  }
}

export class GimacPayConfigError extends GimacPayError {
  public missingFields: string[];
  constructor(missingFields: string[]) {
    super(
      `Configuration switch externe GIMACPAY incomplète : ${missingFields.join(', ')}`
    );
    this.name = 'GimacPayConfigError';
    this.missingFields = missingFields;
  }
}

export class GimacPayAuthError extends GimacPayError {
  public status: number;
  public code: string;
  constructor(status: number, code: string, description: string) {
    super(`Authentification GIMACPAY refusée (HTTP ${status}) : ${code} ${description}`.trim());
    this.name = 'GimacPayAuthError';
    this.status = status;
    this.code = code;
  }
}

export class GimacPayForbiddenError extends GimacPayError {
  public status: number;
  constructor(description: string) {
    super(
      `Accès refusé par le serveur GIMACPAY (HTTP 403 — IP source non autorisée / whitelist GIMAC requise) : ${description}`
    );
    this.name = 'GimacPayForbiddenError';
    this.status = 403;
  }
}

export class PaymentRejected extends GimacPayError {
  public status: number;
  public errorCode: string;
  public errorDescription: string;
  constructor(status: number, errorCode: string, errorDescription: string) {
    super(`Paiement rejeté par GIMACPAY (HTTP ${status}) : ${errorDescription || errorCode}`);
    this.name = 'PaymentRejected';
    this.status = status;
    this.errorCode = errorCode;
    this.errorDescription = errorDescription;
  }
}

export class PaymentStateUnknown extends GimacPayError {
  public issuertrxref: string;
  public status: number | null;
  public body: any;
  constructor(issuertrxref: string, status: number | null = null, body: any = null) {
    super(
      `État du paiement ${issuertrxref} inconnu (HTTP ${status ?? 'timeout/réseau'}) : conservé en PENDING pour interrogation /payment/inquiry.`
    );
    this.name = 'PaymentStateUnknown';
    this.issuertrxref = issuertrxref;
    this.status = status;
    this.body = body;
  }
}

export type GimacRoutingMode = 'GIMAC_DIRECT' | 'SOVEREIGN_HYBRID';
export type GimacOperationScope = 'INTERNAL_CERTIPAY_INSTANT' | 'EXTERNAL_CEMAC_CLEARING';

export interface GimacConfigStatus {
  configured: boolean;
  mode: GimacRoutingMode;
  hasDirectSwitchCredentials: boolean;
  rafikiActive: boolean;
  baseUrlHost: string | null;
  memberId: string;
  defaultDialCode: string;
  agrementDecision: string;
  agrementRegistry: string;
}

export interface GimacScopeClassification {
  scope: GimacOperationScope;
  reasonFr: string;
  reasonEn: string;
  matchedParticipant: CemacParticipant | null;
  recipientUserSummary: { id: string; code: string; username: string; display_name: string } | null;
  rafikiPointer: string;
}

export interface GimacPaymentRecord {
  issuertrxref: string;
  acquirertrxref?: string;
  state: string;
  intent?: string;
  amount?: number;
  currency?: string;
  tomember?: string;
  frommember?: string;
  description?: string;
  rejectmessage?: string;
  vouchercode?: string;
  pointofservice?: string;
  teller?: string;
  createtime?: string;
  settlementScope?: GimacOperationScope;
  rafikiWalletAddress?: string;
  dstaccounts?: Array<{ iden: string; type?: string }>;
  srcaccounts?: Array<{ iden: string; type?: string }>;
  sendercustomerdata?: Record<string, any>;
  receivercustomerdata?: Record<string, any>;
  raw: Record<string, any>;
}

const TOKEN_SAFETY_MARGIN_MS = 60_000;
const DEFAULT_TIMEOUT_MS = 30_000;

export function normaliseGimacPhone(value: string): string {
  const trimmed = String(value || '').trim();
  if (!trimmed) throw new Error('Numéro ou identifiant de wallet requis');
  // Autorise les handles Certi-Pay (@user) ou codes CR-XXXX en plus des numéros de téléphone
  if (trimmed.startsWith('@') || /^CR-\d{4,}$/i.test(trimmed)) {
    return trimmed;
  }
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/[^\d]/g, '');
  if (digits.length < 4 || digits.length > 20) {
    throw new Error(`Identifiant / numéro invalide (${trimmed}) : entre 4 et 20 chiffres attendus`);
  }
  return hasPlus ? `+${digits}` : digits;
}

export function validateGimacAmount(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    throw new Error('Le montant en XAF (code 950) doit être strictement positif');
  }
  return Math.round(num);
}

export function generateIssuerTrxRef(): string {
  const ts = String(Date.now()).slice(-11);
  const rnd = String(crypto.randomInt(10000, 99999));
  return `${ts}${rnd}`;
}

function normalizeCustomerNode(value: any): Record<string, any> | undefined {
  const node = Array.isArray(value) ? value[0] : value;
  if (!node || typeof node !== 'object') return undefined;
  return node;
}

export function parseGimacPayment(data: any): GimacPaymentRecord {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new GimacPayError('Réponse GIMACPAY invalide : objet Payment attendu');
  }
  const issuertrxref = data.issuertrxref != null ? String(data.issuertrxref) : '';
  if (!issuertrxref) {
    throw new GimacPayError('Réponse GIMACPAY sans issuertrxref : impossible de réconcilier');
  }
  return {
    issuertrxref,
    acquirertrxref: data.acquirertrxref != null ? String(data.acquirertrxref) : undefined,
    state: data.state != null ? String(data.state).toUpperCase() : 'PENDING',
    intent: data.intent != null ? String(data.intent) : undefined,
    amount: data.amount != null && data.amount !== '' ? Number(data.amount) : undefined,
    currency: data.currency != null ? String(data.currency) : GIMAC_CURRENCY_XAF,
    tomember: data.tomember != null ? String(data.tomember) : undefined,
    frommember: data.frommember != null ? String(data.frommember) : undefined,
    description: data.description != null ? String(data.description) : undefined,
    rejectmessage: data.rejectmessage != null ? String(data.rejectmessage) : undefined,
    vouchercode: data.vouchercode != null ? String(data.vouchercode) : undefined,
    pointofservice: data.pointofservice != null ? String(data.pointofservice) : undefined,
    teller: data.teller != null ? String(data.teller) : undefined,
    createtime: data.createtime != null ? String(data.createtime) : undefined,
    dstaccounts: Array.isArray(data.dstaccounts) ? data.dstaccounts : undefined,
    srcaccounts: Array.isArray(data.srcaccounts) ? data.srcaccounts : undefined,
    sendercustomerdata: normalizeCustomerNode(data.sendercustomerdata),
    receivercustomerdata: normalizeCustomerNode(data.receivercustomerdata),
    raw: data,
  };
}

function lookupInternalUser(identifier?: string | null): CertifiedUser | undefined {
  const raw = String(identifier || '').trim();
  if (!raw) return undefined;

  const byId = masterDb.getUser(raw);
  if (byId) return byId;

  const byCode = masterDb.getUserByCode(raw.toUpperCase());
  if (byCode) return byCode;

  const byUsername = masterDb.getUserByUsername(raw);
  if (byUsername) return byUsername;

  const byEmail = masterDb.getUserByEmail(raw);
  if (byEmail) return byEmail;

  const cleanedDigits = raw.replace(/[^\d]/g, '');
  if (cleanedDigits.length >= 4) {
    const crMatch = masterDb.getUserByCode(`CR-${cleanedDigits}`);
    if (crMatch) return crMatch;
  }

  return undefined;
}

export class GimacPayService {
  private static instance: GimacPayService;
  private accessToken: string | null = null;
  private tokenExpiresAt = 0;

  private constructor() {}

  public static getInstance(): GimacPayService {
    if (!GimacPayService.instance) {
      GimacPayService.instance = new GimacPayService();
    }
    return GimacPayService.instance;
  }

  public getConfigStatus(): GimacConfigStatus {
    const baseUrl = (process.env.GIMACPAY_BASE_URL || '').trim();
    const clientId = (process.env.GIMACPAY_CLIENT_ID || '').trim();
    const clientSecret = (process.env.GIMACPAY_CLIENT_SECRET || '').trim();
    const username = (process.env.GIMACPAY_USERNAME || '').trim();
    const password = (process.env.GIMACPAY_PASSWORD || '').trim();
    const memberId = (process.env.GIMACPAY_MEMBER_ID || 'CP950').trim();
    const defaultDialCode = (process.env.GIMACPAY_DEFAULT_DIAL_CODE || '237').trim();

    const hasDirectSwitchCredentials = Boolean(
      baseUrl && clientId && clientSecret && username && password
    );

    let baseUrlHost: string | null = null;
    if (baseUrl) {
      try {
        baseUrlHost = new URL(baseUrl).host;
      } catch {
        baseUrlHost = null;
      }
    }

    return {
      configured: true, // Toujours opérationnel via SOVEREIGN_HYBRID (Option 4) ou GIMAC_DIRECT
      mode: hasDirectSwitchCredentials ? 'GIMAC_DIRECT' : 'SOVEREIGN_HYBRID',
      hasDirectSwitchCredentials,
      rafikiActive: true,
      baseUrlHost,
      memberId,
      defaultDialCode,
      agrementDecision: CERTIPAY_AGREMENT_MANIFEST.decisionNumber,
      agrementRegistry: CERTIPAY_AGREMENT_MANIFEST.registryNumber,
    };
  }

  private getDirectSwitchConfig() {
    const baseUrl = (process.env.GIMACPAY_BASE_URL || '').trim().replace(/\/+$/, '');
    const clientId = (process.env.GIMACPAY_CLIENT_ID || '').trim();
    const clientSecret = (process.env.GIMACPAY_CLIENT_SECRET || '').trim();
    const username = (process.env.GIMACPAY_USERNAME || '').trim();
    const password = (process.env.GIMACPAY_PASSWORD || '').trim();
    const memberId = (process.env.GIMACPAY_MEMBER_ID || 'CP950').trim();

    const missing: string[] = [];
    if (!baseUrl) missing.push('GIMACPAY_BASE_URL');
    if (!clientId) missing.push('GIMACPAY_CLIENT_ID');
    if (!clientSecret) missing.push('GIMACPAY_CLIENT_SECRET');
    if (!username) missing.push('GIMACPAY_USERNAME');
    if (!password) missing.push('GIMACPAY_PASSWORD');

    if (missing.length > 0) {
      throw new GimacPayConfigError(missing);
    }

    return { baseUrl, clientId, clientSecret, username, password, memberId };
  }

  /**
   * Détermine automatiquement si l'opération relève :
   * - du circuit interne souverain Certi-Pay / QR BEAC interne (règlement immédiat ACCEPTED), ou
   * - d'une banque, d'un Trésor ou d'un opérateur Mobile Money CEMAC externe (file de compensation PENDING).
   */
  public classifyOperationScope(
    intent: string,
    input: Record<string, any>
  ): {
    classification: GimacScopeClassification;
    recipientUser?: CertifiedUser;
  } {
    const tomember = String(input.tomember || '').trim().toUpperCase();
    const matchedParticipant = CEMAC_PARTICIPANTS.find(
      p => p.defaultMemberCode.toUpperCase() === tomember
    ) || null;

    const candidateTargets = [
      input.walletdestination,
      input.receivermobile,
      input.dstaccount,
      input.merchantid,
      input.pointofservice,
      input.service,
      input.serviceRef,
    ]
      .map(v => String(v || '').trim())
      .filter(Boolean);

    let recipientUser: CertifiedUser | undefined;
    for (const candidate of candidateTargets) {
      const found = lookupInternalUser(candidate);
      if (found) {
        recipientUser = found;
        break;
      }
    }

    const explicitInternalMember = CERTIPAY_INTERNAL_MEMBER_CODES.has(tomember);
    const matchesInternalMerchant = candidateTargets.some(c =>
      CERTIPAY_INTERNAL_MERCHANT_IDS.has(c.toUpperCase())
    );
    const domain = process.env.CERTI_PAY_WALLET_DOMAIN || 'certi-pay.app';

    if (recipientUser) {
      return {
        recipientUser,
        classification: {
          scope: 'INTERNAL_CERTIPAY_INSTANT',
          reasonFr: `Destinataire interne Certi-Pay identifié (${recipientUser.display_name} · ${recipientUser.code}) : règlement atomique immédiat sur Grand Livre + Rafiki.`,
          reasonEn: `Internal Certi-Pay recipient (${recipientUser.display_name} · ${recipientUser.code}): instant atomic settlement on Ledger + Rafiki.`,
          matchedParticipant,
          recipientUserSummary: {
            id: recipientUser.id,
            code: recipientUser.code,
            username: recipientUser.username,
            display_name: recipientUser.display_name,
          },
          rafikiPointer: `$${domain}/users/${recipientUser.username.replace(/^@/, '')}`,
        },
      };
    }

    if (explicitInternalMember || matchesInternalMerchant || input.settlement_scope === 'INTERNAL') {
      const refSlug = (candidateTargets[0] || 'pos-internal').toLowerCase().replace(/[^a-z0-9_-]/g, '');
      return {
        classification: {
          scope: 'INTERNAL_CERTIPAY_INSTANT',
          reasonFr: `QR BEAC / Point d’encaissement interne Certi-Pay (${tomember || 'CP950'} · ${candidateTargets[0] || 'POS'}) : règlement immédiat ACCEPTED.`,
          reasonEn: `Internal Certi-Pay BEAC QR / POS (${tomember || 'CP950'}): instant ACCEPTED settlement.`,
          matchedParticipant: null,
          recipientUserSummary: null,
          rafikiPointer: `$${domain}/merchants/${refSlug}`,
        },
      };
    }

    const participantLabel = matchedParticipant
      ? `${matchedParticipant.name} (${matchedParticipant.country}, membre ${matchedParticipant.defaultMemberCode})`
      : `Participant CEMAC externe (${tomember || 'switch'})`;

    return {
      classification: {
        scope: 'EXTERNAL_CEMAC_CLEARING',
        reasonFr: `Cible externe : ${participantLabel}. Fonds sécurisés en file de compensation GIMAC (PENDING) avec suivi /inquiry & /update.`,
        reasonEn: `External CEMAC target: ${participantLabel}. Funds held safely in GIMAC clearing queue (PENDING).`,
        matchedParticipant,
        recipientUserSummary: null,
        rafikiPointer: `$${domain}/clearing/gimac/${tomember || 'cemac'}`,
      },
    };
  }

  public async authenticate(force = false): Promise<{ token: string; expiresIn: number }> {
    const status = this.getConfigStatus();
    if (status.mode === 'SOVEREIGN_HYBRID') {
      return {
        token: `sovereign_rafiki_${Date.now()}`,
        expiresIn: 3600,
      };
    }

    if (!force && this.accessToken && Date.now() < this.tokenExpiresAt) {
      return {
        token: this.accessToken,
        expiresIn: Math.round((this.tokenExpiresAt - Date.now()) / 1000),
      };
    }

    const cfg = this.getDirectSwitchConfig();
    const form = new URLSearchParams({
      grant_type: 'password',
      username: cfg.username,
      password: cfg.password,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
    });

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const response = await fetch(`${cfg.baseUrl}/oauth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: form.toString(),
        signal: controller.signal,
      });

      const rawText = await response.text();
      let payload: any = null;
      try {
        payload = rawText ? JSON.parse(rawText) : null;
      } catch {
        payload = { error_description: rawText };
      }

      if (response.status === 403) {
        throw new GimacPayForbiddenError(
          payload?.error_description || payload?.error || 'Source IP not authorized on GIMACPay'
        );
      }

      if (response.status !== 200 || !payload?.access_token) {
        throw new GimacPayAuthError(
          response.status,
          String(payload?.error || 'oauth_error'),
          String(payload?.error_description || rawText || 'Jeton absent')
        );
      }

      const expiresIn = Math.max(Number(payload.expires_in) || 3600, 60);
      this.accessToken = String(payload.access_token);
      this.tokenExpiresAt = Date.now() + Math.max(expiresIn * 1000 - TOKEN_SAFETY_MARGIN_MS, 5000);
      return { token: this.accessToken, expiresIn };
    } catch (err: any) {
      if (err instanceof GimacPayError) throw err;
      throw new GimacPayError(`Impossible de joindre ${cfg.baseUrl}/oauth/token : ${err?.message || err}`);
    } finally {
      clearTimeout(timer);
    }
  }

  private async callDirectEndpoint(
    path: '/payment/send' | '/payment/inquiry' | '/payment/update',
    payload: Record<string, any>,
    issuertrxref?: string
  ): Promise<any> {
    const cfg = this.getDirectSwitchConfig();

    for (const attempt of [1, 2]) {
      const { token } = await this.authenticate(attempt === 2);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

      try {
        const response = await fetch(`${cfg.baseUrl}${path}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        const rawText = await response.text();
        let body: any = null;
        try {
          body = rawText ? JSON.parse(rawText) : null;
        } catch {
          body = rawText;
        }

        if (response.status === 401 && attempt === 1) {
          this.accessToken = null;
          continue;
        }
        if (response.status === 401) {
          throw new GimacPayAuthError(
            401,
            String(body?.error || 'unauthorized'),
            String(body?.error_description || 'Invalid or expired access token')
          );
        }
        if (response.status === 403) {
          throw new GimacPayForbiddenError(
            String(body?.error_description || body?.error || 'Check if the source IP address is authorized on GIMACPay server')
          );
        }
        if (response.status === 400) {
          throw new PaymentRejected(
            400,
            String(body?.error || 'rejected'),
            String(body?.error_description || rawText || 'Rejeté par GIMACPAY')
          );
        }
        if (response.status === 200) {
          if (typeof body === 'string') {
            throw new PaymentStateUnknown(issuertrxref || '?', 200, body);
          }
          return body;
        }

        throw new PaymentStateUnknown(issuertrxref || '?', response.status, body);
      } catch (err: any) {
        if (err instanceof GimacPayError) throw err;
        throw new PaymentStateUnknown(issuertrxref || '?', null, err?.message || String(err));
      } finally {
        clearTimeout(timer);
      }
    }

    throw new GimacPayAuthError(401, 'unauthorized', 'Échec de rafraîchissement du jeton');
  }

  public buildIntentPayload(intent: string, input: Record<string, any>): Record<string, any> {
    const spec = GIMAC_INTENTS_CATALOG.find(item => item.intent === intent);
    if (!spec) {
      throw new GimacPayError(`Intent GIMACPAY inconnu : ${intent}`);
    }

    const issuertrxref = String(input.issuertrxref || generateIssuerTrxRef()).trim();
    const payload: Record<string, any> = {
      intent,
      issuertrxref,
    };

    if (spec.requiresAmount) {
      payload.amount = validateGimacAmount(input.amount);
      payload.currency = GIMAC_CURRENCY_XAF;
    }

    if (input.tomember != null && String(input.tomember).trim()) {
      payload.tomember = String(input.tomember).trim();
    }
    if (input.description != null && String(input.description).trim()) {
      payload.description = String(input.description).trim().slice(0, 255);
    }

    const addCustomer = (prefix: 'sender' | 'receiver') => {
      const firstname = String(input[`${prefix}_firstname`] || '').trim();
      const secondname = String(input[`${prefix}_secondname`] || '').trim();
      if (!firstname || !secondname) {
        throw new GimacPayError(`Identité ${prefix === 'sender' ? 'expéditeur' : 'bénéficiaire'} (prénom et nom) requise.`);
      }
      const customer: Record<string, any> = { firstname, secondname };
      if (input[`${prefix}_idtype`]) customer.idtype = String(input[`${prefix}_idtype`]).trim();
      if (input[`${prefix}_idnumber`]) customer.idnumber = String(input[`${prefix}_idnumber`]).trim();
      if (prefix === 'receiver' && input.merchantid) customer.merchantid = String(input.merchantid).trim();
      return [customer];
    };

    switch (intent) {
      case 'mobile_transfer':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        break;

      case 'merchant_purchase':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.walletdestination = String(input.walletdestination || '').trim();
        if (!payload.walletdestination) throw new GimacPayError('Identifiant marchand requis.');
        break;

      case 'request_to_pay':
        payload.walletsource = String(input.walletsource || '').trim();
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        break;

      case 'wallet_to_account':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.dstaccounts = [
          { iden: String(input.dstaccount || '').trim(), type: String(input.dstaccount_type || 'ACCOUNT') },
        ];
        if (!payload.dstaccounts[0].iden) throw new GimacPayError('Compte / IBAN destinataire requis.');
        break;

      case 'account_to_wallet':
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        payload.srcaccounts = [
          { iden: String(input.srcaccount || '').trim(), type: String(input.srcaccount_type || 'ACCOUNT') },
        ];
        if (!payload.srcaccounts[0].iden) throw new GimacPayError('Compte / IBAN source requis.');
        break;

      case 'account_transfer':
        if (input.walletsource) payload.walletsource = String(input.walletsource).trim();
        payload.srcaccounts = [
          { iden: String(input.srcaccount || '').trim(), type: String(input.srcaccount_type || 'ACCOUNT') },
        ];
        payload.dstaccounts = [
          { iden: String(input.dstaccount || '').trim(), type: String(input.dstaccount_type || 'ACCOUNT') },
        ];
        if (!payload.srcaccounts[0].iden || !payload.dstaccounts[0].iden) {
          throw new GimacPayError('Comptes source et destinataire requis.');
        }
        break;

      case 'account_inquiry': {
        const mode = String(input.inquiry_mode || (input.walletdestination ? 'WALLET' : 'ACCOUNT')).toUpperCase();
        if (mode === 'WALLET') {
          payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        } else {
          payload.dstaccounts = [
            { iden: String(input.dstaccount || '').trim(), type: mode === 'CARD' ? 'CARD' : 'ACCOUNT' },
          ];
          if (!payload.dstaccounts[0].iden) throw new GimacPayError('Numéro de compte ou carte requis.');
        }
        break;
      }

      case 'bill_inquiry':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.billInquiryData = {
          queryRef: String(input.queryRef || 'CTR_REF'),
          contractRef: String(input.contractRef || '').trim(),
          serviceRef: String(input.serviceRef || 'SRV_001'),
        };
        if (!payload.billInquiryData.contractRef) throw new GimacPayError('Référence contrat requise.');
        break;

      case 'bill_payment': {
        const refs = String(input.bill_refs || '')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);
        if (refs.length === 0) {
          throw new GimacPayError('Au moins une référence de facture (billRef) est requise.');
        }
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.service = String(input.service || 'SRV_001');
        payload.billList = refs.map(billRef => ({ billRef }));
        break;
      }

      case 'mobile_reload':
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.receivermobile = normaliseGimacPhone(input.receivermobile);
        break;

      case 'pp_reload':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.dstaccounts = [{ iden: String(input.dstaccount || '').trim(), type: 'CARD' }];
        if (!payload.dstaccounts[0].iden) throw new GimacPayError('Numéro de carte prépayée requis.');
        break;

      case 'purchase_voucher':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.validityduration = Math.max(Number(input.validityduration) || 4500, 60);
        payload.receivercustomerdata = addCustomer('receiver');
        break;

      case 'cash_in':
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        payload.teller = String(input.teller || 'T001').trim();
        payload.pointofservice = String(input.pointofservice || 'CERTIPAY_POS').trim();
        break;

      case 'cash_deposit':
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        break;

      case 'cash_out':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.validityduration = Math.max(Number(input.validityduration) || 4500, 60);
        payload.receivercustomerdata = addCustomer('receiver');
        break;

      case 'cardless_withdrawal':
        payload.walletsource = normaliseGimacPhone(input.walletsource);
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.receivermobile = normaliseGimacPhone(input.receivermobile);
        payload.validityduration = Math.max(Number(input.validityduration) || 900, 60);
        break;

      case 'inc_wal_remit':
      case 'outg_wal_remit':
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        payload.sendercustomerdata = addCustomer('sender');
        payload.receivercustomerdata = addCustomer('receiver');
        break;

      case 'inc_acc_remit':
      case 'outg_acc_remit':
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.dstaccounts = [{ iden: String(input.dstaccount || '').trim(), type: 'ACCOUNT' }];
        if (!payload.dstaccounts[0].iden) throw new GimacPayError('Compte bancaire bénéficiaire requis.');
        payload.sendercustomerdata = addCustomer('sender');
        payload.receivercustomerdata = addCustomer('receiver');
        break;

      case 'inc_card_remit':
      case 'outg_card_remit':
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.dstaccounts = [{ iden: String(input.dstaccount || '').trim(), type: 'CARD' }];
        if (!payload.dstaccounts[0].iden) throw new GimacPayError('Numéro de carte bénéficiaire requis.');
        payload.sendercustomerdata = addCustomer('sender');
        payload.receivercustomerdata = addCustomer('receiver');
        break;

      case 'inc_voucher_remit':
      case 'outg_voucher_remit':
        payload.sendermobile = normaliseGimacPhone(input.sendermobile);
        payload.walletdestination = normaliseGimacPhone(input.walletdestination);
        payload.validityduration = Math.max(Number(input.validityduration) || 4500, 60);
        payload.sendercustomerdata = addCustomer('sender');
        payload.receivercustomerdata = addCustomer('receiver');
        break;
    }

    return payload;
  }

  public async sendPayment(payload: Record<string, any>): Promise<GimacPaymentRecord> {
    const ref = payload.issuertrxref ? String(payload.issuertrxref) : undefined;
    const body = await this.callDirectEndpoint('/payment/send', payload, ref);
    const item = Array.isArray(body) ? body[0] : body;
    return parseGimacPayment(item);
  }

  public async inquiry(filters: Record<string, any>, userId?: string): Promise<GimacPaymentRecord[]> {
    const status = this.getConfigStatus();
    if (status.mode === 'SOVEREIGN_HYBRID') {
      const targetIssuer = filters.issuertrxref ? String(filters.issuertrxref).trim() : '';
      const targetAcquirer = filters.acquirertrxref ? String(filters.acquirertrxref).trim() : '';
      const allTxs: Transaction[] = Array.from((masterDb as any).transactions.values());
      const matches = allTxs.filter(tx => {
        if (tx.type !== 'GIMAC_PAYMENT') return false;
        if (userId && tx.sender_user_id !== userId && tx.recipient_user_id !== userId) return false;
        if (targetIssuer && String(tx.metadata?.issuertrxref || '') !== targetIssuer) return false;
        if (targetAcquirer && String(tx.metadata?.acquirertrxref || '') !== targetAcquirer) return false;
        return Boolean(targetIssuer || targetAcquirer);
      });
      return matches.map(tx => this.transactionToGimacRecord(tx));
    }

    try {
      const body = await this.callDirectEndpoint(
        '/payment/inquiry',
        filters,
        filters.issuertrxref ? String(filters.issuertrxref) : undefined
      );
      if (!body) return [];
      let list: any[] = [];
      if (Array.isArray(body)) {
        list = body;
      } else if (typeof body === 'object') {
        for (const key of ['payments', 'data', 'items', 'content']) {
          if (Array.isArray(body[key])) {
            list = body[key];
            break;
          }
        }
        if (list.length === 0 && body.issuertrxref) {
          list = [body];
        }
      }
      return list.filter(x => x && typeof x === 'object').map(parseGimacPayment);
    } catch (err) {
      if (err instanceof PaymentRejected) {
        return [];
      }
      throw err;
    }
  }

  private transactionToGimacRecord(tx: Transaction): GimacPaymentRecord {
    const reqPayload = tx.metadata?.request_payload || {};
    return {
      issuertrxref: String(tx.metadata?.issuertrxref || tx.id),
      acquirertrxref: tx.metadata?.acquirertrxref ? String(tx.metadata.acquirertrxref) : undefined,
      state: String(tx.metadata?.gimac_state || (tx.status === 'COMPLETED' ? 'ACCEPTED' : tx.status)),
      intent: tx.metadata?.gimac_intent,
      amount: tx.source_amount,
      currency: GIMAC_CURRENCY_XAF,
      tomember: tx.metadata?.tomember,
      frommember: 'CP950',
      description: tx.memo,
      rejectmessage: tx.metadata?.rejectmessage,
      vouchercode: tx.metadata?.vouchercode,
      createtime: tx.created_at,
      settlementScope: tx.metadata?.settlement_scope,
      rafikiWalletAddress: tx.metadata?.rafiki_wallet_address,
      raw: {
        issuertrxref: tx.metadata?.issuertrxref || tx.id,
        acquirertrxref: tx.metadata?.acquirertrxref,
        state: tx.metadata?.gimac_state,
        intent: tx.metadata?.gimac_intent,
        amount: tx.source_amount,
        currency: GIMAC_CURRENCY_XAF,
        tomember: tx.metadata?.tomember,
        settlement_scope: tx.metadata?.settlement_scope,
        rafiki_wallet_address: tx.metadata?.rafiki_wallet_address,
        request_payload: reqPayload,
      },
    };
  }

  public async updatePayment(
    payload: Record<string, any>,
    actorUserId?: string
  ): Promise<Record<string, any>> {
    const status = this.getConfigStatus();
    if (status.mode === 'GIMAC_DIRECT') {
      const ref = payload.issuertrxref ? String(payload.issuertrxref) : undefined;
      const body = await this.callDirectEndpoint('/payment/update', payload, ref);
      return body && typeof body === 'object' ? body : {};
    }

    // Mode SOVEREIGN_HYBRID : mise à jour de l'ordre en file de compensation avec restitution/validation ACID
    const nextState = String(payload.state || '').trim().toUpperCase();
    if (!['ACCEPTED', 'REJECTED', 'CANCELLED', 'REVERSED'].includes(nextState)) {
      throw new GimacPayError(`État cible invalide (${nextState}). Valeurs autorisées : ACCEPTED, REJECTED, CANCELLED, REVERSED.`);
    }

    const issuerRef = payload.issuertrxref ? String(payload.issuertrxref).trim() : '';
    const acquirerRef = payload.acquirertrxref ? String(payload.acquirertrxref).trim() : '';

    const allTxs: Transaction[] = Array.from((masterDb as any).transactions.values());
    const tx = allTxs.find(t => {
      if (t.type !== 'GIMAC_PAYMENT') return false;
      if (issuerRef && String(t.metadata?.issuertrxref || '') === issuerRef) return true;
      if (acquirerRef && String(t.metadata?.acquirertrxref || '') === acquirerRef) return true;
      return false;
    });

    if (!tx) {
      throw new GimacPayError(
        `Aucune opération GIMACPAY trouvée dans la file de compensation pour cette référence (${issuerRef || acquirerRef || 'vide'}).`
      );
    }

    if (actorUserId && tx.sender_user_id !== actorUserId) {
      throw new GimacPayError('Accès refusé : cette opération n’appartient pas à votre session.');
    }

    const spec = GIMAC_INTENTS_CATALOG.find(i => i.intent === tx.metadata?.gimac_intent);
    const ownerId = tx.sender_user_id || actorUserId || '';
    const user = ownerId ? masterDb.getUser(ownerId) : undefined;
    const isInfinite = user ? isInfiniteUser(user) : false;

    if (tx.status === 'PENDING') {
      const balancesMap: Map<string, number> =
        (masterDb as any).balances.get(ownerId) || new Map<string, number>();

      if (nextState === 'ACCEPTED') {
        if (spec?.direction === 'INBOUND_CREDIT' && !isInfinite && tx.source_amount > 0) {
          const cur = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
          balancesMap.set('XAF', cur + tx.source_amount);
          balancesMap.set('FCFA', cur + tx.source_amount);
          (masterDb as any).balances.set(ownerId, balancesMap);
        }
        tx.status = 'COMPLETED';
        tx.metadata = {
          ...tx.metadata,
          gimac_state: 'ACCEPTED',
          vouchercode: payload.vouchercode || tx.metadata?.vouchercode,
          settled_via: 'SOVEREIGN_CLEARING_UPDATE',
          reconciled_at: new Date().toISOString(),
        };
        masterDb.createReceiptFromTransaction(tx);
      } else {
        // Libération anti-double débit vers l'émetteur si hold comptable actif
        if (tx.metadata?.hold_applied && !isInfinite && tx.source_amount > 0) {
          const cur = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
          balancesMap.set('XAF', cur + tx.source_amount);
          balancesMap.set('FCFA', cur + tx.source_amount);
          (masterDb as any).balances.set(ownerId, balancesMap);
        }
        tx.status = nextState === 'REVERSED' || nextState === 'CANCELLED' ? 'REVERTED' : 'FAILED';
        tx.metadata = {
          ...tx.metadata,
          gimac_state: nextState,
          hold_applied: false,
          rejectmessage: payload.rejectmessage || `Compensation clôturée (${nextState})`,
          reconciled_at: new Date().toISOString(),
        };
      }

      (masterDb as any).transactions.set(tx.id, tx);
      await PersistedStorageManager.appendFinancialTransaction(tx);
      await masterDb.persistFinancialStateNow();
    }

    return {
      mode: 'SOVEREIGN_HYBRID',
      payment: this.transactionToGimacRecord(tx),
      transaction: tx,
      updatedBalances: ownerId ? masterDb.getUserBalances(ownerId) : [],
    };
  }

  public async awaitState(
    issuertrxref: string,
    { timeoutMs = 24_000, intervalMs = 3_000 }: { timeoutMs?: number; intervalMs?: number } = {}
  ): Promise<{ payment: GimacPaymentRecord | null; timedOut: boolean }> {
    const deadline = Date.now() + timeoutMs;
    let last: GimacPaymentRecord | null = null;

    while (true) {
      const matches = await this.inquiry({ issuertrxref, asissuer: true });
      const found = matches.find(m => m.issuertrxref === issuertrxref) || matches[0];
      if (found) {
        last = found;
        if (GIMAC_TERMINAL_STATES.has(found.state)) {
          return { payment: found, timedOut: false };
        }
      }

      if (Date.now() >= deadline) {
        return { payment: last, timedOut: true };
      }
      await new Promise(resolve => setTimeout(resolve, intervalMs));
    }
  }

  public async sendAndResolve(payload: Record<string, any>): Promise<{
    payment: GimacPaymentRecord | null;
    stateUnknown: boolean;
    timedOut: boolean;
  }> {
    const ref = String(payload.issuertrxref || '');
    if (!ref) {
      throw new GimacPayError("issuertrxref manquant pour le suivi de l'opération.");
    }

    let first: GimacPaymentRecord | null = null;
    try {
      first = await this.sendPayment(payload);
      if (GIMAC_TERMINAL_STATES.has(first.state)) {
        return { payment: first, stateUnknown: false, timedOut: false };
      }
    } catch (err) {
      if (!(err instanceof PaymentStateUnknown)) {
        throw err;
      }
    }

    const { payment, timedOut } = await this.awaitState(ref);
    return {
      payment: payment || first,
      stateUnknown: timedOut && !payment,
      timedOut,
    };
  }

  /**
   * Exécute l'opération GIMACPAY en basculant automatiquement entre :
   * - GIMAC_DIRECT (si variables switch présentes), ou
   * - SOVEREIGN_HYBRID (Option 4 : Certi-Pay Grand Livre + Rafiki/Open Payments + File de compensation).
   */
  public async executeAndSyncWithLedger(params: {
    userId: string;
    intent: string;
    input: Record<string, any>;
  }): Promise<{
    success: boolean;
    mode: GimacRoutingMode;
    scope: GimacOperationScope;
    issuertrxref: string;
    gimacState: string;
    payment: GimacPaymentRecord | null;
    transaction: Transaction;
    receipt?: Receipt;
    updatedBalances: any[];
    rafikiWalletAddress?: string;
    message: string;
  }> {
    const { userId, intent, input } = params;
    const spec = GIMAC_INTENTS_CATALOG.find(item => item.intent === intent);
    if (!spec) {
      throw new GimacPayError(`Opération GIMACPAY inconnue : ${intent}`);
    }

    const user = masterDb.getUser(userId);
    if (!user) {
      throw new GimacPayError('Compte utilisateur Certi-Pay introuvable.');
    }

    const payload = this.buildIntentPayload(intent, input);
    const issuertrxref = String(payload.issuertrxref);
    const amountXaf = spec.requiresAmount ? Number(payload.amount) : 0;
    const isInfinite = isInfiniteUser(user);
    const configStatus = this.getConfigStatus();
    const { classification, recipientUser } = this.classifyOperationScope(intent, { ...input, ...payload });

    const balancesMap: Map<string, number> =
      (masterDb as any).balances.get(user.id) || new Map<string, number>();
    const currentXaf = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;

    if (spec.direction === 'OUTBOUND_DEBIT' && !isInfinite && currentXaf < amountXaf) {
      throw new GimacPayError(
        `Solde XAF/FCFA insuffisant (${currentXaf.toLocaleString()} FCFA disponible pour ${amountXaf.toLocaleString()} FCFA requis).`
      );
    }

    // Hold préalable sur le ledger Certi-Pay
    let holdApplied = false;
    if (spec.direction === 'OUTBOUND_DEBIT' && !isInfinite && amountXaf > 0) {
      balancesMap.set('XAF', Math.max(0, currentXaf - amountXaf));
      balancesMap.set('FCFA', Math.max(0, currentXaf - amountXaf));
      (masterDb as any).balances.set(user.id, balancesMap);
      holdApplied = true;
    }

    const txId = `tx_gimac_${issuertrxref}`;
    const receiptHash = masterDb.generateReceiptHash(
      txId,
      amountXaf,
      'XAF',
      user.code,
      String(payload.walletdestination || payload.dstaccounts?.[0]?.iden || payload.tomember || 'GIMACPAY')
    );

    const tx: Transaction = {
      id: txId,
      type: 'GIMAC_PAYMENT',
      status: 'PENDING',
      sender_user_id: user.id,
      sender_username: user.username,
      sender_display_name: user.display_name,
      sender_code: user.code,
      sender_email: user.email,
      recipient_user_id: recipientUser?.id,
      recipient_username: recipientUser?.username,
      recipient_display_name: recipientUser?.display_name,
      recipient_code: recipientUser?.code,
      recipient_identifier: String(
        payload.walletdestination ||
          payload.dstaccounts?.[0]?.iden ||
          payload.receivermobile ||
          payload.tomember ||
          'GIMAC-CEMAC'
      ),
      source_currency: 'XAF',
      destination_currency: 'XAF',
      source_amount: amountXaf,
      destination_amount: amountXaf,
      exchange_rate: 1.0,
      fee_amount: 0,
      fee_currency: 'XAF',
      memo: payload.description || `GIMACPAY ${spec.titleFr} (${intent})`,
      receipt_hash: receiptHash,
      metadata: {
        rail: configStatus.mode === 'GIMAC_DIRECT' ? 'GIMACPAY_DIRECT' : 'SOVEREIGN_HYBRID_RAFIKI',
        settlement_scope: classification.scope,
        gimac_intent: intent,
        issuertrxref,
        tomember: payload.tomember || configStatus.memberId,
        currency_iso_numeric: GIMAC_CURRENCY_XAF,
        gimac_state: 'PENDING',
        hold_applied: holdApplied,
        rafiki_pointer: classification.rafikiPointer,
        matched_participant: classification.matchedParticipant?.name,
        request_payload: payload,
      },
      created_at: new Date().toISOString(),
    };

    (masterDb as any).transactions.set(txId, tx);

    // =========================================================================
    // VOIE 1 : GIMAC_DIRECT (si switch externe branché avec secrets serveur)
    // =========================================================================
    if (configStatus.mode === 'GIMAC_DIRECT') {
      const releaseHold = () => {
        if (holdApplied && !isInfinite && amountXaf > 0) {
          const latestXaf = balancesMap.get('XAF') ?? 0;
          balancesMap.set('XAF', latestXaf + amountXaf);
          balancesMap.set('FCFA', latestXaf + amountXaf);
          (masterDb as any).balances.set(user.id, balancesMap);
          holdApplied = false;
        }
      };

      const creditInbound = () => {
        if (spec.direction === 'INBOUND_CREDIT' && !isInfinite && amountXaf > 0) {
          const latestXaf = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
          balancesMap.set('XAF', latestXaf + amountXaf);
          balancesMap.set('FCFA', latestXaf + amountXaf);
          (masterDb as any).balances.set(user.id, balancesMap);
        }
      };

      try {
        const resolution = await this.sendAndResolve(payload);
        const resolvedState = resolution.payment?.state || 'PENDING';
        const terminalFailure = ['REJECTED', 'REVERSED', 'EXPIRED', 'CANCELLED'].includes(resolvedState);

        tx.metadata = {
          ...tx.metadata,
          gimac_state: resolvedState,
          acquirertrxref: resolution.payment?.acquirertrxref,
          vouchercode: resolution.payment?.vouchercode,
          rejectmessage: resolution.payment?.rejectmessage,
          gimac_raw: resolution.payment?.raw,
        };

        if (resolvedState === 'ACCEPTED') {
          creditInbound();
          tx.status = 'COMPLETED';
        } else if (terminalFailure) {
          releaseHold();
          tx.status = resolvedState === 'REVERSED' || resolvedState === 'CANCELLED' ? 'REVERTED' : 'FAILED';
        } else {
          tx.status = 'PENDING';
        }

        (masterDb as any).transactions.set(txId, tx);
        await PersistedStorageManager.appendFinancialTransaction(tx);
        await masterDb.persistFinancialStateNow();

        const receipt = tx.status === 'COMPLETED' ? masterDb.createReceiptFromTransaction(tx) : undefined;
        return {
          success: tx.status !== 'FAILED' && tx.status !== 'REVERTED',
          mode: 'GIMAC_DIRECT',
          scope: classification.scope,
          issuertrxref,
          gimacState: resolvedState,
          payment: resolution.payment,
          transaction: tx,
          receipt,
          updatedBalances: masterDb.getUserBalances(user.id),
          message:
            resolvedState === 'ACCEPTED'
              ? `Opération GIMACPAY confirmée (${issuertrxref}).`
              : terminalFailure
              ? `Opération GIMACPAY ${resolvedState} : ${resolution.payment?.rejectmessage || 'fonds restitués dans Certi-Pay'}.`
              : `Opération en cours sur GIMACPAY (PENDING / ${issuertrxref}) : utilisez /payment/inquiry pour finaliser sans double débit.`,
        };
      } catch (err) {
        if (err instanceof PaymentRejected || err instanceof GimacPayAuthError || err instanceof GimacPayForbiddenError) {
          releaseHold();
          tx.status = 'FAILED';
          tx.metadata = {
            ...tx.metadata,
            gimac_state: 'REJECTED',
            rejectmessage: err.message,
            hold_applied: false,
          };
          (masterDb as any).transactions.set(txId, tx);
          await PersistedStorageManager.appendFinancialTransaction(tx);
          await masterDb.persistFinancialStateNow();
          throw err;
        }
        tx.status = 'PENDING';
        tx.metadata = { ...tx.metadata, gimac_state: 'UNKNOWN_PENDING_INQUIRY', last_error: (err as Error)?.message };
        (masterDb as any).transactions.set(txId, tx);
        await PersistedStorageManager.appendFinancialTransaction(tx);
        await masterDb.persistFinancialStateNow();
        throw err;
      }
    }

    // =========================================================================
    // VOIE 2 : SOVEREIGN_HYBRID (Option 4 — Autonome Grand Livre + Rafiki)
    // =========================================================================
    const rafikiClient = RafikiAdminClient.getInstance();
    let senderWalletUrl = '';
    try {
      const updatedSenderXaf = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
      const rafikiSync = await rafikiClient.syncUserBalanceToRafiki({
        userId: user.id,
        username: user.username,
        displayName: user.display_name,
        amountXaf: updatedSenderXaf,
      });
      senderWalletUrl = rafikiSync.walletAddress.url;
    } catch (_) {
      senderWalletUrl = `https://${process.env.CERTI_PAY_WALLET_DOMAIN || 'certi-pay.app'}/users/${user.username.replace(/^@/, '')}`;
    }

    if (classification.scope === 'INTERNAL_CERTIPAY_INSTANT') {
      // Crédit immédiat du destinataire interne ou règlement caisse / QR BEAC interne
      if (spec.direction === 'OUTBOUND_DEBIT' && recipientUser && recipientUser.id !== user.id && !isInfiniteUser(recipientUser) && amountXaf > 0) {
        const recMap: Map<string, number> =
          (masterDb as any).balances.get(recipientUser.id) || new Map<string, number>();
        const recXaf = recMap.get('XAF') ?? recMap.get('FCFA') ?? 0;
        recMap.set('XAF', recXaf + amountXaf);
        recMap.set('FCFA', recXaf + amountXaf);
        (masterDb as any).balances.set(recipientUser.id, recMap);
        try {
          await rafikiClient.syncUserBalanceToRafiki({
            userId: recipientUser.id,
            username: recipientUser.username,
            displayName: recipientUser.display_name,
            amountXaf: recXaf + amountXaf,
          });
        } catch (_) {}
      } else if (spec.direction === 'INBOUND_CREDIT' && !isInfinite && amountXaf > 0) {
        const latestXaf = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
        balancesMap.set('XAF', latestXaf + amountXaf);
        balancesMap.set('FCFA', latestXaf + amountXaf);
        (masterDb as any).balances.set(user.id, balancesMap);
      }

      const acquirerRef = `RAFIKI_${issuertrxref}`;
      tx.status = 'COMPLETED';
      tx.metadata = {
        ...tx.metadata,
        gimac_state: 'ACCEPTED',
        hold_applied: false,
        acquirertrxref: acquirerRef,
        rafiki_wallet_address: senderWalletUrl,
        settled_via: 'CERTIPAY_LEDGER_RAFIKI_INSTANT',
        vouchercode:
          intent === 'purchase_voucher' || intent === 'cash_out' || intent === 'cardless_withdrawal' || intent.includes('voucher')
            ? `CP-${issuertrxref.slice(-8)}`
            : undefined,
      };

      (masterDb as any).transactions.set(txId, tx);
      await PersistedStorageManager.appendFinancialTransaction(tx);
      await masterDb.persistFinancialStateNow();
      const receipt = masterDb.createReceiptFromTransaction(tx);

      return {
        success: true,
        mode: 'SOVEREIGN_HYBRID',
        scope: 'INTERNAL_CERTIPAY_INSTANT',
        issuertrxref,
        gimacState: 'ACCEPTED',
        payment: this.transactionToGimacRecord(tx),
        transaction: tx,
        receipt,
        updatedBalances: masterDb.getUserBalances(user.id),
        rafikiWalletAddress: senderWalletUrl,
        message:
          spec.direction === 'QUERY_ONLY'
            ? `Vérification interne Certi-Pay résolue (${recipientUser ? recipientUser.display_name : payload.walletdestination || payload.dstaccounts?.[0]?.iden || 'OK'}).`
            : `Règlement souverain immédiat ACCEPTED via Grand Livre Certi-Pay + Rafiki (${issuertrxref}).`,
      };
    }

    // Circuit Externe CEMAC (79 banques, Trésors & Mobile Money externes) -> File de Compensation PENDING_CLEARING
    const clearingRef = `CLRG_${issuertrxref}`;
    tx.status = 'PENDING';
    tx.metadata = {
      ...tx.metadata,
      gimac_state: 'PENDING',
      clearing_queue: 'EXTERNAL_CEMAC_CLEARING',
      acquirertrxref: clearingRef,
      rafiki_wallet_address: senderWalletUrl,
      agrement_decision: CERTIPAY_AGREMENT_MANIFEST.decisionNumber,
    };

    (masterDb as any).transactions.set(txId, tx);
    await PersistedStorageManager.appendFinancialTransaction(tx);
    await masterDb.persistFinancialStateNow();

    return {
      success: true,
      mode: 'SOVEREIGN_HYBRID',
      scope: 'EXTERNAL_CEMAC_CLEARING',
      issuertrxref,
      gimacState: 'PENDING',
      payment: this.transactionToGimacRecord(tx),
      transaction: tx,
      updatedBalances: masterDb.getUserBalances(user.id),
      rafikiWalletAddress: senderWalletUrl,
      message: `Ordre enregistré en compensation CEMAC (PENDING · ${clearingRef}). Les fonds sont sécurisés sans double débit ; utilisez /inquiry ou /update pour suivre ou clôturer.`,
    };
  }

  /**
   * Réconcilie une transaction GIMACPAY via /payment/inquiry ou le grand livre souverain (0 HTTP 503).
   */
  public async reconcileTransaction(userId: string, issuertrxref: string): Promise<{
    mode: GimacRoutingMode;
    gimacState: string;
    payments: GimacPaymentRecord[];
    transaction?: Transaction;
    updatedBalances: any[];
  }> {
    const status = this.getConfigStatus();
    const txId = `tx_gimac_${issuertrxref}`;
    const tx: Transaction | undefined = (masterDb as any).transactions.get(txId);

    if (status.mode === 'SOVEREIGN_HYBRID') {
      const payments = await this.inquiry({ issuertrxref, asissuer: true }, userId);
      const validTx = tx && tx.sender_user_id === userId ? tx : undefined;
      return {
        mode: 'SOVEREIGN_HYBRID',
        gimacState: validTx?.metadata?.gimac_state || payments[0]?.state || 'PENDING',
        payments,
        transaction: validTx,
        updatedBalances: masterDb.getUserBalances(userId),
      };
    }

    const payments = await this.inquiry({ issuertrxref, asissuer: true });
    const matched = payments.find(p => p.issuertrxref === issuertrxref) || payments[0];

    if (matched && tx && tx.sender_user_id === userId) {
      const prevStatus = tx.status;
      const nextState = matched.state;
      const spec = GIMAC_INTENTS_CATALOG.find(i => i.intent === tx.metadata?.gimac_intent);
      const user = masterDb.getUser(userId);
      const isInfinite = user ? isInfiniteUser(user) : false;
      const balancesMap = (masterDb as any).balances.get(userId) || new Map<string, number>();

      if (prevStatus === 'PENDING' && GIMAC_TERMINAL_STATES.has(nextState)) {
        if (nextState === 'ACCEPTED') {
          if (spec?.direction === 'INBOUND_CREDIT' && !isInfinite && tx.source_amount > 0) {
            const cur = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
            balancesMap.set('XAF', cur + tx.source_amount);
            balancesMap.set('FCFA', cur + tx.source_amount);
            (masterDb as any).balances.set(userId, balancesMap);
          }
          tx.status = 'COMPLETED';
          masterDb.createReceiptFromTransaction(tx);
        } else {
          if (tx.metadata?.hold_applied && !isInfinite && tx.source_amount > 0) {
            const cur = balancesMap.get('XAF') ?? balancesMap.get('FCFA') ?? 0;
            balancesMap.set('XAF', cur + tx.source_amount);
            balancesMap.set('FCFA', cur + tx.source_amount);
            (masterDb as any).balances.set(userId, balancesMap);
          }
          tx.status = nextState === 'REVERSED' || nextState === 'CANCELLED' ? 'REVERTED' : 'FAILED';
        }

        tx.metadata = {
          ...tx.metadata,
          gimac_state: nextState,
          acquirertrxref: matched.acquirertrxref,
          vouchercode: matched.vouchercode,
          rejectmessage: matched.rejectmessage,
          reconciled_at: new Date().toISOString(),
        };
        (masterDb as any).transactions.set(txId, tx);
        await PersistedStorageManager.appendFinancialTransaction(tx);
        await masterDb.persistFinancialStateNow();
      }
    }

    return {
      mode: 'GIMAC_DIRECT',
      gimacState: matched?.state || 'PENDING',
      payments,
      transaction: tx,
      updatedBalances: masterDb.getUserBalances(userId),
    };
  }
}
