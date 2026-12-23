import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to import CSV and JSON into Firestore</h1>

      <p className="lead">
        The Firebase console adds Firestore documents one at a time, with Add document, and has no button to load a
        file. Google’s own import, <code>gcloud firestore import</code>, only reads Firestore’s own export files, not
        CSV or JSON. There are three ways to get a file into a collection. Which one fits depends on the file’s size
        and where it comes from.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'A CSV or JSON file into one collection, right now',
            what: 'import it from the console’s panel view with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'A very large file, a scheduled job, or conversions of your own',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'A whole database from another project or a backup',
            what: 'managed export and import with gcloud (it doesn’t read CSV or JSON).',
            anchor: 'gcloud-import',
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
              <th>3. gcloud managed import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension, connect your Google account</td>
              <td>Node.js and Google Cloud credentials</td>
              <td>A Cloud Storage bucket and gcloud</td>
            </tr>
            <tr>
              <th scope="row">Reads</th>
              <td>CSV, JSON, JSON Lines or pasted text</td>
              <td>CSV, JSON, JSON Lines (what your code reads)</td>
              <td>Only Firestore’s own export files</td>
            </tr>
            <tr>
              <th scope="row">Field types</th>
              <td>Picked per field, with a preview</td>
              <td>What your code converts</td>
              <td>Kept from the export</td>
            </tr>
            <tr>
              <th scope="row">Existing documents</th>
              <td>Leave, replace or merge</td>
              <td>Create, set or merge</td>
              <td>Overwritten</td>
            </tr>
            <tr>
              <th scope="row">Billing enabled</th>
              <td>Not needed</td>
              <td>Not needed</td>
              <td>Required (Blaze plan)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Import from the Firebase console with Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that adds an
        import icon to Firestore’s panel view, at the right end of each collection’s <strong>Add document</strong> row.
        It writes with a Google account you connect, so there is no service account key or code to set up.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong> &gt; <strong>Data</strong> in{' '}
          <strong>Panel view</strong> and click the collection to import into.
        </li>
        <li>
          Click the import icon at the right end of the <strong>Add document</strong> row.
        </li>
        <li>
          Choose or drop a CSV, JSON or JSON Lines file, or switch to <strong>Paste text</strong> and click{' '}
          <strong>Read</strong>.
        </li>
        <li>
          Check each field’s type and where the document IDs come from, and choose what happens if a document already
          exists.
        </li>
        <li>
          The first time, the window asks you to <strong>Connect Google account</strong>: pick the account that can
          write to the project and allow access in Google’s window. Then click <strong>Import</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="Firestore’s panel view in the Firebase console, with the import icon Firexport adds at the end of the Add document row"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The import icon sits at the right end of Add document, in the collection you want to fill.</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="The import window after reading a CSV: three documents, eight fields, and a type chosen for each field"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Each column becomes a field with a suggested type. The Document ID column becomes the IDs.</figcaption>
      </figure>

      <h3 id="field-types">Field types and document IDs</h3>

      <ul>
        <li>
          CSV cells are text, and JSON has no timestamps or references. So Firexport suggests a type for each field
          from its values: String, Integer, Number (double), Boolean, Timestamp, Reference, Geopoint or Bytes (base64),
          or Don’t import. It suggests one only when every value fits, and you can change any of them.
        </li>
        <li>
          Timestamps can be ISO 8601 (<code>2026-10-01T09:30:00Z</code>), <code>2026-10-01 09:30:00</code> in your
          browser’s time zone, or milliseconds. References can be a path such as <code>users/u1</code>. Values inside
          maps and arrays keep their JSON types, so nested data belongs in JSON: a CSV column is always one top-level
          field.
        </li>
        <li>
          Document IDs come from a column you pick, from the keys of a JSON object, or are new random IDs. A{' '}
          <code>Document ID</code> column is picked for you, so a file Firexport exported imports as it is. IDs written
          as paths, like <code>/users/u1</code>, use their last segment.
        </li>
        <li>
          A preview shows the first document as it will be written, with each value’s type. Rows that can’t be written,
          such as a value that doesn’t fit its type or a repeated ID, are listed and left out before anything is sent.
        </li>
      </ul>

      <h3 id="existing-documents">When a document already exists</h3>

      <p>
        <strong>Leave it</strong>, the default, only creates new documents: rows whose ID already exists fail and are
        listed. <strong>Replace it</strong> gives the document exactly the fields in the file.{' '}
        <strong>Merge into it</strong> writes the file’s fields, inside maps too, and keeps the document’s other fields.
        New random IDs never match an existing document.
      </p>

      <figure>
        <img
          src={importRun}
          alt="The three choices for existing documents, a preview of the first document with its types, and the Import 3 documents button"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The window says where the documents go before you start.</figcaption>
      </figure>

      <p>
        Each document is one Firestore write, billed to the project. Firexport sends up to 500 writes per second and
        retries the ones that failed for a temporary reason. When every row is written, the window closes with a short
        notice; if some failed, it lists them, offers a CSV report and can resume. The writes use the connected
        account’s permissions, so Security Rules don’t apply. Your file goes from your browser straight to Google, and
        never to us. Files and pasted text can be up to 100 MB.
      </p>

      <InstallCta slug={guide.slug}>
        Import a CSV or JSON file into Firestore from the console, without a script or a service account key.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Import with an Admin SDK script</h2>

      <p>
        For a file over 100 MB, an import that runs on a schedule, or conversions of your own, a Node.js script with
        the Firebase Admin SDK writes the rows itself. The one below reads a CSV with a header row, a JSON array, a
        JSON object keyed by document ID, or JSON Lines, and writes one document per row. It needs an account that can
        write to Firestore: a project Owner or Editor, or the Cloud Datastore User role.
      </p>

      <ol>
        <li>
          Install the SDK and a CSV parser: <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>. On a server, point{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> at a service account key instead.
        </li>
        <li>
          Save the script below as <code>import-to-firestore.mjs</code>, replace <code>your-project-id</code>, set{' '}
          <code>TYPES</code> to your fields, and run <code>node import-to-firestore.mjs orders.csv orders</code>.
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          CSV cells are text: the script converts only the fields listed in <code>TYPES</code> and keeps the rest as
          strings. An empty cell becomes a missing field. JSON values keep their types, and maps and arrays are written
          as they are, except an array directly inside another array, which Firestore rejects.
        </li>
        <li>
          Every row is converted before anything is written, so a bad value stops the script with its row and field
          instead of leaving half an import.
        </li>
        <li>
          With <code>MODE</code> set to <code>&apos;create&apos;</code>, existing documents are left alone and their rows
          are listed as failed. <code>&apos;set&apos;</code> replaces them and <code>&apos;merge&apos;</code> adds the
          file’s fields. Rows without an ID get a new random ID on every run, so running the script twice duplicates
          them.
        </li>
        <li>
          <code>BulkWriter</code> batches the writes, starts at 500 per second and ramps up as Firestore’s 500/50/5
          rule allows, and retries writes that failed for a temporary reason. The collection can be a subcollection
          path, such as <code>users/u1/orders</code>. Like method 1, it bypasses Security Rules, and each document is
          one write.
        </li>
      </ul>

      <h2 id="gcloud-import">3. Copy a whole database with gcloud managed import</h2>

      <p>
        <code>gcloud firestore import</code>, also on the Import/Export page of Firestore in the Google Cloud console,
        is Firestore’s managed import. It only reads what <code>gcloud firestore export</code> wrote to a Cloud Storage
        bucket, in Firestore’s own format, not CSV or JSON. Use it to restore a backup, or to copy collections from one
        project or database to another with their types intact.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>Billing must be enabled (the Blaze plan). The import is one write per document.</li>
        <li>
          An import overwrites documents with the same ID and leaves the other documents in place. It doesn’t trigger
          Cloud Functions.
        </li>
        <li>
          Your account needs the Owner, Cloud Datastore Owner or Cloud Datastore Import Export Admin role. To import
          from another project’s bucket, the destination project’s Firestore service agent,{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code>, needs access to that bucket.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can the Firebase console import a CSV or JSON file into Firestore?',
    answer:
      'No. Firestore’s Data tab adds documents one at a time with Add document, and gcloud firestore import only reads Firestore’s own export files. Loading a CSV or JSON file takes an Admin SDK script, or a browser extension such as Firexport that adds an import to the console.',
  },
  {
    question: 'How do I import a JSON file into Firestore?',
    answer:
      'Use a JSON array of objects, one per document, or an object keyed by document ID. In Firexport, click the import icon on the collection’s Add document row and choose the file; maps and arrays keep their JSON types. With the Admin SDK, read the file and write each object with BulkWriter, as in the script above.',
  },
  {
    question: 'How do timestamps and references get imported?',
    answer:
      'CSV and JSON can’t carry Firestore types, so a timestamp in a file is just text until something converts it. Firexport converts it when you set the field’s type to Timestamp, Reference or Geopoint. In a script, convert it yourself, for example with Timestamp.fromDate(new Date(value)) or db.doc(path).',
  },
  {
    question: 'Do Security Rules apply to an import?',
    answer:
      'No. Firexport’s import, the Admin SDK and gcloud all write with the IAM permissions of an account, and Security Rules only apply to the client SDKs. Check the data, and the account, before you import.',
  },
  {
    question: 'How much does importing into Firestore cost?',
    answer:
      'Each imported document is one write, whichever method you use. On the free Spark plan that comes out of the 20,000 writes a day, and writes past it fail until the quota resets. On Blaze, writes past the free tier are billed at your database location’s rate.',
  },
];
