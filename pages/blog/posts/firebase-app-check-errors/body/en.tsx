import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors, tables
// and code blocks (the code is shared, ../code.ts). Checked on 2026-11-09 against the official docs and SDK source
// (../sources.tsx). The error messages, the web’s 24-hour throttle, the Android and Apple backoff, and how Storage and
// callable functions reject a request come from SDK source, not the docs. “App attestation failed.” is a server
// response body found in neither, so it appears only as an example of the Android message.

export default function Body() {
  return (
    <>
      <p className="lead">
        Every App Check error happens at one of two steps: your app getting a token from its attestation provider (Play
        Integrity, App Attest, reCAPTCHA), or a Firebase service checking that token. When the first step fails, the
        second fails too, so don’t stop at the service’s error: look for the token exchange error and fix your
        platform’s registration. Emulators, simulators and localhost can’t pass attestation at all, so they use a debug
        token.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Find the step that failed first.</strong> A token exchange that ends in a 403 is a provider setup
            problem; a service rejecting requests with no exchange error means the token is missing or invalid.{' '}
            <a className="underline underline-offset-2" href="#which-step">Tell them apart</a>
          </li>
          <li>
            <strong>Use a debug token while developing.</strong> Emulators, simulators, localhost and debug-signed builds
            can’t pass real attestation.{' '}
            <a className="underline underline-offset-2" href="#debug-token">How to register one</a>
          </li>
          <li>
            <strong>Each platform has values that must match.</strong> The signing certificate’s SHA-256 on Android, the
            Team ID and App Attest’s production environment on Apple, the reCAPTCHA key’s domains on the web.{' '}
            <a className="underline underline-offset-2" href="#platforms">Causes by platform</a>
          </li>
          <li>
            <strong>AI Logic has enforced App Check automatically since November 2, 2026.</strong> You can postpone it
            until January 21, 2027 at the latest.{' '}
            <a className="underline underline-offset-2" href="#ai-logic">What to do</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">Find the failed step from the message</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Message</th>
              <th>Failed step</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android: <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>Getting the token. The App Check server didn’t accept the Play Integrity result.</td>
            </tr>
            <tr>
              <td>
                Apple: <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>Getting the token. The App Attest or DeviceCheck result wasn’t accepted.</td>
            </tr>
            <tr>
              <td>
                Web: <code>HTTP status: 403. (appCheck/fetch-status-error)</code>, then <code>appCheck/throttled</code>
              </td>
              <td>Getting the token. The reCAPTCHA result wasn’t accepted, and the SDK won’t retry for 24 hours.</td>
            </tr>
            <tr>
              <td>
                Cloud Storage: <code>Firebase App Check token is invalid.</code> (<code>storage/unauthorized-app</code> in
                the web SDK)
              </td>
              <td>Using the token. It’s missing or invalid.</td>
            </tr>
            <tr>
              <td>
                Callable functions: <code>functions/unauthenticated</code>
              </td>
              <td>
                Using the token. A function with <code>enforceAppCheck: true</code> rejected it. A bad Auth token gives the
                same code; the function’s log line <code>AppCheck token was rejected</code> tells them apart.
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database: <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>Using the token. It’s invalid.</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic: <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                Using the token. See the <a href="#ai-logic">AI Logic</a> section.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        If the app can’t get a token, its service requests carry no valid one (the web SDK sends a placeholder token
        instead). So when a service rejects requests, check first whether a token exchange error was logged too. After a failure, the SDKs
        hold off retrying: 24 hours after a 403 or 404 on the web, 24 hours after a 400 or 404 on Android and Apple, and up
        to 4 hours after other errors. That state lives only in memory, so after you fix the setup, restart the app or
        reload the page before you check.
      </p>

      <h2 id="debug-token">Use a debug token while developing</h2>

      <p>
        Emulators and simulators don’t count as valid devices, and debug builds that aren’t on Google Play don’t pass Play
        Integrity. reCAPTCHA keys shouldn’t list localhost. In these environments, turn on the debug provider and register
        the token it logs in the console.
      </p>

      <ol>
        <li>
          <strong>Turn on the debug provider in development builds only.</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>Run the app and find the debug token in the log.</strong> Current SDKs print{' '}
          <code>{'Firebase App Check debug token: <UUID>'}</code> (in logcat on Android, the Xcode console on Apple, the
          browser console on the web).
        </li>
        <li>
          <strong>Register it.</strong> In the Firebase console, open App Check, go to the Apps tab, and choose Manage debug
          tokens from your app’s ⋮ menu. Each app can have up to 20.
        </li>
      </ol>

      <ul>
        <li>
          <strong>Tokens change.</strong> A new one is made when you clear the app’s data or reinstall on Android, reinstall
          on Apple, or use another browser profile or clear site data on the web. Register the new one again.
        </li>
        <li>
          <strong>In CI, pass a token you registered.</strong> Set the token string in{' '}
          <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code> on the web, the instrumentation argument{' '}
          <code>firebaseAppCheckDebugSecret</code> on Android, the scheme environment variable{' '}
          <code>AppCheckDebugToken</code> on Apple, and the <code>debugToken</code> parameter in Flutter.
        </li>
        <li>
          <strong>Treat the token like a password.</strong> Don’t commit it, and keep the debug provider and its token out
          of production builds.
        </li>
      </ul>

      <h2 id="platforms">Causes by platform</h2>

      <h3 id="android">Android (Play Integrity)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Fails only on emulators or debug builds</th>
              <td>Emulators aren’t valid devices, and Google Play doesn’t know the debug signature.</td>
              <td>Debug token</td>
            </tr>
            <tr>
              <th scope="row">The app from Play fails</th>
              <td>You registered the upload key’s SHA-256. With Play App Signing, Google re-signs the app with the app signing key.</td>
              <td>
                Register the SHA-256 of the app signing key certificate from the Play Console’s Manage Play app signing
                page in App Check
              </td>
            </tr>
            <tr>
              <th scope="row">An app distributed outside Play fails</th>
              <td>By default, only app versions Google Play recognizes (PLAY_RECOGNIZED) pass.</td>
              <td>
                In App Check’s Play Integrity settings, set PLAY_RECOGNIZED to Not required and raise the minimum device
                integrity to Device integrity
              </td>
            </tr>
            <tr>
              <th scope="row">
                Fails as users grow (<code>TOO_MANY_REQUESTS</code>, -8)
              </th>
              <td>Cloud projects not linked in the Play Console are capped at 10,000 Play Integrity requests a day.</td>
              <td>
                Link the Firebase project under Play Integrity API in the Play Console (Link Cloud project), then request
                more quota if you need it. Only apps on Google Play can be linked.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple (App Attest, DeviceCheck)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Fails on the Simulator</th>
              <td>The Simulator isn’t a valid device.</td>
              <td>Debug token</td>
            </tr>
            <tr>
              <th scope="row">Only builds installed from Xcode fail</th>
              <td>
                Adding the App Attest capability sets the environment to development, and App Check doesn’t accept results
                from it. TestFlight and App Store builds always use production.
              </td>
              <td>Set App Attest Environment to production in the entitlements file</td>
            </tr>
            <tr>
              <th scope="row">Fails on every device</th>
              <td>The Team ID registered in Firebase isn’t the app’s.</td>
              <td>Enter the right Team ID for the Apple app in the Firebase project settings</td>
            </tr>
            <tr>
              <th scope="row">Fails on Macs or in app extensions</th>
              <td>App Attest isn’t supported there.</td>
              <td>
                Add DeviceCheck as a fallback provider. DeviceCheck needs a key (.p8) made on the Apple Developer site and
                its key ID registered in App Check
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter: the provider you chose isn’t used on real devices</th>
              <td>
                Calling <code>FirebaseApp.configure()</code> in AppDelegate first makes it ignore{' '}
                <code>providerApple</code>.
              </td>
              <td>
                Remove <code>configure()</code> from AppDelegate and use only <code>Firebase.initializeApp()</code> in Dart
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web (reCAPTCHA)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Fails only on the deployed site</th>
              <td>The domain isn’t in the reCAPTCHA key’s list of domains.</td>
              <td>Add the domain to the key. It can take up to 30 minutes to apply</td>
            </tr>
            <tr>
              <th scope="row">Fails on localhost</th>
              <td>Production keys don’t list localhost.</td>
              <td>Debug token</td>
            </tr>
            <tr>
              <th scope="row">Fails after changing keys</th>
              <td>The provider class and the value registered in Firebase don’t match.</td>
              <td>
                An Enterprise key takes <code>ReCaptchaEnterpriseProvider</code> in code and the site key in Firebase; a v3
                key takes <code>ReCaptchaV3Provider</code> in code and the secret key in Firebase
              </td>
            </tr>
            <tr>
              <th scope="row">Still fails after the fix</th>
              <td>After a 403 or 404, the SDK doesn’t retry the token exchange for 24 hours.</td>
              <td>Reload the page. That state lives only in memory</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic: enforced automatically since November 2, 2026</h2>

      <p>
        Since November 2, 2026, Firebase enforces App Check for Firebase AI Logic in projects that weren’t enforcing it.
        Requests without a valid token are blocked, including those from released app versions without App Check. Two AI
        Logic errors name App Check:
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>The first</strong> means a request without a valid App Check token called a model that’s commonly
          abused. Set up App Check and enforce it, with the debug provider while developing.
        </li>
        <li>
          <strong>The second</strong> means the project was judged inactive and doesn’t enforce App Check. If you already
          enforce it and still see this, check replay protection: when it’s on, even in Monitor only mode, only
          limited-use tokens count.
        </li>
      </ul>

      <p>
        If versions without App Check are still in users’ hands, you can postpone enforcement. Change the Enforces date on
        the Firebase AI Logic row in App Check’s APIs tab; January 21, 2027 is the last date allowed. If the row already
        says Enforced, change the date, then in that row’s Set up set Baseline protection to Unenforced (monitoring only)
        and replay protection to Disabled. Google advises against this, so ship a version with App Check before then.
      </p>

      <h2 id="before-enforcing">Before you enforce it on other services</h2>

      <ul>
        <li>
          <strong>Read the metrics first.</strong> App Check’s APIs tab splits each service’s requests into Verified,
          Outdated client (no token), Unknown origin and Invalid. Once enforced, only verified requests get through, so
          enforce when nearly all recent requests are verified.
        </li>
        <li>
          <strong>Old app versions get blocked.</strong> Versions without the App Check SDK are rejected the moment you
          enforce.
        </li>
        <li>
          <strong>It takes up to 15 minutes to apply.</strong> Don’t judge the result right after you turn it on.
        </li>
        <li>
          <strong>Cloud Functions can enforce it on callable functions only.</strong> Add{' '}
          <code>enforceAppCheck: true</code> and redeploy. <code>onRequest</code> functions aren’t covered by enforcement,
          so verify the token yourself with the Admin SDK.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>App Check overview</Ext>, <Ext href={SRC.enforcement}>enable enforcement</Ext>,{' '}
          <Ext href={SRC.metrics}>monitor metrics</Ext>, <Ext href={SRC.debugTokenLimit}>debug token limit (REST)</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Play Integrity provider</Ext>,{' '}
          <Ext href={SRC.playQuota}>Play Integrity quota</Ext>, <Ext href={SRC.androidDebug}>Android debug provider</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>App Attest provider</Ext>, <Ext href={SRC.deviceCheck}>DeviceCheck provider</Ext>,{' '}
          <Ext href={SRC.appleDebug}>Apple debug provider</Ext>,{' '}
          <Ext href={SRC.appAttestEnvironment}>App Attest environment (Apple)</Ext>,{' '}
          <Ext href={SRC.appAttestSupport}>where App Attest is supported (Apple)</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>reCAPTCHA Enterprise provider</Ext>,{' '}
          <Ext href={SRC.recaptchaV3}>reCAPTCHA v3 provider</Ext>, <Ext href={SRC.recaptchaKey}>create a reCAPTCHA key</Ext>
          , <Ext href={SRC.webDebug}>web debug provider</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Flutter debug provider</Ext>,{' '}
          <Ext href={SRC.flutterActivate}>
            <code>activate()</code> in <code>firebase_app_check</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>App Check for AI Logic</Ext>, <Ext href={SRC.aiLogicErrors}>AI Logic error codes</Ext>,{' '}
          <Ext href={SRC.functions}>App Check for Cloud Functions</Ext>,{' '}
          <Ext href={SRC.customBackend}>verify tokens in your own backend</Ext>
        </li>
        <li>
          SDK source: <Ext href={SRC.jsThrottle}>web throttle</Ext>, <Ext href={SRC.jsPlaceholder}>web placeholder
          token</Ext>, <Ext href={SRC.jsStorage}>Storage rejection</Ext>, <Ext href={SRC.androidError}>Android error
          message</Ext>, <Ext href={SRC.androidBackoff}>Android backoff</Ext>, <Ext href={SRC.appleBackoff}>Apple
          backoff</Ext>, <Ext href={SRC.callableServer}>callable function rejection</Ext>
        </li>
      </ul>
    </>
  );
}
