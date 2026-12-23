import type { PageContextServer } from 'vike/types';

import { blogPosts, summarize } from '@/components/blog/posts.server';
import type { BlogIndexData } from '@/components/blog/post';

// Every post, newest first, in the page's language where the post is translated into it, else in the post's own.
// Runs on the server (pre-rendering), so the browser gets this page's list and not every post's words.
export function data(pageContext: PageContextServer): BlogIndexData {
  return { posts: blogPosts.map((post) => summarize(post, pageContext.locale)) };
}
