import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// The article in English, the language it was written in. Every other body/<locale>.tsx says the same, in that
// language, with the same sections, anchors, tables and code blocks (the code is shared, ../code.ts). Prices, dates
// and what counts as a fetch are from Firebase's Remote Config pricing page and SDK docs, checked on 2026-11-06
// (the sources are listed at the end).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('en');

export default function Body() {
  return (
    <>
      <p className="lead">
        Since September 1, 2026, Firebase Remote Config is priced by how often apps fetch their config. The first
        100,000 fetches a day are free on every plan. Above that, Blaze projects pay per fetch and Spark projects are
        eventually throttled. Most apps stay under the line. Whether yours does depends less on how many users you have
        than on one setting in your code: the minimum fetch interval.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Under 100,000 fetches a day</strong> per project: nothing changes, on Spark or Blaze.{' '}
            <a className="underline underline-offset-2" href="#count">How to check</a>
          </li>
          <li>
            <strong>An existing Spark project over the line</strong>: upgrading to Blaze before November 15, 2026 moves
            the start of billing from December 1, 2026 to February 1, 2027.{' '}
            <a className="underline underline-offset-2" href="#dates">The dates</a>
          </li>
          <li>
            <strong>Above the line on Blaze</strong>: $0.06 per 10,000 fetches, and $0.01 per 10,000 past 10 million
            a day. 1 million fetches a day is about $162 a month.{' '}
            <a className="underline underline-offset-2" href="#estimate">Your estimate</a>
          </li>
          <li>
            <strong>The default 12-hour interval</strong> holds a device to about two fetches a day. A shorter
            interval, <code>fetch(0)</code>, real-time updates and server-side loads are what push apps over.{' '}
            <a className="underline underline-offset-2" href="#reduce">The fixes</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">The prices</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark (no-cost)</th>
              <th>Blaze (pay as you go)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Up to 100,000 fetches a day</th>
              <td>Free</td>
              <td>Free</td>
            </tr>
            <tr>
              <th scope="row">100,001 to 10,000,000 a day</th>
              <td>Throttled, after a 30-day grace period</td>
              <td>$0.06 per 10,000 ($0.000006 each)</td>
            </tr>
            <tr>
              <th scope="row">Over 10,000,000 a day</th>
              <td>Throttled</td>
              <td>$0.01 per 10,000 ($0.000001 each)</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing, rollouts, personalization</th>
              <td>Included</td>
              <td>Included</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          The 100,000 is <strong>per project</strong>. An Android app, an iOS app and a website in the same project share
          it.
        </li>
        <li>
          It is <strong>per day</strong>, and a quiet day doesn’t make up for a busy one. A launch day with a million
          fetches costs $5.40 even if the rest of the month stays under 100,000.
        </li>
        <li>
          Neither your code nor your SDK version has to change. Firebase meters fetches on its side, on both plans.
        </li>
      </ul>

      <h2 id="dates">When the new pricing reaches your project</h2>

      <p>
        Projects that turned on Remote Config before September 1, 2026 get a transition period first. Which one depends
        on the plan the project is on:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Your project</th>
              <th>The new rules apply from</th>
              <th>Over 100,000 fetches a day</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Started using Remote Config on or after September 1, 2026</td>
              <td>Already</td>
              <td>Spark: throttled after 30 days. Blaze: billed.</td>
            </tr>
            <tr>
              <td>Existing, on Blaze</td>
              <td>February 1, 2027</td>
              <td>Billed. Nothing to do.</td>
            </tr>
            <tr>
              <td>Existing, on Spark, upgraded to Blaze before November 15, 2026</td>
              <td>February 1, 2027</td>
              <td>Billed</td>
            </tr>
            <tr>
              <td>Existing, staying on Spark</td>
              <td>December 1, 2026</td>
              <td>Throttled after 30 days</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The pricing page doesn’t say what happens to a Spark project upgraded between November 15 and December 1. If
        that is your plan, count on billing from December 1.
      </p>

      <h3 id="upgrade-before-november-15">Should you upgrade before November 15?</h3>

      <ul>
        <li>
          <strong>If your project makes fewer than 100,000 fetches a day</strong>, no. Spark keeps working as before, and
          so does Blaze.
        </li>
        <li>
          <strong>If it makes more, or is close</strong>, upgrading before November 15 buys two months, December and
          January, to bring fetches down before anything is billed. The alternative on Spark is throttling, which is
          worse than a few dollars for most apps.
        </li>
        <li>
          Blaze links the project to a Cloud Billing account and has no spending cap. Other products keep their no-cost
          usage, and you pay only for what goes past it. Set a budget alert when you upgrade (
          <a href="#alerts">below</a>).
        </li>
      </ul>

      <h3 id="throttling">What throttling means on Spark</h3>

      <p>
        The first day a Spark project goes over 100,000 fetches starts a 30-day grace period, during which every fetch
        is still served. The countdown doesn’t pause or reset if usage drops back under the line in the meantime. From
        day 31, fetches past the 100,000th of each day are refused. The app keeps running, but a device whose fetch is
        refused stays on the values it already has, or on its in-app defaults: a rollout, an A/B test or a kill switch
        doesn’t reach it. Project admins get emails and a console banner as usage approaches the limit, so a warning in
        your inbox is the time to look.
      </p>

      <h2 id="count">Count your fetches</h2>

      <p>A fetch is a request that reaches the Remote Config server:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Counts</th>
              <th>Doesn’t count</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> and <code>fetchAndActivate()</code> when they go to the server
              </td>
              <td>
                The same calls inside the minimum fetch interval, which the SDK answers from the device
              </td>
            </tr>
            <tr>
              <td>The download after a real-time update</td>
              <td>Keeping the real-time connection open</td>
            </tr>
            <tr>
              <td>Reading the template with the REST API or an Admin SDK, server-side Remote Config included</td>
              <td>
                <code>activate()</code>, <code>getString()</code> and every other read of values on the device
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Calls that other Firebase products make internally don’t count either. To see how many fetches your project
        makes:
      </p>

      <ul>
        <li>
          <strong>Firebase console</strong>:{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">Usage and billing</a>, Remote Config section. On Spark, the
          quota progress card shows the day’s fetches against 100,000. On Blaze, a bar chart splits each day across the
          price tiers.
        </li>
        <li>
          <strong>Google Cloud console</strong>: IAM &amp; Admin &gt; Quotas &amp; System Limits, filtered to{' '}
          <code>firebaseremoteconfig.googleapis.com</code>, on either plan. On Blaze, Cloud Billing reports show the
          charges under the SKU <em>Fetch Requests</em>: <code>37B1-4623-6F54</code> for projects created on or after
          September 1, 2026, <code>598C-0184-404A</code> for older ones.
        </li>
      </ul>

      <p>
        Then divide a typical day’s fetches by that day’s active users in Analytics. With the default 12-hour interval
        and no real-time listener, a device can’t fetch more than about twice a day, so the result is 2 or less, a bit
        more if many users have the app on several devices or reach your website from several browsers. Well above 2,
        something in your code skips the interval, and the{' '}
        <a href="#reduce">section on extra fetches</a> shows where to look.
      </p>

      <h2 id="estimate">What your app will pay</h2>

      <p>
        Daily fetches are daily active users times fetches per user per day. Put in your own numbers, or the ones you
        expect after a launch:
      </p>

      <FetchCalculator lang="en" />

      <p>Some sizes, on Blaze, for a 30-day month of identical days:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Daily active users</th>
              <th>Fetches per user</th>
              <th>Fetches a day</th>
              <th>A month on Blaze</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        At a million daily users, going from 10 fetches a user to 2 saves about $1,440 a month. Turned around, here is
        how many daily users fit in the free 100,000:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fetches per user per day</th>
              <th>Free up to about</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} daily active users</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">Where extra fetches come from, and how to cut them</h2>

      <p>
        Every fetch method checks the minimum fetch interval first. Inside it, the SDK returns the values it already has
        and no request is made. So the fetches an app makes come down to how that interval is set, and to the few
        things that go around it. Start by finding every place your code sets or skips it:
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. A short fetch interval left in production</h3>

      <p>
        The default is 12 hours on Android, Apple platforms, the web and Flutter. Shorter values come from development
        setups and from samples: Firebase’s own Flutter getting-started code sets one hour “to allow for frequent
        refreshes”, and many tutorials copy it. Shipped as is, an hour lets each device fetch once per session that
        starts an hour after the last fetch, up to 24 times a day. Keep short values to debug builds:
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        For values that rarely change, Firebase suggests going further, to 24 or 48 hours. If you shortened the interval
        so that changes reach users quickly, real-time updates (<a href="#real-time">4</a>) do that with one fetch per
        change instead of one per session.
      </p>

      <h3 id="fetch-zero">2. A fetch(0) from a “Remote Config not updating” fix</h3>

      <p>
        A common answer to “my new values don’t show up” is to pass an interval of zero to the fetch call. On Android and
        Apple platforms that argument wins over the settings, so the call goes to the server every time, however the
        interval is configured:
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        Remove the argument and let the configured interval apply. The values a user sees still update within 12 hours,
        or at once with a real-time listener.
      </p>

      <h3 id="every-screen">3. Fetching on every screen, resume or background wake-up</h3>

      <p>
        A fetch in every screen’s setup, every <code>onResume</code>, every component mount, or in{' '}
        <code>Application.onCreate</code>, which also runs when a push message or a background job wakes the app,
        multiplies whatever the interval allows. With 12 hours it adds little, since most of those calls are answered
        on the device. With a short interval or <code>fetch(0)</code> it is where large counts come from. Fetch once,
        when the app starts in the foreground, and read values with the getters everywhere else. Firebase calls the
        background ones “ghost fetches” and lists them among the first things to audit.
      </p>

      <h3 id="real-time">4. Real-time updates and frequent publishes</h3>

      <p>
        A real-time listener keeps a connection open while the app is in the foreground, and the connection is free.
        When you publish a new template version, every listening device downloads it, and each download is a fetch that
        ignores the interval. A device that opens the app later with an older version gets it the same way. So each
        publish, whatever it changes, costs up to one fetch per device that runs your app before the next one.
      </p>

      <p>
        200,000 devices on a day with 10 publishes is up to 2 million fetches from real-time alone, about $12 that day
        at $0.06 per 10,000. Batch edits into one publish instead of several small ones, and add the listener only
        where an instant change matters, such as a kill switch.
      </p>

      <h3 id="server">5. Loading the template on every server request</h3>

      <p>
        Server-side Remote Config, still in Preview, downloads the whole template with an Admin SDK, and each download
        is a fetch. Calling <code>getServerTemplate()</code> inside a Cloud Function or Cloud Run handler makes one per
        request, so a busy endpoint alone can go past 100,000 a day. Load it once per server instance and refresh it on
        a timer:
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        Refreshing every 10 minutes is 144 fetches a day for each running instance, whatever the traffic. Scripts and
        CI jobs that read the template through the REST API count too, though rarely enough to matter.
      </p>

      <h2 id="alerts">Set a budget alert when you move to Blaze</h2>

      <p>
        Blaze has no hard cap. In the Google Cloud console, open <strong>Billing</strong> &gt;{' '}
        <strong>Budgets &amp; alerts</strong> and create a budget for the project, near what the calculator above gives
        you. By default it emails billing admins at 50%, 90% and 100% of the amount. It doesn’t stop spending, so treat
        the first email as the signal to look at the Remote Config chart on the Usage and billing page.
      </p>

      <h2 id="faq">Questions</h2>

      <h3>Is Firebase Remote Config still free?</h3>
      <p>
        Up to 100,000 fetches a day per project, on Spark and on Blaze. Reading values on the device, A/B Testing,
        rollouts and personalization cost nothing extra. Above 100,000 a day, Blaze projects pay $0.06 per 10,000
        fetches and Spark projects are throttled after a 30-day grace period.
      </p>

      <h3>When do existing projects start paying?</h3>
      <p>
        Projects on Blaze, on February 1, 2027. Projects on Spark aren’t billed: the 100,000 limit applies to them from
        December 1, 2026, unless they upgrade to Blaze before November 15, 2026, in which case billing starts on
        February 1, 2027.
      </p>

      <h3>Is the 100,000 limit per app or per project?</h3>
      <p>Per project. All the apps registered in a Firebase project share it.</p>

      <h3>Do I need to change my code or update the SDK?</h3>
      <p>
        No. Metering happens on Firebase’s servers, and switching between Spark and Blaze needs no change in the app.
        Changing code only matters if you want fewer fetches.
      </p>

      <h3>Does real-time Remote Config cost more?</h3>
      <p>
        The open connection doesn’t count. Each download of a new template version after you publish does, one per
        device, and it ignores the minimum fetch interval.
      </p>

      <h3>Why aren’t my users getting new Remote Config values?</h3>
      <p>
        Usually the minimum fetch interval: a device keeps its values for up to 12 hours by default, and fetched values
        only apply after <code>activate()</code>. Since the new pricing, a Spark project can also be throttled once it
        has been over 100,000 fetches a day for more than 30 days. Check the Remote Config section of Usage and billing
        before shortening the interval, which would make the throttling worse.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Pricing for Remote Config</a>: prices, transition dates,
          what counts as a fetch, where to see usage
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Remote Config throttling
          </a>{' '}
          and{' '}
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            loading strategies
          </a>
          : the 12-hour default and what overrides it
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            Real-time Remote Config
          </a>
          : how updates are downloaded
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            Server-side Remote Config
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Cloud Billing budgets and alerts
          </a>
        </li>
      </ul>
    </>
  );
}
