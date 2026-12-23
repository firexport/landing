// The features' close-up cards, opened from the features explorer (FeatureExplorer.tsx): one per feature Firexport adds
// to the console (the extension popup's "Added to the Firebase console" list), each a close-up of the console where it
// sits — the same console as the screens (kit.tsx), cropped around Firexport's control and drawn a little larger, with
// the control ringed and the edges fading into the card so it reads as a zoom into a bigger screen. What the control
// opens is drawn open (the Export menu, the history window, the user's card …), so the picture shows what it does.
//
// Like the screens, everything inside reads like the English console with Firexport in it; the card's title and line
// under the image are in the page's language. Decorative: the page hides them from screen readers.

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, FileText, Filter, GripVertical, History, Info, MousePointer2, Plus, Zap } from 'lucide-react';

import { MaterialIcon } from './materialIcon';
import { cn } from '@/lib/utils';
import {
  AddRow,
  BlueButton,
  BORDER,
  Card,
  ColumnHeader,
  DOCUMENT_IDS,
  ExportButton,
  GeminiSpark,
  LIST_VALUES,
  FirexportMenuItem,
  Mark,
  Menu,
  MenuItem,
  MeterTab,
  More,
  MUTED_TEXT,
  OutlineButton,
  PlainWordsBox,
  PRIMARY_TEXT,
  ScanButton,
  ScriptBar,
  ScriptCode,
  SELECTED,
  valueClass,
  ViewSwitch,
} from './kit';

export type CloseUpKey =
  | 'edit'
  | 'history'
  | 'copy'
  | 'renameDoc'
  | 'goTo'
  | 'import'
  | 'renameCollection'
  | 'quick'
  | 'words'
  | 'listFields'
  | 'export'
  | 'chart'
  | 'script'
  | 'explain'
  | 'explainGemini'
  | 'builder'
  | 'rules'
  | 'indexes'
  | 'insights'
  | 'meter'
  | 'usersExport'
  | 'usersImport'
  | 'addUser'
  | 'details'
  | 'editUser'
  | 'userColumns';

/** The stage's size: each close-up is laid out on it. */
const STAGE_W = 360;
const STAGE_H = 208;
/** How much larger than life the stage is drawn where the card is wide enough: the "zoomed in" look. */
const ZOOM = 1.08;

/**
 * A 360×208 stage at the centre of the card's image, a little larger than life where the card is wide enough and scaled
 * down to fit where it isn't (a phone's card, two columns at 640px): it measures the card. The pre-rendered page draws it
 * at 1, until the browser has measured. The edges fade into the canvas, so it reads as a crop of a bigger screen.
 */
function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    // By width only: the top and bottom may crop a little into the fade, like a zoomed screenshot.
    const fit = () => setScale(Math.min(ZOOM, (element.clientWidth - 16) / STAGE_W));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden bg-[#fafafa] text-[13px] leading-5 text-[#1f1f1f]">
      <div
        style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
        className="absolute left-1/2 top-1/2"
      >
        {children}
      </div>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_14px_#fafafa]" />
    </div>
  );
}

/** A window Firexport opens over the console: white, raised. */
function Raised({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('absolute rounded-xl border bg-white shadow-xl shadow-slate-900/10', BORDER, className)}>{children}</div>;
}

/** A Firexport control that isn't this card's: drawn plain, so the ringed one stands out. */
function Plain({ children }: { children: React.ReactNode }) {
  return <span className={cn('grid h-7 w-7 place-items-center', MUTED_TEXT)}>{children}</span>;
}

/** The open document's header, with Firexport's three icons; `ring` picks the one this card is about. */
function DocumentHeader({ ring }: { ring: 'copy' | 'edit' | 'history' }) {
  const icon = (key: typeof ring) =>
    key === 'history' ? <History className="h-4 w-4" strokeWidth={2.25} /> : <MaterialIcon name={key} className="h-4 w-4" />;
  return (
    <Card className="absolute inset-x-3 top-3">
      <ColumnHeader
        icon={<FileText className="h-4 w-4" />}
        title={DOCUMENT_IDS[0]}
        mono
        actions={(['copy', 'edit', 'history'] as const).map((key) =>
          key === ring ? <Mark key={key}>{icon(key)}</Mark> : <Plain key={key}>{icon(key)}</Plain>,
        )}
      />
    </Card>
  );
}

// --- Firestore › document --------------------------------------------------------------------------------------------

/** Edit a whole document: the pencil on the document's header, the form with every field, one Save. */
function EditCloseUp() {
  const rows = [
    { name: 'currency', value: '"USD"', changed: true },
    { name: 'total', value: '129.42', changed: false },
  ];
  return (
    <Stage>
      <DocumentHeader ring="edit" />
      <Raised className="left-10 right-3 top-[62px] p-3">
        {rows.map(({ name, value, changed }) => (
          <div key={name} className="flex items-center gap-2 py-1 text-xs">
            <span className={cn('w-16 shrink-0 font-mono', MUTED_TEXT)}>{name}</span>
            <span
              className={cn(
                'flex-1 rounded border px-2 py-1 font-mono',
                changed ? 'border-primary-400 bg-primary-50' : BORDER,
                valueClass(name === 'total' ? 'number' : 'string'),
              )}
            >
              {value}
            </span>
          </div>
        ))}
        <div className="mt-2 flex items-center justify-end gap-3">
          <span className={cn('text-xs font-medium', PRIMARY_TEXT)}>Cancel</span>
          <BlueButton>Save</BlueButton>
        </div>
      </Raised>
    </Stage>
  );
}

