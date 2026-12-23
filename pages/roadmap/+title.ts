import type { PageContext } from 'vike/types';

import { texts } from './letter';

export default (pageContext: PageContext) => `${texts[pageContext.locale].title} | Firexport`;
