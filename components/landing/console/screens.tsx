// The console's screens: one per place Firexport adds to, the most used first (`FEATURE_ORDER`): the query builder,
// Query explain (its ✦), Script (Firexport's own view of the data page), a collection, a document, Rules, Indexes,
// Query insights, the Enterprise query editor, a user and the user list. On each, every Firexport control is ringed and
// tagged with its feature (kit.tsx `Mark`'s `feature`), and the main ones carry a callout in the page's language (the
// cards' titles) on a leader line — above, in a clear band, or to the right, into an empty column — so nothing in the
// console is covered. Menus Firexport adds an item to are drawn open.
//
// The features explorer (FeatureExplorer.tsx) shows them one at a time; the hero (HeroLayers.tsx) shows the document
// screen bare (no callouts) and lifts Firexport's controls off it.

import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Cloud,
  Columns3,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Filter,
  History,
  Info,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Zap,
} from 'lucide-react';

import { MaterialIcon } from './materialIcon';
import { cn } from '@/lib/utils';
import {
  AddRow,
  BlueButton,
  BORDER,
  CalloutBand,
  Card,
  ColumnHeader,
  ConsoleWindow,
  DOCUMENT_IDS,
  ExportButton,
  FIELDS,
  FirexportMenuItem,
  GeminiSpark,
  LIST_VALUES,
  Mark,
  Menu,
  MenuItem,
  More,
  MUTED_TEXT,
  OutlineButton,
  PageHead,
  PlainWordsBox,
  PRIMARY_TEXT,
  ScanButton,
  ScriptBar,
  ScriptCode,
  SELECTED,
  TabRow,
  valueClass,
  ViewSwitch,
  type ConsoleTab,
} from './kit';
import type { CloseUpKey } from './closeUps';

export type SlideKey =
  | 'document'
  | 'collection'
  | 'query'
  | 'script'
  | 'explain'
  | 'editor'
  | 'rules'
  | 'indexes'
  | 'insights'
  | 'users'
  | 'user';

/** The callouts: the cards' titles, by feature. */
export type ScreenLabels = Record<CloseUpKey, string>;

/** Every screen's console is the same height, so the window doesn't jump. The cards are cut at the bottom like a
 *  screenshot. */
const BODY = 'h-[430px] sm:h-[450px] md:h-[480px]';

const URL_BASE = 'console.firebase.google.com/project/demo-shop';
const COLLECTIONS = ['carts', 'customers', 'orders', 'products', 'reviews', 'users'];

/** Firestore's tabs, `active` underlined; the others drop out on narrow screens so Console usage always fits. */
function firestoreTabs(active: 'Data' | 'Rules' | 'Indexes' | 'Query Insights'): ConsoleTab[] {
  const tab = (label: typeof active, hide: string): ConsoleTab =>
    label === active ? { label, active: true } : { label, hide };
  return [
    tab('Data', 'hidden min-[420px]:inline'),
    tab('Rules', 'hidden sm:inline'),
    tab('Indexes', 'hidden md:inline'),
    { label: 'Usage', hide: 'hidden lg:inline' },
    tab('Query Insights', 'hidden lg:inline'),
  ];
}

/** The console's link above its data, left of where the callouts float. Not on phones: there they need the band. */
function MoreInCloud() {
  return (
    <span className={cn('hidden items-center gap-1.5 text-xs font-medium sm:flex', PRIMARY_TEXT)}>
      <Cloud className="h-4 w-4" />
      More in Google Cloud
      <ChevronDown className="h-3.5 w-3.5" />
    </span>
  );
}

/** The data page's Panel view / Query builder switch, at the right of the band above the query card, with
 *  Firexport's Script segment at its end, ringed. `hideOnPhone` where a callout over the card's Quick queries button
 *  needs that band below sm (the window is too narrow for both). `label`: Script's callout, on its own screen. */
function ViewToggle({
  active = 'query',
  label,
  hideOnPhone = false,
}: {
  active?: 'query' | 'script';
  label?: string;
  hideOnPhone?: boolean;
}) {
  return (
    <ViewSwitch
      active={active}
      script={{ feature: 'script', label, align: 'end' }}
      className={cn('ml-auto', hideOnPhone && 'max-sm:hidden')}
    />
  );
}

/**
 * Every feature, the most used first, by how many installs finish it: exported, saved, renamed, ran, copied. Where
 * seeing it is the use, by how many see it: Console usage's page, the Query explain card, a user's details. Opening a
 * dialog doesn't count, so import, which has no event for a finished import, goes last. A feature too new to have a
 * number goes right after the first until it has one. The order is kept by hand. The screens and their buttons, the
 * /welcome/ cards, the store's screenshot 5 (store-listing/src/main.tsx) and its description
 * (store-listing/src/docs.mjs, by hand) follow it.
 */
export const FEATURE_ORDER: Record<'Firestore' | 'Authentication', CloseUpKey[]> = {
  Firestore: [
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
  ],
  Authentication: [
    'details',
    'userColumns',
    'usersExport',
    'editUser',
    'addUser',
    'usersImport',
  ],
};

const RANK: CloseUpKey[] = [...FEATURE_ORDER.Firestore, ...FEATURE_ORDER.Authentication];

/** The screens, in order, and the features each one shows (the explorer's buttons under it), both in `FEATURE_ORDER`'s
 *  order: a screen comes where its own first feature is. Every feature is on at least one; the Console usage tab is on
 *  every Firestore screen and listed with the first, the Script segment is on every view switch and listed with its own
 *  screen. */
