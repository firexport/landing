import "@/pages/index/index.css";

import React from 'react';
import { useData } from 'vike-react/useData';

import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import type { BlogIndexData } from '@/components/blog/post';
import { blogPostPath } from '@/data/config/blog';
import { LOCALE_NAMES, LOCALE_TAGS } from '@/lib/i18n/locale';
import { useLocale, useLocalizePath, useMessages } from '@/lib/i18n/react';
import { formatDate } from '@/lib/utils';

// /blog/: every post, newest first, in the same reading column as the guides and the changelog. A post the page's
// language has no translation of is listed in its own language, with that language named next to its date.
export default function Page() {
  const m = useMessages();
  const locale = useLocale();
  const localize = useLocalizePath();
  const { posts } = useData<BlogIndexData>();
  const tag = LOCALE_TAGS[locale];

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <article className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>{m.blogPage.title}</span>
          </p>

          <h1>{m.blogPage.title}</h1>

          <p className="lead">{m.blogPage.description}</p>

          {posts.length === 0 ? (
            <p className="not-prose mt-12 rounded-2xl px-6 py-10 text-center text-gray-500 ring-1 ring-gray-200 dark:text-gray-400 dark:ring-gray-800">
              {m.blogPage.empty}
            </p>
          ) : (
            <ol className="not-prose mt-10 divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {posts.map(({ slug, shown, published, title, description }) => {
                const lang = shown === locale ? undefined : LOCALE_TAGS[shown];

                return (
                  <li key={slug} className="py-8">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
                      <time dateTime={published}>{formatDate(published, tag)}</time>
                      {lang ? (
                        <span lang={lang} className="rounded-full px-2 py-0.5 text-xs ring-1 ring-gray-300 dark:ring-gray-700">
                          {LOCALE_NAMES[shown]}
                        </span>
                      ) : null}
                    </p>
                    <h2 lang={lang} className="mt-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
                      <a href={localize(blogPostPath(slug))} className="hover:underline underline-offset-4">{title}</a>
                    </h2>
                    {description ? (
                      <p lang={lang} className="mt-2 text-gray-600 dark:text-gray-400">{description}</p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          )}
        </article>
      </main>

      <Footer />
    </>
  );
}
