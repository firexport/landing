import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import LocaleAlternates from "@/components/shared/LocaleAlternates";
import { localizePath, siteUrl } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";

// The home page is the one page translated in full, so each locale's copy is canonical for itself and
// lists the others as alternates.
export default function HeadDefault() {
  const locale = useLocale();

  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href={siteUrl(localizePath('/', locale))} />
      <LocaleAlternates path="/" />
      <meta name="keyword" content="firestore export, firestore csv export, firestore json export, firestore, firebase, chrome extension"></meta>
      <GoogleAnalytics />
    </>
  );
}
