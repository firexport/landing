// The page the browser opens when someone removes the extension (`runtime.setUninstallURL` in
// firexport's `entrypoints/background/uninstall.ts`).
//
// Two jobs. (1) Send one `uninstalled` event to Mixpanel for that install, so "installed and never
// opened the console" can be split into "removed it" and "kept it but never used it". (2) Show the
// survey asking why (lib/uninstallSurvey.ts), which stores the install ID with the answer so it joins
// that event.
//
// The query parameter names are a contract with the extension — change both sides together. The
// extension never puts the Mixpanel token in the URL (it would sit in the address bar, the history and
// the hosting logs); this page reads its own copy from the environment instead. See `.env.example`.

import type { MixpanelEvent } from './mixpanel';

export type UninstallParams = {
  /** The install UUID — the `distinct_id` of every event that install sent. Absent when the user refused
   *  technical data in Firefox; then no event is sent and only the survey shows. */
  id: string | null;
  origin: 'install' | 'legacy' | null;
  /** ISO 8601 UTC. Only installs created by `onInstalled('install')` have it. */
  installedAt: string | null;
  cohort: string | null;
  version: string | null;
  browser: string | null;
  /** The browser's UI language (`browser.i18n.getUILanguage()`), e.g. `pt-BR`. Sent since the extension's
   *  2026-09-27 language work. */
  lang: string | null;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const VERSION = /^\d+(\.\d+){1,3}$/;
const COHORT = /^\d{4}-W\d{2}$/;
const BROWSER = /^[a-z]{2,16}$/;
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{1,8}){0,3}$/;

/** Reads and validates the extension's parameters. Anything malformed is dropped, not guessed. */
export function readUninstallParams(search: string): UninstallParams {
  const params = new URLSearchParams(search);
  const pick = (key: string, pattern: RegExp) => {
    const value = params.get(key);
    return value !== null && pattern.test(value) ? value : null;
  };

  const origin = params.get('origin');
  const installedAt = params.get('installed_at');

  return {
    id: pick('id', UUID),
    origin: origin === 'install' || origin === 'legacy' ? origin : null,
    installedAt: installedAt !== null && !Number.isNaN(Date.parse(installedAt)) ? installedAt : null,
    cohort: pick('cohort', COHORT),
    version: pick('v', VERSION),
    browser: pick('browser', BROWSER),
    lang: pick('lang', LANG),
  };
}

/**
 * The `uninstalled` event, or null when there is no install ID to attach it to. Pure.
 *
 * It carries the same common properties the extension puts on every event (install_id, install_origin,
 * install_cohort_week, installed_at, browser, $lib_version) so filters and breakdowns treat it like the
 * rest. `$insert_id` is fixed per install — Mixpanel keeps one event even if the page is opened twice.
 */
export function buildUninstalledEvent(token: string, params: UninstallParams, now: number): MixpanelEvent | null {
  if (!params.id) {
    return null;
  }

  const properties: Record<string, string | number> = {
    token,
    distinct_id: params.id,
    install_id: params.id,
    time: now,
    $insert_id: `uninstalled-${params.id}`,
  };

  if (params.origin) properties.install_origin = params.origin;
  if (params.cohort) properties.install_cohort_week = params.cohort;
  if (params.version) properties.$lib_version = params.version;
  if (params.browser) properties.browser = params.browser;

  if (params.installedAt) {
    properties.installed_at = params.installedAt;
    // Mixpanel cannot subtract two times in a breakdown, and "removed within minutes" is the question.
    properties.minutes_since_install = Math.max(0, Math.round((now - Date.parse(params.installedAt)) / 60_000));
  }

  return { event: 'uninstalled', properties };
}
