import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import LocaleAlternates from "@/components/shared/LocaleAlternates";
import { GUIDES_PATH } from "@/data/config/guides";
import { localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";

// The list's frame is translated, so each locale's copy is canonical for itself, like /blog/.
export default function Head() {
  const locale = useLocale();
  const url = siteUrl(localizePath(GUIDES_PATH, locale));

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href={url} />
      <LocaleAlternates path={GUIDES_PATH} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <GoogleAnalytics />
    </>
  );
}
