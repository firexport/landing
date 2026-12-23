import { blogPosts } from '@/components/blog/posts.server';
import { blogPostPath } from '@/data/config/blog';

// The posts to pre-render. pages/+onPrerenderStart.ts then makes each one once per locale.
export function onBeforePrerenderStart(): string[] {
  return blogPosts.map(({ slug }) => blogPostPath(slug));
}
