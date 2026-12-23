// The post's code blocks, kept out of the JSX so their braces and quotes stay as written. Code isn't translated.

// Code lines stay under 80 characters, which is what fits the reading column without scrolling.

// What `firebase deploy` prints for a codebase on Node.js 20 from 2026-10-30: guardVersionSupport in
// src/deploy/functions/runtimes/supported/index.ts throws it and src/logError.ts adds "Error:" (firebase-tools
// 15.35.0). The terminal prints one line; it is wrapped here to fit the column. Quoted whole so a search for the
// message finds the post.
export const DEPLOY_ERROR = `Error: Runtime Node.js 20 was decommissioned on 2026-10-30. To deploy you must
first upgrade your runtime version.`;

// functions/package.json. The CLI makes the runtime "nodejs" + engines.node and checks it against the runtimes it
// knows, so the value is a single major version: ">=22" or "22.x" fails (getRuntimeChoiceFromPackageJson in
// src/deploy/functions/runtimes/node/parseRuntimeAndValidateSDK.ts).
export const PACKAGE_JSON = `{
  "engines": {
    "node": "24"
  }
}`;

// firebase.json, for projects that set the runtime there. The CLI uses it in preference to package.json
// (manage-functions, "Set Node.js version"; getRuntimeChoice in the same CLI file). The object form is the one the
// Firebase docs show; a list of codebases has a `runtime` in each entry.
export const FIREBASE_JSON = `{
  "functions": {
    "source": "functions",
    "runtime": "nodejs24"
  }
}`;

// Updating an installed extension: ext:update moves the instance to the latest version in the project's extensions
// manifest, and the deploy applies it.
export const EXT_UPDATE = `firebase ext:update <instance-id>
firebase deploy --only extensions`;