/** Restore old versions: the clock on the document's header, the versions Firestore kept, Restore. */
function HistoryCloseUp() {
  const versions = ['Now', 'Nov 20, 2:14 PM', 'Nov 19, 9:02 AM'];
  return (
    <Stage>
      <DocumentHeader ring="history" />
      <Raised className="right-3 top-[60px] w-[230px] p-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Document history</span>
          <BlueButton className="px-3 py-1">Restore</BlueButton>
        </div>
        <ul className="mt-2 text-xs">
          {versions.map((when, i) => (
            <li key={when} className={cn('flex items-center gap-2 rounded-md px-2 py-1.5', i === 1 && SELECTED)}>
              <span className={cn('h-3 w-3 rounded-full border-2', i === 1 ? 'border-[#0b57d0] bg-[#0b57d0]' : 'border-slate-400')} />
              {when}
            </li>
          ))}
        </ul>
      </Raised>
    </Stage>
  );
}

/** Copy as JSON: the copy icon on the document's header, the notice it leaves, the JSON on the clipboard. */
function CopyCloseUp() {
  return (
    <Stage>
      <DocumentHeader ring="copy" />
      <Raised className="left-6 right-6 top-[64px] p-3">
        <pre className="font-mono text-[11px] leading-4">
          {'{\n  "currency": "SGD",\n  "customer": "Lucas Garcia",\n  "total": 129.42\n}'}
        </pre>
      </Raised>
      <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#303030] px-3 py-1.5 text-xs text-white shadow-lg">
        <Check className="h-3.5 w-3.5" />
        Copied by Firexport
      </span>
    </Stage>
  );
}

/** Change document ID: Firexport's item in a document's ⋮ menu in the list. */
function RenameDocCloseUp() {
  return (
    <Stage>
      <Card className="absolute left-3 top-3 w-[250px]">
        <ColumnHeader icon={<FileText className="h-4 w-4" />} title="orders" />
        <ul className="py-1">
          {DOCUMENT_IDS.slice(0, 4).map((id, i) => (
            <li key={id} className={cn('flex items-center justify-between px-4 py-1.5 font-mono text-xs', i === 1 && 'bg-[#f1f3f4]')}>
              <span className="truncate">{id}</span>
              {i === 1 ? <More /> : null}
            </li>
          ))}
        </ul>
      </Card>
      <Menu className="left-[150px] top-[96px] w-[196px]">
        <FirexportMenuItem>Change document ID</FirexportMenuItem>
        <MenuItem>Delete document</MenuItem>
      </Menu>
    </Stage>
  );
}

// --- Firestore › collection ------------------------------------------------------------------------------------------

/** Jump to an ID: the arrow on the collection's header, an ID typed in, that document highlighted. */
function GoToCloseUp() {
  const target = DOCUMENT_IDS[4];
  return (
    <Stage>
      <Card className="absolute inset-x-6 top-3">
        <ColumnHeader
          icon={<FileText className="h-4 w-4" />}
          title="orders"
          actions={
            <>
              <Mark>
                <MaterialIcon name="goTo" className="h-4 w-4" />
              </Mark>
              <Filter className={cn('h-4 w-4', MUTED_TEXT)} />
            </>
          }
        />
        <div className="px-4 py-2">
          <span className="flex items-center rounded-md border-2 border-[#0b57d0] px-2 py-1.5 font-mono text-xs">
            {target}
            <span className="ml-px h-4 w-px bg-[#0b57d0]" />
          </span>
        </div>
        <ul className="pb-2">
          {[DOCUMENT_IDS[3], target, DOCUMENT_IDS[5]].map((id) => (
            <li key={id} className={cn('truncate px-4 py-1.5 font-mono text-xs', id === target && SELECTED)}>
              {id}
            </li>
          ))}
        </ul>
      </Card>
    </Stage>
  );
}

/** A CSV file being dropped in, with the pointer that drags it. */
function FileChip({ className }: { className?: string }) {
  return (
    <Raised className={cn('w-[120px] -rotate-6 p-3', className)}>
      <span className="inline-block rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">CSV</span>
      <span className="mt-1.5 block truncate font-mono text-xs">orders.csv</span>
      <span className={cn('block text-[11px]', MUTED_TEXT)}>120 rows</span>
      <MousePointer2 className="absolute -bottom-3 -right-2 h-6 w-6 fill-slate-900 text-white drop-shadow" strokeWidth={1.5} />
    </Raised>
  );
}

