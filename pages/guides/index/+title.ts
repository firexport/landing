import type { PageContext } from 'vike/types';

import { messagesFor } from '@/lib/i18n/messages';

export default (pageContext: PageContext) => `${messagesFor(pageContext.locale).guidesPage.title} | Firexport`;
