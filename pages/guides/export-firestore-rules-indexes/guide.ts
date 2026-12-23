// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for saving Firestore's rules and indexes as files ("export firestore rules", "export
// firestore indexes", "firestore.indexes.json", "download firestore security rules"), which the console has no button
// for. Rules and indexes export reached the store in 1.4.11 (2026-10-06).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Export Firestore Security Rules and Indexes (3 Ways)',
    description:
      'The Firebase console can’t download Firestore rules or indexes. Here are 3 ways to get firestore.rules and firestore.indexes.json: an extension, the Firebase CLI, or copying from the console.',
  },
  es: {
    title: 'Cómo exportar las reglas de seguridad y los índices de Firestore (3 formas)',
    description:
      'Firebase console no puede descargar las reglas ni los índices de Firestore. Aquí tienes 3 formas de obtener firestore.rules y firestore.indexes.json: una extensión, Firebase CLI o copiarlos desde la consola.',
  },
  pt: {
    title: 'Como exportar as regras de segurança e os índices do Firestore (3 formas)',
    description:
      'O Console do Firebase não consegue baixar as regras nem os índices do Firestore. Veja 3 formas de obter firestore.rules e firestore.indexes.json: uma extensão, a Firebase CLI ou copiando do console.',
  },
  ja: {
    title: 'Firestore のセキュリティ ルールとインデックスをエクスポートする 3 つの方法',
    description:
      'Firebase コンソールでは Firestore のルールもインデックスもダウンロードできません。firestore.rules と firestore.indexes.json を取り出す 3 つの方法: 拡張機能、Firebase CLI、コンソールからのコピー。',
  },
  ko: {
    title: 'Firestore 보안 규칙과 색인을 내보내는 3가지 방법',
    description:
      'Firebase 콘솔에서는 Firestore 규칙이나 색인을 내려받을 수 없습니다. firestore.rules와 firestore.indexes.json을 얻는 3가지 방법: 확장 프로그램, Firebase CLI, 콘솔에서 복사.',
  },
  fr: {
    title: 'Comment exporter les règles de sécurité et les index Firestore (3 méthodes)',
    description:
      'La console Firebase ne sait pas télécharger les règles ni les index Firestore. Voici 3 façons d’obtenir firestore.rules et firestore.indexes.json : une extension, la Firebase CLI ou une copie depuis la console.',
  },
  de: {
    title: 'Firestore-Sicherheitsregeln und -Indizes exportieren (3 Wege)',
    description:
      'Die Firebase Console kann weder Firestore-Regeln noch -Indizes herunterladen. Hier sind 3 Wege zu firestore.rules und firestore.indexes.json: eine Erweiterung, die Firebase CLI oder Kopieren aus der Console.',
  },
  zh: {
    title: '导出 Firestore 安全规则和索引的 3 种方法',
    description:
      'Firebase 控制台无法下载 Firestore 规则或索引。这里介绍 3 种获取 firestore.rules 和 firestore.indexes.json 的方法：扩展程序、Firebase CLI 或从控制台复制。',
  },
  'zh-TW': {
    title: '匯出 Firestore 安全性規則和索引的 3 種方法',
    description:
      'Firebase 控制台無法下載 Firestore 規則或索引。這裡介紹 3 種取得 firestore.rules 和 firestore.indexes.json 的方法：擴充功能、Firebase CLI，或從控制台複製。',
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