/** Import CSV & JSON: the import icon on a collection's Add document row, a CSV file coming in. */
function ImportCloseUp() {
  return (
    <Stage>
      <Card className="absolute left-3 top-3 w-[250px]">
        <ColumnHeader
          icon={<FileText className="h-4 w-4" />}
          title="orders"
          actions={
            <>
              <Filter className={cn('h-4 w-4', MUTED_TEXT)} />
              <More />
            </>
          }
        />
        <AddRow
          label="Add document"
          action={
            <Mark>
              <MaterialIcon name="import" className="h-4 w-4" />
            </Mark>
          }
        />
        <ul className="pb-2">
          {DOCUMENT_IDS.slice(0, 3).map((id) => (
            <li key={id} className="truncate px-4 py-1.5 font-mono text-xs">
              {id}
            </li>
          ))}
        </ul>
      </Card>
      <FileChip className="right-4 top-[74px]" />
    </Stage>
  );
}

/** Change collection ID: Firexport's item in a collection's ⋮ menu in the root list. */
function RenameCollectionCloseUp() {
  const collections = ['carts', 'customers', 'orders', 'products'];
  return (
    <Stage>
      <Card className="absolute left-3 top-3 w-[200px]">
        <ColumnHeader icon={<FileText className="h-4 w-4" />} title="(default)" />
        <ul className="py-1">
          {collections.map((name, i) => (
            <li key={name} className={cn('flex items-center justify-between px-4 py-1.5 font-mono text-xs', i === 2 && 'bg-[#f1f3f4]')}>
              {name}
              {i === 2 ? <More /> : null}
            </li>
          ))}
        </ul>
      </Card>
      <Menu className="left-[136px] top-[124px] w-[206px]">
        <FirexportMenuItem>Change collection ID</FirexportMenuItem>
        <MenuItem>Delete collection</MenuItem>
      </Menu>
    </Stage>
  );
}

