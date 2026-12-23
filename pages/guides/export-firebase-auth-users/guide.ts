// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for getting users out of Firebase Authentication ("export firebase auth users",
// "export firebase users to csv", "firebase auth:export", "list of user emails"), so the title says Auth and the
// description says Authentication: people search with both.

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Export Firebase Auth Users to CSV or JSON (3 Ways)',
    description:
      'The Firebase console can’t export Authentication users. Here are 3 ways to get emails, UIDs, providers and sign-in dates as CSV or JSON: an extension, the Firebase CLI, or an Admin SDK script.',
  },
  es: {
    title: 'Cómo exportar los usuarios de Firebase Auth a CSV o JSON (3 formas)',
    description:
      'Firebase console no puede exportar los usuarios de Authentication. Aquí tienes 3 formas de obtener correos, UID, proveedores y fechas de acceso en CSV o JSON: una extensión, Firebase CLI o un script del Admin SDK.',
  },
  pt: {
    title: 'Como exportar os usuários do Firebase Auth para CSV ou JSON (3 formas)',
    description:
      'O Console do Firebase não exporta os usuários do Authentication. Veja 3 formas de obter e-mails, UIDs, provedores e datas de login em CSV ou JSON: uma extensão, a Firebase CLI ou um script do Admin SDK.',
  },
  ja: {
    title: 'Firebase Auth のユーザーを CSV・JSON にエクスポートする 3 つの方法',
    description:
      'Firebase コンソールには Authentication のユーザーをエクスポートする機能がありません。メールアドレス、UID、プロバイダ、ログイン日時を CSV や JSON で取り出す 3 つの方法: 拡張機能、Firebase CLI、Admin SDK スクリプト。',
  },
  ko: {
    title: 'Firebase Auth 사용자를 CSV·JSON으로 내보내는 3가지 방법',
    description:
      'Firebase 콘솔에는 Authentication 사용자를 내보내는 기능이 없습니다. 이메일, UID, 제공업체, 로그인 날짜를 CSV나 JSON으로 받는 3가지 방법: 확장 프로그램, Firebase CLI, Admin SDK 스크립트.',
  },
  fr: {
    title: 'Comment exporter les utilisateurs Firebase Auth en CSV ou JSON (3 méthodes)',
    description:
      'La console Firebase ne sait pas exporter les utilisateurs d’Authentication. Voici 3 façons d’obtenir e-mails, UID, fournisseurs et dates de connexion en CSV ou JSON : une extension, la Firebase CLI ou un script Admin SDK.',
  },
  de: {
    title: 'Firebase-Auth-Nutzer als CSV oder JSON exportieren (3 Wege)',
    description:
      'Die Firebase Console kann Authentication-Nutzer nicht exportieren. Hier sind 3 Wege zu E-Mails, UIDs, Anbietern und Anmeldedaten als CSV oder JSON: eine Erweiterung, die Firebase CLI oder ein Admin-SDK-Skript.',
  },
  zh: {
    title: '将 Firebase Auth 用户导出为 CSV 或 JSON 的 3 种方法',
    description:
      'Firebase 控制台无法导出 Authentication 用户。这里介绍 3 种以 CSV 或 JSON 获取电子邮件、UID、提供方和登录日期的方法：扩展程序、Firebase CLI 或 Admin SDK 脚本。',
  },
  'zh-TW': {
    title: '將 Firebase Auth 使用者匯出成 CSV 或 JSON 的 3 種方法',
    description:
      'Firebase 控制台無法匯出 Authentication 使用者。這裡介紹 3 種以 CSV 或 JSON 取得電子郵件、UID、供應商和登入日期的方法：擴充功能、Firebase CLI 或 Admin SDK 指令碼。',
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
