/**
 * GIMACPAY CEMAC Catalogue — 24 Payment Intents, 6 Spec Findings & CEMAC Participant Directory
 * Derived directly from OpenAPI specification gimac-api-1.10.yaml & uf-o/gimacpay SDK.
 */

export type GimacIntentCategory =
  | 'mobile_money'
  | 'bank_wallet'
  | 'merchant_r2p'
  | 'bills_reloads'
  | 'cash_atm'
  | 'remittances';

export type GimacLedgerDirection = 'OUTBOUND_DEBIT' | 'INBOUND_CREDIT' | 'QUERY_ONLY';

export interface GimacIntentFieldSpec {
  name: string;
  labelFr: string;
  labelEn: string;
  type: 'text' | 'number' | 'phone' | 'select' | 'account_type';
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
  options?: Array<{ value: string; label: string }>;
  helpFr?: string;
}

export interface GimacIntentSpec {
  intent: string;
  category: GimacIntentCategory;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  direction: GimacLedgerDirection;
  requiresAmount: boolean;
  fields: GimacIntentFieldSpec[];
}

export interface GimacSpecFinding {
  id: number;
  titleFr: string;
  titleEn: string;
  severity: 'CRITIQUE' | 'IMPORTANT' | 'INFO';
  ruleFr: string;
  ruleEn: string;
}

export interface CemacParticipant {
  id: string;
  name: string;
  country: 'Cameroun' | 'Gabon' | 'Congo' | 'Tchad' | 'RCA' | 'Guinée Équatoriale';
  countryCode: 'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ';
  dialCode: string;
  type: 'BANQUE' | 'TRESOR_PUBLIC' | 'MOBILE_MONEY' | 'EMF_POSTE';
  defaultMemberCode: string;
  accountFormat: 'IBAN' | 'ACCOUNT' | 'WALLET' | 'CARD';
  supportsBeacQr: boolean;
}

export const GIMAC_CURRENCY_XAF = '950';

export const GIMAC_TERMINAL_STATES = new Set([
  'ACCEPTED',
  'REJECTED',
  'REVERSED',
  'EXPIRED',
  'CANCELLED',
]);

export const GIMAC_CATEGORIES: Array<{
  id: GimacIntentCategory;
  labelFr: string;
  labelEn: string;
  count: number;
}> = [
  { id: 'mobile_money', labelFr: 'Transferts Mobile Money', labelEn: 'Mobile Money Transfers', count: 1 },
  { id: 'bank_wallet', labelFr: 'Banque ↔ Wallet & Virements', labelEn: 'Bank ↔ Wallet & Transfers', count: 4 },
  { id: 'merchant_r2p', labelFr: 'Marchands & Request to Pay', labelEn: 'Merchants & Request to Pay', count: 2 },
  { id: 'bills_reloads', labelFr: 'Factures, Recharges & Bons', labelEn: 'Bills, Reloads & Vouchers', count: 5 },
  { id: 'cash_atm', labelFr: 'Cash-In / Out & GAB sans carte', labelEn: 'Cash & Cardless ATM', count: 4 },
  { id: 'remittances', labelFr: 'Remittances Entrantes & Sortantes', labelEn: 'Incoming & Outgoing Remittances', count: 8 },
];

const STANDARD_TOMEMBER_FIELD: GimacIntentFieldSpec = {
  name: 'tomember',
  labelFr: 'Code Membre GIMAC destinataire (5 caractères)',
  labelEn: 'Destination GIMAC Member Code (5 chars)',
  type: 'text',
  required: true,
  placeholder: 'Ex: 22001, 10001, 12002',
  defaultValue: '22001',
  helpFr: 'Code à 5 caractères attribué par le GIMAC au participant destinataire.',
};

const CUSTOMER_SENDER_FIELDS: GimacIntentFieldSpec[] = [
  {
    name: 'sender_firstname',
    labelFr: 'Prénom expéditeur',
    labelEn: 'Sender First Name',
    type: 'text',
    required: true,
    placeholder: 'Ex: Jean',
  },
  {
    name: 'sender_secondname',
    labelFr: 'Nom expéditeur',
    labelEn: 'Sender Last Name',
    type: 'text',
    required: true,
    placeholder: 'Ex: Nseke',
  },
  {
    name: 'sender_idtype',
    labelFr: 'Type de pièce',
    labelEn: 'ID Type',
    type: 'select',
    required: false,
    defaultValue: 'National ID',
    options: [
      { value: 'National ID', label: 'CNI / National ID' },
      { value: 'Passport', label: 'Passeport' },
      { value: 'Residence Permit', label: 'Carte de séjour' },
    ],
  },
  {
    name: 'sender_idnumber',
    labelFr: 'N° de pièce d’identité',
    labelEn: 'ID Number',
    type: 'text',
    required: false,
    placeholder: 'Ex: 10945888',
  },
];

const CUSTOMER_RECEIVER_FIELDS: GimacIntentFieldSpec[] = [
  {
    name: 'receiver_firstname',
    labelFr: 'Prénom bénéficiaire',
    labelEn: 'Receiver First Name',
    type: 'text',
    required: true,
    placeholder: 'Ex: Lara',
  },
  {
    name: 'receiver_secondname',
    labelFr: 'Nom bénéficiaire',
    labelEn: 'Receiver Last Name',
    type: 'text',
    required: true,
    placeholder: 'Ex: James',
  },
];

