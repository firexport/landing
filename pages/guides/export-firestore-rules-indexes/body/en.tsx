import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to export Firestore security rules and indexes</h1>

      <p className="lead">
        The Firebase console shows your Firestore security rules in an editor and your indexes in a table, but it has
        no button to save either one as a file. The files the Firebase CLI deploys are <code>firestore.rules</code> and{' '}
        <code>firestore.indexes.json</code>. There are three ways to get them. Which one fits depends on whether you
        deploy from a project folder, and which version of the rules you need.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Rules or indexes as a file, from the console, without the CLI',
            what: 'export them from the Rules and Indexes tabs with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'A project folder you deploy from with firebase deploy',
            what: 'firebase init firestore, or firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: 'Method 2',
          },
          {
            when: 'Only the rules, once',
            what: 'copy them from the Rules tab.',
            anchor: 'copy-rules',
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
              <th>2. Firebase CLI</th>
              <th>3. Copy from the console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension</td>
              <td>Node.js and the Firebase CLI</td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">Rules</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>Pasted into a file</td>
            </tr>
            <tr>
              <th scope="row">Older versions and drafts</th>
              <td>Yes, whichever the editor shows</td>
              <td>No, the latest published rules</td>
              <td>Yes</td>
            </tr>
            <tr>
              <th scope="row">Indexes</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>No</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Export from the Firebase console with Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that adds an{' '}
        <strong>Export</strong> button to Firestore’s Rules and Indexes tabs. There is nothing to sign in to, and
        nothing is read from your database: Firexport saves what the console already shows. It is free in one project,
        the active project, and works in every project with Pro.
      </p>

      <h3 id="rules">Security rules</h3>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong> &gt; <strong>Rules</strong>.
        </li>
        <li>
          To export an older version, pick it in the list on the left. Unpublished changes in the editor are exported as
          they stand.
        </li>
        <li>
          Click <strong>Export</strong>, at the right end of the bar above the editor. Firexport saves the editor’s text
          as <code>firestore.rules</code>.
        </li>
      </ol>

      <p>
        The file holds exactly what the editor holds, byte for byte, comments and blank lines included.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="Firestore’s Rules tab in the Firebase console, with past versions on the left and the Export button Firexport adds above the rules editor"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Export sits above the editor and saves the version you picked on the left.</figcaption>
      </figure>

      <h3 id="indexes">Indexes</h3>

      <ol>
        <li>
          Open <strong>Firestore Database</strong> &gt; <strong>Indexes</strong>.
        </li>
        <li>
          Click <strong>Export</strong>, next to <strong>Add index</strong>.
        </li>
      </ol>

      <ul>
        <li>
          Firexport saves <code>firestore.indexes.json</code>: composite indexes and field overrides
          together, whichever table is showing, in the format <code>firebase firestore:indexes</code> prints. For a
          named database the file is <code>firestore.&lt;database&gt;.indexes.json</code>.
        </li>
        <li>
          One difference from the CLI’s file: a field with a TTL policy and no index exemption isn’t in it, because the
          console doesn’t load those fields.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Firestore’s Indexes tab in the Firebase console, listing composite indexes, with the Export button Firexport adds next to Add index"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Export sits next to Add index. Turning the table’s pages reads nothing from your database.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Export Firestore rules and indexes from the console, without installing the Firebase CLI.
      </InstallCta>

      <h2 id="firebase-cli">2. Download them with the Firebase CLI</h2>

      <p>
        The Firebase CLI writes both files when it sets up Firestore in a folder: <code>firebase init firestore</code>{' '}
        downloads the rules and indexes deployed to the project. For the indexes alone,{' '}
        <code>firebase firestore:indexes</code> prints <code>firestore.indexes.json</code>. Both are free and need
        Node.js.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> asks for the project and the file names, and writes a <code>firebase.json</code> that points
          at them. It downloads the latest published rules, not an older version or an unpublished draft.
        </li>
        <li>
          For a database other than <code>(default)</code>, add <code>--database &lt;id&gt;</code> to{' '}
          <code>firestore:indexes</code>. <code>init</code> asks which database to set up, but looks up the rules
          without the database’s name, so check that <code>firestore.rules</code> came from the one you meant.
        </li>
      </ul>

      <h2 id="copy-rules">3. Copy the rules from the console</h2>

      <p>
        For the current rules, once, the console is enough. Open <strong>Firestore Database</strong> &gt;{' '}
        <strong>Rules</strong>, click in the editor, select everything with Ctrl+A (⌘A on a Mac), copy it, and paste it
        into a file named <code>firestore.rules</code>. To copy an older version, pick it on the left first.
      </p>

      <p>
        Indexes have no such shortcut. The Indexes tab is a table, not text, so a file of them means writing each index
        into <code>firestore.indexes.json</code> by hand.
      </p>

      <h2 id="deploy">Deploy the files back</h2>

      <p>
        Both files go next to a <code>firebase.json</code> that names them, the one <code>firebase init firestore</code>{' '}
        writes:
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        Then run <code>firebase deploy --only firestore</code>, or <code>firestore:rules</code> or{' '}
        <code>firestore:indexes</code> for one of them.
      </p>

      <ul>
        <li>
          If the project has indexes the file doesn’t list, the CLI shows them and asks before deleting them.{' '}
          <code>--force</code> deletes them without asking. A TTL policy missing from the file isn’t deleted.
        </li>
        <li>
          Add <code>--project</code> to deploy the same rules and indexes to another project, for example from
          production to staging.
        </li>
        <li>Deployed rules take effect at once for every client, so try changes in the Firestore emulator first.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can you download Firestore security rules from the Firebase console?',
    answer:
      'Not with a button. The Rules tab shows them in an editor you can copy from, firebase init firestore downloads them into firestore.rules, and a browser extension such as Firexport adds an Export button that saves them as firestore.rules.',
  },
  {
    question: 'How do I export Firestore indexes to firestore.indexes.json?',
    answer:
      'Run firebase firestore:indexes > firestore.indexes.json with the Firebase CLI, or export the file from the Indexes tab with Firexport. Both write composite indexes and field overrides in the format firebase deploy reads.',
  },
  {
    question: 'How do I copy Firestore indexes to another project?',
    answer:
      'Export firestore.indexes.json from the first project, then run firebase deploy --only firestore:indexes --project with the other project’s ID. New indexes build in the background, and queries that need one fail until it shows as Enabled.',
  },
  {
    question: 'Can I get an older version of my Firestore rules?',
    answer:
      'Yes, from the console. The Rules tab lists past versions on the left; pick one to see it, then copy it or export it with Firexport. firebase init firestore only downloads the latest published rules.',
  },
  {
    question: 'Does exporting rules or indexes cost Firestore reads?',
    answer:
      'No. Rules and index definitions aren’t documents, so saving them reads nothing from your database, whether from the console, the CLI or Firexport.',
  },
];
