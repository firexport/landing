import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to import production Firestore data into the emulator</h1>

      <p className="lead">
        The Firestore emulator starts empty and forgets everything when it stops. Firebase’s docs cover saving and
        loading the emulator’s own data, not getting production data in. There are three ways. Load the data once, save
        it to a folder, and the emulator starts with it every time.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'A sample of a collection, on any plan',
            what: 'export it to JSON from the console with a browser extension and write it into the emulator with a short script.',
            anchor: 'firexport-json',
            method: 'Method 1',
          },
          {
            when: 'Collections with their subcollections, every type exact',
            what: 'an Admin SDK script that reads production and writes into the emulator.',
            anchor: 'admin-sdk-copy',
            method: 'Method 2',
          },
          {
            when: 'The whole database, on the Blaze plan',
            what: 'a managed export, downloaded and started with --import.',
            anchor: 'managed-export',
            method: 'Method 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport JSON + seed script</th>
              <th>2. Admin SDK copy</th>
              <th>3. Managed export + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">What you get</th>
              <td>The results of one query</td>
              <td>The collections you name, with subcollections</td>
              <td>The whole database</td>
            </tr>
            <tr>
              <th scope="row">Field types</th>
              <td>Numbers, maps and arrays kept; timestamps, geopoints and references converted by the script</td>
              <td>All kept</td>
              <td>All kept</td>
            </tr>
            <tr>
              <th scope="row">Billing enabled</th>
              <td>Not needed</td>
              <td>Not needed</td>
              <td>Required (Blaze plan)</td>
            </tr>
            <tr>
              <th scope="row">Billed reads</th>
              <td>About one per document in the results</td>
              <td>Two per document (it reads it, and lists its subcollections)</td>
              <td>One per document, plus the bucket’s storage</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        All three need the Firebase CLI and Java 21 or later: firebase-tools 15 stops with “firebase-tools no longer
        supports Java version before 21”. Writes to the emulator cost nothing; reading production does.
      </p>

      <h2 id="firexport-json">1. Export JSON with Firexport, then seed the emulator</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that adds an
        Export button to Firestore’s Query builder in the Firebase console. Export a sample of production as JSON, then
        a short Admin SDK script writes it into the emulator. Nothing needs billing or a service account key.
        Firexport is free in one project, the active project, and works in every project with Pro.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong>, switch to <strong>Query builder</strong>,
          pick the collection, add a limit or filters for the sample you want, and click <strong>Run</strong>.
        </li>
        <li>
          Open the <strong>⋮</strong> menu next to <strong>Export</strong> and choose <strong>Export to JSON</strong>.
        </li>
        <li>
          Start the emulator: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Run <code>npm install firebase-admin</code>, save the script below as <code>seed-emulator.mjs</code>, set{' '}
          <code>your-project-id</code> to the emulator’s project ID and <code>TYPES</code> to your fields, and run{' '}
          <code>node seed-emulator.mjs orders.json orders</code>.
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
        <figcaption>Export to JSON is in the ⋮ menu next to the Export button.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          The script sets <code>FIRESTORE_EMULATOR_HOST</code> before it creates the client, so it only ever writes to
          the emulator. Admin SDK writes skip Security Rules there too, and a second run overwrites the same IDs.
        </li>
        <li>
          JSON keeps numbers, booleans, null, maps and arrays. Timestamps, geopoints and references arrive as text: list
          those fields in <code>TYPES</code> (<code>settings.updatedAt</code> reaches into a map), or they stay strings.
        </li>
        <li>
          Firexport writes those values in full: ISO 8601 timestamps, full reference paths, and geopoints as latitude
          and longitude.
        </li>
        <li>
          For a subcollection, run it as a collection group and turn on <strong>Include document path</strong> in the
          menu’s <strong>Settings</strong>. Each row then has a <code>Document Path</code>, and the script writes each
          document at that path, so the collection argument can be left out.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        Export a sample of production as JSON from the console, then seed the emulator with it.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Copy from production with an Admin SDK script</h2>

      <p>
        This script reads the collections you name from production with your own credentials and writes each document
        to the same path in the emulator, subcollections included. Values keep their Firestore types: timestamps,
        geopoints, bytes and references. Your account needs read access: Owner, Editor or Cloud Datastore Viewer.
      </p>

      <ol>
        <li>
          Install the SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>
        </li>
        <li>
          Start the emulator with the same project ID: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Save the script as <code>copy-to-emulator.mjs</code>, set <code>PROJECT_ID</code>, and run{' '}
          <code>node copy-to-emulator.mjs users orders</code> in a shell without <code>FIRESTORE_EMULATOR_HOST</code>.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          It needs two apps because <code>FIRESTORE_EMULATOR_HOST</code> sends every Admin SDK client to the emulator,
          production included. So it refuses to run with the variable set, and points only its second client at{' '}
          <code>127.0.0.1:8080</code>.
        </li>
        <li>
          <code>LIMIT</code> caps each collection, at every level. Each document is a billed read, and listing its
          subcollections is one more.
        </li>
        <li>
          A document that doesn’t exist itself but has subcollections (the console shows its ID in italics) is
          skipped, along with what’s under it.
        </li>
        <li>
          To keep real users’ names and emails off your laptop, change them before writing, for example{' '}
          <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>.
        </li>
      </ul>

      <h2 id="managed-export">3. Load a managed export with --import</h2>

      <p>
        The emulator saves its data in the same format as Firestore’s managed export, and <code>--import</code> reads a
        managed export too: download it and pass its folder. It needs billing enabled (the Blaze plan), a Cloud Storage
        bucket, and the Owner role, or Cloud Datastore Import Export Admin with Storage Admin.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Pass the folder that holds the <code>.overall_export_metadata</code> file, and keep the two under the same name
          (<code>prod-export/prod-export.overall_export_metadata</code>). The CLI says “Detected non-emulator Firestore
          export”. Older answers write a <code>firebase-export-metadata.json</code> for it; that isn’t needed.
        </li>
        <li>
          Imported documents show under whatever project ID the emulator runs with, so it doesn’t have to match
          production’s.
        </li>
        <li>
          The export is billed as one read per document. Delete it from the bucket afterwards so it stops costing
          storage.
        </li>
      </ul>

      <h2 id="keep-data">Keep the data between runs</h2>

      <p>
        Once the data is in, save it to a folder and start from that folder from then on. It holds the emulator’s own
        export, so <code>--import</code> reads it directly.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> writes only when the emulator shuts down cleanly. If the process is killed, the
          changes since the start are lost.
        </li>
        <li>
          Commit the folder to give the team and CI the same data, or add it to <code>.gitignore</code> if it holds real
          users’ data.
        </li>
        <li>
          If production uses Firestore Enterprise edition, set <code>&quot;edition&quot;: &quot;enterprise&quot;</code>{' '}
          under <code>firestore</code> in <code>firebase.json</code>. The emulator log says which edition it started in;
          an older Firebase CLI, such as 15.12, ignores the setting.
        </li>
      </ul>

      <h2 id="not-showing">When the Emulator UI shows no data</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>What you see</th>
              <th>Why</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The script says it wrote the documents, but the UI is empty</td>
              <td>The emulator keeps written data per project ID, and the script used another one</td>
              <td>
                Use the ID the emulator started with (<code>firebase use</code> or <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>The documents went to production</td>
              <td>
                <code>FIRESTORE_EMULATOR_HOST</code> wasn’t set when the client was created
              </td>
              <td>
                Set it to <code>127.0.0.1:8080</code> before <code>getFirestore()</code>, as the seed script does
              </td>
            </tr>
            <tr>
              <td>A named database looks empty</td>
              <td>The UI opens the default database</td>
              <td>
                Go to <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>The data is gone after a restart</td>
              <td>The emulator keeps data only in memory</td>
              <td>
                Start it with <code>--import=./seed --export-on-exit</code>
              </td>
            </tr>
            <tr>
              <td>Your app still shows old data</td>
              <td>The client SDK’s offline cache</td>
              <td>Turn off persistence while you use the emulator</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can firebase emulators:start --import read a gcloud firestore export?',
    answer:
      'Yes, once it is on your disk. Download the export folder with gcloud storage cp and pass it to --import: the Firebase CLI finds the .overall_export_metadata file inside and loads it. Keep the folder and that file under the export’s name.',
  },
  {
    question: 'Can I load production data into the emulator without the Blaze plan?',
    answer:
      'Yes. Managed export needs billing, but two other ways don’t: an Admin SDK script that reads production and writes to the emulator, or a JSON export from the console (with Firexport, for example) that a seed script writes into the emulator. Both read production documents, which count against the free 50,000 reads a day.',
  },
  {
    question: 'How do I keep Firestore emulator data between restarts?',
    answer:
      'Start it with firebase emulators:start --import=./seed --export-on-exit. It loads the folder at start and writes the data back when you stop it with Ctrl+C. firebase emulators:export ./seed saves a running emulator at any time.',
  },
  {
    question: 'Why doesn’t the Emulator UI show the data I seeded?',
    answer:
      'Usually the project ID. The emulator keeps data written through the SDKs per project ID, and the UI shows the one the emulator started with. Initialize the Admin SDK with that same ID. If the documents went to production instead, FIRESTORE_EMULATOR_HOST wasn’t set before the client was created.',
  },
  {
    question: 'Do Security Rules apply when I seed the emulator?',
    answer:
      'No. The Admin SDK connects to the emulator as an admin, so seeding works with any rules. Your app’s requests through the client SDKs are still checked against firestore.rules.',
  },
];
