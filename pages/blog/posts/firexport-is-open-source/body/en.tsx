import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        On December 23, 2026, Firexport’s code went public on GitHub. The extension works the way it did, and Free and
        Pro stay as they are. Two things are new: anyone can read the code, and bugs, ideas and questions have a
        public place.
      </p>

      <RepositoryButton />

      <h2 id="public">What is public</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: the extension. The code of every feature, Pro
          included, is under the <Ext href={SRC.license}>GPL-3.0</Ext> or later.
        </li>
        <li>
          <Ext href={SRC.landing}>firexport/landing</Ext>: the website you are reading. The code is under the GPL; the
          texts and images are not.
        </li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: the server function that gets a report when the
          Firebase console changes and Firexport can no longer read a part of it.
        </li>
      </ul>

      <h2 id="check">What you can check for yourself</h2>

      <p>
        Firexport works inside the Firebase console, right next to your data. Now you can check in the code what it
        does there.
      </p>

      <ul>
        <li>
          <Ext href={SRC.analytics}>What it sends</Ext>: every item in the usage analytics, with the code that sends
          it.
        </li>
        <li>
          <Ext href={SRC.architecture}>How it works</Ext>: what each part does and what the parts pass to each other.
        </li>
        <li>
          <Ext href={SRC.security}>Found a vulnerability?</Ext> Please report it privately, not in a public issue.
        </li>
      </ul>

      <h2 id="plans">Free and Pro stay the same</h2>

      <p>
        Both plans have the same features. Free works in one active project, and Pro, a one-time payment, in all of
        them. The code that checks for Pro is in the repository too. Buying Pro is what pays for the work on
        Firexport.
      </p>

      <p>
        You can also <Ext href={SRC.build}>build it yourself</Ext>. Your own build is named “Firexport (unofficial
        build)”, sends no analytics and doesn’t contact Firexport’s servers. It has no Google sign-in either, so
        features that need one, such as imports and document history, work only after you create your own OAuth
        client.
      </p>

      <h2 id="feedback">Feedback is now on GitHub Issues</h2>

      <p>
        GitHub Issues replace the feedback form. Everyone can see what became of a report, and people with the same
        problem can add to it. Write in any language.
      </p>

      <ul>
        <li><Ext href={SRC.bug}>Report a bug</Ext></li>
        <li><Ext href={SRC.idea}>Suggest an idea</Ext></li>
        <li><Ext href={SRC.question}>Ask a question</Ext></li>
      </ul>

      <p>If <Ext href={SRC.issues}>someone already posted it</Ext>, give it a 👍.</p>

      <p>Issues are public. For a purchase or a license key, email <SupportEmail />.</p>

      <h2 id="contribute">Take part</h2>

      <p>
        Pull requests are welcome, even one that fixes a single awkward translation.{' '}
        <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> says how to start. A star on the repository helps other
        Firebase developers find Firexport.
      </p>
    </>
  );
}
