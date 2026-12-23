// The pieces the home page draws the Firebase console with: the screens (screens.tsx — the features explorer's, and the
// hero's layered one) and the features' close-ups (closeUps.tsx) are built from them, so they look the same. HTML, not
// screenshots: sharp at any size, and nothing to re-capture when the console changes a pixel.
//
// Words: everything inside the console reads like a screenshot of the English console with Firexport in it — the
// console's labels, Firexport's own labels (Export, Console usage, Change document ID …) and the sample data. Only what
// we put on top (the callouts, the cards' titles, the explorer's tabs) follows the page's language.
//
// Colours and sizes follow the console as the extension measured it (firexport's entrypoints/popup/style.scss head:
// canvas #fafafa, primary #0b57d0, border rgba(4,30,73,.2)). Firexport's own controls get a ring in the site's primary
// colour (`Mark`): it says "Firexport added this". All of it is decorative: the page hides it from screen readers.

import React from 'react';
import {
  ArrowUp,
  Check,
  ChevronRight,
  Database,
  ExternalLink,
  Flame,
  FolderOpen,
  Home,
  KeyRound,
  Lock,
  MoreVertical,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

import logo from '@/assets/logo.png';
import { cn } from '@/lib/utils';
import type { CloseUpKey } from './closeUps';
import { MaterialIcon } from './materialIcon';

export const BORDER = 'border-[rgba(4,30,73,0.14)]';
export const DIVIDE = 'divide-[rgba(4,30,73,0.1)]';
export const PRIMARY_TEXT = 'text-[#0b57d0]';
export const MUTED_TEXT = 'text-[#444746]';
/** The console's selected row and active nav item. */
export const SELECTED = 'bg-[#e8f0fe] text-[#041e49]';

export const DOCUMENT_IDS = [
  '1OV670Ar2f67KdNnIhuk',
  '1wwnxKj6QlBuvQ9NhiOY',
  '275VSh6CZXa29noe5O79',
  '2cuh843v6eAenUbyOf2K',
  '3NOm7iPu3urKuynSqNYB',
  '3aXVKSbnalMZmgjwUb8J',
  '5bws1JwySLWJJpfO6yZy',
];

/** `DOCUMENT_IDS`' values for two fields picked in Fields in list (customer, total), written as the console writes a
 *  filter's value, joined by ` · `. */
export const LIST_VALUES: string[] = [
  '"Lucas Garcia" · 129.42',
  '"Mateo Rahman" · 86.1',
  '"Olivia Souza" · 240',
  '"Haruto Sato" · 18.75',
  '"Maya Chen" · 54.2',
  '"Noah Kim" · 312.08',
  '"Emma Rossi" · 97.35',
];

export type FieldKind = 'string' | 'number' | 'time';

/** The open document's fields, as the console draws them (strings in quotes, a timestamp as text). */
export const FIELDS: { name: string; value: string; kind: FieldKind }[] = [
  { name: 'createdAt', value: 'September 13, 2026 at 2:30:35 PM UTC+9', kind: 'time' },
  { name: 'currency', value: '"SGD"', kind: 'string' },
  { name: 'customer', value: '"Lucas Garcia"', kind: 'string' },
  { name: 'email', value: '"lucas.garcia@example.com"', kind: 'string' },
  { name: 'items', value: '2', kind: 'number' },
  { name: 'status', value: '"paid"', kind: 'string' },
  { name: 'total', value: '129.42', kind: 'number' },
];

/** A field's value in the console's colours: strings red, numbers blue. */
export function valueClass(kind: FieldKind): string {
  return kind === 'string' ? 'text-[#b3261e]' : kind === 'number' ? 'text-[#0b57d0]' : '';
}

/** The browser window around the console: traffic lights and the address. `bodyClassName` sizes the console. */
export function ConsoleWindow({
  url,
  nav,
  bodyClassName,
  children,
}: {
  url: string;
  nav: NavItem;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white text-left shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/10">
      <div className="flex items-center gap-3 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-black/5 sm:max-w-md">
          <Lock className="h-3 w-3 shrink-0" />
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div className={cn('flex overflow-hidden rounded-b-2xl bg-[#fafafa] text-[13px] leading-5 text-[#1f1f1f]', bodyClassName)}>
        <Nav active={nav} />
        <div className="min-w-0 flex-1 px-4 pt-4 md:px-6">{children}</div>
      </div>
    </div>
  );
}

export type NavItem = 'firestore' | 'authentication';

/** The console's left navigation. Only from lg, where there is room for it. */
function Nav({ active }: { active: NavItem }) {
  const item = (Icon: typeof Home, label: string, on = false) => (
    <span className={cn('flex items-center gap-3 rounded-full px-3 py-1.5', on ? 'bg-[#d3e3fd] font-medium text-[#041e49]' : MUTED_TEXT)}>
      <Icon className="h-4 w-4" />
      {label}
    </span>
  );

  return (
    <div className={cn('hidden w-52 shrink-0 flex-col gap-1 border-r p-3 lg:flex', BORDER)}>
      <span className="mb-2 flex items-center gap-2 px-2 py-1">
        <Flame className="h-5 w-5 fill-[#ffa000] text-[#ff6f00]" />
        <span className="font-medium">demo-shop</span>
      </span>
      {item(Home, 'Project Overview')}
      <span className="mx-3 my-2 h-px bg-[rgba(4,30,73,0.12)]" />
      <span className={cn('px-3 pb-1 text-[11px]', MUTED_TEXT)}>Project shortcuts</span>
      {item(Database, 'Firestore', active === 'firestore')}
      {item(Users, 'Authentication', active === 'authentication')}
      {item(FolderOpen, 'Storage')}
      {item(ShieldCheck, 'App Check')}
      {item(KeyRound, 'Remote Config')}
      {item(Search, 'Search')}
    </div>
  );
}

/** The page's heading: the breadcrumb and the title. */
export function PageHead({ crumb, title }: { crumb?: string; title: string }) {
  return (
    <>
      {crumb ? (
        <p className={cn('flex items-center gap-1 text-xs', MUTED_TEXT)}>
          {crumb} <ChevronRight className="h-3 w-3" />
        </p>
      ) : null}
      <p className="mt-0.5 text-[22px] leading-8">{title}</p>
    </>
  );
}

/** A tab row. `hide` drops a tab below a breakpoint, so a narrow window still fits Firexport's. */
export type ConsoleTab = { label: string; active?: boolean; hide?: string };

/**
 * The console's tab row. With `meter`, Firexport's Console usage tab ends it, ringed. Fewer of the console's tabs on narrow
 * screens (each tab's `hide`), so Firexport's always fits.
 */
export function TabRow({ tabs, meter = false }: { tabs: ConsoleTab[]; meter?: boolean }) {
  return (
    <div className={cn('mt-3 flex items-end gap-5 overflow-hidden border-b pt-1', BORDER)}>
      {tabs.map(({ label, active, hide }) => (
        <span
          key={label}
          className={cn('relative whitespace-nowrap px-1 pb-2.5', active ? cn('font-medium', PRIMARY_TEXT) : MUTED_TEXT, hide)}
        >
          {label}
          {active ? <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#0b57d0]" /> : null}
        </span>
      ))}
      {meter ? <MeterTab /> : null}
    </div>
  );
}

// --- Firexport's controls ---------------------------------------------------------------------------------------------
//
// Every control Firexport adds carries the class `fx-mark`: the hero (HeroLayers.tsx) lifts exactly those onto their own
// layer. Inside the features explorer (FeatureExplorer.tsx) they open their feature's close-up when clicked
// (`FeatureOpenContext`); the screens are decorative there too (aria-hidden), so the explorer's buttons under the screen
// are the way in for keyboards and screen readers.

/** Set by the features explorer: opens a feature's close-up. Absent elsewhere (the hero), where nothing is clickable. */
export const FeatureOpenContext = React.createContext<((feature: CloseUpKey) => void) | null>(null);

/** The props that make a Firexport control open its feature's close-up, where an explorer is around it. */
function useOpens(feature: CloseUpKey | undefined): { onClick?: () => void; clickable: boolean } {
  const open = React.useContext(FeatureOpenContext);
  return open && feature ? { onClick: () => open(feature), clickable: true } : { clickable: false };
}

/** Firexport's tab at the end of the Firestore tabs: its logo, its name, the red ring. */
export function MeterTab() {
  const { onClick, clickable } = useOpens('meter');
  return (
    <span
      onClick={onClick}
      className={cn(
        'fx-mark mb-1.5 mr-0.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary-50 px-2.5 py-1 font-medium text-primary-700 ring-2 ring-primary-500',
        clickable && 'cursor-pointer hover:bg-primary-100',
      )}
    >
      <img src={logo} alt="" width={14} height={14} className="h-3.5 w-3.5" />
      Console usage
      <ExternalLink className="h-3 w-3" />
    </span>
  );
}

/** The console's white card. */
export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('rounded-xl border bg-white', BORDER, className)}>{children}</div>;
}

