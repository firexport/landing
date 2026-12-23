// The guide in every language (components/guides/guide.ts). A language is translated when it has an entry
// here and a body file: add both, and the sitemap lists it (scripts/sitemap.mjs).
//
// It answers the searches about indexes on a Firestore Enterprise database ("firestore enterprise index", "firestore
// query without index", "firestore table scan", "firestore query insights index recommendations"). Korean is the
// original (body/ko.tsx); the other eight say the same.

import type { GuideBodyLoaders, GuideTexts } from '@/components/guides/guide';

export { guide } from './shared';

export const texts: GuideTexts = {
  en: {
    title: 'Firestore Enterprise Index Management: Just Remember This',
    description:
      'Firestore Enterprise runs queries without an index by scanning the whole collection, so a missing index shows up only as cost and latency. Let an AI agent write the indexes, and catch what it misses with Query Explain and Query Insights.',
  },
  es: {
    title: 'Gestión de índices en Firestore Enterprise: solo recuerda esto',
    description:
      'Firestore Enterprise ejecuta consultas sin índice escaneando la colección entera, así que un índice que falta solo se nota en el costo y la latencia. Deja los índices a un agente de IA y encuentra lo que se le escapa con Query Explain y Query Insights.',
  },
  pt: {
    title: 'Gerenciamento de índices no Firestore Enterprise: só lembre disto',
    description:
      'O Firestore Enterprise executa consultas sem índice escaneando a coleção inteira, então um índice que falta aparece só como custo e latência. Deixe os índices com um agente de IA e encontre o que ele deixa passar com o Query Explain e o Query Insights.',
  },
  ja: {
    title: 'Firestore Enterprise のインデックス管理、これだけ覚えておきましょう',
    description:
      'Firestore Enterprise はインデックスがなくてもコレクション全体をスキャンしてクエリを実行するため、足りないインデックスはエラーにならず料金と遅延にだけ表れます。インデックスは AI エージェントに任せ、見落としは Query Explain と Query Insights で見つけて任せ直しましょう。',
  },
  ko: {
    title: 'Firestore Enterprise 인덱스 관리, 이것만 기억하세요',
    description:
      'Firestore Enterprise는 인덱스가 없어도 컬렉션 전체를 스캔해 쿼리를 실행하므로, 빠진 인덱스가 에러 없이 요금과 지연으로만 드러납니다. 인덱스는 AI 에이전트에게 맡기고, 놓친 것은 Query Explain과 Query Insights로 찾아 다시 맡기세요.',
  },
  fr: {
    title: 'Gestion des index Firestore Enterprise : retenez seulement ceci',
    description:
      'Firestore Enterprise exécute les requêtes sans index en analysant toute la collection : un index manquant ne se voit qu’au coût et à la latence. Confiez les index à un agent d’IA et trouvez ce qu’il manque avec Query Explain et Query Insights.',
  },
  de: {
    title: 'Firestore-Enterprise-Indizes verwalten: Merken Sie sich nur das',
    description:
      'Firestore Enterprise führt Abfragen ohne Index aus, indem es die ganze Sammlung scannt – ein fehlender Index zeigt sich nur in Kosten und Latenz. Überlassen Sie die Indizes einem KI-Agenten und finden Sie mit Query Explain und Query Insights, was er übersieht.',
  },
  zh: {
    title: 'Firestore Enterprise 索引管理，记住这些就够了',
    description:
      'Firestore Enterprise 没有索引也会扫描整个集合来执行查询，所以缺少的索引不会报错，只会体现在费用和延迟上。把索引交给 AI 代理，用 Query Explain 和 Query Insights 找出它漏掉的部分再交给它。',
  },
  'zh-TW': {
    title: 'Firestore Enterprise 索引管理，記住這些就夠了',
    description:
      'Firestore Enterprise 沒有索引也會掃描整個集合來執行查詢，所以缺少的索引不會報錯，只會反映在費用和延遲上。把索引交給 AI 代理程式，用 Query Explain 和 Query Insights 找出它漏掉的部分再交給它。',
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
