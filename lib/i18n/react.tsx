import React, { createContext, useContext } from 'react';
import { usePageContext } from 'vike-react/usePageContext';

import { DEFAULT_LOCALE, localizePath, type Locale } from './locale';
import { messagesFor, type Messages } from './messages';

// How components learn the page's language.
//
// Pages with the locale in their URL get it from `pageContext.locale` (pages/+onBeforeRoute.ts, passed to the
// client by pages/+config.ts). The pages the extension opens resolve theirs in the browser, after reading the
// URL's `lang`, and wrap what they draw in <LocaleProvider>, which wins over the page context.

const LocaleContext = createContext<Locale | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  const fromProvider = useContext(LocaleContext);
  const pageContext = usePageContext();

  return fromProvider ?? pageContext.locale ?? DEFAULT_LOCALE;
}

export function useMessages(): Messages {
  return messagesFor(useLocale());
}

/** A site path in the page's language: `/changelog/` → `/ko/changelog/` on a Korean page. */
export function useLocalizePath(): (path: string) => string {
  const locale = useLocale();

  return (path) => localizePath(path, locale);
}

/**
 * A translated sentence with components in it. `{name}` marks where each part goes, so a language can put
 * it anywhere in the sentence: `fill('Email me at {email}.', { email: <a …/> })`. A name with no part is left
 * as it is.
 */
export function fill(template: string, parts: Record<string, React.ReactNode>): React.ReactNode {
  const pieces: React.ReactNode[] = [];
  const pattern = /\{(\w+)\}/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(template)) !== null) {
    if (match.index > last) {
      pieces.push(template.slice(last, match.index));
    }

    const part = parts[match[1]];

    pieces.push(part === undefined ? match[0] : part);
    last = match.index + match[0].length;
  }

  if (last < template.length) {
    pieces.push(template.slice(last));
  }

  return (
    <>
      {pieces.map((piece, index) => (
        <React.Fragment key={index}>{piece}</React.Fragment>
      ))}
    </>
  );
}