export function ColumnHeader({
  icon,
  title,
  actions,
  mono = false,
}: {
  icon: React.ReactNode;
  title: string;
  actions?: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className={cn('flex h-11 items-center gap-2 border-b px-4', BORDER)}>
      <span className={cn('shrink-0', MUTED_TEXT)}>{icon}</span>
      <span className={cn('min-w-0 flex-1 truncate', mono ? 'font-mono text-xs' : 'font-medium')}>{title}</span>
      {actions ? <span className="flex shrink-0 items-center gap-1.5">{actions}</span> : null}
    </div>
  );
}

export function AddRow({ label, action }: { label: string; action?: React.ReactNode }) {
  return (
    <div className="flex h-9 items-center justify-between px-4">
      <span className={cn('flex items-center gap-2 text-xs font-medium', PRIMARY_TEXT)}>
        <Plus className="h-3.5 w-3.5" />
        {label}
      </span>
      {action}
    </div>
  );
}

export function More({ className }: { className?: string }) {
  return <MoreVertical className={cn('h-4 w-4', MUTED_TEXT, className)} />;
}

/** The console's filled blue button. */
export function BlueButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full bg-[#0b57d0] px-4 py-1.5 text-xs font-medium text-white', className)}>
      {children}
    </span>
  );
}

