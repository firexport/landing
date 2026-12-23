// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for getting a file into Firestore ("import csv to firestore", "import json to firestore",
// "upload json to firestore", "firestore bulk import", "gcloud firestore import csv"), the other way from the export
// guides. Import reached the store in 1.4.14 (2026-10-21).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Import CSV or JSON into Firestore (3 Ways)',
    description:
      'The Firebase console has no button to import a file into Firestore. Here are 3 ways to load a CSV or JSON file into a collection: an extension, an Admin SDK script, or gcloud managed import.',
  },
  es: {
    title: 'Cómo importar CSV o JSON a Firestore (3 formas)',
    description:
      'Firebase console no puede importar archivos a Firestore. Aquí tienes 3 formas de cargar un CSV o JSON en una colección: una extensión, un script del Admin SDK o gcloud.',
  },
  pt: {
    title: 'Como importar CSV ou JSON para o Firestore (3 formas)',
    description:
      'O Console do Firebase não tem botão de importação no Firestore. Veja 3 formas de carregar CSV ou JSON em uma coleção: uma extensão, um script do Admin SDK ou gcloud.',
  },
  ja: {
    title: 'CSV・JSON を Firestore にインポートする 3 つの方法',
    description:
      'Firebase コンソールには Firestore にファイルをインポートするボタンがありません。CSV や JSON のファイルをコレクションに読み込む 3 つの方法: 拡張機能、Admin SDK スクリプト、gcloud のマネージド インポート。',
  },
  ko: {
    title: 'CSV·JSON을 Firestore로 가져오는 3가지 방법',
    description:
      'Firebase 콘솔에는 파일을 Firestore로 가져오는 버튼이 없습니다. CSV나 JSON 파일을 컬렉션으로 불러오는 3가지 방법: 확장 프로그램, Admin SDK 스크립트, gcloud 관리형 가져오기.',
  },
  fr: {
    title: 'Comment importer du CSV ou du JSON dans Firestore (3 méthodes)',
    description:
      'La console Firebase n’importe pas de fichier dans Firestore. Voici 3 façons de charger un CSV ou un JSON : une extension, un script Admin SDK ou l’import géré de gcloud.',
  },
  de: {
    title: 'CSV oder JSON in Firestore importieren (3 Wege)',
    description:
      'Firestore hat in der Firebase Console keinen Datei-Import. Hier sind 3 Wege, CSV oder JSON in eine Sammlung zu laden: eine Erweiterung, ein Admin-SDK-Skript oder gcloud.',
  },
  zh: {
    title: '将 CSV 或 JSON 导入 Firestore 的 3 种方法',
    description:
      'Firebase 控制台没有把文件导入 Firestore 的按钮。这里介绍 3 种把 CSV 或 JSON 文件加载到集合中的方法：扩展程序、Admin SDK 脚本或 gcloud 托管导入。',
  },
  'zh-TW': {
    title: '將 CSV 或 JSON 匯入 Firestore 的 3 種方法',
    description:
      'Firebase 控制台沒有把檔案匯入 Firestore 的按鈕。這裡介紹 3 種把 CSV 或 JSON 檔案載入集合的方法：擴充功能、Admin SDK 指令碼，或 gcloud 代管匯入。',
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
