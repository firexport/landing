// Writes the copy-paste sheets, listing/<store locale>.md: the name, short name and summary (src/names.mjs) with the
// messages.json block for the extension, and the dashboard's description, built from the home page's own words
// (lib/i18n/messages `home.*`) so the listing says what the site says, in its nine languages. The trademark line is
// the store's own (src/names.mjs `TRADEMARK`), not the site footer's.
//
//   node store-listing/src/docs.mjs
//
// Fails, naming the field, when a text is over the store's limit.

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { loadSite } from './load.mjs';
import { LIMITS, NAMES, TRADEMARK } from './names.mjs';
import { STORE_LOCALES } from './store-locales.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../listing');
const PRIVACY_URL = 'https://firexport.dev/privacy/';
const GITHUB_URL = 'https://github.com/firexport/firexport';
const DESCRIPTION_LIMIT = 16000;

/** The description's grouping and order, by hand: screenshot 5's, the most used first (screens.tsx `FEATURE_ORDER`). */
const FIRESTORE = [
  'export',
  'explainGemini',
  'chart',
  'script',
  'words',
  'listFields',
  'meter',
  'explain',
  'copy',
  'rules',
  'goTo',
  'renameDoc',
  'edit',
  'quick',
  'indexes',
  'insights',
  'builder',
  'history',
  'renameCollection',
  'import',
];
const AUTHENTICATION = ['details', 'userColumns', 'usersExport', 'editUser', 'addUser', 'usersImport'];

function description(messages, store) {
  const home = messages.home;
  const item = (key) => `• ${home.features.items[key].title} — ${home.features.items[key].text}`;
  const pro = home.compare.rows;
  const proLine = (row) => `• ${row.label}${row.pro ? `: ${row.pro}` : ''}`;
  return [
    home.hero.title,
    home.hero.description,
    '',
    home.features.title,
    '',
    'Firestore',
    ...FIRESTORE.map(item),
    '',
    'Authentication',
    ...AUTHENTICATION.map(item),
    '',
    home.pricing.title,
    `• ${home.pricing.free.name} — ${home.pricing.free.priceNote}`,
    `• ${home.pricing.pro.name} — ${home.pricing.pro.personalNote}`,
    '',
    home.compare.title,
    // Since 2026-12-13 the projects are the only difference (`home.compare` in lib/i18n/messages/en.ts).
    proLine(pro.projects),
    '',
    home.faq.data.question,
    home.faq.data.answer.replace('{link}', `${home.privacyLink} (${PRIVACY_URL})`),
    '',
    home.faq.openSource.question,
    home.faq.openSource.answer.replace('{github}', `GitHub (${GITHUB_URL})`),
    '',
    'https://firexport.dev',
    TRADEMARK[store],
  ].join('\n');
}

function sheet(store, names, text) {
  const messagesJson = JSON.stringify(
    Object.fromEntries(Object.entries(names).map(([key, message]) => [key, { message }])),
    null,
    2,
  );
  return `# ${store}

## Name · short name · summary

In the extension: \`public/_locales/${store}/messages.json\`. They reach the store with the next version.

| Field | Text | Length |
|---|---|---|
${Object.entries(names)
  .map(([key, value]) => `| \`${key}\` | ${value} | ${[...value].length}/${LIMITS[key]} |`)
  .join('\n')}

\`\`\`json
${messagesJson}
\`\`\`

## Description

Developer dashboard → Store listing → ${store}. ${[...text].length}/${DESCRIPTION_LIMIT}.

\`\`\`text
${text}
\`\`\`

## Pictures

- Screenshots, in order: \`images/${store}/screenshot-1.jpg\` … \`screenshot-5.jpg\`
- Small promo tile and marquee (every language): \`images/small-promo-tile-440x280.jpg\`, \`images/marquee-1400x560.jpg\`
`;
}

const { messagesFor } = await loadSite();
const errors = [];
mkdirSync(out, { recursive: true });

for (const [site, store] of Object.entries(STORE_LOCALES)) {
  const names = NAMES[store];
  for (const [key, value] of Object.entries(names)) {
    if ([...value].length > LIMITS[key]) errors.push(`${store} ${key}: ${[...value].length}/${LIMITS[key]}`);
  }
  const text = description(messagesFor(site), store);
  if ([...text].length > DESCRIPTION_LIMIT) errors.push(`${store} description: ${[...text].length}/${DESCRIPTION_LIMIT}`);
  writeFileSync(path.join(out, `${store}.md`), sheet(store, names, text));
  console.log(path.relative(process.cwd(), path.join(out, `${store}.md`)));
}

if (errors.length > 0) {
  console.error(`\nOver the limit:\n${errors.join('\n')}`);
  process.exitCode = 1;
}