/** How far from its control a callout floats: the leader line's length for each of the three heights (or, `side:
 *  'right'`, its distance to the right). */
const LEADER = { 1: 14, 2: 46, 3: 78 } as const;

/**
 * One of Firexport's controls with the red ring. An icon button by default (`children` is its icon); `wide` rings
 * whatever is inside as it is (a split button, a row of chips). With a `label`, a callout in the page's language floats
 * on a leader line: above it (`side: 'top'`, at `level` 1, 2 or 3 — callouts side by side go at different heights, so
 * they never touch) or to its right (`side: 'right'`, for a control under a header, into empty space; from sm, where
 * that space exists). `align: 'end'` lets a top callout near the window's right edge grow to the left. `hideOnPhone`
 * drops a callout below sm where its words would run past the window's edge in some languages (the ring stays). `shape`
 * gives a wide ring other corners than a pill's (the Script segment: square where it meets the console's views). No
 * animation: a
 * callout that waits for one stays invisible wherever animations don't run (a background tab, a link preview's
 * screenshot).
 */
export function Mark({
  feature,
  label,
  level = 1,
  side = 'top',
  align = 'center',
  wide = false,
  shape = 'rounded-full',
  hideOnPhone = false,
  children,
}: {
  /** The feature this control is: in the explorer, clicking the control or its callout opens that feature's close-up. */
  feature?: CloseUpKey;
  label?: string;
  level?: 1 | 2 | 3;
  side?: 'top' | 'right';
  align?: 'center' | 'end';
  wide?: boolean;
  shape?: string;
  hideOnPhone?: boolean;
  children: React.ReactNode;
}) {
  const { onClick, clickable } = useOpens(feature);
  const leader = LEADER[level] + 2 + (wide ? 2 : 0);
  const pill = cn(
    'absolute z-20 whitespace-nowrap rounded-full bg-primary-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg shadow-primary-900/20 sm:px-3 sm:text-xs',
    clickable ? 'hover:bg-primary-700' : 'pointer-events-none',
    hideOnPhone && 'max-sm:hidden',
  );

  return (
    <span onClick={onClick} className={cn('fx-mark relative inline-grid', clickable && 'cursor-pointer')}>
      {wide ? (
        <span className={cn(shape, 'ring-2 ring-primary-500 ring-offset-2')}>{children}</span>
      ) : (
        <span className="grid h-7 w-7 place-items-center rounded-md bg-primary-50 text-primary-600 ring-2 ring-primary-500">
          {children}
        </span>
      )}
      {label && side === 'top' ? (
        <span
          style={{ marginBottom: leader }}
          className={cn(pill, 'bottom-full', align === 'center' ? 'left-1/2 -translate-x-1/2' : '-right-1')}
        >
          {label}
          {/* The leader line, from the callout down to the control's top edge. */}
          <span
            style={{ height: leader }}
            className={cn('absolute top-full w-0.5 bg-primary-500', align === 'center' ? 'left-1/2 -ml-px' : 'right-[17px]')}
          />
        </span>
      ) : null}
      {label && side === 'right' ? (
        <span style={{ marginLeft: 26 + (wide ? 2 : 0) }} className={cn(pill, 'left-full top-1/2 hidden -translate-y-1/2 sm:block')}>
          {label}
          {/* The leader line, from the control's right edge to the callout. */}
          <span style={{ width: 26 + (wide ? 2 : 0) }} className="absolute right-full top-1/2 h-0.5 -mt-px bg-primary-500" />
        </span>
      ) : null}
    </span>
  );
}

