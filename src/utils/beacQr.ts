/**
 * BEAC Community QR Code (EMVCo QRCPS Merchant-Presented Mode v1.1 / GIMACPAY)
 * Norme CEMAC :
 * - Tag 00 : Payload Format Indicator = "01"
 * - Tag 01 : Point of Initiation Method ("11" statique, "12" dynamique avec montant)
 * - Tag 26 : Merchant Account Information GIMAC
 *            - 00: GUI AID GIMAC = "A000000818" (ou domaine BEAC)
 *            - 01: Code Membre GIMAC (tomember, 5 chars)
 *            - 02: Identifiant Marchand / Wallet (merchantid)
 * - Tag 52 : Merchant Category Code (ex. "5999" / "5411")
 * - Tag 53 : Devise numérique ISO 4217 = "950" (XAF)
 * - Tag 54 : Montant (optionnel en mode statique)
 * - Tag 58 : Code pays ISO-3166 ("CM", "GA", "CG", "TD", "CF", "GQ")
 * - Tag 59 : Nom du marchand (max 25 chars)
 * - Tag 60 : Ville (max 15 chars)
 * - Tag 62 : Additional Data (01: Bill Number / Ref, 05: Reference Label)
 * - Tag 63 : CRC-16/CCITT-FALSE (polynôme 0x1021, init 0xFFFF)
 */

export interface BeacQrInput {
  memberCode: string;
  merchantId: string;
  merchantName: string;
  city: string;
  countryCode: 'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ';
  mcc?: string;
  amountXaf?: number;
  reference?: string;
}

export interface ParsedBeacQr {
  validCrc: boolean;
  expectedCrc: string;
  actualCrc: string;
  formatIndicator?: string;
  pointOfInitiation?: string;
  gimacAid?: string;
  memberCode?: string;
  merchantId?: string;
  mcc?: string;
  currency?: string;
  amountXaf?: number;
  countryCode?: string;
  merchantName?: string;
  city?: string;
  reference?: string;
  rawTags: Array<{ tag: string; value: string }>;
}

const GIMAC_AID = 'A000000818';

function tlv(tag: string, value: string): string {
  const clean = value.trim();
  const len = String(clean.length).padStart(2, '0');
  return `${tag}${len}${clean}`;
}

export function computeCrc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildBeacEmvQr(input: BeacQrInput): string {
  const amountNum = input.amountXaf && input.amountXaf > 0 ? Math.round(input.amountXaf) : undefined;
  const poi = amountNum ? '12' : '11';

  const merchantAccountInfo = [
    tlv('00', GIMAC_AID),
    tlv('01', (input.memberCode || '22001').slice(0, 10)),
    tlv('02', (input.merchantId || '768960').slice(0, 32)),
  ].join('');

  const parts: string[] = [
    tlv('00', '01'),
    tlv('01', poi),
    tlv('26', merchantAccountInfo),
    tlv('52', (input.mcc || '5999').replace(/[^\d]/g, '').slice(0, 4).padStart(4, '0')),
    tlv('53', '950'),
  ];

  if (amountNum) {
    parts.push(tlv('54', String(amountNum)));
  }

  parts.push(tlv('58', input.countryCode || 'CM'));
  parts.push(tlv('59', (input.merchantName || 'MARCHAND CEMAC').toUpperCase().slice(0, 25)));
  parts.push(tlv('60', (input.city || 'DOUALA').toUpperCase().slice(0, 15)));

  if (input.reference && input.reference.trim()) {
    const addData = tlv('05', input.reference.trim().slice(0, 25));
    parts.push(tlv('62', addData));
  }

  const withoutCrc = `${parts.join('')}6304`;
  const crc = computeCrc16Ccitt(withoutCrc);
  return `${withoutCrc}${crc}`;
}

function parseTlvStream(raw: string): Array<{ tag: string; value: string }> {
  const tags: Array<{ tag: string; value: string }> = [];
  let idx = 0;
  while (idx + 4 <= raw.length) {
    const tag = raw.slice(idx, idx + 2);
    const lenStr = raw.slice(idx + 2, idx + 4);
    const len = Number(lenStr);
    if (!Number.isInteger(len) || len < 0 || idx + 4 + len > raw.length) {
      break;
    }
    const value = raw.slice(idx + 4, idx + 4 + len);
    tags.push({ tag, value });
    idx += 4 + len;
  }
  return tags;
}

export function parseBeacEmvQr(qrString: string): ParsedBeacQr {
  const trimmed = String(qrString || '').trim();
  const rawTags = parseTlvStream(trimmed);
  const tagMap = new Map(rawTags.map(item => [item.tag, item.value]));

  const actualCrc = tagMap.get('63') || '';
  const crcIndex = trimmed.lastIndexOf('6304');
  const expectedCrc = crcIndex >= 0 ? computeCrc16Ccitt(trimmed.slice(0, crcIndex + 4)) : '';
  const validCrc = Boolean(actualCrc && expectedCrc && actualCrc.toUpperCase() === expectedCrc.toUpperCase());

  const tag26 = tagMap.get('26') || '';
  const sub26 = new Map(parseTlvStream(tag26).map(item => [item.tag, item.value]));

  const tag62 = tagMap.get('62') || '';
  const sub62 = new Map(parseTlvStream(tag62).map(item => [item.tag, item.value]));

  const rawAmount = tagMap.get('54');

  return {
    validCrc,
    expectedCrc,
    actualCrc,
    formatIndicator: tagMap.get('00'),
    pointOfInitiation: tagMap.get('01'),
    gimacAid: sub26.get('00'),
    memberCode: sub26.get('01'),
    merchantId: sub26.get('02'),
    mcc: tagMap.get('52'),
    currency: tagMap.get('53'),
    amountXaf: rawAmount ? Number(rawAmount) : undefined,
    countryCode: tagMap.get('58'),
    merchantName: tagMap.get('59'),
    city: tagMap.get('60'),
    reference: sub62.get('05') || sub62.get('01'),
    rawTags,
  };
}
