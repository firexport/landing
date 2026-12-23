import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors, tables
// and code blocks (the code is shared, ../code.ts). Dates and behavior were checked on 2026-11-09 against the official
// docs and firebase-tools 15.35.0 (../sources.tsx). “May be disabled” is Google’s policy wording; it gives no date.

export default function Body() {
  return (
    <>
      <p className="lead">
        On October 30, 2026, the Node.js 20 runtime for Cloud Functions was decommissioned. You can no longer deploy or
        update functions on Node.js 20, so <code>firebase deploy</code> stops with the error below. The fix is one line
        in <code>functions/package.json</code>. Move to Node.js 24 if all your functions are 2nd gen, or to Node.js 22 if
        you have 1st gen functions.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>It’s not only deploys.</strong> Functions you already deployed still run, but they get no security
            patches and may be disabled, with no date set.{' '}
            <a className="underline underline-offset-2" href="#dates">Dates and what they mean</a>
          </li>
          <li>
            <strong>Change one line and redeploy.</strong> Set <code>engines.node</code> to <code>{'"24"'}</code> or{' '}
            <code>{'"22"'}</code>. If <code>firebase.json</code> has a <code>runtime</code>, that one wins.{' '}
            <a className="underline underline-offset-2" href="#upgrade">How</a>
          </li>
          <li>
            <strong>24 for 2nd gen, 22 for 1st gen.</strong> Node.js 22 is the last runtime for 1st gen functions, so
            they have to move to 2nd gen before 22 ends on October 31, 2027.{' '}
            <a className="underline underline-offset-2" href="#first-gen">1st gen functions</a>
          </li>
          <li>
            <strong>If you upgrade the SDKs, check two things.</strong> <code>firebase-functions</code> 7 removed{' '}
            <code>functions.config()</code>, and <code>firebase-admin</code> 14 runs only on Node.js 22 or later.{' '}
            <a className="underline underline-offset-2" href="#sdk">SDK versions</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">Dates and what they mean</h2>

      <p>
        This is Google Cloud’s <Ext href={SRC.runtimeSupport}>runtime support schedule</Ext>. During deprecation you can
        still deploy; after decommission you can neither create nor update functions on the runtime.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Runtime</th>
              <th>Available to</th>
              <th>Deprecation</th>
              <th>Decommission</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1st gen, 2nd gen</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1st gen, 2nd gen</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1st gen, 2nd gen</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>2nd gen only</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>What changes at decommission:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>During deprecation</th>
              <th>After decommission</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Deploy or update</th>
              <td>Yes</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Functions already deployed</th>
              <td>Run</td>
              <td>Run, but may be disabled</td>
            </tr>
            <tr>
              <th scope="row">Node.js and OS security patches</th>
              <td>Yes</td>
              <td>None</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The policy gives no date for disabling. A function that runs fine today can’t be redeployed the moment you need to
        fix a bug, and you can’t tell when it might stop. There’s no way around it either: turn off the CLI’s runtime
        check and the server still refuses (<Ext href={SRC.cliExperiments}>CLI source</Ext>).
      </p>

      <h2 id="upgrade">Moving to Node.js 24 or 22</h2>

      <ol>
        <li>
          <strong>Check each function’s generation and runtime.</strong> Run <code>firebase functions:list</code>. In the
          Version column, <code>v1</code> is 1st gen and <code>v2</code> is 2nd gen; the Runtime column is the current
          runtime.
        </li>
        <li>
          <strong>Pick a version.</strong> The runtime is set per codebase (usually the <code>functions</code> folder), not
          per function. If any function in it is 1st gen, pick 22; if all are 2nd gen, pick 24. Node.js 24 lasts until
          October 31, 2028, but 1st gen doesn’t support it. Firebase’s docs don’t list 24 yet, but Cloud’s schedule has
          it for 2nd gen and the Firebase CLI supports it from 14.26.0.
        </li>
        <li>
          <strong>
            Change one line in <code>package.json</code>.
          </strong>{' '}
          The value is a single major version. A range such as <code>{'>=22'}</code> or <code>22.x</code> makes the CLI
          fail with <code>Detected node engine ... which is not a supported version</code>.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            If <code>firebase.json</code> has a <code>runtime</code>, the CLI uses that value first, so change it there
            instead.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Use the same Node.js locally and in CI.</strong> The emulator runs your functions on the Node.js you
          have installed. If the versions differ, it only warns,{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code>, and runs them on
          20, so your tests run on a different version than production.
        </li>
        <li>
          <strong>Deploy.</strong> Run <code>firebase deploy --only functions</code>, then check that the Runtime column
          of <code>firebase functions:list</code> says <code>nodejs24</code> (or <code>nodejs22</code>).
        </li>
      </ol>

      <h2 id="sdk">SDK versions</h2>

      <p>If you upgrade the SDKs along with Node.js, check these.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>What to check</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                Deploys <code>nodejs22</code> from 13.11.0 and <code>nodejs24</code> from 14.26.0.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                Below 6.2.0, ESM code with a top-level <code>await</code> breaks on Node.js 22.12 and later. 7.0.0 removed{' '}
                <code>functions.config()</code>: calling it throws at runtime.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                14 runs only on Node.js 22 or later and needs <code>firebase-functions</code> 7.3.0 or later (peer
                dependency). 13 runs on Node.js 18 or later.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        If you still use <code>functions.config()</code>, keep <code>firebase-functions</code> on 6.x and change only
        Node.js. Deploys that use <code>functions.config()</code> fail after March 2027 too, so move to{' '}
        <Ext href={SRC.configEnv}>environment variables or Secret Manager</Ext> before then.
      </p>

      <h2 id="first-gen">1st gen functions</h2>

      <p>
        Node.js 22 is the last runtime 1st gen functions can use, and it is decommissioned on October 31, 2027. They have
        to move to 2nd gen before then. Firebase CLI 15.35.0’s warnings give 22’s decommission date as 2028-10-31, but
        Google Cloud’s schedule, 2027-10-31, is the one that counts (<Ext href={SRC.cliRuntimeTable}>CLI source</Ext>).
        You can’t switch a function in place under the same name, so Firebase tells you to
        deploy the 2nd gen function under a new name, move traffic to it, then delete the 1st gen one (
        <Ext href={SRC.upgrade}>upgrade guide</Ext>). What to watch for:
      </p>

      <ul>
        <li>
          <strong>URLs change.</strong> For HTTP, callable and task queue functions, a new name is a new URL. Move your
          apps and webhooks to it, then delete the old function with <code>firebase functions:delete</code>.
        </li>
        <li>
          <strong>Events are handled twice.</strong> While both exist, event triggers such as Firestore and Storage run
          both functions for the same event. Make sure running twice gives the same result.
        </li>
        <li>
          <strong>Some things are missing.</strong> 2nd gen has no <code>functions.config()</code> and no Analytics event
          triggers, and the Authentication user created and deleted triggers (<code>onUserCreated</code>,{' '}
          <code>onUserDeleted</code>) are still in Preview.
        </li>
        <li>
          <strong>Defaults differ.</strong> One instance handles up to 80 requests at once by default, and the default
          service account becomes the Compute Engine default service account. If you keep per-request values in global
          variables, or granted IAM permissions to the App Engine default service account, fix that.
        </li>
      </ul>

      <h2 id="extensions">Extensions</h2>

      <p>
        Installed extensions run on Cloud Functions too, and the extension’s version sets their runtime. Firebase tells you
        to keep each extension updated to its latest version.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        The Firebase Extensions service shuts down on March 31, 2027. Installed extensions keep running after that, but
        management features such as updates go away. Most are built on 1st gen functions, so they may stop or be disabled
        once their runtime is decommissioned. If you depend on one, plan to replace it with your own function.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>Runtime support schedule</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>Cloud Functions release notes</Ext>: dates, what deprecation and decommission
          mean, Node.js 22 on 1st gen and Node.js 24 on 2nd gen
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>Manage functions (set the Node.js version)</Ext>,{' '}
          <Ext href={SRC.faq}>Cloud Functions FAQ</Ext>: <code>engines</code> and <code>runtime</code>, extensions’
          runtimes
        </li>
        <li>
          Firebase CLI 15.35.0 source: <Ext href={SRC.cliRuntimes}>runtime check and error message</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>runtime dates</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            reading <code>engines</code>
          </Ext>
          , <Ext href={SRC.cliEmulator}>the emulator’s choice of Node.js</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>server-side checks</Ext>
        </li>
        <li>
          Release notes of <Ext href={SRC.toolsReleases}>firebase-tools</Ext>,{' '}
          <Ext href={SRC.functionsReleases}>firebase-functions</Ext> and{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext>, <Ext href={SRC.configEnv}>environment configuration</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>Upgrade 1st gen to 2nd gen</Ext>, <Ext href={SRC.comparison}>version comparison</Ext>,{' '}
          <Ext href={SRC.authEvents}>Authentication triggers</Ext>, <Ext href={SRC.extensionsFaq}>Extensions FAQ</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>extension.yaml reference</Ext>
        </li>
      </ul>
    </>
  );
}
