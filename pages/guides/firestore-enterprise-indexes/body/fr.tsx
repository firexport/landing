import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// French. Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console controls are
// named in French with the English name in parentheses, as in the Enterprise vs Standard post. "Scan" is "analyser",
// as in Google's French docs (documents analysés).
export default function Body() {
  return (
    <>
      <h1>Gestion des index Firestore Enterprise : retenez seulement ceci</h1>

      <p className="lead">
        Firestore Enterprise exécute une requête même quand aucun index ne lui correspond. Il analyse toute la collection et
        vous facture ce qu’il a analysé. Un index manquant ne provoque donc aucune erreur : il ne se voit qu’au coût et à
        la latence, et pas du tout pendant que vous développez avec quelques documents.{' '}
        <strong>
          Confiez la création des index de vos requêtes à un agent d’IA ; votre rôle est de trouver ce qu’il a manqué grâce
          aux deux méthodes ci-dessous, puis de le lui confier.
        </strong>
      </p>

      <p>
        Les lectures sont facturées une unité par tranche de 4 Kio lus ; sans index, la facture suit donc la taille de la
        collection. Une requête qui trouve un document de 2 Kio parmi 100 000 coûte 2 unités avec un index et 50 000 sans (
        <Ext href={SRC.queryPricing}>exemples de tarification des requêtes</Ext>).
      </p>

      <Updated date={guide.updated}>Firexport, l’extension citée dans ce guide, est la nôtre. Vous pouvez faire la même chose sans elle.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Quand une requête est lente ou coûteuse',
            what: 'Confiez-la à l’IA pour qu’elle trouve la cause avec Query Explain et la corrige.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: 'Pour repérer à l’avance les requêtes à risque',
            what: 'Exportez les données de Query Insights et confiez-les à l’IA pour qu’elle améliore ces requêtes.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. Faites corriger par l’IA les requêtes lentes ou coûteuses avec Query Explain</h2>

      <p>
        Un agent d’IA exécute lui-même Query Explain avec une bibliothèque cliente serveur : il suffit de lui dire quelle
        requête est lente ou coûteuse (<Ext href={SRC.explain}>Query Explain</Ext>,{' '}
        <Ext href={SRC.optimize}>Optimiser les performances des requêtes</Ext>).
      </p>

      <p>
        Pour regarder vous-même, exécutez les mêmes conditions dans l’éditeur de requêtes (Query Editor) de l’onglet Données
        (Data) de Firestore dans la console, puis ouvrez l’onglet Query Explain. Si le bas de l’arbre d’exécution est un{' '}
        <code>TableScan</code>, tout a été analysé sans index. La console exécute réellement la requête : vous en payez le
        coût. Avec Firexport, le résultat s’affiche sous forme de carte avec les unités de lecture, la latence et l’arbre
        d’exécution.
      </p>

      <h2 id="query-insights">2. Exportez Query Insights pour que l’IA repère à l’avance les requêtes à risque</h2>

      <p>
        Query Explain ne regarde que la requête choisie, mais l’onglet Query Insights de Firestore dans la console regroupe
        par forme les requêtes réellement exécutées et affiche, sur 30 jours au plus, le nombre d’exécutions de chacune et
        sa moyenne de résultats renvoyés, de documents analysés et d’entrées d’index analysées (
        <Ext href={SRC.insights}>Query Insights</Ext>). L’IA choisit les requêtes qui analysent bien plus qu’elles ne
        renvoient et ajoute les index nécessaires.
      </p>

      <p>
        Query Insights n’a pas d’API documentée : un agent ne peut pas le lire lui-même, et la vérification commence quand
        quelqu’un lui transmet les données. Copier le tableau de la console fonctionne aussi.
      </p>

      <p>
        Firexport ajoute un bouton Exporter à droite du sélecteur de période de Query Insights, qui enregistre les 100
        premières requêtes en CSV ou JSON, avec les valeurs non arrondies et un échantillon de chaque requête. Il ne lit
        rien dans votre base de données. Utilisez-le pour garder les données au-delà de 30 jours, comparer avant et après
        un changement d’index ou les transmettre à un agent d’IA. Firexport est gratuit dans un projet, le projet actif,
        et fonctionne dans tous les projets avec Pro.
      </p>

      <InstallCta slug={guide.slug}>Exportez Query Insights en CSV ou JSON et transmettez-le à votre agent d’IA.</InstallCta>

      <p>
        Query Insights affiche aussi des recommandations d’index. Ouvrez-en une depuis la ligne de la requête et
        enregistrez-la : l’index est aussitôt créé dans la base de données. Les recommandations sont générées
        périodiquement à partir des requêtes passées et ne proposent que de nouveaux index composites. Elles ne suggèrent
        jamais de modifier ou de supprimer un index existant.
      </p>

      <p>
        Query Insights ne montre quelque chose que si quelqu’un l’ouvre. Créez une règle d’alerte Cloud Monitoring pour être
        prévenu quand l’analyse augmente brusquement, sur les unités de lecture facturées (
        <code>firestore.googleapis.com/api/billable_read_units</code>) ou sur les documents analysés par requête (
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>) (
        <Ext href={SRC.metrics}>liste des métriques</Ext>). Vous pouvez aussi demander à l’IA de créer la règle d’alerte.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">Sources</h2>

      <p>Vérifié le 2026-11-20. Les pages Enterprise ont toutes été mises à jour le 2026-11-18.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>Présentation des index</Ext> : pas d’index automatiques
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>,{' '}
          <Ext href={SRC.optimize}>Optimiser les performances des requêtes</Ext> : l’arbre d’exécution, TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext> : les colonnes, la conservation de 30 jours, les recommandations
          d’index et leurs limites
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>Exemples de tarification</Ext>,{' '}
          <Ext href={SRC.queryPricing}>exemples de tarification des requêtes</Ext>, <Ext href={SRC.quotas}>quotas</Ext> :
          unités de lecture, coût de Query Explain, 128 Mio
        </li>
        <li>
          <Ext href={SRC.metrics}>Métriques Cloud Monitoring</Ext> : <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Mesure de Firexport (2026-09-24) : l’éditeur de requêtes de la console s’exécute toujours en mode analyze</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'Que se passe-t-il si vous interrogez Firestore Enterprise sans index ?',
    answer:
      'La requête s’exécute sans erreur. Elle analyse toute la collection (un TableScan), les unités de lecture sont facturées selon les octets analysés et le tri se fait en mémoire, avec une limite de 128 Mio par requête.',
  },
  {
    question: 'Firestore Enterprise crée-t-il automatiquement des index à champ unique ?',
    answer:
      'Non. Il ne crée aucun index. Même une requête avec un seul orderBy a besoin de son propre index pour éviter une analyse complète.',
  },
  {
    question: 'Comment vérifier qu’une requête utilise un index ?',
    answer:
      'Regardez le nœud du bas de l’arbre d’exécution dans Query Explain. Un TableScan signifie qu’aucun index n’a été utilisé ; quand un index est utilisé, le nœud affiche son ID et ses champs.',
  },
  {
    question: 'Les recommandations d’index de Query Insights s’appliquent-elles automatiquement ?',
    answer: 'Non. L’index n’est créé que lorsque vous ouvrez la recommandation et l’enregistrez.',
  },
];
