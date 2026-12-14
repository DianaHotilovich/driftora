import { Rates } from '../types';

/**
 * Offline snapshot of ECB euro reference rates (1 EUR = x).
 * The app refreshes rates online; this snapshot is used when there is no internet.
 */
export const RATES_SNAPSHOT: Rates = {
  base: 'EUR',
  date: '2026-12-14',
  source: 'ECB euro reference rates, 14.12.2026',
  rates: {
    EUR: 1,
    PLN: 4.4663,
    USD: 1.0754,
    GBP: 0.83538,
    JPY: 174.07,
    HUF: 368.15,
    CHF: 0.9306,
    CAD: 1.5507,
    CZK: 24.515,
    AUD: 1.6583,
    BRL: 6.2002,
    MXN: 21.4352,
    SGD: 1.3968,
    TRY: 55.0944,
    CNY: 7.1966,
  },
};

/** Currency used in each country on the calendar. */
export const COUNTRY_CURRENCY: Record<string, string> = {
  BH: 'BHD', SA: 'SAR', AU: 'AUD', JP: 'JPY', CN: 'CNY', US: 'USD', CA: 'CAD', MC: 'EUR', PT: 'EUR', GB: 'GBP',
  AT: 'EUR', BE: 'EUR', HU: 'HUF', IT: 'EUR', ES: 'EUR', AZ: 'AZN', TR: 'TRY', SG: 'SGD', MX: 'MXN', BR: 'BRL',
  QA: 'QAR', AE: 'AED',
};

export const USER_CURRENCIES = ['PLN', 'EUR', 'USD', 'GBP', 'CHF', 'CZK', 'HUF', 'JPY', 'CAD'];
