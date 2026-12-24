import type { Messages } from '@/lib/i18n/messages';

import { BLOG_PATH, hasBlogPosts } from './blog';
import { GITHUB_URL } from './github';
import { guidePath, guides, GUIDES_PATH } from './guides';
import { siteConfig } from './site';

export type FooterColumn = {
  columnName: string;
  links: Array<{
    href: string;
    title: string;
  }>;
};

/** The footer's columns, in the page's language. Site paths get the locale's prefix when rendered (Link). */
export function footerLinks(m: Messages): FooterColumn[] {
  return [
    {
      columnName: m.nav.product,
      links: [
        { href: '#features', title: m.nav.features },
        { href: '#pricing', title: m.nav.pricing },
        { href: '#faq', title: m.nav.faq },
        { href: siteConfig.changelogPath, title: m.nav.changelog },
        { href: siteConfig.roadmapPath, title: m.nav.roadmap },
        // Once it has a post (data/config/blog.ts).
        ...(hasBlogPosts ? [{ href: BLOG_PATH, title: m.nav.blog }] : []),
      ],
    },
    {
      // Search landing pages, linked from every page so crawlers reach them from the home page: the ones marked
      // `footer` (data/config/guides.ts), then /guides/, which lists them all.
      columnName: m.nav.guides,
      links: [
        ...guides.filter(({ footer }) => footer).map(({ slug, key }) => ({ href: guidePath(slug), title: m.guides[key] })),
        { href: GUIDES_PATH, title: `${m.guidePage.all} →` },
      ],
    },
    {
      columnName: m.nav.support,
      links: [
        // The kinds of issue to open, the repository, then email.
        { href: siteConfig.feedbackPath, title: m.nav.feedback },
        { href: GITHUB_URL, title: 'GitHub' },
        { href: `mailto:${siteConfig.supportEmail}`, title: siteConfig.supportEmail },
        // The extension's and this site's privacy policy.
        { href: siteConfig.privacyPath, title: m.nav.privacy },
      ],
    },
  ];
}
