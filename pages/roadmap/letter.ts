// /roadmap/ — a letter from the developer on where Firexport is going, written in October 2026. Written in Korean and
// translated in full, so every locale has its own page, canonical for itself, like the home page.
//
// What it set out has happened (the toolkit, the new home page, the pricing), so it stays as a record: the letter
// unchanged, with a dated postscript after the signature that says so, and the footer calls it "Our story"
// (`nav.roadmap`) instead of "Roadmap". The address stays: older versions of the extension link to it.
//
// Each language is one module under body/, loaded lazily like a guide's article (components/guides/GuidePage.tsx),
// so a reader downloads their language and none of the others. Both records below are `Record<Locale, …>`, so a
// language added to lib/i18n/locale.ts is a build error here until the letter is translated into it.
//
// Changing the letter means changing every body/*.tsx and `updated` below.

import type React from 'react';

import type { Locale } from '@/lib/i18n/locale';

/** YYYY-MM, the month the letter is signed with (LetterParts' `WrittenOn`). */
export const written = '2026-10';

/** YYYY-MM, the month of the postscript (LetterParts' `PostscriptOn`). */
export const postscript = '2026-11';

/** YYYY-MM-DD, the day the letter last changed in any language: the pages' article:modified_time, which is their
 *  <lastmod> in the sitemap (scripts/sitemap.mjs). */
export const updated = '2026-11-23';

/** The <h1>, the <title> (with " | Firexport") and the description of each language. */
export const texts: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Where Firexport is headed',
    description:
      'A letter from Jerry, who makes Firexport: how it started, why it is growing from a Firestore export tool into a toolkit for what the Firebase console lacks, and what changes with pricing.',
  },
  es: {
    title: 'Hacia dónde va Firexport',
    description:
      'Una carta de Jerry, el creador de Firexport: cómo empezó, por qué pasa de exportar Firestore a cubrir lo que le falta a Firebase console y qué cambiará en los precios.',
  },
  pt: {
    title: 'Para onde o Firexport está indo',
    description:
      'Uma carta do Jerry, criador do Firexport: como tudo começou, por que ele vai além de exportar o Firestore para preencher as lacunas do Console do Firebase e o que muda nos preços.',
  },
  ja: {
    title: 'Firexport が向かう先',
    description:
      'Firexport を作っている Jerry からの手紙。どう始まったのか、なぜ Firestore のエクスポートツールから Firebase コンソールの足りないところを埋めるツールへ広がるのか、料金プランはどう変わるのか。',
  },
  ko: {
    title: 'Firexport가 가려는 곳',
    description:
      'Firexport를 만든 제리의 편지. 어떻게 시작했는지, 왜 Firestore 내보내기 도구에서 Firebase 콘솔의 빈자리를 채우는 도구로 넓어지는지, 요금제는 어떻게 바뀌는지.',
  },
  fr: {
    title: 'Où va Firexport',
    description:
      'Une lettre de Jerry, le créateur de Firexport : comment tout a commencé, pourquoi Firexport ne se limite plus à exporter Firestore et comble les manques de la console Firebase, et ce qui change côté tarifs.',
  },
  de: {
    title: 'Wohin sich Firexport entwickelt',
    description:
      'Ein Brief von Jerry, der Firexport entwickelt: wie es anfing, warum aus dem Firestore-Exporttool ein Werkzeugkasten für die Lücken der Firebase Console wird und was sich bei den Preisen ändert.',
  },
  zh: {
    title: 'Firexport 要去的地方',
    description:
      'Firexport 开发者 Jerry 的一封信：它是怎么开始的，为什么要从 Firestore 导出工具扩展为填补 Firebase 控制台空白的工具，以及价格方案会怎么变。',
  },
  'zh-TW': {
    title: 'Firexport 要前往的地方',
    description:
      'Firexport 開發者 Jerry 的一封信：它是怎麼開始的，為什麼要從 Firestore 匯出工具擴展成填補 Firebase 控制台空白的工具，以及價格方案會怎麼改變。',
  },
};

export const bodies: Record<Locale, () => Promise<{ default: React.ComponentType }>> = {
  en: () => import('./body/en'),
  es: () => import('./body/es'),
  pt: () => import('./body/pt'),
  ja: () => import('./body/ja'),
  ko: () => import('./body/ko'),
  fr: () => import('./body/fr'),
  de: () => import('./body/de'),
  zh: () => import('./body/zh'),
  'zh-TW': () => import('./body/zh-TW'),
};
