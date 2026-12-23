// Remote Config's prices from 2026-09-01 (https://firebase.google.com/docs/remote-config/pricing, checked
// 2026-11-06), and the cost of a day's fetches under them. The calculator and the example tables use this.

import { LOCALE_TAGS, type Locale } from '@/lib/i18n/locale';

/** Fetches a day that cost nothing, per project, on Spark and on Blaze. */
export const FREE_FETCHES = 100_000;

/** Where the second price starts. */
const TIER_TOP = 10_000_000;

/** Dollars per fetch: $0.06 per 10,000 up to 10 million a day, $0.01 per 10,000 above. */
const PRICE = 0.06 / 10_000;
const PRICE_ABOVE = 0.01 / 10_000;

/** What a day with this many fetches costs on Blaze, in dollars. Each day stands alone: unused free fetches
 *  don't carry over. */
export function dailyCost(fetches: number): number {
  const priced = Math.max(0, Math.min(fetches, TIER_TOP) - FREE_FETCHES);
  const above = Math.max(0, fetches - TIER_TOP);

  return priced * PRICE + above * PRICE_ABOVE;
}

/** Daily active users × fetches per user per day, for each language's table of what apps pay. */
export const EXAMPLES: ReadonlyArray<readonly [users: number, perUser: number]> = [
  [10_000, 2],
  [100_000, 2],
  [100_000, 10],
  [1_000_000, 2],
  [1_000_000, 10],
  [1_000_000, 30],
];

/** Fetches per user per day, for each language's table of where the free tier ends. */
export const FREE_UP_TO = [1, 2, 5, 20];

export type NumberFormats = {
  count: Intl.NumberFormat;
  dollars: Intl.NumberFormat;
  percent: Intl.NumberFormat;
};

/** Counts, US dollars and percentages the way the language writes them (1.000.000 in German, US$ in Korean). */
export function numberFormats(locale: Locale): NumberFormats {
  const tag = LOCALE_TAGS[locale];

  return {
    count: new Intl.NumberFormat(tag),
    dollars: new Intl.NumberFormat(tag, { style: 'currency', currency: 'USD' }),
    percent: new Intl.NumberFormat(tag, { style: 'percent', maximumFractionDigits: 0 }),
  };
}
