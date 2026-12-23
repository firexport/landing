// The page the extension opens right after a fresh install (firexport's `entrypoints/background/onboarding.ts`), when
// no Firebase Console tab is open. Firexport only shows inside the console, so without this page an install would look
// like nothing happened. It shows what Firexport adds to the console, in pictures, and links to the user's own console.
//
// The query parameters are the uninstall page's (lib/uninstalled.ts) plus `ct` and `arm` — a contract
// with the extension, change both sides together. The Mixpanel token is never in the URL.

import type { MixpanelEvent } from './mixpanel';
import { readUninstallParams, type UninstallParams } from './uninstalled';

/** Where the page sends the user: the console's own project picker, which lands in the query builder
 *  with Firexport's Export button (checked 2026-09-22). */
export const OWN_CONSOLE_URL =
  'https://console.firebase.google.com/project/_/firestore/databases/-default-/data?view=query-view';

// The page's events. Analytics names are a contract once they ship.
//
// `welcome_view`: the page drew its text, once per load. `welcome_cta`: a click on "Open the Firebase console",
// with `placement` (`top` under the heading, `bottom` after the pictures).
export type WelcomeEventName = 'welcome_view' | 'welcome_cta';
export type WelcomeEventProps = { placement?: 'top' | 'bottom' };

export type WelcomeParams = UninstallParams & {
  /** Firebase Console tabs open at install (`installed.console_tabs`). Absent when it was not counted. */
  consoleTabs: number | null;
  /** The install's onboarding arm. The extension opens this page only for `tour`, a name from when the page was a
   *  tour of the console, kept as the extension sends it. */
  arm: 'tour' | null;
};

/** Reads and validates the extension's parameters. Anything malformed is dropped, not guessed. */
export function readWelcomeParams(search: string): WelcomeParams {
  const params = new URLSearchParams(search);
  const ct = params.get('ct');
  const consoleTabs = ct !== null && /^\d+$/.test(ct) ? Number(ct) : null;

  return {
    ...readUninstallParams(search),
    consoleTabs: consoleTabs !== null && Number.isSafeInteger(consoleTabs) ? consoleTabs : null,
    arm: params.get('arm') === 'tour' ? 'tour' : null,
  };
}

/**
 * One welcome event, or null when there is no install ID to attach it to. Pure.
 *
 * It carries the common properties the extension puts on every event, so filters and breakdowns treat
 * it like the rest, plus `console_tabs` and `onboarding` from the URL.
 */
export function buildWelcomeEvent(
  token: string,
  params: WelcomeParams,
  event: WelcomeEventName,
  props: WelcomeEventProps | undefined,
  now: number,
  insertId: string,
): MixpanelEvent | null {
  if (!params.id) {
    return null;
  }

  const properties: MixpanelEvent['properties'] = {
    token,
    distinct_id: params.id,
    install_id: params.id,
    time: now,
    $insert_id: insertId,
  };

  if (props?.placement) properties.placement = props.placement;
  if (params.origin) properties.install_origin = params.origin;
  if (params.cohort) properties.install_cohort_week = params.cohort;
  if (params.version) properties.$lib_version = params.version;
  if (params.browser) properties.browser = params.browser;
  if (params.consoleTabs !== null) properties.console_tabs = params.consoleTabs;
  if (params.arm) properties.onboarding = params.arm;

  if (params.installedAt) {
    properties.installed_at = params.installedAt;
    properties.minutes_since_install = Math.max(0, Math.round((now - Date.parse(params.installedAt)) / 60_000));
  }

  return { event, properties };
}

let insertIdCounter = 0;

/** A fresh `$insert_id` per event. `crypto.randomUUID` needs a secure context and a 2021+ browser. */
export function newInsertId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
  } catch {
    // Fall through to the counter.
  }

  insertIdCounter += 1;
  return `${Date.now()}-${insertIdCounter}`;
}
