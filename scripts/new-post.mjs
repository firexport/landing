// Starts a blog post: pages/blog/posts/<slug>/post.ts and body/<lang>.tsx, dated today (docs/content.md "Blog posts").
//
//   pnpm new-post firestore-pagination         written in English
//   pnpm new-post firestore-pagination ko      written in Korean
//
// The slug is the URL (/blog/firestore-pagination/), so pick it like a guide's: the words people search for.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The site's locales (lib/i18n/locale.ts), which name the body files.
const LOCALES = ['en', 'es', 'pt', 'ja', 'ko', 'fr', 'de', 'zh', 'zh-TW'];

const [slug, lang = 'en'] = process.argv.slice(2);

if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: pnpm new-post <slug> [lang]   (slug: lower-case letters, digits and single hyphens)');
  process.exit(1);
}

if (!LOCALES.includes(lang)) {
  console.error(`Unknown language "${lang}". One of: ${LOCALES.join(', ')}`);
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'pages', 'blog', 'posts', slug);

if (existsSync(folder)) {
  console.error(`pages/blog/posts/${slug}/ already exists.`);
  process.exit(1);
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const key = /^[a-z]+$/.test(lang) ? lang : `'${lang}'`;

const post = `// /blog/${slug}/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: '${lang}',
  published: '${today}',
  updated: '${today}',
  texts: {
    ${key}: {
      title: 'TODO: the title',
      description: 'TODO: one or two sentences for search results and link previews.',
    },
  },
};
`;

const body = `import React from 'react';

// The article in ${lang}. Write any markup here, and import components if it helps. In the default layout it goes
// under the title and date in the site's reading column, so plain <h2>, <p>, <ul>, <pre> and <table> are already
// styled. Put className="not-prose" on anything that should skip that styling.
export default function Body() {
  return (
    <>
      <p className="lead">TODO: the opening paragraph.</p>

      <h2 id="first-section">TODO: a section</h2>

      <p>TODO</p>
    </>
  );
}
`;

mkdirSync(path.join(folder, 'body'), { recursive: true });
writeFileSync(path.join(folder, 'post.ts'), post);
writeFileSync(path.join(folder, 'body', `${lang}.tsx`), body);

console.log(`Created pages/blog/posts/${slug}/post.ts and body/${lang}.tsx.`);
console.log(`Preview: pnpm dev, then /blog/${slug}/`);
