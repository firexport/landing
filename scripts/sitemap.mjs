// Writes dist/client/sitemap.xml from the pre-rendered pages. `pnpm build` runs it after `vike build`.
//
// The pages already say everything a sitemap needs, so it is read from their <head> and never written by hand:
// - A page is listed when it can be indexed and is its own canonical page: no <meta name="robots" content="noindex">
//   and a <link rel="canonical"> to its own URL. That leaves out /welcome/, /uninstalled/ and /feedback/ (noindex),
//   /blog/ while it has no posts (noindex), and every page whose canonical is another page's (the changelog and the
//   privacy policy in the other locales, a guide or a post shown in a language it isn't translated into).
// - Its alternates are its <link rel="alternate" hreflang>, in the same order.
// - Its <lastmod> is its <meta property="article:modified_time">: a guide's or a post's `updated`, the roadmap's and
//   the privacy policy's `updated`. Pages without one (the home page, the changelog, /blog/) get none.
//
// It stops the build when the pages disagree with each other: an indexable page with no canonical URL, a date
// that isn't YYYY-MM-DD, or an alternate that isn't itself listed.

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://firexport.dev';
// The URL prefixes of lib/i18n/locale.ts, in its order: a page's locales are listed in this order.
const PREFIXES = ['', 'es', 'pt', 'ja', 'ko', 'fr', 'de', 'zh', 'zh-tw'];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const client = path.join(root, 'dist', 'client');

/** Every pre-rendered page: dist/client/ko/blog/index.html is /ko/blog/. */
function pagePaths(dir = client, prefix = '/') {
  const found = [];

  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);

    if (name === 'index.html') {
      found.push(prefix);
    } else if (name !== 'assets' && statSync(full).isDirectory()) {
      found.push(...pagePaths(full, `${prefix}${name}/`));
    }
  }

  return found;
}

function decode(value) {
  return value
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

/** The <link> and <meta> tags of a page's <head>, each as its attributes (names in lower case). */
function headTags(html) {
  const end = html.indexOf('</head>');
  const head = end === -1 ? html : html.slice(0, end);

  return [...head.matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(([tag]) => {
    const attributes = {};

    for (const [, name, value] of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*"([^"]*)"/g)) {
      attributes[name.toLowerCase()] = decode(value);
    }

    return attributes;
  });
}

function readPage(urlPath) {
  const html = readFileSync(path.join(client, ...urlPath.split('/').filter(Boolean), 'index.html'), 'utf8');
  const tags = headTags(html);
  const noindex = tags.some((tag) => tag.name === 'robots' && /\bnoindex\b/i.test(tag.content ?? ''));
  const canonical = tags.find((tag) => tag.rel === 'canonical')?.href;
  const lastmod = tags.find((tag) => tag.property === 'article:modified_time')?.content;
  const alternates = tags
    .filter((tag) => tag.rel === 'alternate' && tag.hreflang && tag.href)
    .map((tag) => ({ hreflang: tag.hreflang, href: tag.href }));

  return { url: `${ORIGIN}${urlPath}`, urlPath, noindex, canonical, lastmod, alternates };
}

/** Sort key: the page without its locale, then the locale in the site's order. */
function sortKey(urlPath) {
  const [, first = '', ...rest] = urlPath.split('/');
  const index = PREFIXES.indexOf(first);
  const logical = index > 0 ? `/${rest.join('/')}` : urlPath;

  return [logical === '/' ? '' : logical, Math.max(index, 0)];
}

const problems = [];
const listed = [];
/** Pages left out because their canonical URL is another page's, which then has to be listed. */
const pointing = [];

for (const urlPath of pagePaths()) {
  const page = readPage(urlPath);

  if (page.noindex) {
    continue;
  }

  if (!page.canonical) {
    problems.push(`${urlPath} has no <link rel="canonical"> and isn't noindex`);
    continue;
  }

  if (page.canonical !== page.url) {
    pointing.push(page);
    continue;
  }

  if (page.lastmod !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(page.lastmod)) {
    problems.push(`${urlPath} has article:modified_time "${page.lastmod}", not YYYY-MM-DD`);
  }

  listed.push(page);
}

const listedUrls = new Set(listed.map(({ url }) => url));

for (const page of listed) {
  for (const { hreflang, href } of page.alternates) {
    if (!listedUrls.has(href)) {
      problems.push(`${page.urlPath} lists ${href} (${hreflang}) as an alternate, but that page isn't indexable and canonical`);
    }
  }
}

for (const page of pointing) {
  if (!listedUrls.has(page.canonical)) {
    problems.push(`${page.urlPath} has its canonical URL at ${page.canonical}, which isn't indexable and canonical`);
  }
}

if (problems.length > 0) {
  console.error(`sitemap.xml not written:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

listed.sort((a, b) => {
  const [pathA, localeA] = sortKey(a.urlPath);
  const [pathB, localeB] = sortKey(b.urlPath);

  return pathA === pathB ? localeA - localeB : pathA < pathB ? -1 : 1;
});

const urls = listed.map(({ url, lastmod, alternates }) => [
  '  <url>',
  `    <loc>${escape(url)}</loc>`,
  ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
  ...alternates.map(
    ({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${escape(hreflang)}" href="${escape(href)}" />`,
  ),
  '  </url>',
]);

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<!-- Generated by scripts/sitemap.mjs from the pre-rendered pages (pnpm build): every indexable page that is its',
  '     own canonical page, with the alternates and article:modified_time of its <head>. Not edited by hand. -->',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls.flat(),
  '</urlset>',
  '',
].join('\n');

writeFileSync(path.join(client, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${listed.length} URLs`);
