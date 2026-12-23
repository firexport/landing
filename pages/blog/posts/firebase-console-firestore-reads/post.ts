// /blog/firebase-console-firestore-reads/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-12-11',
  updated: '2026-12-12',
  texts: {
    en: {
      title: 'Firestore reads in the Firebase console: the Panel view reads every document twice',
      description:
        'Looking at data in the Firebase console costs billed Firestore reads. What the Panel view, the Query builder and an open tab each cost, where the Usage tab differs from the bill, and how to read less, from our own measurements.',
    },
    es: {
      title: 'Lecturas de Firestore en la consola de Firebase: la vista de panel lee cada documento dos veces',
      description:
        'Ver datos en la consola de Firebase también genera lecturas de Firestore, que se cobran. Medimos cuántas hacen la vista de panel, el compilador de consultas y las pestañas abiertas, en qué difiere la pestaña Uso de la facturación y cómo reducirlas.',
    },
    pt: {
      title: 'Leituras do Firestore no console do Firebase: a visualização em painel lê cada documento duas vezes',
      description:
        'Ver dados no console do Firebase também gera leituras do Firestore, que são cobradas. Medimos quantas leituras fazem a visualização em painel, o criador de consultas e as guias abertas, onde a guia Uso difere do faturamento e como reduzi-las.',
    },
    ja: {
      title: 'Firebase コンソールの Firestore 読み取り: パネルビューはドキュメントごとに 2 回読み取ります',
      description:
        'Firebase コンソールでデータを見るのも、課金される Firestore の読み取りです。パネルビュー・クエリビルダー・開いたままのタブがそれぞれ何回読み取るか、使用状況タブが請求と食い違う点、減らす方法を実測をもとにまとめました。',
    },
    ko: {
      title: 'Firebase 콘솔의 Firestore 읽기: 패널 뷰는 문서마다 두 번 읽습니다',
      description:
        'Firebase 콘솔에서 데이터를 보는 것도 과금되는 Firestore 읽기입니다. 패널 뷰·쿼리 빌더·열어 둔 탭이 각각 몇 번 읽는지, 사용량 탭이 청구와 다른 곳, 줄이는 법을 실측으로 정리했습니다.',
    },
    fr: {
      title: 'Lectures Firestore dans la console Firebase : la vue en panneau lit chaque document deux fois',
      description:
        'Consulter des données dans la console Firebase coûte aussi des lectures Firestore. Ce que lisent la vue en panneau, le générateur de requêtes et les onglets ouverts, où l’onglet Utilisation diffère de la facture et comment les réduire, mesures à l’appui.',
    },
    de: {
      title: 'Firestore-Lesevorgänge in der Firebase Console: Die Bereichsansicht liest jedes Dokument zweimal',
      description:
        'Auch wer in der Firebase Console nur Daten ansieht, zahlt für Firestore-Lesevorgänge. Wie oft Bereichsansicht, Abfrage-Builder und offene Tabs lesen, wo der Tab „Nutzung“ von der Abrechnung abweicht und wie Sie sparen, mit eigenen Messungen.',
    },
    zh: {
      title: 'Firebase 控制台的 Firestore 读取：面板视图对每个文档读取两次',
      description:
        '在 Firebase 控制台中查看数据，也会产生计费的 Firestore 读取。本文根据实测，整理了面板视图、查询构建器和打开的标签页各读取多少次、用量标签页与计费的不同之处，以及减少读取的方法。',
    },
    'zh-TW': {
      title: 'Firebase 控制台的 Firestore 讀取：面板檢視每份文件都讀取兩次',
      description:
        '在 Firebase 控制台查看資料，也會產生計費的 Firestore 讀取。本文依實測整理了面板檢視、查詢建構工具和開著的分頁各讀取幾次、用量分頁與計費的不同之處，以及減少讀取的方法。',
    },
  },
};
