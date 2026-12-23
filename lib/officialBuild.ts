/**
 * Whether this is the maintainer's build. Only their environment has the Mixpanel token (`.env.example`).
 *
 * Every other build (a clone, a fork, CI) is false and sends nothing: no Google Analytics, no Mixpanel events, and
 * neither form writes to Firexport's Firestore. So a copy of the site never puts visits or messages into the real
 * site's data. The extension has the same switch (its utils/officialBuild.ts).
 */
export const IS_OFFICIAL_BUILD = Boolean(import.meta.env.PUBLIC_ENV__MIXPANEL_TOKEN);
