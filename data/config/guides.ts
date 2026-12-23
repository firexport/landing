// Every guide page, in the order /guides/, the footer and "More guides" list them. Adding a guide means a folder
// under pages/guides/ and an entry here with a link title in every language (lib/i18n/messages, `guides`). The
// sitemap lists it from its pre-rendered pages (scripts/sitemap.mjs).

import type { Messages } from '@/lib/i18n/messages';

/** What a guide helps with. /guides/ lists the guides under these headings (`guidesPage.groups` in the message
 *  tables), in this order, and "More guides" under a guide starts with the others of its group. */
export const GUIDE_GROUPS = ['export', 'importEdit', 'rulesIndexes', 'auth'] as const;

export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export type Guide = {
  slug: string;
  /** The key of the link title in each language's `guides` (lib/i18n/messages/en.ts). */
  key: keyof Messages['guides'];
  /** The English link title, used inside the guides themselves, which are English. The page's own <title>
   *  and <h1> live in its guide.ts. */
  linkTitle: string;
  group: GuideGroup;
  /** In the footer's Guides column, which every page has, before its link to /guides/. Kept to the export hub
   *  (`firestore-export`) and the guides most people come for: with every guide there the column ran to ten links. The
   *  others are on /guides/, one click from any footer. */
  footer?: true;
};

export const guides: Guide[] = [
  { slug: 'firestore-export', key: 'firestoreExport', linkTitle: 'The easiest Firestore export', group: 'export', footer: true },
  { slug: 'export-firestore-to-csv', key: 'csv', linkTitle: 'Export Firestore to CSV', group: 'export', footer: true },
  { slug: 'export-firestore-to-json', key: 'json', linkTitle: 'Export Firestore to JSON', group: 'export', footer: true },
  { slug: 'export-firestore-to-excel', key: 'excel', linkTitle: 'Export Firestore to Excel', group: 'export', footer: true },
  { slug: 'export-firebase-auth-users', key: 'authUsers', linkTitle: 'Export Firebase Auth users', group: 'auth', footer: true },
  { slug: 'import-csv-json-to-firestore', key: 'importFirestore', linkTitle: 'Import CSV & JSON into Firestore', group: 'importEdit' },
  { slug: 'rename-firestore-document', key: 'renameDoc', linkTitle: 'Rename a Firestore document', group: 'importEdit' },
  { slug: 'set-firebase-custom-claims', key: 'customClaims', linkTitle: 'Set Firebase custom claims', group: 'auth' },
  { slug: 'export-firestore-rules-indexes', key: 'rulesIndexes', linkTitle: 'Export Firestore rules & indexes', group: 'rulesIndexes' },
  { slug: 'firestore-emulator-import-data', key: 'emulatorImport', linkTitle: 'Import production data into the Firestore emulator', group: 'importEdit' },
  { slug: 'firestore-enterprise-indexes', key: 'enterpriseIndexes', linkTitle: 'Manage Firestore Enterprise indexes', group: 'rulesIndexes' },
];

/** The list of every guide, by group (pages/guides/index/). */
export const GUIDES_PATH = '/guides/';

export function guidePath(slug: string): string {
  return `${GUIDES_PATH}${slug}/`;
}

export function guideUrl(slug: string): string {
  return `https://firexport.dev${guidePath(slug)}`;
}

/** How many guides "More guides" lists under a guide, before its link to /guides/. */
const MORE_GUIDES = 4;

/** "More guides" under the guide `slug`: the others of its group first, then the rest, in the list's order. */
export function moreGuides(slug: string): Guide[] {
  const group = guides.find((guide) => guide.slug === slug)?.group;
  const others = guides.filter((guide) => guide.slug !== slug);

  return [
    ...others.filter((guide) => guide.group === group),
    ...others.filter((guide) => guide.group !== group),
  ].slice(0, MORE_GUIDES);
}