export const SCREENS: { key: SlideKey; features: CloseUpKey[]; Screen: (props: { t: ScreenLabels }) => React.ReactElement }[] = [
  { key: 'query', features: ['export', 'chart', 'meter', 'quick'], Screen: QueryScreen },
  { key: 'explain', features: ['explainGemini', 'explain'], Screen: ExplainScreen },
  { key: 'script', features: ['script'], Screen: ScriptScreen },
  { key: 'collection', features: ['words', 'goTo', 'quick', 'renameCollection', 'import'], Screen: CollectionScreen },
  { key: 'document', features: ['listFields', 'copy', 'renameDoc', 'edit', 'history'], Screen: DocumentScreen },
  { key: 'rules', features: ['rules'], Screen: RulesScreen },
  { key: 'indexes', features: ['indexes'], Screen: IndexesScreen },
  { key: 'insights', features: ['insights'], Screen: InsightsScreen },
  { key: 'editor', features: ['export', 'chart', 'quick', 'builder'], Screen: EditorScreen },
  { key: 'user', features: ['details', 'editUser'], Screen: UserScreen },
  { key: 'users', features: ['userColumns', 'usersExport', 'addUser', 'usersImport'], Screen: UserListScreen },
];

/** The places under each product, in the screens' order: the explorer's tabs and the /welcome/ page's cards are grouped
 *  by them. */
export const PRODUCTS: { name: 'Firestore' | 'Authentication'; places: SlideKey[] }[] = [
  { name: 'Firestore', places: ['query', 'explain', 'script', 'collection', 'document', 'rules', 'indexes', 'insights', 'editor'] },
  { name: 'Authentication', places: ['user', 'users'] },
];

/** Every feature once, in `FEATURE_ORDER`, with the first place it is on: the /welcome/ page's cards. */
export const FEATURE_PLACES: { feature: CloseUpKey; place: SlideKey }[] = SCREENS.flatMap(({ key, features }) =>
  features.map((feature) => ({ feature, place: key })),
)
  .filter((entry, index, all) => all.findIndex((other) => other.feature === entry.feature) === index)
  .sort((a, b) => RANK.indexOf(a.feature) - RANK.indexOf(b.feature));

type T = ScreenLabels;

// --- Firestore › Data, panel view ----------------------------------------------------------------------------------

function CollectionsColumn({ menuOn }: { menuOn?: string }) {
  return (
    <div className={cn('relative hidden w-40 shrink-0 border-r md:block', BORDER)}>
      <ColumnHeader icon={<Database className="h-4 w-4" />} title="(default)" />
      <AddRow label="Start collection" />
      <ul className="py-1">
        {COLLECTIONS.map((name) => (
          <li
            key={name}
            className={cn(
              'flex items-center justify-between px-4 py-1.5 font-mono text-xs',
              name === 'orders' && SELECTED,
              name === menuOn && name !== 'orders' && 'bg-[#f1f3f4]',
            )}
          >
            {name}
            {name === menuOn ? <More className="h-3.5 w-3.5" /> : null}
          </li>
        ))}
      </ul>
      {menuOn ? (
        // The ⋮ menu of a collection in the root list: Firexport's Change collection ID.
        <Menu className="left-24 top-[206px] w-48">
          <FirexportMenuItem feature="renameCollection">Change collection ID</FirexportMenuItem>
          <MenuItem>Delete collection</MenuItem>
        </Menu>
      ) : null}
    </div>
  );
}

