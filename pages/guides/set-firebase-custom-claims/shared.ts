// What every language's article shares: the install link, the screenshot, the scripts the page shows and the
// command blocks. Code is not translated.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';
// The Auth users guide's picture of the user details card, whose Custom claims row shows a role. No picture of Edit
// user yet.
import authUserDetails from '@/assets/auth_user_details.png';
import claimsScript from './set-claims.mjs?raw';
import functionScript from './set-claims-function.cjs?raw';

export { authUserDetails, claimsScript, functionScript };

export const guide: GuideMeta = {
  slug: 'set-firebase-custom-claims',
  published: '2026-10-27',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

export const CLIENT_CALL = `import { getFunctions, httpsCallable } from 'firebase/functions';

await httpsCallable(getFunctions(), 'setClaims')({ uid: 'u1', claims: { editor: true } });`;

export const RULES = `match /posts/{postId} {
  allow read: if true;
  allow write: if request.auth != null && request.auth.token.admin == true;
}`;
