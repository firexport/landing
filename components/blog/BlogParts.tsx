import React from 'react';
import { useData } from 'vike-react/useData';

import Link from '@/components/shared/Link';
import { BLOG_PATH, blogPostPath } from '@/data/config/blog';
import { LOCALE_TAGS } from '@/lib/i18n/locale';
import { fill, useLocale, useLocalizePath, useMessages } from '@/lib/i18n/react';
import { formatDate } from '@/lib/utils';
import type { BlogPostData } from './post';

// The pieces of a post's page. BlogLayout puts them around the body in the default layout. A post with
// `layout: 'free'` can use them in its own body wherever it wants. Their words are in the page's language
// (`blogPage` in the message tables), and what they show comes from the page's +data.

/** "Firexport / Blog", in the page's language. */
export function Breadcrumb() {
  const m = useMessages();
  const locale = useLocale();
  const localize = useLocalizePath();

  return (
    <p className="not-prose text-sm text-gray-500 dark:text-gray-400" lang={LOCALE_TAGS[locale]}>
      <a href={localize('/')} className="hover:underline">Firexport</a>
      <span aria-hidden="true"> / </span>
      <a href={localize(BLOG_PATH)} className="hover:underline">{m.blogPage.title}</a>
    </p>
  );
}

/** Above a post shown in another language than the page's: says so in the page's language. */
export function LanguageNotice() {
  const m = useMessages();
  const locale = useLocale();
  const { shown, shownName } = useData<BlogPostData>();

  if (shown === locale) {
    return null;
  }

  return (
    <p
      role="note"
      lang={LOCALE_TAGS[locale]}
      className="not-prose my-6 rounded-md bg-gray-100 px-4 py-3 text-sm text-gray-700 dark:bg-gray-800/60 dark:text-gray-300"
    >
      {fill(m.blogPage.onlyIn, { language: shownName })}
    </p>
  );
}

/** The post's title as its <h1>, then the day it was published, and the day it was updated if that is later. */
export function PostHeader({ className }: { className?: string }) {
  const m = useMessages();
  const locale = useLocale();
  const { title, published, updated } = useData<BlogPostData>();
  const tag = LOCALE_TAGS[locale];

  return (
    <header className={className}>
      <h1>{title}</h1>
      <p className="not-prose -mt-4 mb-10 text-sm text-gray-500 dark:text-gray-400" lang={tag}>
        <time dateTime={published}>{formatDate(published, tag)}</time>
        {updated !== published ? (
          <>
            <span aria-hidden="true"> · </span>
            {fill(m.blogPage.updated, { date: <time dateTime={updated}>{formatDate(updated, tag)}</time> })}
          </>
        ) : null}
      </p>
    </header>
  );
}

/** The newest other posts, then a link to all of them. */
export function MorePosts() {
  const m = useMessages();
  const locale = useLocale();
  const { more } = useData<BlogPostData>();

  return (
    <section lang={LOCALE_TAGS[locale]} className="mt-16 border-t border-gray-200 pt-2 dark:border-gray-800">
      {more.length > 0 ? (
        <>
          <h2 id="more-posts">{m.blogPage.more}</h2>
          <ul>
            {more.map(({ slug, title, shown }) => (
              <li key={slug} lang={shown === locale ? undefined : LOCALE_TAGS[shown]}>
                <Link href={blogPostPath(slug)}>{title}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p>
        <Link href={BLOG_PATH}>{m.blogPage.all} →</Link>
      </p>
    </section>
  );
}

/** A link inside a post: site paths stay in the page's language. */
export { Link as BlogLink };
