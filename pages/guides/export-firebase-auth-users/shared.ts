// What every language's article shares: the install link, the screenshots, the script the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
// Taken from the English console. The users in them are made up.
import authUsersExport from '@/assets/auth_users_export.png';
import authUserDetails from '@/assets/auth_user_details.png';
import exportScript from './export-users.mjs?raw';

export { authUserDetails, authUsersExport, exportScript };

export const guide: GuideMeta = {
  slug: 'export-firebase-auth-users',
  published: '2026-10-07',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

// firebase-tools picks the format from the file name (.json or .csv) and only then from --format.
export const CLI_EXPORT = `npm install -g firebase-tools
firebase login
firebase auth:export users.json --project your-project-id`;

// The hash values are the old project's: Authentication > Users > ⋮ > Password hash parameters. SCRYPT is
// Firebase's own variant, and the right value for a move between two Firebase projects.
export const CLI_IMPORT = `firebase auth:import users.json --project new-project-id \\
  --hash-algo=SCRYPT --hash-key=BASE64_SIGNER_KEY --salt-separator=BASE64_SALT_SEPARATOR \\
  --rounds=ROUNDS --mem-cost=MEM_COST`;
