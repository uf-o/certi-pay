/**
 * Swan BaaS BIN Sponsorship & JIT (Just-In-Time) Authorization Engine
 *
 * Implements:
 * 1. Swan Scheme Sponsorship (Mastercard Worldwide + Cartes Bancaires CB)
 * 2. ISO/IEC 7812 Card Sponsorship Linker (Sponsored BINs: 497871, 497010, 542418)
 * 3. Real-Time JIT Authorization Webhook Engine (<1500ms SLA, ISO 8583 response codes)
 * 4. 3D Secure 2.0 (EMV 3DS / SCA DSP2) Access Control Server (ACS) Simulator
 * 5. Apple Pay / Google Pay Token Push-Provisioning Payload Generator
 * 6. Global Merchant Gateway Test Suites (Stripe, Amazon, Uber, Apple Store, etc.)
 */

import { VirtualCard, CardTransactionRecord } from '../../types.js';

export interface SwanBinProfile {
  bin: string;
  scheme: 'Carte Bancaire' | 'Mastercard' | 'Visa';
  issuer: string;
  country: string;
  currency: string;
  acprLicenseCode: string;
  settlementNetwork: string;
  supports3DS2: boolean;
  supportsApplePay: boolean;
  supportsGooglePay: boolean;
  jitAuthEndpoint: string;
}

export const SWAN_SPONSORED_BINS: Record<string, SwanBinProfile> = {
  '497871': {
    bin: '497871',
    scheme: 'Carte Bancaire',
    issuer: 'Swan BaaS SAS / Certi-Pay Co-Brand',
    country: 'FR (France & SEPA)',
    currency: 'EUR',
    acprLicenseCode: 'CIB-17328 (Banque de France)',
    settlementNetwork: 'CORE / STET / Mastercard Europe',
    supports3DS2: true,
    supportsApplePay: true,
    supportsGooglePay: true,
    jitAuthEndpoint: 'https://api.swan.io/v1/jit/authorizations/cp-cb-497871'
  },
  '497010': {
    bin: '497010',
    scheme: 'Carte Bancaire',
    issuer: 'Swan BaaS SAS / European Corporate',
    country: 'EU (European Economic Area)',
    currency: 'EUR',
    acprLicenseCode: 'CIB-17328 (Banque de France)',
    settlementNetwork: 'CORE / STET / SEPA Instant',
    supports3DS2: true,
    supportsApplePay: true,
    supportsGooglePay: true,
    jitAuthEndpoint: 'https://api.swan.io/v1/jit/authorizations/cp-cb-497010'
  },
  '542418': {
    bin: '542418',
    scheme: 'Mastercard',
    issuer: 'Swan BaaS SAS / International Platinum',
    country: 'GLOBAL (Mastercard Worldwide)',
    currency: 'USD/EUR/MULTI',
    acprLicenseCode: 'CIB-17328 (Banque de France)',
    settlementNetwork: 'Banknet / Mastercard IPM Global',
    supports3DS2: true,
    supportsApplePay: true,
    supportsGooglePay: true,
    jitAuthEndpoint: 'https://api.swan.io/v1/jit/authorizations/cp-mc-542418'
  }
};

export interface SwanJitAuthWebhookPayload {
  eventId: string;
  cardId: string;
  swanCardId: string;
  panLast4: string;
  amountMinor: number;
  amount: number;
  currency: string;
  merchant: {
    name: string;
    city?: string;
    country: string;
    mcc: string; // Merchant Category Code (e.g. '5734' Software, '5812' Restaurants)
    terminalId: string;
    acquirerId: string;
  };
  cardholderPresent: boolean;
  channel: 'ECOMMERCE' | 'POS_CHIP' | 'CONTACTLESS' | 'APPLE_PAY' | 'GOOGLE_PAY';
  is3DSecure: boolean;
  threeDSecureVersion?: string;
  timestamp: string;
}

export interface SwanJitAuthWebhookResponse {
  decision: 'APPROVED' | 'DECLINED';
  iso8583Code: string; // '00' = Approved, '51' = Insufficient Funds, '05' = Do Not Honor, etc.
  authorizationCode: string;
  stan: string; // Systems Trace Audit Number
  declineReason?: string;
  availableBalanceAfter: number;
  latencyMs: number;
  timestamp: string;
}

export interface Swan3DSChallenge {
  challengeId: string;
  cardId: string;
  panLast4: string;
  merchantName: string;
  amount: number;
  currency: string;
  otpCode: string;
  expiresAt: string;
  status: 'PENDING' | 'AUTHENTICATED' | 'REJECTED' | 'EXPIRED';
}

export interface SwanPushProvisioningToken {
  walletType: 'apple_pay' | 'google_pay';
  cardId: string;
  ephemeralPublicKey: string;
  encryptedPayload: string;
  activationData: string;
  swanTokenReference: string;
  provisionedAt: string;
}

