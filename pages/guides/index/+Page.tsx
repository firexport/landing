import "@/pages/index/index.css";

import React from 'react';
import { useData } from 'vike-react/useData';

import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import type { GuidesIndexData } from '@/components/guides/guide';
import { guidePath } from '@/data/config/guides';
import { LOCALE_TAGS } from '@/lib/i18n/locale';
import { useLocale, useLocalizePath, useMessages } from '@/lib/i18n/react';

// /guides/: every guide, under what it helps with (`group` in data/config/guides.ts), in the same reading column as
// the guides and /blog/. The footer links a few guides and then this page.
export default function Page() {
  const m = useMessages();
  const locale = useLocale();
  const localize = useLocalizePath();
  const { groups } = useData<GuidesIndexData>();

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <article className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>{m.guidesPage.title}</span>
          </p>

          <h1>{m.guidesPage.title}</h1>

          <p className="lead">{m.guidesPage.description}</p>

          {groups.map(({ group, guides }) => (
            <section key={group}>
              <h2 id={group}>{m.guidesPage.groups[group]}</h2>
              <ul className="not-prose divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                {guides.map(({ slug, key, description, shown }) => (
                  <li key={slug} className="py-5">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      <a href={localize(guidePath(slug))} className="hover:underline underline-offset-4">{m.guides[key]}</a>
                    </h3>
                    <p
                      lang={shown === locale ? undefined : LOCALE_TAGS[shown]}
                      className="mt-1 text-gray-600 dark:text-gray-400"
                    >
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </main>

      <Footer />
    </>
  );
}
