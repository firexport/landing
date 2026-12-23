// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches for changing a document's ID ("firestore rename document", "firestore change document id",
// "firestore move document", "copy document with subcollections"), which Firestore has no operation for. Change
// document ID reached the store in 1.4.15 (2026-10-23).

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'How to Rename a Firestore Document or Change Its ID (3 Ways)',
    description:
      'Firestore can’t rename a document or change its ID. Here are 3 ways to move a document to a new ID with its subcollections: an extension, an Admin SDK script, or by hand in the console.',
  },
  es: {
    title: 'Cómo renombrar un documento de Firestore o cambiar su ID (3 formas)',
    description:
      'Firestore no puede renombrar un documento ni cambiar su ID. Aquí tienes 3 formas de mover un documento a un nuevo ID con sus subcolecciones: una extensión, un script del Admin SDK o a mano en la consola.',
  },
  pt: {
    title: 'Como renomear um documento do Firestore ou alterar seu ID (3 formas)',
    description:
      'O Firestore não consegue renomear um documento nem alterar o ID dele. Veja 3 formas de mover um documento para um novo ID com as subcoleções: uma extensão, um script do Admin SDK ou à mão no console.',
  },
  ja: {
    title: 'Firestore のドキュメント名・ID を変更する 3 つの方法',
    description:
      'Firestore ではドキュメントの名前も ID も変更できません。ドキュメントをサブコレクションごと新しい ID に移す 3 つの方法: 拡張機能、Admin SDK スクリプト、コンソールでの手作業。',
  },
  ko: {
    title: 'Firestore 문서 이름을 바꾸거나 ID를 변경하는 3가지 방법',
    description:
      'Firestore에서는 문서 이름이나 ID를 바꿀 수 없습니다. 문서를 하위 컬렉션과 함께 새 ID로 옮기는 3가지 방법: 확장 프로그램, Admin SDK 스크립트, 콘솔에서 수동 복사.',
  },
  fr: {
    title: 'Comment renommer un document Firestore ou modifier son ID (3 méthodes)',
    description:
      'Firestore ne sait pas renommer un document ni modifier son ID. Voici 3 façons de déplacer un document vers un nouvel ID avec ses sous-collections : une extension, un script Admin SDK ou une copie à la main dans la console.',
  },
  de: {
    title: 'Ein Firestore-Dokument umbenennen oder seine ID ändern (3 Wege)',
    description:
      'Firestore kann ein Dokument weder umbenennen noch seine ID ändern. Hier sind 3 Wege, ein Dokument samt Untersammlungen unter eine neue ID zu verschieben: eine Erweiterung, ein Admin-SDK-Skript oder von Hand in der Console.',
  },
  zh: {
    title: '重命名 Firestore 文档或更改其 ID 的 3 种方法',
    description:
      'Firestore 无法重命名文档或更改文档 ID。这里介绍 3 种把文档连同子集合移到新 ID 的方法：扩展程序、Admin SDK 脚本或在控制台中手动操作。',
  },
  'zh-TW': {
    title: '重新命名 Firestore 文件或變更文件 ID 的 3 種方法',
    description:
      'Firestore 無法重新命名文件或變更文件 ID。這裡介紹 3 種把文件連同子集合移到新 ID 的方法：擴充功能、Admin SDK 指令碼，或在控制台中手動複製。',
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
