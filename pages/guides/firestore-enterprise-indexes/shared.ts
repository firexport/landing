// What every language's article shares: the install link and the sources it links to.
//
// The article's advice: an AI agent writes the indexes, and a person finds what it missed with Query Explain and Query
// Insights and hands that back. Checked on 2026-11-20 against the pages in SRC (the Enterprise ones were last updated
// 2026-11-18):
// - Read units: one per 4 KiB. A 2 KiB document found through an index costs 2 (one index read and one document read,
//   the indexed case of Google's query pricing example); found by scanning 100,000 of them, 100,000 × 2 KiB / 4 KiB =
//   50,000.
// - Query Explain runs from the console or the server client libraries; Query Explain that executes the query costs
//   what the query costs (pricing examples). The console's query editor always runs with explain mode `analyze`
//   (measured on 2026-09-24: entrypoints/app.content/firestore/pipeline.ts in the extension's repository).
// - Query Insights: up to 30 days, recommendations of new composite indexes only, no documented API (the page names
//   only console steps).
// - Firexport: the Query Explain view (1.4.15) and the Query Insights export (1.4.18), as the changelog says.

import type { GuideMeta } from '@/components/guides/guide';
import { guideWebStoreUrl } from '@/data/config/webStore';

export const guide: GuideMeta = {
  slug: 'firestore-enterprise-indexes',
  published: '2026-11-20',
  updated: '2026-12-13',
};

export const INSTALL_URL = guideWebStoreUrl(guide.slug);

export const SRC = {
  indexes: 'https://firebase.google.com/docs/firestore/enterprise/index-overview-native',
  explain: 'https://firebase.google.com/docs/firestore/enterprise/query-explain',
  optimize: 'https://firebase.google.com/docs/firestore/enterprise/optimize-query-performance',
  insights: 'https://firebase.google.com/docs/firestore/enterprise/query-insights',
  pricingExamples: 'https://firebase.google.com/docs/firestore/enterprise/pricing-examples',
  queryPricing: 'https://firebase.google.com/docs/firestore/enterprise/query-realtime-pricing-examples',
  quotas: 'https://firebase.google.com/docs/firestore/enterprise/quotas',
  metrics: 'https://docs.cloud.google.com/monitoring/api/metrics_gcp_d_h#gcp-firestore',
} as const;
