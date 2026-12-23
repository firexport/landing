// /blog/firestore-enterprise-vs-standard/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-11-07',
  updated: '2026-12-11',
  texts: {
    en: {
      title: 'Firestore Enterprise vs Standard: start new apps on Enterprise',
      description:
        'Start new Firestore databases on the Enterprise edition: your code runs unchanged, indexed reads cost less, and the edition can’t be changed later. What you must handle yourself, and when Standard still wins.',
    },
    es: {
      title: 'Firestore Enterprise vs Standard: empieza las apps nuevas en Enterprise',
      description:
        'Crea las bases de datos nuevas de Firestore en la edición Enterprise: tu código funciona igual, las lecturas con índice cuestan menos y la edición no se puede cambiar después. Lo que te toca cuidar y cuándo conviene Standard.',
    },
    pt: {
      title: 'Firestore Enterprise vs Standard: comece apps novos no Enterprise',
      description:
        'Crie os novos bancos de dados do Firestore na edição Enterprise: seu código funciona igual, leituras com índice custam menos e a edição não pode ser trocada depois. O que fica por sua conta e quando o Standard ainda vale mais.',
    },
    ja: {
      title: 'Firestore Enterprise と Standard: 新しいアプリは Enterprise で始めよう',
      description:
        '新しい Firestore データベースは Enterprise エディションで作るのがおすすめです。同じコードがそのまま動き、インデックスを使う読み取りは安く、エディションはあとから変えられないからです。自分で管理すべきことと、Standard がまだ向いているケースをまとめました。',
    },
    ko: {
      title: 'Firestore Enterprise vs Standard: 새 앱은 Enterprise로 시작하세요',
      description:
        '새 Firestore 데이터베이스는 Enterprise 에디션으로 만드는 편이 낫습니다. 같은 코드가 그대로 돌고, 인덱스를 건 쿼리는 더 싸고, 에디션은 나중에 바꿀 수 없기 때문입니다. 대신 챙겨야 할 인덱스와 클라이언트 접근, Standard가 여전히 나은 경우를 정리했습니다.',
    },
    fr: {
      title: 'Firestore Enterprise ou Standard : démarrez vos nouvelles applis sur Enterprise',
      description:
        'Créez vos nouvelles bases Firestore en édition Enterprise : votre code tourne tel quel, les lectures indexées coûtent moins cher et l’édition ne se change plus ensuite. Ce qui reste à votre charge, et quand Standard l’emporte encore.',
    },
    de: {
      title: 'Firestore Enterprise vs. Standard: Neue Apps mit Enterprise starten',
      description:
        'Neue Firestore-Datenbanken legen Sie besser in der Enterprise-Edition an: Ihr Code läuft unverändert, Lesevorgänge mit Index kosten weniger, und die Edition lässt sich später nicht ändern. Was Sie selbst übernehmen und wann Standard besser bleibt.',
    },
    zh: {
      title: 'Firestore Enterprise 与 Standard：新应用请从 Enterprise 开始',
      description:
        '新建的 Firestore 数据库更适合选 Enterprise 版：原有代码照常运行，有索引的读取更便宜，而且版本创建后无法更改。还整理了需要自己负责的事项，以及 Standard 仍然更合适的情况。',
    },
    'zh-TW': {
      title: 'Firestore Enterprise 與 Standard：新應用程式請從 Enterprise 開始',
      description:
        '新建立的 Firestore 資料庫更適合選 Enterprise 版：原有程式碼照常運作，有索引的讀取更便宜，而且版本建立後無法變更。也整理了需要自己負責的事項，以及 Standard 仍然比較合適的情況。',
    },
  },
};
