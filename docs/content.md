# Content

How each kind of content is written, and what has to change together. "The extension" is [firexport/firexport](https://github.com/firexport/firexport); paths in it are named as such.

## Languages

The site is in English, Spanish, Brazilian Portuguese, Japanese, Korean, French, German, and Simplified and Traditional Chinese. These are the extension's languages, and `lib/i18n/locale.ts` picks one from a language tag the way the extension does.

The words of the interface are in `lib/i18n/messages`, one file per language, all shaped like `en.ts`, so a missing key is a type error. Components read them with `useMessages()`. Names of features and plans are the extension's own (its `utils/i18n/messages`), so that the store listing, the popup and this site say the same things.

How a page gets its language:

- Pages that people find on their own have it in the URL: `/` is English, `/ko/` and `/zh-tw/` are two of the others. `pages/+onBeforeRoute.ts` takes the prefix off before routing, and `pages/+onPrerenderStart.ts` builds every page once per language.
- `/welcome/` and `/uninstalled/` have one URL each. They read the `lang` parameter that the extension adds, and otherwise ask the browser.

The changelog and the privacy policy are in English only. In the other languages those pages have a translated header and footer, a note that says the text is English, and a canonical URL that points to the English page.

To add words, put them in `en.ts` and in the eight other files. To add a language:

1. Add it to `LOCALES`, `LOCALE_TAGS` and `LOCALE_NAMES` in `lib/i18n/locale.ts`.
2. Add its message file and register it in `lib/i18n/messages/index.ts`.
3. Add a `body/<locale>.tsx` and a `texts` entry to each guide and to the letter in `pages/roadmap`.
4. Add it to `LOCALES` in `scripts/new-post.mjs` and to `PREFIXES` in `scripts/sitemap.mjs`.

## The home page and its features

The home page is made to be skimmed. A feature is a picture, a title of two to four words and one short line; anything longer goes into the FAQ. Nothing on it may claim more than the version in the Chrome Web Store does, so check a claim against the changelog.

The console on it is drawn in HTML, not photographed. In `components/landing/console`, `kit.tsx` has the pieces, `screens.tsx` one screen for each place that Firexport adds something to, and `closeUps.tsx` one close-up per feature. Everything inside the console stays in English. The titles and callouts around it follow the page's language.

When the extension gets a new feature, add:

1. its title and line to `home.features.items` in every message file
2. its close-up to `closeUps.tsx`
3. its control to a screen in `screens.tsx`, and its key to that screen's `features`
4. its key to `FEATURE_ORDER` in `screens.tsx`, which lists the most used features first

`/welcome/` uses the same parts and needs nothing more. The store listing has to be [regenerated](../store-listing/README.md#regenerate).

## Prices and plans

The numbers are in `data/config/pricingData.ts`, and the words are in `home.pricing` and `home.compare`. The extension shows the same plans in its pricing window (`upgrade` in its messages, `entrypoints/background/analytics/pricing.ts`), and Lemon Squeezy sells them. Change all three at the same time, so that nobody sees a price that is not on sale.

## Guides

A guide answers one search, with Firexport as one of the ways to do it. It is a folder in `pages/guides`:

- `shared.ts` has what every language shares: the slug, the dates, the install link, the pictures, the scripts and the commands. Code is not translated.
- `guide.ts` lists the title and description (`texts`) and the article (`bodies`) of each language.
- `body/<locale>.tsx` is the article.
- `+Page.tsx`, `+Head.tsx`, `+title.ts` and `+description.ts` are a few lines each. Copy them from another guide.

`data/config/guides.ts` lists all guides in order. The build stops when that list and the folders disagree.

An article loads by itself, so a reader downloads one language only. Where a guide is not translated, the page shows the English article with a note. Translations name the console's controls in their own language with the English name in parentheses, because the console's language follows the account and may be English.

To change a guide, change every `body/*.tsx` and set `updated` in `shared.ts`.

## Blog posts

The blog is about Firebase in general. A post does not have to mention Firexport.

`pnpm new-post <slug> [lang]` makes a folder in `pages/blog/posts` with two files:

- `post.ts` has the language it was written in (`lang`), the dates (`published`, `updated`), the title and description in each language (`texts`), and optionally a `layout` and an `image` for link previews.
- `body/<locale>.tsx` is the article, as a React component. The default layout draws the title and the date and styles plain HTML. With `layout: 'free'` the body draws everything itself.

A post can be written in any of the nine languages and does not need an English version. In a language it is not in, its page shows the original with a note. The build stops and names the post when a language has a title but no article or the reverse, or when a slug or a date is malformed.

To publish a post, build and deploy the site. To change one, set `updated`.

## Changelog entries

`/changelog/` lists the extension's releases from `pages/changelog/entries.tsx`, newest first. The extension's popup links to it, so the address must not change.

- Only versions that the Chrome Web Store carries get an entry. `version` and `date` are the "Version" and "Updated" of the listing.
- Only versions with three numbers get one. `1.4.11.1` does not.
- An entry is short and for users: a sentence or two, then a few bullets about what they notice, not about the code.
- Leave out what users cannot notice, such as tools for developers. A change in what data is collected does belong here.
- `title` says what users get. The version is shown next to it and makes the anchor: `#v2-1-0`.

## The letter

`/roadmap/` is a letter from October 2026 about where Firexport is going, kept as a record. It is not a list of planned features. Older versions of the extension link to it in every language, so its addresses must not change. A change means changing all nine files in `pages/roadmap/body`, and `updated` in `pages/roadmap/letter.ts`.

## Privacy policy

`/privacy/` covers the extension and this site. The Chrome Web Store listing links to it, so the address must not change.

It describes kinds of data: what is collected, why, who receives it, how long it is kept, and what people can do about it. The extension's [docs/analytics.md](https://github.com/firexport/firexport/blob/main/docs/analytics.md) lists the single items.

Change it for a new kind of data, a new recipient, a new purpose, a new page that records something or a new Google permission. An event that carries only what the policy already describes needs no change. Set `updated` in `pages/privacy/updated.ts`, and deploy the text together with the release it describes.

## Feedback

Bugs, ideas and questions are issues in the extension's repository. `/feedback/` and the extension's popup link to the same three issue forms, by the file names in its `.github/ISSUE_TEMPLATE`. Here the names are in `data/config/github.ts`, and in the extension in `utils/github.ts`: change all three together. Issues are public, so both places also show the email address, for purchases and license keys.

## Survey

The survey on `/uninstalled/` writes from the browser straight to Firestore in `firexport---prod`, without an SDK and without signing in (`lib/firestoreRest.ts`). `firestore.rules` makes that safe: a visitor can only create a document with known fields, and can read nothing.

Answers go to `uninstall_feedback`, and to `uninstall_feedback_dev` in `pnpm dev`. The names of the fields, the choices and the length limits are written down in `lib/uninstallSurvey.ts` and in the rules. Change them together and deploy the rules with `firebase deploy --only firestore:rules`. If the rules refuse an answer, the form says that it was not sent and shows the email address.

The rules also accept `feedback`: the popup of the extension up to version 2.1.0 has a feedback form that writes there. Keep that part until those versions are no longer in use.

To collect answers in a fork, change `DATABASE` in `lib/firestoreRest.ts` to your own project, deploy the rules there, and adjust the switch in `lib/officialBuild.ts`.

## Pages the extension opens

`/welcome/` opens after an installation, unless a tab with the Firebase Console is already open. `/uninstalled/` opens when the extension is removed. Search engines are told not to list them, and they do not load Google Analytics.

The extension passes these parameters (its `entrypoints/background/onboarding.ts` and `uninstall.ts`). Change both sides together. The pages remove them from the address bar as soon as they load.

| Parameter | |
|---|---|
| `id` | The installation's ID. Without it the pages send no events |
| `origin`, `installed_at`, `cohort` | How and when Firexport was installed |
| `v`, `browser`, `lang` | The extension's version, the browser and its language |
| `ct`, `arm` | `/welcome/` only: how many console tabs were open, and the kind of introduction the installation got |

The pages send `welcome_view`, `welcome_cta` and `uninstalled` to Mixpanel (`lib/welcome.ts`, `lib/uninstalled.ts`).

A development build of the extension opens these pages on port 3001. Run the site with `pnpm dev --port 3001` to try them together.

## Sitemap

`pnpm build` writes `dist/client/sitemap.xml` from the finished pages (`scripts/sitemap.mjs`). It lists every page that search engines may index under its own address, with its other languages and, if the page has one, the date of its last change. A new page, post or language is in it without any extra step. The build stops when a page has no canonical URL, or when pages disagree about their languages.
