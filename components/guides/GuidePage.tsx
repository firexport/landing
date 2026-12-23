import React, { Suspense } from 'react';

import type { Locale } from '@/lib/i18n/locale';
import { useLocale } from '@/lib/i18n/react';
import { shownLocale, type GuideBodyLoaders, type GuideMeta, type GuideTexts } from './guide';
import GuideLayout from './GuideLayout';

export type GuideBodies = { en: React.ComponentType } & Partial<Record<Locale, React.ComponentType>>;

/**
 * One lazy component per language, from the loaders in a guide's guide.ts. Call it once, at module level in
 * +Page.tsx: React.lazy keeps its loaded module on the component, so a new one per render would reload.
 */
export function createGuideBodies(loaders: GuideBodyLoaders): GuideBodies {
  const bodies: Partial<Record<Locale, React.ComponentType>> = {};

  for (const [locale, loader] of Object.entries(loaders) as Array<[Locale, GuideBodyLoaders['en']]>) {
    bodies[locale] = React.lazy(loader);
  }

  return bodies as GuideBodies;
}

// A guide page: the frame (GuideLayout) around the article of the page's language, or the English one
// when there is no translation. The article is a lazy chunk: pre-rendering waits for it, so the HTML is
// complete, and in the browser React keeps that HTML until the chunk of that one language has loaded.
export default function GuidePage({ guide, texts, bodies }: { guide: GuideMeta; texts: GuideTexts; bodies: GuideBodies }) {
  const locale = useLocale();
  const shown = shownLocale(texts, locale);
  const Body = bodies[shown] ?? bodies.en;

  return (
    <GuideLayout guide={guide} shown={shown}>
      <Suspense fallback={null}>
        <Body />
      </Suspense>
    </GuideLayout>
  );
}
