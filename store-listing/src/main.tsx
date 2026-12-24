// One store picture per page load: `?frame=<name>&lang=<site locale>`. render.mjs opens each at its exact size and saves
// it. The words are the home page's (lib/i18n/messages `home.*`), the console is the home page's kit, so the listing
// and the site say and show the same things.

import React, { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  Blocks,
  ChartColumn,
  Columns3,
  Copy,
  CornerDownRight,
  Download,
  Eye,
  FilePen,
  FolderPen,
  Gauge,
  History,
  IdCard,
  ListOrdered,
  ChartBar,
  MessageCircleQuestion,
  Pencil,
  ShieldCheck,
  SquareTerminal,
  Sparkles,
  Upload,
  UserPen,
  UserPlus,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';

import '@/pages/index/index.css';
import logo from '@/assets/logo.png';
import { HeroLayers } from '@/components/landing/console/HeroLayers';
import type { CloseUpKey } from '@/components/landing/console/closeUps';
import { FEATURE_ORDER, SCREENS, type ScreenLabels, type SlideKey } from '@/components/landing/console/screens';
import GithubIcon from '@/components/shared/GithubIcon';
import { LOCALE_TAGS, LOCALES, type Locale } from '@/lib/i18n/locale';
import { messagesFor, type Messages } from '@/lib/i18n/messages';
import { cn } from '@/lib/utils';

/** The frames and their sizes: the store's five screenshots (1280×800), small promo tile (440×280), marquee (1400×560), and GitHub's social preview (1280×640). */
export const FRAMES = {
  'screenshot-1': [1280, 800],
  'screenshot-2': [1280, 800],
  'screenshot-3': [1280, 800],
  'screenshot-4': [1280, 800],
  'screenshot-5': [1280, 800],
  'small-promo-tile': [440, 280],
  marquee: [1400, 560],
  'social-preview': [1280, 640],
} as const;

type FrameName = keyof typeof FRAMES;
type Home = Messages['home'];

/** Each screenshot: a console screen with its callouts, under the headline and line of one of its features. */
const SHOTS: Record<'screenshot-1' | 'screenshot-2' | 'screenshot-3' | 'screenshot-4', { place: SlideKey; words: (home: Home) => [string, string] }> = {
  // The hero's words over the document screen: Fields in list, copy, change ID, edit, history, Console usage.
  'screenshot-1': { place: 'document', words: (home) => [home.hero.title, home.hero.description] },
  // Then the features in screens.tsx `FEATURE_ORDER` (2026-12-13): Export, the most used; the plain-words box, new, the
  // first on its screen; Columns, new, the first on the user list.
  'screenshot-2': { place: 'query', words: (home) => [home.features.items.export.title, home.features.items.export.text] },
  'screenshot-3': { place: 'collection', words: (home) => [home.features.items.words.title, home.features.items.words.text] },
  'screenshot-4': { place: 'users', words: (home) => [home.features.items.userColumns.title, home.features.items.userColumns.text] },
};

/** Each feature's icon on screenshot 5. */
const ICONS: Record<CloseUpKey, LucideIcon> = {
  export: Download,
  chart: ChartColumn,
  script: SquareTerminal,
  words: Sparkles,
  listFields: Eye,
  meter: Activity,
  explain: Gauge,
  explainGemini: MessageCircleQuestion,
  copy: Copy,
  import: Upload,
  edit: Pencil,
  renameDoc: FilePen,
  history: History,
  rules: ShieldCheck,
  goTo: CornerDownRight,
  quick: Zap,
  renameCollection: FolderPen,
  indexes: ListOrdered,
  insights: ChartBar,
  builder: Blocks,
  editUser: UserPen,
  userColumns: Columns3,
  details: IdCard,
  usersExport: Download,
  addUser: UserPlus,
  usersImport: Users,
};

/** Screenshot 5, every feature, the most used first (screens.tsx `FEATURE_ORDER`, row by row): Firestore's in three
 *  columns, Authentication's in one, six rows since 2026-12-13 (the cards shorter to fit), seven since 2026-12-16 (Chart
 *  and Script: the grid wider, the cards shorter again). */
const GRID = (['Firestore', 'Authentication'] as const).map((product) => ({
  product,
  features: FEATURE_ORDER[product].map((key): [CloseUpKey, LucideIcon] => [key, ICONS[key]]),
}));

function labelsOf(home: Home): ScreenLabels {
  return Object.fromEntries(Object.entries(home.features.items).map(([key, item]) => [key, item.title])) as ScreenLabels;
}

/** The site's soft glow in its two colours. */
function Glow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute rounded-[4rem] bg-gradient-to-tr from-primary-300/30 via-secondary-300/25 to-primary-100/10 blur-3xl',
        className,
      )}
    />
  );
}

