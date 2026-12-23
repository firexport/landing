import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to export Firestore data to CSV</h1>

      <p className="lead">
        The Firebase console shows your Firestore data, but it has no button to download it as CSV.
        There are three practical ways to get a CSV file out of Firestore. Which one fits depends on how
        much data you have and how much setup you want to do.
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
            when: 'A repeatable export, or columns shaped your way',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'Every document in a large collection, or you already use BigQuery',
            what: 'managed export with gcloud, then BigQuery to CSV.',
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
              <th scope="row">Exports</th>
              <td>One Query builder query, with its filters, order and limit</td>
              <td>Whatever your code queries</td>
              <td>Whole collections</td>
            </tr>
            <tr>
              <th scope="row">Timestamps</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">Maps and arrays</th>
              <td>JSON in one cell</td>
              <td>JSON in one cell</td>
              <td>JSON in one cell, after a flattening query</td>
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
          Click <strong>Export</strong> above the results. Firexport goes through every page of the
          results and downloads one CSV file. For JSON, open the <strong>⋮</strong> menu next to the
          button and choose <strong>Export to JSON</strong>.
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
        <figcaption>The Export button sits above the Query builder results.</figcaption>
      </figure>

      <p>What ends up in the file:</p>
      <ul>
        <li>A Document ID column, then one column per field, as the console’s table shows them.</li>
        <li>
          Values as Firestore stores them, not as the console displays them: ISO 8601 timestamps, full
          reference paths, geopoints and untruncated maps and arrays, restored from the data the console has
          already loaded.
        </li>
      </ul>

      <p>
        There is no service account key and no billing to set up: it works in the console session you’re
        already signed in to, and the file is built in your browser. It exports one query at a time, so a
        subcollection comes along only if you query it as a collection group. It runs in Chrome and other
        Chromium-based browsers. Firexport is free in one project, the active project, and works in every
        project with Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Export your next Firestore query from the console, without a script or a service account key.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Export with an Admin SDK script</h2>

      <p>
        If you’d rather not use an extension, or the export has to run on a schedule, a short Node.js
        script with the Firebase Admin SDK does the job. It needs an account that can read Firestore:
        a project Owner or Editor, or the Cloud Datastore Viewer role.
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
          Save the script below as <code>export-to-csv.mjs</code>, replace{' '}
          <code>your-project-id</code>, and run <code>node export-to-csv.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          To export a subcollection across all parents, change <code>db.collection</code> to{' '}
          <code>db.collectionGroup</code>.
        </li>
        <li>
          The script holds every row in memory before it writes the file. For millions of documents, use
          method 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Export with gcloud and BigQuery</h2>

      <p>
        Firestore’s managed export writes a backup to Cloud Storage in Firestore’s own format, not CSV.
        BigQuery can load that format and write CSV. This is the route for large collections, but it needs
        billing enabled (the Blaze plan) and permission to run exports and write to the bucket. Google’s{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import" target="_blank" rel="noopener noreferrer">
          export and import docs
        </a>{' '}
        list the roles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery can’t write nested columns to CSV, and every table loaded from a Firestore export has one:{' '}
        <code>__key__</code>, which holds the document ID. So make a flat copy with a query first, turning
        maps and arrays into JSON text, and extract that.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery writes at most 1 GB per file. For more, use a wildcard such as{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code>.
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
    question: 'Can the Firebase console export Firestore data to CSV?',
    answer:
      'No. The Firestore page in the Firebase console has no download button. The managed export (the Import/Export page in the Google Cloud console, or gcloud firestore export) writes a backup in Firestore’s own format to Cloud Storage. It is meant for restoring data, not for opening in a spreadsheet.',
  },
  {
    question: 'Does exporting Firestore data cost money?',
    answer:
      'Every method reads each exported document at least once, and Firestore bills those as document reads. Within the daily free quota that costs nothing. The managed export also needs billing enabled on the project, and its files take up Cloud Storage until you delete them.',
  },
  {
    question: 'How do I export a subcollection?',
    answer:
      'Query it as a collection group. In the console, pick Collection group as the Query scope in the Query builder. In a script, use db.collectionGroup() instead of db.collection(). With gcloud, pass the subcollection’s ID to --collection-ids.',
  },
  {
    question: 'Can I export to JSON instead?',
    answer:
      'Yes. Firexport’s Export menu has Export to JSON. A script can write JSON.stringify(rows) instead of CSV. From BigQuery, bq extract --destination_format=NEWLINE_DELIMITED_JSON keeps maps and arrays nested.',
  },
];
