import React from 'react';

// The pages the post's rules come from, checked on 2026-12-11. The numbers it gives for the console's own requests
// are measured (body/ko.tsx says where), not from these pages. The bodies link here by key, so a translation links
// the same pages.
export const SRC = {
  usingConsole: 'https://firebase.google.com/docs/firestore/using-console',
  billingFaq: 'https://docs.cloud.google.com/firestore/docs/billing-questions',
  pricing: 'https://firebase.google.com/docs/firestore/pricing',
  otherQueries: 'https://firebase.google.com/docs/firestore/pricing#other-queries',
  monitorUsage: 'https://firebase.google.com/docs/firestore/monitor-usage',
  queryExplain: 'https://firebase.google.com/docs/firestore/query-explain',
  enterprisePricing: 'https://firebase.google.com/docs/firestore/enterprise/pricing',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
