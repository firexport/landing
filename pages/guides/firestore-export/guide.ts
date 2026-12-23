// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// The export hub: it answers "firestore export" itself, the query that brings people to the site, and points the format
// searches to their own guides through the guide list. Korean is the original (body/ko.tsx); the other eight say the
// same.

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'A Much Easier Firestore Export Than the Official Way',
    description:
      'Back up and restore with the official managed export. For CSV or JSON files, Firexport exports from the Firebase console far more simply, up to about 50,000 documents.',
  },
  es: {
    title: 'Exportación de Firestore mucho más fácil que el método oficial',
    description:
      'Respalda y restaura con la exportación administrada oficial. Para CSV o JSON, Firexport exporta desde Firebase console mucho más fácil, hasta unos 50.000 documentos.',
  },
  pt: {
    title: 'Exportação do Firestore muito mais fácil que o método oficial',
    description:
      'Backup e restauração: exportação gerenciada oficial. CSV ou JSON: o Firexport é bem mais simples, direto do Console do Firebase, até cerca de 50.000 documentos.',
  },
  ja: {
    title: '公式の方法よりずっと簡単な Firestore エクスポート',
    description:
      'バックアップと復元には公式のマネージド エクスポートを使います。CSV や JSON のファイルなら、約 5 万件まで Firexport で Firebase コンソールからずっと簡単にエクスポートできます。',
  },
  ko: {
    title: '공식 방법보다 훨씬 쉬운 firestore export',
    description:
      '백업과 복원은 공식 관리형 내보내기로 하세요. CSV나 JSON 파일이 필요하면 Firexport로 Firebase 콘솔에서 훨씬 간단하게 내보낼 수 있습니다. 문서 약 5만 건까지 충분합니다.',
  },
  fr: {
    title: 'Un export Firestore bien plus simple que la méthode officielle',
    description:
      'Sauvegardez et restaurez avec l’export géré officiel. En CSV ou JSON, Firexport est bien plus simple depuis la console Firebase, jusqu’à environ 50 000 documents.',
  },
  de: {
    title: 'Firestore exportieren – viel einfacher als mit der offiziellen Methode',
    description:
      'Sichern und Wiederherstellen: offizieller verwalteter Export. CSV oder JSON exportiert Firexport viel einfacher aus der Firebase Console, bis etwa 50.000 Dokumente.',
  },
  zh: {
    title: '比官方方法简单得多的 Firestore 导出',
    description:
      '备份和恢复请使用官方的托管导出。如果需要 CSV 或 JSON 文件，Firexport 可以直接在 Firebase 控制台中导出，简单得多，最多约 5 万个文档。',
  },
  'zh-TW': {
    title: '比官方方法簡單得多的 Firestore 匯出',
    description:
      '備份和還原請用官方的代管匯出。需要 CSV 或 JSON 檔案時，用 Firexport 直接從 Firebase 控制台匯出簡單得多，約 5 萬份文件以內都能處理。',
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