/** The empty band above a card that the callouts float in: as tall as its highest callout (level 1, 2 or 3). */
export function CalloutBand({ levels = 2, children }: { levels?: 1 | 2 | 3; children?: React.ReactNode }) {
  return (
    <div className={cn('flex items-start pt-3', levels === 1 ? 'h-[54px]' : levels === 2 ? 'h-[76px]' : 'h-[108px]')}>{children}</div>
  );
}

/** A menu open over the console (the console's ⋮ menus, Firexport's Export menu): white, raised. */
export function Menu({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('absolute z-10 rounded-lg border bg-white py-1.5 text-xs shadow-xl shadow-slate-900/10', BORDER, className)}>
      {children}
    </div>
  );
}

/** One of the console's own menu items. */
export function MenuItem({ children }: { children: React.ReactNode }) {
  return <span className="block whitespace-nowrap px-4 py-1.5">{children}</span>;
}

/** An item Firexport adds to a menu: its logo, its name, the red ring. */
export function FirexportMenuItem({ feature, children }: { feature?: CloseUpKey; children: React.ReactNode }) {
  const { onClick, clickable } = useOpens(feature);
  return (
    <span
      onClick={onClick}
      className={cn(
        'fx-mark mx-1.5 my-0.5 flex items-center gap-2 whitespace-nowrap rounded-md bg-primary-50 px-2.5 py-1.5 font-medium text-primary-700 ring-2 ring-primary-500',
        clickable && 'cursor-pointer hover:bg-primary-100',
      )}
    >
      <img src={logo} alt="" width={12} height={12} className="h-3 w-3" />
      {children}
    </span>
  );
}

/** Firexport's Export, as it sits in the console: a split button with ⋮. `outlined` where the console's own buttons
 *  around it are outlined (Authentication, Rules, Indexes, Query insights), filled blue on query results. It never
 *  shrinks or wraps: in a tight row "Export" broke over two lines. */
