/**
 * Mojaloop Financial Services Provider Interoperability Protocol (FSPIOP v1.1)
 * Data structures and types for Interbank Routing, Clearing, ALS and Multilateral Net Settlement.
 * Grounded in the Mojaloop open source specification (github.com/uf-o/mojaloop).
 */

export type DfspType =
  | 'HUB_SWITCH'
  | 'CENTRAL_BANK'
  | 'COMMERCIAL_BANK'
  | 'MOBILE_MONEY'
  | 'CARD_ISSUER'
  | 'MERCHANT_ACQUIRER';

export interface DfspParticipant {
  id: string;
  name: string;
  nameFr: string;
  type: DfspType;
  typeFr: string;
  country: string;
  countryCode: string;
  currency: string;
  status: 'ACTIVE' | 'STANDBY' | 'MAINTENANCE';
  endpoint: string;
  settlementAccountBalance: number;
  netDebitCap: number;
  currentPosition: number; // Multilateral position in Hub
  supportedMii: string[];
  routingBins: string[];
  logo: string;
  description: string;
  descriptionFr: string;
}

export type PartyIdType = 'PAN' | 'MSISDN' | 'ACCOUNT_ID' | 'ALIAS' | 'EMAIL';

export interface PartyIdentifier {
  type: PartyIdType;
  value: string;
  subIdOrType?: string;
}

export interface MojaloopParty {
  partyIdInfo: {
    partyIdType: PartyIdType;
    partyIdentifier: string;
    partySubIdOrType?: string;
    fspId: string;
  };
  name: string;
  personalInfo?: {
    complexName?: {
      firstName?: string;
      middleName?: string;
      lastName?: string;
    };
    dateOfBirth?: string;
    kycTier?: 'TIER_1' | 'TIER_2' | 'TIER_3_FULL';
  };
  cardDetails?: {
    brand: string;
    maskedPan: string;
    expiryDate: string;
    iin: string;
    issuerName: string;
    status: 'ACTIVE' | 'FROZEN' | 'CANCELLED';
    currency: string;
    availableBalance: number;
  };
}

export interface MojaloopQuoteRequest {
  quoteId: string;
  transactionId: string;
  transactionRequestId?: string;
  payee: MojaloopParty;
  payer: MojaloopParty;
  amountType: 'SEND' | 'RECEIVE';
  amount: {
    amount: string;
    currency: string;
  };
  fees?: {
    amount: string;
    currency: string;
  };
  transactionType: {
    scenario: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'PAYMENT' | 'REFUND';
    subScenario?: string;
    initiator: 'PAYER' | 'PAYEE';
    initiatorType: 'CONSUMER' | 'AGENT' | 'BUSINESS' | 'DEVICE';
  };
  geoCode?: {
    latitude: string;
    longitude: string;
  };
  note?: string;
  expiration: string;
}

export interface MojaloopQuoteResponse {
  quoteId: string;
  transactionId: string;
  transferAmount: {
    amount: string;
    currency: string;
  };
  payeeReceiveAmount: {
    amount: string;
    currency: string;
  };
  payeeFspFee?: {
    amount: string;
    currency: string;
  };
  payeeFspCommission?: {
    amount: string;
    currency: string;
  };
  interchangeFee?: {
    amount: string;
    currency: string;
  };
  expiration: string;
  ilpPacket: string; // Base64 encoded ILP packet
  condition: string; // SHA-256 cryptographic condition
  preimage?: string; // 32-byte hexadecimal secret
}

export interface MojaloopTransferRequest {
  transferId: string;
  quoteId: string;
  payerFsp: string;
  payeeFsp: string;
  amount: {
    amount: string;
    currency: string;
  };
  ilpPacket: string;
  condition: string;
  expiration: string;
}

export interface MojaloopTransferResponse {
  transferId: string;
  transferState: 'RECEIVED' | 'RESERVED' | 'COMMITTED' | 'ABORTED';
  completedTimestamp: string;
  fulfillment?: string; // Cryptographic preimage confirming receipt
  settlementWindowId: string;
  stan: string; // Systems Trace Audit Number
  rrn: string; // Retrieval Reference Number
  authCode: string; // Card terminal authorization code
}

export interface MojaloopSettlementWindow {
  windowId: string;
  state: 'OPEN' | 'CLOSED' | 'SETTLING' | 'SETTLED';
  openedAt: string;
  closedAt?: string;
  settledAt?: string;
  totalTransfers: number;
  totalVolume: number;
  currency: string;
  netPositions: Record<string, number>; // DFSP ID -> net position (negative = owes, positive = receives)
}

export interface GlobalTerminal {
  id: string;
  name: string;
  nameFr: string;
  merchantName: string;
  location: string;
  country: string;
  countryFlag: string;
  currency: string;
  acquirerFspId: string;
  terminalType: 'POS_CHIP_PIN' | 'POS_NFC_CONTACTLESS' | 'ECOMMERCE_GATEWAY' | 'ATM_GLOBAL';
  supportedBrands: string[];
  capabilities: string[];
  mid: string; // Merchant ID
  tid: string; // Terminal ID
}

export interface MojaloopAuditMessage {
  id: string;
  timestamp: string;
  traceId: string;
  stage: 'DISCOVERY_ALS' | 'AGREEMENT_QUOTES' | 'TRANSFER_RESERVE' | 'TRANSFER_COMMIT_SETTLE';
  method: 'GET' | 'POST' | 'PUT';
  path: string;
  fromFsp: string;
  toFsp: string;
  statusCode: number;
  statusText: string;
  requestPayload: any;
  responsePayload: any;
  latencyMs: number;
  cryptographicCondition?: string;
  cryptographicFulfillment?: string;
}

export interface TerminalTransactionResult {
  success: boolean;
  transactionId: string;
  traceId: string;
  transferId: string;
  timestamp: string;
  terminal: GlobalTerminal;
  cardPanMasked: string;
  cardBrand: string;
  cardholderName: string;
  amount: number;
  currency: string;
  interchangeFee: number;
  payerFspId: string;
  payeeFspId: string;
  authorizationCode: string;
  stan: string;
  rrn: string;
  ilpCondition: string;
  ilpFulfillment: string;
  settlementWindowId: string;
  auditTrail: MojaloopAuditMessage[];
  receiptText: string;
  error?: string;
}
