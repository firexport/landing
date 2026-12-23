// /blog/firebase-vs-supabase/ (components/blog/post.ts has what each field does). The title carries the year the
// comparison is for; the slug doesn't, so the URL survives the next update.

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'ko',
  published: '2026-11-11',
  updated: '2026-11-11',
  texts: {
    en: {
      title: 'Firebase vs Supabase 2027: Supabase is the popular pick, but Firebase is still pretty good',
      description:
        'Supabase is the popular pick for new projects. But with SQL Connect and Firestore Enterprise, Firebase now has SQL and search, and it still has the edge for mobile apps and small projects. Surveys, downloads, features, pricing and weak spots, compared with sources.',
    },
    es: {
      title: 'Firebase vs Supabase 2027: Supabase es la opción popular, pero Firebase sigue estando bastante bien',
      description:
        'Supabase es la opción popular para los proyectos nuevos. Aun así, Firebase ya tiene SQL y búsqueda con SQL Connect y Firestore Enterprise, y sigue llevando ventaja en apps móviles y proyectos pequeños. Comparamos encuestas, descargas, funciones, precios y puntos débiles, con fuentes.',
    },
    pt: {
      title: 'Firebase vs Supabase 2027: o Supabase é o favorito, mas o Firebase ainda é bem bom',
      description:
        'Em projetos novos, o Supabase é o favorito. Ainda assim, o Firebase ganhou SQL e busca com o SQL Connect e o Firestore Enterprise, e continua levando vantagem em apps mobile e projetos pequenos. Comparamos pesquisas, downloads, recursos, preços e pontos fracos, com fontes.',
    },
    ja: {
      title: 'Firebase vs Supabase 2027: 主流は Supabase だが、Firebase もなかなか良い',
      description:
        '新しいプロジェクトの主流は Supabase です。それでも Firebase は SQL Connect と Firestore Enterprise で SQL と検索をそろえ、モバイル アプリと小さなプロジェクトでは今も有利です。調査、ダウンロード数、機能、料金、弱点を出典付きで比較しました。',
    },
    ko: {
      title: 'Firebase vs Supabase 2027: 대세는 Supabase지만 Firebase도 꽤 괜찮습니다',
      description:
        '새 프로젝트의 대세는 Supabase입니다. 그래도 Firebase는 SQL Connect와 Firestore Enterprise로 SQL과 검색을 갖췄고, 모바일 앱과 작은 프로젝트에서는 여전히 유리합니다. 설문, 다운로드, 기능, 요금, 약점을 출처를 달아 비교했습니다.',
    },
    fr: {
      title: 'Firebase vs Supabase 2027 : Supabase a la cote, mais Firebase reste un bon choix',
      description:
        'Supabase a la cote pour les nouveaux projets. Firebase propose pourtant désormais SQL et recherche avec SQL Connect et Firestore Enterprise, et garde l’avantage pour les applis mobiles et les petits projets. Sondages, téléchargements, fonctionnalités, prix et points faibles comparés, sources à l’appui.',
    },
    de: {
      title: 'Firebase vs Supabase 2027: Supabase liegt im Trend, Firebase ist trotzdem ziemlich gut',
      description:
        'Bei neuen Projekten liegt Supabase im Trend. Firebase hat mit SQL Connect und Firestore Enterprise aber SQL und Suche nachgerüstet und ist bei mobilen Apps und kleinen Projekten weiterhin im Vorteil. Umfragen, Downloads, Funktionen, Preise und Schwächen im Vergleich, mit Quellen.',
    },
    zh: {
      title: 'Firebase vs Supabase 2027：Supabase 是主流，但 Firebase 也相当不错',
      description:
        '新项目的主流是 Supabase。不过 Firebase 已借助 SQL Connect 和 Firestore Enterprise 补齐了 SQL 和搜索，在移动应用和小项目上仍然占优。本文从调查、下载量、功能、价格和短板几方面对比两者，并附上资料来源。',
    },
    'zh-TW': {
      title: 'Firebase vs Supabase 2027：主流是 Supabase，但 Firebase 也相當不錯',
      description:
        '新專案的主流是 Supabase。不過 Firebase 已透過 SQL Connect 和 Firestore Enterprise 補齊 SQL 與搜尋，在行動應用程式和小型專案上仍然佔優勢。本文比較調查、下載量、功能、費用和弱點，並附上資料來源。',
    },
  },
};
