// What every language's article shares: the install link, the screenshot, the two scripts the page shows and the
// command blocks. Code is not translated.
//
// Everything here was run on 2026-11-17 with firebase-admin 14.5.1 and firebase-tools 15.12.0 and 15.36.0: the seed
// script on Firexport's free and Advanced JSON samples (typed values, Document Path into a subcollection, deny-all
// rules), the copy script against a second emulator standing in for production (types, nested subcollections), and
// --import on a folder laid out like a downloaded managed export (the emulator's own export renamed to
// prod-export/prod-export.overall_export_metadata). Both CLIs load that folder directly ("Detected non-emulator
// Firestore export", controller.js), from a relative path too, so the firebase-export-metadata.json that older
// answers write by hand isn't needed. A real gcloud export was not run. `edition` in firebase.json starts the
// emulator in Enterprise edition on 15.36.0; 15.12.0 ignores it.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
import firexportInUse from '@/assets/firexport_in_use.png';
import copyScript from './copy-to-emulator.mjs?raw';
import seedScript from './seed-emulator.mjs?raw';

export { copyScript, firexportInUse, seedScript };

export const guide: GuideMeta = {
  slug: 'firestore-emulator-import-data',
  published: '2026-11-17',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

export const START_EMULATOR = `firebase emulators:start --only firestore --project your-project-id`;

// --import is given the folder that holds the .overall_export_metadata file, whose name must match the folder's
// (Firestore's export docs). --export-on-exit gets its own folder so the emulator's save doesn't land in the
// downloaded export.
export const GCLOUD_STEPS = `# 1. Export the database to a bucket (Blaze plan, one read per document).
gcloud firestore export gs://YOUR_BUCKET/prod-export --project=your-project-id

# 2. Download it.
gcloud storage cp -r gs://YOUR_BUCKET/prod-export .

# 3. Start the emulator with it, and save to ./seed when you stop it.
firebase emulators:start --only firestore --import=./prod-export --export-on-exit=./seed`;

export const KEEP_STEPS = `# Load ./seed at start and write the data back to it when you stop the emulator with Ctrl+C.
firebase emulators:start --import=./seed --export-on-exit

# Or save a running emulator's data at any time.
firebase emulators:export ./seed

# In CI: start the emulator with the data, run the tests, stop.
firebase emulators:exec --only firestore --import=./seed "npm test"`;
