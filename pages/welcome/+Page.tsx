import '../index/index.css';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

import logo from '@/assets/logo.png';
import { Button } from '@/components/shared/ui/button';
import { CLOSE_UPS } from '@/components/landing/console/closeUps';
import { HeroLayers } from '@/components/landing/console/HeroLayers';
import { FEATURE_PLACES, PRODUCTS } from '@/components/landing/console/screens';
import { GITHUB_ISSUES_NAME, NEW_ISSUE_URL } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';
import { LOCALE_TAGS, localizePath, resolveLocale, type Locale } from '@/lib/i18n/locale';
import { messagesFor } from '@/lib/i18n/messages';
import { fill } from '@/lib/i18n/react';
import { sendToMixpanel } from '@/lib/mixpanel';
import {
  buildWelcomeEvent,
  newInsertId,
  OWN_CONSOLE_URL,
  readWelcomeParams,
  type WelcomeEventName,
  type WelcomeEventProps,
  type WelcomeParams,
} from '@/lib/welcome';

// The page the extension opens after a fresh install (docs/content.md "Pages the extension opens"). It has the home
// page's look and every feature: the heading and the button over the same console as the home page's hero
// (HeroLayers.tsx), then a card per feature Firexport adds — the home page's close-up of the console (closeUps.tsx)
// with its title and line (`home.features.items`), under the place it is on (`home.features.places`), grouped by
// product.

/** This tab's copy of the extension's query string. */
const QUERY_STORAGE_KEY = 'firexport:welcome-query';

/**
 * The extension's query string. The page strips it from the address bar, so it is also kept in this
 * tab's sessionStorage: after a reload, the page's events still go under the install's ID. Storage can be
 * missing or throw (a private window, blocked site data); then only the address bar counts.
 */
function takeQuery(): string {
  const search = window.location.search;

  try {
    if (search) {
      window.sessionStorage.setItem(QUERY_STORAGE_KEY, search);
      return search;
    }

    return window.sessionStorage.getItem(QUERY_STORAGE_KEY) ?? '';
  } catch {
    return search;
  }
}

/** Sends one event under the install's ID. No token or no install ID → nothing is sent. Never throws. */
function createTrack(params: WelcomeParams) {
  const token = import.meta.env.PUBLIC_ENV__MIXPANEL_TOKEN;

  return (event: WelcomeEventName, props?: WelcomeEventProps) => {
    if (!token) {
      return;
    }

    try {
      const built = buildWelcomeEvent(token, params, event, props, Date.now(), newInsertId());

      if (built) {
        sendToMixpanel(built).catch((e) => console.log(e));
      }
    } catch (e) {
      console.log(e);
    }
  };
}

type Track = ReturnType<typeof createTrack>;

export default function Page() {
  // Read once. StrictMode runs the effect twice in dev, and the second run would see the stripped URL.
  const trackRef = useRef<Track | null>(null);
  // Pre-rendered HTML has no query string, so the text waits for the browser: the page's language is the
  // extension's `lang`, and nothing is drawn in another language first.
  const [locale, setLocale] = useState<Locale | null>(null);

  useEffect(() => {
    if (trackRef.current) {
      return;
    }

    const params = readWelcomeParams(takeQuery());
    // Drop the parameters from the address bar: the install ID should not stay in the history.
    window.history.replaceState(null, '', window.location.pathname);

    // The browser's UI language, as the extension read it (its `lang`). Extensions from before its language
    // work (2026-09-27) send none; then the browser's own language, which is the same rule.
    const resolved = resolveLocale(params.lang ?? navigator.language);

    document.documentElement.lang = LOCALE_TAGS[resolved];
    document.title = messagesFor(resolved).welcome.title;
    setLocale(resolved);

    trackRef.current = createTrack(params);
    trackRef.current('welcome_view');
  }, []);

  const site = messagesFor(locale ?? undefined).site;

  return (
    // overflow-x-clip: the glow behind the console reaches past a phone's edge.
    <main className="min-h-screen overflow-x-clip">
      <div className="container-wide mx-auto px-6 pt-6 md:pt-8">
        <a href={localizePath('/', locale ?? 'en')} aria-label={siteConfig.title} className="inline-block">
          <img src={logo} alt={site.logoAlt} width={40} height={40} />
        </a>
      </div>

      {locale ? <Welcome locale={locale} track={(event, props) => trackRef.current?.(event, props)} /> : null}
    </main>
  );
}

function Welcome({ locale, track }: { locale: Locale; track: Track }) {
  const messages = messagesFor(locale);
  const m = messages.welcome;
  const { items, places } = messages.home.features;

  const openConsole = (placement: 'top' | 'bottom') => (
    <Button size="xl" asChild>
      <a href={OWN_CONSOLE_URL} target="_blank" rel="noreferrer" onClick={() => track('welcome_cta', { placement })}>
        <span>{m.openConsole}</span>
        <ArrowUpRight className="ml-2 h-5 w-5" aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      <section className="w-full px-6 pb-16 pt-4 lg:pb-20">
        <div className="container-wide mx-auto flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">{m.heading}</h1>
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">{m.lead}</p>
          {openConsole('top')}
          <div className="mt-10 w-full">
            <HeroLayers />
          </div>
        </div>
      </section>

      {/* A card per feature, grouped by product, each under the place it is on. */}
      <section className="w-full border-y border-slate-200/70 bg-slate-50 px-6 py-16 lg:py-24">
        <div className="container-wide mx-auto flex max-w-6xl flex-col gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.name} className="flex flex-col gap-5">
              {/* The product's name: not translated. */}
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{product.name}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURE_PLACES.filter(({ place }) => product.places.includes(place)).map(({ feature, place }) => {
                  const CloseUp = CLOSE_UPS[feature];
                  return (
                    <article key={feature} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
                      <div aria-hidden="true" className="h-56">
                        <CloseUp />
                      </div>
                      <div className="flex flex-col gap-1 border-t border-slate-100 px-6 py-5">
                        <span className="text-xs font-medium text-slate-500">{places[place]}</span>
                        <h3 className="text-lg font-semibold">{items[feature].title}</h3>
                        <p className="text-sm text-slate-600">{items[feature].text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="w-full px-6 py-16 lg:py-20">
        <div className="container-wide mx-auto flex flex-col items-center gap-5 text-center">
          {/* Not "all of this is free": some cards have a Pro part (firestore.indexes.json, every past version). */}
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold leading-tight md:text-5xl">
            {messages.home.pricing.title}
          </h2>
          {openConsole('bottom')}
          <p className="text-sm text-slate-500">
            {fill(m.questions, {
              issues: (
                <a className="underline underline-offset-2" href={NEW_ISSUE_URL} target="_blank" rel="noopener noreferrer">
                  {GITHUB_ISSUES_NAME}
                </a>
              ),
            })}
          </p>
        </div>
      </footer>
    </>
  );
}
