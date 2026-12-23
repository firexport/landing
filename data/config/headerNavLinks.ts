import type { Messages } from '@/lib/i18n/messages';

import { BLOG_PATH, hasBlogPosts } from './blog';
import { siteConfig } from './site';

export type HeaderNavLink = {
  href: string;
  title: string;
  /** In the header row from the `md` breakpoint (768px) instead of `sm` (640px). Between the two the row is one
   *  link short. The phone menu (below `sm`) and the footer always have it. */
  fromMd?: boolean;
};

/** The header's links, in the page's language. The blog's once it has a post (data/config/blog.ts). */
export function headerNavLinks(m: Messages): HeaderNavLink[] {
  return [
    { href: '#features', title: m.nav.features },
    { href: '#pricing', title: m.nav.pricing },
    { href: '#faq', title: m.nav.faq },
    { href: siteConfig.changelogPath, title: m.nav.changelog },
    // From md only: at 640px, German and Spanish run past the screen with it.
    ...(hasBlogPosts ? [{ href: BLOG_PATH, title: m.nav.blog, fromMd: true }] : []),
  ];
}
