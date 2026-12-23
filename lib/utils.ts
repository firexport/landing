import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** A YYYY-MM-DD date as "September 26, 2026" (or the language's own form, given its Intl tag — lib/i18n/locale.ts
 *  LOCALE_TAGS). Read as UTC, so the day never shifts with the reader's time zone. */
export function formatDate(isoDate: string, intl = 'en-US'): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(intl, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
