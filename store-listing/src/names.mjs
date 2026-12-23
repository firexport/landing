// The listing's name and summary in each store language. They ship inside the extension (`public/_locales/<locale>/
// messages.json` there: `extName`, `extNameShort`, `extDescription`), so they reach the store only with a new version.
//
// - Name: the brand, then the jobs people search the store for (Firestore, export, import, edit), then where it works.
//   "for the Firebase™ Console" (with ™) is how the store's branding rules want another company's product named.
// - Short name: the same without the console, for Firefox (AMO cuts `name` at 45).
// - Summary: the site's line (home.hero.title) and what it does, ending on the free plan. It is the store card's and the
//   Google result's text.

/** Limits: the store's (name 75, summary 132) and AMO's (short name 45). docs.mjs fails past them. */
export const LIMITS = { extName: 75, extNameShort: 45, extDescription: 132 };

export const NAMES = {
  en: {
    extName: 'Firexport: Firestore export, import & edit for the Firebase™ Console',
    extNameShort: 'Firexport: Firestore export, import & edit',
    extDescription:
      'The missing toolkit for the Firebase™ Console: export & import CSV/JSON, edit and restore documents, manage Auth users. Free plan.',
  },
  es: {
    extName: 'Firexport: exporta, importa y edita Firestore en la consola de Firebase™',
    extNameShort: 'Firexport: exporta, importa y edita Firestore',
    extDescription:
      'Lo que le falta a la consola de Firebase™: exporta e importa CSV/JSON, edita y restaura documentos, usuarios de Auth. Gratis.',
  },
  pt_BR: {
    extName: 'Firexport: exporte, importe e edite o Firestore no console do Firebase™',
    extNameShort: 'Firexport: exporte, importe e edite Firestore',
    extDescription:
      'O que faltava no console do Firebase™: exporte e importe CSV/JSON, edite e restaure documentos, gerencie usuários do Auth. Grátis.',
  },
  ja: {
    extName: 'Firexport: Firestore のエクスポート・インポート・編集（Firebase™ コンソール用）',
    extNameShort: 'Firexport: Firestore エクスポート・インポート・編集',
    extDescription:
      'Firebase™ コンソールに、足りなかったツールを。CSV・JSON のエクスポートとインポート、ドキュメントの編集と復元、Auth ユーザー管理。無料プランあり。',
  },
  ko: {
    extName: 'Firexport: Firestore 내보내기·가져오기·편집 (Firebase™ 콘솔용)',
    extNameShort: 'Firexport: Firestore 내보내기·가져오기·편집',
    extDescription:
      'Firebase™ 콘솔에 꼭 필요했던 도구들. CSV·JSON 내보내기와 가져오기, 문서 편집과 복원, Auth 사용자 관리까지. 무료 플랜이 있어요.',
  },
  fr: {
    extName: 'Firexport : export, import et édition Firestore pour la console Firebase™',
    extNameShort: 'Firexport : export, import, édition Firestore',
    extDescription:
      'Ce qui manque à la console Firebase™ : export et import CSV/JSON, édition et restauration de documents, utilisateurs Auth. Gratuit.',
  },
  de: {
    extName: 'Firexport: Firestore-Export, -Import und -Bearbeitung (Firebase™ Console)',
    extNameShort: 'Firexport: Firestore-Export & -Import',
    extDescription:
      'Was der Firebase™ Console fehlt: CSV/JSON ex- und importieren, Dokumente bearbeiten und wiederherstellen, Auth-Nutzer. Kostenlos.',
  },
  zh_CN: {
    extName: 'Firexport：Firestore 导出、导入与编辑（适用于 Firebase™ 控制台）',
    extNameShort: 'Firexport：Firestore 导出、导入与编辑',
    extDescription: '补齐 Firebase™ 控制台缺的工具：导出和导入 CSV/JSON，编辑和恢复文档，管理 Auth 用户。提供免费方案。',
  },
  zh_TW: {
    extName: 'Firexport：Firestore 匯出、匯入與編輯（適用於 Firebase™ 控制台）',
    extNameShort: 'Firexport：Firestore 匯出、匯入與編輯',
    extDescription: 'Firebase™ 控制台早該有的工具：匯出與匯入 CSV/JSON、編輯與還原文件、管理 Auth 使用者。提供免費方案。',
  },
};

/**
 * The description's last line, in place of the site footer's (`site.trademark`). It names only Firebase, the one the
 * name carries with ™: the store takes the footer's list of Google products for keyword spam.
 */
export const TRADEMARK = {
  en: 'Firebase is a trademark of Google LLC. Firexport is not affiliated with or endorsed by Google.',
  es: 'Firebase es una marca comercial de Google LLC. Firexport no está afiliado a Google ni cuenta con su respaldo.',
  pt_BR: 'Firebase é uma marca comercial da Google LLC. O Firexport não é afiliado ao Google nem endossado por ele.',
  ja: 'Firebase は Google LLC の商標です。Firexport は Google と提携しておらず、Google の承認を受けたものでもありません。',
  ko: 'Firebase는 Google LLC의 상표입니다. Firexport는 Google과 제휴 관계가 없으며 Google의 보증을 받은 제품이 아닙니다.',
  fr: 'Firebase est une marque de Google LLC. Firexport n’est ni affilié à Google ni approuvé par Google.',
  de: 'Firebase ist eine Marke der Google LLC. Firexport steht in keiner Verbindung zu Google und wird von Google weder unterstützt noch empfohlen.',
  zh_CN: 'Firebase 是 Google LLC 的商标。Firexport 与 Google 没有关联，也未获得 Google 的认可。',
  zh_TW: 'Firebase 是 Google LLC 的商標。Firexport 與 Google 並無關聯，也未獲 Google 認可。',
};
