import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to set custom claims in Firebase Authentication</h1>

      <p className="lead">
        Custom claims are values you attach to a Firebase user, such as <code>admin: true</code>, that travel in the
        user’s ID token. They are how most apps give a user a role that Security Rules and a backend can check. The
        Firebase console can’t set them, and doesn’t even show them: Authentication &gt; Users has no field for claims.
        They are set with the Admin SDK, and there are three ways to do that, depending on who gives the role and how
        often.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Methods 2 and 3 don’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'A role for one user or a few, right now',
            what: 'set it in the Users tab with a browser extension.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'The same claim for many users, from a terminal',
            what: 'a short Admin SDK script.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'Roles your app’s own admins hand out',
            what: 'a callable Cloud Function.',
            anchor: 'cloud-function',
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
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Setup</th>
              <td>Install a Chrome extension, connect your Google account</td>
              <td>Node.js and Google Cloud credentials</td>
              <td>A deployed function and code in your app</td>
            </tr>
            <tr>
              <th scope="row">Who sets the claims</th>
              <td>You, in the console</td>
              <td>You, in a terminal</td>
              <td>Admins of your app</td>
            </tr>
            <tr>
              <th scope="row">Existing claims</th>
              <td>Shown, and kept unless you delete them</td>
              <td>Kept, the new ones merged in</td>
              <td>Kept, the new ones merged in</td>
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

      <h2 id="firebase-console">1. Set claims in the Firebase console with Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension that adds{' '}
        <strong>Edit user</strong> to the ⋮ menu of each user in Authentication &gt; Users. Its window shows the user’s
        custom claims as rows you can add to, change and delete, next to their email, password, profile and sign-in
        providers. It saves with a Google account you connect, so there is no service account key or code to set up.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Authentication</strong> &gt; <strong>Users</strong>.
        </li>
        <li>
          Hover the user’s row, click the ⋮ at its right end, then <strong>Edit user</strong>.
        </li>
        <li>
          The first time, the window asks you to <strong>Connect Google account</strong>: pick the account signed in to
          the console and allow it to manage Firebase Authentication users in Google’s window.
        </li>
        <li>
          Under <strong>Custom claims</strong>, click <strong>Add claim</strong>, type its name, such as <code>admin</code>, and pick a
          type: string, number, boolean, object, array or null. Objects and arrays hold more rows inside.
        </li>
        <li>
          Click <strong>Save</strong>. Only what you changed is saved, and the user’s other claims stay as they were.
        </li>
      </ol>

      <h3 id="what-firexport-checks">What the window checks</h3>

      <ul>
        <li>
          Size. Firebase takes at most 1,000 bytes of claims per user. The window counts the bytes as you type and
          won’t save past the limit.
        </li>
        <li>
          Reserved names. A top-level claim can’t use a name Firebase keeps for its own token fields, such as{' '}
          <code>sub</code>, <code>aud</code>, <code>exp</code> or <code>firebase</code>. The window marks one before you
          save.
        </li>
        <li>
          Changes by someone else. If the user changed after you opened the window, nothing is saved, and you can read
          the latest values and try again.
        </li>
      </ul>

      <p>
        To see a user’s claims without changing anything, click the info icon at the start of the row’s actions: its
        card lists the user’s whole record, custom claims included. To give a role to a user who doesn’t exist yet, the{' '}
        <strong>Add user</strong> button’s ⋮ menu has <strong>Advanced</strong>, which takes claims with the rest. The
        saves use the connected account’s permissions, which need to include managing Firebase Authentication users.
        Your users’ data goes from your browser straight to Google, and never to us. Edit user is free in one project,
        the active project, and in every project with Pro.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="The user details card Firexport adds to Authentication > Users, with the user’s custom claims, role admin and team support, near the bottom"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The info icon’s card shows the claims the console doesn’t, here a role and a team.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Set and check Firebase custom claims in the console, without a script or a service account key.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Set claims with an Admin SDK script</h2>

      <p>
        To give the same claim to many users, or to keep it in a script you can run again, use the Firebase Admin SDK
        from Node.js. The script below takes the claims as JSON and any number of UIDs or emails, and merges the claims
        into what each user already has. It needs an account that can manage users: a project Owner or Editor, or the
        Firebase Authentication Admin role.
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
          Save the script below as <code>set-claims.mjs</code>, replace <code>your-project-id</code>, and run{' '}
          <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code>.
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> replaces all of a user’s claims with what you pass. That is why the script
          reads the current claims first: calling it with only <code>{'{"admin":true}'}</code> would delete the
          others.
        </li>
        <li>
          A <code>null</code> value removes that claim, so <code>{'{"admin":null}'}</code> takes the role away.
        </li>
        <li>
          Claims over 1,000 bytes, or with a reserved name, make the Admin SDK throw, and that user keeps the claims
          they had.
        </li>
      </ul>

      <h2 id="cloud-function">3. Let your app’s admins set claims with a Cloud Function</h2>

      <p>
        When roles are part of your app, for example an admin screen where moderators are appointed, the Admin SDK has to
        run on a server you control. A callable Cloud Function is the usual place. The one below lets a user whose token
        already says <code>admin: true</code> set claims on another user. Deploying functions needs the Blaze plan.
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>Deploy it with <code>firebase deploy --only functions</code>, then call it from the app:</p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        Someone has to be the first admin. Give that one account its <code>admin</code> claim with method 1 or 2.
      </p>

      <h2 id="use-claims">When the new claims take effect, and how to use them</h2>

      <p>
        Claims live in the ID token, which Firebase refreshes about once an hour. A user sees new claims at the next
        refresh or the next sign-in. To get them right away, the app can call <code>getIdToken(true)</code> on the
        signed-in user, then read them with <code>getIdTokenResult()</code>. Security Rules read them from{' '}
        <code>request.auth.token</code>:
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          Claims are for access, not for profile data. They go with every request, and Firebase caps them at 1,000
          bytes.
        </li>
        <li>
          The user can read their own claims by decoding their token, so don’t put secrets in them.
        </li>
        <li>
          To get every user’s claims in one file, export the users. The{' '}
          <Link href={guidePath('export-firebase-auth-users')}>Auth users export guide</Link> shows three ways.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can you set custom claims in the Firebase console?',
    answer:
      'Not with the console alone. Authentication > Users has no field for custom claims and doesn’t show them. They are set with the Admin SDK, from a script, a server or a Cloud Function, or with a browser extension such as Firexport, which adds Edit user to the Users tab.',
  },
  {
    question: 'How do I see a user’s custom claims?',
    answer:
      'The console doesn’t show them. With the Admin SDK, getUser(uid) returns them as customClaims. In the app, getIdTokenResult() returns them as claims for the signed-in user. Firexport shows them on the info card of each row in Authentication > Users.',
  },
  {
    question: 'Why doesn’t my app see the new custom claims?',
    answer:
      'Claims are read from the ID token, and the user’s current token was issued before you set them. Firebase refreshes it within an hour, and a new sign-in gets a new one. To pick them up at once, call getIdToken(true) on the signed-in user.',
  },
  {
    question: 'Does setCustomUserClaims replace the existing claims?',
    answer:
      'Yes. It sets the user’s claims to exactly the object you pass, so any claim not in it is removed. Read the current claims with getUser() and merge your change into them, as the script above does. Passing null removes all of them.',
  },
  {
    question: 'How large can Firebase custom claims be?',
    answer:
      'At most 1,000 bytes for all of a user’s claims together, as JSON. Top-level names that Firebase uses for its own token fields are reserved: acr, amr, at_hash, aud, auth_time, azp, cnf, c_hash, exp, firebase, iat, iss, jti, nbf, nonce and sub.',
  },
];