/** Quick queries: the saved queries on top of the console's filter card, one picked, the filter it fills in. */
function QuickCloseUp() {
  const chip = (name: string, on = false) => (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium',
        on ? 'bg-[#0b57d0] text-white' : cn('border', BORDER, PRIMARY_TEXT),
      )}
    >
      <Zap className="h-3 w-3" />
      {name}
    </span>
  );
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-4 p-3">
        <div className="flex items-center gap-2">
          <Mark wide>{chip('Unpaid orders', true)}</Mark>
          {chip('Last 7 days')}
          <span className={cn('grid h-6 w-6 shrink-0 place-items-center rounded-full border border-dashed', BORDER, PRIMARY_TEXT)}>
            <Plus className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className={cn('mt-3 border-t pt-3 text-xs', BORDER)}>
          <div className="flex items-center gap-2">
            {['status', '==', '"unpaid"'].map((part) => (
              <span key={part} className={cn('rounded border px-2 py-1 font-mono', BORDER, part.startsWith('"') && valueClass('string'))}>
                {part}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className={cn('flex items-center gap-1 rounded border px-2 py-1 font-mono', BORDER)}>
              createdAt <ChevronDown className="h-3 w-3" />
            </span>
            <span className={cn('rounded border px-2 py-1', BORDER)}>desc</span>
            <BlueButton className="ml-auto">Apply</BlueButton>
          </div>
        </div>
      </Card>
    </Stage>
  );
}

/** Query in plain words: the box at the top of the quick queries, a request typed in, and the filter it became. */
function WordsCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-4 p-3">
        <Mark wide>
          <PlainWordsBox text="Unpaid orders, newest first" large className="w-[300px]" />
        </Mark>
        <div className={cn('mt-3 border-t pt-3 text-xs', BORDER)}>
          <div className="flex items-center gap-2">
            {['status', '==', '"unpaid"'].map((part) => (
              <span key={part} className={cn('rounded border px-2 py-1 font-mono', BORDER, part.startsWith('"') && valueClass('string'))}>
                {part}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className={cn('flex items-center gap-1 rounded border px-2 py-1 font-mono', BORDER)}>
              createdAt <ChevronDown className="h-3 w-3" />
            </span>
            <span className={cn('rounded border px-2 py-1', BORDER)}>desc</span>
          </div>
        </div>
      </Card>
    </Stage>
  );
}

/** Show fields in the list: the eye on the collection's header, the fields picked, their values on every row. */
function ListFieldsCloseUp() {
  const fields = [
    { name: 'customer', on: true },
    { name: 'total', on: true },
    { name: 'currency', on: false },
  ];
  return (
    <Stage>
      <Card className="absolute left-3 top-3 w-[200px]">
        <ColumnHeader
          icon={<FileText className="h-4 w-4" />}
          title="orders"
          actions={
            <>
              <Plain>
                <MaterialIcon name="goTo" className="h-4 w-4" />
              </Plain>
              <Mark>
                <MaterialIcon name="visibility" className="h-4 w-4" />
              </Mark>
            </>
          }
        />
        <ul className="py-1">
          {DOCUMENT_IDS.slice(0, 4).map((id, i) => (
            <li key={id} className="px-4 py-0.5">
              <span className="block truncate text-xs font-medium leading-4">{LIST_VALUES[i]}</span>
              <span className={cn('block truncate font-mono text-[10px] leading-3', MUTED_TEXT)}>{id}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Raised className="right-3 top-[50px] w-[136px] p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium">Fields in list</span>
          <span className={MUTED_TEXT}>2/3</span>
        </div>
        <ul className="mt-2 flex flex-col gap-1.5 font-mono text-[11px]">
          {fields.map(({ name, on }) => (
            <li key={name} className="flex items-center gap-2">
              <span
                className={cn(
                  'grid h-3.5 w-3.5 place-items-center rounded-sm',
                  on ? 'bg-[#0b57d0] text-white' : 'border border-slate-400',
                )}
              >
                {on ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
              </span>
              {name}
            </li>
          ))}
        </ul>
      </Raised>
    </Stage>
  );
}

// --- Firestore › query builder, query editor ------------------------------------------------------------------------

/** Export query results: the Export button on the query results, its menu open. */
function ExportCloseUp() {
  return (
    <Stage>
      <Menu className="left-[104px] top-2 w-[170px]">
        <MenuItem>Export to CSV</MenuItem>
        <MenuItem>Export to JSON</MenuItem>
        <span className={cn('my-1 block border-t', BORDER)} />
        <MenuItem>Settings</MenuItem>
      </Menu>
      <Card className="absolute inset-x-3 top-[118px]">
        <div className="flex h-12 items-center gap-3 px-4">
          <span className={MUTED_TEXT}>Query results</span>
          <Mark wide>
            <ExportButton />
          </Mark>
        </div>
        <div className={cn('flex gap-6 border-t px-4 py-2 text-xs', BORDER, MUTED_TEXT)}>
          <span>Document ID</span>
          <span>createdAt</span>
          <span>currency</span>
        </div>
      </Card>
    </Stage>
  );
}

/** The chart's seven kinds, as its toolbar draws them (the extension's chart/kindIcons.tsx): bar, line, area, donut,
 *  scatter, number, histogram. */
function KindGlyph({ kind }: { kind: number }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
      {kind === 0 ? (
        <>
          <rect x="4" y="11" width="4" height="9" rx="1" />
          <rect x="10" y="5" width="4" height="15" rx="1" />
          <rect x="16" y="8" width="4" height="12" rx="1" />
        </>
      ) : kind === 1 ? (
        <path d="M3 17l5-6 4 3 4-7 5 4" {...stroke} />
      ) : kind === 2 ? (
        <>
          <path d="M3 20v-6l5-5 4 3 4-6 5 4v10z" fillOpacity={0.4} />
          <path d="M3 14l5-5 4 3 4-6 5 4" {...stroke} />
        </>
      ) : kind === 3 ? (
        <>
          <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth={4} strokeOpacity={0.4} />
          <path d="M12 5a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth={4} />
        </>
      ) : kind === 4 ? (
        <>
          <circle cx="6" cy="16" r="2" />
          <circle cx="10" cy="9" r="2" />
          <circle cx="14" cy="14" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="18" cy="17" r="2" />
        </>
      ) : kind === 5 ? (
        <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Roboto, Arial, sans-serif">
          123
        </text>
      ) : (
        <>
          <rect x="3" y="14" width="4" height="6" />
          <rect x="7.5" y="8" width="4" height="12" />
          <rect x="12" y="4" width="4" height="16" />
          <rect x="16.5" y="11" width="4" height="9" />
        </>
      )}
    </svg>
  );
}

/** Chart query results: the Chart button after Export, pressed, and the chart in the table's place — its kinds (bar
 *  picked), Gemini suggestion and Save, what it counted, the bars. */
function ChartCloseUp() {
  const months = [
    { month: 'Jul', value: 42 },
    { month: 'Aug', value: 58 },
    { month: 'Sep', value: 51 },
    { month: 'Oct', value: 74 },
    { month: 'Nov', value: 66 },
    { month: 'Dec', value: 88 },
  ];
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-11 items-center gap-2.5 border-b px-3', BORDER)}>
          <span className={cn('text-xs', MUTED_TEXT)}>Query results</span>
          <ExportButton />
          <Mark>
            <MaterialIcon name="barChart" className="h-4 w-4" />
          </Mark>
        </div>
        <div className="flex items-center gap-2 px-3 pt-2">
          <span className="inline-flex gap-px rounded-md p-0.5 ring-1 ring-inset ring-black/15">
            {[0, 1, 2, 3, 4, 5, 6].map((kind) => (
              <span
                key={kind}
                className={cn(
                  'grid h-5 w-[22px] place-items-center rounded',
                  kind === 0 ? 'bg-[#0b57d0]/[0.12] text-[#0b57d0]' : MUTED_TEXT,
                )}
              >
                <KindGlyph kind={kind} />
              </span>
            ))}
          </span>
          <span className="ml-auto" />
          <span className={cn('flex items-center gap-1 whitespace-nowrap text-[11px] font-medium', PRIMARY_TEXT)}>
            <GeminiSpark className="h-3.5 w-3.5" />
            Gemini suggestion
          </span>
          <MaterialIcon name="download" className={cn('h-4 w-4 shrink-0', MUTED_TEXT)} />
        </div>
        <div className={cn('flex items-center gap-1.5 whitespace-nowrap px-3 pt-1.5 text-[10px]', MUTED_TEXT)}>
          120 results · ran at 14:03
          <span className="rounded-full bg-black/[0.06] px-1.5 font-medium text-[#1f1f1f]">Sum of total · by month</span>
        </div>
        <svg aria-hidden="true" viewBox="0 0 312 78" className="mx-3 mb-2 mt-1 block w-[312px]">
          {[0, 1, 2].map((line) => (
            <line key={line} x1="24" x2="312" y1={6 + line * 28} y2={6 + line * 28} stroke="rgba(0,0,0,0.12)" />
          ))}
          {['8k', '4k', '0'].map((tick, i) => (
            <text key={tick} x="18" y={9 + i * 28} textAnchor="end" fontSize="9" fill="#5f6368">
              {tick}
            </text>
          ))}
          {months.map(({ month, value }, i) => {
            const x = 34 + i * 47;
            const height = (value / 100) * 56;
            return (
              <g key={month}>
                <rect x={x} y={62 - height} width="28" height={height} rx="2" fill="#257de0" />
                <text x={x + 14} y="76" textAnchor="middle" fontSize="9" fill="#5f6368">
                  {month}
                </text>
              </g>
            );
          })}
        </svg>
      </Card>
    </Stage>
  );
}

// --- Firestore › Script ---------------------------------------------------------------------------------------------

/** Run scripts: the Script segment at the end of the view switch, and its screen — the Gemini box with Scan, Read-only
 *  on, Run, the Admin SDK code. */
function ScriptCloseUp() {
  return (
    <Stage>
      <div className="absolute right-3 top-3">
        <ViewSwitch active="script" />
      </div>
      <div className="absolute inset-x-3 top-[50px] flex items-center gap-2">
        <PlainWordsBox placeholder="What should it do?" large className="min-w-0 flex-1" />
        <ScanButton />
      </div>
      <Card className="absolute inset-x-3 top-[96px]">
        <ScriptBar compact className="h-10 px-3 text-[11px]" />
        <ScriptCode className="px-3 py-1.5 text-[10.5px] leading-[18px]" />
      </Card>
    </Stage>
  );
}

/** Query explain at a glance: the view switch on the Query explain tab, the summary card. */
function ExplainCloseUp() {
  const stats = [
    { value: '4', label: 'Returned' },
    { value: '4', label: 'Billed reads' },
    { value: '12 ms', label: 'Server time' },
  ];
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-11 items-end gap-4 border-b px-4', BORDER)}>
          <span className={cn('pb-2.5 text-xs', MUTED_TEXT)}>Results</span>
          <span className={cn('relative pb-2.5 text-xs font-medium', PRIMARY_TEXT)}>
            Query explain
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#0b57d0]" />
          </span>
          <span className="mb-2 ml-auto">
            <Mark wide>
              <span className={cn('inline-flex overflow-hidden rounded-full border bg-white text-[11px]', BORDER)}>
                <span className={cn('px-2 py-0.5', MUTED_TEXT)}>Raw</span>
                <span className={cn('px-2 py-0.5', MUTED_TEXT)}>Split</span>
                <span className="bg-[#d3e3fd] px-2 py-0.5 font-medium text-[#041e49]">Visual</span>
              </span>
            </Mark>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-lg bg-[#f8fafd] px-2.5 py-2">
              <span className="block text-base font-medium tabular-nums">{value}</span>
              <span className={cn('block text-[11px]', MUTED_TEXT)}>{label}</span>
            </div>
          ))}
        </div>
        <div className={cn('px-3 pb-3 font-mono text-[11px]', MUTED_TEXT)}>orders · status ↑ · createdAt ↓</div>
      </Card>
    </Stage>
  );
}

/**
 * Ask Gemini about a query explain: the ✦ left of the view switch on the Query explain tab, and the box it puts in
 * front of the explain — what the query did and why it read that much, in plain words, then the index Gemini suggests
 * with Create index (Enterprise) and Follow up.
 */
function ExplainGeminiCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-11 items-end gap-4 border-b px-4', BORDER)}>
          <span className={cn('pb-2.5 text-xs', MUTED_TEXT)}>Results</span>
          <span className={cn('relative pb-2.5 text-xs font-medium', PRIMARY_TEXT)}>
            Query explain
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#0b57d0]" />
          </span>
          <span className="mb-1.5 ml-auto flex items-center gap-2">
            <Mark>
              <GeminiSpark className="h-4 w-4" />
            </Mark>
            <span className={cn('inline-flex overflow-hidden rounded-full border bg-white text-[11px]', BORDER)}>
              <span className={cn('px-2 py-0.5', MUTED_TEXT)}>Split</span>
              <span className="bg-[#d3e3fd] px-2 py-0.5 font-medium text-[#041e49]">Visual</span>
            </span>
          </span>
        </div>
        <div className="m-3 flex gap-2.5 rounded-xl bg-[#0b57d0]/[0.06] p-3 shadow-[inset_0_0_0_1px_rgba(11,87,208,0.2)]">
          <GeminiSpark className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <div className="min-w-0 text-[11.5px] leading-[17px]">
            <p>It read all 5,000 orders to return 3: no index starts with status. With this one it reads 3.</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 whitespace-nowrap">
              <span className="rounded-md border border-[#c4c7c5] bg-white px-1.5 py-0.5 font-mono text-[10.5px]">
                orders ↑status ↓total
              </span>
              <BlueButton className="px-3 py-1 text-[11px]">Create index</BlueButton>
              <span className={cn('basis-full text-[11px] font-medium', PRIMARY_TEXT)}>Follow up</span>
            </div>
          </div>
        </div>
      </Card>
    </Stage>
  );
}

