import React from "react";
import { useData } from "vike-react/useData";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import LocaleAlternates from "@/components/shared/LocaleAlternates";
import type { BlogIndexData } from "@/components/blog/post";
import { BLOG_PATH } from "@/data/config/blog";
import { localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";

// The list's frame is translated, so each locale's copy is canonical for itself, like the roadmap. While there are
// no posts the page says so and stays out of search (`noindex`), and nothing links to it (data/config/blog.ts).
export default function Head() {
  const locale = useLocale();
  const { posts } = useData<BlogIndexData>();
  const url = siteUrl(localizePath(BLOG_PATH, locale));

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      {posts.length === 0 ? <meta name="robots" content="noindex" /> : null}
      <link rel="canonical" href={url} />
      <LocaleAlternates path={BLOG_PATH} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <GoogleAnalytics />
    </>
  );
}
