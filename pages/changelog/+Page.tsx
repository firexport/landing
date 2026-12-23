import "@/pages/index/index.css";

import React from 'react';

import EnglishOnlyNotice from '@/components/shared/EnglishOnlyNotice';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { siteConfig } from '@/data/config/site';
import { useLocalizePath } from '@/lib/i18n/react';
import { formatDate } from '@/lib/utils';
import { changelog, entryAnchor } from './entries';

// The same prose column as the guides. Each release is a section with its own anchor, so a release can be
// linked on its own (/changelog/#v1-4-9) without a page per entry.
//
// The entries are English on every locale's page (/ko/changelog/ has a Korean header and footer, a note
// saying so, and the same English text): a release would otherwise need eight translations before it can
// ship. The English URL is the canonical one (+Head.tsx).
export default function Page() {
  const localize = useLocalizePath();

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <article lang="en" className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-h2:mt-2 prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-code:before:content-none prose-code:after:content-none">
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>Changelog</span>
          </p>

          <h1>Changelog</h1>

          <EnglishOnlyNotice kind="changelog" />

          <p className="lead">New features and fixes in each release of the Firexport Chrome extension.</p>

          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            Found a bug or missing something? Email{' '}
            <a href={`mailto:${siteConfig.supportEmail}`} className="underline underline-offset-2">{siteConfig.supportEmail}</a>.
          </p>

          {changelog.map(({ version, date, title, body }) => {
            const anchor = entryAnchor(version);

            return (
              <section key={version} id={anchor} className="scroll-mt-8 mt-12 pt-10 border-t border-gray-200 dark:border-gray-800">
                <p className="not-prose flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  {/* A plain anchor: Link sends '#…' hrefs back to the home page. */}
                  <a
                    href={`#${anchor}`}
                    className="rounded-full px-2.5 py-0.5 font-medium text-primary-700 dark:text-primary-300 bg-primary-100/60 dark:bg-primary-900/40 hover:underline"
                  >
                    {`v${version}`}
                  </a>
                  <time dateTime={date}>{formatDate(date)}</time>
                </p>

                <h2>{title}</h2>

                {body}
              </section>
            );
          })}
        </article>
      </main>

      <Footer />
    </>
  );
}