/** Query builder for Enterprise: Firexport's builder window — stages on the left, the query it writes on the right. */
function BuilderCloseUp() {
  const stages = [
    { kind: 'Where', detail: 'status == "paid"' },
    { kind: 'Sort', detail: 'total desc' },
    { kind: 'Limit', detail: '20' },
  ];
  return (
    <Stage>
      <Raised className="inset-x-3 top-3 p-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Query builder</span>
          <Mark wide>
            <BlueButton className="px-3 py-1">Insert into editor</BlueButton>
          </Mark>
        </div>
        <div className="mt-3 flex gap-3">
          <ul className="flex w-[140px] shrink-0 flex-col gap-1.5">
            {stages.map(({ kind, detail }) => (
              <li key={kind} className={cn('flex items-center gap-1.5 rounded-md border border-l-4 border-l-[#0b57d0] bg-white px-1.5 py-1 text-[11px]', BORDER)}>
                <GripVertical className="h-3 w-3 shrink-0 text-slate-300" />
                {/* The stage's name stays whole; its condition truncates. */}
                <span className="shrink-0 font-medium">{kind}</span>
                <span className={cn('min-w-0 truncate font-mono', MUTED_TEXT)}>{detail}</span>
              </li>
            ))}
            <li className={cn('flex items-center gap-1 px-1 text-[11px] font-medium', PRIMARY_TEXT)}>
              <Plus className="h-3 w-3" /> Add stage
            </li>
          </ul>
          <pre className="min-w-0 flex-1 overflow-hidden rounded-md bg-slate-900 p-2 font-mono text-[10px] leading-4 text-slate-100">
            {'db.pipeline()\n  .collection("orders")\n  .where(…)\n  .sort(…)\n  .limit(20)'}
          </pre>
        </div>
      </Raised>
    </Stage>
  );
}

