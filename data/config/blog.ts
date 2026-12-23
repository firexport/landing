// The blog's paths, and whether there is anything to link to yet (components/blog/post.ts has what a post is).

// Only the file names. The header and footer link to /blog/ once the first post exists, so a deploy before then
// doesn't put an empty blog in the navigation. The glob is lazy, so no post's words come with every page.
const POST_FILES = import.meta.glob('/pages/blog/posts/*/post.ts');

export const hasBlogPosts = Object.keys(POST_FILES).length > 0;

export const BLOG_PATH = '/blog/';

export function blogPostPath(slug: string): string {
  return `${BLOG_PATH}${slug}/`;
}
