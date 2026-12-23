import type React from 'react';

import type { GuideGroup } from '@/data/config/guides';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/locale';
import type { Messages } from '@/lib/i18n/messages';

// What a guide page is made of.
//
// A guide is one folder under pages/guides/: `guide.ts` holds what is the same in every language (the slug,
// the dates) and the per-language pieces — `texts`, the <title> and description of each language, small
// and loaded with the page; `bodies`, one module per language with the whole article (h1, lead, sections,
// FAQ), loaded lazily so a reader downloads their language and none of the others (GuidePage). A language
// is translated when it has both; a page in a language without them shows the English article with a note
// (EnglishOnlyNotice) and points its canonical URL at the English page (GuideHead).

export type GuideMeta = {
  slug: string;
  /** YYYY-MM-DD. Bump `updated` whenever the steps change: the page shows it and search engines read it. */
  published: string;
  updated: string;
};

/** The <title> (without the " | Firexport" suffix; also the structured data's headline) and description. */
export type GuideText = {
  title: string;
  description: string;
};

/** English is required; the others are there when translated. */
export type GuideTexts = { en: GuideText } & Partial<Record<Locale, GuideText>>;

/** The article of one language, as a component: `() => import('./body/ko')`. */
export type GuideBodyLoader = () => Promise<{ default: React.ComponentType }>;

export type GuideBodyLoaders = { en: GuideBodyLoader } & Partial<Record<Locale, GuideBodyLoader>>;

/** The locale a page in `locale` shows its article in: the locale itself when translated, else English. */
export function shownLocale(texts: GuideTexts, locale: Locale): Locale {
  return texts[locale] ? locale : DEFAULT_LOCALE;
}

export function guideText(texts: GuideTexts, locale: Locale): GuideText {
  return texts[locale] ?? texts.en;
}

/** The locales a guide is translated in, English first. */
export function translatedLocales(texts: GuideTexts): Locale[] {
  return Object.keys(texts) as Locale[];
}

/** What /guides/ (pages/guides/index/) gets from its +data: the groups in order, each guide with its description in
 *  the page's language (`shown`: English when the guide isn't translated in it). */
export type GuidesIndexData = {
  groups: Array<{
    group: GuideGroup;
    guides: Array<{ slug: string; key: keyof Messages['guides']; description: string; shown: Locale }>;
  }>;
};
