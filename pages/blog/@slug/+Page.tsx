import React, { Suspense } from 'react';
import { useData } from 'vike-react/useData';

import BlogLayout from '@/components/blog/BlogLayout';
import { postBody } from '@/components/blog/bodies';
import type { BlogPostData } from '@/components/blog/post';

// Every post's page: the frame (BlogLayout) around the post's body in the language it is shown in. The body is a
// lazy chunk. Pre-rendering waits for it, so the HTML is complete, and in the browser React keeps that HTML until
// the chunk has loaded.
export default function Page() {
  const { slug, shown } = useData<BlogPostData>();
  const Body = postBody(slug, shown);

  return (
    <BlogLayout>
      <Suspense fallback={null}>
        <Body />
      </Suspense>
    </BlogLayout>
  );
}
