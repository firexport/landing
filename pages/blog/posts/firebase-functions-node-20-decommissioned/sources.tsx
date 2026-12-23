import React from 'react';

// The pages and code the post's facts come from, checked on 2026-11-09. The CLI links are pinned to firebase-tools
// 15.35.0, the version whose code the post quotes. The bodies link to them by these keys, so a translation links the
// same pages.
export const SRC = {
  runtimeSupport: 'https://docs.cloud.google.com/functions/docs/runtime-support',
  releaseNotes: 'https://docs.cloud.google.com/functions/docs/release-notes',
  manageFunctions: 'https://firebase.google.com/docs/functions/manage-functions',
  upgrade: 'https://firebase.google.com/docs/functions/2nd-gen-upgrade',
  comparison: 'https://firebase.google.com/docs/functions/version-comparison',
  authEvents: 'https://firebase.google.com/docs/functions/auth-events',
  configEnv: 'https://firebase.google.com/docs/functions/config-env',
  faq: 'https://firebase.google.com/docs/functions/faq-and-troubleshooting',
  extensionsFaq: 'https://firebase.google.com/docs/extensions/faq-and-troubleshooting',
  // An extension declares its functions' runtime in its extension.yaml, so the installed version decides it.
  extensionYaml: 'https://firebase.google.com/docs/extensions/reference/extension-yaml',
  cliRuntimes:
    'https://github.com/firebase/firebase-tools/blob/v15.35.0/src/deploy/functions/runtimes/supported/index.ts',
  // The CLI's own runtime dates. It has Node.js 22's decommission as 2028-10-31, a year after Google Cloud's schedule.
  cliRuntimeTable:
    'https://github.com/firebase/firebase-tools/blob/v15.35.0/src/deploy/functions/runtimes/supported/types.ts',
  cliEngines:
    'https://github.com/firebase/firebase-tools/blob/v15.35.0/src/deploy/functions/runtimes/node/parseRuntimeAndValidateSDK.ts',
  cliEmulator: 'https://github.com/firebase/firebase-tools/blob/v15.35.0/src/deploy/functions/runtimes/node/index.ts',
  cliExperiments: 'https://github.com/firebase/firebase-tools/blob/v15.35.0/src/experiments.ts',
  toolsReleases: 'https://github.com/firebase/firebase-tools/releases',
  functionsReleases: 'https://github.com/firebase/firebase-functions/releases',
  adminRelease: 'https://github.com/firebase/firebase-admin-node/releases/tag/v14.0.0',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
