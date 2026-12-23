import type { PageContext } from 'vike/types';

import { LOCALE_TAGS } from '@/lib/i18n/locale';

// `<html lang>`: the locale the URL names (pages/+onBeforeRoute.ts). The pages the extension opens set it
// again in the browser once they know theirs.
export default (pageContext: PageContext) => LOCALE_TAGS[pageContext.locale];
