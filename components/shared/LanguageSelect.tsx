import React from 'react';
import { LanguagesIcon } from 'lucide-react';
import { usePageContext } from 'vike-react/usePageContext';

import { extractLocale, isLocale, LOCALE_NAMES, LOCALE_TAGS, LOCALES, localizePath } from '@/lib/i18n/locale';
import { useLocale, useMessages } from '@/lib/i18n/react';
import { cn } from '@/lib/utils';

// The language switcher in the header: the same page in another locale. A full navigation, not a
// client-side one — every locale's page is its own pre-rendered file. The footer lists the same choices as
// plain links, which is what crawlers follow.
export default function LanguageSelect({ className }: { className?: string }) {
  const locale = useLocale();
  const m = useMessages();
  const { urlPathname } = usePageContext();
  const { urlWithoutLocale } = extractLocale(urlPathname);

  return (
    <label className={cn('inline-flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300', className)}>
      <LanguagesIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">{m.nav.language}</span>
      <select
        value={locale}
        onChange={(event) => {
          const next = event.target.value;

          if (isLocale(next)) {
            window.location.assign(localizePath(urlWithoutLocale, next));
          }
        }}
        // As wide as the chosen language, not the longest one, so that the header stays one line.
        className="max-w-[10rem] [field-sizing:content] cursor-pointer rounded-md border-0 bg-transparent py-1 pl-1 pr-8 text-sm focus:ring-primary-500"
      >
        {LOCALES.map((option) => (
          <option key={option} value={option} lang={LOCALE_TAGS[option]}>
            {LOCALE_NAMES[option]}
          </option>
        ))}
      </select>
    </label>
  );
}
