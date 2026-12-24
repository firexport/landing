import "@/pages/index/index.css";

import React from 'react';

import EnglishOnlyNotice from '@/components/shared/EnglishOnlyNotice';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { siteConfig } from '@/data/config/site';
import { useLocalizePath } from '@/lib/i18n/react';
import { formatDate } from '@/lib/utils';
import { updated } from './updated';

// The privacy policy of the extension and this site. The Chrome Web Store listing links to this page (privacyPath in
// data/config/site.ts), so keep the path.
//
// It names kinds of data, not events or properties (docs/content.md "Privacy policy" says when to change it).
//
// English only, on every locale's page (/ko/privacy/ has a Korean header and footer, a note saying so, and
// this English text): one text to keep exact. The English URL is the canonical one (+Head.tsx).

// Every section has an anchor, so a single section can be linked on its own (/privacy/#analytics).
export default function Page() {
  const localize = useLocalizePath();
  const email = siteConfig.supportEmail;
  const mailto = <a href={`mailto:${email}`}>{email}</a>;

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <article lang="en" className="mx-auto max-w-3xl break-words prose prose-slate dark:prose-invert prose-headings:scroll-mt-8 prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>Privacy Policy</span>
          </p>

          <h1>Privacy Policy</h1>

          <EnglishOnlyNotice kind="privacy" />

          <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
            Last updated <time dateTime={updated}>{formatDate(updated)}</time>
          </p>

          <p>
            This policy explains what the Firexport browser extension (“Firexport”, “we”) and its website{' '}
            <a href="/">firexport.dev</a> collect, why, and who receives it. Questions or requests: {mailto}.
          </p>

          <h2 id="summary">Summary</h2>
          <ul>
            <li>The files you export and anything you copy are created in your browser. We never upload them.</li>
            <li>
              What Firexport reads to export your Authentication users (including their email addresses and
              phone numbers), security rules, indexes and query insights stays in your browser. Analytics about
              those exports add only counts.
            </li>
            <li>
              Firexport sends usage analytics to Mixpanel, including the email address signed in to the Firebase
              Console and the address of the console page. If that address holds a query, its filter values are
              masked first. When a Firestore export seems to have gone wrong, they also include a few document IDs
              and field names from it (never the values), or the text of the error that stopped it, which can quote
              a piece of the data.
            </li>
            <li>
              When Firexport can no longer read part of the Firebase Console, it tells our server which part, with its
              version, your browser and the console’s language: never your project, data or email address.
            </li>
            <li>
              If you sign in with Google and allow Firexport to import a file into your Firebase project, save a
              document edit, change a document or collection ID, view a document’s history, fill in values the
              console cut short in a query editor export or chart, run code in Script, create an index from a query
              explain, or edit or add Authentication users, the data goes straight between your browser and Google, and Google’s access token
              stays in your browser.
              We never receive either.
            </li>
            <li>
              While you are signed in with Google, your quick queries, the fields you chose to show in the Panel
              view’s document lists and a few Firexport settings are stored in our database on Google Cloud under your
              Google account’s email address, so you can get them back on another computer (
              <a href="#cloud-save">section 3</a>).
            </li>
            <li>
              “Ask Gemini” in the quick query form, the box above your quick queries, “Gemini suggestion” on a
              chart of a query result, the box and Fix button in the Script editor and “Ask Gemini” on a query explain
              write a question into the Firebase Console’s own Gemini panel, with the query, what you typed, the names
              and types of the result’s fields, or the code in the editor, what its last run read and what kind of
              result or error it ended with, Google’s query explain, and the database’s collection paths and field
              names. The console sends it to Google under your account,
              never to us (
              <a href="#quick-query-names">section 3</a>).
            </li>
            <li>Licenses and payments go through Lemon Squeezy. We never see your card details.</li>
            <li>
              We don’t sell your data, use it for advertising, or share it with anyone other than the services
              in <a href="#sharing">section 5</a>.
            </li>
          </ul>

          <h2 id="in-your-browser">1. What stays in your browser</h2>
          <ul>
            <li>
              To create an export, Firexport reads what the Firebase Console page shows (Firestore query
              results, Authentication users, security rules, indexes or query insights), along with the data the
              console loads for them, or the result of a Script run. A query insights export includes a sample of each query as it
              ran, which can contain the document paths the page hides and the values the query filtered by. This
              data stays in that tab and is gone when you reload or close it. Exports don’t use your Firebase
              credentials or call Firebase on their own, with one exception that you choose: an export or a chart of
              the Enterprise query editor’s result can read the documents that have values the console cut short, to
              fill in the originals. Firexport calls Firebase only for that and when you start an import,
              save a document edit, change a document or collection ID, open a document’s history, run code in
              Script, create or delete an index from a query explain, or edit or add an Authentication user, with the
              permission you allowed, and to list your Firebase projects in the
              toolbar popup (<a href="#google-account">section 2</a>).
            </li>
            <li>
              Authentication users include your users’ email addresses, phone numbers, names and sign-in
              details. Firexport keeps only what it puts in the file or shows in the user details card or the Edit
              user window: never password hashes or salts, and not what you type in the search box. Your users’ data
              leaves your browser only in a file you save, a user you copy to your clipboard, or the changes you save
              to your own project when you edit or add a user (<a href="#google-account">section 2</a>). It is never
              sent to us or anyone else.
            </li>
            <li>Firexport reads security rules from the console’s editor without using your clipboard.</li>
            <li>
              The chart button on a query result, in the query builder, the Enterprise query editor and Script,
              draws a chart in that tab from the results already loaded there. It doesn’t read from Firebase, except for cut
              values when you choose that (<a href="#google-account">section 2</a>). The chart and its settings stay
              in that tab and are gone when you reload or close it. The chart leaves the tab only as the picture or
              data you copy or save, and the names and types of the result’s fields, never their values, only in a
              question to Gemini (<a href="#quick-query-names">section 3</a>).
            </li>
            <li>
              The Script view, at the end of the Firestore data tab’s view switch, runs the JavaScript you write in a
              hidden page of the extension that can’t reach the network (<a href="#google-account">section 2</a>).
              Firexport keeps the last code you wrote for each database, up to 100 databases, in your browser’s
              extension storage, not in cloud save. What a run returns, logs or fails with stays in that tab until you
              run again there, reload or close it, and leaves the tab only in a file you export or a chart you copy or
              save. The code leaves your browser only in a question to Gemini, when you ask Gemini to write code or
              about a row of the Query explain tab (<a href="#quick-query-names">section 3</a>).
            </li>
            <li>
              So that Gemini can write Script code with your real collections and fields, Firexport keeps the structure
              of each Firestore database you use in the console: its collection paths, with {'{id}'} in place of
              document IDs, and the names (map keys included) and types of the fields seen in them and whether some
              documents lack them, up to 1,000 collections per database. Never field values or document IDs. It learns them from the console’s
              Firestore responses in that tab and from your Script runs, and reads a few documents when that isn’t
              enough (<a href="#google-account">section 2</a>). A field not seen for 30 days in a collection seen again
              is dropped. The structure stays in your browser’s extension storage, not in cloud save, and leaves your
              browser only in a question to Gemini, when you ask Gemini to write code or about a row of Script’s Query
              explain tab (<a href="#quick-query-names">section 3</a>).
            </li>
            <li>
              Gemini’s answer to “Ask Gemini” on a query explain (<a href="#quick-query-names">section 3</a>) stays in
              that tab, in a box under the explain, until the next run there, and is gone when you reload or close the
              tab. For an index created from that box (<a href="#google-account">section 2</a>), Firexport keeps, for
              up to 7 days and the last 20, the database, the query it was made for (the query editor’s text, or the
              collection path and condition of Script’s row), the index’s collection and fields, Google’s names for
              the index and its creation, and the read units and latency before and after, so that the box can show the
              progress and the comparison when you come back. They stay in your browser’s extension storage, not in
              cloud save.
            </li>
            <li>
              Console usage counts the Firestore reads, writes and deletes that the Firebase Console and Firexport
              make in your browser, by cause, database and collection. To count the console’s, Firexport looks at the
              console’s Firestore requests and responses in that tab and keeps only the counts, never the documents or
              values in them. On Free, it counts only your active project (<a href="#google-account">section 2</a>).
              The counts stay in your browser for up to 30 days and are never sent anywhere.
            </li>
            <li>
              Quick queries you save (their names and the fields, operators and values they sort or filter by) stay
              in your browser, unless you sign in with Google (<a href="#cloud-save">section 3</a>) or ask Gemini to
              name one (<a href="#quick-query-names">section 3</a>). What you type in the box above them stays in
              that tab until its query runs or you reload or close the tab, and leaves the tab only in a question to
              Gemini (<a href="#quick-query-names">section 3</a>). Running a quick query, or the query Gemini answers
              with, is the same as running that query in the console yourself.
            </li>
            <li>
              Firexport keeps your license key, settings, quick queries, the fields you chose to show in the Panel
              view’s document lists, Console usage counts, the last Script code and the structure of each database, the
              indexes created from a query explain in the last 7 days, which news you’ve seen, the Google accounts
              you signed in with and the permissions they allowed, the ID of your active project (
              <a href="#google-account">section 2</a>), a random installation ID, and analytics not yet
              sent in your browser’s extension storage. Your license key is also synced to your other signed-in browsers, so your license works
              there.
            </li>
            <li>
              Uninstalling Firexport removes all of this from your browser. What cloud save stored stays until it
              expires or you ask us to delete it (<a href="#retention">section 6</a>).
            </li>
          </ul>

          <h2 id="google-account">2. Signing in with Google and permissions</h2>
          <p>
            Firexport has one Google sign-in. Signing in turns on cloud save (
            <a href="#cloud-save">section 3</a>). Importing, saving a document edit in one write, changing a
            document or collection ID, document history, filling in cut values in a query editor export or chart,
            running code in Script, creating an index from a query explain, Edit user
            and the advanced Add user read or change data in
            your own Firebase project, so they also need a permission at Google instead of reading the console page.
            Google asks only when you click Sign in or Allow access, in the Firexport toolbar popup, an import window,
            the document editor, the Change document ID or Change collection ID window, the Document history window,
            the cut values window of a query editor export or chart, the Script view (Allow access and run, Allow access and scan),
            the box under a query explain (Allow access and create index), the Edit user window or the advanced Add user window. If you are not signed in yet, one Google window asks for the sign-in and that
            permission together, and you can leave the permission unchecked. A window that asks for Cloud Firestore
            or Identity Toolkit also asks for the project list permission (below), which you can also leave
            unchecked. These features use the account signed
            in to the console. Permissions belong to your Google account, so when that account signs in to Firexport
            on another computer, the permissions it allowed come with it.
          </p>
          <p>Firexport may ask Google for:</p>
          <ul>
            <li>
              <strong>Your email address</strong>, to show which account is signed in and that it is the one signed
              in to the console.
            </li>
            <li>
              <strong>Your basic profile</strong> (name and profile photo), every time you sign in. It marks the
              account as signed in to Firexport, which lets Firexport sign it in again without a window (
              <a href="#cloud-save">section 3</a>).
            </li>
            <li>
              <strong>Cloud Firestore</strong> (Google’s consent screen calls it Cloud Datastore), for Firestore
              import, document edits, changing document and collection IDs, document history, filling in cut
              values in query editor exports and charts, Script, and creating and deleting an index from a query
              explain.
            </li>
            <li>
              <strong>Identity Toolkit</strong>, Google’s API for Firebase Authentication users, for Authentication
              import, Edit user and the advanced Add user. Firexport asks for it only when you allow it from one of
              those windows or the toolbar popup.
            </li>
            <li>
              <strong>Firebase, read-only</strong> (the toolbar popup calls it Project list), to list the Firebase
              projects the account can see, so you can choose your active project (below). This permission would let
              an app view your Firebase projects and their settings; Firexport uses it only for that list. Firexport
              asks for it together with Cloud Firestore or Identity Toolkit, or when you allow it in the toolbar
              popup.
            </li>
          </ul>
          <p>
            Before version 1.4.16, Authentication import asked for the broader <strong>Firebase</strong> permission
            instead. Firexport no longer asks for it or uses it.
          </p>
          <p>
            Firexport uses the Cloud Firestore and Identity Toolkit permissions only for these features, only when you
            start them, and only on the Firebase project shown on screen:
          </p>
          <ul>
            <li>
              <strong>Firestore import</strong> writes the rows of your file or pasted text into the collection
              whose import icon you clicked, as you previewed them. Without the Cloud Firestore permission, it can
              instead create up to 100 new documents by filling in the console’s own Add document dialog, with the
              console’s own session.
            </li>
            <li>
              <strong>Authentication import</strong> creates the users in your file or pasted text. It never changes
              or deletes existing users, and it never imports password hashes.
            </li>
            <li>
              <strong>Edit user</strong> reads one user when you choose it from that user’s row menu: their sign-in
              details, profile, linked providers and custom claims, never their password hash. When you save, it reads
              the user again and writes only the fields you changed. If another user already has the new email
              address, phone number or provider account, or the user changed after it was read, nothing is written.
              Google’s reply to a save, which can carry that user’s sign-in tokens, is discarded.
            </li>
            <li>
              <strong>Advanced Add user</strong> creates one user with the fields you fill in. It first checks that no
              user has that UID, email address, phone number or provider account; if one does, nothing is created. A
              password you set goes to Google, which keeps only its hash.
            </li>
            <li>
              <strong>Document edit</strong> saves the changes you made in the editor to that one document, in a
              single write, when the account signed in to the console has allowed the Cloud Firestore permission. If
              the document changed after you opened the editor, nothing is written. Without it, the editor saves
              through the console’s own field editor instead, as before.
            </li>
            <li>
              <strong>Change document ID</strong> moves one document to the new ID you enter. When you press
              Change ID, it reads that document and every document in its subcollections, then creates them under
              the new ID and deletes the originals, in a single write. With subcollections, it shows how many
              documents it will move before you confirm. If the new ID is taken or anything changed after it was
              read, nothing is written.
            </li>
            <li>
              <strong>Change collection ID</strong> moves every document in one collection to the new collection ID
              you enter. When you press Change ID, it reads those documents and every document in their
              subcollections, and checks whether the new ID already has documents. With more than one document, it
              shows how many it will move before you confirm. Up to 250 documents, it creates them under the new ID
              and deletes the originals in a single write. A bigger collection moves in batches, each creating and
              deleting the same documents, so if it stops partway the rest stay under the old ID. If the new ID
              already has documents, nothing is written unless you choose Merge, and a document with the same ID is
              never overwritten. If anything changed after it was read, that write doesn’t happen.
            </li>
            <li>
              <strong>Document history</strong> reads the past versions of one document that Firestore keeps
              (point-in-time recovery: the last hour, or up to 7 days if you turned it on for the database), plus
              the database’s recovery setting, when you open it from that document. Each version shown is one read.
              When you restore, it writes the version you chose back to that document, all of it or the fields you
              checked, in a single write after you confirm. If the document changed after it was read, nothing is
              written. Subcollections are not touched.
            </li>
            <li>
              <strong>Export with originals</strong> fills in the values the Firebase Console cut short in an
              Enterprise query editor result: long strings and bytes, large arrays and maps, and vectors. When
              Firexport can fill them in, a window comes up before the file is written and says how many values are
              cut and how many documents it would read. If you choose Export with originals there, it reads only the
              documents that have a cut value, one read each, and fills in the cut places. Nothing is written to
              your project, and what it reads goes only into the file you save. Without the Cloud Firestore
              permission, the window says it is needed and used to read only those documents. “Don’t show again”
              keeps the choice you make there as a setting: Always reads on later exports without the window, and
              Never doesn’t read. The setting stays in your browser’s extension storage, not in cloud save, and you
              can change it in the toolbar popup’s settings (Cut values).
            </li>
            <li>
              <strong>Chart with originals</strong> does the same for a chart of an Enterprise query editor result,
              with the same window and the same setting. It comes up only when a field the chart groups by, splits
              by or counts the distinct values of has cut values, and reads only the documents where that field is
              cut, one read each. What it reads stays in that tab, for that result’s chart, and nothing is written to
              your project.
            </li>
            <li>
              <strong>Script</strong> runs the JavaScript you write against the database on screen when you press
              Run, with the permissions the signed-in account has in that project, so your security rules don’t apply.
              It reads, writes and deletes what your code asks for. Read-only is on for every database until you turn
              it off, and turning it off lasts only for that database in that tab; while it is on, Firexport refuses a
              write or delete before it reaches Google. Your code runs in a hidden page of the extension that can’t
              reach the network: Firexport passes its requests to Google, and Google’s access token never reaches your
              code. To list what each request read in the Query explain tab, Firexport adds Google’s query explain
              option to the queries your code sends and takes Google’s explain out of the response before your code
              gets it; the explain stays in that tab, and goes nowhere unless you copy it. For this it also reads the
              database’s settings when a run starts, to tell whether it is an Enterprise database. When you ask Gemini to write code there, Firexport also reads the database’s settings to tell
              whether it is an Enterprise database. To learn the database’s structure (
              <a href="#in-your-browser">section 1</a>), it also reads with that permission: when you ask Gemini (in the
              box, or about a row of the Query explain tab) and it hasn’t listed the top-level collections in the last 10 minutes or hasn’t read some of them yet, the list
              of top-level collections and, from each of up to 100 collections it hasn’t read, 10 documents (and the
              next 10 when there are 10), the list of subcollections under up to 3 of them and 5 documents
              from each of up to 5 of those subcollections, or, for a collection that has no documents of its own, one
              document ID, the list of subcollections under it and 5 documents from each of up to 5 of them, stopping
              at 2,000 reads. The question waits for this for up to 20 seconds, and the reading goes on after it is
              asked, so that the next question has it. When you press Scan, next to the box, it reads the collection
              lists and up to 5 documents (or document IDs, where there are no documents) of each collection, down to
              three levels of subcollections, stopping at 2,000 reads. It keeps only the structure, never the documents, and adds these reads to
              Console usage under Script.
            </li>
            <li>
              <strong>Create index</strong>, in the box under a query explain of an Enterprise database (Script and the
              query editor), creates the one composite index shown there in the database on screen when you press it.
              Firexport sends Google only that index: its collection, fields and directions. While Firestore builds it,
              Firexport reads that creation’s progress from Google every 5 seconds. Firestore builds the index from
              your documents; Firexport reads and writes no documents for it. When you run the query again, it
              compares Google’s explain before and after in your browser. <strong>Delete index</strong> deletes only the
              index it created there. The index stays in your project until you delete it, there or in the console’s
              Indexes tab.
            </li>
          </ul>
          <p>
            On the Free plan, Firexport works in one Firebase project, your active project: the project
            you activate the first time a feature asks you to. Firexport never uses the project list permission to read your databases or
            users. When you open the Google account view in the Firexport toolbar popup, Firexport asks Google for the
            Firebase projects that each signed-in account which allowed it can see, and shows their IDs and names in
            the Active project list there. Choosing one makes it your active project. The list comes straight from Google to
            the popup and is not stored; only the active project’s ID is kept, in your browser’s extension storage.
            On Free, choosing another active project deletes the quick queries of every project but the new one and
            puts your settings back to their defaults, the fields and columns you chose included, in your browser and
            in cloud save (<a href="#cloud-save">section 3</a>). It also deletes, in your browser, the Console usage
            counts and the last Script code and the structure kept for every database. The popup asks first.
          </p>
          <p>
            When an import window opens, Firexport also checks with Google, without showing a window, that the
            permission of the account signed in to the console still works.
          </p>
          <p>
            Your file, pasted text, document changes, the documents you move, the past versions you view or
            restore and the users you edit or add are read in your browser and go from there straight to Google,
            into your project. What your Script code reads and writes goes straight between your browser and
            Google. What Firexport reads to fill in an export comes from Google straight to your browser
            and goes nowhere but the file you save. Google’s access token stays in your browser’s session
            storage and is gone when you close the browser. The signed-in account’s email address and the
            permissions it gave stay in the extension’s storage. None of this is sent to us or to anyone other than
            Google. For imports, analytics record only that an import window was opened. For document edits, they
            record whether a save went through Google or the console, whether it worked, how long it took and how
            many fields and writes it had. For a changed document or collection ID, they record whether it worked,
            how long it took, how many documents, subcollections, reads, writes and batches it had, and whether you
            chose Merge. For document history, they record
            that the window was opened, whether reading or restoring worked, whether point-in-time recovery was on,
            how many versions and reads it took, which kind of restore it was and how many fields it changed. For
            Edit user and adding users, they record that the window was opened, which way of adding a user you
            chose, whether reading or saving worked, how long it took, which kinds of fields were set or changed
            (that the email changed, not the email) and how many custom claims and providers there were. For
            Script, they record whether each run finished, failed or was stopped, whether it wrote anything, a range
            of how many documents it read, whether Read-only was on and whether it stopped asking for query explain,
            that the Query explain tab was shown for a run (and whether the database is Enterprise), which kind of
            row was opened or copied there (a query, a count, a pipeline, …), and for Scan, whether it finished, failed or
            was stopped and ranges of how many collections it found and documents it read. For Create index, they
            record each step: that it was requested, built, compared after you ran the query again (whether the new
            index was used, and the read units before and after), deleted, already existed or failed (no access, no
            permission in the project, or another error, and whether in creating or deleting), and whether it was in
            Script or the query editor and on a database with MongoDB compatibility. Apart from the page address and
            the account email that all analytics from the console carry (<a href="#analytics">section 3</a>), never
            your file, the documents or users, your code or what it returned or logged, collection or field
            names, what was written, or the token. An export of a
            result with cut values is recorded like any export (<a href="#analytics">section 3</a>), with how many
            values were cut and filled in, how many documents were read, whether the window came up and asked for
            the permission, and what was done with the cut values (filled in, exported as they were, or why they
            couldn’t be filled in); never the values or which documents were read. Filling in cut values for a chart
            is not recorded.
          </p>
          <p>
            Firexport doesn’t use data from Google APIs for advertising or to train AI models, and doesn’t share it
            with anyone. Firexport’s use and transfer to any other app of information received from Google APIs will
            adhere to the{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
          <p>
            To sign out, click the account icon in the Firexport toolbar popup and then Sign out next to the account.
            Firexport removes the account from your browser and asks Google to revoke its access, which removes the
            sign-in and every permission it allowed, so that account is signed out of Firexport on all your
            computers and cloud save stops for it. What cloud save stored stays (<a href="#retention">section 6</a>).
            You can also remove Firexport’s access at{' '}
            <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. Uninstalling
            Firexport removes the signed-in accounts from your browser, but Google keeps the sign-in and permissions
            until you sign out first or remove them there.
          </p>

          <h2 id="what-we-collect">3. What we collect</h2>

          <h3 id="analytics">Usage analytics</h3>
          <p>
            Firexport sends usage analytics to Mixpanel so we can tell whether it works and where people get
            stuck between installing it and exporting. They are identified by a random installation ID and
            include:
          </p>
          <ul>
            <li>
              <strong>Installation and device</strong>: when Firexport was installed, its version, your browser,
              operating system, screen size and the language of the Firebase Console.
            </li>
            <li>
              <strong>Approximate location</strong>: your IP address, which Firexport looks up through ipify and
              Mixpanel uses to estimate your country, region and city.
            </li>
            <li>
              <strong>Firebase Console page</strong>: the address of each Firebase Console page you open, also where
              you don’t use Firexport. It includes your Firebase project ID and whatever path the console puts in it:
              on Firestore pages, the collection or document path and the query. The filter values of the query
              are masked before they leave your browser: every letter becomes “x” and every digit “0”. Its field
              names, operators, sort order and limit are sent as they are.
            </li>
            <li>
              <strong>Firebase Console account</strong>: the email address of the Google account signed in to
              the console. It is also saved on the Mixpanel profile for your installation.
            </li>
            <li>
              <strong>How you use Firexport</strong>: which parts of it you open, your plan, which settings you
              have turned on, how many quick queries you have saved (the number, not the queries), how many fields
              you chose to show in a document list (the number, not their names), for each chart of a query result
              its kind, which of its settings you change and how you copy or save it (never its fields, values or
              title), and for each
              export the format and options, row counts, how long it took, whether it worked, how many
              values of each type it had (the types, not the values) and how many values the console had cut short
              (<a href="#google-account">section 2</a>). At installation, how many Firebase Console
              tabs were open (the number only).
            </li>
            <li>
              <strong>License and purchase</strong>: whether you have a license, the number Lemon Squeezy gave to
              its key (not the key itself), and the order details Lemon Squeezy returns when you activate it (order
              ID, product and price, not your name or email address).
            </li>
          </ul>
          <p>
            For exports of Authentication users, security rules, indexes and query insights, and for copying a
            user from the user details card, the analytics add only counts, the format and whether it worked: never your
            users’ email addresses, phone numbers, names or IDs, the text of your rules, the collections and fields
            of your indexes, or your queries.
          </p>

          <h3 id="export-problems">When an export seems to have gone wrong</h3>
          <p>
            If Firexport finds that a file exported from Firestore data may not match the data in the console,
            the analytics for that export also include the document IDs and field names of up to 3 affected rows,
            or, if rows are missing, how many rows each page of the console’s table had, so we can find out what
            went wrong. They don’t include the values stored in those documents.
          </p>
          <p>
            If exporting Firestore data or copying a document stops with an unexpected error, the analytics include
            the text of that error, which can quote a piece of the data it stopped at. Exports of Authentication
            users, security rules, indexes and query insights include neither.
          </p>

          <h3 id="earlier-versions">What earlier versions send</h3>
          <p>
            Up to version 2.0.8, Firexport’s analytics also include the title of the console page, the filter values
            of a query, your license key and activation ID, the purchaser email when you activate a license, and, for
            a Firestore export that seems to have gone wrong, one affected row with its original document. Later
            versions don’t send these, except for analytics an earlier version had not sent yet when it was updated
            (kept for up to 7 days). Browsers update extensions on their own; until yours has, this still applies.
          </p>

          <h3 id="console-changes">When the Firebase Console changes</h3>
          <p>
            Firexport relies on how the Firebase Console works. When it finds that it can no longer read something
            there (a response from the console has changed shape, or a part of the page it attaches to never
            appears), it sends a short report to our server on Google Cloud (Firebase) so we can fix Firexport
            quickly: which part failed, the extension version, your browser and its version, the language of the
            console, whether the database is Standard or Enterprise edition, and the names of the top-level fields
            in the response it could not read (never their values). It never sends your project ID, the page
            address, your email address, your installation ID, your documents or any counts. Each part is reported
            at most once a day. In Firefox, nothing is sent if you turned off “technical and interaction data”. The
            same report is also recorded in the usage analytics.
          </p>

          <h3 id="extension-pages">Pages Firexport opens on firexport.dev</h3>
          <ul>
            <li>
              <strong>After you install</strong>, if no Firebase Console tab is open, your browser opens a page
              that shows what Firexport can do. It records in Mixpanel that the page opened and whether you went on
              from it to the Firebase Console.
            </li>
            <li>
              <strong>After you uninstall</strong>, your browser opens a goodbye page. It records the removal in
              Mixpanel and offers an optional survey. If you answer, we store your answers, and your email
              address if you choose to give it, in our Firestore database on Google Cloud (Firebase). We use that
              email only to reply to you.
            </li>
          </ul>
          <p>
            Firexport gives both pages your installation ID and basic installation details (such as the
            install date, extension version, browser and language), never your email address, so that what they
            record joins your installation’s analytics. The welcome page keeps these in that browser tab until you
            close it.
          </p>

          <h3 id="feedback">Feedback</h3>
          <p>
            Feedback goes to <a href="https://github.com/firexport/firexport/issues">Firexport’s issues on GitHub</a>.
            The links in the Firexport toolbar popup and on <a href="/feedback/">firexport.dev/feedback</a> open a new
            issue there. The popup’s link for a bug fills in your Firexport version, your browser’s name and version, and
            the language Firexport is shown in, which you can change. The link Firexport shows in the console after an
            unexpected error adds which screen it was, what failed and a short error code, and none of your data. Nothing
            is posted until you submit the issue. An issue is public, and GitHub handles it under the{' '}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              GitHub privacy statement
            </a>
            .
          </p>
          <p>
            Firexport 2.1.0 and earlier have a feedback form in the popup instead, and firexport.dev/feedback had one until
            December 24, 2026. If you send a message with that form, we store your message, the topic you picked, your
            email address if you choose to give it, and the language of the page, in our Firestore database on Google
            Cloud (Firebase). From the popup, Firexport adds its version, your browser and your installation ID, so we
            can look into what happened; in Firefox, the installation ID is left out if you turned off “technical and
            interaction data”. It never adds your Firebase Console email or the console page address. We use your
            email only to reply to you. A message you have started but not sent stays in your browser until you send
            it, or until Firexport updates to a version without the form.
          </p>

          <h3 id="cloud-save">Cloud save</h3>
          <p>
            Cloud save is on for every Google account you sign in with (<a href="#google-account">section 2</a>); it has
            no separate switch. When you sign in, Firexport also signs you in to our Firebase project with that Google
            account, which creates an account record there holding your email address, the name and profile photo link
            from your Google profile, your Google account ID and when you last signed in. The Firebase Console shows a
            “Sign in and remember settings” button at the end of the quick query list, of the Panel view’s “Fields in
            list” box and of the Authentication users table’s “Columns” box, and in the export settings, whenever the
            console’s account isn’t signed in.
          </p>
          <p>While an account is signed in, Firexport stores in our Firestore database on Google Cloud, under its email address:</p>
          <ul>
            <li>
              your quick queries: their names and the fields, operators and values they sort or filter by, which can
              include your app users’ data such as email addresses, and the Firebase project ID each belongs to;
            </li>
            <li>
              the fields you chose to show in the Panel view’s document lists (“Fields in list”): their names and the
              Firebase project ID, database and collection ID each choice is for;
            </li>
            <li>
              five settings: your export options, the query explain view, whether the Console usage tab is hidden, your
              display settings (the popup theme and whether the Firexport logo is hidden in the console) and which of
              Firexport’s extra columns the Authentication users table shows (the column names, not your users’ values);
            </li>
            <li>the Firexport version and when it was saved.</li>
          </ul>
          <p>
            They are stored as they are, not end-to-end encrypted, so we can read them. Firexport saves them when they
            change, and again at least every 30 days while you use it so they don’t expire. A quick query or a choice
            of fields is saved under the account signed in to the Firebase Console for its project, and only if that
            account is signed in to Firexport. With more than one computer, cloud save keeps the quick queries from
            all of them and the settings and field choices you changed last.
          </p>
          <p>
            The first time you open a project’s Firestore page on a computer where the account is signed in, Firexport
            adds the quick queries from cloud save that are missing there. Opening the Firebase Console also signs the
            console’s account in, without showing a window, if that account signed in to Firexport before on any
            computer. For any other account, including one that only allowed a permission in an earlier version, Google
            refuses and nothing reaches our project. When it signs an account in this way, your quick queries, field
            choices and settings come back (or start being saved), the permissions that account allowed come with it,
            and Firexport says so on the page. It doesn’t do this in a browser where cloud backup was turned off or
            deleted in an earlier version, or for an account whose cloud backup was turned off on another computer
            in an earlier version, until you sign in there yourself.
          </p>
          <p>
            The analytics for cloud save record what happened (signed in, saved, restored, signed out or failed) and
            counts, never your email address, project IDs, quick queries or field names. The email address and profile
            Firexport receives from Google are used only for signing in and cloud save, under the same Google API
            Services User Data Policy as in <a href="#google-account">section 2</a>.
          </p>

          <h3 id="quick-query-names">Quick queries and Gemini</h3>
          <p>
            Quick queries, result charts, Script and query explains can ask the Firebase Console’s own Gemini panel
            (Gemini in Firebase) in five ways. Each opens the panel and writes a question in it, in the console’s language:
          </p>
          <ul>
            <li>
              <strong>“Ask Gemini”</strong>, next to the name field in the quick query form, asks for a name. The
              question holds the query: its collection ID, field names, operators, the values you typed in the form,
              which can include your app users’ data such as email addresses, its sorts and its limit.
            </li>
            <li>
              <strong>The box above your quick queries</strong>, in the Panel view’s filter card, the query builder and
              the Enterprise query editor, asks Gemini to turn what you typed into one Firestore query. The question
              holds the collection ID, the names of the fields Firexport has seen in that collection on that screen,
              how to write the answer, and your request, which can include any value you type, such as your app users’
              data.
            </li>
            <li>
              <strong>“Gemini suggestion”</strong>, above a chart of a query result, asks which chart fits the
              result. The question holds how many results there are and, for up to 40 fields of the result, the
              field’s name, its type, how many values and distinct values it has and how often it is empty, along
              with the charts Firexport would draw and how to write the answer. For a query builder result it also
              holds the collection ID and the fields and operators the query filters and sorts by and its limit,
              never the values it filters by; for a query editor result, the names of the query’s stages; for a
              Script result, the collection ID when all its documents come from one collection, never the code. It
              never holds a field’s values or a row of the result. One line is the exception: when the result is of a query
              that the box above your quick queries just wrote, the question also holds the request you typed there,
              with any value you wrote in it.
            </li>
            <li>
              <strong>The box in the Script editor</strong>, and <strong>Fix</strong> on a line with an error, ask
              Gemini to write or fix the code. The question holds how to write it (the names the code can use, what it
              can’t use, how Firestore queries treat missing fields and mixed types, that the answer is one code block
              and, for an Enterprise database, that it can use pipelines),
              the database’s structure that Firexport keeps (<a href="#in-your-browser">section 1</a>: collection paths
              with {'{id}'} for document IDs, the names and types of the fields seen in them, which of those fields
              some documents lack, up to 5 keys of each map whose keys differ between documents, which collections
              have only subcollections and no documents, and the IDs of collection groups whose paths it doesn’t know,
              up to 100,000 characters), your browser’s time zone, such as Asia/Seoul, so that dates in the code use
              it, the code in the editor unless it is longer than 8,000 characters, which can include any value written in it such as your app users’ data,
              and your request, which can include any value you type. When the code in the editor came from your
              earlier requests there, it also holds up to four of those requests, and when you selected lines, those
              lines. When the code in the editor is exactly what you last ran, it also holds how that run ended: the
              kind of result, how many rows, items or keys it has and their types, the names of a table’s columns when
              they are document fields or written in your code, the paths of the collections it read with {'{id}'} for
              document IDs, how many documents it read in each and how many it wrote. It never holds the values the run
              returned or logged. If the run failed, it holds the error’s name, up to 400 characters of its message
              and the line it failed on. Firexport takes document IDs in Firestore paths and web addresses out of the
              message, but a message can still include a value, such as one your code put in it.
            </li>
            <li>
              <strong>“Ask Gemini”</strong> (✦) on a query explain, in Script’s Query explain tab and the Query explain
              tab of the query builder and the query editor, asks Gemini to explain it. The question holds how to write
              the answer (plain words first, then how to read less and, for an Enterprise database in Script or the
              query editor, an index as one line of JSON), the query and Google’s query explain of it. In the query
              builder, the query is its collection ID, the fields, operators and values it filters by, its sorts and its
              limit, and the explain is the numbers Google returned: results, reads, time, billing, the indexes used and
              the index entries and documents scanned. In the query editor, the query is the text in the editor, and
              the explain is Google’s text, whose execution tree can include the values the query filters by. In Script,
              the question holds the code in the editor unless it is longer than 8,000 characters, the row asked about
              (its kind, collection path, condition, how many times it ran, how many results it returned, its reads and
              its time), Google’s explain of that request, and the same rules, structure and time zone as the box in the
              Script editor. The query and the code can include any value written in them, such as your app users’
              data.
            </li>
          </ul>
          <p>
            You press send. If you turn on “Send questions automatically”, in the Firexport toolbar popup’s settings or
            when the quick query form offers it once, Firexport presses it for you. It is off until you turn it on.
          </p>
          <p>
            The console sends the question to Google, under the Google account signed in to it and Google’s terms for
            Gemini in Firebase, as if you had typed it yourself. Nothing goes to us. Firexport reads the answer in the
            panel. For a name, it puts the answer’s first line in the name field and closes the panel. For a query, it
            closes the panel and runs the query on that screen, which is the same as running it in the console
            yourself. If the answer isn’t a query that can run there, the panel stays open with Gemini’s reply. For a
            chart, it closes the panel and changes the chart’s settings to the answer, with the answer’s one-line
            reason above the chart and Undo next to it. For code, it closes the panel and replaces the code in the
            Script editor with the answer’s first code block, marks the lines that changed and shows Undo. It doesn’t
            run the code. If the answer has no code block or changes nothing, the panel stays open with Gemini’s
            reply. For a query explain, it closes the panel and shows the answer in a box under the explain. When the
            answer has the whole code or query fixed, Fix it this way puts it in the Script editor or the query editor,
            without running it; when it has an index, the box shows it with Create index (
            <a href="#google-account">section 2</a>). If Firexport can’t read the answer, the panel stays open.
          </p>
          <p>
            Whether automatic sending is on, and whether you answered the form’s offer, stay in your browser’s extension
            storage. The analytics for saving a quick query record whether you typed its name or took Gemini’s answer,
            not the name. For the box, they record whether the query ran, failed (and the kind of failure) or was
            stopped, and whether automatic sending was on, never what you typed or Gemini’s answer. For a chart’s
            suggestion, they record whether it changed the chart, was only offered, failed (and the kind of failure)
            or was stopped, whether automatic sending was on and whether it was the chart Firexport had drawn, never
            the question or Gemini’s answer. For the Script box and Fix, they record whether it filled the editor (and
            whether that changed some lines or was new code), was answered without code, failed (and the kind of
            failure) or was stopped, whether automatic sending was on, a range of how many collections the question
            described, whether Firexport read documents first, whether the question described your last run and
            whether that run ended, came back empty, failed or was stopped, whether you had selected lines and
            whether you used Fix, never what you typed, your code, the result, the error, the structure or Gemini’s
            answer. For “Ask Gemini” on a query explain, they record where it was asked (Script, the query builder or
            the query editor), the kind of database, whether it was answered, failed (and the kind of failure) or was
            stopped, whether automatic sending was on, whether Firexport read documents first, whether the answer had
            a fix or an index, and that you used Fix it this way, never the question, the query, the code, the explain
            or Gemini’s answer.
          </p>

          <h3 id="website">Website</h3>
          <p>
            firexport.dev uses Google Analytics, which sets cookies to measure visits. See{' '}
            <a href="https://policies.google.com/technologies/partner-sites">how Google uses this information</a>.
            The welcome and goodbye pages don’t load it.
          </p>

          <h3 id="email">Email</h3>
          <p>If you email us, we keep the conversation so we can answer you.</p>

          <h2 id="use">4. How we use it</h2>
          <ul>
            <li>to make exports and licenses work</li>
            <li>
              to import your files, save document edits and change document and collection IDs in your Firebase
              project when you ask (<a href="#google-account">section 2</a>)
            </li>
            <li>
              to fill in the values the console cut short in your query editor exports and charts, from your own
              Firebase project, when you choose to (<a href="#google-account">section 2</a>)
            </li>
            <li>
              to keep your quick queries, field choices and settings in cloud save and bring them back, while you are
              signed in with Google
            </li>
            <li>to find and fix problems, such as rows missing from an exported file</li>
            <li>
              to understand which features are used, where people get stuck between installing and exporting,
              and why people remove Firexport
            </li>
            <li>to measure purchases</li>
            <li>to answer you when you contact us</li>
          </ul>
          <p>We don’t sell data, use it for advertising, or use it to determine creditworthiness.</p>

          <h2 id="sharing">5. Who receives it</h2>
          <p>Only these services, and only so they can provide their service to us:</p>
          <ul>
            <li>
              <strong>Mixpanel</strong> (United States) stores usage analytics.
            </li>
            <li>
              <strong>ipify</strong> tells Firexport your public IP address.
            </li>
            <li>
              <strong>Lemon Squeezy</strong> is the merchant of record for licenses. When you buy, it collects
              your name, email, billing address and payment details under the{' '}
              <a href="https://www.lemonsqueezy.com/privacy">Lemon Squeezy privacy policy</a>. When you enter a
              license key, Firexport sends it to Lemon Squeezy to validate, activate or deactivate it.
            </li>
            <li>
              <strong>Google Analytics</strong> measures visits to firexport.dev.
            </li>
            <li>
              <strong>Google Cloud</strong> (Firebase, Seoul, South Korea) stores uninstall survey answers, feedback
              messages and what cloud save stores, and the account records signing in creates.
            </li>
          </ul>
          <p>
            What you import, edit or move goes to Google, into your own Firebase project, not to us (
            <a href="#google-account">section 2</a>). Questions sent from the console’s Gemini panel go to Google under
            your account, not to us (<a href="#quick-query-names">section 3</a>).
          </p>

          <h2 id="retention">6. How long we keep it</h2>
          <ul>
            <li>
              Analytics and uninstall survey answers: for as long as we need them to understand how Firexport is
              used and why people remove it.
            </li>
            <li>Emails and feedback messages: for as long as we need them to answer you and improve Firexport.</li>
            <li>
              What Firexport reads from a Firebase Console page: until you reload or close that tab. What it reads
              from your project to fill in an export: until that file is written. What it reads to fill in a chart:
              until you run another query there, or reload or close that tab.
            </li>
            <li>
              What Firexport keeps in your browser: until you uninstall it. Console usage counts are kept for up to
              30 days, and on Free until you change your active project.
            </li>
            <li>
              Google’s access token: until you close the browser. It stops working after about an hour. Signed-in
              Google accounts: until you sign out or uninstall Firexport.
            </li>
            <li>
              Cloud save: what it stored is deleted automatically after 24 months without being saved, or sooner when
              you ask us to (<a href="#rights">section 7</a>). On Free, changing your active project deletes
              from it the quick queries of every other project and the fields and columns you chose
              (<a href="#google-account">section 2</a>). Signing out stops
              saving it, and uninstalling Firexport doesn’t delete it. The account record signing in creates is deleted with it when you ask us to.
            </li>
          </ul>

          <h2 id="rights">7. Your choices and rights</h2>
          <ul>
            <li>
              In Firefox, turn off “technical and interaction data” for Firexport (when installing or in
              about:addons). Firexport then sends no analytics, and the pages it opens send none either.
            </li>
            <li>
              Chrome has no equivalent setting, and Firexport has no switch of its own. You can uninstall it, or
              ask us to delete your data.
            </li>
            <li>
              To stop Firexport from using a Google account, sign out (<a href="#google-account">section 2</a>).
            </li>
            <li>
              To delete what cloud save stored and its account record, email {mailto} from that Google account’s
              address. We reply to that address to confirm before we delete anything. Sign out first, so that another
              computer doesn’t save it again.
            </li>
            <li>
              To delete your data, email {mailto} with the Firebase Console account email or purchase email you
              used. We delete the analytics, survey answers, feedback and cloud save data linked to it and confirm when
              it is done. You can also ask for a copy of your data, or ask us to correct it.
            </li>
            <li>
              If you are in the EEA or the UK: we process license data to perform our contract with you, cloud save
              data to provide the cloud save you get by signing in, and analytics based on our legitimate interest in keeping Firexport
              working and improving it. You can
              object to that processing by contacting us, and you have the right to complain to your data
              protection authority. Your data is stored in the United States by Mixpanel and in South Korea on
              Google Cloud, and processed by Lemon Squeezy wherever it operates.
            </li>
          </ul>

          <h2 id="security">8. Security</h2>
          <p>
            Everything Firexport sends leaves your browser over HTTPS. Only the developer can access the
            Mixpanel, Lemon Squeezy and Google Cloud accounts that hold it. Google’s access token is sent only to
            Google, and web pages, including the Firebase Console, can’t read it. Apart from the developer, what cloud
            save stored can be read or changed only with the sign-in of the Google account that saved it, and
            Firexport keeps that sign-in in your browser’s session storage, out of reach of web pages.
          </p>

          <h2 id="children">9. Children</h2>
          <p>
            Firexport is a developer tool and is not directed at children under 13, or under 16 in the EEA. We
            don’t knowingly collect their data.
          </p>

          <h2 id="changes">10. Changes to this policy</h2>
          <p>
            When what Firexport collects changes, we update this page and the date at the top. Significant
            changes are also noted in the <a href={localize(siteConfig.changelogPath)}>changelog</a>.
          </p>

          <h2 id="contact">Contact</h2>
          <p>Firexport: {mailto}</p>
        </article>
      </main>

      <Footer />
    </>
  );
}
