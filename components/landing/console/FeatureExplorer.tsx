// The features section. One console screen at a time, one per place Firexport adds to (screens.tsx `SCREENS`), with the
// place tabs above it and that place's features as buttons below. Choosing a feature — its button, or the ringed
// control or callout on the screen — opens its close-up card over the screen (closeUps.tsx): a zoom into that spot,
// with the feature's title and line. Every feature is on at least one screen.
//
// The screens move on by themselves every few seconds while the section is on screen, with a bar filling under the
// current tab: the next screen comes when the bar is full (its animationend), so the two never drift apart. Clicking
// never stops it: a tab jumps there and starts its bar over, a feature's card holds the bar while it is open (the
// screen can't change under it) and lets it go on when it closes. Pointing at the section doesn't pause it; keyboard
// focus does (focus-visible, so a mouse click doesn't), as does the section being off screen. A visitor who prefers
// less motion gets no auto-advance at all. The screens are decorative (aria-hidden); the tabs and the feature buttons
// are the way in for keyboards and screen readers. The pre-rendered HTML shows the first screen, no card open.

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { CLOSE_UPS, type CloseUpKey } from './closeUps';
import { FeatureOpenContext } from './kit';
import { PRODUCTS, SCREENS, type SlideKey } from './screens';

export type ExplorerLabels = {
  items: Record<CloseUpKey, { title: string; text: string }>;
  places: Record<SlideKey, string>;
  /** The groups' names for screen readers: the section's title. */
  groupLabel: string;
  close: string;
};

/** How long each screen stays. */
const INTERVAL_MS = 6000;

export function FeatureExplorer({ labels }: { labels: ExplorerLabels }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<CloseUpKey | null>(null);
  // Off until the browser says motion is fine, so the pre-rendered page and reduced motion never move.
  const [auto, setAuto] = useState(false);
  // Keyboard focus inside the section.
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  // Counts the tab clicks, so clicking even the current tab starts its bar over (the bar's key).
  const [restarts, setRestarts] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  // Where focus was when a card opened, to give it back when it closes.
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAuto(true);
    }
    const element = root.current;
    if (!element) {
      return;
    }
    // Only move on while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const running = !paused && inView && !open;
  const next = () => setIndex((i) => (i + 1) % SCREENS.length);

  useEffect(() => {
    if (!open) {
      return;
    }
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openFeature = (feature: CloseUpKey) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(feature);
  };

  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  const choosePlace = (i: number) => {
    setIndex(i);
    setOpen(null);
    setRestarts((n) => n + 1);
  };

  const titles = Object.fromEntries(Object.entries(labels.items).map(([key, item]) => [key, item.title])) as Record<CloseUpKey, string>;
  const screen = SCREENS[index];

  return (
    <div
      ref={root}
      className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-6"
      // Keyboard focus holds the bar; a mouse click focuses a button too (in Chrome) but isn't focus-visible.
      onFocus={(event) => setPaused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      {/* The places, grouped by product. */}
      <div role="group" aria-label={labels.groupLabel} className="flex flex-col items-center gap-2">
        {PRODUCTS.map((product) => (
          <div key={product.name} className="flex flex-wrap items-center justify-center gap-2">
            {/* The product's name: not translated. */}
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{product.name}</span>
            {product.places.map((place) => {
              const i = SCREENS.findIndex((s) => s.key === place);
              const current = i === index;
              return (
                <button
                  key={place}
                  type="button"
                  aria-pressed={current}
                  onClick={() => choosePlace(i)}
                  className={cn(
                    'relative overflow-hidden rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                    current ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100',
                  )}
                >
                  {labels.places[place]}
                  {/* How long until the next screen, and the timer itself: full, it moves on. Starts over with each
                      screen and each tab click (the key); stands still while held. */}
                  {current && auto ? (
                    <span
                      key={`${index}-${restarts}`}
                      onAnimationEnd={next}
                      style={{
                        animationDuration: `${INTERVAL_MS}ms`,
                        animationPlayState: running ? 'running' : 'paused',
                      }}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-400 motion-safe:animate-[fx-progress_linear_both]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="relative w-full">
        {/* The screens on top of one another (one grid cell), the current one visible. grid-cols-1 is minmax(0, 1fr):
            the cell stays as wide as the section, however wide a screen's content (code lines don't wrap). Their
            Firexport controls open the feature's card (FeatureOpenContext). */}
        <FeatureOpenContext.Provider value={openFeature}>
          <div aria-hidden="true" className="grid grid-cols-1">
            {SCREENS.map(({ key, Screen }, i) => (
              <div
                key={key}
                className={cn(
                  // Visibility fades with the opacity, so a hidden screen's controls can't be clicked.
                  'min-w-0 [grid-area:1/1] transition-[opacity,visibility] duration-500 motion-reduce:transition-none',
                  i === index ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0',
                )}
              >
                <Screen t={titles} />
              </div>
            ))}
          </div>
        </FeatureOpenContext.Provider>

        {open ? <Detail feature={open} item={labels.items[open]} closeLabel={labels.close} closeButton={closeButton} onClose={close} /> : null}
      </div>

      {/* This place's features: each opens its card. */}
      <div role="group" aria-label={labels.places[screen.key]} className="flex flex-wrap justify-center gap-2">
        {screen.features.map((feature) => {
          const current = open === feature;
          return (
            <button
              key={feature}
              type="button"
              aria-pressed={current}
              onClick={() => (current ? close() : openFeature(feature))}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                current ? 'bg-primary-600 text-white' : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:ring-primary-400',
              )}
            >
              <span className={cn('h-2 w-2 rounded-full', current ? 'bg-white' : 'bg-primary-500')} aria-hidden="true" />
              {labels.items[feature].title}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** A feature's card, over the screen: its close-up, its title and line. Clicking outside it or Escape closes it. */
function Detail({
  feature,
  item,
  closeLabel,
  closeButton,
  onClose,
}: {
  feature: CloseUpKey;
  item: { title: string; text: string };
  closeLabel: string;
  closeButton: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}) {
  const CloseUp = CLOSE_UPS[feature];
  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-slate-900/30 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label={item.title}
        className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200"
        onClick={(event) => event.stopPropagation()}
      >
        <div aria-hidden="true" className="h-56">
          <CloseUp />
        </div>
        <div className="flex items-start gap-3 border-t border-slate-100 px-6 py-5">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-slate-600">{item.text}</p>
          </div>
          <button
            ref={closeButton}
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
