import type { PageContext } from 'vike/types';

import { extractLocale } from '@/lib/i18n/locale';

// Takes the locale out of the URL before routing: `/ko/changelog/` is the changelog page (`/changelog/`) in
// Korean, `/` and `/changelog/` are English. Runs on the server (and while pre-rendering) and in the browser.
//
// The pages the extension opens (/welcome/, /uninstalled/) have no prefix — they read `lang` from their query
// string — but a prefixed URL to them still routes; it is just never linked or pre-rendered
// (pages/+onPrerenderStart.ts).
export function onBeforeRoute(pageContext: PageContext) {
  const { locale, urlWithoutLocale } = extractLocale(pageContext.urlPathname);

  return { pageContext: { locale, urlLogical: urlWithoutLocale } };
}
