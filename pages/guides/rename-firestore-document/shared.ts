// What every language's article shares: the install link and the script the page shows. Code is not translated.
//
// No screenshot of the Change document ID window yet.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
import renameScript from './rename-document.mjs?raw';

export { renameScript };

export const guide: GuideMeta = {
  slug: 'rename-firestore-document',
  published: '2026-10-27',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);
