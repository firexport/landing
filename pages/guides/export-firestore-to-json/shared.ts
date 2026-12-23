// What every language's article shares: the install link, the screenshot, the script the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
import firexportInUse from '@/assets/firexport_in_use.png';
import exportScript from './export-to-json.mjs?raw';

export { exportScript, firexportInUse };

export const guide: GuideMeta = {
  slug: 'export-firestore-to-json',
  published: '2026-09-24',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

// A document as Firexport writes it, on every plan: from the data the console loaded, not from the text it drew.
export const SAMPLE = `[
  {
    "Document ID": "2PomjkgoCISvwnlGrypP",
    "name": "firexport",
    "count": 1,
    "tags": ["dev", "export"],
    "settings": { "theme": "dark", "beta": true },
    "createdAt": "2026-08-24T04:16:09.012207Z",
    "location": { "latitude": 37.5665, "longitude": 126.978 },
    "owner": "projects/my-app/databases/(default)/documents/users/u1"
  }
]`;

// BigQuery only loads a Firestore export that names its collections (--collection-ids). Unlike CSV,
// JSON can hold the nested `__key__` column and maps and arrays, so no flattening query is needed.
export const GCLOUD_STEPS = `# 1. Export one collection. BigQuery only loads exports made with --collection-ids.
gcloud firestore export gs://YOUR_BUCKET/users-export --collection-ids=users

# 2. Load it into a BigQuery dataset in the same location as the bucket.
bq --location=US mk --dataset firestore_export
bq load --source_format=DATASTORE_BACKUP firestore_export.users \\
  gs://YOUR_BUCKET/users-export/all_namespaces/kind_users/all_namespaces_kind_users.export_metadata

# 3. Write it out as newline-delimited JSON and download it.
bq extract --destination_format=NEWLINE_DELIMITED_JSON firestore_export.users gs://YOUR_BUCKET/users.json
gcloud storage cp gs://YOUR_BUCKET/users.json .`;
