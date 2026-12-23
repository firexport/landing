import React from 'react';

import { DEFAULT_LOCALE, LOCALE_TAGS } from '@/lib/i18n/locale';
import { useLocale, useMessages } from '@/lib/i18n/react';

// Above a document that stays English on a page in another language — the changelog entries, the privacy
// policy, a guide. Says so in the page's language; nothing in English. The article itself carries lang="en".
export default function EnglishOnlyNotice({ kind }: { kind: 'changelog' | 'privacy' | 'guide' }) {
  const locale = useLocale();
  const m = useMessages();

  if (locale === DEFAULT_LOCALE) {
    return null;
  }

  return (
    <p
      role="note"
      lang={LOCALE_TAGS[locale]}
      className="not-prose my-6 rounded-md bg-gray-100 px-4 py-3 text-sm text-gray-700 dark:bg-gray-800/60 dark:text-gray-300"
    >
      {m.englishOnly[kind]}
    </p>
  );
}
