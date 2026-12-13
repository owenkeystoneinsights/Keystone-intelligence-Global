/**
 * Authentic PayNet Malaysia DuitNow EMVCo Merchant-Presented QR Builder
 * Decoded from official Keystone Digital DuitNow / Touch 'n Go eWallet QR.
 *
 * Verified authentic static payload:
 * 00020201021126520014A000000615000101068900530220MDN178681784328505655204504553034585802MY5915KEYSTONEDIGITAL6012PETALINGJAYA6304A48F
 */

export const KEYSTONE_DIGITAL_MERCHANT = {
  payloadFormatIndicator: '02',
  merchantAccountTag26: '0014A000000615000101068900530220MDN17868178432850565',
  paynetGuid: 'A0000006150001',
  acquirerId: '890053',
  merchantId: 'MDN17868178432850565',
  merchantCategoryCode: '5045',
  currencyCode: '458', // ISO 4217 MYR
  countryCode: 'MY',
  merchantName: 'KEYSTONEDIGITAL',
  merchantCity: 'PETALINGJAYA',
  displayName: 'Keystone Digital Sdn Bhd',
  registrationNo: '202601031998 (1694093-U)',
} as const;

export const STATIC_DUITNOW_PAYLOAD =
  '00020201021126520014A000000615000101068900530220MDN178681784328505655204504553034585802MY5915KEYSTONEDIGITAL6012PETALINGJAYA6304A48F';

function formatTlv(tag: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${tag}${len}${value}`;
}

/**
 * ISO/IEC 13239 CRC-16/CCITT-FALSE
 * Polynomial: 0x1021, Initial Value: 0xFFFF
 */
export function crc16CcittFalse(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function sanitizeEmvField(input: string, maxLength = 20): string {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9\-_.]/g, '')
    .slice(0, maxLength);
}

export function generateReferenceId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = (now.getMonth() + 1).toString().padStart(2, '0');
  const d = now.getDate().toString().padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `KSD-${y}${m}${d}-${rand}`;
}

export interface DynamicDuitNowOptions {
  /** Transaction amount in MYR. When > 0 and dynamic mode is active, embeds Tag 54 and sets Tag 01 = 12 */
  amountMyr?: number | null;
  /** Optional invoice / reference label embedded in EMVCo Tag 62 (Subtag 01 & 05) */
  reference?: string;
  /** 'dynamic' uses Tag 01 = 12 (single-use / pre-filled amount), 'static' uses Tag 01 = 11 */
  mode?: 'dynamic' | 'static';
}

export interface BuiltDuitNowResult {
  payload: string;
  crc: string;
  initiationMethod: '11' | '12';
  formattedAmount: string | null;
  sanitizedReference: string;
}

export function buildDuitNowQrPayload(options: DynamicDuitNowOptions = {}): BuiltDuitNowResult {
  const { amountMyr, reference = '', mode = 'dynamic' } = options;

  const hasValidAmount =
    typeof amountMyr === 'number' &&
    Number.isFinite(amountMyr) &&
    amountMyr >= 0.01 &&
    amountMyr <= 999999.99;

  const formattedAmount = hasValidAmount ? amountMyr!.toFixed(2) : null;
  const initiationMethod: '11' | '12' =
    mode === 'dynamic' && hasValidAmount ? '12' : '11';

  const sanitizedReference = sanitizeEmvField(reference, 20);

  const segments: string[] = [
    formatTlv('00', KEYSTONE_DIGITAL_MERCHANT.payloadFormatIndicator),
    formatTlv('01', initiationMethod),
    formatTlv('26', KEYSTONE_DIGITAL_MERCHANT.merchantAccountTag26),
    formatTlv('52', KEYSTONE_DIGITAL_MERCHANT.merchantCategoryCode),
    formatTlv('53', KEYSTONE_DIGITAL_MERCHANT.currencyCode),
  ];

  if (formattedAmount) {
    segments.push(formatTlv('54', formattedAmount));
  }

  segments.push(
    formatTlv('58', KEYSTONE_DIGITAL_MERCHANT.countryCode),
    formatTlv('59', KEYSTONE_DIGITAL_MERCHANT.merchantName),
    formatTlv('60', KEYSTONE_DIGITAL_MERCHANT.merchantCity)
  );

  if (sanitizedReference.length > 0) {
    const additionalData = formatTlv('01', sanitizedReference) + formatTlv('05', sanitizedReference);
    segments.push(formatTlv('62', additionalData));
  }

  const bodyWithCrcHeader = segments.join('') + '6304';
  const crc = crc16CcittFalse(bodyWithCrcHeader);

  return {
    payload: bodyWithCrcHeader + crc,
    crc,
    initiationMethod,
    formattedAmount,
    sanitizedReference,
  };
}
