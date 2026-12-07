import { Rates } from '../types';

/**
 * Offline snapshot of ECB euro reference rates (1 EUR = x).
 * The app refreshes rates online; this snapshot is used when there is no internet.
 */
export const RATES_SNAPSHOT: Rates = {
  base: 'EUR',
  date: '2026-12-07',
  source: 'ECB euro reference rates, 07.12.2026',
  rates: {
    EUR: 1,
    PLN: 4.43,
    USD: 1.0865,
    GBP: 0.8367,
    JPY: 174.31,
    HUF: 369.35,
    CHF: 0.9259,
    CAD: 1.5447,
    CZK: 24.387,
    AUD: 1.6482,
    BRL: 6.1798,
    MXN: 21.5174,
    SGD: 1.4051,
    TRY: 55.4345,
    CNY: 7.2423,
  },
};

/** Currency used in each country on the calendar. */
export const COUNTRY_CURRENCY: Record<string, string> = {
  BH: 'BHD', SA: 'SAR', AU: 'AUD', JP: 'JPY', CN: 'CNY', US: 'USD', CA: 'CAD', MC: 'EUR', PT: 'EUR', GB: 'GBP',
  AT: 'EUR', BE: 'EUR', HU: 'HUF', IT: 'EUR', ES: 'EUR', AZ: 'AZN', TR: 'TRY', SG: 'SGD', MX: 'MXN', BR: 'BRL',
  QA: 'QAR', AE: 'AED',
};

export const USER_CURRENCIES = ['PLN', 'EUR', 'USD', 'GBP', 'CHF', 'CZK', 'HUF', 'JPY', 'CAD'];
