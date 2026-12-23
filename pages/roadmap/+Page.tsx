import "@/pages/index/index.css";

import React, { Suspense } from 'react';

import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { LOCALES, type Locale } from '@/lib/i18n/locale';
import { useLocale, useLocalizePath, useMessages } from '@/lib/i18n/react';
import { bodies, texts } from './letter';

// Once, at module level: React.lazy keeps the loaded letter on the component, so a new one per render would
// reload it (the same as the guides, components/guides/GuidePage.tsx).
const BODIES = {} as Record<Locale, React.ComponentType>;

for (const locale of LOCALES) {
  BODIES[locale] = React.lazy(bodies[locale]);
}

// The same prose column as the changelog and the privacy policy, with the letter of the page's language. The
// letter is a lazy chunk: pre-rendering waits for it (pages/+config.ts), so the HTML is complete.
export default function Page() {
  const locale = useLocale();
  const m = useMessages();
  const localize = useLocalizePath();
  const Body = BODIES[locale];

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <article className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>{m.nav.roadmap}</span>
          </p>

          <h1>{texts[locale].title}</h1>

          <Suspense fallback={null}>
            <Body />
          </Suspense>
        </article>
      </main>

      <Footer />
    </>
  );
}