function Screenshot({ name, home }: { name: keyof typeof SHOTS; home: Home }) {
  const { place, words } = SHOTS[name];
  const [title, line] = words(home);
  const Screen = SCREENS.find((screen) => screen.key === place)!.Screen;
  return (
    <ShotFrame title={title} line={line}>
      <Screen t={labelsOf(home)} />
    </ShotFrame>
  );
}

/**
 * Text on one line where it can be: starts at `max` px and steps down to `min` until it fits. A text that still wraps
 * at `min` marks the page (`data-wrapped`), and render.mjs names it.
 */
function FitLine({ as: Tag, max, min, className, children }: { as: 'h1' | 'p'; max: number; min: number; className: string; children: string }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const element = ref.current!;
    const fit = () => {
      let size = max;
      element.style.fontSize = `${size}px`;
      const oneLine = () => element.getBoundingClientRect().height <= parseFloat(getComputedStyle(element).lineHeight) * 1.3;
      while (!oneLine() && size > min) {
        size -= 1;
        element.style.fontSize = `${size}px`;
      }
      if (!oneLine()) {
        document.body.dataset.wrapped = children;
      }
    };
    fit();
    // Again once the web fonts are in: they are wider than the fallback.
    void document.fonts.ready.then(fit);
  }, [max, min, children]);
  return React.createElement(Tag, { ref, className }, children);
}

/** The headline and line, and under them the console, larger than on the site (`zoom`) and without its left nav
 *  (`.store-console` in index.html), so Firexport's controls and callouts read at the store's carousel size. */
function ShotFrame({
  title,
  line,
  console = true,
  children,
}: {
  title: string;
  line: string;
  console?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-[800px] w-[1280px] flex-col items-center overflow-hidden bg-background">
      <Glow className="inset-x-24 bottom-0 top-56" />
      {/* The feature grid's frame starts higher: its seven rows need the room. */}
      <div className={cn('relative flex w-full max-w-[1160px] flex-col items-center gap-3 text-center', console ? 'pt-11' : 'pt-6')}>
        <FitLine as="h1" max={54} min={40} className="whitespace-normal font-bold leading-[1.08] text-slate-900">
          {title}
        </FitLine>
        <FitLine as="p" max={23} min={18} className="max-w-[1160px] leading-snug text-muted-foreground">
          {line}
        </FitLine>
      </div>
      {console ? (
        <div className="store-console relative mt-8 w-[930px] shrink-0" style={{ zoom: 1.24 }}>
          {children}
        </div>
      ) : (
        <div className="relative mt-4 w-[1200px] shrink-0">{children}</div>
      )}
    </div>
  );
}

