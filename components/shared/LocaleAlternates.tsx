import React from 'react';

import { DEFAULT_LOCALE, LOCALE_TAGS, LOCALES, localizePath, siteUrl } from '@/lib/i18n/locale';

// `hreflang` links for a page that exists in every locale: one per locale, and `x-default` for English,
// which is what the URL without a prefix serves.
export default function LocaleAlternates({ path }: { path: string }) {
  return (
    <>
      {LOCALES.map((locale) => (
        <link key={locale} rel="alternate" hrefLang={LOCALE_TAGS[locale]} href={siteUrl(localizePath(path, locale))} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={siteUrl(localizePath(path, DEFAULT_LOCALE))} />
    </>
  );
}