function DocumentFields() {
  return (
    <dl className="px-4 py-2">
      {FIELDS.map(({ name, value, kind }) => (
        <div key={name} className="flex gap-2 py-1 text-xs">
          <dt className={cn('shrink-0', MUTED_TEXT)}>{name}:</dt>
          <dd className={cn('min-w-0 truncate', valueClass(kind))}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A document: copy, edit and history on its header, Change document ID in its ⋮ menu in the list, two fields picked in
 *  Fields in list over each ID. `bare` (the hero): no callouts, so no band for them either, and the list's IDs alone. */
export function DocumentScreen({ t, bare = false }: { t: T; bare?: boolean }) {
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/data/~2Forders~2F${DOCUMENT_IDS[0]}`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      {bare ? (
        <div className="py-3">
          <MoreInCloud />
        </div>
      ) : (
        <CalloutBand levels={3}>
          <MoreInCloud />
        </CalloutBand>
      )}

      <Card className="flex">
        <CollectionsColumn />

        <div className={cn('relative hidden w-56 shrink-0 border-r sm:block', BORDER)}>
          <ColumnHeader
            icon={<FileText className="h-4 w-4" />}
            title="orders"
            actions={
              <>
                <Mark feature="goTo">
                  <MaterialIcon name="goTo" className="h-4 w-4" />
                </Mark>
                <Mark feature="listFields">
                  <MaterialIcon name="visibility" className="h-4 w-4" />
                </Mark>
                <Filter className={cn('h-4 w-4', MUTED_TEXT)} />
                <More />
              </>
            }
          />
          <AddRow
            label="Add document"
            action={
              <Mark feature="import">
                <MaterialIcon name="import" className="h-4 w-4" />
              </Mark>
            }
          />
          {/* A row stays 28px either way: with the fields' values, the ID shrinks under them, as in the console. */}
          <ul className="py-1">
            {DOCUMENT_IDS.map((id, i) => (
              <li
                key={id}
                className={cn(
                  'flex h-7 items-center justify-between gap-2 px-4 font-mono text-xs',
                  i === 0 && SELECTED,
                  i === 2 && 'bg-[#f1f3f4]',
                )}
              >
                {bare ? (
                  <span className="truncate">{id}</span>
                ) : (
                  <span className="min-w-0">
                    <span className="block truncate font-sans font-medium leading-4">{LIST_VALUES[i]}</span>
                    <span className="block truncate text-[10px] leading-3">{id}</span>
                  </span>
                )}
                {i === 2 ? <More className="h-3.5 w-3.5 shrink-0" /> : null}
              </li>
            ))}
          </ul>
          {/* The ⋮ menu of a document in the list: Firexport's Change document ID. */}
          <Menu className="-right-28 top-[166px] w-48">
            <FirexportMenuItem feature="renameDoc">Change document ID</FirexportMenuItem>
            <MenuItem>Delete document</MenuItem>
          </Menu>
        </div>

        <div className="min-w-0 flex-1">
          <ColumnHeader
            icon={<FileText className="h-4 w-4" />}
            title={DOCUMENT_IDS[0]}
            mono
            actions={
              <>
                <Mark feature="copy" label={bare ? undefined : t.copy} align="end">
                  <MaterialIcon name="copy" className="h-4 w-4" />
                </Mark>
                <Mark feature="edit" label={bare ? undefined : t.edit} level={2} align="end">
                  <MaterialIcon name="edit" className="h-4 w-4" />
                </Mark>
                <Mark feature="history" label={bare ? undefined : t.history} level={3} align="end">
                  <History className="h-4 w-4" strokeWidth={2.25} />
                </Mark>
                <More />
              </>
            }
          />
          <AddRow label="Start collection" />
          <AddRow label="Add field" />
          <DocumentFields />
        </div>
      </Card>
    </ConsoleWindow>
  );
}

/** A collection: go to a document by ID, the plain-words box and quick queries in the filter card, import, Change
 *  collection ID. */
function CollectionScreen({ t }: { t: T }) {
  const chip = (name: string, on = false) => (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium',
        on ? 'bg-[#0b57d0] text-white' : cn('border bg-white', BORDER, PRIMARY_TEXT),
      )}
    >
      <Zap className="h-3 w-3" />
      {name}
    </span>
  );

  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/data/~2Forders`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      {/* No "More in Google Cloud" here: on narrower windows the go-to callout floats where it would be. */}
      <CalloutBand levels={1} />

      <Card className="flex">
        <CollectionsColumn menuOn="users" />

        <div className={cn('w-full shrink-0 border-r sm:w-64', BORDER)}>
          <ColumnHeader
            icon={<FileText className="h-4 w-4" />}
            title="orders"
            actions={
              <>
                <Mark feature="goTo" label={t.goTo}>
                  <MaterialIcon name="goTo" className="h-4 w-4" />
                </Mark>
                <span className="grid h-7 w-7 place-items-center rounded-md bg-[#d3e3fd] text-[#041e49]">
                  <Filter className="h-4 w-4" />
                </span>
                <More />
              </>
            }
          />
          {/* The console's filter card, open: Firexport's plain-words box and quick queries on top of it. */}
          <div className={cn('border-b px-4 py-2.5', BORDER)}>
            <Mark feature="words" label={t.words} side="right" wide>
              <PlainWordsBox className="w-[200px] sm:w-[214px]" />
            </Mark>
            <div className="h-2" />
            <Mark feature="quick" label={t.quick} side="right" wide>
              <span className="flex items-center gap-1.5 px-1 py-0.5">
                {chip('Unpaid', true)}
                {chip('Last 7 days')}
                <Plus className={cn('h-3.5 w-3.5', PRIMARY_TEXT)} />
              </span>
            </Mark>
            <div className="mt-2 flex items-center gap-1.5 text-[11px]">
              {['status', '==', '"unpaid"'].map((part) => (
                <span key={part} className={cn('rounded border px-1.5 py-0.5 font-mono', BORDER, part.startsWith('"') && valueClass('string'))}>
                  {part}
                </span>
              ))}
            </div>
          </div>
          <AddRow
            label="Add document"
            action={
              <Mark feature="import" label={t.import} side="right">
                <MaterialIcon name="import" className="h-4 w-4" />
              </Mark>
            }
          />
          <ul className="py-1">
            {DOCUMENT_IDS.slice(0, 5).map((id) => (
              <li key={id} className="truncate px-4 py-1.5 font-mono text-xs">
                {id}
              </li>
            ))}
          </ul>
        </div>

        {/* No document open: the space the callouts point into. */}
        <div className="hidden min-w-0 flex-1 sm:block" />
      </Card>
    </ConsoleWindow>
  );
}

// --- Firestore › Data, query builder and Query explain ---------------------------------------------------------------

const RESULT_ROWS = [
  { id: '1OV670Ar2f67KdNnIhuk', createdAt: 'Sep 13, 2026, 2:30 PM', currency: '"SGD"', customer: '"Lucas Garcia"', status: '"paid"' },
  { id: '1wwnxKj6QlBuvQ9NhiOY', createdAt: 'Sep 6, 2026, 10:33 PM', currency: '"GBP"', customer: '"Mateo Rahman"', status: '"paid"' },
  { id: '275VSh6CZXa29noe5O79', createdAt: 'Sep 21, 2026, 12:18 PM', currency: '"BRL"', customer: '"Olivia Souza"', status: '"refunded"' },
  { id: '2cuh843v6eAenUbyOf2K', createdAt: 'Sep 2, 2026, 8:05 AM', currency: '"JPY"', customer: '"Haruto Sato"', status: '"paid"' },
];

function QueryCard({ quickLabel }: { quickLabel?: string }) {
  return (
    <Card>
      <div className="flex items-center gap-3 px-4 py-3">
        <BlueButton>Run</BlueButton>
        <span className={cn('text-xs font-medium', PRIMARY_TEXT)}>Clear</span>
        <Mark feature="quick" label={quickLabel} wide>
          <OutlineButton>
            <Zap className="h-3.5 w-3.5" />
            Quick queries
          </OutlineButton>
        </Mark>
        <span className={cn('ml-auto hidden items-center gap-1 text-xs underline sm:flex', PRIMARY_TEXT)}>
          View docs <ExternalLink className="h-3 w-3" />
        </span>
      </div>
      <div className={cn('flex gap-3 border-t px-4 py-3 text-xs', BORDER)}>
        <span className="flex flex-col gap-1">
          <span className={MUTED_TEXT}>Query scope</span>
          <span className={cn('flex w-32 items-center justify-between rounded border px-2 py-1.5', BORDER)}>
            Collection <ChevronDown className="h-3.5 w-3.5" />
          </span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className={MUTED_TEXT}>Path</span>
          <span className={cn('rounded border px-2 py-1.5 font-mono', BORDER)}>/orders</span>
        </span>
      </div>
    </Card>
  );
}

function ResultTable() {
  return (
    <table className="w-full table-fixed text-left text-xs">
      <thead className={MUTED_TEXT}>
        <tr className={cn('border-b', BORDER)}>
          <th className="w-44 px-4 py-2 font-medium">Document ID</th>
          <th className="hidden px-4 py-2 font-medium md:table-cell">createdAt</th>
          <th className="px-4 py-2 font-medium">currency</th>
          <th className="hidden px-4 py-2 font-medium sm:table-cell">customer</th>
          <th className="hidden px-4 py-2 font-medium lg:table-cell">status</th>
        </tr>
      </thead>
      <tbody>
        {RESULT_ROWS.map((row) => (
          <tr key={row.id} className={cn('border-b last:border-b-0', BORDER)}>
            <td className="truncate px-4 py-2 font-mono">{row.id}</td>
            <td className="hidden truncate px-4 py-2 md:table-cell">{row.createdAt}</td>
            <td className={cn('px-4 py-2', valueClass('string'))}>{row.currency}</td>
            <td className={cn('hidden truncate px-4 py-2 sm:table-cell', valueClass('string'))}>{row.customer}</td>
            <td className={cn('hidden px-4 py-2 lg:table-cell', valueClass('string'))}>{row.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The query builder: Quick queries next to Run, Export and Chart on the results. */
function QueryScreen({ t }: { t: T }) {
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/data?view=query-view`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      <CalloutBand levels={1}>
        <ViewToggle hideOnPhone />
      </CalloutBand>
      <QueryCard quickLabel={t.quick} />
      <div className="h-11" />
      <Card>
        <div className={cn('flex h-12 items-center gap-3 border-b px-4', BORDER)}>
          <span className={cn('whitespace-nowrap', MUTED_TEXT)}>Query results</span>
          <Mark feature="export" label={t.export} wide>
            <ExportButton />
          </Mark>
          {/* The chart's callout goes right, into the header's empty middle: above, it would meet Export's. On a phone
              the console's column picker makes room for it. */}
          <Mark feature="chart" label={t.chart} side="right">
            <MaterialIcon name="barChart" className="h-4 w-4" />
          </Mark>
          <Columns3 className={cn('ml-auto hidden h-4 w-4 shrink-0 sm:block', MUTED_TEXT)} />
        </div>
        <ResultTable />
      </Card>
    </ConsoleWindow>
  );
}

/** Query explain: Firexport's ✦ (Ask Gemini) and view switch on the console's Query explain tab, and its summary
 *  card. The two callouts side by side, at different heights (the switch's one level up, so the gap above the card
 *  is a band); the ✦'s drops on phones, where it would run past the window's left edge. */
function ExplainScreen({ t }: { t: T }) {
  const stats = [
    { value: '4', label: 'Returned' },
    { value: '4', label: 'Billed reads' },
    { value: '12 ms', label: 'Server time' },
  ];
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/data?view=query-view`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      <CalloutBand levels={1}>
        <ViewToggle />
      </CalloutBand>
      <QueryCard />
      <CalloutBand levels={2} />
      <Card>
        {/* Tight on a phone (CJK pages wrapped "Results", "Split" and "Visual"): no label wraps, the gaps narrow and
            the copy icon goes below sm. */}
        <div className={cn('flex h-12 items-end gap-3 whitespace-nowrap border-b px-4 sm:gap-5', BORDER)}>
          <span className={cn('pb-3', MUTED_TEXT)}>Results</span>
          <span className={cn('relative whitespace-nowrap pb-3 font-medium', PRIMARY_TEXT)}>
            Query explain
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#0b57d0]" />
          </span>
          <span className="mb-2 ml-auto flex items-center gap-2">
            <Mark feature="explainGemini" label={t.explainGemini} align="end" hideOnPhone>
              <GeminiSpark className="h-4 w-4" />
            </Mark>
            <Mark feature="explain" label={t.explain} level={2} align="end" wide>
              <span className={cn('inline-flex overflow-hidden rounded-full border bg-white text-[11px]', BORDER)}>
                <span className={cn('hidden px-2.5 py-1 min-[420px]:inline', MUTED_TEXT)}>Raw</span>
                <span className={cn('px-2.5 py-1', MUTED_TEXT)}>Split</span>
                <span className="bg-[#d3e3fd] px-2.5 py-1 font-medium text-[#041e49]">Visual</span>
              </span>
            </Mark>
            <Copy className={cn('h-4 w-4 max-sm:hidden', MUTED_TEXT)} />
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 px-4 pt-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-lg bg-[#f8fafd] px-3 py-2">
              <span className="block text-lg font-medium tabular-nums">{value}</span>
              <span className={cn('block truncate text-[11px]', MUTED_TEXT)}>{label}</span>
            </div>
          ))}
        </div>
        <div className="px-4 py-3 text-xs">
          <span className={cn('block text-[11px]', MUTED_TEXT)}>Indexes used</span>
          <span className="mt-1 flex flex-wrap items-center gap-1.5 font-mono">
            orders
            <span className="inline-flex items-center gap-0.5 rounded bg-[#e8f0fe] px-1.5 py-0.5">
              status <ArrowUp className="h-3 w-3" />
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-[#e8f0fe] px-1.5 py-0.5">
              createdAt <ArrowDown className="h-3 w-3" />
            </span>
          </span>
        </div>
      </Card>
    </ConsoleWindow>
  );
}

// --- Firestore › Data, Script ---------------------------------------------------------------------------------------

/**
 * Script: Firexport's own view of the data page, opened by the segment at the end of the view switch (ringed, with its
 * callout above it, so the switch sits at the bottom of a taller band). Under it, as the extension draws it after a
 * run: the Gemini box with Scan, the editor card (Done, Read-only on, Run; the Admin SDK code) and the result card
 * (Results | Logs; Run results with Export, Chart and Table | JSON), cut at the bottom like the other screens.
 */
function ScriptScreen({ t }: { t: T }) {
  const paid = RESULT_ROWS.filter((row) => row.status === '"paid"');
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/data/~2Forders?view=script`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      <CalloutBand levels={2}>
        <div className="flex w-full items-center self-end">
          <MoreInCloud />
          <ViewToggle active="script" label={t.script} />
        </div>
      </CalloutBand>
      <div className="mt-3 flex items-center gap-2">
        <PlainWordsBox placeholder="What should it do?" large className="min-w-0 flex-1" />
        <ScanButton />
      </div>
      <Card className="mt-3">
        <ScriptBar className="h-12 px-4 text-xs" />
        <ScriptCode className="px-4 py-2 text-xs leading-5" />
      </Card>
      <Card className="mt-3">
        <div className={cn('flex h-9 items-end gap-5 border-b px-4 text-xs', BORDER)}>
          <span className={cn('relative pb-2 font-medium', PRIMARY_TEXT)}>
            Results
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#0b57d0]" />
          </span>
          <span className={cn('pb-2', MUTED_TEXT)}>Logs</span>
        </div>
        <div className={cn('flex h-12 items-center gap-3 whitespace-nowrap border-b px-4', BORDER)}>
          <span className="font-medium">Run results</span>
          <span className={cn('hidden text-xs sm:inline', MUTED_TEXT)}>{paid.length} rows</span>
          <ExportButton />
          <MaterialIcon name="barChart" className={cn('h-4 w-4 shrink-0', MUTED_TEXT)} />
          <span className={cn('ml-auto hidden rounded-full border text-[11px] sm:inline-flex', BORDER)}>
            <span className="rounded-l-full bg-[#d3e3fd] px-2.5 py-1 font-medium text-[#041e49]">Table</span>
            <span className={cn('px-2.5 py-1', MUTED_TEXT)}>JSON</span>
          </span>
        </div>
        <table className="w-full table-fixed text-left text-xs">
          <thead className={MUTED_TEXT}>
            <tr className={cn('border-b', BORDER)}>
              <th className="w-44 px-4 py-2 font-medium">Document ID</th>
              <th className="px-4 py-2 font-medium">currency</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">customer</th>
              <th className="hidden px-4 py-2 font-medium md:table-cell">status</th>
            </tr>
          </thead>
          <tbody>
            {paid.map((row) => (
              <tr key={row.id} className={cn('border-b last:border-b-0', BORDER)}>
                <td className="truncate px-4 py-2 font-mono">{row.id}</td>
                <td className={cn('px-4 py-2', valueClass('string'))}>{row.currency}</td>
                <td className={cn('hidden truncate px-4 py-2 sm:table-cell', valueClass('string'))}>{row.customer}</td>
                <td className={cn('hidden px-4 py-2 md:table-cell', valueClass('string'))}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </ConsoleWindow>
  );
}

/** The Enterprise query editor: Firexport's Query builder and Quick queries in its card, Export and Chart on the results. */
function EditorScreen({ t }: { t: T }) {
  const code = [
    'db.pipeline()',
    '  .collection("orders")',
    '  .where(field("status").equal("paid"))',
    '  .sort(field("total").descending())',
    '  .limit(20)',
  ];
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/shop-enterprise/data`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="shop-enterprise" />
      <TabRow tabs={firestoreTabs('Data')} meter />
      <CalloutBand levels={2} />
      <Card>
        <div className={cn('flex items-center gap-2 border-b px-4 py-2.5', BORDER)}>
          <span className="whitespace-nowrap font-medium">Query editor</span>
          <span className="ml-auto" />
          <span className={cn('hidden text-xs font-medium md:inline', PRIMARY_TEXT)}>Save</span>
          <Mark feature="builder" label={t.builder} align="end" wide hideOnPhone>
            <OutlineButton>Query builder</OutlineButton>
          </Mark>
          <Mark feature="quick" label={t.quick} level={2} align="end" wide>
            <OutlineButton>
              <Zap className="h-3.5 w-3.5" />
              <span className="hidden min-[420px]:inline">Quick queries</span>
            </OutlineButton>
          </Mark>
          <BlueButton className="hidden sm:inline-flex">Run</BlueButton>
        </div>
        <pre className="overflow-hidden px-4 py-2.5 font-mono text-xs leading-5">
          {code.map((line, i) => (
            <div key={i} className="flex gap-4 whitespace-pre">
              <span className="w-3 shrink-0 select-none text-right text-slate-400">{i + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </Card>
      <div className="h-11" />
      <Card>
        <div className={cn('flex h-12 items-center gap-3 border-b px-4', BORDER)}>
          <span className={MUTED_TEXT}>Results</span>
          <Mark feature="export" label={t.export} wide>
            <ExportButton />
          </Mark>
          <Mark feature="chart" label={t.chart} side="right">
            <MaterialIcon name="barChart" className="h-4 w-4" />
          </Mark>
        </div>
        <ResultTable />
      </Card>
    </ConsoleWindow>
  );
}

// --- Firestore › Rules, Indexes, Query insights ----------------------------------------------------------------------

const RULES = [
  [{ t: "rules_version = '2';", c: '' }],
  [],
  [{ t: 'service ', c: 'text-[#7c3aed]' }, { t: 'cloud.firestore {', c: '' }],
  [{ t: '  match ', c: 'text-[#7c3aed]' }, { t: '/databases/{database}/documents {', c: '' }],
  [{ t: '    match ', c: 'text-[#7c3aed]' }, { t: '/orders/{orderId} {', c: '' }],
  [{ t: '      allow ', c: 'text-[#7c3aed]' }, { t: 'read: ', c: '' }, { t: 'if ', c: 'text-[#7c3aed]' }, { t: 'request.auth.uid == resource.data.uid;', c: '' }],
  [{ t: '      allow ', c: 'text-[#7c3aed]' }, { t: 'write: ', c: '' }, { t: 'if ', c: 'text-[#7c3aed]' }, { t: 'request.auth.token.role == ', c: '' }, { t: "'admin'", c: 'text-[#b3261e]' }, { t: ';', c: '' }],
  [{ t: '    }', c: '' }],
  [{ t: '  }', c: '' }],
  [{ t: '}', c: '' }],
];

/** Rules: Export at the right end of the row above the editor. */
function RulesScreen({ t }: { t: T }) {
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/security/rules`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Rules')} meter />
      <CalloutBand levels={1}>
        <MoreInCloud />
      </CalloutBand>

      <Card className="flex">
        <div className={cn('hidden w-44 shrink-0 border-r py-2 text-xs md:block', BORDER)}>
          {['Today · 2:14 PM', 'Nov 20 · 9:02 AM', 'Nov 18 · 6:40 PM', 'Nov 11 · 11:27 AM'].map((when, i) => (
            <span key={when} className={cn('block px-4 py-2', i === 0 ? SELECTED : MUTED_TEXT)}>
              {when}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className={cn('flex h-12 items-center gap-3 border-b px-4', BORDER)}>
            <span className={cn('text-xs font-medium', PRIMARY_TEXT)}>Develop &amp; Test</span>
            <span className="ml-auto" />
            <Mark feature="rules" label={t.rules} align="end" wide>
              <OutlineButton>
                <MaterialIcon name="export" className="h-3.5 w-3.5" />
                Export
              </OutlineButton>
            </Mark>
          </div>
          <pre className="overflow-hidden px-4 py-3 font-mono text-xs leading-6">
            {RULES.map((line, i) => (
              <div key={i} className="flex gap-4 whitespace-pre">
                <span className="w-4 shrink-0 select-none text-right text-slate-400">{i + 1}</span>
                <span>
                  {line.map((part, j) => (
                    <span key={j} className={part.c}>
                      {part.t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </pre>
        </div>
      </Card>
    </ConsoleWindow>
  );
}

function Sorted({ field, up }: { field: string; up: boolean }) {
  const Arrow = up ? ArrowUp : ArrowDown;
  return (
    <span className="inline-flex items-center gap-0.5 font-mono">
      {field} <Arrow className="h-3 w-3" />
    </span>
  );
}

/** Indexes: Export next to Add index, on the table being viewed. */
function IndexesScreen({ t }: { t: T }) {
  const rows: { collection: string; fields: [string, boolean][]; scope: string; status: string }[] = [
    { collection: 'orders', fields: [['status', true], ['createdAt', false]], scope: 'Collection', status: 'Enabled' },
    { collection: 'reviews', fields: [['productId', true], ['rating', false]], scope: 'Collection', status: 'Enabled' },
    { collection: 'users', fields: [['plan', true], ['createdAt', false]], scope: 'Collection group', status: 'Building…' },
  ];
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/indexes`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Indexes')} meter />
      <CalloutBand levels={1}>
        <MoreInCloud />
      </CalloutBand>
      <Card>
        <div className={cn('flex h-14 items-center gap-2 border-b px-4', BORDER)}>
          <span className={cn('inline-flex overflow-hidden rounded-full border text-xs', BORDER)}>
            <span className="bg-[#d3e3fd] px-3 py-1.5 font-medium text-[#041e49]">Composite</span>
            <span className={cn('hidden px-3 py-1.5 sm:inline', MUTED_TEXT)}>Single field</span>
          </span>
          <span className="ml-auto" />
          <OutlineButton className="hidden sm:inline-flex">
            <Plus className="h-3.5 w-3.5" />
            Add index
          </OutlineButton>
          <Mark feature="indexes" label={t.indexes} align="end" wide>
            <ExportButton outlined />
          </Mark>
        </div>
        <table className="w-full table-fixed text-left text-xs">
          <thead className={MUTED_TEXT}>
            <tr className={cn('border-b', BORDER)}>
              <th className="w-28 px-4 py-2 font-medium">Collection ID</th>
              <th className="px-4 py-2 font-medium">Fields indexed</th>
              <th className="hidden w-32 px-4 py-2 font-medium md:table-cell">Query scope</th>
              <th className="hidden w-24 px-4 py-2 font-medium sm:table-cell">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.collection} className={cn('border-b last:border-b-0', BORDER)}>
                <td className="px-4 py-2.5 font-mono">{row.collection}</td>
                <td className="px-4 py-2.5">
                  <span className="flex flex-wrap gap-x-3">
                    {row.fields.map(([field, up]) => (
                      <Sorted key={field} field={field} up={up} />
                    ))}
                  </span>
                </td>
                <td className="hidden px-4 py-2.5 md:table-cell">{row.scope}</td>
                <td className="hidden px-4 py-2.5 sm:table-cell">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </ConsoleWindow>
  );
}

/** Query insights: Export right of the date range. */
function InsightsScreen({ t }: { t: T }) {
  const rows = [
    { query: 'orders WHERE status == ? ORDER BY createdAt', runs: '1,284', reads: '50' },
    { query: 'users WHERE plan == ?', runs: '532', reads: '12' },
    { query: 'reviews WHERE productId == ? ORDER BY rating', runs: '207', reads: '20' },
    { query: 'carts WHERE uid == ?', runs: '96', reads: '1' },
  ];
  return (
    <ConsoleWindow url={`${URL_BASE}/firestore/databases/-default-/query-insights`} nav="firestore" bodyClassName={BODY}>
      <PageHead crumb="Cloud Firestore" title="Database" />
      <TabRow tabs={firestoreTabs('Query Insights')} meter />
      <CalloutBand levels={1}>
        <MoreInCloud />
      </CalloutBand>
      <Card>
        <div className={cn('flex h-14 items-center gap-2 border-b px-4', BORDER)}>
          <span className="whitespace-nowrap font-medium">Top queries</span>
          <span className="ml-auto" />
          <span className={cn('hidden items-center gap-1 rounded border px-2 py-1.5 text-xs sm:flex', BORDER)}>
            Last 7 days <ChevronDown className="h-3.5 w-3.5" />
          </span>
          <Mark feature="insights" label={t.insights} align="end" wide>
            <ExportButton outlined />
          </Mark>
        </div>
        <table className="w-full table-fixed text-left text-xs">
          <thead className={MUTED_TEXT}>
            <tr className={cn('border-b', BORDER)}>
              <th className="px-4 py-2 font-medium">Query</th>
              <th className="w-24 px-4 py-2 text-right font-medium">Executions</th>
              <th className="hidden w-32 px-4 py-2 text-right font-medium sm:table-cell">Avg. reads</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.query} className={cn('border-b last:border-b-0', BORDER)}>
                <td className="truncate px-4 py-2.5 font-mono">{row.query}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{row.runs}</td>
                <td className="hidden px-4 py-2.5 text-right tabular-nums sm:table-cell">{row.reads}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </ConsoleWindow>
  );
}

// --- Authentication › Users ------------------------------------------------------------------------------------------

const USERS = [
  { id: 'lucas.garcia@example.com', providers: ['mail'], created: 'Sep 13, 2026', signedIn: 'Nov 22, 2026', uid: 's33yN83JTysw6PJnvgPbs3ddWInf' },
  { id: 'maya.chen@example.com', providers: ['mail', 'google'], created: 'Sep 28, 2026', signedIn: 'Nov 23, 2026', uid: 'YHmY1W8QuU7ighbNv53IcAP0SD3x' },
  { id: '+1 555-555-0142', providers: ['phone'], created: 'Oct 2, 2026', signedIn: 'Nov 20, 2026', uid: 'PTc67YUCetTkKD7Tkesf5armfjH4' },
  { id: 'olivia.souza@example.com', providers: ['google'], created: 'Oct 9, 2026', signedIn: 'Nov 21, 2026', uid: 'a8Kq2LzR0vXyTmN4pB7cWd1eFg9h' },
  { id: 'haruto.sato@example.com', providers: ['mail'], created: 'Oct 15, 2026', signedIn: 'Nov 18, 2026', uid: 'Qm5vT8sJx2LkPz9RcY3nHw6bDf0a' },
];

function ProviderIcon({ kind }: { kind: string }) {
  if (kind === 'google') {
    return <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[10px] font-bold text-[#4285f4] ring-1 ring-slate-200">G</span>;
  }
  const Icon = kind === 'phone' ? Phone : Mail;
  return <Icon className={cn('h-4 w-4', MUTED_TEXT)} />;
}

function AuthScreen({ children }: { children: React.ReactNode }) {
  return (
    <ConsoleWindow url={`${URL_BASE}/authentication/users`} nav="authentication" bodyClassName={BODY}>
      <PageHead title="Authentication" />
      <TabRow
        tabs={[
          { label: 'Users', active: true },
          { label: 'Sign-in method', hide: 'hidden min-[420px]:inline' },
          { label: 'Templates', hide: 'hidden md:inline' },
          { label: 'Usage', hide: 'hidden md:inline' },
          { label: 'Settings', hide: 'hidden lg:inline' },
        ]}
      />
      {children}
    </ConsoleWindow>
  );
}

/** The user list's action row: Add user, then Firexport's Export, Columns and Widen table (the last two from sm: on a
 *  phone the row has no room for them). */
function UsersHeader({ addUser, exportLabel, columnsLabel }: { addUser?: string; exportLabel?: string; columnsLabel?: string }) {
  return (
    <div className={cn('flex h-14 items-center gap-2 border-b px-4', BORDER)}>
      <span className={cn('flex min-w-0 flex-1 items-center gap-2 rounded-full border px-3 py-1.5 text-xs', BORDER, MUTED_TEXT)}>
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">Search by email address, phone number, or user UID</span>
      </span>
      <Mark feature="addUser" label={addUser} align="end" wide hideOnPhone>
        <BlueButton className="gap-0 px-0 py-0">
          <span className="whitespace-nowrap py-1.5 pl-3 pr-2.5">Add user</span>
          <span className="border-l border-white/30 py-1.5 pl-1.5 pr-2">
            <More className="h-3.5 w-3.5 text-white" />
          </span>
        </BlueButton>
      </Mark>
      <Mark feature="usersExport" label={exportLabel} level={2} align="end" wide>
        <ExportButton outlined />
      </Mark>
      <span className="hidden items-center gap-2 sm:flex">
        <Mark feature="userColumns" label={columnsLabel} level={3} align="end">
          <MaterialIcon name="columns" className="h-4 w-4" />
        </Mark>
        <Mark feature="userColumns">
          <MaterialIcon name="widen" className="h-4 w-4" />
        </Mark>
      </span>
      <RefreshCw className={cn('hidden h-4 w-4 sm:block', MUTED_TEXT)} />
    </div>
  );
}

function UsersTable({ hovered }: { hovered?: number }) {
  return (
    <table className="w-full table-fixed text-left text-xs">
      <thead className={MUTED_TEXT}>
        <tr className={cn('border-b', BORDER)}>
          <th className="px-4 py-2 font-medium">Identifier</th>
          <th className="hidden w-24 px-4 py-2 font-medium sm:table-cell">Providers</th>
          <th className="hidden w-28 px-4 py-2 font-medium md:table-cell">Created</th>
          <th className="hidden w-28 px-4 py-2 font-medium lg:table-cell">Signed In</th>
          <th className="w-24 px-4 py-2 font-medium sm:w-56">User UID</th>
        </tr>
      </thead>
      <tbody>
        {USERS.map((user, i) => (
          <tr key={user.uid} className={cn('border-b last:border-b-0', BORDER, i === hovered && 'bg-[#f1f3f4]')}>
            <td className="truncate px-4 py-2">{user.id}</td>
            <td className="hidden px-4 py-2 sm:table-cell">
              <span className="flex gap-1.5">
                {user.providers.map((p) => (
                  <ProviderIcon key={p} kind={p} />
                ))}
              </span>
            </td>
            <td className="hidden px-4 py-2 md:table-cell">{user.created}</td>
            <td className="hidden px-4 py-2 lg:table-cell">{user.signedIn}</td>
            <td className="px-4 py-1.5">
              {i === hovered ? (
                // The hovered row's actions: Firexport's user details first, then the console's own ⋮.
                <span className="flex items-center justify-end gap-1.5">
                  <Mark feature="details">
                    <Info className="h-4 w-4" strokeWidth={2.25} />
                  </Mark>
                  <More />
                </span>
              ) : (
                <span className="block truncate font-mono">{user.uid}</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The user list: Add user's ⋮ menu (Advanced and Several at once are Firexport's), Export, Columns. */
function UserListScreen({ t }: { t: T }) {
  return (
    <AuthScreen>
      <CalloutBand levels={3} />
      <Card className="relative">
        <UsersHeader addUser={t.addUser} exportLabel={t.usersExport} columnsLabel={t.userColumns} />
        <UsersTable />
        {/* Add user's ⋮ menu, open: the console's own form, and Firexport's two. */}
        <Menu className="right-24 top-[50px] w-44 sm:right-[182px]">
          <MenuItem>Basic</MenuItem>
          <FirexportMenuItem feature="addUser">Advanced</FirexportMenuItem>
          <FirexportMenuItem feature="usersImport">Several at once</FirexportMenuItem>
        </Menu>
      </Card>
    </AuthScreen>
  );
}

/** A user: the user details card from the row's info icon, and Edit user in the row's ⋮ menu. */
function UserScreen() {
  return (
    <AuthScreen>
      <CalloutBand levels={1} />
      <Card className="relative">
        <UsersHeader />
        <UsersTable hovered={0} />
        {/* The row's ⋮ menu, open: Firexport's Edit user first. */}
        <Menu className="right-2 top-[118px] hidden w-44 sm:block">
          <FirexportMenuItem feature="editUser">Edit user</FirexportMenuItem>
          <MenuItem>Reset password</MenuItem>
          <MenuItem>Disable account</MenuItem>
          <MenuItem>Delete account</MenuItem>
        </Menu>
        {/* The user details card, open from the info icon: what the users table doesn't show. */}
        <div className={cn('absolute right-2 top-[118px] z-10 w-60 rounded-xl border bg-white p-3 shadow-xl sm:right-[196px]', BORDER)}>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d3e3fd] text-xs font-semibold text-[#041e49]">LG</span>
            <span className="min-w-0">
              <span className="block font-medium">Lucas Garcia</span>
              <span className={cn('block truncate text-xs', MUTED_TEXT)}>lucas.garcia@example.com ✓</span>
            </span>
          </div>
          <pre className="mt-3 rounded-lg bg-[#f8fafd] p-2 font-mono text-[11px] leading-4">
            {'{\n  "role": "admin",\n  "plan": "pro"\n}'}
          </pre>
        </div>
      </Card>
    </AuthScreen>
  );
}