// --- Firestore › Rules, Indexes, Query insights, Console usage -------------------------------------------------------

/** Export rules: Export above the rules editor, its menu open. */
function RulesCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-12 items-center gap-3 border-b px-4', BORDER)}>
          <span className={cn('text-xs font-medium', PRIMARY_TEXT)}>Develop &amp; Test</span>
          <span className="ml-auto" />
          <Mark wide>
            <OutlineButton>
              <MaterialIcon name="export" className="h-3.5 w-3.5" />
              Export
            </OutlineButton>
          </Mark>
        </div>
        <pre className="px-4 py-2 font-mono text-[11px] leading-5">
          {"rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {"}
        </pre>
      </Card>
      <Menu className="right-4 top-[58px] w-[200px]">
        <MenuItem>Export to firestore.rules</MenuItem>
      </Menu>
    </Stage>
  );
}

/** Export indexes: Export next to Add index, its menu open. */
function IndexesCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        {/* A tight row: nothing in it may wrap (on CJK pages "Export", then "Composite", broke over two lines). */}
        <div className={cn('flex h-12 items-center gap-1.5 border-b px-3', BORDER)}>
          <span className={cn('shrink-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium', BORDER)}>
            Composite
          </span>
          <span className="ml-auto" />
          <OutlineButton>
            <Plus className="h-3.5 w-3.5" /> Add index
          </OutlineButton>
          <Mark wide>
            <ExportButton outlined />
          </Mark>
        </div>
        <div className="px-4 py-2 font-mono text-[11px]">
          <span className="block py-1">orders · status ↑ · createdAt ↓</span>
          <span className="block py-1">reviews · productId ↑ · rating ↓</span>
        </div>
      </Card>
      <Menu className="right-4 top-[58px] w-[226px]">
        <MenuItem>Export to firestore.indexes.json</MenuItem>
      </Menu>
    </Stage>
  );
}

/** Export query insights: Export right of the date range, its menu open. */
function InsightsCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-12 items-center gap-2 border-b px-4', BORDER)}>
          <span className="font-medium">Top queries</span>
          <span className="ml-auto" />
          <span className={cn('flex items-center gap-1 rounded border px-2 py-1 text-[11px]', BORDER)}>
            Last 7 days <ChevronDown className="h-3 w-3" />
          </span>
          <Mark wide>
            <ExportButton outlined />
          </Mark>
        </div>
        <div className="px-4 py-2 font-mono text-[11px]">
          <span className="block truncate py-1">orders WHERE status == ? ORDER BY createdAt</span>
          <span className="block truncate py-1">users WHERE plan == ?</span>
          <span className="block truncate py-1">carts WHERE uid == ?</span>
        </div>
      </Card>
      <Menu className="right-4 top-[58px] w-[160px]">
        <MenuItem>Export to CSV</MenuItem>
        <MenuItem>Export to JSON</MenuItem>
      </Menu>
    </Stage>
  );
}

/** Console usage: Firexport's tab at the end of the Firestore tabs, and its page: the period, the reads, writes and
 *  deletes, and the reads by source. */
