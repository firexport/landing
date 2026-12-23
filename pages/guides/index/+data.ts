import type { PageContextServer } from 'vike/types';

import { guideText, shownLocale, type GuideTexts, type GuidesIndexData } from '@/components/guides/guide';
import { GUIDE_GROUPS, guides } from '@/data/config/guides';

// Every guide under its group, with its description in the page's language. Runs on the server (pre-rendering), so
// the browser gets this page's list and not every guide's texts in every language.
const MODULES = import.meta.glob<{ texts: GuideTexts }>('/pages/guides/*/guide.ts', { eager: true });

const TEXTS: Record<string, GuideTexts> = Object.fromEntries(
  Object.entries(MODULES).map(([file, { texts }]) => [file.split('/').at(-2) ?? '', texts]),
);

// A guide folder that data/config/guides.ts doesn't list would be on no list and in no footer, and an entry
// without a folder would be a dead link: both stop the build.
const unlisted = Object.keys(TEXTS).filter((slug) => !guides.some((guide) => guide.slug === slug));
const missing = guides.filter(({ slug }) => !TEXTS[slug]).map(({ slug }) => slug);

if (unlisted.length > 0 || missing.length > 0) {
  throw new Error(
    `data/config/guides.ts and pages/guides/ disagree. Not listed: ${unlisted.join(', ') || 'none'}. No folder: ${missing.join(', ') || 'none'}.`,
  );
}

export function data(pageContext: PageContextServer): GuidesIndexData {
  const { locale } = pageContext;

  return {
    groups: GUIDE_GROUPS.map((group) => ({
      group,
      guides: guides
        .filter((guide) => guide.group === group)
        .map(({ slug, key }) => ({
          slug,
          key,
          description: guideText(TEXTS[slug], locale).description,
          shown: shownLocale(TEXTS[slug], locale),
        })),
    })).filter(({ guides: inGroup }) => inGroup.length > 0),
  };
}
