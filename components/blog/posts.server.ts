// Every blog post, newest first: the folders under pages/blog/posts/, found when the site is built. Server only
// (Vike refuses a `.server` file in the browser). Pages get what they show through their +data, so a reader
// downloads one page's words and not every post's in every language.

import { isLocale, LOCALE_TAGS, LOCALE_NAMES, type Locale } from '@/lib/i18n/locale';
import { shownLocale, type BlogPost, type BlogPostSummary } from './post';

export type BlogPostEntry = BlogPost & { slug: string };

const POST_MODULES = import.meta.glob<{ post: BlogPost }>('/pages/blog/posts/*/post.ts', { eager: true });
const BODY_FILES = Object.keys(import.meta.glob('/pages/blog/posts/*/body/*.tsx'));

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

// A mistake in a post fails the build with the post's name, instead of shipping a page that breaks in one language.
function check(slug: string, post: BlogPost): void {
  const problems: string[] = [];
  const bodies = BODY_FILES.filter((file) => file.startsWith(`/pages/blog/posts/${slug}/body/`)).map(
    (file) => file.slice(file.lastIndexOf('/') + 1, -'.tsx'.length),
  );

  if (!SLUG.test(slug)) {
    problems.push('the folder name is the URL, so lower-case letters, digits and single hyphens only');
  }

  if (!post.texts[post.lang]) {
    problems.push(`lang is '${post.lang}' but texts has no '${post.lang}'`);
  }

  for (const locale of Object.keys(post.texts)) {
    if (!bodies.includes(locale)) {
      problems.push(`texts has '${locale}' but there is no body/${locale}.tsx`);
    }
  }

  for (const body of bodies) {
    if (!isLocale(body)) {
      problems.push(`body/${body}.tsx is not one of the site's locales`);
    } else if (!post.texts[body]) {
      problems.push(`body/${body}.tsx has no title and description in texts`);
    }
  }

  if (!DAY.test(post.published) || !DAY.test(post.updated)) {
    problems.push('published and updated are YYYY-MM-DD');
  } else if (post.updated < post.published) {
    problems.push('updated is before published');
  }

  if (problems.length > 0) {
    throw new Error(`Blog post pages/blog/posts/${slug}/: ${problems.join('; ')}.`);
  }
}

export const blogPosts: BlogPostEntry[] = Object.entries(POST_MODULES)
  .map(([file, { post }]) => {
    const slug = file.split('/').at(-2) ?? '';

    check(slug, post);

    return { ...post, slug };
  })
  .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

export function findBlogPost(slug: string): BlogPostEntry | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** A post as a page in `locale` lists it. */
export function summarize(post: BlogPostEntry, locale: Locale): BlogPostSummary {
  const shown = shownLocale(post, locale);
  const text = post.texts[shown] ?? { title: post.slug, description: '' };

  return {
    slug: post.slug,
    shown,
    published: post.published,
    updated: post.updated,
    title: text.title,
    description: text.description,
  };
}

/** `language` named in the language of `locale`: `ko` on an English page is "Korean". */
export function languageName(language: Locale, locale: Locale): string {
  try {
    return new Intl.DisplayNames([LOCALE_TAGS[locale]], { type: 'language' }).of(LOCALE_TAGS[language]) ?? LOCALE_NAMES[language];
  } catch {
    return LOCALE_NAMES[language];
  }
}
