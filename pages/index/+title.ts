import type { PageContext } from 'vike/types';

import { messagesFor } from '@/lib/i18n/messages';

// The search result title for the home page, in the page's language. The site-wide default in
// pages/+config.ts is just the name.
export default (pageContext: PageContext) => messagesFor(pageContext.locale).home.title;
