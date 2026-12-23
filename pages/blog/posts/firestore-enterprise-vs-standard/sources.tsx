import React from 'react';

// The pages the post's facts come from, checked on 2026-11-07. Prices are us-central1's. The bodies link to them by
// these keys, so a translation links the same pages.
export const SRC = {
  editions: 'https://firebase.google.com/docs/firestore/editions',
  compare: 'https://firebase.google.com/docs/firestore/compare-editions-for-native-mode',
  overview: 'https://firebase.google.com/docs/firestore/enterprise/pipelines-overview',
  pricing: 'https://firebase.google.com/docs/firestore/enterprise/pricing',
  queryPricing: 'https://firebase.google.com/docs/firestore/enterprise/query-realtime-pricing-examples',
  writePricing: 'https://firebase.google.com/docs/firestore/enterprise/pricing-examples',
  firebasePricing: 'https://firebase.google.com/pricing',
  migrate: 'https://firebase.google.com/docs/firestore/enterprise/migrate-standard-to-enterprise',
  releaseNotes: 'https://docs.cloud.google.com/firestore/docs/release-notes',
  locations: 'https://firebase.google.com/docs/firestore/enterprise/locations',
  quotas: 'https://firebase.google.com/docs/firestore/enterprise/quotas-native-mode',
  quickstart: 'https://firebase.google.com/docs/firestore/enterprise/quickstart',
  databases: 'https://firebase.google.com/docs/firestore/manage-databases',
  restDatabases: 'https://firebase.google.com/docs/firestore/reference/rest/v1/projects.databases',
  // Checked 2026-12-11: its flags turn Realtime Updates on and off. restDatabases still calls the field Immutable.
  gcloudUpdate: 'https://docs.cloud.google.com/sdk/gcloud/reference/firestore/databases/update',
  indexes: 'https://firebase.google.com/docs/firestore/enterprise/index-overview-native',
  indexesJson: 'https://firebase.google.com/docs/reference/firestore/indexes',
  explain: 'https://firebase.google.com/docs/firestore/enterprise/query-explain',
  insights: 'https://firebase.google.com/docs/firestore/enterprise/query-insights',
  pipelineRules: 'https://firebase.google.com/docs/firestore/enterprise/security/rules-pipelines',
  appCheck: 'https://firebase.google.com/docs/app-check',
  functions: 'https://firebase.google.com/docs/firestore/enterprise/extend-with-functions-2nd-gen',
  emulator: 'https://firebase.google.com/docs/emulator-suite/connect_firestore',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
