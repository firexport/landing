import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors, tables
// and code blocks (the code is shared, ../code.ts). Checked on 2026-11-09 against the official docs (../sources.tsx).
// No Google page mentions 28444, which is reported only in issues on the Flutter repo, so the post doesn't claim what
// the code means: it goes by the message and by the causes of misconfiguration the official docs list.

export default function Body() {
  return (
    <>
      <p className="lead">
        <code>ApiException: 10</code> from the old Google Sign-In SDK and{' '}
        <code>[28444] Developer console is not set up correctly</code> from Credential Manager are the same setup problem.
        The app asking to sign in (its package name and the SHA-1 of the certificate that signed this build), or the Web
        client ID it passed, doesn’t match what’s registered in the project. You fix the registration, not the code. Start
        by checking that the SHA-1 of the key that signed the build you’re running is in Firebase.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Same error, different names.</strong> 10 is the old SDK’s <code>DEVELOPER_ERROR</code>; 28444 is the
            message Credential Manager returns for the same thing. The cause is the package name, the signing SHA-1 or
            the Web client ID. <a className="underline underline-offset-2" href="#same-error">Tell the errors apart</a>
          </li>
          <li>
            <strong>Register the SHA-1 of the key that signed the running build.</strong> The debug key, your upload key
            and Google Play’s app signing key are all different.{' '}
            <a className="underline underline-offset-2" href="#sha1">SHA-1 by build</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code> takes the Web client ID.
            </strong>{' '}
            Not the Android client ID. <a className="underline underline-offset-2" href="#client-id">What to pass</a>
          </li>
          <li>
            <strong>The old SDK was removed in August 2026.</strong> With Credential Manager, the same setup error can
            also look like the user cancelled.{' '}
            <a className="underline underline-offset-2" href="#credential-manager">Migrating</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">Telling the errors apart</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Error</th>
              <th>Where</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>The old Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. The app is misconfigured.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. In Flutter’s <code>google_sign_in</code> 7, it’s{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>The code isn’t documented. As the message says, the OAuth setup doesn’t match the app.</td>
            </tr>
            <tr>
              <td>Cancelled without the user cancelling</td>
              <td>
                Credential Manager (<code>GetCredentialCancellationException</code>, <code>canceled</code> in Flutter)
              </td>
              <td>Setup errors are sometimes reported as a cancellation.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>The old Google Sign-In for Android</td>
              <td>According to the Firebase docs, the support email isn’t set or a SHA key is missing.</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                Not a setup problem. The device has no Google account, or the request only offers accounts that have
                signed in to the app before (<a href="#credential-manager">below</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The first three have the same causes. The Flutter plugin’s docs (
        <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>) list the common sources of setup errors as a missing or
        incorrect signing SHA for a build, an incorrect package name on the server side, and a missing or incorrect{' '}
        <code>serverClientId</code>. Check them in that order.
      </p>

      <h2 id="sha1">The SHA-1 of the key that signed this build</h2>

      <p>
        Google recognizes the app asking to sign in by its package name and the SHA-1 of the certificate that signed the
        APK. The package name is the <code>applicationId</code> in <code>build.gradle</code> (with any suffix a build type
        adds), and it must match the Android app registered in Firebase. The signature depends on how the app was
        installed.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Installed build</th>
              <th>Signed with</th>
              <th>Where to get the SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Debug build run from Android Studio</th>
              <td>This computer’s debug keystore (different on each computer)</td>
              <td>
                The debug entry of <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Release build you signed and installed yourself</th>
              <td>Your upload (release) key</td>
              <td>
                The release entry of <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">App installed from Google Play (any track)</th>
              <td>The app signing key Google holds</td>
              <td>The Manage Play app signing page in the Play Console</td>
            </tr>
            <tr>
              <th scope="row">App installed through internal app sharing</th>
              <td>Play’s internal test certificate</td>
              <td>The Internal test certificate on the Play Console’s internal app sharing page</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        Add the SHA-1 under SHA certificate fingerprints for the Android app in the Firebase console’s Project settings
        &gt; General &gt; Your apps, then download <code>google-services.json</code> again and replace yours. Firebase
        creates the Android OAuth client for that fingerprint. Register every key you use, and sign-in works however the
        app was installed.
      </p>

      <ul>
        <li>
          <strong>If it works when you install it yourself but fails from Play,</strong> the app signing key is missing.
          Play re-signs the app with the app signing key Google holds, not your upload key.
        </li>
        <li>
          <strong>New apps</strong> are signed by Play with three keys by default (quantum-ready signing). Play
          Console Help then tells you to register all three fingerprints with your API providers.
        </li>
        <li>
          <strong>A package name and SHA-1 pair</strong> can be registered in only one Firebase or Google Cloud project
          across all of them. If you keep separate development and production projects, give each build its own package
          name.
        </li>
      </ul>

      <h2 id="client-id">serverClientId takes the Web client ID</h2>

      <p>
        <code>serverClientId</code> takes the OAuth client ID of the Web application in your Google Cloud project. It’s
        used as the audience of the Google ID tokens, so the Android client ID doesn’t belong there. In a Firebase project
        it’s the entry with <code>client_type</code> 3 in <code>google-services.json</code>, which the google-services
        plugin turns into <code>R.string.default_web_client_id</code>.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            Flutter’s <code>google_sign_in</code> 7
          </strong>{' '}
          reads that value without a <code>serverClientId</code> when <code>google-services.json</code> has a web client
          entry. If it doesn’t, add a web app to the Firebase project and download the file again. On Android,{' '}
          <code>clientId</code> isn’t used.
        </li>
        <li>
          <strong>If 28444 first appeared after moving from 6.x to 7,</strong> suspect <code>serverClientId</code>. The
          Flutter team explains that the old SDK 6.x used didn’t always validate it, so a wrong value may have worked (
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">Moving from the old SDK to Credential Manager</h2>

      <p>
        The old Google Sign-In for Android APIs were removed in <code>play-services-auth</code> 22.0.0 (August 26, 2026).
        From that version on, sign-in code built on <code>GoogleSignInClient</code> no longer compiles, so move to
        Credential Manager.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Old SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                The <code>GoogleSignInClient</code> sign-in screen
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code> (button) or <code>GetGoogleIdOption</code> (bottom sheet)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> with <code>setFilterByAuthorizedAccounts(true)</code> and{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                The same Web client ID as <code>serverClientId</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code>, or a cancellation
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code> defaults to <code>true</code>.
          </strong>{' '}
          Users who have never signed in to the app get a <code>NoCredentialException</code>, so set it to{' '}
          <code>false</code> for sign-up and first sign-in, or use the button flow.
        </li>
        <li>
          <strong>On an emulator, sign in to a Google account.</strong> Use a system image with Google APIs. With no account
          on the device, you get a <code>NoCredentialException</code>.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>Play services release notes</Ext>: what 10 means, the removal of the Google Sign-In
          APIs
        </li>
        <li>
          <Ext href={SRC.migration}>Migrate from legacy Google Sign-In</Ext>,{' '}
          <Ext href={SRC.implementation}>implement Sign in with Google with Credential Manager</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>Credential Manager troubleshooting</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Authenticate with Google on Android (Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>Firebase Android troubleshooting FAQ</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>the google-services plugin</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>SHA fingerprints and OAuth clients (Firebase Help)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth clients (Google Cloud Help)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>getting the SHA-1</Ext>, <Ext href={SRC.playSigning}>Play App Signing</Ext>,{' '}
          <Ext href={SRC.internalSharing}>internal app sharing</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext> (28444 reported),{' '}
          <Ext href={SRC.codelab}>Sign in with Google codelab</Ext>
        </li>
      </ul>
    </>
  );
}
