import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import LocaleAlternates from "@/components/shared/LocaleAlternates";
import { siteConfig } from "@/data/config/site";
import { localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";
import { updated } from "./letter";

// The letter is translated in full, so each locale's copy is canonical for itself and lists the others as
// alternates, like the home page.
export default function Head() {
  const locale = useLocale();
  const url = siteUrl(localizePath(siteConfig.roadmapPath, locale));

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href={url} />
      <LocaleAlternates path={siteConfig.roadmapPath} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={url} />
      <meta property="article:modified_time" content={updated} />
      <GoogleAnalytics />
    </>
  );
}
