import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to rename a Firestore document (change its ID)</h1>

      <p className="lead">
        Firestore can’t rename a document. A document’s ID is part of its path, and neither the Firebase console nor the
        SDKs have a way to change it. Renaming means creating the document again under the new ID and deleting the old
        one, together with everything in its subcollections, which deleting a document doesn’t touch. There are three
        ways to do it, depending on how much sits under the document.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'One document, with its subcollections, right now',
            what: 'change the ID from the console’s panel view with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'More than 250 documents under it, or many documents to rename',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'A small document with no subcollections, and nothing to install',
            what: 'copy it by hand in the console.',
            anchor: 'by-hand',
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
              <th>3. By hand in the console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension, connect your Google account</td>
              <td>Node.js and Google Cloud credentials</td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">Subcollections</th>
              <td>Moved, at every depth</td>
              <td>Moved, at every depth</td>
              <td>Left behind</td>
            </tr>
            <tr>
              <th scope="row">Field values</th>
              <td>Kept exactly</td>
              <td>Kept, except a double like 2.0, which becomes an integer</td>
              <td>Typed again</td>
            </tr>
            <tr>
              <th scope="row">All or nothing</th>
              <td>Yes, one write</td>
              <td>Yes, in one batch (up to 10 MiB)</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Size</th>
              <td>Up to 250 documents</td>
              <td>No limit</td>
              <td>A few fields</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Change the ID from the Firebase console with Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that adds{' '}
        <strong>Change document ID</strong> to the ⋮ menu of each document in Firestore’s panel view. It moves the
        document and everything in its subcollections to the new ID in a single write, so all of it happens or none of
        it. It writes with a Google account you connect, so there is no service account key or code to set up.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong> &gt; <strong>Data</strong> in{' '}
          <strong>Panel view</strong> and click the collection that holds the document.
        </li>
        <li>
          Hover the document in the list and click the ⋮ that appears to the left of its ID, then{' '}
          <strong>Change document ID</strong>.
        </li>
        <li>
          The first time, the window asks you to <strong>Connect Google account</strong>: pick the account signed in to
          the console and allow access in Google’s window.
        </li>
        <li>
          Type the <strong>New document ID</strong> and click <strong>Change ID</strong>. A document without
          subcollections moves right away.
        </li>
        <li>
          If it has subcollections, Firexport reads them first and shows how many documents will move, how many writes
          that takes and how many reads it took to check. Click <strong>Move</strong>. The console then opens the
          document under its new ID.
        </li>
      </ol>

      <h3 id="what-firexport-checks">What stops a move</h3>

      <ul>
        <li>
          A document already at the new ID, or under it. Firexport never overwrites: the write is refused and nothing
          changes.
        </li>
        <li>
          A change to any of the documents after Firexport read them. The old content would otherwise land under the
          new ID while the new content was deleted, so nothing is written and you can try again.
        </li>
        <li>
          More than 250 documents, or more than one write can carry (10 MiB). Firexport stops before writing anything;
          use method 2.
        </li>
        <li>
          An ID Firestore doesn’t allow: one that contains <code>/</code>, is just <code>.</code> or{' '}
          <code>..</code>, starts and ends with <code>__</code>, or is over 1,500 bytes. Spaces at either end are part of the ID, so the box
          keeps them.
        </li>
      </ul>

      <p>
        Every field keeps its exact value and type, because Firexport writes what it read from Firestore instead of
        what the console shows. The writes use the connected account’s permissions, so Security Rules don’t apply. The
        documents go from your browser straight to Google, and never to us. Change document ID is free in one project,
        the active project, and in every project with Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Change a Firestore document’s ID from the console, with its subcollections, in one write.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Move it with an Admin SDK script</h2>

      <p>
        For a document with more than 250 documents under it, or for renaming many documents, a Node.js script with
        the Firebase Admin SDK does the same move. The one below reads the document and every subcollection under it,
        then creates each one at the new path and deletes the old ones. The new path can be in another collection too,
        so the same script moves a document. It needs an account that can write to Firestore: a project Owner or
        Editor, or the Cloud Datastore User role.
      </p>

      <ol>
        <li>
          Install the SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>. On a server, point{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> at a service account key instead.
        </li>
        <li>
          Save the script below as <code>rename-document.mjs</code>, replace <code>your-project-id</code>, and run{' '}
          <code>node rename-document.mjs users/alice users/alice-smith</code>.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> also returns a place that has subcollections but no fields of its own, the
          italic IDs in the console, so the script reaches the documents under it. The place itself isn’t copied: it
          appears at the new path once its subcollections do.
        </li>
        <li>
          With <code>ONE_BATCH</code> on, every create and delete goes in one batch. If a document already exists at
          the new path, or one changed after the script read it, Firestore rejects the batch and nothing is written.
        </li>
        <li>
          A batch can carry up to 10 MiB. For a bigger tree, set <code>ONE_BATCH</code> to <code>false</code>: the
          script copies everything with <code>BulkWriter</code> and deletes the old documents only if every copy was
          written. That isn’t all or nothing, so don’t write to those documents while it runs.
        </li>
        <li>
          Like method 1, it bypasses Security Rules. Timestamps, references, geopoints and bytes keep their types, and{' '}
          <code>useBigInt</code> keeps integers past 2<sup>53</sup> exact. One thing the Admin SDK can’t keep: a double
          with no fraction, such as <code>2.0</code>, is read as a plain number and written back as the integer{' '}
          <code>2</code>.
        </li>
      </ul>

      <h2 id="by-hand">3. Copy it by hand in the console</h2>

      <p>
        For a document with a few fields and no subcollections, the console alone will do. It takes two writes that
        aren’t tied together, and you type every value again.
      </p>

      <ol>
        <li>Open the document and note each field’s name, type and value.</li>
        <li>
          In the same collection, click <strong>Add document</strong>, enter the new ID in{' '}
          <strong>Document ID</strong>, and add the same fields with the same types. Click <strong>Save</strong>.
        </li>
        <li>
          Check the new document, then open the ⋮ menu on the old one and click <strong>Delete document</strong>.
        </li>
      </ol>

      <p>
        Watch the types as you go: a number typed into a string field stays a string, and a timestamp has to be entered
        again with the timestamp type. Subcollections don’t come along. Each one would have to be copied the same way, a
        document at a time.
      </p>

      <h2 id="what-changes">What a new ID changes</h2>

      <p>Whichever way you move it, the document under the new ID is a new document. A few things follow from that.</p>

      <ul>
        <li>
          <strong>Creation time.</strong> Each moved document gets a new create and update time.
        </li>
        <li>
          <strong>References.</strong> Reference fields in other documents still point to the old path, and so do IDs
          stored as strings, such as an <code>ownerId</code>. Update them yourself.
        </li>
        <li>
          <strong>Cloud Functions and listeners.</strong> Each moved document fires the create and delete triggers,
          and apps listening to the collection see one document removed and another added.
        </li>
        <li>
          <strong>Cost.</strong> Each moved document is one write and one delete on the bill, plus the reads to find and
          read it.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can you rename a document in Firestore?',
    answer:
      'Not directly. Firestore has no rename operation, and a document’s ID can’t change once it is created. To rename one, create a document with the new ID and the same data, then delete the old one. Firexport’s Change document ID and the Admin SDK script above do both in one write.',
  },
  {
    question: 'Does renaming a document move its subcollections?',
    answer:
      'Only if you move them too. Subcollections belong to the document’s path, not its data, so copying the fields leaves them behind, and deleting the old document doesn’t delete them either. Firexport and the script above move every subcollection at every depth with the document.',
  },
  {
    question: 'Can I rename a collection in Firestore?',
    answer:
      'No. A collection exists only through the documents in it, so renaming one means moving every document to the new collection name. Neither the console nor Firexport does that in one step; a script that runs the move above for each document does.',
  },
  {
    question: 'What happens to references to the old document?',
    answer:
      'They keep pointing to the old path, which no longer exists after the move. Firestore doesn’t update reference fields or IDs stored in other documents, so find and update them after you rename.',
  },
  {
    question: 'How much does renaming a Firestore document cost?',
    answer:
      'Each moved document is one write and one delete, plus the reads to find it and its subcollections. Firexport shows the number before you press Move. On the free Spark plan that comes out of the daily 20,000 writes and 20,000 deletes.',
  },
];
