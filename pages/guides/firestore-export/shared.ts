// What every language's article shares: the install link and the official pages it cites.
//
// The article's advice: back up and restore with the official managed export, and take CSV or JSON files with
// Firexport, up to about 50,000 documents. Checked on 2026-11-28:
// - Managed export and import: the Blaze plan, IAM roles and a Cloud Storage bucket; the files are in LevelDB format;
//   one read per exported document; an import overwrites documents with the same ID (SRC.exportImport).
// - Scheduled backups restore into a new database (SRC.backups). Loading into BigQuery needs `--collection-ids` at
//   export (SRC.bigquery).
// - Firexport streams to a file the person picks once the export is estimated past 25 MB (`STREAM_SIZE_THRESHOLD`,
//   entrypoints/app.content/firestore/useApp.tsx in the extension's repository). 50,000 rows took 156 s on 2026-09-23.
//   The query builder's limit is at most 10,000.
// - The cost row's exception: an export of the Enterprise query editor's result can fill in the values the console cut
//   short by reading each document that has one, once, when the person chooses to (`restoreCutValues`,
//   entrypoints/app.content/firestore/pipelineOriginals.ts there).

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';

export const guide: GuideMeta = {
  slug: 'firestore-export',
  published: '2026-11-28',
  updated: '2026-12-16',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

export const SRC = {
  exportImport: 'https://firebase.google.com/docs/firestore/manage-data/export-import',
  backups: 'https://firebase.google.com/docs/firestore/backups',
  bigquery: 'https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-firestore',
} as const;
