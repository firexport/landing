// What every language's article shares: the install link, the screenshots and the command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
// Taken from the English console. The rules and indexes in them are made up.
import rulesExport from '@/assets/firestore_rules_export.png';
import indexesExport from '@/assets/firestore_indexes_export.png';

export { indexesExport, rulesExport };

export const guide: GuideMeta = {
  slug: 'export-firestore-rules-indexes',
  published: '2026-10-27',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

// `firebase init firestore` downloads the latest released rules and the database's indexes into the files it names
// (firebase-tools 15.12.0, init/features/firestore). `firestore:indexes` prints the same spec as JSON.
export const CLI_STEPS = `npm install -g firebase-tools
firebase login

# Rules and indexes, into firestore.rules and firestore.indexes.json
firebase init firestore

# Or only the indexes
firebase firestore:indexes --project your-project-id > firestore.indexes.json`;

// What `firebase init firestore` writes into firebase.json.
export const FIREBASE_JSON = `{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}`;
