import type { PageContext } from 'vike/types';

import { messagesFor } from '@/lib/i18n/messages';

// The site-wide default description, in the page's language. Pages with a description of their own override it.
export default (pageContext: PageContext) => messagesFor(pageContext.locale).site.tagline;