function FeatureGrid({ home }: { home: Home }) {
  const items = home.features.items;
  return (
    <ShotFrame title={home.features.title} line={home.pricing.title} console={false}>
      {/* Must end inside the picture: render.mjs names the frame if it doesn't (`data-must-fit`). */}
      <div data-must-fit className="grid grid-cols-4 gap-x-4">
        {GRID.map(({ product, features }) => (
          <section key={product} className={cn('flex flex-col gap-2', product === 'Firestore' ? 'col-span-3' : 'col-span-1')}>
            <h2 className="px-1 text-[15px] font-semibold uppercase tracking-[0.08em] text-slate-500">{product}</h2>
            <ul className={cn('grid gap-1', product === 'Firestore' ? 'grid-cols-3' : 'grid-cols-1')}>
              {features.map(([key, Icon]) => (
                <li key={key} className="flex min-h-[74px] items-start gap-2.5 rounded-2xl bg-white px-3.5 py-1.5 ring-1 ring-slate-200">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-100/70 text-primary-700">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[15px] font-semibold leading-tight text-slate-900">{items[key].title}</span>
                    <span className="text-[12.5px] leading-snug text-slate-500">{items[key].text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ShotFrame>
  );
}

/** The logo and the name, as in the site's header. */
function Brand({ size, onDark = false }: { size: number; onDark?: boolean }) {
  return (
    <span className="flex items-center" style={{ gap: size * 0.28 }}>
      <span
        className={cn('flex shrink-0 items-center justify-center', onDark && 'rounded-[22%] bg-white shadow-lg shadow-black/20')}
        style={{ width: size, height: size }}
      >
        <img src={logo} alt="" style={{ width: size * (onDark ? 0.68 : 1), height: size * (onDark ? 0.68 : 1) }} />
      </span>
      <span
        className={cn('font-display font-bold tracking-tight', onDark ? 'text-white' : 'text-slate-900')}
        style={{ fontSize: size * 0.78, lineHeight: 1 }}
      >
        Firexport
      </span>
    </span>
  );
}

/** 440×280, one for every language (the store doesn't localize tiles): the name and the site's tagline in English on
 *  the primary colour, over a row of the tools Firexport adds, ringed as on the site's console. */
const TILE_TOOLS: LucideIcon[] = [Download, Upload, Pencil, History, Zap, Users];

function SmallPromoTile({ home }: { home: Home }) {
  return (
    <div className="relative flex h-[280px] w-[440px] flex-col justify-between overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 px-7 pb-7 pt-7">
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-secondary-300/25 blur-3xl" />
      <div className="relative flex flex-col gap-3">
        <Brand size={42} onDark />
        <p className="max-w-[340px] font-display text-[23px] font-semibold leading-[1.15] text-white">{home.hero.title}</p>
      </div>
      <div className="relative flex gap-2.5">
        {TILE_TOOLS.map((Icon, index) => (
          <span key={index} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-primary-700 ring-2 ring-white/40 ring-offset-2 ring-offset-primary-700">
            <Icon className="h-5 w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** 1400×560, one for every language: the hero, as on the home page. */
function Marquee({ home }: { home: Home }) {
  return (
    <div className="relative flex h-[560px] w-[1400px] items-center overflow-hidden bg-background">
      <Glow className="-right-20 bottom-0 left-[560px] top-20" />
      <div className="relative flex w-[560px] shrink-0 flex-col gap-6 pl-20">
        <Brand size={52} />
        <h1 className="text-[50px] font-bold leading-[1.06] text-slate-900">{home.hero.title}</h1>
        <p className="text-[20px] leading-snug text-muted-foreground">{home.hero.description}</p>
      </div>
      <div className="relative -mr-24 ml-6 w-[900px] shrink-0 pt-24">
        <HeroLayers />
      </div>
    </div>
  );
}

/** What a link to the repository shows on other sites. They cut the edges differently, so the words stay well inside. */
function SocialPreview({ home }: { home: Home }) {
  return (
    <div className="relative flex h-[640px] w-[1280px] items-center overflow-hidden bg-background">
      <Glow className="-right-20 bottom-0 left-[520px] top-24" />
      <div className="relative flex w-[540px] shrink-0 flex-col gap-6 pl-20">
        <Brand size={52} />
        <h1 className="text-[50px] font-bold leading-[1.06] text-slate-900">{home.hero.title}</h1>
        <p className="flex items-center gap-3 text-[22px] font-medium text-slate-900">
          <GithubIcon className="size-7" />
          Open source
        </p>
      </div>
      <div className="relative -mr-24 ml-6 w-[900px] shrink-0 pt-24">
        <HeroLayers />
      </div>
    </div>
  );
}

function Frame({ name, locale }: { name: FrameName; locale: Locale }) {
  const home = messagesFor(locale).home;
  switch (name) {
    case 'screenshot-5':
      return <FeatureGrid home={home} />;
    case 'small-promo-tile':
      return <SmallPromoTile home={messagesFor('en').home} />;
    case 'marquee':
      return <Marquee home={messagesFor('en').home} />;
    case 'social-preview':
      return <SocialPreview home={messagesFor('en').home} />;
    default:
      return <Screenshot name={name} home={home} />;
  }
}

const params = new URLSearchParams(location.search);
const name = (params.get('frame') ?? 'screenshot-1') as FrameName;
const locale = (LOCALES as readonly string[]).includes(params.get('lang') ?? '') ? (params.get('lang') as Locale) : 'en';
const tiles = name === 'small-promo-tile' || name === 'marquee' || name === 'social-preview';
document.documentElement.lang = LOCALE_TAGS[tiles ? 'en' : locale];
document.body.style.width = `${FRAMES[name][0]}px`;
document.body.style.height = `${FRAMES[name][1]}px`;
document.body.style.overflow = 'hidden';
// render.mjs's screenshot: the frame `pad` px below the window's top, with as much under it (render.mjs `PAD`).
document.body.style.marginTop = `${Number(params.get('pad') ?? 0)}px`;

createRoot(document.getElementById('root')!).render(<Frame name={name} locale={locale} />);

// render.mjs reads these once the fonts are in: `data-overflow` when a block that must fit runs past the picture.
void Promise.all([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 300))]).then(() => {
  const height = FRAMES[name][1];
  for (const element of document.querySelectorAll('[data-must-fit]')) {
    if (element.getBoundingClientRect().bottom > height - 8) {
      document.body.dataset.overflow = 'true';
    }
  }
  document.body.dataset.ready = 'true';
});
