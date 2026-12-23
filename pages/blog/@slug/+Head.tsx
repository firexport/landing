import React from "react";
import { useData } from "vike-react/useData";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import type { BlogPostData } from "@/components/blog/post";
import { blogPostPath } from "@/data/config/blog";
import { DEFAULT_LOCALE, LOCALE_TAGS, localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";

// The <head> of a post, like a guide's (components/guides/GuideHead.tsx): canonical URL, the other languages as
// alternates, article Open Graph tags, BlogPosting structured data, and the landing's GA4 property. <title>,
// description and og:image come from +title.ts, +description.ts and +image.ts.
//
// A page in a language the post isn't translated into shows the original, so its canonical URL is the original's
// page and it lists no alternates. x-default is the English page when there is one, else the original's.
export default function Head() {
  const locale = useLocale();
  const data = useData<BlogPostData>();
  const path = blogPostPath(data.slug);
  const url = siteUrl(localizePath(path, data.shown));
  const fallback = data.translated.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : data.lang;
  const organization = { '@type': 'Organization', name: 'Firexport', url: 'https://firexport.dev/' };
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.description,
    inLanguage: LOCALE_TAGS[data.shown],
    datePublished: data.published,
    dateModified: data.updated,
    mainEntityOfPage: url,
    author: organization,
    publisher: organization,
  };

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href={url} />
      {data.shown === locale
        ? data.translated.map((other) => (
            <link key={other} rel="alternate" hrefLang={LOCALE_TAGS[other]} href={siteUrl(localizePath(path, other))} />
          ))
        : null}
      {data.shown === locale ? (
        <link rel="alternate" hrefLang="x-default" href={siteUrl(localizePath(path, fallback))} />
      ) : null}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={url} />
      <meta property="article:published_time" content={data.published} />
      <meta property="article:modified_time" content={data.updated} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <GoogleAnalytics />
    </>
  );
}
