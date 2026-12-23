import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to export Firestore data to JSON</h1>

      <p className="lead">
        Realtime Database has an Export JSON button in the Firebase console. Firestore doesn’t. There are
        three practical ways to get Firestore documents out as JSON, from the results of one query to a
        whole collection with its subcollections.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'The results of one query, right now',
            what: 'run it in the console’s Query builder and export it with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'A collection with its subcollections, or a repeatable export',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'Every document in a large collection, or you already use BigQuery',
            what: 'managed export with gcloud, then BigQuery to JSON.',
            anchor: 'gcloud-bigquery',
            method: 'Method 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Console + extension</th>
              <th>2. Admin SDK script</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension</td>
              <td>Node.js and Google Cloud credentials</td>
              <td>Cloud Storage bucket and BigQuery dataset</td>
            </tr>
            <tr>
              <th scope="row">Billing enabled</th>
              <td>Not needed</td>
              <td>Not needed</td>
              <td>Required (Blaze plan)</td>
            </tr>
            <tr>
              <th scope="row">File</th>
              <td>One JSON array</td>
              <td>One JSON array</td>
              <td>Newline-delimited JSON, one document per line</td>
            </tr>
            <tr>
              <th scope="row">Subcollections</th>
              <td>Separately, as a collection group query</td>
              <td>Nested under each document (optional)</td>
              <td>Separately, one table per collection ID</td>
            </tr>
            <tr>
              <th scope="row">Timestamps</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery timestamp text</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Export from the Firebase console with Firexport</h2>

      <p>
        The Firestore page in the Firebase console has a <strong>Query builder</strong> that runs a query
        and shows the results in a table, but nothing to download them with.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension
        that adds an Export button next to those results.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong> and switch from{' '}
          <strong>Panel view</strong> to <strong>Query builder</strong> (top right of the Data tab).
        </li>
        <li>
          Pick the collection under <strong>Query scope</strong> and <strong>Path</strong>, add filters or
          a limit if you want, and click <strong>Run</strong>.
        </li>
        <li>
          Open the <strong>⋮</strong> menu next to the <strong>Export</strong> button and choose{' '}
          <strong>Export to JSON</strong>. Firexport goes through every page of the results and downloads
          one JSON file. (The Export button itself saves CSV.)
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="The Firestore Query builder in the Firebase console, with the Export button Firexport adds above the query results"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The Export button and its ⋮ menu sit above the Query builder results.</figcaption>
      </figure>

      <p>
        The file is one JSON array with an object per document: a <code>Document ID</code> key, then the
        document’s fields. Numbers, booleans and null keep their JSON types, and maps and arrays come out
        nested, in full even where the console cuts them off with “…”. Timestamps, geopoints and references,
        which the console only shows as text, are restored from the data the console has already loaded:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        There is no service account key and no billing to set up: it works in the console session you’re
        already signed in to, and the file is built in your browser. It runs in Chrome and other
        Chromium-based browsers. Firexport is free in one project, the active project, and works in every
        project with Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Export your next Firestore query as JSON from the console, without a script or a service account key.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Export with an Admin SDK script</h2>

      <p>
        A short Node.js script with the Firebase Admin SDK can export a whole collection, and it can walk
        into subcollections, which neither of the other methods does. It needs an account that can read
        Firestore: a project Owner or Editor, or the Cloud Datastore Viewer role.
      </p>

      <ol>
        <li>
          Install the SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>. On a
          server, point <code>GOOGLE_APPLICATION_CREDENTIALS</code> at a service account key instead.
        </li>
        <li>
          Save the script below as <code>export-to-json.mjs</code>, replace{' '}
          <code>your-project-id</code>, and run <code>node export-to-json.mjs users</code>. Add{' '}
          <code>--subcollections</code> to include each document’s subcollections.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          With <code>--subcollections</code>, each document that has subcollections gets a{' '}
          <code>__collections__</code> key holding them, nested as deep as they go. Finding them takes one
          extra request per document, so large collections take longer.
        </li>
        <li>
          Subcollections under a document that doesn’t exist itself (the console shows its ID in italics)
          are not reached from the parent collection. Export those by collection group.
        </li>
        <li>
          The script holds everything in memory before it writes the file. For millions of documents, use
          method 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Export with gcloud and BigQuery</h2>

      <p>
        Firestore’s managed export writes a backup to Cloud Storage in Firestore’s own format, not JSON.
        BigQuery can load that format and write it back out as JSON. This is the route for large
        collections, but it needs billing enabled (the Blaze plan) and permission to run exports and write
        to the bucket. Google’s{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import" target="_blank" rel="noopener noreferrer">
          export and import docs
        </a>{' '}
        list the roles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          The file is newline-delimited JSON: one document per line, not one array. To turn it into an
          array, run <code>jq -s . users.json &gt; users-array.json</code>.
        </li>
        <li>
          Maps and arrays stay nested. Each line also has a <code>__key__</code> object from the export,
          which holds the document ID.
        </li>
        <li>
          BigQuery writes at most 1 GB per file. For more, use a wildcard such as{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code>.
        </li>
        <li>
          The export is billed as one document read per document. Delete the export folder when you’re
          done so it stops using Cloud Storage.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can the Firebase console export Firestore data to JSON?',
    answer:
      'No. Realtime Database has Export JSON in its data viewer’s menu, but Firestore’s Data tab has no download. The managed export (the Import/Export page in the Google Cloud console, or gcloud firestore export) writes a backup in Firestore’s own format to Cloud Storage, not JSON.',
  },
  {
    question: 'Why does the Firestore REST API return values like {"stringValue": "..."}?',
    answer:
      'The REST API wraps every field in its type: stringValue, integerValue, timestampValue, mapValue and so on. It is JSON, but not the shape of your documents. The Admin SDK (method 2) unwraps those types for you.',
  },
  {
    question: 'Can I import the JSON back into Firestore?',
    answer:
      'Not directly. gcloud firestore import only reads managed exports, and none of these JSON files are one. To load a JSON file, write it back with a script (the Admin SDK’s BulkWriter handles large batches). If restoring data is the goal, use the managed export and import instead of JSON.',
  },
  {
    question: 'Does exporting Firestore data cost money?',
    answer:
      'Every method reads each exported document at least once, and Firestore bills those as document reads. Within the daily free quota that costs nothing. The managed export also needs billing enabled on the project, and its files take up Cloud Storage until you delete them.',
  },
];
