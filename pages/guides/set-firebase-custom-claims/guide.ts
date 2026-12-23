// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for giving a Firebase user a role ("firebase custom claims console", "set custom claims
// firebase", "firebase admin role", "setCustomUserClaims"), which the console can't do. Edit user, with its custom
// claims rows, reached the store in 1.4.16 (2026-10-27).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Set Custom Claims in Firebase Auth (3 Ways)',
    description:
      'The Firebase console can’t set or even show custom claims. Here are 3 ways to give a user a role such as admin: an extension, an Admin SDK script, or a Cloud Function.',
  },
  es: {
    title: 'Cómo asignar reclamaciones personalizadas en Firebase Auth (3 formas)',
    description:
      'Firebase console no puede asignar reclamaciones personalizadas, ni siquiera mostrarlas. Aquí tienes 3 formas de dar a un usuario un rol como admin: una extensión, un script del Admin SDK o una Cloud Function.',
  },
  pt: {
    title: 'Como definir declarações personalizadas no Firebase Auth (3 formas)',
    description:
      'O Console do Firebase não consegue definir nem mesmo mostrar declarações personalizadas. Veja 3 formas de dar a um usuário um papel como admin: uma extensão, um script do Admin SDK ou uma Cloud Function.',
  },
  ja: {
    title: 'Firebase Auth でカスタム クレームを設定する 3 つの方法',
    description:
      'Firebase コンソールではカスタム クレームを設定することも、表示することもできません。admin などのロールをユーザーに与える 3 つの方法: 拡張機能、Admin SDK スクリプト、Cloud Functions。',
  },
  ko: {
    title: 'Firebase Auth 커스텀 클레임을 설정하는 3가지 방법',
    description:
      'Firebase 콘솔에서는 커스텀 클레임을 설정할 수도, 볼 수도 없습니다. 사용자에게 admin 같은 역할을 주는 3가지 방법: 확장 프로그램, Admin SDK 스크립트, Cloud Function.',
  },
  fr: {
    title: 'Comment définir des revendications personnalisées dans Firebase Auth (3 méthodes)',
    description:
      'La console Firebase ne permet ni de définir ni même d’afficher les revendications personnalisées. Voici 3 façons d’attribuer un rôle comme admin à un utilisateur : une extension, un script Admin SDK ou une Cloud Function.',
  },
  de: {
    title: 'Benutzerdefinierte Claims in Firebase Auth festlegen (3 Wege)',
    description:
      'Die Firebase Console kann benutzerdefinierte Claims weder festlegen noch anzeigen. Hier sind 3 Wege, einem Nutzer eine Rolle wie admin zuzuweisen: eine Erweiterung, ein Admin-SDK-Skript oder eine Cloud Function.',
  },
  zh: {
    title: '在 Firebase Auth 中设置自定义声明的 3 种方法',
    description:
      'Firebase 控制台无法设置自定义声明，甚至不会显示它们。这里介绍 3 种给用户赋予 admin 等角色的方法：扩展程序、Admin SDK 脚本或 Cloud Function。',
  },
  'zh-TW': {
    title: '在 Firebase Auth 中設定自訂聲明的 3 種方法',
    description:
      'Firebase 控制台無法設定、甚至無法顯示自訂聲明。這裡介紹 3 種為使用者指派 admin 等角色的方法：擴充功能、Admin SDK 指令碼或 Cloud Function。',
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
