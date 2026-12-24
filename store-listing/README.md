# Chrome Web Store listing

The name, summary, description and pictures of [Firexport in the Chrome Web Store](https://chromewebstore.google.com/detail/jffbbophhgjoholadeeehbkecddgajhc), in nine languages. The words come from the site's messages and the pictures from the console that the home page draws, so the listing and the site say the same things.

| Path | |
|---|---|
| `src/names.mjs` | Name, short name and summary of each language, written by hand |
| `src/docs.mjs` | Writes `listing/<locale>.md`: the texts to paste into the dashboard |
| `src/main.tsx`, `index.html`, `vite.config.ts` | The pictures, drawn at the store's sizes |
| `src/render.mjs` | Saves them to `images` with headless Chrome |

The locales are named like the store's: `en es pt_BR ja ko fr de zh_CN zh_TW`.

## Where each field goes

| Field | Where | Limit |
|---|---|---|
| Name, summary | The extension's `public/_locales/<locale>/messages.json` (`extName`, `extDescription`), so they change only with a release | 75, 132 characters |
| Short name | The same file, `extNameShort`, for Firefox | 45 characters |
| Description | The store's dashboard, per language | 16,000 characters |
| Screenshots | The store's dashboard, per language | five, 1280×800 |
| Small promo tile, marquee | The store's dashboard, once | 440×280, 1400×560 |
| Support URL | The store's dashboard, once: `https://github.com/firexport/firexport/issues/new/choose` | |

`docs.mjs` fails when a text is over its limit.

## Regenerate

Start the page with the pictures:

```bash
pnpm exec vite --config store-listing/vite.config.ts
```

Then, in another terminal:

```bash
node store-listing/src/render.mjs    # the pictures; --locales=en,ko or --only=screenshots|tiles for some of them
node store-listing/src/docs.mjs      # the texts
```

`render.mjs` needs macOS and Google Chrome in `/Applications`. It names every headline that wraps and every block that runs out of its picture. To see one picture, open `http://localhost:3101/?frame=screenshot-2&lang=ko`. The tiles are `small-promo-tile`, `marquee` and `social-preview`.

`social-preview` is not for the store. It is the picture that a link to one of the [repositories](https://github.com/firexport) shows on other sites, uploaded in each repository's Settings → General → Social preview.

After a change in `src/names.mjs`, run `docs.mjs` and paste the `messages.json` block into the extension.

## Rules for the texts

- Describe only what the published version does, and publish the listing together with the release that changes it.
- Leave out prices, ratings and numbers of users. They go out of date.
- Write Firebase™ with the sign in the name and the summary. The last line of the description names only Firebase: the store takes a longer list of Google's products for keyword spam.
- Features stand in the order of the home page, the most used first. The order in `src/docs.mjs` is a copy of `FEATURE_ORDER` in `components/landing/console/screens.tsx`.
