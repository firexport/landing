// /blog/firebase-remote-config-pricing/ (components/blog/post.ts has what each field does).

import type { BlogPost } from '@/components/blog/post';

export const post: BlogPost = {
  lang: 'en',
  published: '2026-11-06',
  updated: '2026-11-06',
  texts: {
    en: {
      title: 'Firebase Remote Config pricing: what your app will pay',
      description:
        'Remote Config now charges per fetch above 100,000 a day. When the change reaches your project, what your app will pay, and the code that multiplies fetches.',
    },
    es: {
      title: 'Precios de Firebase Remote Config: cuánto pagará tu app',
      description:
        'Remote Config ahora cobra por fetch por encima de 100.000 al día. Cuándo llega a tu proyecto, cuánto pagará tu app y el código que multiplica los fetches.',
    },
    pt: {
      title: 'Preço do Firebase Remote Config: quanto seu app vai pagar',
      description:
        'O Remote Config agora cobra por fetch acima de 100.000 por dia. Quando isso chega ao seu projeto, quanto seu app vai pagar e o código que multiplica fetches.',
    },
    ja: {
      title: 'Firebase Remote Config の有料化: 新しい料金とアプリの費用',
      description:
        'Remote Config は 1 日 100,000 回を超えるフェッチが課金対象になりました。プロジェクトへの適用時期、アプリが払う金額、フェッチを増やすコードを解説します。',
    },
    ko: {
      title: 'Firebase Remote Config 요금 정리: 내 앱은 얼마를 낼까',
      description:
        'Remote Config가 하루 10만 건을 넘는 fetch부터 과금됩니다. 내 프로젝트에 적용되는 날짜, 앱 규모별 비용, fetch를 늘리는 코드와 줄이는 법을 정리했습니다.',
    },
    fr: {
      title: 'Tarifs de Firebase Remote Config : ce que vous paierez',
      description:
        'Remote Config facture désormais au-delà de 100 000 fetchs par jour. Quand cela touche votre projet, ce que vous paierez et le code qui multiplie les fetchs.',
    },
    de: {
      title: 'Preise für Firebase Remote Config: Was Ihre App zahlen wird',
      description:
        'Remote Config kostet jetzt pro Fetch über 100.000 am Tag. Ab wann das für Ihr Projekt gilt, was Ihre App zahlt und welcher Code die Fetches vervielfacht.',
    },
    zh: {
      title: 'Firebase Remote Config 新收费：你的应用要付多少钱',
      description:
        'Remote Config 现在对每天超过 100,000 次的 fetch 按次收费。新价格何时轮到你的项目、应用要付多少钱，以及哪些代码让 fetch 成倍增加。',
    },
    'zh-TW': {
      title: 'Firebase Remote Config 新收費：應用程式要付多少錢',
      description:
        'Remote Config 現在對每天超過 100,000 次的 fetch 按次收費。新計價何時套用到你的專案、應用程式要付多少錢，以及哪些程式碼讓 fetch 倍增。',
    },
  },
};
