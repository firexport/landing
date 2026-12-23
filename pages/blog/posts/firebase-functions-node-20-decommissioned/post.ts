// /blog/firebase-functions-node-20-decommissioned/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-11-09',
  updated: '2026-11-09',
  texts: {
    en: {
      title: 'Node.js 20 is decommissioned on Cloud Functions for Firebase: move to 24 or 22',
      description:
        'Since October 30, 2026, Firebase can’t deploy functions on Node.js 20. The one line to change, why 2nd gen goes to 24 and 1st gen to 22, the SDK versions to check, and what happens to functions you leave alone.',
    },
    es: {
      title: 'Node.js 20 retirado en Cloud Functions for Firebase: pasa a Node.js 24 o 22',
      description:
        'Desde el 30 de octubre de 2026 no se pueden desplegar funciones en Node.js 20. Qué línea cambiar, por qué 24 en la 2.ª gen. y 22 en la 1.ª, qué versiones de los SDK revisar y qué pasa con las funciones que no toques.',
    },
    pt: {
      title: 'Node.js 20 desativado no Cloud Functions for Firebase: passe para o 24 ou o 22',
      description:
        'Desde 30 de outubro de 2026, não dá mais para implantar funções no Node.js 20. A linha a mudar, por que 24 na 2ª geração e 22 na 1ª, as versões dos SDKs a conferir e o que acontece com as funções que ficarem como estão.',
    },
    ja: {
      title: 'Cloud Functions for Firebase の Node.js 20 廃止: Node.js 24・22 に上げる方法',
      description:
        '2026 年 10 月 30 日から、Node.js 20 では関数をデプロイできなくなりました。変更する 1 行、第 2 世代は 24・第 1 世代は 22 を選ぶ理由、あわせて確認する SDK のバージョン、そのままにした関数に起きることをまとめました。',
    },
    ko: {
      title: 'Cloud Functions for Firebase Node.js 20 종료: Node.js 24·22로 올리는 법',
      description:
        '2026년 10월 30일부터 Node.js 20으로는 함수를 배포할 수 없습니다. 바꿀 한 줄, 2세대는 24·1세대는 22를 고르는 이유, 같이 확인할 SDK 버전, 그대로 둔 함수에 생기는 일을 정리했습니다.',
    },
    fr: {
      title: 'Node.js 20 mis hors service sur Cloud Functions for Firebase : passez à 24 ou 22',
      description:
        'Depuis le 30 octobre 2026, vous ne pouvez plus déployer de fonctions sur Node.js 20. La ligne à changer, pourquoi 24 en 2e génération et 22 en 1re, les versions des SDK à vérifier et le sort des fonctions inchangées.',
    },
    de: {
      title: 'Node.js 20 in Cloud Functions for Firebase außer Betrieb: zu 24 oder 22 wechseln',
      description:
        'Seit dem 30. Oktober 2026 nimmt Firebase keine Funktionen mit Node.js 20 mehr an. Die zu ändernde Zeile, warum 24 für die 2. und 22 für die 1. Generation, die zu prüfenden SDK-Versionen und was unveränderten Funktionen droht.',
    },
    zh: {
      title: 'Cloud Functions for Firebase 的 Node.js 20 已停用：升级到 Node.js 24 或 22',
      description:
        '自 2026 年 10 月 30 日起，无法再用 Node.js 20 部署函数。本文整理了要改的那一行、为什么第 2 代选 24 而第 1 代选 22、需要一并确认的 SDK 版本，以及放着不管的函数会怎样。',
    },
    'zh-TW': {
      title: 'Cloud Functions for Firebase 的 Node.js 20 已停用：升級到 Node.js 24 或 22',
      description:
        '自 2026 年 10 月 30 日起，無法再用 Node.js 20 部署函式。本文整理了要改的那一行、為什麼第 2 代選 24 而第 1 代選 22、需要一併確認的 SDK 版本，以及放著不管的函式會怎樣。',
    },
  },
};
