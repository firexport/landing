import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// English. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// The article covers Enterprise only, so it compares nothing with Standard. Sources: the comment at the top of
// ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>Firestore Enterprise Index Management: Just Remember This</h1>

      <p className="lead">
        Firestore Enterprise runs a query even when no index matches it. It scans the whole collection and bills you for
        what it scanned. So a missing index shows up only as cost and latency, with no error, and it doesn’t show at all
        while you develop with a few documents.{' '}
        <strong>
          Leave writing indexes for your queries to an AI agent. Your part is to find what it missed in the two ways below
          and hand that back.
        </strong>
      </p>

      <p>
        Reads are billed one unit per 4 KiB read, so without an index the bill follows the size of the collection. A query
        that finds one 2 KiB document among 100,000 costs 2 units with an index and 50,000 without one (
        <Ext href={SRC.queryPricing}>query pricing examples</Ext>).
      </p>

      <Updated date={guide.updated}>Firexport, the extension this guide mentions, is ours. You can do the same without it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'When a query is slow or expensive',
            what: 'Hand it to the AI and have it find the cause with Query Explain and fix it.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: 'To find problem queries early',
            what: 'Export Query Insights data and hand it to the AI to improve.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. Have the AI fix slow or expensive queries with Query Explain</h2>

      <p>
        An AI agent runs Query Explain itself with a server client library, so all you tell it is which query is slow or
        expensive (<Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>Optimize query performance</Ext>).
      </p>

      <p>
        If you want to look yourself, run the same conditions in the Query editor on the console’s Firestore Data tab and
        open the Query Explain tab. A <code>TableScan</code> at the bottom of the execution tree means it scanned everything
        without an index. The console actually runs the query, so you pay what the query costs. With Firexport, you see the
        result as a card of read units, latency and the execution tree.
      </p>

      <h2 id="query-insights">2. Export Query Insights so the AI finds problem queries early</h2>

      <p>
        Query Explain looks only at the query you pick, but the Query Insights tab of the console’s Firestore page groups the
        queries that actually run by shape and shows, for up to 30 days, how often each ran and its average results
        returned, documents scanned and index entries scanned (<Ext href={SRC.insights}>Query Insights</Ext>). The AI picks
        the queries that scan far more than they return and adds the indexes they need.
      </p>

      <p>
        Query Insights has no documented API, so an agent can’t read it itself: the check starts when a person hands the
        data over. Copying the console’s table works too.
      </p>

      <p>
        Firexport adds an Export button right of the Query Insights date range that saves the top 100 queries as CSV or
        JSON, with the unrounded numbers and a sample of each query. It reads nothing from your database. Use it to keep
        the data past 30 days, to compare before and after an index change, or to hand it to an AI agent. Firexport is
        free in one project, the active project, and works in every project with Pro.
      </p>

      <InstallCta slug={guide.slug}>Export Query Insights to CSV or JSON and hand it to your AI agent.</InstallCta>

      <p>
        Query Insights also shows index recommendations. Open one from the query’s row and save it, and the index is created
        in the database right away. Recommendations come periodically from past queries and only propose new composite
        indexes. They never suggest changing or deleting an index you have.
      </p>

      <p>
        Query Insights shows you something only when someone opens it. Set one Cloud Monitoring alerting policy so that a
        sudden rise in scanning reaches you, on billed read units (
        <code>firestore.googleapis.com/api/billable_read_units</code>) or on documents scanned per query (
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>) (
        <Ext href={SRC.metrics}>metrics list</Ext>). You can ask the AI to create the alerting policy too.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">Sources</h2>

      <p>Checked on 2026-11-20. The Enterprise pages were all last updated on 2026-11-18.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>Index overview</Ext>: no automatic indexes
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>Optimize query performance</Ext>: the
          execution tree, TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: its columns, 30-day retention, index recommendations and their
          limits
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>Pricing examples</Ext>, <Ext href={SRC.queryPricing}>query pricing examples</Ext>
          , <Ext href={SRC.quotas}>quotas</Ext>: read units, Query Explain’s cost, 128 MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring metrics</Ext>: <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Firexport’s measurement (2026-09-24): the console’s query editor always runs in analyze mode</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'What happens when you query Firestore Enterprise without an index?',
    answer:
      'The query runs without an error. It scans the whole collection (a TableScan), you are billed read units for the bytes it scanned, and sorting happens in memory, where a query is limited to 128 MiB.',
  },
  {
    question: 'Does Firestore Enterprise create single-field indexes automatically?',
    answer:
      'No. It creates no indexes at all. Even a query with a single orderBy needs an index of its own to avoid a scan.',
  },
  {
    question: 'How do I check whether a query uses an index?',
    answer:
      'Look at the bottom node of the execution tree in Query Explain. A TableScan means no index was used; when an index is used, the node shows its ID and fields.',
  },
  {
    question: 'Are Query Insights index recommendations applied automatically?',
    answer: 'No. An index is created only when you open the recommendation and save it.',
  },
];
