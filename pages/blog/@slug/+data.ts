import { render } from 'vike/abort';
import type { PageContextServer } from 'vike/types';

import { blogPosts, findBlogPost, languageName, summarize } from '@/components/blog/posts.server';
import { translatedLocales, type BlogPostData } from '@/components/blog/post';

/** How many other posts "More posts" lists, newest first. */
const MORE_POSTS = 3;

// One post, from its folder under pages/blog/posts/, in the page's language where it is translated, else in its
// own. Runs on the server (pre-rendering), so the browser gets this post's words and nothing else.
export function data(pageContext: PageContextServer): BlogPostData {
  const post = findBlogPost(pageContext.routeParams.slug ?? '');

  if (!post) {
    throw render(404);
  }

  const { locale } = pageContext;
  const summary = summarize(post, locale);

  return {
    ...summary,
    lang: post.lang,
    layout: post.layout ?? 'prose',
    image: post.image ?? null,
    translated: translatedLocales(post),
    shownName: languageName(summary.shown, locale),
    more: blogPosts
      .filter((other) => other.slug !== post.slug)
      .slice(0, MORE_POSTS)
      .map((other) => summarize(other, locale)),
  };
}
