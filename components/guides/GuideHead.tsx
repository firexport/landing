import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import { guidePath } from "@/data/config/guides";
import { DEFAULT_LOCALE, LOCALE_TAGS, localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";
import { guideText, shownLocale, translatedLocales, type GuideMeta, type GuideTexts } from "./guide";

// The <head> every guide shares: canonical URL, the other languages as alternates, article Open Graph
// tags, TechArticle structured data, and Google Analytics. <title> and <meta name="description">
// come from each page's +title.ts and +description.ts, which vike-react renders. The FAQPage structured
// data is in the article itself (GuideParts' Faq), next to the questions it describes.
//
// A page in a language the guide is not translated in shows the English article, so its canonical URL is
// the English page and it lists no alternates: search engines index the English page for it.
export default function GuideHead({ guide, texts }: { guide: GuideMeta; texts: GuideTexts }) {
  const locale = useLocale();
  const shown = shownLocale(texts, locale);
  const text = guideText(texts, locale);
  const translated = translatedLocales(texts);
  const path = guidePath(guide.slug);
  const url = siteUrl(localizePath(path, shown));
  const organization = { '@type': 'Organization', name: 'Firexport', url: 'https://firexport.dev/' };
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: text.title,
    description: text.description,
    inLanguage: LOCALE_TAGS[shown],
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    author: organization,
    publisher: organization,
  };

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href={url} />
      {shown === locale
        ? translated.map((other) => (
            <link key={other} rel="alternate" hrefLang={LOCALE_TAGS[other]} href={siteUrl(localizePath(path, other))} />
          ))
        : null}
      {shown === locale ? (
        <link rel="alternate" hrefLang="x-default" href={siteUrl(localizePath(path, DEFAULT_LOCALE))} />
      ) : null}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={url} />
      <meta property="article:published_time" content={guide.published} />
      <meta property="article:modified_time" content={guide.updated} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <GoogleAnalytics />
    </>
  );
}
