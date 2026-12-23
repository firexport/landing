import React from 'react';

import { useLocalizePath } from '@/lib/i18n/react';

// The pages the post's facts come from, checked on 2026-11-11. The bodies link to them by these keys, so a
// translation links the same pages. Firestore prices are us-central1's (the pricing page's default location).
export const SRC = {
  // Popularity
  soDatabases: 'https://survey.stackoverflow.co/2026/technology/data/databases',
  soCloud: 'https://survey.stackoverflow.co/2026/technology/data/cloud-plat',
  soMethodology: 'https://survey.stackoverflow.co/2026/methodology',
  npmSupabase: 'https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/@supabase/supabase-js',
  npmFirebase: 'https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/firebase',
  npmFirebaseAdmin: 'https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/firebase-admin',
  supabaseSeriesF: 'https://supabase.com/blog/supabase-series-f',
  firebaseScale: 'https://firebase.blog/posts/2021/05/whats-new-from-firebase-at-google-io',
  lovableCloud: 'https://docs.lovable.dev/features/cloud',
  boltCloud: 'https://supabase.com/blog/bolt-cloud-launch',
  v0Databases: 'https://v0.app/docs/databases',
  aiStudio: 'https://firebase.blog/posts/2026/03/announcing-ai-studio-integration',
  appBrain: 'https://www.appbrain.com/stats/libraries/details/firebase/firebase',
  pubFirebase: 'https://pub.dev/packages/firebase_core',
  pubFirestore: 'https://pub.dev/packages/cloud_firestore',
  pubSupabase: 'https://pub.dev/packages/supabase_flutter',

  // What Firebase added
  sqlConnect: 'https://firebase.blog/posts/2026/04/whats-new-sql-connect',
  sqlConnectPricing: 'https://firebase.google.com/docs/sql-connect/pricing',
  firestoreReleaseNotes: 'https://docs.cloud.google.com/firestore/docs/release-notes',
  pipelines: 'https://firebase.google.com/docs/firestore/pipelines/get-started-with-pipelines',
  aggregation: 'https://firebase.google.com/docs/firestore/query-data/aggregation-queries',
  vectorSearch: 'https://firebase.google.com/docs/firestore/vector-search',
  mongoCompat: 'https://firebase.blog/posts/2025/08/firestore-mongodb-general-availability',

  // Mobile and the free tier
  firebasePricing: 'https://firebase.google.com/pricing',
  noCostProducts: 'https://firebase.google.com/docs/projects/billing/firebase-pricing-plans',
  offline: 'https://firebase.google.com/docs/firestore/manage-data/enable-offline',
  supabasePush: 'https://supabase.com/docs/guides/functions/examples/push-notifications',
  supabaseFeatures: 'https://supabase.com/features',
  supabaseOffline: 'https://supabase.com/partners/catalog/powersync',
  supabaseKotlin: 'https://supabase.com/docs/reference/kotlin/introduction',
  projectQuota: 'https://firebase.google.com/docs/projects/learn-more',
  supabasePausing: 'https://supabase.com/docs/guides/platform/free-project-pausing',
  supabasePricing: 'https://supabase.com/pricing',
  supabaseSmtp: 'https://supabase.com/docs/guides/auth/auth-smtp',
  supabaseTotp: 'https://supabase.com/docs/guides/auth/auth-mfa/totp',
  authLimits: 'https://firebase.google.com/docs/auth/limits',
  storageOnBlaze: 'https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024',

  // Where Supabase is ahead
  supabaseExtensions: 'https://supabase.com/docs/guides/database/extensions',
  selfHosting: 'https://supabase.com/docs/guides/self-hosting',
  emulator: 'https://firebase.google.com/docs/emulator-suite',
  firestoreExport: 'https://firebase.google.com/docs/firestore/manage-data/export-import',
  supabaseSpendCap: 'https://supabase.com/docs/guides/platform/cost-control',
  firebaseSpendCaps: 'https://firebase.google.com/docs/projects/billing/spend-caps',
  branching: 'https://supabase.com/docs/guides/deployment/branching',

  // Prices
  firestorePricing: 'https://cloud.google.com/firestore/pricing',
  identityPricing: 'https://cloud.google.com/identity-platform/pricing',
  supabaseCompute: 'https://supabase.com/docs/guides/platform/compute-and-disk',
  supabaseDiskSize: 'https://supabase.com/docs/guides/platform/database-size',

  // Caveats
  studioSunset: 'https://firebase.google.com/docs/studio/migrating-project',
  extensionsSunset: 'https://firebase.google.com/docs/extensions/faq-and-troubleshooting',
  mlSunset: 'https://firebase.google.com/docs/ml',
  testLabSunset: 'https://firebase.google.com/docs/test-lab/migrate',
  dynamicLinks: 'https://firebase.google.com/support/dynamic-links-faq',
  remoteConfigPricing: 'https://firebase.google.com/docs/remote-config/pricing',
  iosCrash: 'https://github.com/firebase/firebase-ios-sdk/issues/16728',
  firestoreSla: 'https://cloud.google.com/firestore/sla',
  supabaseSla: 'https://supabase.com/sla',
  multigres: 'https://supabase.com/blog/multigres-private-alpha',
  supabaseIncident: 'https://supabase.com/blog/supabase-incident-on-february-12-2026',
  upguard: 'https://www.upguard.com/blog/everything-everywhere-systemic-data-exposure-in-supabase-apps',
  explicitGrants:
    'https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically',
  apiKeys: 'https://supabase.com/docs/guides/getting-started/api-keys',

  // Using both, and Supabase's own comparison
  firebaseAuthOnSupabase: 'https://supabase.com/docs/guides/auth/third-party/firebase-auth',
  supabaseVsFirebase: 'https://supabase.com/alternatives/supabase-vs-firebase',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** A link to another post on this blog, in the page's language. */
export function PostLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  const localize = useLocalizePath();

  return <a href={localize(`/blog/${slug}/`)}>{children}</a>;
}
