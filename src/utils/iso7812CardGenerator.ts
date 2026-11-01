/**
 * ISO/IEC 7812 Standard Implementation for Primary Account Number (PAN) Generation & Validation
 *
 * Structure of PAN according to ISO/IEC 7812:
 * 1. MII (Major Industry Identifier) - 1 digit
 *    - 3: Travel & Entertainment (AMEX, Diners)
 *    - 4: Banking & Financial (Visa)
 *    - 5: Banking & Financial (Mastercard)
 *    - 6: Merchandising & Banking (Discover, China UnionPay)
 *    - 9: National / Proprietary / Closed-Loop Private Label (Certi-Pay Sovereign Network)
 * 2. IIN / BIN (Issuer Identification Number) - 6 to 8 digits
 *    - Identifies the issuing bank or financial institution
 * 3. Individual Account Number - variable length up to 12 digits (identifies customer ledger account)
 * 4. Check Digit (Luhn algorithm, Modulo 10) - 1 final digit
 */

export interface CardBrandConfig {
  id: 'visa' | 'mastercard' | 'amex' | 'certipay_sovereign' | 'carte_bancaire';
  name: string;
  nameFr: string;
  mii: string;
  miiCategory: string;
  miiCategoryFr: string;
  bins: string[];
  panLength: number;
  cvvLength: number;
  description: string;
  descriptionFr: string;
  badge: string;
  gradient: string;
}

export const CARD_BRANDS_CONFIG: Record<string, CardBrandConfig> = {
  visa: {
    id: 'visa',
    name: 'Visa Virtual Infinite',
    nameFr: 'Visa Virtuelle Infinite',
    mii: '4',
    miiCategory: 'Banking and financial institutions',
    miiCategoryFr: 'Institutions bancaires et financières',
    bins: ['453201', '402400', '491688', '417500'],
    panLength: 16,
    cvvLength: 3,
    description: 'International prepaid card accepted on all worldwide Visa networks and Apple/Google Pay.',
    descriptionFr: 'Carte prépayée internationale acceptée sur tous les réseaux Visa mondiaux et Apple/Google Pay.',
    badge: 'VISA PREPAID',
    gradient: 'from-[#1A1F71] via-[#0E4194] to-[#002D62]'
  },
  mastercard: {
    id: 'mastercard',
    name: 'Mastercard World Elite Virtual',
    nameFr: 'Mastercard World Elite Virtuelle',
    mii: '5',
    miiCategory: 'Banking and financial institutions',
    miiCategoryFr: 'Institutions bancaires et financières',
    bins: ['542418', '521140', '552300', '510510'],
    panLength: 16,
    cvvLength: 3,
    description: 'High-tier virtual Mastercard designed for global SaaS billing, cloud infra and e-commerce.',
    descriptionFr: 'Mastercard haut de gamme optimisée pour abonnements SaaS, cloud hosting et e-commerce mondial.',
    badge: 'MC WORLD ELITE',
    gradient: 'from-[#EB001B] via-[#C8102E] to-[#F79E1B]'
  },
  amex: {
    id: 'amex',
    name: 'American Express Executive Virtual',
    nameFr: 'American Express Executive Virtuelle',
    mii: '3',
    miiCategory: 'Travel and entertainment',
    miiCategoryFr: 'Voyages et divertissement',
    bins: ['378282', '341234', '374500'],
    panLength: 15,
    cvvLength: 4,
    description: '15-digit prestige corporate card with 4-digit CID for executive travel and premium concierge services.',
    descriptionFr: 'Carte prestige à 15 chiffres et CID à 4 chiffres, dédiée aux déplacements d’affaires et services concierge.',
    badge: 'AMEX CENTURION',
    gradient: 'from-[#2D3748] via-[#1A202C] to-[#111827]'
  },
  certipay_sovereign: {
    id: 'certipay_sovereign',
    name: 'Certi-Pay Sovereign Monetic (0% Fee)',
    nameFr: 'Certi-Pay Monétique Souveraine (0% Frais)',
    mii: '9',
    miiCategory: 'National / Proprietary closed-loop assignment',
    miiCategoryFr: 'Attribution nationale / Réseau propriétaire fermé',
    bins: ['984210', '940088', '991205'],
    panLength: 16,
    cvvLength: 3,
    description: 'Proprietary ACID multi-currency ledger card with 0.00% fees, atomic settlement and multi-token balance.',
    descriptionFr: 'Carte propriétaire du grand livre ACID Certi-Pay à 0.00% de frais, règlement atomique multi-devises.',
    badge: 'SOVEREIGN 0%',
    gradient: 'from-[#0F172A] via-[#1E293B] to-[#2563EB]'
  },
  carte_bancaire: {
    id: 'carte_bancaire',
    name: 'Carte Bancaire (CB) SEPA Instant',
    nameFr: 'Carte Bancaire (CB) SEPA Instant',
    mii: '4',
    miiCategory: 'Banking and financial institutions (European SEPA)',
    miiCategoryFr: 'Institutions bancaires et financières (Zone SEPA)',
    bins: ['497871', '497010', '497250'],
    panLength: 16,
    cvvLength: 3,
    description: 'European domestic CB card interoperable with Eurosystem SEPA Instant settlement protocols.',
    descriptionFr: 'Carte nationale française et européenne CB interopérable avec les règlements SEPA instantanés.',
    badge: 'CB SEPA',
    gradient: 'from-[#002395] via-[#0055A5] to-[#ED2939]'
  }
};

