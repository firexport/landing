import type { PageContextServer } from 'vike/types';

import type { BlogPostData } from '@/components/blog/post';
import logoText from '@/assets/logo_text.png';

// The post's own preview image when its post.ts has one, else the site's (pages/+config.ts).
export default (pageContext: PageContextServer<BlogPostData>) => pageContext.data.image ?? logoText;
