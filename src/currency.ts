// Every country and its currency, for the currency picker. Names and symbols come from the
// device (Intl), so they follow the platform's data; the country → currency table is ours.

const REGION_CURRENCY: Record<string, string> = {
  AD: 'EUR', AE: 'AED', AF: 'AFN', AG: 'XCD', AI: 'XCD', AL: 'ALL', AM: 'AMD', AO: 'AOA', AR: 'ARS', AS: 'USD',
  AT: 'EUR', AU: 'AUD', AW: 'AWG', AX: 'EUR', AZ: 'AZN', BA: 'BAM', BB: 'BBD', BD: 'BDT', BE: 'EUR', BF: 'XOF',
  BG: 'BGN', BH: 'BHD', BI: 'BIF', BJ: 'XOF', BL: 'EUR', BM: 'BMD', BN: 'BND', BO: 'BOB', BQ: 'USD', BR: 'BRL',
  BS: 'BSD', BT: 'BTN', BW: 'BWP', BY: 'BYN', BZ: 'BZD', CA: 'CAD', CC: 'AUD', CD: 'CDF', CF: 'XAF', CG: 'XAF',
  CH: 'CHF', CI: 'XOF', CK: 'NZD', CL: 'CLP', CM: 'XAF', CN: 'CNY', CO: 'COP', CR: 'CRC', CU: 'CUP', CV: 'CVE',
  CW: 'ANG', CX: 'AUD', CY: 'EUR', CZ: 'CZK', DE: 'EUR', DJ: 'DJF', DK: 'DKK', DM: 'XCD', DO: 'DOP', DZ: 'DZD',
  EC: 'USD', EE: 'EUR', EG: 'EGP', ER: 'ERN', ES: 'EUR', ET: 'ETB', FI: 'EUR', FJ: 'FJD', FK: 'FKP', FM: 'USD',
  FO: 'DKK', FR: 'EUR', GA: 'XAF', GB: 'GBP', GD: 'XCD', GE: 'GEL', GF: 'EUR', GG: 'GBP', GH: 'GHS', GI: 'GIP',
  GL: 'DKK', GM: 'GMD', GN: 'GNF', GP: 'EUR', GQ: 'XAF', GR: 'EUR', GT: 'GTQ', GU: 'USD', GW: 'XOF', GY: 'GYD',
  HK: 'HKD', HN: 'HNL', HR: 'EUR', HT: 'HTG', HU: 'HUF', ID: 'IDR', IE: 'EUR', IL: 'ILS', IM: 'GBP', IN: 'INR',
  IQ: 'IQD', IR: 'IRR', IS: 'ISK', IT: 'EUR', JE: 'GBP', JM: 'JMD', JO: 'JOD', JP: 'JPY', KE: 'KES', KG: 'KGS',
  KH: 'KHR', KI: 'AUD', KM: 'KMF', KN: 'XCD', KP: 'KPW', KR: 'KRW', KW: 'KWD', KY: 'KYD', KZ: 'KZT', LA: 'LAK',
  LB: 'LBP', LC: 'XCD', LI: 'CHF', LK: 'LKR', LR: 'LRD', LS: 'LSL', LT: 'EUR', LU: 'EUR', LV: 'EUR', LY: 'LYD',
  MA: 'MAD', MC: 'EUR', MD: 'MDL', ME: 'EUR', MF: 'EUR', MG: 'MGA', MH: 'USD', MK: 'MKD', ML: 'XOF', MM: 'MMK',
  MN: 'MNT', MO: 'MOP', MP: 'USD', MQ: 'EUR', MR: 'MRU', MS: 'XCD', MT: 'EUR', MU: 'MUR', MV: 'MVR', MW: 'MWK',
  MX: 'MXN', MY: 'MYR', MZ: 'MZN', NA: 'NAD', NC: 'XPF', NE: 'XOF', NF: 'AUD', NG: 'NGN', NI: 'NIO', NL: 'EUR',
  NO: 'NOK', NP: 'NPR', NR: 'AUD', NU: 'NZD', NZ: 'NZD', OM: 'OMR', PA: 'PAB', PE: 'PEN', PF: 'XPF', PG: 'PGK',
  PH: 'PHP', PK: 'PKR', PL: 'PLN', PM: 'EUR', PN: 'NZD', PR: 'USD', PS: 'ILS', PT: 'EUR', PW: 'USD', PY: 'PYG',
  QA: 'QAR', RE: 'EUR', RO: 'RON', RS: 'RSD', RU: 'RUB', RW: 'RWF', SA: 'SAR', SB: 'SBD', SC: 'SCR', SD: 'SDG',
  SE: 'SEK', SG: 'SGD', SH: 'SHP', SI: 'EUR', SK: 'EUR', SL: 'SLE', SM: 'EUR', SN: 'XOF', SO: 'SOS', SR: 'SRD',
  SS: 'SSP', ST: 'STN', SV: 'USD', SX: 'ANG', SY: 'SYP', SZ: 'SZL', TC: 'USD', TD: 'XAF', TG: 'XOF', TH: 'THB',
  TJ: 'TJS', TK: 'NZD', TL: 'USD', TM: 'TMT', TN: 'TND', TO: 'TOP', TR: 'TRY', TT: 'TTD', TV: 'AUD', TW: 'TWD',
  TZ: 'TZS', UA: 'UAH', UG: 'UGX', US: 'USD', UY: 'UYU', UZ: 'UZS', VA: 'EUR', VC: 'XCD', VE: 'VES', VG: 'USD',
  VI: 'USD', VN: 'VND', VU: 'VUV', WF: 'XPF', WS: 'WST', XK: 'EUR', YE: 'YER', YT: 'EUR', ZA: 'ZAR', ZM: 'ZMW',
  ZW: 'ZWG',
};

