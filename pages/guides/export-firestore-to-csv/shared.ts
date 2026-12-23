// What every language's article shares: the install link, the screenshot, the script the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
import firexportInUse from '@/assets/firexport_in_use.png';
import exportScript from './export-to-csv.mjs?raw';

export { exportScript, firexportInUse };

export const guide: GuideMeta = {
  slug: 'export-firestore-to-csv',
  published: '2026-09-24',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

// Two rules from Google's docs shape these steps. BigQuery only loads a Firestore export that names its
// collections (--collection-ids). And a loaded table always has a nested `__key__` column, which BigQuery
// cannot write to CSV, so the flattening query is a required step, not an optional one.
export const GCLOUD_STEPS = `# 1. Export one collection. BigQuery only loads exports made with --collection-ids.
gcloud firestore export gs://YOUR_BUCKET/users-export --collection-ids=users

# 2. Load it into a BigQuery dataset in the same location as the bucket.
bq --location=US mk --dataset firestore_export
bq load --source_format=DATASTORE_BACKUP firestore_export.users \\
  gs://YOUR_BUCKET/users-export/all_namespaces/kind_users/all_namespaces_kind_users.export_metadata`;

export const GCLOUD_FLATTEN = `# 3. Make a flat copy: maps and arrays become JSON text. List your own fields.
bq query --use_legacy_sql=false --destination_table=firestore_export.users_flat \\
'SELECT __key__.name AS documentId, email, createdAt,
        TO_JSON_STRING(address) AS address, TO_JSON_STRING(tags) AS tags
 FROM firestore_export.users'

# 4. Write it to CSV and download it.
bq extract --destination_format=CSV firestore_export.users_flat gs://YOUR_BUCKET/users.csv
gcloud storage cp gs://YOUR_BUCKET/users.csv .`;
