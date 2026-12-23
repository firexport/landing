// What every language's article shares: the install link, the screenshots, the script the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
// The extension's import window on a mirror of the console, at 2x in light mode. The orders in them are made up.
import importIcon from '@/assets/firestore_import_icon.png';
import importFields from '@/assets/firestore_import_fields.png';
import importRun from '@/assets/firestore_import_run.png';
import importScript from './import-to-firestore.mjs?raw';

export { importFields, importIcon, importRun, importScript };

export const guide: GuideMeta = {
  slug: 'import-csv-json-to-firestore',
  published: '2026-10-21',
  updated: '2026-12-11',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

// Managed import reads only what managed export wrote. The destination's Firestore service agent reads the bucket,
// so across projects it needs access to the source project's bucket (the article says so).
export const GCLOUD_STEPS = `# 1. Export the collection from the source project.
gcloud firestore export gs://YOUR_BUCKET/orders-export --collection-ids=orders --project=source-project-id

# 2. Import that export into the destination project.
gcloud firestore import gs://YOUR_BUCKET/orders-export --project=destination-project-id`;
