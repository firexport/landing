import "@/pages/index/index.css";

import React from 'react';

import EnglishOnlyNotice from '@/components/shared/EnglishOnlyNotice';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import Link from '@/components/shared/Link';
import { guidePath, GUIDES_PATH, moreGuides } from '@/data/config/guides';
import { LOCALE_TAGS, type Locale } from '@/lib/i18n/locale';
import { useLocale, useLocalizePath, useMessages } from '@/lib/i18n/react';
import type { GuideMeta } from './guide';

// The frame of a guide page: header, a prose column with the breadcrumb on top and links to a few other
// guides (`moreGuides`) and to /guides/ at the bottom, footer. The article (h1, lead, the "updated" line,
// sections, FAQ) is the children, in the language `shown` — the page's own, or English when the guide is not translated in it, behind a
// note in the page's language.
export default function GuideLayout({
  guide,
  shown,
  children,
}: {
  guide: GuideMeta;
  /** The language of the article. */
  shown: Locale;
  children: React.ReactNode;
}) {
  const locale = useLocale();
  const m = useMessages();
  const localize = useLocalizePath();
  const otherGuides = moreGuides(guide.slug);

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        {/* break-words: flags such as --destination_format=NEWLINE_DELIMITED_JSON in running text are wider
            than a phone screen. Code blocks keep their own horizontal scroll. */}
        <article
          lang={shown === locale ? undefined : LOCALE_TAGS[shown]}
          className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-headings:scroll-mt-8 prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-pre:text-sm prose-code:before:content-none prose-code:after:content-none"
        >
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400" lang={LOCALE_TAGS[locale]}>
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <a href={localize(GUIDES_PATH)} className="hover:underline">{m.guidePage.breadcrumb}</a>
          </p>

          {shown === locale ? null : <EnglishOnlyNotice kind="guide" />}

          {children}

          {otherGuides.length > 0 ? (
            <section lang={LOCALE_TAGS[locale]}>
              <h2 id="more-guides">{m.guidePage.more}</h2>
              <ul>
                {otherGuides.map(({ slug, key }) => (
                  <li key={slug}>
                    <Link href={guidePath(slug)}>{m.guides[key]}</Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link href={GUIDES_PATH}>{m.guidePage.all} →</Link>
              </p>
            </section>
          ) : null}
        </article>
      </main>

      <Footer />
    </>
  );
}
