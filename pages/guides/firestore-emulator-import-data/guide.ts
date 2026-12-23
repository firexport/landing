// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for getting production data into the local Firestore emulator ("firestore emulator
// import data", "firebase emulators:start --import", "firestore emulator seed data", "firestore emulator persist
// data", "firestore emulator not showing data"). The emulator docs only cover importing the emulator's own
// exports; this guide covers production → emulator, with Firexport's JSON export as method 1.

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Import Production Firestore Data into the Emulator (3 Ways)',
    description:
      'The Firestore emulator starts empty. 3 ways to load production data into it: a JSON export and a seed script, an Admin SDK copy, or a managed export with --import.',
  },
  es: {
    title: 'Cómo importar datos de producción de Firestore al emulador (3 formas)',
    description:
      'El emulador de Firestore arranca vacío. 3 formas de cargarle datos de producción: una exportación JSON y un script, una copia con el Admin SDK o una exportación administrada con --import.',
  },
  pt: {
    title: 'Como importar dados de produção do Firestore para o emulador (3 formas)',
    description:
      'O emulador do Firestore começa vazio. 3 formas de carregar dados de produção nele: uma exportação JSON e um script, uma cópia com o Admin SDK ou uma exportação gerenciada com --import.',
  },
  ja: {
    title: '本番の Firestore データをエミュレータにインポートする 3 つの方法',
    description:
      'Firestore エミュレータは空の状態で起動します。本番データを読み込む 3 つの方法: JSON エクスポートとシード スクリプト、Admin SDK でのコピー、--import でのマネージド エクスポート。',
  },
  ko: {
    title: '프로덕션 Firestore 데이터를 에뮬레이터로 가져오는 3가지 방법',
    description:
      'Firestore 에뮬레이터는 빈 상태로 시작합니다. 프로덕션 데이터를 불러오는 3가지 방법: JSON 내보내기와 시드 스크립트, Admin SDK 복사, --import로 관리형 내보내기 불러오기.',
  },
  fr: {
    title: 'Comment importer les données de production dans l’émulateur Firestore (3 méthodes)',
    description:
      'L’émulateur Firestore démarre vide. 3 façons d’y charger les données de production : un export JSON et un script de seed, une copie Admin SDK ou un export géré avec --import.',
  },
  de: {
    title: 'Produktionsdaten in den Firestore-Emulator importieren (3 Wege)',
    description:
      'Der Firestore-Emulator startet leer. 3 Wege, Produktionsdaten zu laden: JSON-Export mit Seed-Skript, Admin-SDK-Kopie oder verwalteter Export mit --import.',
  },
  zh: {
    title: '将生产环境 Firestore 数据导入模拟器的 3 种方法',
    description:
      'Firestore 模拟器启动时是空的。这里介绍 3 种加载生产环境数据的方法：JSON 导出加填充脚本、Admin SDK 复制，或用 --import 加载托管导出。',
  },
  'zh-TW': {
    title: '將正式環境 Firestore 資料匯入模擬器的 3 種方法',
    description:
      'Firestore 模擬器啟動時是空的。這裡介紹 3 種載入正式環境資料的方法：JSON 匯出加填充指令碼、Admin SDK 複製，或用 --import 載入代管匯出。',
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
