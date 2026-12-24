// Saves the store pictures (README "Regenerate"): every frame of src/main.tsx at its exact size, with headless Chrome,
// as JPEG (the store takes JPEG or 24-bit PNG; Chrome's PNGs carry alpha).
//
//   node store-listing/src/render.mjs [--base=http://localhost:3101] [--locales=en,ko] [--only=screenshots|tiles]
//
// Needs the frames' dev server running (`pnpm exec vite --config store-listing/vite.config.ts`), Google Chrome in
// /Applications, and macOS `sips` for the JPEG.

import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

import { STORE_LOCALES } from './store-locales.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const images = path.resolve(here, '../images');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';


const SCREENSHOTS = ['screenshot-1', 'screenshot-2', 'screenshot-3', 'screenshot-4', 'screenshot-5'];
const TILES = { 'small-promo-tile': [440, 280], marquee: [1400, 560], 'social-preview': [1280, 640] };

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, value = 'true'] = arg.replace(/^--/, '').split('=');
    return [key, value];
  }),
);
const base = args.base ?? 'http://localhost:3101';
const locales = args.locales ? args.locales.split(',') : Object.keys(STORE_LOCALES);

const profile = mkdtempSync(path.join(tmpdir(), 'firexport-store-'));

const problems = [];

/** Chrome's flags for one frame at its size. */
function chromeArgs([width, height]) {
  return [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    '--virtual-time-budget=20000',
  ];
}

/**
 * The margin above and below the frame in the screenshot's window. Headless Chrome now and then left a 256px tile of the
 * window's last row unpainted: a flat patch over the blurred glow at the bottom of the picture (2026-12-13, screenshot 5
 * in three languages of nine). With the margin, that row is outside the frame. The frame sits in the middle
 * (main.tsx `pad`), so sips's crop, which is always centred, cuts it back out exactly.
 */
const PAD = 128;

function shoot(frame, lang, size, out) {
  const png = `${out}.png`;
  const url = `${base}/?frame=${frame}&lang=${lang}`;
  // The page marks <body> when a headline still wraps at its smallest size or a block runs past the picture.
  const dom = execFileSync(CHROME, [...chromeArgs(size), '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const body = dom.match(/<body[^>]*>/)?.[0] ?? '';
  if (!body.includes('data-ready')) problems.push(`${lang} ${frame}: not drawn`);
  if (body.includes('data-overflow')) problems.push(`${lang} ${frame}: runs past the bottom`);
  const wrapped = body.match(/data-wrapped="([^"]*)"/)?.[1];
  if (wrapped) problems.push(`${lang} ${frame}: two lines — ${wrapped}`);
  execFileSync(
    CHROME,
    [...chromeArgs([size[0], size[1] + 2 * PAD]), `--screenshot=${png}`, `${url}&pad=${PAD}`],
    { stdio: 'ignore' },
  );
  execFileSync('sips', ['-c', String(size[1]), String(size[0]), png], { stdio: 'ignore' });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '92', png, '--out', `${out}.jpg`], { stdio: 'ignore' });
  rmSync(png);
  console.log(path.relative(process.cwd(), `${out}.jpg`));
}

try {
  if (args.only !== 'tiles') {
    for (const lang of locales) {
      const dir = path.join(images, STORE_LOCALES[lang]);
      mkdirSync(dir, { recursive: true });
      for (const frame of SCREENSHOTS) {
        shoot(frame, lang, [1280, 800], path.join(dir, frame));
      }
    }
  }
  if (args.only !== 'screenshots') {
    mkdirSync(images, { recursive: true });
    for (const [frame, size] of Object.entries(TILES)) {
      shoot(frame, 'en', size, path.join(images, `${frame}-${size[0]}x${size[1]}`));
    }
  }
} finally {
  rmSync(profile, { recursive: true, force: true });
}

if (problems.length > 0) {
  console.error(`\n${problems.join('\n')}`);
  process.exitCode = 1;
}
