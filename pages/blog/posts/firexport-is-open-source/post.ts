// /blog/firexport-is-open-source/ (components/blog/post.ts has what each field does). The extension's news links here in
// the reader's language (its utils/news.ts), so the slug must not change.

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-12-24',
  updated: '2026-12-24',
  texts: {
    en: {
      title: 'Firexport is now open source',
      description:
        'The code of the Firexport extension is on GitHub under the GPL-3.0. What is public, what stays the same for Free and Pro, and where to send bugs, ideas and questions from now on.',
    },
    es: {
      title: 'Firexport ahora es de código abierto',
      description:
        'El código de la extensión Firexport está en GitHub con la licencia GPL-3.0. Qué es público, qué sigue igual en Free y Pro, y dónde enviar errores, ideas y preguntas a partir de ahora.',
    },
    pt: {
      title: 'O Firexport agora é de código aberto',
      description:
        'O código da extensão Firexport está no GitHub sob a licença GPL-3.0. O que é público, o que continua igual no Free e no Pro e para onde enviar bugs, ideias e dúvidas a partir de agora.',
    },
    ja: {
      title: 'Firexport がオープンソースになりました',
      description:
        'Firexport 拡張機能のコードを GPL-3.0 で GitHub に公開しました。公開した内容、Free と Pro で変わらないこと、これからのバグ報告・アイデア・質問の送り先をまとめました。',
    },
    ko: {
      title: 'Firexport가 오픈소스가 됐습니다',
      description:
        'Firexport 익스텐션의 코드를 GPL-3.0으로 GitHub에 공개했습니다. 무엇이 공개됐는지, Free와 Pro에서 그대로인 것, 앞으로 버그·아이디어·질문을 남길 곳을 정리했습니다.',
    },
    fr: {
      title: 'Firexport est désormais open source',
      description:
        'Le code de l’extension Firexport est sur GitHub sous licence GPL-3.0. Ce qui est public, ce qui ne change pas pour Free et Pro, et où envoyer bugs, idées et questions à partir de maintenant.',
    },
    de: {
      title: 'Firexport ist jetzt Open Source',
      description:
        'Der Code der Firexport-Erweiterung steht unter der GPL-3.0 auf GitHub. Was öffentlich ist, was bei Free und Pro gleich bleibt und wohin Fehler, Ideen und Fragen ab jetzt gehören.',
    },
    zh: {
      title: 'Firexport 现已开源',
      description:
        'Firexport 扩展程序的代码已以 GPL-3.0 许可证公开在 GitHub 上。本文介绍公开了哪些内容、Free 和 Pro 有哪些不变，以及今后在哪里提交错误、建议和问题。',
    },
    'zh-TW': {
      title: 'Firexport 現已開源',
      description:
        'Firexport 擴充功能的程式碼已以 GPL-3.0 授權公開在 GitHub 上。本文介紹公開了哪些內容、Free 和 Pro 有哪些不變，以及今後在哪裡回報錯誤、提出建議和提問。',
    },
  },
};