export interface LuhnStep {
  index: number;
  digit: number;
  weight: number;
  doubled: number;
  processed: number;
}

export interface PanBreakdown {
  fullPan: string;
  formattedPan: string;
  mii: string;
  miiCategory: string;
  miiCategoryFr: string;
  iin: string;
  iinIssuer: string;
  accountNumber: string;
  checkDigit: string;
  isLuhnValid: boolean;
  totalLuhnSum: number;
  luhnSteps: LuhnStep[];
}

/**
 * Calculates the Luhn Modulo 10 check digit for a given partial PAN (all digits except the check digit).
 *
 * Algorithm (ISO/IEC 7812-1 Annex B):
 * 1. From the rightmost digit, double every second digit moving leftwards.
 * 2. If the doubled value is greater than 9, subtract 9 (sum of decimal digits).
 * 3. Sum all the resulting numbers.
 * 4. The check digit is (10 - (sum % 10)) % 10.
 */
export function calculateLuhnCheckDigit(partialPan: string): number {
  const digits = partialPan.replace(/\D/g, '').split('').map(Number);
  let sum = 0;
  let double = true; // Rightmost digit of the partial PAN is at an odd distance from the final check digit

  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits[i];
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }

  return (10 - (sum % 10)) % 10;
}

/**
 * Verifies whether a full PAN satisfies the ISO/IEC 7812 Luhn algorithm.
 */
export function verifyLuhn(pan: string): boolean {
  const digits = pan.replace(/\D/g, '').split('').map(Number);
  if (digits.length < 12) return false;

  let sum = 0;
  let double = false; // Rightmost digit (check digit) is not doubled

  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits[i];
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }

  return sum % 10 === 0;
}

/**
 * Detailed step-by-step Luhn computation for educational transparency and inspection.
 */
export function computeLuhnDetailed(pan: string): { isValid: boolean; totalSum: number; steps: LuhnStep[] } {
  const digits = pan.replace(/\D/g, '').split('').map(Number);
  const steps: LuhnStep[] = [];
  let sum = 0;
  let double = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    const orig = digits[i];
    const weight = double ? 2 : 1;
    const doubled = orig * weight;
    const processed = doubled > 9 ? doubled - 9 : doubled;

    steps.unshift({
      index: i,
      digit: orig,
      weight,
      doubled,
      processed
    });

    sum += processed;
    double = !double;
  }

  return {
    isValid: sum % 10 === 0,
    totalSum: sum,
    steps
  };
}

/**
 * Generates an authentic ISO/IEC 7812 PAN for a chosen card brand.
 * Guarantees correct MII, IIN/BIN, random unique account identifier, and valid Luhn check digit.
 */
