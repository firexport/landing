import "@/pages/index/index.css";

import React from 'react';
import { useData } from 'vike-react/useData';

import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { LOCALE_TAGS } from '@/lib/i18n/locale';
import { useLocale } from '@/lib/i18n/react';
import { Breadcrumb, LanguageNotice, MorePosts, PostHeader } from './BlogParts';
import type { BlogPostData } from './post';

// The frame of a post, around its body (the children), in the language `shown`: the page's own, or the post's
// original behind a note in the page's language.
//
// `prose`: the same reading column as the guides, with breadcrumb, title and date above the body and other posts
// below it. `free`: header, the body at full width, footer. The body draws the rest, if anything (BlogParts).
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const { layout, shown } = useData<BlogPostData>();
  const lang = shown === locale ? undefined : LOCALE_TAGS[shown];

  if (layout === 'free') {
    return (
      <>
        <Header />

        <main className="w-full" lang={lang}>
          <div className="mx-auto max-w-3xl px-6">
            <LanguageNotice />
          </div>

          {children}
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        {/* break-words: long identifiers in running text are wider than a phone screen. Code blocks keep their own
            horizontal scroll. */}
        <article
          lang={lang}
          className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-headings:scroll-mt-8 prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-pre:text-sm prose-code:before:content-none prose-code:after:content-none"
        >
          <Breadcrumb />

          <LanguageNotice />

          <PostHeader className="mt-8" />

          {children}

          <MorePosts />
        </article>
      </main>

      <Footer />
    </>
  );
}