export const GIMAC_INTENTS_CATALOG: GimacIntentSpec[] = [
  // 1. Mobile Money
  {
    intent: 'mobile_transfer',
    category: 'mobile_money',
    titleFr: 'Transfert Mobile Money (Wallet-to-Wallet)',
    titleEn: 'Mobile Money Transfer (Wallet-to-Wallet)',
    descriptionFr: 'Transfert instantané interopérable entre portefeuilles Mobile Money / Établissements de Paiement CEMAC.',
    descriptionEn: 'Instant interoperable transfer between CEMAC Mobile Money / e-money wallets.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet source (téléphone / ID)', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'walletdestination', labelFr: 'Wallet destinataire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 237677457857' },
      STANDARD_TOMEMBER_FIELD,
      { name: 'description', labelFr: 'Motif / Description', labelEn: 'Description', type: 'text', required: false, placeholder: 'Transfert GIMACPAY' },
    ],
  },

  // 2. Ponts Banque <-> Wallet & Virements bancaires
  {
    intent: 'wallet_to_account',
    category: 'bank_wallet',
    titleFr: 'Wallet vers Compte Bancaire (IBAN)',
    titleEn: 'Wallet to Bank Account (IBAN)',
    descriptionFr: 'Envoie des fonds depuis un wallet vers un compte bancaire ou IBAN parmi les 59 banques et 6 trésors CEMAC.',
    descriptionEn: 'Transfer from a digital wallet to a CEMAC bank account or IBAN.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet source', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237677678789' },
      { name: 'dstaccount', labelFr: 'Compte / IBAN destinataire', labelEn: 'Destination Account / IBAN', type: 'text', required: true, placeholder: 'Ex: 100291525478502' },
      { name: 'dstaccount_type', labelFr: 'Type compte cible', labelEn: 'Account Type', type: 'account_type', required: true, defaultValue: 'ACCOUNT', options: [{ value: 'ACCOUNT', label: 'ACCOUNT' }, { value: 'IBAN', label: 'IBAN' }] },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10001' },
      { name: 'description', labelFr: 'Libellé du virement', labelEn: 'Transfer Memo', type: 'text', required: false },
    ],
  },
  {
    intent: 'account_to_wallet',
    category: 'bank_wallet',
    titleFr: 'Compte Bancaire vers Wallet',
    titleEn: 'Bank Account to Wallet',
    descriptionFr: 'Débite un compte bancaire / IBAN CEMAC pour créditer instantanément un portefeuille mobile ou Certi-Pay.',
    descriptionEn: 'Debit a CEMAC bank account / IBAN to credit a mobile wallet.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'srcaccount', labelFr: 'Compte / IBAN source', labelEn: 'Source Account / IBAN', type: 'text', required: true, placeholder: 'Ex: 100291525478502' },
      { name: 'srcaccount_type', labelFr: 'Type compte source', labelEn: 'Source Type', type: 'account_type', required: true, defaultValue: 'ACCOUNT', options: [{ value: 'ACCOUNT', label: 'ACCOUNT' }, { value: 'IBAN', label: 'IBAN' }] },
      { name: 'walletdestination', labelFr: 'Wallet destinataire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 237677678789' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10001' },
      { name: 'description', labelFr: 'Motif', labelEn: 'Description', type: 'text', required: false },
    ],
  },
  {
    intent: 'account_transfer',
    category: 'bank_wallet',
    titleFr: 'Virement Interbancaire (IBAN → IBAN)',
    titleEn: 'Interbank Account Transfer',
    descriptionFr: 'Virement interbancaire compte à compte entre deux établissements bancaires ou trésors publics de la CEMAC.',
    descriptionEn: 'Account-to-account transfer across CEMAC banks and national treasuries.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'srcaccount', labelFr: 'Compte / IBAN source', labelEn: 'Source Account / IBAN', type: 'text', required: true, placeholder: 'Ex: 1000149505050' },
      { name: 'srcaccount_type', labelFr: 'Type source', labelEn: 'Source Type', type: 'account_type', required: true, defaultValue: 'ACCOUNT', options: [{ value: 'ACCOUNT', label: 'ACCOUNT' }, { value: 'IBAN', label: 'IBAN' }] },
      { name: 'dstaccount', labelFr: 'Compte / IBAN destinataire', labelEn: 'Destination Account / IBAN', type: 'text', required: true, placeholder: 'Ex: 100291525478502' },
      { name: 'dstaccount_type', labelFr: 'Type cible', labelEn: 'Destination Type', type: 'account_type', required: true, defaultValue: 'ACCOUNT', options: [{ value: 'ACCOUNT', label: 'ACCOUNT' }, { value: 'IBAN', label: 'IBAN' }] },
      { name: 'walletsource', labelFr: 'Identifiant initiateur (optionnel)', labelEn: 'Initiator Wallet (opt)', type: 'text', required: false },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      { name: 'description', labelFr: 'Libellé', labelEn: 'Description', type: 'text', required: false },
    ],
  },
  {
    intent: 'account_inquiry',
    category: 'bank_wallet',
    titleFr: 'Vérification de Compte / Wallet (KYC Lookup)',
    titleEn: 'Account / Wallet Inquiry',
    descriptionFr: 'Résout le nom du titulaire et la validité d’un wallet, compte bancaire ou carte avant d’émettre des fonds.',
    descriptionEn: 'Resolve holder name and validity of a wallet, account, or card before sending.',
    direction: 'QUERY_ONLY',
    requiresAmount: false,
    fields: [
      { name: 'inquiry_mode', labelFr: 'Type de cible à vérifier', labelEn: 'Lookup Mode', type: 'select', required: true, defaultValue: 'WALLET', options: [{ value: 'WALLET', label: 'Wallet / Mobile' }, { value: 'ACCOUNT', label: 'Compte / IBAN' }, { value: 'CARD', label: 'Carte GIMAC' }] },
      { name: 'walletdestination', labelFr: 'N° Wallet (si mode Wallet)', labelEn: 'Wallet Number', type: 'phone', required: false, placeholder: 'Ex: 237699947943' },
      { name: 'dstaccount', labelFr: 'N° Compte / Carte (si mode Compte/Carte)', labelEn: 'Account / Card ID', type: 'text', required: false, placeholder: 'Ex: 100297474748990' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '12001' },
    ],
  },

  // 3. Paiements marchands & Request to Pay
  {
    intent: 'merchant_purchase',
    category: 'merchant_r2p',
    titleFr: 'Achat Marchand / Paiement QR BEAC',
    titleEn: 'Merchant Purchase / BEAC QR Payment',
    descriptionFr: 'Règlement direct d’un commerçant ou d’un panier e-commerce (compatible QR Code communautaire BEAC).',
    descriptionEn: 'Pay a registered merchant or BEAC community QR point of sale.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet client payeur', labelEn: 'Customer Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'walletdestination', labelFr: 'Identifiant marchand', labelEn: 'Merchant Wallet ID', type: 'text', required: true, placeholder: 'Ex: 768960' },
      STANDARD_TOMEMBER_FIELD,
      { name: 'description', labelFr: 'Référence commande / motif', labelEn: 'Order Description', type: 'text', required: false, placeholder: 'Achat marchand GIMACPAY' },
    ],
  },
  {
    intent: 'request_to_pay',
    category: 'merchant_r2p',
    titleFr: 'Demande de Paiement (Request to Pay)',
    titleEn: 'Request to Pay (R2P)',
    descriptionFr: 'Émet une sollicitation de débit push sur le portefeuille d’un payeur CEMAC (walletsource = vous, walletdestination = payeur).',
    descriptionEn: 'Request payment from a CEMAC payer wallet.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Votre identifiant marchand/émetteur', labelEn: 'Your Merchant / Requester ID', type: 'text', required: true, placeholder: 'Ex: 10001LMG' },
      { name: 'walletdestination', labelFr: 'Wallet du client payeur', labelEn: 'Payer Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      STANDARD_TOMEMBER_FIELD,
    ],
  },

  // 4. Factures, Recharges & Bons
  {
    intent: 'bill_inquiry',
    category: 'bills_reloads',
    titleFr: 'Consultation de Factures (ENEO, Canal+, Camwater, GUCE)',
    titleEn: 'Bill Inquiry',
    descriptionFr: 'Interroge le facturier CEMAC pour récupérer les factures impayées (SRV_001 Électricité, SRV_002 Canal+, SRV_003 Eau, srv_guce_001 Taxes).',
    descriptionEn: 'Look up unpaid bills from CEMAC billers.',
    direction: 'QUERY_ONLY',
    requiresAmount: false,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet client', labelEn: 'Customer Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '13001' },
      { name: 'serviceRef', labelFr: 'Service Facturier', labelEn: 'Biller Service', type: 'select', required: true, defaultValue: 'SRV_001', options: [{ value: 'SRV_001', label: 'SRV_001 — ENEO Électricité' }, { value: 'SRV_002', label: 'SRV_002 — Canal+' }, { value: 'SRV_003', label: 'SRV_003 — Camwater Eau' }, { value: 'srv_guce_001', label: 'srv_guce_001 — GUCE Taxes État' }] },
      { name: 'queryRef', labelFr: 'Type de référence', labelEn: 'Query Ref Type', type: 'select', required: true, defaultValue: 'CTR_REF', options: [{ value: 'CTR_REF', label: 'CTR_REF (N° Contrat)' }, { value: 'CUST_REF', label: 'CUST_REF (N° Client)' }, { value: 'BILL_REF', label: 'BILL_REF (N° Facture)' }] },
      { name: 'contractRef', labelFr: 'Numéro de contrat / abonné', labelEn: 'Contract / Reference Number', type: 'text', required: true, placeholder: 'Ex: 1248899R78FDF' },
    ],
  },
  {
    intent: 'bill_payment',
    category: 'bills_reloads',
    titleFr: 'Paiement de Factures',
    titleEn: 'Bill Payment',
    descriptionFr: 'Règle une ou plusieurs références de factures récupérées via bill_inquiry.',
    descriptionEn: 'Settle one or more bill references.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet client payeur', labelEn: 'Customer Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '13001' },
      { name: 'service', labelFr: 'Code service', labelEn: 'Service Code', type: 'select', required: true, defaultValue: 'SRV_001', options: [{ value: 'SRV_001', label: 'SRV_001 — ENEO' }, { value: 'SRV_002', label: 'SRV_002 — Canal+' }, { value: 'SRV_003', label: 'SRV_003 — Camwater' }, { value: 'srv_guce_001', label: 'srv_guce_001 — GUCE' }] },
      { name: 'bill_refs', labelFr: 'Référence(s) facture (séparées par virgule)', labelEn: 'Bill Reference(s)', type: 'text', required: true, placeholder: 'Ex: S-112-950-ENEO-10039-...' },
    ],
  },
  {
    intent: 'mobile_reload',
    category: 'bills_reloads',
    titleFr: 'Recharge Crédit Téléphonique (Airtime)',
    titleEn: 'Mobile Airtime Reload',
    descriptionFr: 'Achat de crédit de communication vers MTN, Orange, Nexttel, Airtel, Moov en CEMAC.',
    descriptionEn: 'Top up mobile airtime across CEMAC telcos.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile payeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: 237677457857' },
      { name: 'receivermobile', labelFr: 'Mobile à recharger', labelEn: 'Receiver Mobile', type: 'phone', required: true, placeholder: 'Ex: 237677678789' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '12101' },
    ],
  },
  {
    intent: 'pp_reload',
    category: 'bills_reloads',
    titleFr: 'Recharge Carte Prépayée GIMAC',
    titleEn: 'Prepaid Card Reload',
    descriptionFr: 'Charge une carte prépayée bancaire GIMAC (type CARD) depuis un wallet.',
    descriptionEn: 'Reload a GIMAC prepaid bank card from a wallet.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet source', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'dstaccount', labelFr: 'Identifiant Carte Prépayée', labelEn: 'Prepaid Card ID', type: 'text', required: true, placeholder: 'Ex: 100297474748990' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      { name: 'description', labelFr: 'Description', labelEn: 'Description', type: 'text', required: false },
    ],
  },
  {
    intent: 'purchase_voucher',
    category: 'bills_reloads',
    titleFr: 'Émission de Bon / Voucher Paiement',
    titleEn: 'Purchase Voucher',
    descriptionFr: 'Génère un voucher numérique valable sur le réseau d’acceptation GIMACPAY (marchands / partenaires).',
    descriptionEn: 'Issue a payment voucher redeemable on GIMACPAY.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet émetteur', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237677457857' },
      { name: 'validityduration', labelFr: 'Validité (secondes)', labelEn: 'Validity (seconds)', type: 'number', required: true, defaultValue: '4500' },
      ...CUSTOMER_RECEIVER_FIELDS,
      { name: 'merchantid', labelFr: 'ID Marchand (optionnel)', labelEn: 'Merchant ID', type: 'text', required: false, placeholder: 'Ex: MERCH001' },
      { name: 'tomember', labelFr: 'Code Membre (optionnel — tous GAB si vide)', labelEn: 'Member Code (optional)', type: 'text', required: false },
      { name: 'description', labelFr: 'Motif', labelEn: 'Description', type: 'text', required: false },
    ],
  },

  // 5. Dépôts / Retraits / Guichet sans carte
  {
    intent: 'cash_in',
    category: 'cash_atm',
    titleFr: 'Dépôt Guichet / Agent (Cash-In)',
    titleEn: 'Agent / Teller Cash-In',
    descriptionFr: 'Dépôt d’espèces en agence ou point de service certifié (avec identifiants teller et pointofservice) vers un wallet.',
    descriptionEn: 'Cash-in at a teller / agency into a GIMAC wallet.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'walletdestination', labelFr: 'Wallet bénéficiaire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 23767890899' },
      STANDARD_TOMEMBER_FIELD,
      { name: 'teller', labelFr: 'ID Caissier / Agent (teller)', labelEn: 'Teller ID', type: 'text', required: true, defaultValue: 'T001' },
      { name: 'pointofservice', labelFr: 'Point de service (pointofservice)', labelEn: 'Point of Service', type: 'text', required: true, defaultValue: 'CERTIPAY_POS_01' },
    ],
  },
  {
    intent: 'cash_deposit',
    category: 'cash_atm',
    titleFr: 'Dépôt Cash Direct (Cash Deposit)',
    titleEn: 'Direct Cash Deposit',
    descriptionFr: 'Alimente directement un wallet destination sans champs guichetier spécifiques.',
    descriptionEn: 'Direct cash deposit into a destination wallet.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'walletdestination', labelFr: 'Wallet bénéficiaire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 23767890899' },
      STANDARD_TOMEMBER_FIELD,
    ],
  },
  {
    intent: 'cash_out',
    category: 'cash_atm',
    titleFr: 'Retrait Cash (Cash-Out)',
    titleEn: 'Cash-Out Withdrawal',
    descriptionFr: 'Génère un ordre / code de retrait d’espèces depuis un wallet avec durée de validité et identité bénéficiaire.',
    descriptionEn: 'Withdraw cash from a wallet using a timed withdrawal token.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet débité', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237677457857' },
      { name: 'validityduration', labelFr: 'Validité (secondes)', labelEn: 'Validity (seconds)', type: 'number', required: true, defaultValue: '4500' },
      ...CUSTOMER_RECEIVER_FIELDS,
      { name: 'merchantid', labelFr: 'ID Point Marchand (optionnel)', labelEn: 'Merchant ID', type: 'text', required: false, placeholder: 'Ex: MERCH003' },
    ],
  },
  {
    intent: 'cardless_withdrawal',
    category: 'cash_atm',
    titleFr: 'Retrait GAB sans Carte (Cardless ATM)',
    titleEn: 'Cardless ATM Withdrawal',
    descriptionFr: 'Génère un code de retrait utilisable sur les guichets automatiques (GAB) interopérables du réseau GIMAC.',
    descriptionEn: 'Generate a token for cardless withdrawal on any GIMAC ATM.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'walletsource', labelFr: 'Wallet source', labelEn: 'Source Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'sendermobile', labelFr: 'Mobile émetteur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'receivermobile', labelFr: 'Mobile bénéficiaire (reçoit le code)', labelEn: 'Receiver Mobile', type: 'phone', required: true, placeholder: 'Ex: 237674925917' },
      { name: 'validityduration', labelFr: 'Validité (secondes)', labelEn: 'Validity (seconds)', type: 'number', required: true, defaultValue: '900' },
      { name: 'tomember', labelFr: 'Code Banque GAB (optionnel — tous GAB si vide)', labelEn: 'ATM Bank Code (opt)', type: 'text', required: false },
    ],
  },

  // 6. Remittances Entrantes & Sortantes (8 intents)
  {
    intent: 'inc_wal_remit',
    category: 'remittances',
    titleFr: 'Transfert Entrant → Wallet (inc_wal_remit)',
    titleEn: 'Incoming Remittance to Wallet',
    descriptionFr: 'Réception d’un transfert d’argent international/CEMAC directement vers un wallet.',
    descriptionEn: 'Incoming remittance credited to a wallet.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur (international)', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +336575950505' },
      { name: 'walletdestination', labelFr: 'Wallet bénéficiaire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'inc_acc_remit',
    category: 'remittances',
    titleFr: 'Transfert Entrant → Compte Bancaire (inc_acc_remit)',
    titleEn: 'Incoming Remittance to Bank Account',
    descriptionFr: 'Réception d’un transfert d’argent entrant directement sur un compte bancaire / IBAN CEMAC.',
    descriptionEn: 'Incoming remittance credited to a CEMAC bank account.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +336575950505' },
      { name: 'dstaccount', labelFr: 'Compte / IBAN bénéficiaire', labelEn: 'Destination Account', type: 'text', required: true, placeholder: 'Ex: 100291525478502' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'inc_card_remit',
    category: 'remittances',
    titleFr: 'Transfert Entrant → Carte Bancaire (inc_card_remit)',
    titleEn: 'Incoming Remittance to Card',
    descriptionFr: 'Réception d’un transfert d’argent international directement sur une carte prépayée/bancaire GIMAC.',
    descriptionEn: 'Incoming remittance credited to a GIMAC card.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +336575950505' },
      { name: 'dstaccount', labelFr: 'N° / ID Carte bénéficiaire', labelEn: 'Destination Card ID', type: 'text', required: true, placeholder: 'Ex: 100297474748990' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'inc_voucher_remit',
    category: 'remittances',
    titleFr: 'Transfert Entrant → Bon Espèces (inc_voucher_remit)',
    titleEn: 'Incoming Cash Voucher Remittance',
    descriptionFr: 'Réception d’un transfert d’argent avec mise à disposition en espèces par code voucher.',
    descriptionEn: 'Incoming remittance redeemable as cash via voucher.',
    direction: 'INBOUND_CREDIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +336575950505' },
      { name: 'walletdestination', labelFr: 'Mobile bénéficiaire', labelEn: 'Receiver Mobile', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'validityduration', labelFr: 'Validité (secondes)', labelEn: 'Validity (seconds)', type: 'number', required: true, defaultValue: '4500' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '12002' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'outg_wal_remit',
    category: 'remittances',
    titleFr: 'Transfert Sortant → Wallet (outg_wal_remit)',
    titleEn: 'Outgoing Remittance to Wallet',
    descriptionFr: 'Envoi d’un transfert transfrontalier CEMAC/partenaire vers un wallet destinataire.',
    descriptionEn: 'Outgoing remittance to a destination wallet.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +237699947943' },
      { name: 'walletdestination', labelFr: 'Wallet destinataire', labelEn: 'Destination Wallet', type: 'phone', required: true, placeholder: 'Ex: 234789789089' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '12002' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'outg_acc_remit',
    category: 'remittances',
    titleFr: 'Transfert Sortant → Compte Bancaire (outg_acc_remit)',
    titleEn: 'Outgoing Remittance to Bank Account',
    descriptionFr: 'Envoi d’un transfert transfrontalier vers un compte bancaire / IBAN.',
    descriptionEn: 'Outgoing remittance to a bank account.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +237699947943' },
      { name: 'dstaccount', labelFr: 'Compte / IBAN destinataire', labelEn: 'Destination Account', type: 'text', required: true, placeholder: 'Ex: 100291525478502' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'outg_card_remit',
    category: 'remittances',
    titleFr: 'Transfert Sortant → Carte Bancaire (outg_card_remit)',
    titleEn: 'Outgoing Remittance to Card',
    descriptionFr: 'Envoi d’un transfert transfrontalier vers une carte bancaire / prépayée.',
    descriptionEn: 'Outgoing remittance to a bank card.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +237699947943' },
      { name: 'dstaccount', labelFr: 'N° / ID Carte destinataire', labelEn: 'Destination Card ID', type: 'text', required: true, placeholder: 'Ex: 5028820194849490' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '10029' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
  {
    intent: 'outg_voucher_remit',
    category: 'remittances',
    titleFr: 'Transfert Sortant → Bon Espèces (outg_voucher_remit)',
    titleEn: 'Outgoing Cash Voucher Remittance',
    descriptionFr: 'Émission d’un transfert d’argent transfrontalier payable en espèces par code voucher.',
    descriptionEn: 'Outgoing cash-pickup remittance via voucher.',
    direction: 'OUTBOUND_DEBIT',
    requiresAmount: true,
    fields: [
      { name: 'sendermobile', labelFr: 'Mobile expéditeur', labelEn: 'Sender Mobile', type: 'phone', required: true, placeholder: 'Ex: +237699947943' },
      { name: 'walletdestination', labelFr: 'Mobile bénéficiaire', labelEn: 'Receiver Mobile', type: 'phone', required: true, placeholder: 'Ex: 237699947943' },
      { name: 'validityduration', labelFr: 'Validité (secondes)', labelEn: 'Validity (seconds)', type: 'number', required: true, defaultValue: '4500' },
      { ...STANDARD_TOMEMBER_FIELD, defaultValue: '12002' },
      ...CUSTOMER_SENDER_FIELDS,
      ...CUSTOMER_RECEIVER_FIELDS,
    ],
  },
];

export const GIMAC_SPEC_FINDINGS: GimacSpecFinding[] = [
  {
    id: 1,
    titleFr: 'Modèle à 3 états & Règle Anti-Double Débit (send_and_resolve)',
    titleEn: '3-State Safety Model (send_and_resolve)',
    severity: 'CRITIQUE',
    ruleFr: 'HTTP 200 signifie ACCEPTED ou PENDING. HTTP 400 = PaymentRejected (fonds non déplacés). HTTP 403 = IP source non autorisée sur le serveur GIMAC. Tout autre code (500/502/503/timeout) lève PaymentStateUnknown et déclenche l’interrogation automatique /payment/inquiry jusqu’à un état terminal (ACCEPTED, REJECTED, REVERSED, EXPIRED, CANCELLED).',
    ruleEn: 'HTTP 200 means ACCEPTED or PENDING; 400 is definite rejection; 403 is IP whitelist denial; all other errors trigger inquiry polling until terminal.',
  },
  {
    id: 2,
    titleFr: 'Devise strictement numérique ISO 4217 ("950")',
    titleEn: 'Numeric ISO 4217 Currency ("950")',
    severity: 'CRITIQUE',
    ruleFr: 'GIMACPAY exige la chaîne "950" pour le Franc CFA (XAF) sur tous les payloads, jamais "XAF" ni "FCFA". Le backend Certi-Pay force automatiquement "950".',
    ruleEn: 'GIMACPAY strictly expects string "950" instead of "XAF" or "FCFA".',
  },
  {
    id: 3,
    titleFr: 'issuertrxref toujours traité en chaîne de caractères',
    titleEn: 'issuertrxref Always Handled as String',
    severity: 'CRITIQUE',
    ruleFr: 'Le Swagger déclare integer alors que les références font 15 à 19 chiffres (au-delà de Number.MAX_SAFE_INTEGER en JavaScript). Certi-Pay sérialise et compare toujours issuertrxref en string.',
    ruleEn: 'Spec declares integer while references reach 19 digits; serialized strictly as string.',
  },
  {
    id: 4,
    titleFr: 'mobile_reload absent de l’énumération de réponse Payment.intent',
    titleEn: 'mobile_reload Missing in Response Enum',
    severity: 'IMPORTANT',
    ruleFr: 'L’intent mobile_reload existe en requête mais manque dans l’enum Swagger de réponse. Le parseur Certi-Pay tolère toutes les valeurs retournées sans rejeter le paiement.',
    ruleEn: 'mobile_reload is missing in the Swagger response enum; client parser accepts it safely.',
  },
  {
    id: 5,
    titleFr: 'customerdata envoyé en tableau à 1 élément vs objet',
    titleEn: 'customerdata Array vs Object Tolerance',
    severity: 'IMPORTANT',
    ruleFr: 'Les exemples officiels envoient sendercustomerdata / receivercustomerdata sous forme de tableau à 1 objet ([{...}]) alors que le schéma déclare un objet. Le backend normalise les deux formes.',
    ruleEn: 'Sends 1-element array per worked examples and accepts both object and array on response.',
  },
  {
    id: 6,
    titleFr: '/payment/update documente à tort une réponse 200 Http400Response',
    titleEn: '/payment/update 200 Schema Quirk',
    severity: 'INFO',
    ruleFr: 'Le Swagger attribue Http400Response au statut 200 de /payment/update. Le backend Certi-Pay traite la réponse 200 de manière souple sans échouer sur cette erreur de schéma.',
    ruleEn: 'Accepts dynamic 200 JSON payload from /payment/update.',
  },
];

// Répertoire complet CEMAC : 59 banques commerciales, 6 Trésors publics, Opérateurs Mobile Money & EMF/Poste
export const CEMAC_PARTICIPANTS: CemacParticipant[] = [
  // === 6 TRÉSORS PUBLICS CEMAC ===
  { id: 'cm-tresor', name: 'Trésor Public du Cameroun (MINFI)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'TRESOR_PUBLIC', defaultMemberCode: '19001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-tresor', name: 'Trésor Public du Gabon (DGTCP)', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'TRESOR_PUBLIC', defaultMemberCode: '29001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-tresor', name: 'Trésor Public du Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'TRESOR_PUBLIC', defaultMemberCode: '39001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-tresor', name: 'Trésor Public du Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'TRESOR_PUBLIC', defaultMemberCode: '49001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cf-tresor', name: 'Trésor Public de Centrafrique', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'TRESOR_PUBLIC', defaultMemberCode: '59001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'gq-tresor', name: 'Tesorería General de Guinea Ecuatorial', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'TRESOR_PUBLIC', defaultMemberCode: '69001', accountFormat: 'IBAN', supportsBeacQr: true },

  // === OPÉRATEURS MOBILE MONEY & ÉTABLISSEMENTS DE PAIEMENT ===
  { id: 'cm-mtn', name: 'MTN Mobile Money Cameroun (MoMo)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'MOBILE_MONEY', defaultMemberCode: '22001', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cm-orange', name: 'Orange Money Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'MOBILE_MONEY', defaultMemberCode: '22002', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cm-wafacash', name: 'Wafacash Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'MOBILE_MONEY', defaultMemberCode: '22003', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cm-eu', name: 'Express Union Mobile Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'EMF_POSTE', defaultMemberCode: '22004', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cm-campost', name: 'Campost (Cameroon Postal Services)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'EMF_POSTE', defaultMemberCode: '22005', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'ga-airtel', name: 'Airtel Money Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'MOBILE_MONEY', defaultMemberCode: '22011', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'ga-moov', name: 'Moov Money Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'MOBILE_MONEY', defaultMemberCode: '22012', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cg-mtn', name: 'MTN Mobile Money Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'MOBILE_MONEY', defaultMemberCode: '22021', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cg-airtel', name: 'Airtel Money Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'MOBILE_MONEY', defaultMemberCode: '22022', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cg-mucodec', name: 'MUCODEC Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'EMF_POSTE', defaultMemberCode: '22023', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'td-airtel', name: 'Airtel Money Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'MOBILE_MONEY', defaultMemberCode: '22031', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'td-moov', name: 'Moov Money Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'MOBILE_MONEY', defaultMemberCode: '22032', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'cf-orange', name: 'Orange Money Centrafrique', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'MOBILE_MONEY', defaultMemberCode: '22041', accountFormat: 'WALLET', supportsBeacQr: true },
  { id: 'gq-muni', name: 'Muni Dinero Guinée Équatoriale', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'MOBILE_MONEY', defaultMemberCode: '22051', accountFormat: 'WALLET', supportsBeacQr: true },

  // === CAMEROUN (BANQUES) ===
  { id: 'cm-afriland', name: 'Afriland First Bank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10005', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-bicec', name: 'BICEC Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-sgc', name: 'Société Générale Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-scb', name: 'SCB Cameroun (Attijariwafa)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-ecobank', name: 'Ecobank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10029', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-uba', name: 'UBA Cameroon', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10033', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-cca', name: 'CCA Bank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10039', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-bgfi', name: 'BGFIBank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10034', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-cbc', name: 'Commercial Bank Cameroon (CBC)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10008', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-afg', name: 'AFG Bank Cameroun (ex-Atlantique)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10032', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-ubc', name: 'Union Bank of Cameroon (UBC)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10023', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-nfc', name: 'National Financial Credit Bank (NFC)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10025', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-bcpme', name: 'BC-PME Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10036', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-citibank', name: 'Citibank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10022', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-access', name: 'Access Bank Cameroon', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10040', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-bange', name: 'BANGE Bank Cameroun', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10041', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-regionale', name: 'La Régionale Bank', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10042', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-scb-stanchart', name: 'Standard Chartered Bank Cameroon', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10009', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cm-cfc', name: 'Crédit Foncier du Cameroun (CFC)', country: 'Cameroun', countryCode: 'CM', dialCode: '237', type: 'BANQUE', defaultMemberCode: '10015', accountFormat: 'IBAN', supportsBeacQr: false },

  // === GABON (BANQUES) ===
  { id: 'ga-bgfi', name: 'BGFIBank Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-bicig', name: 'BICIG Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-ugb', name: 'Union Gabonaise de Banque (UGB)', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-ecobank', name: 'Ecobank Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20004', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-uba', name: 'UBA Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20005', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-orabank', name: 'Orabank Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20006', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-citibank', name: 'Citibank Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20007', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-bceg', name: 'BCEG (Banque pour le Commerce et l’Entrepreneuriat)', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20008', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'ga-afg', name: 'AFG Bank Gabon', country: 'Gabon', countryCode: 'GA', dialCode: '241', type: 'BANQUE', defaultMemberCode: '20009', accountFormat: 'IBAN', supportsBeacQr: true },

  // === CONGO (BANQUES) ===
  { id: 'cg-bgfi', name: 'BGFIBank Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-lcb', name: 'La Congolaise de Banque (LCB)', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-credit', name: 'Crédit du Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-ecobank', name: 'Ecobank Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30004', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-uba', name: 'UBA Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30005', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-bch', name: 'Banque Congolaise de l’Habitat (BCH)', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30006', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-bsic', name: 'BSIC Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30007', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-bci', name: 'Banque Commerciale Internationale (BCI)', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30008', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-bsca', name: 'Banque Sino-Congolaise pour l’Afrique (BSCA)', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30009', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-bpc', name: 'Banque Postale du Congo (BPC)', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30010', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cg-sofibanque', name: 'Sofibanque Congo', country: 'Congo', countryCode: 'CG', dialCode: '242', type: 'BANQUE', defaultMemberCode: '30011', accountFormat: 'IBAN', supportsBeacQr: true },

  // === TCHAD (BANQUES) ===
  { id: 'td-ecobank', name: 'Ecobank Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-sg', name: 'Société Générale Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-cbt', name: 'Commercial Bank Tchad (CBT)', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-uba', name: 'UBA Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40004', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-orabank', name: 'Orabank Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40005', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-bsic', name: 'BSIC Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40006', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-bcc', name: 'Banque Commerciale du Chari (BCC)', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40007', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-bht', name: 'Banque de l’Habitat du Tchad (BHT)', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40008', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-bata', name: 'Banque Agricole du Tchad (BAT)', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40009', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'td-attijari', name: 'Attijari Bank Tchad', country: 'Tchad', countryCode: 'TD', dialCode: '235', type: 'BANQUE', defaultMemberCode: '40010', accountFormat: 'IBAN', supportsBeacQr: true },

  // === RCA (BANQUES) ===
  { id: 'cf-ecobank', name: 'Ecobank Centrafrique', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'BANQUE', defaultMemberCode: '50001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cf-bgfi', name: 'BGFIBank Centrafrique', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'BANQUE', defaultMemberCode: '50002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cf-bsic', name: 'BSIC Centrafrique', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'BANQUE', defaultMemberCode: '50003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cf-bpmc', name: 'Banque Populaire Maroco-Centrafricaine (BPMC)', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'BANQUE', defaultMemberCode: '50004', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'cf-cbca', name: 'Commercial Bank Centrafrique (CBCA)', country: 'RCA', countryCode: 'CF', dialCode: '236', type: 'BANQUE', defaultMemberCode: '50005', accountFormat: 'IBAN', supportsBeacQr: true },

  // === GUINÉE ÉQUATORIALE (BANQUES) ===
  { id: 'gq-bgfi', name: 'BGFIBank Guinée Équatoriale', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'BANQUE', defaultMemberCode: '60001', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'gq-bange', name: 'Banco Nacional de Guinea Ecuatorial (BANGE)', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'BANQUE', defaultMemberCode: '60002', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'gq-ccei', name: 'CCEI Bank GE', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'BANQUE', defaultMemberCode: '60003', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'gq-sgbge', name: 'Société Générale de Banques en GE (SGBGE)', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'BANQUE', defaultMemberCode: '60004', accountFormat: 'IBAN', supportsBeacQr: true },
  { id: 'gq-ecobank', name: 'Ecobank Guinée Équatoriale', country: 'Guinée Équatoriale', countryCode: 'GQ', dialCode: '240', type: 'BANQUE', defaultMemberCode: '60005', accountFormat: 'IBAN', supportsBeacQr: true },
];

export const CERTIPAY_INTERNAL_MEMBER_CODES = new Set([
  'CP950',
  '99001',
  '00950',
  'CERTIPAY',
]);

export const CERTIPAY_INTERNAL_MERCHANT_IDS = new Set([
  '768960',
  'CERTIPAY',
  'CERTIPAY_POS',
  'CERTIPAY_POS_01',
  'MERCH001',
  'MERCH003',
  'SRV_001',
]);

export interface InternalBeacQrPreset {
  id: string;
  name: string;
  memberCode: string;
  merchantId: string;
  city: string;
  countryCode: 'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ';
  mcc: string;
  defaultAmountXaf: number;
  rafikiPointer: string;
  descriptionFr: string;
}

export const INTERNAL_BEAC_QR_PRESETS: InternalBeacQrPreset[] = [
  {
    id: 'cp-pos-marchand',
    name: 'CERTIPAY MARCHAND PRINCIPAL',
    memberCode: 'CP950',
    merchantId: '768960',
    city: 'DOUALA',
    countryCode: 'CM',
    mcc: '5999',
    defaultAmountXaf: 15000,
    rafikiPointer: '$certi-pay.app/merchants/768960',
    descriptionFr: 'Caisse marchande souveraine Certi-Pay (règlement immédiat Grand Livre + Rafiki)',
  },
  {
    id: 'cp-pos-01',
    name: 'CERTIPAY POS TERMINAL 01',
    memberCode: 'CP950',
    merchantId: 'CERTIPAY_POS_01',
    city: 'YAOUNDE',
    countryCode: 'CM',
    mcc: '5411',
    defaultAmountXaf: 5000,
    rafikiPointer: '$certi-pay.app/merchants/pos-01',
    descriptionFr: 'Point d’encaissement physique / QR BEAC interne Certi-Pay',
  },
  {
    id: 'cp-merch-001',
    name: 'BOUTIQUE CERTIFIEE 001',
    memberCode: '99001',
    merchantId: 'MERCH001',
    city: 'LIBREVILLE',
    countryCode: 'GA',
    mcc: '5812',
    defaultAmountXaf: 10000,
    rafikiPointer: '$certi-pay.app/merchants/merch001',
    descriptionFr: 'Commerce agréé sur le réseau interne Certi-Pay / Rafiki CEMAC',
  },
  {
    id: 'cp-services-srv001',
    name: 'GUICHET FACTURES INTERNE CERTIPAY',
    memberCode: 'CP950',
    merchantId: 'SRV_001',
    city: 'DOUALA',
    countryCode: 'CM',
    mcc: '4900',
    defaultAmountXaf: 25000,
    rafikiPointer: '$certi-pay.app/services/srv-001',
    descriptionFr: 'Guichet interne factures, recharges & bons Certi-Pay',
  },
];

export const CERTIPAY_AGREMENT_MANIFEST = {
  entity: 'CERTI-PAY',
  decisionNumber: '2026/FINTECH/CP-0091-AG',
  registryNumber: 'AG-CP-7777-2026/ACID',
  classification: 'Établissement de Paiement, Émetteur de Monnaie Électronique & Plateforme de Compensations Numériques Patrimoniales',
  regulatoryFrameworks: [
    'Règlement N° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018',
    'Instruction BCEAO N° 001-01-2024 du 15 janvier 2024',
    'Instruction BCEAO N° 008-05-2015 du 8 mai 2015',
    'Traité OHADA & Article 2284 du Code civil',
  ],
  interoperability: {
    switchProtocol: 'GIMACPAY OpenAPI v1.10',
    currencyIsoNumeric: '950',
    beacQrAid: 'A000000818',
    openPaymentsProtocol: 'ILPv4 STREAM / Rafiki Open Payments',
    sovereignMemberCode: 'CP950',
  },
};

export const CLOUD_NAT_BLUEPRINT_EUROPE_WEST3 = {
  region: 'europe-west3',
  gcloudCommands: `# 1. Créer un réseau VPC et sous-réseau dédié en europe-west3
gcloud compute networks create certipay-vpc --subnet-mode=custom
gcloud compute networks subnets create certipay-subnet-ew3 \\
  --network=certipay-vpc --region=europe-west3 --range=10.8.0.0/28

# 2. Réserver une adresse IP externe statique dédiée (pour détection/whitelist GIMAC)
gcloud compute addresses create certipay-gimac-nat-ip --region=europe-west3
gcloud compute addresses describe certipay-gimac-nat-ip --region=europe-west3 --format="value(address)"

# 3. Créer le Cloud Router + Cloud NAT attaché à l'IP statique
gcloud compute routers create certipay-router-ew3 \\
  --network=certipay-vpc --region=europe-west3
gcloud compute routers nats create certipay-nat-ew3 \\
  --router=certipay-router-ew3 --region=europe-west3 \\
  --nat-external-ip-pool=certipay-gimac-nat-ip \\
  --nat-all-subnet-ip-ranges

# 4. Router tout le trafic sortant Cloud Run via ce VPC / Cloud NAT
gcloud run services update \${K_SERVICE:-certi-pay} \\
  --region=europe-west3 \\
  --network=certipay-vpc \\
  --subnet=certipay-subnet-ew3 \\
  --vpc-egress=all-traffic`,
};