export function ExportButton({ outlined = false }: { outlined?: boolean }) {
  return outlined ? (
    <span
      className={cn('inline-flex shrink-0 items-center whitespace-nowrap rounded-full border bg-white text-xs font-medium', BORDER, PRIMARY_TEXT)}
    >
      <span className="flex items-center gap-1.5 py-1.5 pl-3 pr-2.5">
        <ExportGlyph />
        Export
      </span>
      <span className={cn('border-l py-1.5 pl-1.5 pr-2', BORDER)}>
        <MoreVertical className="h-3.5 w-3.5" />
      </span>
    </span>
  ) : (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#0b57d0] text-xs font-medium text-white">
      <span className="flex items-center gap-1.5 py-1.5 pl-3 pr-2.5">
        <ExportGlyph />
        Export
      </span>
      <span className="border-l border-white/30 py-1.5 pl-1.5 pr-2">
        <MoreVertical className="h-3.5 w-3.5" />
      </span>
    </span>
  );
}

/** The extension's export icon (Material Symbols "upload"). */
function ExportGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 -960 960 960" fill="currentColor" className="h-3.5 w-3.5">
      <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
    </svg>
  );
}

/** The console's outlined pill button. */
export function OutlineButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-white px-3 py-1.5 text-xs font-medium', BORDER, PRIMARY_TEXT, className)}>
      {children}
    </span>
  );
}

