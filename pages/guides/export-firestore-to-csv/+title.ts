import type { PageContext } from 'vike/types';

import { guideText } from '@/components/guides/guide';
import { texts } from './guide';

export default (pageContext: PageContext) => `${guideText(texts, pageContext.locale).title} | Firexport`;
