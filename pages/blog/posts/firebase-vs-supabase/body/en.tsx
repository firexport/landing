import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// English. The post was written in Korean (ko.tsx); this body says the same, with the same sections, anchors and
// tables. The numbers and the arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out
// the note on Seoul's Firestore prices.

export default function Body() {
  return (
    <>
      <p className="lead">
        As of November 2026, heading into 2027, Supabase is the default for new web and AI projects. A developer
        survey’s database ranking, npm downloads and the default backends of AI app builders all point to Supabase.
        Still, Firebase is pretty good. SQL and search, once counted among its weak spots, arrived in 2025 and 2026 with
        SQL Connect and the Firestore Enterprise edition, and Firebase is still the better fit for mobile apps and small
        projects.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">In short</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Supabase is the popular pick for new projects.</strong> In the Stack Overflow 2026 survey’s
            database ranking it is ahead of Firestore, 7.7% to 4.8%, and within a year its npm downloads overtook
            Firebase’s and are now 1.8 times as high.{' '}
            <a className="underline underline-offset-2" href="#popular">The data</a>
          </li>
          <li>
            <strong>As a whole platform, Firebase is still bigger.</strong> The same survey’s cloud development
            question has it at 11.1% to 6.9%, and 77% of Android apps on Google Play include a Firebase SDK.{' '}
            <a className="underline underline-offset-2" href="#installed">The data</a>
          </li>
          <li>
            <strong>Still, Firebase is pretty good.</strong> It now has SQL (SQL Connect) and search and joins
            (Firestore Enterprise), and push, crash reports, analytics and offline sync come as a bundle Supabase
            doesn’t have. Small projects last a long time on a free plan that never pauses.{' '}
            <a className="underline underline-offset-2" href="#firebase">Why</a>
          </li>
          <li>
            <strong>Pricing depends on scale.</strong> Small apps cost almost $0 on Firebase; once reads pile up,
            Supabase is cheaper. <a className="underline underline-offset-2" href="#pricing">The math</a>
          </li>
          <li>
            <strong>Supabase is better for relational data, portability and spending caps.</strong>{' '}
            <a className="underline underline-offset-2" href="#choose">Which to pick when</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">Supabase is the popular pick</h2>

      <p>Most of the numbers that show what new projects choose point to Supabase.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: databases used extensively in the past year
              </th>
              <td className="tabular-nums">7.7%</td>
              <td className="tabular-nums">Firestore 4.8%, Realtime Database 4.2%</td>
            </tr>
            <tr>
              <th scope="row">Same question, developers with 1 to 5 years of experience</th>
              <td className="tabular-nums">12.4%</td>
              <td className="tabular-nums">Firestore 6.8%</td>
            </tr>
            <tr>
              <th scope="row">Same question, share of past users who want to keep using it</th>
              <td className="tabular-nums">41.3%</td>
              <td className="tabular-nums">Firestore 34.0%, Realtime Database 38.7%</td>
            </tr>
            <tr>
              <th scope="row">Same question, share who want to use it next year</th>
              <td className="tabular-nums">5.8%</td>
              <td className="tabular-nums">Firestore 2.8%, Realtime Database 3.0%</td>
            </tr>
            <tr>
              <th scope="row">
                Monthly npm downloads, client and server SDKs combined (November 2025 → October 2026)
              </th>
              <td className="tabular-nums">25.8M → 162.4M</td>
              <td className="tabular-nums">28.2M → 92.4M</td>
            </tr>
            <tr>
              <th scope="row">Scale, as the company reports it</th>
              <td>
                Close to 10 million developers, AI tools creating over 60% of new databases, a $10 billion pre-money
                valuation (June 2026)
              </td>
              <td>No figures since 2021’s “3 million apps every month”</td>
            </tr>
            <tr>
              <th scope="row">AI app builders</th>
              <td>
                Lovable’s and Bolt’s default backends are built on Supabase, and v0 lists it among its integrations
              </td>
              <td>
                Google AI Studio connects Firestore and Auth for you (March 2026). No database integration in Lovable,
                Bolt or v0
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">As a whole platform, Firebase is still bigger</h3>

      <p>
        Ask about the whole platform, with auth, push and hosting rather than just the database, and more people use
        Firebase.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: cloud development tools used extensively in the past
                year
              </th>
              <td className="tabular-nums">6.9%</td>
              <td className="tabular-nums">11.1%</td>
            </tr>
            <tr>
              <th scope="row">Same question, share of past users who want to keep using it</th>
              <td className="tabular-nums">45.2%</td>
              <td className="tabular-nums">38.6%</td>
            </tr>
            <tr>
              <th scope="row">Same question, share who want to use it next year</th>
              <td className="tabular-nums">5.4%</td>
              <td className="tabular-nums">6.3%</td>
            </tr>
            <tr>
              <th scope="row">Share of Android apps on Google Play that include the SDK (AppBrain)</th>
              <td>No data</td>
              <td className="tabular-nums">76.7%</td>
            </tr>
            <tr>
              <th scope="row">Flutter package downloads over 30 days (pub.dev)</th>
              <td className="tabular-nums">1.31M (supabase_flutter)</td>
              <td className="tabular-nums">5.9M (firebase_core, the common package). 1.65M for Firestore alone</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Read these numbers with care. npm downloads have inflated across the board: react also grew about fourfold
        over the same period (likely from installs by CI and AI agents). Many Supabase databases were created by
        builders like Lovable on their users’ behalf, and AppBrain counts apps with any Firebase SDK in them, so its
        figure isn’t the share of apps using Firestore. The 2026 survey’s database question had 12,061 respondents,
        fewer than half of 2025’s. The direction is still clear: new web and AI projects reach for Supabase first, while
        more of the apps already running, mobile apps especially, are on Firebase.
      </p>

      <h2 id="firebase">Why Firebase is still pretty good</h2>

      <h3 id="caught-up">1. The gaps it was known for have been filled</h3>

      <p>Many of the Firebase weaknesses that comparison posts list no longer hold as of November 2026.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>What people say</th>
              <th>Now</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase has no SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext> (formerly Data Connect) adds managed PostgreSQL (Cloud
                SQL). The April 2026 rename came with hand-written SQL, realtime updates and an offline cache. You can
                try it for 90 days without a card, and after that it starts at $9.37 a month.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore can’t search or join</th>
              <td>
                In the Enterprise edition’s <Ext href={SRC.pipelines}>Pipeline queries</Ext>, subquery joins became
                generally available in April 2026, and text and geospatial search and conditional bulk updates and
                deletes followed in October 2026.
              </td>
            </tr>
            <tr>
              <th scope="row">It can’t aggregate</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum and average</Ext> work on Standard too, and per-group
                aggregation works with Enterprise Pipelines.
              </td>
            </tr>
            <tr>
              <th scope="row">For vector search you need pgvector</th>
              <td>
                Firestore <Ext href={SRC.vectorSearch}>vector (KNN) search</Ext> has been generally available since
                September 2024.
              </td>
            </tr>
            <tr>
              <th scope="row">You’re locked into a Firestore-only API</th>
              <td>
                Enterprise databases created in <Ext href={SRC.mongoCompat}>MongoDB compatibility mode</Ext> (GA in
                August 2025) work with MongoDB drivers and tools. It isn’t a feature you add to an existing Firestore
                app.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Pipeline queries don’t support realtime listeners or offline use, though, and only work on the Enterprise
        edition. The edition can’t be changed later, so for a new database, read{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise vs Standard</PostLink> first.
      </p>

      <h3 id="mobile">2. Everything a mobile app needs, in one bundle</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>What you need</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Push notifications</th>
              <td>Cloud Messaging (FCM), free</td>
              <td>
                None. Even the <Ext href={SRC.supabasePush}>official guide</Ext> sends through FCM or Expo
              </td>
            </tr>
            <tr>
              <th scope="row">Crash reports</th>
              <td>Crashlytics, free on mobile</td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">App analytics, A/B tests</th>
              <td>Analytics, A/B Testing, free</td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">Remote config</th>
              <td>
                Remote Config, free up to 100,000 fetches a day (
                <PostLink slug="firebase-remote-config-pricing">pricing</PostLink>)
              </td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">Test build distribution</th>
              <td>App Distribution, free</td>
              <td>None</td>
            </tr>
            <tr>
              <th scope="row">Offline sync</th>
              <td>
                <Ext href={SRC.offline}>Built into</Ext> the Firestore SDK (on by default on Android and Apple)
              </td>
              <td>
                None. Add a partner tool such as <Ext href={SRC.supabaseOffline}>PowerSync</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">Official client SDKs</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python (beta), C#. Kotlin is community-maintained</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Even with a Supabase backend, push goes through FCM or Expo as the official guide shows, and crash reports and
        app analytics have to be added separately, from Firebase or another service. Supabase’s own{' '}
        <Ext href={SRC.supabaseVsFirebase}>comparison page</Ext> acknowledges Firebase’s offline support and SDK
        maturity.
      </p>

      <h3 id="free">3. Small projects stay free for a long time</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase (Spark)</th>
              <th>Supabase (Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Paused when unused?</th>
              <td>Never</td>
              <td>
                <Ext href={SRC.supabasePausing}>Paused</Ext> after 7 days of low activity
              </td>
            </tr>
            <tr>
              <th scope="row">Free projects</th>
              <td>
                <Ext href={SRC.projectQuota}>Usually 5 to 10</Ext> per account, each with its own free usage
              </td>
              <td>2 active</td>
            </tr>
            <tr>
              <th scope="row">Database</th>
              <td>Firestore (Standard) 1 GiB, 50,000 reads and 20,000 writes a day</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">Auth</th>
              <td>
                Most methods except phone auth are <Ext href={SRC.noCostProducts}>free for any number of users</Ext>.
                MFA and SAML need Identity Platform, which on Spark is limited to{' '}
                <Ext href={SRC.authLimits}>3,000 users a day</Ext>
              </td>
              <td>
                50,000 MAU, <Ext href={SRC.supabaseTotp}>TOTP MFA</Ext> included. The built-in email only reaches team
                members, at <Ext href={SRC.supabaseSmtp}>2 emails an hour</Ext>, so you need your own SMTP server
              </td>
            </tr>
            <tr>
              <th scope="row">File storage</th>
              <td>
                None (Blaze required <Ext href={SRC.storageOnBlaze}>since February 2026</Ext>)
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">Server functions</th>
              <td>None (Blaze required)</td>
              <td>500,000 invocations a month</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Moving to Blaze for file storage or functions adds no monthly fee, and the free usage stays the same. You do
        have to link a billing account, though, and Firestore has no cap that stops it when you go over. Supabase’s
        paid plan (Pro) starts at $25 a month.
      </p>

      <h2 id="supabase">Where Supabase is clearly better</h2>

      <ul>
        <li>
          <strong>Relational data.</strong> It’s real Postgres, so you get foreign key constraints, SQL joins and{' '}
          <Ext href={SRC.supabaseExtensions}>more than 50 extensions</Ext> (pgvector among them) in one database. On
          Firebase you have to add SQL Connect separately, and your data is then split between Firestore and Postgres.
        </li>
        <li>
          <strong>Easy to leave.</strong> The platform is open source (Apache-2.0), so you can{' '}
          <Ext href={SRC.selfHosting}>run it yourself</Ext> with Docker, and you take your data with you as standard
          Postgres. Firebase can’t be self-hosted (the <Ext href={SRC.emulator}>emulator</Ext> isn’t for production),
          and Firestore’s <Ext href={SRC.firestoreExport}>managed export</Ext> works only on Blaze and comes out in
          LevelDB format, not JSON.
        </li>
        <li>
          <strong>You can cap the bill.</strong> The Pro plan has a <Ext href={SRC.supabaseSpendCap}>spend cap</Ext> on
          by default that blocks usage beyond what’s included. Once disk usage passes about 7 GB (90% of 8 GB), though,
          you have to <Ext href={SRC.supabaseDiskSize}>turn the cap off</Ext> for the disk to grow. Firebase budget
          alerts don’t stop Firestore, and the <Ext href={SRC.firebaseSpendCaps}>spend caps</Ext> added in 2026 only
          cover some services, such as Cloud Functions, App Hosting and AI Logic.
        </li>
        <li>
          <strong>AI builders and Postgres tools plug straight in.</strong> It’s the default for Lovable and Bolt, and
          you get <Ext href={SRC.branching}>branching</Ext>, which spins up a separate database for each PR, and can
          use Postgres ORMs and migration tools as they are.
        </li>
      </ul>

      <h2 id="pricing">Pricing: Firebase when small, Supabase once reads pile up</h2>

      <p>
        The two bill differently. Firebase charges each time you read or write a document; Supabase charges $25 a month
        (Pro) plus the compute (server size) you pick for each project. Here is the same app priced both ways.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>App (per month)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Side project: 1,000 MAU, 20,000 reads a day, 0.8 GB of data</th>
              <td className="tabular-nums">$0</td>
              <td className="tabular-nums">$25 (over 500 MB, so Pro). $0 if under 500 MB and used every week</td>
            </tr>
            <tr>
              <th scope="row">
                Growing: 50,000 MAU, 2 million reads and 500,000 writes a day, 20 GB of data, 200 GB of egress
              </th>
              <td className="tabular-nums">About $56</td>
              <td className="tabular-nums">About $32 (Small) to $77 (Medium)</td>
            </tr>
            <tr>
              <th scope="row">Read-heavy: as above, but 10 million reads a day and 1 TB of egress</th>
              <td className="tabular-nums">About $224</td>
              <td className="tabular-nums">About $145 (Medium) to $195 (Large)</td>
            </tr>
            <tr>
              <th scope="row">Auth only: 500,000 MAU</th>
              <td className="tabular-nums">$0. $2,115 if you move to Identity Platform for MFA</td>
              <td className="tabular-nums">$1,300 (beyond the 100,000 included in Pro; TOTP MFA included)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Firebase is priced from <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> us-central1 rates and{' '}
        <Ext href={SRC.identityPricing}>Identity Platform</Ext> pricing, Supabase from the{' '}
        <Ext href={SRC.supabasePricing}>Pro plan</Ext> and <Ext href={SRC.supabaseCompute}>compute</Ext> prices. The
        same data is assumed to take the same space on both, and file storage and functions are left out. Firestore
        bills at least one read per query, and also counts as reads the documents skipped with offset and the{' '}
        <code>get()</code> and <code>exists()</code> calls in security rules, so actual reads tend to run higher. The
        compute you need depends on your queries, so it’s given as a range, and the two 20 GB examples assume
        Supabase’s spend cap is off.
      </p>

      <p>
        Small apps are close to free on Firebase, and as reads grow, Firebase, which charges per document, is the first
        to get expensive. Once you reach hundreds of thousands of users, Firebase wins on auth unless you need MFA or
        SAML. On Supabase, compute size sets the cost, so measure your load before you choose.
      </p>

      <h2 id="caveats">Weak spots to know before you choose</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>Products get retired often.</strong> <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> shut down in
          August 2025, and <Ext href={SRC.studioSunset}>Firebase Studio</Ext> (March 22, 2027),{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext> (March 31, 2027),{' '}
          <Ext href={SRC.mlSunset}>Firebase ML</Ext> (June 15, 2027) and{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext> (September 30, 2027) are due to shut down.
        </li>
        <li>
          <strong>The free tier is shrinking.</strong> Cloud Storage has required Blaze since February 2026, and since September
          2026 <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> bills above 100,000 fetches a day on Blaze and
          throttles Spark projects (for existing projects, from December 2026 on Spark and February 2027 on Blaze).
        </li>
        <li>
          <strong>Problems on Google’s side can take your app down.</strong> On September 29, 2026, a single response
          from Google’s servers made iOS apps that hadn’t shipped an update <Ext href={SRC.iosCrash}>crash</Ext> inside
          the Firebase Analytics SDK.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>Paid plans charge for compute per project.</strong> Pro’s $10 credit covers one Micro (about $10 a
          month), so each additional project adds about that much, and the number of connections is tied to compute
          size (Micro allows 60 direct connections).
        </li>
        <li>
          <strong>Availability guarantees are weak.</strong> An uptime <Ext href={SRC.supabaseSla}>SLA</Ext> comes only
          with the Enterprise plan (99.9%), and regular projects run on a single Postgres server{' '}
          <Ext href={SRC.multigres}>with no automatic failover</Ext>. On February 12, 2026, a configuration error by
          Supabase itself took down every service in the us-east-2 region for{' '}
          <Ext href={SRC.supabaseIncident}>3 hours 42 minutes</Ext>. Firestore’s{' '}
          <Ext href={SRC.firestoreSla}>SLA</Ext> is 99.999% (multi-region) and 99.99% (regional).
        </li>
        <li>
          <strong>An RLS mistake means exposed data.</strong> An October 2026{' '}
          <Ext href={SRC.upguard}>UpGuard report</Ext> looked at about 300,000 domains with signs of using Supabase and
          found 16,326 databases with tables anyone could read. That’s an app configuration problem, not a platform flaw
          (Firebase is the same if you get security rules wrong), and since October 30, 2026, Supabase{' '}
          <Ext href={SRC.explicitGrants}>no longer exposes new tables</Ext> to the API automatically.
        </li>
        <li>
          <strong>A lot is changing.</strong> The old anon and service_role keys are set to be{' '}
          <Ext href={SRC.apiKeys}>deprecated by the end of 2026</Ext>, so old tutorials and AI-written code have to move
          to the new keys, and Queues and Vault are in alpha and Cron in beta (
          <Ext href={SRC.supabaseFeatures}>feature list</Ext>).
        </li>
      </ul>

      <h2 id="choose">Which to pick when</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Pick</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">A mobile app that needs push, crash reports and analytics</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">An app that has to work offline</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">A low-traffic side project you want to keep running for free for a long time</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">An app that will have hundreds of thousands of users or more, without MFA</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">An app with relational data where SQL, joins and foreign keys are central</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">An app with very heavy reads and egress</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">An app built with AI builders like Lovable or Bolt, or with Postgres tools</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">An app you may need to move or self-host later</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">An app with little data that must have a cap on its monthly bill</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        You can also mix them. Supabase officially supports{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth as a third-party auth provider</Ext>, so you can keep
        auth, push and crash reports on Firebase and put only your data on Supabase.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 databases</Ext>,{' '}
          <Ext href={SRC.soCloud}>cloud development</Ext>, <Ext href={SRC.soMethodology}>methodology</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>, <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>
          , <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext>: usage
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase Series F</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>, <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>v0 databases</Ext>,{' '}
          <Ext href={SRC.aiStudio}>Google AI Studio integration</Ext>: scale and AI builders
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>SQL Connect announcement</Ext>,{' '}
          <Ext href={SRC.sqlConnectPricing}>SQL Connect pricing</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>Firestore release notes</Ext>, <Ext href={SRC.pipelines}>Pipelines</Ext>
          , <Ext href={SRC.aggregation}>aggregation</Ext>, <Ext href={SRC.vectorSearch}>vector search</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>MongoDB compatibility</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase pricing</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>Firebase no-cost products</Ext>,{' '}
          <Ext href={SRC.authLimits}>Authentication limits</Ext>, <Ext href={SRC.offline}>Firestore offline</Ext>,{' '}
          <Ext href={SRC.projectQuota}>project limits</Ext>, <Ext href={SRC.storageOnBlaze}>Storage plan changes</Ext>
          , <Ext href={SRC.supabasePush}>Supabase push</Ext>, <Ext href={SRC.supabaseOffline}>PowerSync</Ext>,{' '}
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>,{' '}
          <Ext href={SRC.supabasePausing}>project pausing</Ext>,{' '}
          <Ext href={SRC.supabaseTotp}>Supabase TOTP MFA</Ext>, <Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>,{' '}
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore pricing</Ext>,{' '}
          <Ext href={SRC.identityPricing}>Identity Platform pricing</Ext>,{' '}
          <Ext href={SRC.supabasePricing}>Supabase pricing</Ext>, <Ext href={SRC.supabaseCompute}>compute and disk</Ext>
          , <Ext href={SRC.supabaseDiskSize}>database size</Ext>,{' '}
          <Ext href={SRC.supabaseSpendCap}>Supabase spend cap</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>Firebase spend caps</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres extensions</Ext>, <Ext href={SRC.selfHosting}>self-hosting</Ext>
          , <Ext href={SRC.branching}>branching</Ext>, <Ext href={SRC.emulator}>Firebase emulator</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>Firestore export</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth on Supabase</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>, <Ext href={SRC.remoteConfigPricing}>Remote Config pricing</Ext>
          , <Ext href={SRC.iosCrash}>iOS Analytics crash</Ext>: changes at Firebase
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>, <Ext href={SRC.supabaseSla}>Supabase SLA</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>, <Ext href={SRC.supabaseIncident}>February 2026 outage</Ext>,{' '}
          <Ext href={SRC.upguard}>UpGuard study</Ext>, <Ext href={SRC.explicitGrants}>table exposure change</Ext>,{' '}
          <Ext href={SRC.apiKeys}>API key changes</Ext>, <Ext href={SRC.supabaseFeatures}>Supabase feature list</Ext>
        </li>
      </ul>
    </>
  );
}
