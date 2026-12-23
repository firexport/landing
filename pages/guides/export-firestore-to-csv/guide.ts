// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Export Firestore to CSV (3 Ways Compared)',
    description:
      'Firestore has no CSV download in the Firebase console. Here are 3 ways to export a collection to CSV: an extension, an Admin SDK script, or gcloud and BigQuery.',
  },
  es: {
    title: 'Cómo exportar Firestore a CSV (3 formas comparadas)',
    description:
      'Firestore no tiene descarga a CSV en Firebase console. Aquí tienes 3 formas de exportar una colección a CSV: una extensión, un script del Admin SDK, o gcloud y BigQuery.',
  },
  pt: {
    title: 'Como exportar o Firestore para CSV (3 formas comparadas)',
    description:
      'O Firestore não tem download em CSV no Console do Firebase. Veja 3 formas de exportar uma coleção para CSV: uma extensão, um script do Admin SDK ou gcloud e BigQuery.',
  },
  ja: {
    title: 'Firestore を CSV にエクスポートする 3 つの方法を比較',
    description:
      'Firebase コンソールには Firestore を CSV でダウンロードする機能がありません。コレクションを CSV にエクスポートする 3 つの方法を比較します: 拡張機能、Admin SDK スクリプト、gcloud と BigQuery。',
  },
  ko: {
    title: 'Firestore를 CSV로 내보내는 3가지 방법 비교',
    description:
      'Firebase 콘솔에는 Firestore를 CSV로 내려받는 기능이 없습니다. 컬렉션을 CSV로 내보내는 3가지 방법을 비교합니다: 확장 프로그램, Admin SDK 스크립트, gcloud와 BigQuery.',
  },
  fr: {
    title: 'Comment exporter Firestore en CSV (3 méthodes comparées)',
    description:
      'Firestore n’a pas de téléchargement CSV dans la console Firebase. Voici 3 façons d’exporter une collection en CSV : une extension, un script Admin SDK, ou gcloud et BigQuery.',
  },
  de: {
    title: 'Firestore als CSV exportieren (3 Wege im Vergleich)',
    description:
      'Firestore hat in der Firebase Console keinen CSV-Download. Hier sind 3 Wege, eine Sammlung als CSV zu exportieren: eine Erweiterung, ein Admin-SDK-Skript oder gcloud und BigQuery.',
  },
  zh: {
    title: '将 Firestore 导出为 CSV 的 3 种方法对比',
    description:
      'Firebase 控制台没有 CSV 下载功能。这里对比 3 种把集合导出为 CSV 的方法：扩展程序、Admin SDK 脚本，或 gcloud 加 BigQuery。',
  },
  'zh-TW': {
    title: '將 Firestore 匯出成 CSV 的 3 種方法比較',
    description:
      'Firebase 控制台沒有 CSV 下載功能。這裡比較 3 種把集合匯出成 CSV 的方法：擴充功能、Admin SDK 指令碼，或 gcloud 加 BigQuery。',
  },
};

export const bodies: GuideBodyLoaders = {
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
