import React from 'react';

import GuidePage, { createGuideBodies } from '@/components/guides/GuidePage';
import { bodies, guide, texts } from './guide';

// Once, at module level: React.lazy keeps the loaded article on the component (GuidePage).
const BODIES = createGuideBodies(bodies);

export default function Page() {
  return <GuidePage guide={guide} texts={texts} bodies={BODIES} />;
}
