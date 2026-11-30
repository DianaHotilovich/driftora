import { Rates } from '../types';

/**
 * Offline snapshot of ECB euro reference rates (1 EUR = x).
 * The app refreshes rates online; this snapshot is used when there is no internet.
 */
export const RATES_SNAPSHOT: Rates = {
  base: 'EUR',
  date: '2026-11-30',
  source: 'ECB euro reference rates, 30.11.2026',
  rates: {
    EUR: 1,
    PLN: 4.474,
    USD: 1.0894,
    GBP: 0.8349,
    JPY: 173.91,
    HUF: 369.65,
    CHF: 0.9153,
    CAD: 1.5554,
    CZK: 24.409,
    AUD: 1.6479,
    BRL: 6.0563,
    MXN: 21.4597,
    SGD: 1.4071,
    TRY: 55.3554,
    CNY: 7.2472,
  },
};

/** Currency used in each country on the calendar. */
export const COUNTRY_CURRENCY: Record<string, string> = {
  BH: 'BHD', SA: 'SAR', AU: 'AUD', JP: 'JPY', CN: 'CNY', US: 'USD', CA: 'CAD', MC: 'EUR', PT: 'EUR', GB: 'GBP',
  AT: 'EUR', BE: 'EUR', HU: 'HUF', IT: 'EUR', ES: 'EUR', AZ: 'AZN', TR: 'TRY', SG: 'SGD', MX: 'MXN', BR: 'BRL',
  QA: 'QAR', AE: 'AED',
};

export const USER_CURRENCIES = ['PLN', 'EUR', 'USD', 'GBP', 'CHF', 'CZK', 'HUF', 'JPY', 'CAD'];
