// /blog/firebase-app-check-errors/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-11-09',
  updated: '2026-11-09',
  texts: {
    en: {
      title: 'Firebase App Check errors: fix 403s, “App attestation failed” and invalid tokens',
      description:
        'Every App Check error fails at one of two steps: getting a token or using it. How to tell which from the message, the debug token for emulators and localhost, the values that must match on Android, Apple and web, and AI Logic’s enforcement since November 2, 2026.',
    },
    es: {
      title: 'Errores de Firebase App Check: soluciona 403, “App attestation failed” y tokens no válidos',
      description:
        'App Check falla al obtener el token o al usarlo. Cómo saber cuál por el mensaje, el token de depuración para emuladores y localhost, los valores por plataforma y la aplicación forzosa en AI Logic desde el 2 de noviembre de 2026.',
    },
    pt: {
      title: 'Erros do Firebase App Check: corrija 403, “App attestation failed” e tokens inválidos',
      description:
        'O App Check falha ao obter o token ou ao usá-lo. Como saber qual pela mensagem, o token de depuração para emuladores e localhost, os valores por plataforma e a aplicação automática no AI Logic desde 2 de novembro de 2026.',
    },
    ja: {
      title: 'Firebase App Check のエラー解決: 403、App attestation failed、無効なトークン',
      description:
        'App Check のエラーは、トークンを受け取る段階か使う段階のどちらかで起きます。メッセージでどちらかを見分ける方法、エミュレータや localhost 用のデバッグ トークン、Android・Apple・ウェブで合わせるべき値、2026 年 11 月 2 日に始まった AI Logic での App Check の自動適用をまとめました。',
    },
    ko: {
      title: 'Firebase App Check 오류 해결: 403, App attestation failed, 무효한 토큰',
      description:
        'App Check 오류는 토큰을 받는 단계나 쓰는 단계 중 한 곳에서 납니다. 메시지로 어느 쪽인지 가리는 법, 에뮬레이터·localhost용 디버그 토큰, Android·Apple·웹에서 맞춰야 할 값, 2026년 11월 2일부터 시작된 AI Logic 자동 강제를 정리했습니다.',
    },
    fr: {
      title: 'Erreurs Firebase App Check : corriger 403, « App attestation failed » et jetons non valides',
      description:
        'App Check échoue à l’obtention du jeton ou à son usage. Comment savoir où d’après le message, le jeton de débogage pour émulateurs et localhost, les valeurs par plateforme et App Check imposé à AI Logic depuis le 2 novembre 2026.',
    },
    de: {
      title: 'Firebase App Check-Fehler beheben: 403, „App attestation failed“ und ungültige Tokens',
      description:
        'App Check scheitert beim Abrufen oder Verwenden des Tokens. Wie Sie das an der Meldung erkennen, das Debug-Token für Emulatoren und localhost, die Werte je Plattform und die Erzwingung für AI Logic seit dem 2. November 2026.',
    },
    zh: {
      title: 'Firebase App Check 错误排查：403、App attestation failed、无效令牌',
      description:
        'App Check 错误不是出在获取令牌的步骤，就是出在使用令牌的步骤。本文整理了如何根据消息分辨是哪一步、模拟器和 localhost 用的调试令牌、各平台（Android、Apple、Web）必须匹配的值，以及 2026 年 11 月 2 日开始的 AI Logic 自动强制执行。',
    },
    'zh-TW': {
      title: 'Firebase App Check 錯誤排解：403、App attestation failed、無效權杖',
      description:
        'App Check 錯誤不是出在取得權杖的步驟，就是出在使用權杖的步驟。本文整理了如何從訊息分辨是哪一步、模擬器和 localhost 用的偵錯權杖、各平台（Android、Apple、Web）必須相符的值，以及 2026 年 11 月 2 日開始的 AI Logic 自動強制執行。',
    },
  },
};
