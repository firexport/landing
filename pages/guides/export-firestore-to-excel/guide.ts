// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Export Firestore to Excel or Google Sheets',
    description:
      'Get Firestore data into Excel or Google Sheets without garbled text or lost leading zeros: export a CSV from the console, or write .xlsx with a script.',
  },
  es: {
    title: 'Cómo exportar Firestore a Excel o Google Sheets',
    description:
      'Lleva los datos de Firestore a Excel o Google Sheets sin texto corrupto ni ceros iniciales perdidos: exporta un CSV desde la consola o escribe un .xlsx con un script.',
  },
  pt: {
    title: 'Como exportar o Firestore para o Excel ou o Google Sheets',
    description:
      'Leve os dados do Firestore para o Excel ou o Google Sheets sem texto embaralhado nem zeros à esquerda perdidos: exporte um CSV do console ou grave um .xlsx com um script.',
  },
  ja: {
    title: 'Firestore を Excel や Google スプレッドシートにエクスポートする方法',
    description:
      '文字化けや先頭ゼロの消失なしに Firestore のデータを Excel や Google スプレッドシートへ: コンソールから CSV をエクスポートするか、スクリプトで .xlsx を書き出します。',
  },
  ko: {
    title: 'Firestore를 Excel이나 Google Sheets로 내보내는 방법',
    description:
      '글자 깨짐이나 앞자리 0 손실 없이 Firestore 데이터를 Excel이나 Google Sheets로: 콘솔에서 CSV를 내보내거나 스크립트로 .xlsx를 씁니다.',
  },
  fr: {
    title: 'Comment exporter Firestore vers Excel ou Google Sheets',
    description:
      'Faites passer vos données Firestore dans Excel ou Google Sheets sans texte illisible ni zéros de tête perdus : exportez un CSV depuis la console, ou écrivez un .xlsx avec un script.',
  },
  de: {
    title: 'Firestore nach Excel oder Google Tabellen exportieren',
    description:
      'Firestore-Daten ohne verstümmelten Text und ohne verlorene führende Nullen nach Excel oder Google Tabellen bringen: eine CSV aus der Console exportieren oder eine .xlsx per Skript schreiben.',
  },
  zh: {
    title: '如何将 Firestore 导出到 Excel 或 Google 表格',
    description:
      '把 Firestore 数据导入 Excel 或 Google 表格，不乱码、不丢前导零：从控制台导出 CSV，或用脚本写出 .xlsx。',
  },
  'zh-TW': {
    title: '如何將 Firestore 匯出到 Excel 或 Google 試算表',
    description:
      '把 Firestore 資料匯入 Excel 或 Google 試算表，不亂碼、不丟前導零：從控制台匯出 CSV，或用指令碼寫出 .xlsx。',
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