/**
 * Validates whether a card PAN is covered under Swan's Sponsored BINs
 */
export function isCardSwanSponsored(pan: string): { isSponsored: boolean; profile?: SwanBinProfile } {
  const cleanPan = pan.replace(/\s+/g, '');
  for (const bin of Object.keys(SWAN_SPONSORED_BINS)) {
    if (cleanPan.startsWith(bin)) {
      return { isSponsored: true, profile: SWAN_SPONSORED_BINS[bin] };
    }
  }
  return { isSponsored: false };
}

/**
 * Assigns Swan BIN Sponsorship to an ISO/IEC 7812 Virtual Card
 */
export function linkCardToSwanBinSponsorship(card: VirtualCard, preferredScheme: 'Carte Bancaire' | 'Mastercard' = 'Carte Bancaire'): {
  sponsoredBin: string;
  profile: SwanBinProfile;
  swanCardReference: string;
} {
  const chosenBin = preferredScheme === 'Mastercard' ? '542418' : '497871';
  const profile = SWAN_SPONSORED_BINS[chosenBin];
  const swanCardReference = `swan_crd_${card.id.slice(0, 8)}_${Math.random().toString(36).substring(2, 7)}`;

  return {
    sponsoredBin: chosenBin,
    profile,
    swanCardReference
  };
}

/**
 * Executes a simulated real-time Swan JIT Authorization Webhook
 * Mimics what Swan's backend sends to Certi-Pay when a card is swiped at a merchant
 */
export function processSwanJitAuthorization(
  card: VirtualCard,
  payload: Omit<SwanJitAuthWebhookPayload, 'eventId' | 'timestamp'>
): {
  success: boolean;
  response: SwanJitAuthWebhookResponse;
  transactionRecord: CardTransactionRecord;
  updatedCard: VirtualCard;
} {
  const startTime = performance.now();
  const eventId = `evt_swan_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  const stan = Math.floor(100000 + Math.random() * 900000).toString();
  const authCode = `SW${Math.floor(1000 + Math.random() * 9000)}`;

  let decision: 'APPROVED' | 'DECLINED' = 'APPROVED';
  let iso8583Code = '00';
  let declineReason: string | undefined = undefined;

  // 1. Status Check
  if (card.status === 'frozen') {
    decision = 'DECLINED';
    iso8583Code = '05'; // Do not honor / Card suspended
    declineReason = 'Carte temporairement verrouillée par le porteur (Card Frozen)';
  } else if (card.status === 'cancelled') {
    decision = 'DECLINED';
    iso8583Code = '54'; // Expired / closed card
    declineReason = 'Carte définitivement résiliée ou expirée (Card Terminated)';
  }

  // 2. Spending Limit Check
  if (decision === 'APPROVED' && payload.amount > card.spendingLimit) {
    decision = 'DECLINED';
    iso8583Code = '61'; // Exceeds withdrawal amount limit
    declineReason = `Plafond de dépenses dépassé (Limite: ${card.spendingLimit} ${card.currency}, Montant: ${payload.amount} ${payload.currency})`;
  }

  // 3. Balance Check
  if (decision === 'APPROVED' && payload.amount > card.balance) {
    decision = 'DECLINED';
    iso8583Code = '51'; // Insufficient funds
    declineReason = `Solde de carte insuffisant (Disponible: ${card.balance.toFixed(2)} ${card.currency}, Requis: ${payload.amount.toFixed(2)} ${payload.currency})`;
  }

  const endTime = performance.now();
  const latencyMs = Math.round(endTime - startTime + 85 + Math.random() * 45); // realistic ~110ms network roundtrip

  const availableBalanceAfter = decision === 'APPROVED' ? Number((card.balance - payload.amount).toFixed(2)) : card.balance;

  const response: SwanJitAuthWebhookResponse = {
    decision,
    iso8583Code,
    authorizationCode: decision === 'APPROVED' ? authCode : 'DECLINED',
    stan,
    declineReason,
    availableBalanceAfter,
    latencyMs,
    timestamp: new Date().toISOString()
  };

  const transactionRecord: CardTransactionRecord = {
    id: `tx_${stan}_${Date.now()}`,
    cardId: card.id,
    panLast4: card.pan.slice(-4),
    cardTitle: card.cardTitle,
    amount: payload.amount,
    currency: payload.currency,
    merchantName: payload.merchant.name,
    merchantCategory: payload.merchant.mcc ? `MCC ${payload.merchant.mcc}` : 'Commercial Gateway',
    authorizationCode: response.authorizationCode,
    stan: response.stan,
    status: decision,
    declineReason: response.declineReason,
    timestamp: response.timestamp,
    receiptNumber: `REC-SWAN-${stan}`
  };

  const updatedCard: VirtualCard = {
    ...card,
    balance: availableBalanceAfter,
    transactionsCount: card.transactionsCount + (decision === 'APPROVED' ? 1 : 0),
    lastUsedAt: response.timestamp,
    status: card.isSingleUse && decision === 'APPROVED' ? 'cancelled' : card.status
  };

  return {
    success: decision === 'APPROVED',
    response,
    transactionRecord,
    updatedCard
  };
}

/**
 * Creates a simulated 3D Secure 2.0 Challenge
 */
export function generate3DSChallenge(card: VirtualCard, merchantName: string, amount: number, currency: string): Swan3DSChallenge {
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const challengeId = `3ds_chg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 min expiry

  return {
    challengeId,
    cardId: card.id,
    panLast4: card.pan.slice(-4),
    merchantName,
    amount,
    currency,
    otpCode,
    expiresAt,
    status: 'PENDING'
  };
}

