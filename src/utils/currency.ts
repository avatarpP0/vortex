import { Currency, Language } from '../types';

export const CURRENCY_RATES: Record<Currency, number> = {
  USD: 1,
  EGP: 49,
  SAR: 3.75,
  EUR: 0.92,
};

export const CURRENCY_LABELS: Record<Currency, { en: string; ar: string }> = {
  USD: { en: 'USD ($)', ar: 'USD ($)' },
  EGP: { en: 'EGP (ج.م)', ar: 'EGP (ج.م)' },
  SAR: { en: 'SAR (ر.س)', ar: 'SAR (ر.س)' },
  EUR: { en: 'EUR (€)', ar: 'EUR (€)' },
};

export function formatPrice(
  amountUsd: number,
  currency: Currency,
  lang: Language,
  options?: { decimals?: boolean }
): string {
  const rate = CURRENCY_RATES[currency];
  const converted = amountUsd * rate;
  const showDecimals = options?.decimals && currency !== 'EGP';
  const rounded = showDecimals
    ? converted.toFixed(2)
    : Math.round(converted).toLocaleString('en-US');

  if (currency === 'USD') return `$${rounded}`;
  if (currency === 'EUR') return `€${rounded}`;
  if (currency === 'EGP') return lang === 'ar' ? `${rounded} ج.م` : `EGP ${rounded}`;
  return lang === 'ar' ? `${rounded} ر.س` : `SAR ${rounded}`;
}

export const PROMO_CODES: Record<string, number> = {
  VORTEX10: 10,
  FIRST15: 15,
};
