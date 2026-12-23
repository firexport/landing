// English — the original. The other files under lib/i18n/messages/ have exactly this shape (`Messages`).
//
// Rules:
// - A sentence a component goes into keeps a `{name}` placeholder where it goes (`fill()` in lib/i18n/react.tsx
//   puts it there), because the place differs by language.
// - Not translated: brand and plan names (Firexport, Free, Pro), file formats (CSV, JSON), what the
//   Firebase console itself calls things where the console is English, real users' quotes on the home page.
// - The extension has the same words for the same things (firexport's utils/i18n/messages/): the feature and
//   plan names and the pricing terms are copied from there, so someone reading the store listing, the popup and
//   this site sees one vocabulary. The pricing terms are also the extension's `upgrade.term` — change both
//   together, and lib/i18n/messages in every language.
// - Long documents are not in here. The changelog entries and the privacy policy stay English on every locale's page,
//   behind the `englishOnly` notice. The guides, the posts and the letter have one file per language next to their
//   page.

import type { FeedbackKind } from '@/lib/feedback';
import type { FirestoreSurface, RemovalReason } from '@/lib/uninstallSurvey';

export const en = {
  site: {
    /** Under the logo in the footer, and the description of a page that has none of its own. The hero's line
     *  (`home.hero.title`). */
    tagline: 'The missing toolkit for the Firebase Console',
    logoAlt: 'Firexport logo',
    /** In the footer of every page. */
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store and Google Sheets are trademarks of Google LLC. Firexport is not affiliated with or endorsed by Google.',
  },

  nav: {
    product: 'Product',
    features: 'Features',
    pricing: 'Pricing',
    faq: 'FAQ',
    changelog: 'Changelog',
    /** The footer's link to /roadmap/ and that page's breadcrumb. Not "Roadmap": the letter is a record now
     *  (pages/roadmap/letter.ts), not plans to come. */
    roadmap: 'Our story',
    guides: 'Guides',
    blog: 'Blog',
    support: 'Support',
    feedback: 'Send feedback',
    privacy: 'Privacy Policy',
    language: 'Language',
    menu: 'Toggle menu',
    /** The header's button to the Chrome Web Store, on every page. */
    install: 'Add to Chrome',
  },

  /** The guide pages' link titles (data/config/guides.ts). */
  guides: {
    firestoreExport: 'The easiest Firestore export',
    csv: 'Export Firestore to CSV',
    json: 'Export Firestore to JSON',
    excel: 'Export Firestore to Excel',
    authUsers: 'Export Firebase Auth users',
    importFirestore: 'Import CSV & JSON into Firestore',
    renameDoc: 'Rename a Firestore document',
    customClaims: 'Set Firebase custom claims',
    rulesIndexes: 'Export Firestore rules & indexes',
    emulatorImport: 'Import production data into the Firestore emulator',
    enterpriseIndexes: 'Manage Firestore Enterprise indexes',
  },

  /** The frame of a guide page (components/guides). The guides' own text is in each guide's body files. */
  guidePage: {
    breadcrumb: 'Guides',
    /** `{date}` is the guide's `updated` day, in this language. */
    updated: 'Updated {date}.',
    shortAnswer: 'The short answer',
    faq: 'FAQ',
    more: 'More guides',
    /** The link to /guides/ after "More guides" and at the end of the footer's Guides column. */
    all: 'All guides',
    addToChrome: 'Add to Chrome — free',
  },
  /** /guides/, the list of every guide (pages/guides/index/). */
  guidesPage: {
    /** The list's <h1> and breadcrumb, and its <title> before " | Firexport". */
    title: 'Guides',
    /** The list's lead and its meta description. */
    description:
      'How to export, import and edit Firestore data, export rules and indexes, and manage Firebase Auth users.',
    /** The list's headings, one per group of guides (`GUIDE_GROUPS` in data/config/guides.ts). */
    groups: {
      export: 'Export Firestore data',
      importEdit: 'Import and edit Firestore data',
      rulesIndexes: 'Rules and indexes',
      auth: 'Authentication',
    },
  },

  /** /blog/ and its posts (components/blog). The posts are about Firebase in general, not only Firexport. Each
   *  post's own words are in its folder under pages/blog/posts/. */
  blogPage: {
    /** The list's <h1>, the breadcrumb, and the list's <title> before " | Firexport". */
    title: 'Blog',
    /** The list's lead and its meta description. */
    description:
      'Notes on Firebase: Firestore, Authentication, security rules and the rest.',
    /** On the list while there are no posts. */
    empty: 'No posts yet.',
    /** Under a post's title, after the day it was published, when it was updated later. `{date}` is that day, in
     *  this language. */
    updated: 'Updated {date}',
    more: 'More posts',
    all: 'All posts',
    /** Above a post shown in another language than the page's. `{language}` is that language's name, in this
     *  language ("Korean" here). */
    onlyIn: 'This post is available in {language} only.',
  },

  /**
   * The home page (pages/index/+Page.tsx): Firexport as the missing toolkit for the Firebase console. Written to be
   * skimmed, not read: a title of two to four words and one short line per tool, no paragraphs. Export is one tool
   * among the rest, not the lead. Every claim is checked against the extension's changelog
   * (pages/changelog/entries.tsx): never say more than it does. The plan names are Free and Pro.
   */
  home: {
    /**
     * The search result's title (and the browser tab's) and description. They are the store listing's short name and
     * summary (store-listing/src/names.mjs `extNameShort` and `extDescription`, without the ™), word for word in each
     * language: the title leads with "Firestore export", the words people search for, and the hero keeps the toolkit
     * message. Change them together with names.mjs. Within 60 characters, and no "Firebase" in front of a product word
     * (Firebase's brand guidelines).
     */
    title: 'Firexport: Firestore export, import & edit',
    description:
      'The missing toolkit for the Firebase Console: export & import CSV/JSON, edit and restore documents, manage Auth users. Free plan.',
    hero: {
      /**
       * `title` is always written this way ("Firebase Console" with a capital C).
       */
      /** The pill above the title. `{firebase}` is the Firebase logo followed by the word Firebase. */
      builtFor: 'Built for {firebase}',
      title: 'The missing toolkit for the Firebase Console',
      /** One short line, core words only: AI agents manage Firebase; you still open the console; Firexport fills in
       *  what it lacks. */
      description: 'AI agents manage Firebase. You still open the console. Firexport fills the gaps.',
      cta: 'Add to Chrome — it’s free',
    },
    /**
     * The reviews section, before #features: real quotes, left in English as written (pages/index/+Page.tsx `REVIEWS`).
     * No store rating or user count: copied by hand, they would go stale.
     */
    reviews: {
      title: 'What users say',
      /** Who wrote a quote. */
      storeReview: 'Chrome Web Store review',
      redditUser: 'Reddit user',
    },
    /**
     * #features: a card per feature, every one Firexport adds to the console (the extension popup's "Added to the
     * Firebase console" list, and the ones it doesn't list: `words`, `listFields`, `userColumns` and `script`), under
     * Firestore and Authentication. Each title is two to four words, each text one short line; the image is a close-up
     * of the console (components/landing/console/closeUps.tsx). `words` is querying in plain words: the box only sits
     * among the quick queries, so its name has no "quick query" in it. The names of `words`, `chart`, `script` and
     * `explainGemini` are the extension's (`news.items.queryInWords`, `resultChart`, `jsQuery` and `explainGemini`
     * there).
     */
    features: {
      title: 'What the console is missing',
      /** The places, one screen each (FeatureExplorer.tsx): the extension's own names for them (its
       *  `common.document`, `common.collection`, `panelHint.defaultTarget`, `jsQuery.entry`, `queryExplain.title`,
       *  `quickQuery.surfaces.editor`, `popup.features.pages.*`, `popup.features.spots.users`, `authEditUser.user`). */
      places: {
        document: 'Document',
        collection: 'Collection',
        query: 'Query builder',
        script: 'Script',
        explain: 'Query explain summary',
        editor: 'Query editor',
        rules: 'Rules',
        indexes: 'Indexes',
        insights: 'Query insights',
        users: 'User list',
        user: 'User',
      },
      /** The close button of a feature's close-up. */
      close: 'Close',
      items: {
        edit: { title: 'Edit whole documents', text: 'Every field in one form. Save once.' },
        history: { title: 'Restore old versions', text: 'Bring back fields or deleted documents.' },
        copy: { title: 'Copy as JSON', text: 'One click puts a document on your clipboard.' },
        renameDoc: { title: 'Change document ID', text: 'It moves with everything inside.' },
        goTo: { title: 'Jump to an ID', text: 'Paste a document ID. You’re there.' },
        import: { title: 'Import CSV & JSON', text: 'Drop a file. Get documents.' },
        renameCollection: { title: 'Change collection ID', text: 'Every document moves, subcollections too.' },
        quick: { title: 'Quick queries', text: 'Save a filter. Run it in one click.' },
        words: { title: 'Query in plain words', text: 'Type what you want. Gemini writes the query.' },
        listFields: { title: 'Show fields in the list', text: 'Up to three values on every document row.' },
        export: { title: 'Export query results', text: 'CSV, JSON, JSON Lines or YAML.' },
        chart: { title: 'Chart query results', text: 'Bar, line, donut and more. Save as PNG or SVG.' },
        script: { title: 'Run scripts', text: 'Admin SDK code. Read-only by default.' },
        explain: { title: 'Query explain at a glance', text: 'Reads, time and indexes in one card.' },
        explainGemini: {
          title: 'Ask Gemini about a query explain',
          text: 'Why it read that much, and how to read less.',
        },
        builder: { title: 'Query builder for Enterprise', text: 'Build Pipeline or MongoDB queries in a form.' },
        rules: { title: 'Export rules', text: 'Save them as firestore.rules.' },
        indexes: { title: 'Export indexes', text: 'Save them as firestore.indexes.json.' },
        insights: { title: 'Export query insights', text: 'The top queries as CSV or JSON.' },
        meter: { title: 'Console usage', text: 'Reads, writes and deletes from the console and Firexport.' },
        usersExport: { title: 'Export users', text: 'All users, or a search, as CSV or JSON.' },
        usersImport: { title: 'Import users', text: 'Add several at once from CSV or JSON.' },
        addUser: { title: 'Add a user with every field', text: 'UID, custom claims, providers and more.' },
        details: { title: 'See user details', text: 'Custom claims, second factors, exact times.' },
        editUser: { title: 'Edit a user', text: 'Every field, custom claims included.' },
        userColumns: { title: 'Choose user columns', text: 'Claims, phone and more as columns. Widen the table.' },
      },
    },
    /**
     * Under the plans: what Pro changes, at a glance. A row per difference, then everything else. A row with `free` and
     * `pro` shows those words; one without shows a check for both (`rest`). The only difference is the projects (Free
     * is every feature in one active project), so `projects` uses the plan cards' own lines.
     */
    compare: {
      title: 'What Pro adds',
      /** For screen readers, on the checks and the dashes. */
      included: 'Included',
      notIncluded: 'Not included',
      rows: {
        projects: { label: 'Projects', free: '1 active project', pro: 'All projects' },
        rest: { label: 'Every feature' },
      },
    },
    /**
     * #pricing: Free and Pro, for one person or a team. Personal Pro is Lifetime ($19.9, one-time); Team Pro is $3.9
     * per member a month and not on sale yet ("Coming soon"). The numbers are in data/config/pricingData.ts. The two
     * feature lists are the extension's pricing modal's lines (`upgrade.*` there), in this page's own order
     * (docs/content.md "Prices and plans"): change both together, and deploy a change with the release that ships it.
     */
    pricing: {
      title: 'Start free. Go Pro when you need more.',
      subtitle: 'Once for you. Monthly for your team.',
      /** The accessible name of the Personal / Team switch. */
      audienceLabel: 'Plans for',
      audience: { personal: 'Personal', team: 'Team' },
      comingSoon: 'Coming soon',
      free: {
        name: 'Free',
        /** Under the price. */
        priceNote: 'Free forever',
        cta: 'Add to Chrome',
        /**
         * The extension's `upgrade.basicFeatures` and the lines it puts among them (docs/content.md "Prices and
         * plans"): the limit first (one active project, every feature in it), then the data in and out, the tools you
         * browse with, the design. No counts: the limit covers them.
         */
        features: [
          '1 active project',
          'Import CSV & JSON into Firestore & Auth',
          'Export Firestore & Auth to CSV & JSON',
          'Export rules to firestore.rules',
          'Export indexes to firestore.indexes.json',
          'Go to a document by ID',
          'Copy a document as JSON',
          'History, ID changes & user edits',
          'Quick queries',
          'Query builder for Enterprise databases',
          'Auth user details',
          'Console usage for Firestore',
          'Console-aligned design',
        ],
      },
      pro: {
        name: 'Pro',
        /** Under Personal Pro's price. */
        personalNote: 'One-time payment, yours for life',
        /** After Team Pro's price. */
        perMember: 'per member / month',
        cta: 'Get Pro',
        /** The extension's `upgrade.advancedFeatures`, first line renamed with the plan; the only other line is the
         *  one it lifts, the project limit (the `compare` row too). */
        features: [
          'Everything in Free',
          'All projects',
        ],
        /** Personal Pro only (Lifetime keeps the 7-day refund). */
        refundPolicy: '7-day refund policy',
        /** Personal Pro only. `{limit}` is the number of activations (data/config/pricingData.ts). */
        activateUpTo: 'Activate up to {limit} browser-linked account(s) across devices',
        /** Team Pro's lines, in place of `features`. */
        teamFeatures: [
          'Everything in Pro, for each member',
          'License management for your team',
          'Billed monthly, per member',
        ],
        /** Under Team Pro's list. `{email}` is the support address as a mail link. */
        teamInterest: 'Want it for your team? Email {email}.',
      },
    },
    faqTitle: 'FAQ',
    /** In this order. Each answer is lines, drawn one under the other; `data` and `feedback` are built with their links. */
    faq: {
      free: {
        question: 'Is Firexport free?',
        lines: [
          'Yes. The Free plan has every feature and no time limit, in one project: the active project.',
          'Pro works in every project. It is a one-time payment for you; a monthly plan for teams is coming soon.',
        ],
      },
      google: {
        question: 'Why does Firexport ask for my Google account?',
        lines: [
          'Exports and views work off the console page and need no permission. Imports, one-write document edits, ID changes, document history, Script, creating an index from a query explain, Edit user and the advanced Add user go through Google’s APIs, so they ask for your own Google account’s permission where you use them. So does filling in the long values the console’s query editor cuts short, when you export or chart its results.',
          'They act with that account’s access, so Security Rules don’t apply. The access token stays in your browser and goes only to Google.',
        ],
      },
      reads: {
        question: 'Does Firexport cost Firestore reads or writes?',
        lines: [
          'Exporting or charting query results adds no reads: the console already read those documents when it ran your query. Rules, indexes and query insights exports read nothing from your database.',
          'One exception, and only if you choose it: the console’s query editor doesn’t send long values in full, and filling in the originals when you export or chart reads each document that has a cut value, once.',
          'Imports, edits, ID changes and restores write to your project, billed like any write. Each version in document history is one read, and a quick query reads like any query you run. Script reads and writes what your code asks for; it reads a few documents to tell Gemini the database’s structure, and Scan stops at 2,000 reads.',
        ],
      },
      data: {
        question: 'What does Firexport collect?',
        /** `{link}` is `privacyLink` as a link to the privacy policy: the policy's summary in short. */
        answer:
          'Firexport sends usage analytics to Mixpanel, including the email address signed in to the Firebase console and the address of the console page. The files you export are made in your browser and never uploaded. The {link} lists everything it collects.',
      },
      collection: {
        question: 'Can I export a whole collection, or its subcollections?',
        lines: [
          'A whole collection, yes. In Query builder, query the collection without a limit and click Export. Firexport saves every page of the result.',
          'Subcollections are not included. Query each one on its own, or run a collection group query and turn on Include document path in Settings.',
        ],
      },
      excel: {
        question: 'Can I open the file in Excel or Google Sheets?',
        lines: [
          'Yes. CSV files open in both with the right characters. If Excel puts each row in one column, pick the semicolon delimiter in Settings.',
          'Excel and Google Sheets turn IDs like 000111 into numbers when they open a CSV. To keep them as written, import the file and set that column to Text.',
        ],
      },
      noButton: {
        question: 'I don’t see the Export button. What should I check?',
        lines: [
          'Reload the console tab if it was open before you installed Firexport.',
          'In Firestore, the default Panel view has no Export button. Switch to Query builder, or on Enterprise databases to Query editor.',
          'Export stays off until your query returns results.',
        ],
      },
      agents: {
        question: 'Can my AI agent use Firexport?',
        lines: [
          'Not as a tool it can call. Firexport has no API, CLI or MCP server: it adds buttons and views to the Firebase console for the person using it. Agents work through tools such as the Firebase MCP server, the Firebase CLI or an Admin SDK script.',
        ],
      },
      lifetime: {
        question: 'I bought Lifetime. Does anything change?',
        lines: ['No. Lifetime is Personal Pro: it stays yours for life, with every feature added later.'],
      },
      browsers: {
        question: 'Which browsers does it work in?',
        lines: ['Chrome and other Chromium-based browsers. Safari and Firefox aren’t supported.'],
      },
      feedback: {
        question: 'How can I send feedback or report a bug?',
        /** `{form}` is `formLink` as a link to /feedback/, `{email}` the support address as a mail link. */
        answer: 'Use the {form} or email {email}. It goes straight to the developer.',
        formLink: 'feedback form',
        /** `{changelog}` is `changelogLink` as a link to the changelog. */
        shipped: 'What already shipped is in the {changelog}.',
        changelogLink: 'changelog',
      },
    },
    privacyLink: 'privacy policy',
    ctaTitle: 'Open the console with the tools it’s missing',
    ctaDescription: 'Free, and there the next time you open the Firebase console.',
  },

  /** Shown above a document that stays English on a page in another language. Not shown in English. */
  englishOnly: {
    changelog: 'Release notes are written in English.',
    privacy: 'This privacy policy is available in English only.',
    guide: 'This guide is available in English only.',
  },

  /** /uninstalled/ — the page the browser opens when the extension is removed, and its survey. */
  uninstalled: {
    title: 'Firexport removed',
    heading: 'Firexport has been removed',
    lead: 'Sorry to see you go. What made you remove it? Your answer goes straight to the developer and takes about 30 seconds.',
    /** `{link}` is `reinstallLink` as a link to the Chrome Web Store. */
    reinstall: 'Removed it by accident? {link}',
    reinstallLink: 'Reinstall from the Chrome Web Store',
    /** `{email}` is the support address as a mail link. */
    questions: 'Questions or a bug to report? {email}',
    /** `{email}` is the support address as a mail link. Shown to everyone: the page can’t tell whether backup was on. */
    cloudBackup: 'If you signed in with Google, removing Firexport doesn’t delete what cloud save stored: it is deleted after 24 months without a change. To delete it sooner, email {email} from that Google account’s address.',
    survey: {
      reasonLegend: 'What made you remove Firexport?',
      /** By the code stored in Firestore (lib/uninstallSurvey.ts). */
      reasons: {
        export_button_not_found: 'I couldn’t find the Export button',
        nothing_in_console: 'Nothing showed up in the Firebase console',
        did_not_know_how: 'I didn’t know how to use it',
        needs_paid_license: 'It needs a paid license',
        export_not_what_needed: 'It didn’t export what I needed',
        needed_once: 'I only needed it once',
        just_trying: 'I was just trying it out',
        other: 'Other',
      } satisfies Record<RemovalReason, string>,
      otherLabel: 'Other reason',
      otherPlaceholder: 'Tell us more',
      pickOne: 'Pick at least one.',
      surfaceLegend: 'Where do you use Firestore?',
      surfaces: {
        firebase_console: 'Firebase console (console.firebase.google.com)',
        cloud_console: 'Google Cloud console (console.cloud.google.com)',
        both: 'Both',
      } satisfies Record<FirestoreSurface, string>,
      commentLabel: 'Anything else we should know?',
      commentPlaceholder: 'What were you trying to export? What got in the way?',
      emailLabel: 'Your email, only if you’d like a reply',
      emailPlaceholder: 'you@example.com',
      send: 'Send',
      sending: 'Sending…',
      /** `{email}` is the support address as a mail link. */
      failed: 'Your answer wasn’t sent. Try again, or email {email}.',
      thanksTitle: 'Thank you',
      thanksBody: 'Your answer goes straight to the developer. If you left an email, you may hear back.',
    },
  },

  /** /feedback/ — the form the footer links to. The extension's popup has the same form in the same words (its
   *  `popup.feedback*`), and both write to the same Firestore collection (lib/feedback.ts). */
  feedback: {
    title: 'Send feedback',
    description: 'Report a bug, suggest an idea or ask a question about Firexport. Your message goes straight to the developer.',
    lead: 'A bug, an idea or a question? It goes straight to the developer.',
    kindLegend: 'Topic',
    /** By the code stored in Firestore (lib/feedback.ts). */
    kinds: { bug: 'Bug', idea: 'Idea', question: 'Question', other: 'Other' } satisfies Record<FeedbackKind, string>,
    messageLabel: 'Message',
    messagePlaceholder: 'What happened, or what would help?',
    emailLabel: 'Your email, only if you’d like a reply',
    emailPlaceholder: 'you@example.com',
    send: 'Send',
    sending: 'Sending…',
    /** `{email}` is the support address as a mail link. */
    failed: 'Your message wasn’t sent. Try again, or email {email}.',
    thanksTitle: 'Thank you',
    thanksBody: 'Your message went to the developer. If you left an email, you’ll hear back there.',
    sendAnother: 'Send another',
    /** `{email}` is the support address as a mail link. Email is still a way in. */
    orEmail: 'Prefer email? {email}',
  },

  /** /welcome/ — the page the extension opens after a fresh install: pictures that show what Firexport adds to the
   *  console (pages/welcome/). Few words: the pictures say the rest. `Export`, the pencil and Console usage are the
   *  extension's own names for them in each language. */
  welcome: {
    title: 'Firexport installed',
    heading: 'Firexport is ready!',
    lead: 'It adds new buttons to your Firebase console. Here’s what they do.',
    openConsole: 'Open the Firebase console',
    /** `{email}` is the support address as a mail link. */
    questions: 'Questions? {email}',
  },

  error: {
    notFoundTitle: '404 Page Not Found',
    notFoundText: 'This page could not be found.',
    serverErrorTitle: '500 Internal Server Error',
    serverErrorText: 'Something went wrong.',
  },
};

export type Messages = typeof en;
