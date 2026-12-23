import type { PageContext } from 'vike/types';

import type { BlogPostData } from '@/components/blog/post';

export default (pageContext: PageContext<BlogPostData>) => `${pageContext.data.title} | Firexport Blog`;