/**
 * Generates an Apple Pay / Google Wallet Push Provisioning Token
 */
export function generatePushProvisioningToken(card: VirtualCard, walletType: 'apple_pay' | 'google_pay'): SwanPushProvisioningToken {
  const panClean = card.pan.replace(/\s+/g, '');
  const ephemeralPublicKey = `MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE${btoa(panClean.slice(0, 12)).replace(/=/g, '')}x99`;
  const encryptedPayload = btoa(JSON.stringify({
    primaryAccountNumber: panClean,
    expirationDate: `${card.expiryMonth}/${card.expiryYear}`,
    cardholderName: card.cardholderName,
    swanBinSponsor: 'Swan BaaS SAS CIB-17328'
  }));

  return {
    walletType,
    cardId: card.id,
    ephemeralPublicKey,
    encryptedPayload,
    activationData: `SWAN_PASS_${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    swanTokenReference: `tkn_${walletType}_${Math.random().toString(36).substring(2, 8)}`,
    provisionedAt: new Date().toISOString()
  };
}

/**
 * Preset Global Merchant Test Scenarios for user experimentation
 */
export interface MerchantTestCase {
  id: string;
  name: string;
  category: string;
  logo: string;
  defaultAmount: number;
  currency: string;
  mcc: string;
  acquirer: string;
  requires3DS: boolean;
  channel: 'ECOMMERCE' | 'POS_CHIP' | 'CONTACTLESS' | 'APPLE_PAY' | 'GOOGLE_PAY';
  description: string;
}

export const PRESET_MERCHANT_TEST_CASES: MerchantTestCase[] = [
  {
    id: 'stripe_checkout_saas',
    name: 'Stripe Checkout (GitHub Enterprise)',
    category: 'Cloud Services & Dev Tools',
    logo: '💳',
    defaultAmount: 49.00,
    currency: 'EUR',
    mcc: '5734',
    acquirer: 'Stripe Payments Europe Ltd (Ireland)',
    requires3DS: true,
    channel: 'ECOMMERCE',
    description: 'Abonnement développeur en ligne. Déclenche le protocole 3D Secure 2.0 (SCA/DSP2).'
  },
  {
    id: 'amazon_eu',
    name: 'Amazon Europe S.à r.l.',
    category: 'E-Commerce & Retail',
    logo: '📦',
    defaultAmount: 29.99,
    currency: 'EUR',
    mcc: '5311',
    acquirer: 'Amazon Payments Europe',
    requires3DS: false,
    channel: 'ECOMMERCE',
    description: 'Achat e-commerce standard avec exemption SCA frictionless sous 30 €.'
  },
  {
    id: 'uber_rides',
    name: 'Uber BV Mobility',
    category: 'Transportation & Travel',
    logo: '🚗',
    defaultAmount: 18.50,
    currency: 'EUR',
    mcc: '4121',
    acquirer: 'Adyen N.V. (Netherlands)',
    requires3DS: false,
    channel: 'ECOMMERCE',
    description: 'Course VTC en un clic via enregistrement de token CB / Mastercard.'
  },
  {
    id: 'apple_store_pay',
    name: 'Apple Store & Services',
    category: 'Digital Goods & Hardware',
    logo: '🍎',
    defaultAmount: 12.99,
    currency: 'EUR',
    mcc: '5817',
    acquirer: 'Barclays / Apple Distribution Ltd',
    requires3DS: false,
    channel: 'APPLE_PAY',
    description: 'Paiement sans contact ou in-app via Apple Pay Token provisionné.'
  },
  {
    id: 'carrefour_pos_terminal',
    name: 'Carrefour Hypermarché (TPE Ingenico)',
    category: 'Supermarkets & Grocery',
    logo: '🛒',
    defaultAmount: 64.20,
    currency: 'EUR',
    mcc: '5411',
    acquirer: 'BNP Paribas / CB Switch France',
    requires3DS: false,
    channel: 'CONTACTLESS',
    description: 'Paiement en magasin physique sur terminal Carte Bancaire (CB) EMV.'
  }
];