/** The Gemini spark, in its colours (the extension's `GeminiSparkIcon`). */
export function GeminiSpark({ className }: { className?: string }) {
  const id = `fx-spark-${React.useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4285f4" />
          <stop offset="0.5" stopColor="#9b72cb" />
          <stop offset="1" stopColor="#d96570" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z" />
    </svg>
  );
}

/**
 * Firexport's plain-words box, at the top of the quick queries (the extension's QuickQuestion.tsx): the spark, the words
 * or the box's placeholder, the round send button, blue once something is typed. `large` is the close-up's size. Script's
 * Gemini box is the same box with its own placeholder (`placeholder`).
 */
export function PlainWordsBox({
  text,
  placeholder = 'What are you looking for?',
  large = false,
  className,
}: {
  text?: string;
  placeholder?: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'flex items-center rounded-full bg-black/[0.08]',
        large ? 'h-9 gap-2 pl-3 pr-1.5 text-xs' : 'h-7 gap-1.5 pl-2.5 pr-1 text-[11px]',
        className,
      )}
    >
      <GeminiSpark className={cn('shrink-0', large ? 'h-4 w-4' : 'h-3.5 w-3.5')} />
      <span className={cn('min-w-0 flex-1 truncate', text ? 'text-[#1f1f1f]' : MUTED_TEXT)}>{text ?? placeholder}</span>
      <span
        className={cn(
          'grid shrink-0 place-items-center rounded-full',
          large ? 'h-7 w-7' : 'h-5 w-5',
          text ? 'bg-[#0b57d0] text-white' : 'text-slate-400',
        )}
      >
        <ArrowUp className={large ? 'h-3.5 w-3.5' : 'h-3 w-3'} strokeWidth={2.5} />
      </span>
    </span>
  );
}

// --- Script (2.0.5) ---------------------------------------------------------------------------------------------------

type MarkProps = React.ComponentProps<typeof Mark>;

/**
 * The data page's view switch, `Panel view | Query builder`, with Firexport's Script at its end (2.0.5, the extension's
 * jsQuery/gate.tsx): a segment of the console's own group, its small logo before the word, selected like the console's
 * own when Script is open (`active`). `script` is the segment's ring and callout (`Mark`'s): square where it meets the
 * console's views. The group doesn't clip, so the ring shows whole.
 */
export function ViewSwitch({
  active,
  script,
  className,
}: {
  active: 'query' | 'script';
  script?: Pick<MarkProps, 'feature' | 'label' | 'level' | 'align' | 'hideOnPhone'>;
  className?: string;
}) {
  const look = (on: boolean) => (on ? 'bg-[#d3e3fd] font-medium text-[#041e49]' : MUTED_TEXT);
  return (
    <span className={cn('inline-flex shrink-0 items-center whitespace-nowrap rounded-full border text-xs', BORDER, className)}>
      <span className={cn('rounded-l-full px-3 py-1.5', look(false))}>Panel view</span>
      <span className={cn('px-3 py-1.5', look(active === 'query'))}>Query builder</span>
      <Mark {...script} wide shape="rounded-r-full">
        <span className={cn('flex items-center gap-1.5 rounded-r-full py-1.5 pl-2.5 pr-3', look(active === 'script'))}>
          <img src={logo} alt="" width={12} height={12} className="h-3 w-3" />
          Script
        </span>
      </Mark>
    </span>
  );
}

/** Script's Scan button, right of its Gemini box (the extension's JsQueryScan.tsx, `SchemaTreeIcon`): round, the box's
 *  fill, an icon only. */
export function ScanButton({ className }: { className?: string }) {
  return (
    <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/[0.08]', MUTED_TEXT, className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
      >
        <rect x="3" y="4" width="6.5" height="5" rx="1.2" />
        <rect x="14.5" y="4" width="6.5" height="5" rx="1.2" />
        <rect x="14.5" y="15" width="6.5" height="5" rx="1.2" />
        <path d="M9.5 6.5h5M12 6.5v11h2.5" />
      </svg>
    </span>
  );
}

/**
 * Script's editor bar (the extension's JsQueryScreen.tsx): the last run's status on the left (Done, how long, the reads
 * and writes; the numbers from sm, the writes from md), Read-only on (its default) and Run on the right. `compact` is
 * the close-up's: no writes.
 */
export function ScriptBar({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 whitespace-nowrap border-b', BORDER, className)}>
      <span className={cn('flex min-w-0 items-center gap-1.5', MUTED_TEXT)}>
        <MaterialIcon name="done" className="h-4 w-4 shrink-0 text-[#188038]" />
        <span className="font-medium text-[#1f1f1f]">Done</span>
        <span className={compact ? undefined : 'hidden sm:inline'}>· 0.61s · 3 reads</span>
        {compact ? null : <span className="hidden md:inline">· 0 writes</span>}
      </span>
      <span className="ml-auto flex shrink-0 items-center gap-3">
        <span className="flex items-center gap-2">
          <span className="relative h-3.5 w-[30px] rounded-full bg-[#a8c7fa]">
            <span className="absolute -right-[3px] -top-[3px] grid h-5 w-5 place-items-center rounded-full bg-[#0b57d0] text-white shadow">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
          </span>
          Read-only
        </span>
        <BlueButton className="pl-3">
          <MaterialIcon name="play" className="h-4 w-4" />
          Run
        </BlueButton>
      </span>
    </div>
  );
}

/** Script's code on the screen and its close-up: the Admin SDK, the paid orders, the snapshot returned (a table). */
const SCRIPT_CODE: { t: string; c?: string }[][] = [
  [{ t: 'const', c: 'text-[#7c3aed]' }, { t: ' snap = ' }, { t: 'await', c: 'text-[#7c3aed]' }, { t: ' db.collection(' }, { t: "'orders'", c: 'text-[#b3261e]' }, { t: ')' }],
  [{ t: '  .where(' }, { t: "'status'", c: 'text-[#b3261e]' }, { t: ', ' }, { t: "'=='", c: 'text-[#b3261e]' }, { t: ', ' }, { t: "'paid'", c: 'text-[#b3261e]' }, { t: ').get()' }],
  [{ t: 'return', c: 'text-[#7c3aed]' }, { t: ' snap' }],
];

/** Script's editor: numbered lines that don't wrap (cut at the card's edge, like a screenshot). */
export function ScriptCode({ className }: { className?: string }) {
  return (
    <pre className={cn('overflow-hidden font-mono', className)}>
      {SCRIPT_CODE.map((line, i) => (
        <div key={i} className="flex gap-4 whitespace-pre">
          <span className="w-3 shrink-0 select-none text-right text-slate-400">{i + 1}</span>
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
  );
}
