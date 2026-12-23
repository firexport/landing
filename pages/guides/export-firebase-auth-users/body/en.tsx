import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to export Firebase Authentication users</h1>

      <p className="lead">
        The Users tab of Firebase Authentication lists every account in your project, but it can’t download
        them: its only menu holds the password hash parameters. There are three ways to get your users out as a
        file. Which one fits depends on what the file is for: a list to read, share or mail, or a move to
        another project.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'A user list for a spreadsheet, right now',
            what: 'export it from the Users tab with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'Moving users to another project, passwords included',
            what: 'firebase auth:export, then firebase auth:import.',
            anchor: 'firebase-cli',
            method: 'Method 2',
          },
          {
            when: 'An export on a schedule, or columns of your own',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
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
              <th>3. Admin SDK script</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension</td>
              <td>Node.js and the Firebase CLI</td>
              <td>Node.js and Google Cloud credentials</td>
            </tr>
            <tr>
              <th scope="row">Formats</th>
              <td>CSV with a header row, or JSON</td>
              <td>CSV without a header row, or JSON</td>
              <td>CSV with a header row (or what your code writes)</td>
            </tr>
            <tr>
              <th scope="row">Times</th>
              <td>ISO 8601</td>
              <td>Epoch milliseconds</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">Custom claims</th>
              <td>Included</td>
              <td>Included</td>
              <td>Included</td>
            </tr>
            <tr>
              <th scope="row">Password hashes</th>
              <td>Never read</td>
              <td>Included (Editor or Owner role)</td>
              <td>Left out</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Export from the Firebase console with Firexport</h2>

      <p>
        In the Firebase console, <strong>Authentication</strong> &gt; <strong>Users</strong> shows your users
        in a table, one page at a time, with nothing to download them with.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that
        adds an Export button to that table.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Authentication</strong> and the <strong>Users</strong> tab.
        </li>
        <li>
          Click <strong>Export</strong>, right of <strong>Add user</strong>. Firexport goes through every page
          of the table and downloads one CSV file. For JSON, open the <strong>⋮</strong> menu next to the
          button and choose <strong>Export to JSON</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="The Users tab of Firebase Authentication, with the Export button Firexport adds next to Add user and its menu open"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Export sits right of Add user. Its menu has CSV and JSON.</figcaption>
      </figure>

      <p>What ends up in the file:</p>
      <ul>
        <li>
          Each user’s full record, under the Admin SDK’s names:{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>, <code>phoneNumber</code>,{' '}
          <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code>, and the creation, sign-in and token times in ISO 8601 (UTC).
        </li>
        <li>The column names are English whatever language the console is in, so every export has the same columns.</li>
      </ul>

      <p>
        Password hashes are never read, and your users’ data stays in your browser: the file is built there,
        and it goes nowhere but your downloads. There is no service account key and no CLI to set up, because
        it works in the console session you’re already signed in to. It runs in Chrome and other
        Chromium-based browsers. Firexport is free in one project, the active project, and works in every
        project with Pro.
      </p>

      <h3 id="user-details">One user at a time</h3>

      <p>
        To check a single user, hover over their row. An info icon at the start of the row’s actions opens a
        card with the whole record: display name, email verification, providers, sign-in and token times,
        custom claims and second factors. The copy icon on the card puts the user on the clipboard as JSON.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="A user’s details card next to the Users table, with providers, sign-in times, custom claims and a second factor"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The card shows what the Users table leaves out.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Export your Firebase users from the console, without the CLI or a service account key.
      </InstallCta>

      <h2 id="firebase-cli">2. Export with the Firebase CLI</h2>

      <p>
        The Firebase CLI’s <code>auth:export</code> command downloads every account in a project to one file.
        It is made for moving users to another project with <code>auth:import</code>, so it includes password
        hashes and salts. That also makes the file a credential: keep it out of shared drives and email. The
        hash and salt fields need an account with the Editor or Owner role on the project.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          The file name picks the format: <code>users.json</code> or <code>users.csv</code>.
        </li>
        <li>
          The CSV has no header row. Its columns come in a fixed order: UID, email, email verified, password
          hash, salt, name and photo URL, four columns each for Google, Facebook, Twitter and GitHub, then
          creation time, last sign-in time, phone number and a few more. Google’s{' '}
          <a href="https://firebase.google.com/docs/cli/auth" target="_blank" rel="noopener noreferrer">
            auth:export reference
          </a>{' '}
          lists them. Times are epoch milliseconds.
        </li>
        <li>
          The JSON keeps the API’s own names: <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code>, and <code>customAttributes</code> for
          custom claims (a JSON string).
        </li>
        <li>
          Only passwords hashed with Firebase’s scrypt are exported. Users imported with another algorithm who
          haven’t signed in since come out with empty hash and salt fields.
        </li>
      </ul>

      <p>
        To move the users, import the file into the other project with the old project’s hash parameters
        (Authentication &gt; Users &gt; <strong>⋮</strong> &gt; <strong>Password hash parameters</strong>). The
        users keep their UIDs and can sign in with the same password.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Export with an Admin SDK script</h2>

      <p>
        For columns of your own, or an export that runs on a schedule, a short Node.js script with the Firebase
        Admin SDK lists every user and writes a CSV with a header row. It needs an account that can read users:
        a project Owner or Editor, or the Firebase Authentication Viewer role.
      </p>

      <ol>
        <li>
          Install the SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>. On a server,
          point <code>GOOGLE_APPLICATION_CREDENTIALS</code> at a service account key instead.
        </li>
        <li>
          Save the script below as <code>export-users.mjs</code>, replace <code>your-project-id</code>, and
          run <code>node export-users.mjs</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          If a call fails because the API “requires a quota project”, run{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> and try again.
        </li>
        <li>
          <code>listUsers</code> returns users in UID order, not by sign-up date. Sort the rows if you need
          that order.
        </li>
        <li>
          The SDK returns password hashes only to an account with the{' '}
          <code>firebaseauth.configs.getHashConfig</code> permission, and the script leaves them out either way.
          To move users with their passwords, use method 2.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can the Firebase console export Authentication users?',
    answer:
      'No. The Users tab has a search box, Add user, a refresh button and a menu whose only item is Password hash parameters. Getting users into a file takes the Firebase CLI (firebase auth:export), the Admin SDK, or a browser extension that adds an Export button to that tab.',
  },
  {
    question: 'How do I get a list of all user emails from Firebase?',
    answer:
      'Export the users and keep the email column. In an Admin SDK script, collect user.email from listUsers.',
  },
  {
    question: 'Does the export include users’ passwords?',
    answer:
      'No method gives plain-text passwords, because Firebase never stores them. firebase auth:export includes the password hashes and salts, which firebase auth:import uses to move users with working passwords. Firexport never reads hashes, and the Admin SDK returns them only with an extra permission.',
  },
  {
    question: 'How do I move users to another Firebase project?',
    answer:
      'Run firebase auth:export users.json on the old project, then firebase auth:import users.json on the new one with --hash-algo=SCRYPT and the hash key, salt separator, rounds and memory cost from the old project’s Password hash parameters. A file without hashes, from Firexport or a script, would leave every password user to reset their password.',
  },
  {
    question: 'Can I open the export in Excel or Google Sheets?',
    answer:
      'Yes. Every method here writes CSV, which both open. Firexport’s CSV and the script’s start with a byte order mark, so Excel reads names in any language. If names come out garbled in a CSV without one, import it with Data > From Text/CSV and set File Origin to 65001: Unicode (UTF-8).',
  },
];
