// Every Firexport release, newest first. /changelog/ renders this list as it is, so a new release is a new
// entry at the top (docs/content.md "Changelog entries" has the rules for what goes in one).
//
// The entries up to 1.4.9 come word for word from the board that held the changelog before this page, links to it
// included. They describe each release as it shipped.

import React from 'react';

export type ChangelogEntry = {
  /** The Chrome Web Store version. Also the entry's anchor: 1.4.9 → #v1-4-9 (see entryAnchor). */
  version: string;
  /** YYYY-MM-DD, the day the store published this version (the listing's "Updated"). */
  date: string;
  /** What users get, not the version: the version is shown next to it. */
  title: string;
  body: React.ReactNode;
};

export function entryAnchor(version: string): string {
  return `v${version.replaceAll('.', '-')}`;
}

export const changelog: ChangelogEntry[] = [
  {
    version: '2.1.0',
    date: '2026-12-23',
    title: 'Less of your data in Firexport’s analytics',
    body: <>
      <p>
        Firexport’s usage analytics now carry less of your data (
        <a href="/privacy/#analytics">privacy policy</a>).
      </p>
      <ul>
        <li>
          <strong>Filter values are masked.</strong> When you run a query, the value you filter by leaves your browser
          with every letter as <code>x</code> and every digit as <code>0</code>.
        </li>
        <li>
          <strong>No rows or documents.</strong> When an export seems to have gone wrong, Firexport sends a few
          document IDs and field names, no longer an affected row and its document.
        </li>
        <li>
          <strong>No license key.</strong> Your license key, its activation ID and the purchaser email are no longer
          sent with analytics. Neither is the title of the console page.
        </li>
      </ul>
      <p>
        Also fixed: when a document had a field named <code>Document ID</code>, its value took the place of the
        document’s real ID in the exported file.
      </p>
    </>,
  },
  {
    version: '2.0.8',
    date: '2026-12-22',
    title: 'Turn each feature on or off',
    body: <>
      <p>
        Every feature in the popup’s <code>Added to the Firebase console</code> list now has a switch. Turn off the
        ones you don’t use and their buttons leave the console at once, in the tabs you have open too, with no save or
        refresh. Turn one back on and it returns the same way.
      </p>
      <ul>
        <li>
          <strong>Easy to undo.</strong> What you turned off stays in its place in the list, dimmed, and clicking its
          name still shows where it sits in the console. <code>Turn all on</code>, at the top of the list, brings
          everything back.
        </li>
        <li>
          <strong>Two ways to the list.</strong> The <code>Firestore</code> and <code>Authentication</code> rows that
          open it are now at the top of the popup’s settings too. They show the icons of what is on, or{' '}
          <code>Off</code> when nothing is.
        </li>
        <li>
          <strong>One switch, every place.</strong> <code>Query in plain words</code> and{' '}
          <code>Ask Gemini about a query explain</code> each have one switch that covers Script too.{' '}
          <code>Console usage</code> has the same setting as hiding its tab in the console. With both of Firexport’s
          ways to add users off, the console’s own <code>Add user</code> button is back.
        </li>
        <li>
          <strong>Kept on this computer.</strong> Features added later start on. On Free, changing the active project
          turns everything back on.
        </li>
      </ul>
    </>,
  },
  {
    version: '2.0.7',
    date: '2026-12-20',
    title: 'See what each Script query read, and ask Gemini about a query explain',
    body: <>
      <p>
        The Script result card has a third tab after <code>Results</code> and <code>Logs</code>:{' '}
        <code>Query explain</code>. It lists every request the run sent, one row each (a query, a count, an
        aggregation, a pipeline, a document read), with what it returned, the reads it was billed and the time the
        server took, and a <code>Total</code> row when there are two or more. The rows appear while the code runs.
        The numbers are Google’s own: Firexport adds Google’s query explain option to the queries your code sends
        and takes the explain out of the response before your code gets it, so each query still runs once and your
        code gets the same result (<a href="/privacy/#google-account">privacy policy</a>).
      </p>
      <ul>
        <li>
          <strong>A loop is one row.</strong> Requests of the same shape share a row marked <code>×8</code>, with{' '}
          <code>*</code> where they differ, like <code>specialties/*/workers</code>. Open it for a line per run (the
          first 50) and the index they used.
        </li>
        <li>
          <strong>Open a row for the details.</strong> The billing breakdown, the index entries and documents
          scanned and the indexes used, as in the query builder’s query explain summary. A failed query keeps its
          row, with the error. The button at the end of a row copies Google’s explain as it came.
        </li>
        <li>
          <strong>Enterprise.</strong> A pipeline’s row shows <code>Read units</code> and <code>Latency</code>, and
          opens into the data read, the rows scanned and the execution tree. The toolbar and{' '}
          <code>Console usage</code> now count a Script pipeline in read units, the number Firestore reports, apart
          from document reads. Firestore gives no explain for other queries on Enterprise, so their rows show only
          what was returned.
        </li>
      </ul>
      <p>
        Every query explain also has <code>Ask Gemini</code> (✦): at the end of a row in Script’s{' '}
        <code>Query explain</code> tab, and in the <code>Query explain</code> tab of the query builder and the query
        editor. The console’s own Gemini panel gets the query and Google’s explain, and Firexport puts the answer in a
        box under the explain and closes the panel: what the query did and why it read that much, in plain words,
        then how to read less when there is a way. <code>Follow up</code> opens the panel again to keep asking. The
        next run takes the box away (<a href="/privacy/#quick-query-names">privacy policy</a>).
      </p>
      <ul>
        <li>
          <strong>Fix it in place.</strong> When the answer rewrites the Script code or the query editor’s query,{' '}
          <code>Fix it this way</code> puts it in the editor, without running it.
        </li>
        <li>
          <strong>Create the index on Enterprise.</strong> When an index would make the query read less, the box shows
          it, like <code>orders ↑ status ↓ total</code>, with <code>Create index</code>. Firexport creates that one
          index with your Google access (<code>Allow access and create index</code> if it isn’t allowed yet) and shows{' '}
          <code>Creating index · 40%</code> while Firestore builds it. Then <code>Run again</code> runs the same query,
          and the box’s place shows whether it used the new index, with the read units and latency before and after.
          When it didn’t use it, or the query read more, <code>Delete index</code> deletes that index and no other (
          <a href="/privacy/#google-account">privacy policy</a>).
        </li>
      </ul>
    </>,
  },
  {
    version: '2.0.6',
    date: '2026-12-19',
    title: 'Fix Script code with Gemini',
    body: <>
      <p>
        In Script, the Gemini box (<code>What should it do?</code>) moved from above the editor to under the code, and
        now fixes the code as well as writing it. Ask for a change to the code on screen and Gemini changes only the
        lines that need it: removed lines show in red, added lines in green, the toolbar says{' '}
        <code>3 lines changed</code> with <code>Undo</code>, and the last result dims until you run again. When the
        answer is mostly new code, it says <code>New code</code> instead. Select lines in the editor first and only
        those change (<code>Lines 3–5</code> in the box). A line that failed has <code>Fix</code>, which asks without
        typing. When the code is exactly what you last ran, the question also says how that run ended: the kind of
        result, what it read and wrote, or the error, never the values it returned or logged. If nothing needs fixing,
        Gemini says why and the code stays as it is (<a href="/privacy/#quick-query-names">privacy policy</a>).
      </p>
      <ul>
        <li>
          <strong>Fewer wrong numbers from Gemini’s code.</strong> Code that ran without errors could still count wrong
          when Firexport knew a collection from one document. Before a question, it now reads 10 documents of each
          collection it hasn’t read (the next 10 when there are 10) and a few of their subcollections, up to 2,000
          reads, and waits for that up to 20 seconds. Gemini also learns which fields some documents lack, every type a
          field holds, which maps are keyed by values such as dates or IDs, which collections have only subcollections,
          and your browser’s time zone. These reads count in <code>Console usage</code> under <code>Script</code>{' '}
          (<a href="/privacy/#google-account">privacy policy</a>).
        </li>
        <li>
          <strong>Closer to the Admin SDK.</strong> Values, read and write counts, the table, JSON and exports now match
          what the SDK returns. Errors point to the right line, an index error links to the index
          (<code>View index</code>), and <code>Stop</code> stops at once. Code pasted with its setup lines
          (<code>firebase-admin</code> or <code>@google-cloud/firestore</code>, a key file, <code>dotenv</code>,
          environment variables) runs on the database on screen.
        </li>
        <li>
          <strong>A second project stops the run.</strong> When the code opens another project, through a key file or
          a project ID, the run stops there and names it. The usual copy-between-projects script stops before it reads
          or writes anything.
        </li>
      </ul>
      <p>
        Also: an empty result lists what the run read, like <code>specialties 0 documents</code>. And the editor stops
        growing at 420 pixels (half of a shorter window) and scrolls inside, to the first changed line after Gemini’s
        answer.
      </p>
    </>,
  },
  {
    version: '2.0.5',
    date: '2026-12-16',
    title: 'Script, and charts of query results',
    body: <>
      <p>
        The view switch at the top of the Firestore data tab has a new choice after <code>Panel view</code> and{' '}
        <code>Query builder</code> (<code>Query editor</code> on Enterprise): <code>Script</code>. Write JavaScript with the
        Firestore Node.js Admin SDK against the database on screen (<code>db</code> is ready, and{' '}
        <code>db.pipeline()</code> on Enterprise), press <code>Run</code> or ⌘/Ctrl+Enter, and what it returns shows as a
        table or JSON, with its logs under <code>Logs</code>. Export the result as CSV or JSON, or chart it.{' '}
        <code>Read-only</code> is on for every database until you turn it off, for that database in that tab only; while
        it is on, a write or delete stops before it reaches Google. The code runs with your Google account’s access to
        the project, so security rules don’t apply, and asks for that access if it isn’t allowed yet
        (<code>Allow access and run</code>).
        Firexport keeps the last code for each database. Not on databases with MongoDB compatibility
        (<a href="/privacy/#google-account">privacy policy</a>).
      </p>
      <ul>
        <li>
          <strong>Gemini writes the code.</strong> Type what the script should do in the box above the editor
          (<code>What should it do?</code>) and press Enter. The console’s own Gemini panel gets your request, the code
          in the editor and the database’s collections and fields, and its code goes into the editor without running.
          Firexport learns the collections and fields from what the console has already loaded; when it doesn’t know
          them yet, it first reads the list of top-level collections and one document from each.{' '}
          <code>Scan</code>, next to the box, reads up to 5 documents of every collection, three levels of
          subcollections down, and stops at 2,000 reads. Only names and types are kept, never values, and these reads
          count in <code>Console usage</code> under <code>Script</code>.
        </li>
        <li>
          <strong>Charts of query results.</strong> <code>Chart</code>, next to <code>Export</code> in the query builder,
          the Enterprise query editor and Script, puts a chart in the table’s place: bar, line, area, donut, scatter, a
          number or a histogram, picked from the result and changed in its settings. <code>Gemini suggestion</code> asks
          the console’s Gemini panel for a better one with the names and types of the result’s fields
          (<a href="/privacy/#quick-query-names">privacy policy</a>). Save the chart as PNG or SVG, or copy the picture
          or its data. A realtime run is charted too, and redrawn as its result changes.
        </li>
        <li>
          <strong>Query editor exports with the original values.</strong> The console changed how its Enterprise query
          editor sends results, and the query explain card, quick queries, the field choices of Firexport’s query builder
          there and the editor’s reads in <code>Console usage</code> stopped working. They work again. The console now cuts
          long values short (strings past 500 characters, for example). When a result has some, <code>Export</code>{' '}
          counts them first: <code>Export with originals</code> reads only the documents that hold them, once each, with
          your Google access, and <code>Export as is</code> reads nothing. <code>Don’t show again</code> keeps your
          choice, which the popup’s settings show as <code>Cut values</code> › <code>Load originals</code>. A chart
          asks the same way when a value it groups or counts by is cut.
        </li>
        <li>
          <strong>Fields in list under a sort or filter.</strong> In the panel view, the fields you picked in{' '}
          <code>Fields in list</code> now show after the value of the console’s own sort or filter, instead of giving
          way to it.
        </li>
      </ul>
      <p>
        Also: on Free with no active project yet, a feature asks <code>Activate this project (…)?</code> in a small
        window instead of opening the pricing window. Changing the active project on Free now also puts{' '}
        <code>Load originals</code> and <code>Send questions automatically</code> back to their defaults, and deletes
        the Script code and the collections and fields Firexport learned. And export file names no longer carry the
        plan: <code>firexport_basic_….csv</code> is now <code>firexport_….csv</code>.
      </p>
    </>,
  },
  {
    version: '2.0.4',
    date: '2026-12-14',
    title: 'Every feature on Free, in one active project',
    body: <>
      <p>
        Free now has every feature, in one Firebase project: your active project. What only Pro did before works
        there on Free too: exports with the original Firestore and Auth values, indexes as{' '}
        <code>firestore.indexes.json</code>, any number of quick queries and every version in document history. The
        rest of Free, exports and imports included, now works only there as well, and Pro works in every project. In
        another project, Firexport’s buttons are still there, and clicking one opens the pricing window with{' '}
        <code>The free plan works only in the active project (…)</code>. The query explain card,{' '}
        <code>Fields in list</code> and the users table’s <code>Columns</code> don’t show up there.
      </p>
      <ul>
        <li>
          <strong>Activate without signing in.</strong> With no active project yet, the pricing window’s Free card
          has <code>Activate this project (…)</code>: one click makes the project you’re in your active project, with
          no Google sign-in. Changing it later is still in the popup’s Google account view.
        </li>
        <li>
          <strong>Changing the active project clears more.</strong> On Free, the popup still warns first
          (<code>Changing the active project deletes your settings.</code>). Besides the settings, it now deletes the
          quick queries of every project but the new one (before, only the previous project’s), the fields and
          columns you picked in <code>Fields in list</code> and <code>Columns</code>, and this computer’s Console
          usage counts. Quick queries, fields and columns go from cloud save too
          (<a href="/privacy/#google-account">privacy policy</a>).
        </li>
        <li>
          <strong>Console usage for the active project.</strong> On Free, <code>Console usage</code> counts and shows
          only the active project.
        </li>
        <li>
          <strong>News.</strong> Firexport now tells you what’s new without stopping you: a number on its toolbar
          icon, a line under the popup’s header, and a <code>News</code> link at its foot that opens the list. In the
          console, the toast that says something is done can carry one news line with <code>View</code>, a dot sits
          on the quick query button and the <code>Console usage</code> tab until you open them, and a{' '}
          <code>New</code> tag sits on the plain-words box until you use it. A new install starts with no news.
        </li>
      </ul>
      <p>
        Also: the popup’s <code>Added to the Firebase console</code> lists the most used buttons first, with{' '}
        <code>Query in plain words</code>, <code>Fields in list</code>, <code>Columns</code> and{' '}
        <code>Widen table</code> right after. And in the panel view, the filter card with quick queries in it ran
        past the bottom of a short window, out of reach of its apply button; it now fits the window and scrolls.
      </p>
    </>,
  },
  {
    version: '2.0.3',
    date: '2026-12-13',
    title: 'Query in plain words, and Console usage',
    body: <>
      <p>
        Quick queries have a box at the top: type what you’re looking for (<code>What are you looking for?</code>) and
        press Enter. Firexport writes it into the console’s own Gemini panel as a request for one query, with the
        collection ID and the field names it has seen there. Once Gemini answers, the query runs on that screen. The box
        is in the panel view’s filter card, the query builder and the Enterprise query editor, and stays open beside
        Gemini until the query runs. In the panel view, the query is what its filter can hold: one filter or one sort
        on one field. If the answer can’t run there, your words stay in the box with{' '}
        <code>Couldn’t turn that into a query</code>. The request goes to Google as if you had typed it, not to
        Firexport (<a href="/privacy/#quick-query-names">privacy policy</a>). Every plan.
      </p>
      <ul>
        <li>
          <strong>Save current filter.</strong> While a filter is on, <code>Save current filter</code> opens a new
          quick query filled with it: the panel view’s filter, the query builder’s last run, or the editor’s query
          while it is still the one Firexport wrote.
        </li>
        <li>
          <strong>Quick queries as pills.</strong> Saved quick queries are a row of pills: click one to run it, or the
          pencil on it to edit it.
        </li>
        <li>
          <strong>Console usage.</strong> The <code>Read meter</code> tab at the end of the Firestore tabs is now{' '}
          <code>Console usage</code>, in the words of the console’s own <code>Usage</code> tab. Besides reads, it counts
          the writes and deletes the console makes when you save or delete documents and fields, the reads it makes to
          check first, and Firexport’s own calls. Pick <code>This tab</code>, <code>Today</code>,{' '}
          <code>Last 7 days</code> or <code>Last 30 days</code>, and each source under <code>By source</code> has a
          short line on what makes its number. The counts still stay in this browser
          (<a href="/privacy/#in-your-browser">privacy policy</a>). Every plan.
        </li>
        <li>
          <strong>Closer to the bill.</strong> A filter in the panel view now counts under{' '}
          <code>Panel view filters</code>, each matching document up to 301 per filter, as Firestore bills it; it
          counted nothing before. A document that changes and drops out of a live query’s result now counts as a read
          too. Deleted documents still cost nothing.
        </li>
      </ul>
    </>,
  },
  {
    version: '2.0.2',
    date: '2026-12-11',
    title: 'Field values in the panel view list, and more columns for users',
    body: <>
      <p>
        In the panel view, a collection’s list showed only document IDs unless a console filter or sort was on. Now
        the eye icon on the collection’s header opens <code>Fields in list</code>: pick up to three fields, and every
        document row shows their values before its ID, written the way the console writes a filter’s value. The values
        come from the documents the console has already loaded, so nothing more is read. The icon is there only while
        the database’s realtime updates are on, and while a console filter or sort shows its own value, that value
        shows instead. The fields are kept per collection ID, so a subcollection shows the same ones under every
        document. Every plan.
      </p>
      <ul>
        <li>
          <strong>More columns for Authentication users.</strong> The user list has a <code>Columns</code> box after{' '}
          <code>Export</code>. Pick what only the user details card showed before (<code>Display name</code>,{' '}
          <code>Email verified</code>, <code>Phone number</code>, the token and password times,{' '}
          <code>Custom claims</code>, <code>Second factors</code> and more), and each one is a column after the user
          UID. <code>Widen table</code> next to it stretches the table to the edges of the page instead of the console’s
          fixed width, and <code>Restore table width</code> puts it back. Every plan.
        </li>
        <li>
          <strong>Ask Gemini to name a quick query.</strong> The quick query form no longer fills the name in from the
          query (<code>createdAt descending · top 20</code>). <code>Ask Gemini</code>, next to the name field, opens
          the console’s own Gemini panel and writes the question in it. Once you send it, Gemini’s answer goes into the
          name field. If Gemini in Firebase isn’t on for the project, the form says{' '}
          <code>Set up Gemini in Firebase</code> and the panel shows the console’s setup. The question goes to Google
          as if you had typed it, not to Firexport (<a href="/privacy/#quick-query-names">privacy policy</a>).
        </li>
        <li>
          <strong>Send questions automatically.</strong> The popup’s settings have a new <code>Gemini</code> group
          with <code>Send questions automatically</code>, off by default. Turned on, Firexport presses send for you.
          The first time you ask with it off, the form offers to turn it on (<code>Send questions
          automatically?</code>), and <code>No</code> tells you where to find it.
        </li>
      </ul>
      <p>
        Also: signed in with Google, the fields and columns you pick come back on your other computers with your
        other settings (<a href="/privacy/#cloud-save">privacy policy</a>). On Free, changing the active project
        leaves them as they are.
      </p>
    </>,
  },
  {
    version: '2.0.1',
    date: '2026-11-28',
    title: 'Only really large exports ask where to save',
    body: <>
      <p>
        An export over 10,000 rows opened a save dialog first, however light its rows were. Now, when you click{' '}
        <code>Export</code>, Firexport estimates the file’s size from the rows on screen and asks where to save only
        when the file is large. A 50,000-row export of a few short fields now downloads with no dialog, like a small
        one. Rows with many or long fields ask sooner (around 5,000 rows of 40 fields), so a heavy export still
        doesn’t have to fit in the tab’s memory. The query builder, the Enterprise query editor and Authentication
        users work the same way. If Firexport can’t read the table, the 10,000-row rule applies as before.
      </p>
      <ul>
        <li>
          <strong>Users added with the console’s own form.</strong> A user added with <code>Add user</code> (or{' '}
          <code>Basic</code> in its ⋮ menu) shows up at the top of the table, but Firexport didn’t have that user’s
          record: the user details card said <code>Firexport doesn’t have this user’s current record yet. Click the
          refresh button above the table.</code>, and a Pro export of a one-page table wrote that user from the
          table’s text, with an error file. Now the card and Pro exports have the new user’s full record right away.
        </li>
      </ul>
    </>,
  },
  {
    version: '2.0.0',
    date: '2026-11-24',
    title: 'Free and Pro, one Lifetime license, and a new name',
    body: <>
      <p>
        The plans are now called <strong>Free</strong> and <strong>Pro</strong> everywhere Firexport shows them: the
        console’s pricing window, the popup’s plans and license card, the Export tooltip and notices, and document
        history’s <code>View with Pro</code>. What each plan does hasn’t changed: Free is what Basic was, and Pro is what
        Advanced was. The plan lines follow the same order as on firexport.dev, and the line pointing to the roadmap is
        gone.
      </p>
      <ul>
        <li>
          <strong>Pro is one Lifetime license.</strong> The 3-day pass and 5 passes are no longer sold: Pro is $19.9,
          paid once. Passes you already bought still work, and the popup still shows them by name.
        </li>
        <li>
          <strong>Personal or Team.</strong> The popup’s plans and the console’s pricing window have a{' '}
          <code>Personal</code> / <code>Team</code> switch in place of the term switch. Team shows Team Pro, $3.9 per
          member a month with license management for your team. It’s <code>Coming soon</code>.
        </li>
        <li>
          <strong>A new name in Chrome.</strong> The extension is now{' '}
          <code>Firexport: Firestore export, import &amp; edit for the Firebase™ Console</code>, in all nine languages,
          since it does much more than export.
        </li>
        <li>
          <strong>The project list asks again when Google wants it.</strong> When Google stopped renewing the popup’s
          project list permission on its own, the account still showed <code>✓ Project list</code> while the list said{' '}
          <code>Couldn’t load the project list.</code>, with nothing to click. Now the account shows{' '}
          <code>Project list</code> with <code>Allow access</code> again, and allowing it loads the list.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.20',
    date: '2026-11-20',
    title: 'See what Firexport adds to the console, and choose the popup theme',
    body: <>
      <p>
        The toolbar popup’s <code>How to use</code> only explained exporting from the query builder. In its place,{' '}
        <code>Added to the Firebase console</code> has a row for Firestore and one for Authentication, each with the
        icons of the buttons Firexport adds there. A row opens all of those buttons, grouped by where they sit (the query
        builder, a collection, a document, the Rules, Indexes and Query insights pages, the tabs, the user list and a
        user), with the names and icons they have in the console. Click one and a small copy of that console page opens
        under it, with the button’s place lit up and a close-up of the button.
      </p>
      <ul>
        <li>
          <strong>Choose the popup theme, and hide the logo in the console.</strong> The popup’s settings have a new{' '}
          <code>Display</code> group. <code>Popup theme</code> is <code>Device</code> as before, <code>Light</code> or{' '}
          <code>Dark</code>, and the Read meter page follows it. <code>Hide the Firexport logo in the console</code>{' '}
          removes the logo and the Firexport name next to it everywhere in the console, without reloading the page, and
          the copy notice just says <code>Copied</code>. Signed in with Google, both come back on your other computers
          with your other settings.
        </li>
        <li>
          <strong>Every plan line in the popup.</strong> <code>See plans</code> now shows what the console’s pricing
          window shows: Advanced with its prices and every feature, then Basic. The activation limit and the 7-day
          refund policy sit under Lifetime.
        </li>
        <li>
          <strong>Basic asks before it activates a project.</strong> In <a href="#v1-4-19">1.4.19</a>, the first
          project you used document history, an ID change, Edit user, the advanced Add user or an import in became the
          active project by itself. Now, until you have one, their window asks first (<code>The free plan can activate
          only one project.</code>), and nothing is read or written until you click{' '}
          <code>Activate this project (…)</code>. <code>Activate all projects</code> still opens the pricing.
        </li>
        <li>
          <strong>Changing the active project on Basic resets your settings.</strong> Pick another project in the
          popup’s <code>Active project</code> list and it asks first, every time (<code>Changing the active project
          deletes your settings.</code>). Activating it deletes the quick queries of the old active project, in
          this browser and in cloud save (<a href="/privacy/#cloud-save">privacy policy</a>), and puts your export,
          display, query explain and Read meter tab settings back to their defaults. Quick queries in other projects
          stay.
        </li>
      </ul>
      <p>
        Also: the <code>Active project</code> list groups the projects by Google account, and each signed-in account in
        the popup shows how many Firebase projects it can see, instead of how many it had in cloud save and when they
        were saved. When Chrome limits
        update checks, <code>Try again later</code> shows for a second, then the version comes back.
      </p>
    </>,
  },
  {
    version: '1.4.19',
    date: '2026-11-20',
    title: 'One active project on Basic, and updates from the popup',
    body: <>
      <p>
        On Basic, the features that read or write your project with your Google account now work in one project, the
        active project: document history, <code>Change document ID</code>, <code>Change collection ID</code>,{' '}
        <code>Edit user</code>, the advanced Add user and Authentication import. The first project you use one of them in
        becomes the active project. In any other project their window says <code>The free plan works only in the active
        project (…)</code>, and <code>Activate all projects</code> opens the pricing. Advanced, the passes included, works
        in every project. Everything that goes through the console page itself still works in every project on every
        plan: exports, quick queries, the read meter and the rest.
      </p>
      <ul>
        <li>
          <strong>Change the active project in the toolbar popup.</strong> In the popup’s Google account view,{' '}
          <code>Active project</code> lists the Firebase projects your signed-in accounts can see; pick one and it is the
          active project. Reading that list is a new permission, Project list, which Google now asks for together with
          Cloud Firestore or Authentication access (<a href="/privacy/#google-account">privacy policy</a>). An account
          that allowed those before gets a <code>Project list</code> row with <code>Allow access</code> in the same view.
        </li>
        <li>
          <strong>Document edits and Firestore import still save elsewhere.</strong> Outside the active project, the
          document editor saves through the console’s own field editor, one write per changed field, as it does without
          the Cloud Firestore permission. Firestore import still creates up to 100 new documents through the console’s
          Add document dialog; more than that, <code>Replace it</code> or <code>Merge into it</code> needs the active
          project or Advanced.
        </li>
        <li>
          <strong>Check for updates from the popup.</strong> Click the version in the toolbar popup’s header. It
          shows <code>Checking…</code>, then <code>Up to date</code>, or <code>Updating to v…</code> and Firexport
          reloads with the new version, which closes the popup. Reload the console tabs you had open to use it there.
          Chrome limits how often an extension can check, so clicking again soon may say <code>Try again later</code>.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.18',
    date: '2026-11-17',
    title: 'Change a collection ID, and export query insights',
    body: <>
      <p>
        Firestore has no rename for collections either, so Firexport now moves one for you. In the panel view,{' '}
        <code>Change collection ID</code> is in the ⋮ menu of each collection in the root list, of each subcollection
        under a document, and in the collection panel’s header. Every document moves to the new ID with everything in its
        subcollections, written with your Google account (<a href="/privacy/#google-account">privacy policy</a>). Up to
        250 documents it is one write, so all of it happens or none of it, as with <code>Change document ID</code>{' '}
        in <a href="#v1-4-15">1.4.15</a>. Every plan.
      </p>
      <ul>
        <li>
          <strong>Bigger collections move in batches.</strong> Past 250 documents it asks first, then moves them a batch at
          a time, and no document ends up in both places or in neither. If it stops partway, the documents not yet moved
          stay under the old ID and <code>Continue moving</code> moves the rest. If the new ID already has documents,
          nothing is written until you press <code>Merge</code>, and a document with the same ID is never overwritten.
        </li>
        <li>
          <strong>Export query insights.</strong> Firestore’s Query insights page has the same Export button, right of the
          date range, to CSV or JSON. Firexport turns the table’s pages for you (the top 100 queries) without reading your
          database. With Advanced, the file has the console’s unrounded numbers, plus the API, the query ID, a sample of
          the query and the period.
        </li>
        <li>
          <strong>Document history on every plan.</strong> Without Advanced, the window now shows the version right
          before the current one and restores it: the whole document, the fields you check, or a deleted document.
          Older versions show as a locked row, and <code>Go to a time</code> needs Advanced.
        </li>
        <li>
          <strong>One free quick query.</strong> One quick query is free now, not three. The ones you already have keep
          running and can be edited or deleted, but to make a new one without Advanced, delete them all first. And a quick query
          with a limit now runs in the panel view’s filter card instead of being greyed out: same filter and sort, without
          the limit, so the first rows are the same.
        </li>
      </ul>
      <p>
        Also: <code>Change document ID</code> is in the ⋮ menu of the document panel’s header too. After activating a
        key with no activation limit, the toolbar popup opened blank every time; it now shows the
        activations as <code>2 (unlimited)</code>. The ⋮ menu of the Export and Add user buttons closed as soon as the
        pointer moved onto the button’s left half; it now stays open until the pointer leaves the button. And the
        Document history and Edit user windows show a spinner while they read, instead of growing when the data arrives.
      </p>
    </>,
  },
  {
    version: '1.4.17',
    date: '2026-11-06',
    title: 'Sign in with Google to keep your quick queries and settings',
    body: <>
      <p>
        Firexport now has one Google sign-in, in the toolbar popup where <code>Connect Google account</code> was. Signing
        in remembers your quick queries and settings on that account: open the Firebase Console with the same account on
        another computer and they come back by themselves, with a short notice on the page. Quick queries from every
        computer are kept together; for settings, the last change wins. When the console’s account isn’t signed in, a{' '}
        <code>Sign in and remember settings</code> button sits at the end of the quick query list and in the export
        settings. They are stored as they are, not end-to-end encrypted, on Google Cloud
        (<a href="/privacy/#cloud-save">privacy policy</a>). Signing out signs that account out on every computer. Every
        plan.
      </p>
      <ul>
        <li>
          <strong>Allow access where you use it.</strong> Import, one-write document edits, <code>Change document
          ID</code>, document history, <code>Edit user</code> and Advanced Add user now have an <code>Allow access
          and …</code> button, with the account it needs beside it. If you aren’t signed in yet, one Google window asks for
          both. Permissions come with the account to another computer, and an account connected in an earlier version
          keeps working without signing in.
        </li>
        <li>
          <strong>Quick queries per collection.</strong> A quick query now shows only on the collection it was made in: one
          saved on <code>users</code> no longer shows on <code>orders</code>. Subcollections with the same name share
          theirs (<code>users/u1/posts</code> and <code>users/u2/posts</code>). Ones saved in <a href="#v1-4-16">1.4.16</a>{' '}
          still show on every collection of their database; delete and recreate one to tie it to a collection. A new
          quick query opens with no rows, and a filter you add leaves its value to type each time it runs.
        </li>
        <li>
          <strong>How far back document history goes.</strong> One line says whether you can restore from the last 7 days
          or only the last hour. With an hour, <code>Turn on 7 days</code> opens the database’s Disaster recovery tab.
        </li>
      </ul>
      <p>
        Also: while the browser was translating the console, exports from Authentication › Users stopped
        with <code>Error: no prev button</code>, and the translator also changes field names and values on the page.
        Exports that read the page now stop before the save dialog and say to show the original, then export again. And
        the toolbar popup uses the console’s colors and fonts, and the windows have less text.
      </p>
    </>,
  },
  {
    version: '1.4.16',
    date: '2026-10-27',
    title: 'Quick queries, document history, and editing Authentication users',
    body: <>
      <p>
        Quick queries take the place of Recent queries from <a href="#v1-4-9">1.4.9</a>. Save a sort or filter you use
        often under a name, for one project and database, and run it in a click or two: from a row at the top of the
        panel view’s filter card, from <code>Quick queries</code> where Recent queries was in the query builder, or next
        to <code>Query builder</code> in the Enterprise query editor. A filter value can be left out and typed each time
        it runs, and the name fills itself in from the query. Where one can’t run, it is greyed out with the reason. Three
        are free; more need Advanced. They stay on this device, and the old list of recent queries is deleted.
      </p>
      <ul>
        <li>
          <strong>Document history.</strong> A clock icon in the panel view’s document header lists the past versions of
          that document that Firestore keeps (point-in-time recovery), read with your Google account
          (<a href="/privacy/#google-account">privacy policy</a>); each version is one read. Compare one with the document
          now, then restore all of it or just the fields you check, in one write. A deleted document opened
          through <code>Go to document</code> can be found and recreated. Advanced.
        </li>
        <li>
          <strong>Edit a whole Authentication user.</strong> In Authentication › Users, the ⋮ menu on each row
          has <code>Edit user</code>: email, a new password, email verified, phone, display name, photo URL, disabled,
          linked providers and custom claims, saved with your Google account. Only what you changed is saved, and if
          another user already has the new email, phone or provider account, nothing is.
        </li>
        <li>
          <strong>Add user, with every field.</strong> Add user is now a split button. Its ⋮ menu
          has <code>Basic</code> (the console’s own form), <code>Advanced</code> for one user with the fields the
          console can’t set — UID, phone, email verified, display name, photo, disabled, providers and custom claims —
          and <code>Several at once</code>, which opens the import window that used to sit next to Export. When
          Email/Password sign-in is off, it says that is why the console’s Add user is off, and where to turn it on.
        </li>
        <li>
          <strong>One narrower permission for Authentication.</strong> Authentication import, Edit user and
          Advanced Add user ask Google only to manage Firebase Authentication users, instead of the broader Firebase
          permission import asked for before, so one consent covers all three.
        </li>
      </ul>
      <p>
        Also: after switching to another database in the console, the panel view could show none of Firexport’s icons
        and no <code>Change document ID</code>. Firexport now goes by what is on screen, so they stay.
      </p>
    </>,
  },
  {
    version: '1.4.15',
    date: '2026-10-23',
    title: 'Change a document ID, and Query explain at a glance',
    body: <>
      <p>
        Firestore has no rename, so Firexport now moves a document for you. In the panel view, the ⋮ menu on each document
        in the list has <code>Change document ID</code>. Firexport creates the document under the new ID with all its
        fields and everything in its subcollections, deletes the old ones, then opens the new ID. It is one write, so all
        of it happens or none of it. Every plan.
      </p>
      <ul>
        <li>
          <strong>With your Google account.</strong> The move writes with the account signed in to the console; if it isn’t
          connected yet, the window lets you connect it (<a href="/privacy/#google-account">privacy policy</a>). With
          subcollections, it shows how many documents, writes and reads it takes before you press <code>Move</code>, up
          to 250 documents. If the new ID is taken, or a document changed after Firexport read it, nothing is written.
          Moved documents get a new creation time, and references to them in other documents aren’t updated.
        </li>
        <li>
          <strong>Query explain at a glance.</strong> A view button on the console’s <code>Query explain</code> tab, left of
          the copy button, switches between the console’s output as before (<code>Raw</code>), a summary card above it
          (<code>Split</code>) and the card alone (<code>Visual</code>). The card shows the documents returned, billed
          reads and server time, where the reads came from, how many index entries and documents were scanned, and the
          indexes used, laid out like the Indexes tab. In the Enterprise query editor it shows read units, latency, data
          read and the execution tree, with each step explained. Free on every plan; the view is saved on this device.
        </li>
        <li>
          <strong>Import without connecting Google.</strong> Firestore import from <a href="#v1-4-14">1.4.14</a> can now
          create up to 100 new documents through the console’s own <code>Add document</code>, about a second each, with no
          Google account. More documents, replacing or merging into existing ones, and Authentication import still need
          the account.
        </li>
        <li>
          <strong>Import asks less.</strong> The import window writes into the collection whose icon you clicked, with the
          account signed in to the console, and shows both above the start button instead of asking. If that account’s
          connection no longer works, the window says so when it opens, before you choose a file.
        </li>
      </ul>
      <p>
        Also: when the console skipped pages while Firexport turned them, an export could save a file with rows missing —
        rows 1–50, then 151–200, then 301–350 — and only warn afterwards. Exports from the query builder, the Enterprise
        query editor and Authentication users now stop with a message and save no file. And Advanced exports of
        a <code>COUNT</code> query no longer come with an error file, or stop when <code>Keep Firestore types in
        JSON</code> is on: the count is saved as plain JSON.
      </p>
    </>,
  },
  {
    version: '1.4.14',
    date: '2026-10-21',
    title: 'Import CSV and JSON into Firestore and Authentication',
    body: <>
      <p>
        Firexport now brings data in, not only out. In Firestore’s panel view, an import icon sits at the right end of
        each collection’s <code>Add document</code> row; on Authentication &gt; Users, one sits next
        to <code>Export</code>. Choose or drop a CSV, JSON or JSON Lines file, or paste the text. Files Firexport
        exported work as they are. Every plan.
      </p>
      <ul>
        <li>
          <strong>With your Google account.</strong> Import writes with a Google account you connect, from the import
          window or the new account button in the toolbar popup. The writes use that account’s permissions, so Security
          Rules don’t apply. The access token stays in your browser and goes only to Google
          (<a href="/privacy/#google-account">privacy policy</a>).
        </li>
        <li>
          <strong>Firestore.</strong> Pick a type for each field (suggested from the values), where document IDs come from,
          and what happens when a document already exists: leave it, replace it or merge into it. Each document is one
          write, billed to your project.
        </li>
        <li>
          <strong>Authentication users.</strong> Each column is matched to a user field. Existing UIDs are skipped and
          listed, and passwords aren’t imported, so users who signed in with email and password will need to reset theirs.
        </li>
        <li>
          <strong>Document edits in one write.</strong> When the console’s own account is connected, the pencil
          from <a href="#v1-4-13">1.4.13</a> saves every change at once — all of them or none.
        </li>
      </ul>
      <p>
        When every row is written, the import window closes with a short notice. If any failed, it lists them, offers a
        CSV report and can resume.
      </p>
      <p>
        Also: the console now loads query builder results past the first 50 in a separate request. Advanced exports
        filled those rows from the on-screen text, and <code>Keep Firestore types in JSON</code> left them out; every row
        now comes from the original values again. The Read meter counts those reads too, in a new <code>Query builder
        runs</code> row: a <code>LIMIT 1000</code> query showed about 50 reads instead of about 1,050.
      </p>
    </>,
  },
  {
    version: '1.4.13',
    date: '2026-10-15',
    title: 'Edit every field of a document at once, and JSON that keeps Firestore types',
    body: <>
      <p>
        In Firestore’s panel view, a pencil now sits next to the copy icon in each document’s header. It opens the whole
        document in a form laid out like the console’s <code>Add document</code> and filled in with its current values:
        change, add or delete any field, inside maps and arrays too, and save once. Every plan, no sign-in, and opening it
        reads nothing from Firestore.
      </p>
      <ul>
        <li>
          <strong>How it saves.</strong> Firexport presses the console’s own field editor for each change, so each change is
          a separate write, not one atomic save. If the document changed while you were editing, nothing is saved. If a save
          stops partway, it says at which field, and when that change wasn’t written it can carry on with the rest.
        </li>
        <li>
          <strong>JSON that keeps Firestore types</strong> (Advanced). <code>Keep Firestore types in JSON</code>, under File
          in Settings, saves each document as Firestore’s REST API returns it (<code>{'{"integerValue": "1"}'}</code>), with
          its create and update times. Integers and doubles, bytes and strings, geopoints and maps, timestamps and references
          stay distinct, in every JSON format.
        </li>
        <li>
          <strong>Authentication users follow your settings.</strong> The users <code>Export</code> menu
          gets <code>Settings</code> too. Flatten maps &amp; arrays (claims become <code>customClaims.role</code>), the
          CSV delimiter and the JSON format apply on every plan, the timestamp format on Advanced.
        </li>
        <li>
          <strong>Settings in one list.</strong> File, Columns and Values are headings in one scroll instead of tabs, and the
          buttons at the top jump to them. <code>Reset to defaults</code> puts every setting back; nothing changes until you
          save. Basic no longer sees the four settings that only apply with Advanced.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.12',
    date: '2026-10-10',
    title: 'JSON Lines, YAML, a CSV delimiter and timestamp formats',
    body: <>
      <p>
        Export settings now have three tabs — File, Columns and Values — with more choices on each. Find them
        under <strong>Settings</strong> in the Export menu, or behind the gear in the toolbar popup.
      </p>
      <ul>
        <li>
          <strong>JSON format.</strong> <code>Export to JSON</code> saves a JSON array as before, or a JSON map keyed by
          document ID, JSON Lines (<code>.jsonl</code>, one document per line, for BigQuery, DuckDB or jq) or YAML. The
          menu tags the item <code>Map</code>, <code>JSONL</code> or <code>YAML</code>. Every plan.
        </li>
        <li>
          <strong>CSV delimiter.</strong> Pick semicolon if Excel opens each row in a single column, as it does where
          decimals use a comma. Every plan.
        </li>
        <li>
          <strong>Timestamps and references</strong> (Advanced). Timestamps as ISO 8601 in UTC as before, spreadsheet
          local time (<code>2026-08-24 13:16:09</code>) or Unix milliseconds; references as the full name as before, or
          a document path (<code>users/u1</code>).
        </li>
        <li>
          <strong>Create and update times</strong> (Advanced). <code>Create Time</code> and <code>Update Time</code> columns
          after Document ID: when Firestore created each document and last changed it, which the console doesn’t show.
        </li>
      </ul>
      <p>
        <strong>Exports follow the console’s columns.</strong> Fields you turn off with the query builder’s column
        selector are left out of the whole file, and the Export menu says how many (<code>3 hidden</code>). Before,
        they came out as blank cells on the first page. The console’s table draws only the first 49 fields of a page:
        Advanced now writes the rest too, and Basic names the fields that didn’t make it into the file.
      </p>
      <p>
        <strong>Big integers stay exact.</strong> Integers past 2<sup>53</sup> lost their last digits in every format
        and plan: <code>9007199254740993</code> came out as <code>9007199254740992</code>, and the int64
        maximum <code>9223372036854775807</code> as <code>9223372036854776000</code>.
      </p>
      <p>
        Also: <code>Find your key on Lemon Squeezy</code> where you enter a key, and, except for 5
        passes, <code>Manage on Lemon Squeezy</code> on the popup’s license card, for a lost key, receipts and activations. A
        5-passes key with every pass used can be cleared from the popup with <code>Remove this key</code>.
      </p>
    </>,
  },
  {
    version: '1.4.11',
    date: '2026-10-06',
    title: 'Export Authentication users, security rules and indexes',
    body: <>
      <p>
        Firexport used to stop at Firestore data. <code>Export</code> now also sits on Authentication &gt; Users and
        on Firestore’s Rules and Indexes tabs, with the same menu as in the query builder.
      </p>
      <ul>
        <li>
          <strong>Authentication users.</strong> <code>Export</code> is right of the console’s <code>Add user</code>.
          Basic writes the table as the console shows it, every page, to CSV or JSON. Advanced writes each user’s
          full record under the Admin SDK’s names: email verification, custom claims, providers, second factors
          and exact times. Your users’ data stays in your browser — it leaves only in a file you save or a user you
          copy — and password hashes are never read.
        </li>
        <li>
          <strong>User details.</strong> An info icon at the start of each row’s actions opens a card with that
          user’s full record, and its copy icon puts the user on the clipboard as JSON. Free on every plan.
        </li>
        <li>
          <strong>Security rules.</strong> <code>Export to firestore.rules</code> saves the rules the editor shows —
          the latest, an older version or an unpublished draft — byte for byte. Free on every plan.
        </li>
        <li>
          <strong>Indexes.</strong> <code>Export</code> next to <code>Add index</code> saves the index table as JSON
          on Basic. Advanced saves <code>firestore.indexes.json</code>, the file the Firebase CLI deploys.
        </li>
      </ul>
      <p>
        <strong>The new pricing is in effect</strong>, as announced in <a href="#v1-4-10">1.4.10</a>:
      </p>
      <ul>
        <li><strong>3-day pass</strong>: $2.9</li>
        <li><strong>5 passes</strong>: $4.9</li>
        <li><strong>Lifetime</strong>: $19.9, 1 activation (was 3)</li>
        <li><strong>1 month</strong> ($1) and <strong>1 year</strong> ($10): no longer offered</li>
      </ul>
      <p>
        The 7-day refund now comes with Lifetime only, not the passes.
      </p>
      <p>
        <strong>Update, October 7:</strong> 5 passes is off sale for now. As set up, all five passes on a key would have
        ended 3 days after purchase, not 3 days after each activation. It returns once the next version counts each pass
        from its own activation; nobody had bought one. The 3-day pass runs 3 days from purchase, so activate it right
        away.
      </p>
      <p>
        <strong>Update, October 8:</strong> 5 passes is on sale again. Each pass starts when you activate the key and
        runs 72 hours in that browser profile, and the five can be used within a year of purchase.
      </p>
      <p>
        <strong>Go to a document by ID</strong> opens a document the console hasn’t listed yet without reloading
        the console, and opens the right one when the ID has parentheses or a space at either end. After the console’s Back button
        moves the address but not the panel on screen, the copy icon no longer copies the document in the address
        instead of the one you see. A database named <code>data</code> gets the copy icon and go-to too.
      </p>
      <p>
        Also: <code>Send feedback</code> in the toolbar popup takes a bug, an idea or a question straight to the
        developer, and Advanced shows as a <code>Firexport Advanced</code> line in the Export menu instead of a ✨
        on the button.
      </p>
    </>,
  },
  {
    version: '1.4.10',
    date: '2026-09-30',
    title: 'A read meter for the console, and Firexport in nine languages',
    body: <>
      <p>
        Browsing Firestore in the Firebase console costs reads too — every document it loads, every ID list in
        the panel view, every subcollection check — and your Firestore bill can’t tell them from your app’s
        reads. Firexport now counts them.
      </p>
      <ul>
        <li>
          <strong>Read meter.</strong> A <code>Read meter</code> tab at the end of the Firestore tabs opens a page
          with the reads the console made in this browser: in that console tab, and today, yesterday, over 7 and
          30 days, by source and by collection, with a note on why each kind happens. Counts follow Firestore’s
          billing rules, and Enterprise query editor runs show the exact read units Firestore reports. Free on
          every plan. The counts stay on this device for 30 days and are never sent anywhere. Console tabs that
          were open before the update start counting once you reload them.
        </li>
        <li>
          <strong>Hide the tab if you don’t want it.</strong> <code>Hide tab in console</code> on the meter page
          takes it out of the console. The new Read meter button in the toolbar popup still opens the page, with
          the counts of the console tab you’re on.
        </li>
        <li>
          <strong>Nine languages.</strong> The Export menu, dialogs, toolbar popup and read meter follow the
          Firebase console’s language: English, Spanish, Portuguese, German, French, Japanese, Korean, and
          Simplified and Traditional Chinese. The popup and the meter page use the last console’s language, or
          your browser’s. The Chrome Web Store listing is in all nine.
        </li>
        <li>
          <strong>Shortened values stand out.</strong> When the console had cut values short in your file (a
          document path drawn as <code>.../orders/o9</code>), the <strong>N cells differ</strong> badge turns amber
          and that difference is listed first. The card behind the badge no longer runs off the top or bottom of
          the window; it scrolls instead.
        </li>
      </ul>
      <p>
        <strong>A different pricing change is coming.</strong> It replaces the one announced
        in <a href="#v1-4-2">1.4.2</a> ($1 → $4.9 a month). The upgrade dialog and the popup now show:
      </p>
      <ul>
        <li><strong>3-day pass</strong>: $2.9 (new)</li>
        <li><strong>5 passes</strong>: $4.9 (new)</li>
        <li><strong>Lifetime</strong>: $19.9 (3 activations) → $19.9 (1 activation)</li>
        <li><strong>1 month</strong> ($1) and <strong>1 year</strong> ($10): no longer offered</li>
      </ul>
      <p>
        Nothing has changed yet: current prices apply until the change takes effect, and the date will be
        announced here.
      </p>
      <p>
        Also: the plan cards list everything Basic includes for free, and the toolbar popup links to this
        changelog and takes feedback by email instead of the feedback board.
      </p>
    </>,
  },
  {
    version: '1.4.9',
    date: '2026-09-26',
    title: 'Firestore Enterprise databases, and your recent queries',
    body: <>
      <p>
        Enterprise edition databases have a code editor instead of the query builder, and Firexport didn’t
        show up there at all. It now works in both Native mode and MongoDB compatibility mode.
      </p>
      <p>
        <strong>Export from the query editor.</strong> <code>Export</code> sits next to the results title, as it
        does in the query builder. Advanced exports every row the run returned, with exact values, even when
        the console’s table shows only part of them. MongoDB compatibility values follow Compass: Extended JSON
        in JSON, readable values in CSV.
      </p>
      <p>
        <strong>Build Enterprise queries with a form.</strong> <code>Query builder</code> next to Save opens a
        form. Pick a collection and stack stages in any order: Where, Sort, Limit, Select fields, Summarize,
        Distinct, Unnest and more. The generated code is always in view. <code>Insert into editor</code> puts it
        in the editor (one ⌘Z undoes it), and you run it with the console’s Run button. Free on every plan.
      </p>
      <p>
        <strong>Recent queries.</strong> The last 50 queries you ran in the query builder are kept on this
        device. Open <code>Recent queries</code> next to Run to switch back to one without reloading the page,
        and star the ones you reuse to keep them on top. The same list opens from the clock in the toolbar
        popup. Nothing is sent anywhere.
      </p>
      <p>
        <strong>Export turns off when there’s nothing to export</strong>: before a query runs, after it fails,
        or when it returns no rows. Hover it to see why.
      </p>
    </>,
  },
  {
    version: '1.4.8',
    date: '2026-09-24',
    title: 'CSV columns stay put when documents have different fields',
    body: <>
      <p>
        When documents in a collection had different fields, CSV wrote each row by position under the first
        row’s header, so values slid into the wrong columns — in every plan. The query builder draws columns
        page by page, so one field that first appears on page 2 was enough.
      </p>
      <ul>
        <li>
          <strong>CSV columns are the union of all rows.</strong> Every value lands under its own field name,
          and a field a document doesn’t have is an empty cell. Files where every row has the same fields come
          out byte-for-byte the same.
        </li>
        <li>
          <strong>Field names keep their spaces.</strong> <code>{'suspended '}</code> (with a trailing space) was
          written as <code>suspended</code>, and Advanced export couldn’t restore that column.
        </li>
        <li>
          <strong>Two settings, both off by default.</strong> <em>Flatten maps &amp; arrays</em> splits CSV cells
          into columns like <code>address.city</code> and <code>tags.0</code>. <em>Include document path</em> adds
          a <code>Document Path</code> column (<code>users/u1/orders/o9</code>). Find them
          under <strong>Settings</strong> in the Export menu, or behind the gear in the toolbar popup.
        </li>
        <li>
          <strong>Progress and Cancel.</strong> A card shows rows and pages as the export runs, and Cancel stops
          it without saving a file. Over 10,000 rows you pick where to save first, so a large export no longer
          has to fit in the tab’s memory.
        </li>
        <li>
          <strong>On the document panel view</strong>, a copy icon in each document’s header copies it as JSON,
          and <strong>Go to document</strong> in the collection header opens any ID you paste — even one the
          console hasn’t listed yet.
        </li>
        <li>
          <strong>A new toolbar popup:</strong> how to start, your plan, and license activation without opening
          the console.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.7',
    date: '2026-09-22',
    title: 'See which exported cells differ from Firestore',
    body: <>
      <p>
        On the free plan, some values can’t leave the console exactly as Firestore stores them. Until now you
        found out only after opening the file.
      </p>
      <ul>
        <li>
          <strong>A badge after export.</strong> When your file differs from Firestore, <strong>N cells
          differ</strong> appears next to Export.
        </li>
        <li>
          <strong>Hover it to see what changed</strong>, with one real cell from your file next to the Firestore
          value: dates and locations saved as display text, document paths shortened, text that lost its line
          breaks or tabs.
        </li>
        <li>
          <strong>Hide until next export</strong> clears it. Nothing appears when the file matches.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.6',
    date: '2026-09-16',
    title: 'Document IDs export exactly as they appear',
    body: <>
      <p>
        Firexport read a Document ID the way it reads a field value, so IDs that looked like numbers or
        booleans, or that contained spaces, came out changed — in every plan.
      </p>
      <ul>
        <li>
          <strong>Document IDs export exactly as they are.</strong> <code>000111</code> no longer
          becomes <code>111</code>, <code>1e5</code> no longer becomes <code>100000</code>, and spaces inside an
          ID are kept. Different documents no longer collapse into one ID
          (<code>0</code>, <code>00</code>, <code>-0</code>). In JSON the ID is always a string.
        </li>
        <li>
          <strong>Advanced export keeps documents whose ID contains a line break.</strong> They were missing from
          the cache and fell back to basic values.
        </li>
        <li>
          <strong>Geopoints on the equator or the prime meridian keep both coordinates</strong> in advanced
          export. <code>(0, 0)</code> came out as <code>{'{}'}</code>, and <code>(37.5, 0)</code> lost its
          longitude.
        </li>
        <li>
          <strong>New:</strong> the popup links to the feedback board, the roadmap and this changelog.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.5',
    date: '2026-09-08',
    title: 'Advanced export stops losing rows when the query changes',
    body: <>
      <p>
        Advanced export emptied its document cache every time the console URL changed — editing the query,
        changing the limit — and the console never re-sends a document it has already sent. Those rows silently
        fell back to basic values and landed in the error txt telling you to refresh, which never helped.
      </p>
      <p>
        The cache is now keyed by project, database and document path, so a URL change no longer touches it.
        Large collections also rebuild faster.
      </p>
    </>,
  },
  {
    version: '1.4.4',
    date: '2026-09-06',
    title: 'The “rows may be missing” check now works in every language',
    body: <>
      <p>
        The “rows may be missing” warning only understood the paginator label used by Korean and Japanese
        consoles (<code>1 - 3 / 3</code>). Consoles printing <code>1 - 3 of 3</code> — English, Spanish,
        Portuguese, German, French, Chinese — never saw it fire, so an export that skipped pages looked like a
        clean one. It now reads the total in any of them.
      </p>
    </>,
  },
  {
    version: '1.4.3',
    date: '2026-09-06',
    title: 'Fields a document doesn’t have no longer export as 0',
    body: <>
      <p>
        Documents in one Firestore collection can carry different fields, and the console leaves those cells
        blank. Firexport wrote <strong>0</strong> into them — CSV and JSON, both plans — so a real 0 was
        indistinguishable from a field the document never had. Blank cells now export as empty.
      </p>
      <ul>
        <li>Documents whose fields are all empty strings are no longer dropped from the file.</li>
        <li>
          A field named <code>toString</code> or <code>constructor</code> no longer exports a JavaScript
          function.
        </li>
        <li>In JSON an absent field is written as <code>{'""'}</code>, not omitted.</li>
      </ul>
    </>,
  },
  {
    version: '1.4.2',
    date: '2026-09-03',
    title: 'A hint where the Export button isn’t, and a pricing notice',
    body: <>
      <ul>
        <li>
          <strong>New:</strong> a one-time hint on the panel view, pointing at the query builder where Export
          lives.
        </li>
        <li>
          <strong>Fixed:</strong> the in-page UI could mount on the wrong screen while you navigated the console.
        </li>
      </ul>
      <p>
        <strong>Pricing is changing.</strong> The upgrade dialog now shows what’s coming:
      </p>
      <ul>
        <li><strong>1 month</strong>: $1 → $4.9</li>
        <li><strong>1 year</strong>: $10 → discontinued</li>
        <li><strong>Lifetime</strong>: $19.9 (3 activations) → $19.9 (1 activation)</li>
      </ul>
      <p>
        Nothing has changed yet and existing licenses are not affected. The date will be announced here.
      </p>
    </>,
  },
  {
    version: '1.4.1',
    date: '2026-08-31',
    title: 'Exports stop truncating, and CSV opens correctly in Excel',
    body: <>
      <p>
        A reliability pass. Every item below wrote a wrong file or lost an export without showing an error.
      </p>
      <ul>
        <li>
          <strong>Exports no longer stop early.</strong> A slow next page was being read as the end of the
          results.
        </li>
        <li>
          <strong>A slow paginator no longer discards a finished export</strong> — “fail to export” after the
          whole collection had already been read.
        </li>
        <li>
          <strong>New: you get warned when rows are missing</strong> — <code>Exported 120 of 300 rows. Some pages
          may have been skipped.</code>
        </li>
        <li>
          <strong>CSV opens correctly in Excel on Windows</strong> (UTF-8 BOM). JSON is unchanged — a BOM breaks
          JSON parsers.
        </li>
        <li>
          <strong>Advanced export restores far more rows.</strong> Values like <code>v1[beta]</code>, collection
          paths containing “documents”, and documents with no fields no longer knock a whole batch out of the
          cache.
        </li>
        <li>
          <strong>Your license is no longer deleted by an ambiguous validation response.</strong> A rate limit
          could drop a paying user to basic and cost an activation.
        </li>
        <li>
          <strong>The Export button survives an export</strong> — no more one export per page load.
        </li>
        <li>
          The button matches the console’s font again, and Firexport no longer interferes with the console’s own
          requests.
        </li>
      </ul>
    </>,
  },
  {
    version: '1.4.0',
    date: '2026-08-25',
    title: 'Rebuilt on the current toolchain',
    body: <>
      <ul>
        <li>Exporting an empty collection as CSV writes an empty file instead of failing.</li>
        <li>A cell with no header no longer becomes a column named “undefined”.</li>
        <li>Advanced export understands Firestore <code>bytes</code> values.</li>
        <li>The Chrome Web Store listing is localized in Korean.</li>
        <li>Internals rebuilt on React 19 and WXT 0.21, with the export path under automated test.</li>
      </ul>
    </>,
  },
];
