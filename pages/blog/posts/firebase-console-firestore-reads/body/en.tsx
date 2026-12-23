import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors and
// tables. ko.tsx's header says where each number was measured.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Looking at data in the Firebase console costs Firestore reads. They are billed like your app’s reads, and the bill
        can’t tell the two apart. We counted the requests the console makes and matched them against Cloud Monitoring.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>The Panel view reads every document twice.</strong> One click on a large collection is 608 reads.{' '}
            <a className="underline underline-offset-2" href="#panel">
              Panel view
            </a>
          </li>
          <li>
            <strong>The Query builder reads twice per result.</strong> Opening it adds 52, so 66 results cost 184.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              Query builder
            </a>
          </li>
          <li>
            <strong>Open tabs keep reading.</strong> 1 read each time a document in the Panel view changes.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              Open tabs
            </a>
          </li>
          <li>
            <strong>The Usage tab counts differently from billing.</strong> The bill is what counts.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              Differences
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">Reads per action</h2>

      <p>Standard edition, by the billing rules.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Action</th>
              <th>Reads</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Open the Data tab</th>
              <td>1 (top-level collection list)</td>
            </tr>
            <tr>
              <th scope="row">Open a collection in the Panel view</th>
              <td>documents × 2 + 8 (up to 300)</td>
            </tr>
            <tr>
              <th scope="row">Scroll the list to the next 300</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">Open a document</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">Open the Query builder</th>
              <td>Up to 52, plus the first run</td>
            </tr>
            <tr>
              <th scope="row">Run a Query builder query</th>
              <td>2 per result</td>
            </tr>
            <tr>
              <th scope="row">A query with no results</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">An aggregation such as COUNT</th>
              <td>1 per 1,000 index entries</td>
            </tr>
            <tr>
              <th scope="row">Keep the Panel view open</th>
              <td>1 each time a document on screen is added or changed</td>
            </tr>
            <tr>
              <th scope="row">Reload</th>
              <td>Everything on screen again</td>
            </tr>
            <tr>
              <th scope="row">Rules, Indexes and Usage tabs</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">Panel view: every document twice</h2>

      <p>Open a collection in the Panel view and the console gets the same documents twice.</p>

      <ol>
        <li>
          <strong>The document ID list.</strong> IDs only, no fields, but still 1 read per document. 300 at a time.
        </li>
        <li>
          <strong>A realtime query over the same range.</strong> The listed documents again, with their fields, and the
          console keeps watching them. Another read per document.
        </li>
      </ol>

      <p>
        On top of that come the first document, which opens on its own (2), and queries the console opens and closes right away (6): +8.
      </p>

      <ul>
        <li>
          <strong>A 23-document collection</strong>: 54.
        </li>
        <li>
          <strong>A collection over 300 documents</strong>: 608 for one click. Another 600 each time you scroll to the next
          300.
        </li>
        <li>
          <strong>Scrolling through 10,000 documents</strong>: about 20,000, or 40% of the free 50,000 reads a day.
        </li>
        <li>
          <strong>Each document you open costs 2</strong>: 1 for the document, 1 to check whether it has subcollections.
        </li>
      </ul>

      <h2 id="query-builder">Query builder: two reads per result</h2>

      <p>Each time the Query builder runs a query, it reads two things.</p>

      <ul>
        <li>
          <strong>All results</strong>: 1 per result.
        </li>
        <li>
          <strong>A subcollection check per result row</strong>: 1 per row. 120 results, 120 checks.
        </li>
      </ul>

      <p>Opening it adds 52.</p>

      <ul>
        <li>
          <strong>The collection’s first 50 documents</strong>: 50 in document ID order, whatever the query, then closed right
          away. 50.
        </li>
        <li>
          <strong>Two collection lists</strong>: the top-level collections and the collection picker. 2.
        </li>
      </ul>

      <p>
        And the query in the URL, or the last one you used, runs right away. Just switching from the Panel view does it.
      </p>

      <p>
        Opening a 66-result query in a new tab costs 52 + 66 × 2 = 184; running it again, 132. Even a 3-result query costs
        58 to open. Of the 184, the read count on the Query Explain tab covers only the results (66).
      </p>

      <p>If you only need a number, COUNT is far cheaper: 1 read per 1,000 index entries, so counting 10,000 is 10.</p>

      <h2 id="open-tabs">Open tabs keep reading</h2>

      <ul>
        <li>
          As long as a Firestore page is open, the console watches the Panel view’s documents in real time. It doesn’t
          watch Query builder results.
        </li>
        <li>A watched document added or changed: 1. Changed and dropped from the results: also 1. Deleted: 0.</li>
        <li>One document that changes every second, left on screen, is 86,400 reads or more a day: past the free quota on its own.</li>
        <li>A reload gets every query on screen again from scratch.</li>
        <li>A dropped and restored connection (laptop lid, network switch) can be billed as new queries too.</li>
      </ul>

      <h2 id="dashboard">The Usage tab counts differently from billing</h2>

      <p>Firestore’s Usage tab and Cloud Monitoring count reads differently from billing. When they differ, the bill wins.</p>

      <ul>
        <li>
          <strong>Collection ID lists</strong>: the dashboard counts 1 per ID returned, billing 1 per request. So a
          subcollection check that finds none is 0 on the dashboard and 1 on the bill.
        </li>
        <li>
          <strong>Queries with no results</strong>: 0 on the dashboard, 1 on the bill.
        </li>
        <li>
          <strong>Example</strong>: the 66-result query above is 170 on the dashboard (measured) and 184 by the billing
          rules.
        </li>
      </ul>

      <h2 id="enterprise">Enterprise edition</h2>

      <ul>
        <li>Reads are counted by the size of the data read, not by documents (read units of 4 KiB).</li>
        <li>
          The Query Editor writes each run’s exact read units on its Query Explain tab. A run that read 100 documents
          (11.63 KiB) was 3 read units.
        </li>
      </ul>

      <h2 id="reduce">How to read less</h2>

      <ol>
        <li>
          <strong>Close the tab when you’re done.</strong> The more often a collection changes, the more it matters.
        </li>
        <li>
          <strong>Look at large collections in the Query builder with a small LIMIT.</strong> The Panel view costs 608 for
          one click; a LIMIT 10 query costs 72 to open, 20 to run again, and nothing while it stays open.
        </li>
        <li>
          <strong>Count with COUNT.</strong> It’s thousands of times cheaper than scrolling to the end.
        </li>
        <li>
          <strong>Check a query’s cost on the Query Explain tab.</strong> Each run shows the reads for its results.
        </li>
      </ol>

      <h2 id="method">How we measured</h2>

      <p>
        On a test project (Standard, Chrome), we intercepted and counted the requests the console sends and receives. On
        September 26 and October 20, 2026, we matched them against Cloud Monitoring’s <code>document/read_ops_count</code>{' '}
        for the same minute, and on December 11 and 12 we checked again in today’s console. We counted with{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        , which counts each console tab by the rules in this post (free).
      </p>

      <ul>
        <li>
          The documents in the browser’s Network tab are not the reads. When the server resynced its results (RESET) and
          sent the same documents again, they were not billed.
        </li>
        <li>The console changes without notice. Its Query builder requests changed between September and October.</li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>Manage data in the console</Ext>,{' '}
          <Ext href={SRC.billingFaq}>console usage in the billing FAQ</Ext>: console reads are billed, the bill can’t separate
          console and app traffic, and the console uses realtime queries while the page is open.
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore pricing</Ext>: realtime updates, disconnected listeners, the 1-read minimum,
          aggregations, free quota. <Ext href={SRC.otherQueries}>Queries other than document reads</Ext>: a collection ID
          list is 1 read per request.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>Monitor usage</Ext>: how the usage dashboard differs from billing.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>, <Ext href={SRC.enterprisePricing}>Enterprise pricing</Ext>.
        </li>
      </ul>
    </>
  );
}
