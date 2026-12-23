// /blog/google-sign-in-error-10-28444/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-11-09',
  updated: '2026-11-09',
  texts: {
    en: {
      title: 'Fix Google Sign-In error 10 and 28444 (Developer console is not set up correctly)',
      description:
        'ApiException 10 from the old Google Sign-In and [28444] from Credential Manager mean the same thing: the package name, the signing SHA-1 or the Web client ID doesn’t match your project. Which SHA-1 each build needs, what serverClientId takes, and what changed with Credential Manager.',
    },
    es: {
      title: 'Soluciona los errores 10 y 28444 de Google Sign-In: Developer console is not set up correctly',
      description:
        'ApiException 10 del antiguo Google Sign-In y [28444] de Credential Manager indican lo mismo: el nombre de paquete, el SHA-1 de firma o el ID de cliente web no coincide. Qué SHA-1 registrar, qué va en serverClientId y qué cambió.',
    },
    pt: {
      title: 'Corrija os erros 10 e 28444 do Google Sign-In: Developer console is not set up correctly',
      description:
        'ApiException 10 do antigo Google Sign-In e [28444] do Credential Manager indicam o mesmo: nome do pacote, SHA-1 de assinatura ou ID do cliente da Web não confere. Qual SHA-1 registrar, o que vai no serverClientId e o que mudou.',
    },
    ja: {
      title: 'Google ログインのエラー 10 と 28444 を解決する: Developer console is not set up correctly',
      description:
        '旧 Google ログインの ApiException 10 と Credential Manager の [28444] は同じ意味で、パッケージ名、署名の SHA-1、ウェブ クライアント ID のどれかがプロジェクトと一致していません。ビルドごとに登録する SHA-1、serverClientId に渡す値、Credential Manager への移行で変わった点をまとめました。',
    },
    ko: {
      title: 'Google 로그인 오류 10과 28444 해결: Developer console is not set up correctly',
      description:
        '옛 Google 로그인의 ApiException 10과 Credential Manager의 [28444]는 같은 뜻입니다. 패키지 이름, 서명 SHA-1, 웹 클라이언트 ID 중 하나가 프로젝트와 맞지 않습니다. 빌드별로 등록할 SHA-1, serverClientId에 넣을 값, Credential Manager로 옮기며 바뀐 점을 정리했습니다.',
    },
    fr: {
      title: 'Corrigez les erreurs 10 et 28444 de Google Sign-In : Developer console is not set up correctly',
      description:
        'ApiException 10 de l’ancien Google Sign-In et [28444] de Credential Manager ont le même sens : nom de package, SHA-1 de signature ou ID client Web incorrect. Quel SHA-1 enregistrer, que mettre dans serverClientId, ce qui change.',
    },
    de: {
      title: 'Fehler 10 und 28444 bei Google Sign-In beheben: Developer console is not set up correctly',
      description:
        'ApiException 10 aus dem alten Google Sign-In und [28444] aus dem Credential Manager bedeuten dasselbe: Paketname, Signatur-SHA-1 oder Webclient-ID passt nicht. SHA-1 je Build, der Wert für serverClientId und was sich ändert.',
    },
    zh: {
      title: '解决 Google 登录错误 10 和 28444：Developer console is not set up correctly',
      description:
        '旧版 Google 登录的 ApiException 10 与 Credential Manager 的 [28444] 含义相同：软件包名称、签名 SHA-1 或 Web 客户端 ID 与项目不一致。本文整理了每个 build 要注册的 SHA-1、serverClientId 该填的值，以及迁移到 Credential Manager 后的变化。',
    },
    'zh-TW': {
      title: '解決 Google 登入錯誤 10 和 28444：Developer console is not set up correctly',
      description:
        '舊版 Google 登入的 ApiException 10 與 Credential Manager 的 [28444] 意思相同：套件名稱、簽署 SHA-1 或網頁用戶端 ID 與專案不符。本文整理了各版本要註冊的 SHA-1、serverClientId 該填的值，以及遷移到 Credential Manager 後的變化。',
    },
  },
};
