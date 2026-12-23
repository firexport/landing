import { LOCALES, type Locale } from '@/lib/i18n/locale';

// What a blog post is made of. The blog is about Firebase in general. A post doesn't have to mention Firexport, unlike
// the guides (components/guides), each of which answers a search with Firexport as one of the ways.
//
// A post is one folder under pages/blog/posts/, named after its slug (/blog/<slug>/). Its `post.ts` exports `post`
// (BlogPost, below), and each `body/<locale>.tsx` is the article in one language: free-form markup, as a React
// component. There is no CMS. A post goes live when the site is built and deployed. docs/content.md "Blog posts" has
// the steps.
export type BlogPostText = {
  title: string;
  description: string;
};

export type BlogPostLayout = 'prose' | 'free';

export type BlogPost = {
  /** The language the post was written in. On a page in a language the post isn't translated into, readers see
   *  this one, behind a note, and the canonical URL is this language's page. Needs its own `texts` entry and body. */
  lang: Locale;
  /** YYYY-MM-DD. Bump `updated` when the post changes in substance: the page shows it and search engines read it. */
  published: string;
  updated: string;
  /** One entry per language the post is in, each with a body/<locale>.tsx. */
  texts: Partial<Record<Locale, BlogPostText>>;
  /**
   * - `prose` (the default): the site's reading column, like the guides. Breadcrumb, title and date on top, other
   *   posts at the bottom. The body is the content in between, and plain <h2>, <p>, <pre> and <table> are styled.
   * - `free`: the body gets the whole width between header and footer and draws everything itself, the title
   *   included (components/blog/BlogParts has the pieces).
   */
  layout?: BlogPostLayout;
  /** The link preview image (og:image), imported in post.ts (`import cover from './cover.png'`). Without one, the
   *  site's logo. */
  image?: string;
};

/** A post in a list: on /blog/ and under "More posts". */
export type BlogPostSummary = BlogPostText & {
  slug: string;
  /** The language it is listed in: the page's when the post is translated into it, else the post's own. */
  shown: Locale;
  published: string;
  updated: string;
};

/** What /blog/ gets from its +data, in the page's language. */
export type BlogIndexData = {
  posts: BlogPostSummary[];
};

/** What a post's page gets from its +data, in the page's language. */
export type BlogPostData = BlogPostSummary & {
  lang: Locale;
  layout: BlogPostLayout;
  image: string | null;
  /** The languages the post is in, in the site's order. */
  translated: Locale[];
  /** `shown` named in the page's language ("Korean" on an English page), for the note when the two differ. Made on
   *  the server, so the pre-rendered HTML and the browser agree whatever their Intl data. */
  shownName: string;
  more: BlogPostSummary[];
};

/** The language a page in `locale` shows the post in. */
export function shownLocale(post: BlogPost, locale: Locale): Locale {
  return post.texts[locale] ? locale : post.lang;
}

export function translatedLocales(post: BlogPost): Locale[] {
  return LOCALES.filter((locale) => post.texts[locale]);
}