function MeterCloseUp() {
  const periods = ['This tab', 'Today', 'Last 7 days', 'Last 30 days'];
  const kinds = [
    { name: 'Reads', count: '1,050' },
    { name: 'Writes', count: '12' },
    { name: 'Deletes', count: '2' },
  ];
  const sources = [
    { name: 'Query builder runs', count: '1,000', width: 'w-[92%]' },
    { name: 'Documents loaded & updated', count: '42', width: 'w-[10%]' },
    { name: 'Document ID lists', count: '8', width: 'w-[4%]' },
  ];
  return (
    <Stage>
      <div className={cn('absolute inset-x-3 top-2 flex items-end gap-5 border-b pt-1', BORDER)}>
        <span className={cn('pb-2.5', MUTED_TEXT)}>Rules</span>
        <span className={cn('pb-2.5', MUTED_TEXT)}>Indexes</span>
        <MeterTab />
      </div>
      <Raised className="inset-x-6 top-[58px] p-3">
        <div className="flex gap-1 text-[10px] leading-4">
          {periods.map((period, index) => (
            <span
              key={period}
              className={cn('whitespace-nowrap rounded-full border px-2 py-px', BORDER, index === 0 ? cn('font-medium', SELECTED) : MUTED_TEXT)}
            >
              {period}
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {kinds.map(({ name, count }, index) => (
            <span key={name} className={cn('rounded-lg border px-2 py-1', BORDER, index === 0 && SELECTED)}>
              <span className={cn('block text-[10px] leading-4', MUTED_TEXT)}>{name}</span>
              <span className="block text-base font-medium tabular-nums leading-5">{count}</span>
            </span>
          ))}
        </div>
        <ul className="mt-2 flex flex-col gap-1 text-[11px]">
          {sources.map(({ name, count, width }) => (
            <li key={name} className="flex items-center gap-2">
              <span className="w-[150px] shrink-0 truncate">{name}</span>
              <span className="relative h-1.5 flex-1 rounded-full bg-slate-100">
                <span className={cn('absolute inset-y-0 left-0 rounded-full bg-primary-500', width)} />
              </span>
              <span className={cn('w-9 text-right tabular-nums', MUTED_TEXT)}>{count}</span>
            </li>
          ))}
        </ul>
      </Raised>
    </Stage>
  );
}

// --- Authentication › Users ------------------------------------------------------------------------------------------

function AddUserSplit() {
  return (
    <BlueButton className="gap-0 px-0 py-0">
      <span className="py-1.5 pl-3 pr-2.5">Add user</span>
      <span className="border-l border-white/30 py-1.5 pl-1.5 pr-2">
        <More className="h-3.5 w-3.5 text-white" />
      </span>
    </BlueButton>
  );
}

const IDENTIFIERS = ['lucas.garcia@example.com', 'maya.chen@example.com', '+1 555-555-0142'];

/** Export users: Export next to Add user, its menu open. */
function UsersExportCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-12 items-center gap-2 border-b px-4', BORDER)}>
          <span className="ml-auto" />
          <AddUserSplit />
          <Mark wide>
            <ExportButton outlined />
          </Mark>
        </div>
        <ul className="py-1 text-xs">
          {IDENTIFIERS.map((id) => (
            <li key={id} className="truncate px-4 py-1.5">
              {id}
            </li>
          ))}
        </ul>
      </Card>
      <Menu className="right-4 top-[58px] w-[160px]">
        <MenuItem>Export to CSV</MenuItem>
        <MenuItem>Export to JSON</MenuItem>
        <span className={cn('my-1 block border-t', BORDER)} />
        <MenuItem>Settings</MenuItem>
      </Menu>
    </Stage>
  );
}

/** Import users: Several at once in Add user's ⋮ menu, a file coming in. */
function UsersImportCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-12 items-center gap-2 border-b px-4', BORDER)}>
          <span className="ml-auto" />
          <AddUserSplit />
        </div>
        <ul className="py-1 text-xs">
          {IDENTIFIERS.map((id) => (
            <li key={id} className="truncate px-4 py-1.5">
              {id}
            </li>
          ))}
        </ul>
      </Card>
      <Menu className="right-4 top-[58px] w-[176px]">
        <MenuItem>Basic</MenuItem>
        <MenuItem>Advanced</MenuItem>
        <FirexportMenuItem>Several at once</FirexportMenuItem>
      </Menu>
      <FileChip className="left-6 top-[104px]" />
    </Stage>
  );
}

/** Add a user with every field: Firexport's advanced Add user window. */
function AddUserCloseUp() {
  const fields = [
    { label: 'UID', value: 'maya-chen-01', mono: true },
    { label: 'Email', value: 'maya.chen@example.com', mono: false },
  ];
  return (
    <Stage>
      <Raised className="inset-x-3 top-3 p-3">
        <div className="flex items-center justify-between">
          <span className="font-medium">Add user — advanced</span>
          <Mark wide>
            <BlueButton className="px-3 py-1">Add user</BlueButton>
          </Mark>
        </div>
        <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
          {fields.map(({ label, value, mono }) => (
            <div key={label} className="flex items-center gap-2">
              <span className={cn('w-12 shrink-0', MUTED_TEXT)}>{label}</span>
              <span className={cn('flex-1 truncate rounded border px-2 py-1', BORDER, mono && 'font-mono')}>{value}</span>
            </div>
          ))}
          <span className="flex items-center gap-1.5 py-0.5">
            <span className="grid h-3.5 w-3.5 place-items-center rounded-sm bg-[#0b57d0] text-white">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            Email is verified
          </span>
          <div className="flex items-start gap-2">
            <span className={cn('w-12 shrink-0 pt-1', MUTED_TEXT)}>Claims</span>
            <span className={cn('flex-1 rounded border px-2 py-1 font-mono text-[11px]', BORDER)}>{'{ "role": "admin" }'}</span>
          </div>
        </div>
      </Raised>
    </Stage>
  );
}

