// The languages this site is drawn in, and how a URL or a language tag picks one of them.
//
// The nine locales are the extension's (firexport's utils/i18n/locale.ts): the languages the Firebase Console
// itself is drawn in, so a translation reaches someone who sees the console in it. The names are the same
// too, so a `lang` value the extension sends to /welcome/ and /uninstalled/ (its `browser.i18n.getUILanguage()`)
// resolves here exactly as it does there: full tag first (`pt-BR`), then its language part (`pt`), else
// English. The two differ only in how a page gets its language:
//
// - Pages people find on their own (the home page, the changelog, the privacy policy, the guides) carry the
//   locale in the URL: `/` is English and `/ko/`, `/zh-tw/`, … are the others (pages/+onBeforeRoute.ts strips
//   the prefix, pages/+onPrerenderStart.ts pre-renders every page once per locale). The URL segment is the
//   locale name in lower case.
// - The pages the extension opens (/welcome/, /uninstalled/) have one URL each and read the `lang` query
//   parameter the extension puts there, falling back to the browser's own language (lib/uninstalled.ts).

/** The translations that exist. Also the file names under lib/i18n/messages/. */
export const LOCALES = ['en', 'es', 'pt', 'ja', 'ko', 'fr', 'de', 'zh', 'zh-TW'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** The BCP 47 tag each locale is published under: `<html lang>`, `hreflang`, and `Intl`. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: 'en',
  es: 'es',
  pt: 'pt-BR',
  ja: 'ja',
  ko: 'ko',
  fr: 'fr',
  de: 'de',
  zh: 'zh-Hans',
  'zh-TW': 'zh-Hant',
};

/** Each language's name in that language, for the language switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português (Brasil)',
  ja: '日本語',
  ko: '한국어',
  fr: 'Français',
  de: 'Deutsch',
  zh: '简体中文',
  'zh-TW': '繁體中文',
};

/**
 * Full tags that go to a different translation than their language part would. Lower-case tag → locale.
 *
 * Chinese is two: simplified (`zh`) and traditional (`zh-TW`, which Taiwan, Hong Kong, Macao and the `Hant`
 * script tag all mean). Portuguese is one, Brazilian; `pt-PT` goes there too.
 */
const FULL_TAGS: { [tag: string]: Locale } = {
  'zh-tw': 'zh-TW',
  'zh-hk': 'zh-TW',
  'zh-mo': 'zh-TW',
  'zh-hant': 'zh-TW',
  'zh-hant-tw': 'zh-TW',
  'zh-hant-hk': 'zh-TW',
  'zh-cn': 'zh',
  'zh-sg': 'zh',
  'zh-hans': 'zh',
  'zh-hans-cn': 'zh',
};

/**
 * A language tag to the translation we have: `pt-BR`/`pt_BR` → `pt`, `zh-TW` → `zh-TW`, `ES-419` → `es`;
 * unknown or empty → English. Accepts `-` and `_` (Chrome's `_locales` use `_`, HTML's `lang` uses `-`).
 */
export function resolveLocale(tag: string | null | undefined): Locale {
  if (typeof tag !== 'string') {
    return DEFAULT_LOCALE;
  }

  const normalized = tag.trim().toLowerCase().replaceAll('_', '-');

  if (normalized === '') {
    return DEFAULT_LOCALE;
  }

  const full = FULL_TAGS[normalized];

  if (full !== undefined) {
    return full;
  }

  const base = normalized.split('-')[0] ?? '';

  for (const locale of LOCALES) {
    if (locale.toLowerCase() === normalized || locale.toLowerCase() === base) {
      return locale;
    }
  }

  return DEFAULT_LOCALE;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** The URL segment of a locale: `zh-TW` → `zh-tw`. English has none. */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale.toLowerCase()}`;
}

/**
 * The locale a URL path names, and the path without it: `/ko/changelog/` → `ko` + `/changelog/`, `/zh-tw` →
 * `zh-TW` + `/`, `/changelog/` → `en` + `/changelog/`. Only an exact locale segment counts (`/kor/` is a page
 * path, not Korean), and `/en/` is accepted though never linked.
 */
export function extractLocale(urlPathname: string): { locale: Locale; urlWithoutLocale: string } {
  const match = /^\/([^/]+)(\/.*)?$/.exec(urlPathname);
  const segment = match?.[1]?.toLowerCase();
  const locale = segment ? LOCALES.find((candidate) => candidate.toLowerCase() === segment) : undefined;

  if (!match || !locale) {
    return { locale: DEFAULT_LOCALE, urlWithoutLocale: urlPathname };
  }

  return { locale, urlWithoutLocale: match[2] || '/' };
}

/**
 * A site path in a locale: `/changelog/` + `ko` → `/ko/changelog/`. The path may already carry a locale
 * (`/ja/changelog/` + `ko` → `/ko/changelog/`). Anything that is not a site path (`#faq`, `mailto:`, `https://`)
 * is returned as is.
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/')) {
    return path;
  }

  const { urlWithoutLocale } = extractLocale(path);

  return `${localePrefix(locale)}${urlWithoutLocale}`;
}

export const SITE_ORIGIN = 'https://firexport.dev';

/** The absolute URL of a site path: `/ko/` → `https://firexport.dev/ko/`. */
export function siteUrl(path: string): string {
  return `${SITE_ORIGIN}${path}`;
}

declare global {
  namespace Vike {
    interface PageContext {
      /** The locale the URL names (pages/+onBeforeRoute.ts). Always set; English when the URL has none. */
      locale: Locale;
    }
  }
}