export interface CurrencyOption {
  region: string; // ISO country code, e.g. PK
  country: string; // Pakistan
  code: string; // PKR
  name: string; // Pakistani rupee
  symbol: string; // Rs
  flag: string; // 🇵🇰
}

const flagOf = (region: string) => String.fromCodePoint(...[...region].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

/** The short symbol shown before amounts: Rs, $, €, ₹… or the code where there's no symbol (AED). */
export function symbolFor(code: string): string {
  try {
    const part = new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' })
      .formatToParts(0)
      .find((p) => p.type === 'currency');
    return part?.value || code;
  } catch {
    return code;
  }
}

let cache: CurrencyOption[] | null = null;
/** All countries with their currency, sorted by country name. */
export function currencyOptions(): CurrencyOption[] {
  if (cache) return cache;
  let regions: Intl.DisplayNames | null = null;
  let currencies: Intl.DisplayNames | null = null;
  try {
    regions = new Intl.DisplayNames(['en'], { type: 'region' });
    currencies = new Intl.DisplayNames(['en'], { type: 'currency' });
  } catch {
    /* very old webviews: fall back to codes */
  }
  cache = Object.entries(REGION_CURRENCY)
    .map(([region, code]) => {
      const name = currencies?.of(code) ?? code;
      return {
        region,
        country: regions?.of(region) ?? region,
        code,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        symbol: symbolFor(code),
        flag: flagOf(region),
      };
    })
    .sort((a, b) => a.country.localeCompare(b.country));
  return cache;
}

export const optionFor = (region?: string) => (region ? currencyOptions().find((o) => o.region === region) : undefined);

/** The device's country, used to pick a starting currency. */
export function deviceRegion(): string {
  try {
    const r = (new Intl.Locale(navigator.language).maximize().region ?? '').toUpperCase();
    if (REGION_CURRENCY[r]) return r;
  } catch {
    /* ignore */
  }
  return 'US';
}

/** Best guess at the country behind a currency saved before countries were chosen. */
export function regionForSymbol(symbol: string): string | undefined {
  const known: Record<string, string> = { Rs: 'PK', $: 'US', '€': 'DE', '£': 'GB', AED: 'AE', SAR: 'SA', '₹': 'IN' };
  return known[symbol];
}

/** Rough units per US dollar, only to make the sample data look natural in each currency. */
const PER_USD: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, CHF: 0.88, CAD: 1.37, AUD: 1.52, NZD: 1.66, SGD: 1.34, HKD: 7.8, JPY: 150, CNY: 7.2,
  KRW: 1350, INR: 83, PKR: 280, BDT: 117, LKR: 300, NPR: 133, AED: 3.67, SAR: 3.75, QAR: 3.64, KWD: 0.31, BHD: 0.38,
  OMR: 0.38, JOD: 0.71, EGP: 48, TRY: 34, ZAR: 18, NGN: 1500, KES: 129, GHS: 15, MAD: 10, IDR: 15800, MYR: 4.5,
  THB: 35, PHP: 57, VND: 25000, BRL: 5.5, MXN: 18, ARS: 900, CLP: 920, COP: 4000, PEN: 3.7, RUB: 90, UAH: 41,
  PLN: 4, CZK: 23, HUF: 360, SEK: 10.5, NOK: 10.7, DKK: 6.9, ILS: 3.7, TWD: 32,
};
/** Factor to turn the sample amounts (written in rupees) into this currency. */
export const sampleScale = (code: string) => (PER_USD[code] ?? 280) / 280;
