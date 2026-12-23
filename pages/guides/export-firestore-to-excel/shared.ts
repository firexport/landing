// What every language's article shares: the install link, the screenshot, the script the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
import firexportInUse from '@/assets/firexport_in_use.png';
import exportScript from './export-to-excel.mjs?raw';

export { exportScript, firexportInUse };

export const guide: GuideMeta = {
  slug: 'export-firestore-to-excel',
  published: '2026-09-24',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);
