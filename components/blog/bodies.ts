import React from 'react';

import type { Locale } from '@/lib/i18n/locale';

// The articles: one lazy component per post and language, found by path, so a post needs no page files of its own
// (pages/blog/@slug/ draws every post). The browser downloads only the one it shows. Pre-rendering waits for it
// (pages/+config.ts), so the HTML is complete.
const LOADERS = import.meta.glob<{ default: React.ComponentType }>('/pages/blog/posts/*/body/*.tsx');

// Kept for the page's lifetime: React.lazy holds its loaded module on the component, so a new one per render would
// load the article again.
const BODIES = new Map<string, React.ComponentType>();

export function postBody(slug: string, locale: Locale): React.ComponentType {
  const path = `/pages/blog/posts/${slug}/body/${locale}.tsx`;
  let Body = BODIES.get(path);

  if (!Body) {
    const loader = LOADERS[path];

    if (!loader) {
      throw new Error(`Missing blog post body: ${path}`);
    }

    Body = React.lazy(loader);
    BODIES.set(path, Body);
  }

  return Body;
}
