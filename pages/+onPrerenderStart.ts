import type { OnPrerenderStartSync } from 'vike/types';

import { DEFAULT_LOCALE, LOCALES, localizePath } from '@/lib/i18n/locale';

// Pre-renders every page once per locale: `/changelog/` becomes `/changelog/`, `/es/changelog/`,
// `/pt/changelog/`, … (dist/client/es/changelog/index.html and so on).
//
// Left out: the 404 page, which Firebase Hosting serves as the one dist/client/404.html, and the pages the
// extension opens, which have one URL each and pick their language from the `lang` query parameter
// (lib/i18n/locale.ts).
const ONE_URL = ['/welcome', '/uninstalled'];

export const onPrerenderStart: OnPrerenderStartSync = (prerenderContext) => {
  const pageContexts: typeof prerenderContext.pageContexts = [];

  for (const pageContext of prerenderContext.pageContexts) {
    const { urlOriginal } = pageContext;
    const oneUrl = pageContext.is404 || ONE_URL.some((path) => urlOriginal.startsWith(path));

    for (const locale of LOCALES) {
      if (oneUrl && locale !== DEFAULT_LOCALE) {
        continue;
      }

      pageContexts.push({ ...pageContext, urlOriginal: localizePath(urlOriginal, locale), locale });
    }
  }

  return { prerenderContext: { pageContexts } };
};
