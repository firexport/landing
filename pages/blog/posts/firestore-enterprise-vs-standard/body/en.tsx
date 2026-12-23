import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors, tables
// and code blocks (the code is shared, ../code.ts). Where ko.tsx names Seoul among the regions, the translations say
// "the same regions as Standard". Prices are us-central1's; storage is the docs' GiB-hour price times 730 hours.

export default function Body() {
  return (
    <>
      <p className="lead">
        The edition you pick when you create a Firestore database, Standard or Enterprise, can’t be changed later. Now
        that the Enterprise edition’s Native mode has been generally available (GA) since April 2026, new apps are
        better off starting on Enterprise. On one condition: you look after indexes and client access yourself.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Pick the one you’re less likely to get stuck on.</strong> Standard’s limits only lift when you move
            your data; Enterprise’s problems are usually fixed by deploying an index.{' '}
            <a className="underline underline-offset-2" href="#one-way">Why</a>
          </li>
          <li>
            <strong>Same code, more queries.</strong> Realtime listeners, offline support and security rules work as
            on Standard, and Pipeline queries add search, aggregation and joins.{' '}
            <a className="underline underline-offset-2" href="#more-queries">What you gain</a>
          </li>
          <li>
            <strong>Indexed reads cost less.</strong> Reading a document of 4 KiB or less by ID costs a sixth of what
            it does on Standard. Writes get pricier the more indexes you have, and deletes always cost more.{' '}
            <a className="underline underline-offset-2" href="#pricing">Prices</a>
          </li>
          <li>
            <strong>Indexes and access are on you.</strong> A query without an index reads the whole collection without
            an error, and someone else can make that happen on purpose.{' '}
            <a className="underline underline-offset-2" href="#indexes">What to do</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Why Enterprise is the better default</h2>

      <h3 id="one-way">1. You can’t switch, so start where you’re less likely to get stuck</h3>

      <p>
        The edition is set when the database is created and never changes. Switching means moving the data to a new
        database, recreating indexes and TTL and backup settings, and shipping a new version of your app that points
        at the new database (<Ext href={SRC.migrate}>migration guide</Ext>).
      </p>

      <p>
        So start on the side you’re less likely to get stuck on. What stops you on Standard is missing features such
        as search, aggregation and joins, which you get around by migrating or restructuring. What stops you on
        Enterprise is usually a missing index, and you deploy one without touching your code or data.
      </p>

      <h3 id="more-queries">2. The same code, plus more queries</h3>

      <p>
        Enterprise’s Native mode uses the same Firebase SDKs and the same queries (Core operations) as Standard.{' '}
        <code>where()</code>, <code>orderBy()</code>, <code>onSnapshot()</code> listeners, the offline cache and
        security rules work unchanged, and it supports the local emulator, Cloud Functions (2nd gen) triggers, the same
        regions as Standard, and the Spark plan’s free usage. Sorting is the one difference: documents with the same
        sort value aren’t ordered by document ID for you, so if you paginate with cursors, add the document ID to your{' '}
        <code>orderBy</code>.
      </p>

      <p>On top of that come Pipeline queries. What you had to work around on Standard becomes a single query.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>What you want</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Full-text search</th>
              <td>Sync to an external search service (Algolia etc.)</td>
              <td>Text search</td>
            </tr>
            <tr>
              <th scope="row">Places within a radius</th>
              <td>Add a geohash field and run range queries</td>
              <td>Geospatial search</td>
            </tr>
            <tr>
              <th scope="row">Match part of a string or a regex</th>
              <td>Prefix matches only</td>
              <td>
                <code>str_contains</code>, <code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Totals per group, distinct counts</th>
              <td>Aggregate each group separately or keep counter documents</td>
              <td>
                One <code>aggregate</code> stage
              </td>
            </tr>
            <tr>
              <th scope="row">Read across collections</th>
              <td>Denormalize or read several times</td>
              <td>Subquery joins</td>
            </tr>
            <tr>
              <th scope="row">Update or delete everything that matches</th>
              <td>A script that reads, then writes in batches</td>
              <td>
                <code>update</code> and <code>delete</code> stages
              </td>
            </tr>
            <tr>
              <th scope="row">Prevent duplicate values</th>
              <td>A document keyed by the value, plus a transaction</td>
              <td>Unique index</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Text and geospatial search and bulk updates and deletes (DML) became generally available in October 2026.
        Pipelines are one-off reads, though: they have no realtime listeners or offline support, and security rules
        only understand simple Pipeline filters that compare a field with a constant. Keep on-screen lists and live
        updates on Core queries, use Pipelines for search, aggregation and reports, and run complex Pipelines on the
        server (Admin SDK, Cloud Functions).
      </p>

      <h3 id="pricing">3. Indexed reads cost less</h3>

      <p>
        Standard charges by the number of documents, Enterprise by the bytes read and written. These are us-central1’s{' '}
        <Ext href={SRC.pricing}>prices</Ext> as of November 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Reads</th>
              <td>$0.30 per million documents</td>
              <td>1 unit per 4 KiB, $0.05 per million units</td>
            </tr>
            <tr>
              <th scope="row">Writes</th>
              <td>$0.90 per million documents, index updates free</td>
              <td>1 unit per 1 KiB, $0.26 per million units, plus 1 unit per index entry</td>
            </tr>
            <tr>
              <th scope="row">Deletes</th>
              <td>$0.10 per million documents</td>
              <td>Write units (document + index entries)</td>
            </tr>
            <tr>
              <th scope="row">Realtime updates</th>
              <td>Counted as reads, $0.30 per million</td>
              <td>1 unit per 4 KiB, $0.30 per million units. Same price for documents up to 4 KiB</td>
            </tr>
            <tr>
              <th scope="row">Storage</th>
              <td>About $0.15 per GiB per month, including the automatic indexes on every field</td>
              <td>About $0.23 per GiB per month, only the indexes you create</td>
            </tr>
            <tr>
              <th scope="row">Free per day</th>
              <td>50,000 reads, 20,000 writes, 20,000 deletes</td>
              <td>50,000 read, 40,000 write and 50,000 realtime update units</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>Reads</strong>: reading a document of 4 KiB or less by ID costs a sixth on Enterprise, and the same or
          less up to 24 KiB. Queries also pay to read the index, so a query with one result costs a third, and the more
          results, the closer it gets to a sixth.
        </li>
        <li>
          <strong>Writes</strong>: creating a 1 KiB document is cheaper on Enterprise with up to 2 index entries ($0.78
          per million) and dearer from 3 ($1.04). Updates that change an indexed field cost 2 units per changed entry,
          so they get pricier sooner.
        </li>
        <li>
          <strong>Deletes</strong>: even the smallest document costs 1 unit ($0.26), so deletes always cost more than
          on Standard ($0.10).
        </li>
      </ul>

      <p>
        If your app reads far more than it writes, Enterprise is cheaper. If it writes and deletes a lot, run these
        numbers with your document sizes and index counts first.
      </p>

      <h2 id="indexes">The catch: indexes and access are on you</h2>

      <p>
        Standard only runs queries an index can serve. Every field gets an index automatically, and a query that needs a
        composite index fails with an error that links to creating it. So a query’s cost follows only the number of
        results.
      </p>

      <p>
        Enterprise creates no indexes and runs queries without them. Instead it reads the whole collection and bills for
        the bytes read, and it sorts in memory, which can hit the per-query memory limit (128 MiB). With no error,
        nothing shows while you develop against a few dozen documents; it surfaces as the data grows.
      </p>

      <p>
        Here is what a query that finds one user by username costs when it runs a million times. Documents are 2 KiB;
        the first row is Google’s <Ext href={SRC.queryPricing}>pricing example</Ext>, the second the same calculation
        with 100,000 documents.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Collection</th>
              <th>Standard (automatic index)</th>
              <th>Enterprise (with index)</th>
              <th>Enterprise (no index)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 documents</th>
              <td className="tabular-nums">$0.30</td>
              <td className="tabular-nums">$0.10</td>
              <td className="tabular-nums">$2.50</td>
            </tr>
            <tr>
              <th scope="row">100,000 documents</th>
              <td className="tabular-nums">$0.30</td>
              <td className="tabular-nums">$0.10</td>
              <td className="tabular-nums">$2,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        One index makes a 25,000-fold difference to what the same query costs (100,000 × 2 KiB ÷ 4 KiB = 50,000 units
        per query).
      </p>

      <p>
        Others can use that gap too. If clients can list a collection, anyone can add a filter on an unindexed field and
        make Firestore scan everything they’re allowed to read. Nothing matches, so <code>limit</code> doesn’t help, and
        security rules can’t block a filter added to a query. On Standard, such a query just fails.
      </p>

      <h3 id="habits">Four habits</h3>

      <ol>
        <li>
          <strong>Write the index when you write the query.</strong> For every <code>where</code> and{' '}
          <code>orderBy</code> combination on a collection that keeps growing, add an index to{' '}
          <code>firestore.indexes.json</code> and deploy it with <code>firebase deploy --only firestore:indexes</code>.
          That includes the single-field indexes Standard used to create for you. Reads by document ID need no index.
          This is the index for <code>{INDEXED_QUERY}</code>:
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Check with Query Explain before you ship.</strong> In the Firebase console, run the same query in the
          Query Editor on Firestore’s Data tab and open the Query Explain tab. If the bottom of the execution tree is{' '}
          <code>TableScan</code>, the query read the whole collection without an index.
        </li>
        <li>
          <strong>Lock down client access.</strong> Enforce <Ext href={SRC.appCheck}>App Check</Ext> to reject requests
          that don’t come from your app, and use security rules to tie list reads to an equality on an indexed field,
          such as <code>resource.data.ownerId == request.auth.uid</code>. Then a scan, if someone triggers one, stays
          within that user’s documents.
        </li>
        <li>
          <strong>Turn on Query Insights and budget alerts.</strong> Query Insights shows your frequent queries and how
          they perform, which tells you where an index is missing. On the Blaze plan, also set a Cloud Billing budget
          alert.
        </li>
      </ol>

      <p>
        How to find missing indexes in production and hand them to an AI agent is in the <Link href={guidePath('firestore-enterprise-indexes')}>Firestore Enterprise index management guide</Link>.
      </p>

      <h2 id="setup">Starting on Enterprise</h2>

      <p>
        In the Firebase console, open Firestore, click Create database, choose Enterprise and Native mode, then set an
        ID and a location. Leave Realtime Updates on, which is the default. You can change it later with{' '}
        <Ext href={SRC.gcloudUpdate}>gcloud</Ext>, but while it’s off the database can’t serve listeners. After that,
        three things differ from Standard.
      </p>

      <ol>
        <li>
          <strong>Pass the database ID in your code.</strong> An Enterprise database is one you name yourself;{' '}
          <code>(default)</code> exists only on Standard. The SDKs connect to <code>(default)</code> unless told
          otherwise.
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>Name the database and edition in firebase.json.</strong> Rules and indexes then deploy to that
          database, and the emulator starts as Enterprise. Create the database in the console first. If the database
          named there doesn’t exist, <code>firebase deploy</code> creates it, and Firebase CLI 15.12 creates it in
          MongoDB compatibility mode, which the Firebase SDKs can’t use.
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>The free tier goes to the first database you create, and only that one.</strong> If the project has a
          Standard database you don’t use, delete it before you create the Enterprise one, so the free tier goes to
          Enterprise.
        </li>
      </ol>

      <h2 id="standard">When Standard is still the better choice</h2>

      <ul>
        <li>
          <strong>Apps already running on Standard.</strong> Don’t move until you actually need Pipelines.
        </li>
        <li>
          <strong>Projects with nobody to look after queries and indexes.</strong> Standard’s refusal to run unindexed
          queries is your safety net.
        </li>
        <li>
          <strong>Apps whose clients read large public collections directly.</strong> Public lists that rules can’t
          narrow let anyone trigger a full scan.
        </li>
        <li>
          <strong>Apps that write and delete a lot, or mostly read large documents.</strong> Past the break-even points
          above, Standard is cheaper.
        </li>
        <li>
          <strong>
            When you need tools that assume the <code>(default)</code> database or Cloud Functions 1st gen.
          </strong>{' '}
          Enterprise databases are named, and 1st gen triggers don’t support them.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Firestore editions</Ext>, <Ext href={SRC.compare}>editions in Native mode compared</Ext>
          , <Ext href={SRC.overview}>Enterprise Native mode overview</Ext>: features, indexes, sorting and scans
        </li>
        <li>
          <Ext href={SRC.pricing}>Enterprise pricing</Ext>, <Ext href={SRC.queryPricing}>query pricing examples</Ext>,{' '}
          <Ext href={SRC.writePricing}>write and delete pricing examples</Ext>,{' '}
          <Ext href={SRC.firebasePricing}>Firebase pricing</Ext>: prices and free usage
        </li>
        <li>
          <Ext href={SRC.migrate}>Migrate from Standard to Enterprise</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>Firestore release notes</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Get started with Enterprise</Ext>, <Ext href={SRC.databases}>manage databases</Ext>
          , <Ext href={SRC.restDatabases}>database settings (REST)</Ext>,{' '}
          <Ext href={SRC.gcloudUpdate}>changing database settings (gcloud)</Ext>,{' '}
          <Ext href={SRC.locations}>locations</Ext>, <Ext href={SRC.quotas}>quotas and free usage</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Enterprise indexes</Ext>, <Ext href={SRC.indexesJson}>index JSON format</Ext>,{' '}
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Security rules for Pipelines</Ext>, <Ext href={SRC.appCheck}>App Check</Ext>,{' '}
          <Ext href={SRC.functions}>Cloud Functions triggers</Ext>, <Ext href={SRC.emulator}>emulator</Ext>
        </li>
      </ul>
    </>
  );
}