export function generateIso7812Pan(brandId: string = 'visa', customAccountNumber?: string): { pan: string; breakdown: PanBreakdown } {
  const config = CARD_BRANDS_CONFIG[brandId] || CARD_BRANDS_CONFIG.visa;
  const bin = config.bins[Math.floor(Math.random() * config.bins.length)];

  // Determine needed length of individual account number:
  // totalLength = bin.length + accountLength + 1 (check digit)
  // accountLength = totalLength - bin.length - 1
  const accountLength = config.panLength - bin.length - 1;

  let accountPart = '';
  if (customAccountNumber && customAccountNumber.replace(/\D/g, '').length === accountLength) {
    accountPart = customAccountNumber.replace(/\D/g, '');
  } else {
    // Generate secure pseudo-random numeric digits
    for (let i = 0; i < accountLength; i++) {
      accountPart += Math.floor(Math.random() * 10).toString();
    }
  }

  const partialPan = bin + accountPart;
  const checkDigit = calculateLuhnCheckDigit(partialPan).toString();
  const fullPan = partialPan + checkDigit;

  const breakdown = parsePanBreakdown(fullPan, config);
  return { pan: fullPan, breakdown };
}

/**
 * Formats a PAN with standard 4-digit groups (or 4-6-5 for AMEX).
 */
export function formatPanDisplay(pan: string): string {
  const cleaned = pan.replace(/\D/g, '');
  if (cleaned.length === 15) {
    // AMEX format: 4 - 6 - 5
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 10)} ${cleaned.slice(10, 15)}`;
  }
  // Standard format: 4-4-4-4
  const parts: string[] = [];
  for (let i = 0; i < cleaned.length; i += 4) {
    parts.push(cleaned.slice(i, i + 4));
  }
  return parts.join(' ');
}

/**
 * Formats a masked PAN (e.g. 4532 •••• •••• 1234 or 3782 •••••• 82012)
 */
export function maskPan(pan: string): string {
  const cleaned = pan.replace(/\D/g, '');
  if (cleaned.length === 15) {
    return `${cleaned.slice(0, 4)} •••••• ${cleaned.slice(10)}`;
  }
  if (cleaned.length >= 16) {
    return `${cleaned.slice(0, 4)} •••• •••• ${cleaned.slice(-4)}`;
  }
  return `•••• •••• •••• ${cleaned.slice(-4)}`;
}

/**
 * Parses and breaks down an existing PAN into its standard ISO/IEC 7812 segments.
 */
export function parsePanBreakdown(pan: string, customConfig?: CardBrandConfig): PanBreakdown {
  const cleaned = pan.replace(/\D/g, '');
  const mii = cleaned.charAt(0) || '4';
  const iinLength = 6;
  const iin = cleaned.slice(0, Math.min(iinLength, cleaned.length));
  const checkDigit = cleaned.slice(-1) || '0';
  const accountNumber = cleaned.slice(iinLength, -1);

  let brandConfig = customConfig;
  if (!brandConfig) {
    if (mii === '3') brandConfig = CARD_BRANDS_CONFIG.amex;
    else if (mii === '5') brandConfig = CARD_BRANDS_CONFIG.mastercard;
    else if (mii === '9') brandConfig = CARD_BRANDS_CONFIG.certipay_sovereign;
    else brandConfig = CARD_BRANDS_CONFIG.visa;
  }

  const detailed = computeLuhnDetailed(cleaned);

  return {
    fullPan: cleaned,
    formattedPan: formatPanDisplay(cleaned),
    mii,
    miiCategory: brandConfig.miiCategory,
    miiCategoryFr: brandConfig.miiCategoryFr,
    iin,
    iinIssuer: `${brandConfig.name} Network (${brandConfig.badge})`,
    accountNumber,
    checkDigit,
    isLuhnValid: detailed.isValid,
    totalLuhnSum: detailed.totalSum,
    luhnSteps: detailed.steps
  };
}

/**
 * Generates CVV/CVC (3 or 4 digits).
 */
export function generateCvv(length: number = 3): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

/**
 * Generates default expiration date (3 years from current date).
 */
export function generateExpiryDate(yearsToAdd: number = 3): { month: string; year: string; formatted: string } {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = String((now.getFullYear() + yearsToAdd) % 100).padStart(2, '0');
  return {
    month,
    year,
    formatted: `${month}/${year}`
  };
}
