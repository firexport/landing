import React from 'react';

import { siteConfig } from '@/data/config/site';
import { LOCALE_TAGS } from '@/lib/i18n/locale';
import { useLocale, useLocalizePath } from '@/lib/i18n/react';
import { postscript, written } from './letter';

// What every language's letter shares: links and the dates. Plain anchors, not `Link`, whose nav classes
// would override the prose link color.

/** The changelog in the page's language (its entries are English everywhere). */
export function ChangelogLink({ children }: { children: React.ReactNode }) {
  const localize = useLocalizePath();

  return <a href={localize(siteConfig.changelogPath)}>{children}</a>;
}

/** The home page in the page's language (the postscript's "the home page has a fresh look"). */
export function HomeLink({ children }: { children: React.ReactNode }) {
  const localize = useLocalizePath();

  return <a href={localize('/')}>{children}</a>;
}

export function SupportEmail() {
  return <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>;
}

/** A YYYY-MM month in the page's language, "October 2026" in English. */
function Month({ value }: { value: string }) {
  const locale = useLocale();
  const month = new Date(`${value}-01T00:00:00Z`).toLocaleDateString(LOCALE_TAGS[locale], {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });

  return <time dateTime={value}>{month}</time>;
}

/** The month under the signature. */
export function WrittenOn() {
  return <Month value={written} />;
}

/** The month the postscript was added. */
export function PostscriptOn() {
  return <Month value={postscript} />;
}