/** See user details: the info icon on a user's row, the user's card with the custom claims. */
function DetailsCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('border-b px-4 py-2 text-xs', BORDER, MUTED_TEXT)}>Identifier</div>
        {IDENTIFIERS.map((user, i) => (
          <div key={user} className={cn('flex h-9 items-center justify-between px-4 text-xs', i === 1 && 'bg-[#f1f3f4]')}>
            <span className="truncate">{user}</span>
            {i === 1 ? (
              <span className="flex items-center gap-1.5">
                <Mark>
                  <Info className="h-4 w-4" strokeWidth={2.25} />
                </Mark>
                <More />
              </span>
            ) : null}
          </div>
        ))}
      </Card>
      <Raised className="right-3 top-[114px] w-[210px] p-3">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#d3e3fd] text-[11px] font-semibold text-[#041e49]">MC</span>
          <span className="font-medium">Maya Chen</span>
        </div>
        <pre className="mt-2 rounded-lg bg-[#f8fafd] p-2 font-mono text-[11px] leading-4">{'{ "role": "admin" }'}</pre>
      </Raised>
    </Stage>
  );
}

/** Choose user columns: the Columns and Widen table buttons after Export, and the columns they add after the user UID. */
function UserColumnsCloseUp() {
  const rows = [
    { uid: 's33yN83JTysw6PJnvgPbs3ddWInf', name: 'Lucas Garcia', claims: '{"role": "admin"}' },
    { uid: 'YHmY1W8QuU7ighbNv53IcAP0SD3x', name: 'Maya Chen', claims: '{"plan": "pro"}' },
    { uid: 'PTc67YUCetTkKD7Tkesf5armfjH4', name: 'Haruto Sato', claims: '' },
  ];
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('flex h-12 items-center gap-2 border-b px-4', BORDER)}>
          <span className="ml-auto" />
          <ExportButton outlined />
          <Mark>
            <MaterialIcon name="columns" className="h-4 w-4" />
          </Mark>
          <Mark>
            <MaterialIcon name="widen" className="h-4 w-4" />
          </Mark>
        </div>
        <table className="w-full table-fixed text-left text-[11px]">
          <thead className={MUTED_TEXT}>
            <tr className={cn('border-b', BORDER)}>
              <th className="w-[84px] px-3 py-2 font-medium">User UID</th>
              <th className="px-3 py-2 font-medium">Display name</th>
              <th className="px-3 py-2 font-medium">Custom claims</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.uid} className={cn('border-b last:border-b-0', BORDER)}>
                <td className="truncate px-3 py-1.5 font-mono">{row.uid}</td>
                <td className="truncate px-3 py-1.5">{row.name}</td>
                <td className="truncate px-3 py-1.5 font-mono">{row.claims}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Stage>
  );
}

/** Edit a user: Edit user, first in a user row's ⋮ menu. */
function EditUserCloseUp() {
  return (
    <Stage>
      <Card className="absolute inset-x-3 top-3">
        <div className={cn('border-b px-4 py-2 text-xs', BORDER, MUTED_TEXT)}>Identifier</div>
        {IDENTIFIERS.map((user, i) => (
          <div key={user} className={cn('flex h-9 items-center justify-between px-4 text-xs', i === 0 && 'bg-[#f1f3f4]')}>
            <span className="truncate">{user}</span>
            {i === 0 ? <More /> : null}
          </div>
        ))}
      </Card>
      <Menu className="right-4 top-[82px] w-[170px]">
        <FirexportMenuItem>Edit user</FirexportMenuItem>
        <MenuItem>Reset password</MenuItem>
        <MenuItem>Disable account</MenuItem>
      </Menu>
    </Stage>
  );
}

export const CLOSE_UPS: Record<CloseUpKey, () => React.ReactElement> = {
  edit: EditCloseUp,
  history: HistoryCloseUp,
  copy: CopyCloseUp,
  renameDoc: RenameDocCloseUp,
  goTo: GoToCloseUp,
  import: ImportCloseUp,
  renameCollection: RenameCollectionCloseUp,
  quick: QuickCloseUp,
  words: WordsCloseUp,
  listFields: ListFieldsCloseUp,
  export: ExportCloseUp,
  chart: ChartCloseUp,
  script: ScriptCloseUp,
  explain: ExplainCloseUp,
  explainGemini: ExplainGeminiCloseUp,
  builder: BuilderCloseUp,
  rules: RulesCloseUp,
  indexes: IndexesCloseUp,
  insights: InsightsCloseUp,
  meter: MeterCloseUp,
  usersExport: UsersExportCloseUp,
  usersImport: UsersImportCloseUp,
  addUser: AddUserCloseUp,
  details: DetailsCloseUp,
  editUser: EditUserCloseUp,
  userColumns: UserColumnsCloseUp,
};
