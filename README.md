# Firexport website

The source of [firexport.dev](https://firexport.dev), the website of [Firexport](https://github.com/firexport/firexport), a browser extension that adds export, import, editing and query tools to the Firebase Console.

It is a static site in nine languages: the home page, guides, a blog, the changelog, the privacy policy, and the pages that the extension opens after you install or remove it. It is built with [Vike](https://vike.dev), React and Tailwind CSS.

## Run it

You need Node.js 22.12 or later and [pnpm](https://pnpm.io) 10.

```bash
git clone https://github.com/firexport/landing.git
cd landing
pnpm install
pnpm dev
```

The site is then at `http://localhost:3000`.

| Command | What it does |
|---|---|
| `pnpm check` | Checks types and lint |
| `pnpm build` | Builds the site and its sitemap into `dist/client` |
| `pnpm preview` | Serves that build |
| `pnpm new-post <slug> [lang]` | Starts a blog post |

### How your own build differs

No settings are needed. Without the maintainer's token, a build records nothing: it has no Google Analytics and no Mixpanel events, and the survey says that your answer was not sent. The fonts still come from Google Fonts. [`lib/officialBuild.ts`](lib/officialBuild.ts) is the switch, and [`.env.example`](.env.example) describes the token.

## Where things are

| Path | |
|---|---|
| `pages` | The pages, one folder each |
| `components` | What they are made of. `components/landing/console` draws the Firebase Console in HTML |
| `lib/i18n/messages` | The words of the interface, one file per language |
| `data/config` | Prices, guides, links and colors |
| `firestore.rules` | What the survey, and the feedback form of older versions of the extension, may write to Firestore |
| `store-listing` | [The Chrome Web Store listing](store-listing/README.md), made from the same words and drawings |

[docs/content.md](docs/content.md) says how each kind of content is written and what has to change together.

## What the official site records

The pages use Google Analytics, except the two that the extension opens. Those send a few events to Mixpanel under the installation's ID instead. The survey on the page that opens after you remove the extension saves your answers in Firestore, together with your language, the installation's ID, the version and the browser. Visitors cannot read any of it back. The [privacy policy](https://firexport.dev/privacy/) has the details.

## Contributing

Corrections are welcome: a wrong fact in a guide, an awkward translation, a page that breaks on your screen. Write pull requests in English. Issues can be in any language.

`pnpm check` and `pnpm build` must pass; CI runs both. Bugs, ideas and questions about the extension itself belong in [its own repository](https://github.com/firexport/firexport/issues/new/choose). Report vulnerabilities [privately](https://github.com/firexport/firexport/blob/main/SECURITY.md).

By submitting a contribution you agree to license its code under the GPL, version 3 or later, and you allow Firexport to use, change and publish its texts, translations and images.

## License

Copyright (C) 2025-2026 Jerry Baba

The code of this site is free software: you can redistribute it and/or modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It is distributed in the hope that it will be useful, but without any warranty.

**The content is not under the GPL.** All rights are reserved for:

- the wording, in every language, in `lib/i18n/messages`, `pages/blog/posts`, `pages/guides`, `pages/roadmap`, `pages/privacy`, `pages/changelog/entries.tsx`, `store-listing/src/names.mjs` and `store-listing/listing`
- the images in `assets`, `public` and `store-listing/images`

You may copy and change the content to run this repository and to prepare a pull request. If you publish a site made from this code, use your own.

These parts have other terms:

- The code samples in the guides and posts are meant to be copied. You may also use them under [MIT-0](https://spdx.org/licenses/MIT-0.html), without naming their source.
- The reviews quoted on the home page belong to the people who wrote them, and the Firebase, Chrome, Chrome Web Store and Reddit logos to their owners.
- [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) lists the parts that come from other projects.

Neither license gives any right to use the Firexport [name and logo](https://github.com/firexport/firexport/blob/main/TRADEMARKS.md) as trademarks.

Firebase is a trademark of Google LLC. Firexport is not affiliated with or endorsed by Google.
