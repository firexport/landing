import type { PageContextServer } from 'vike/types';

import type { BlogPostData } from '@/components/blog/post';

export default (pageContext: PageContextServer<BlogPostData>) => pageContext.data.description;
