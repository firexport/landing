import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// French. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// Console control names are in French with the English name in parentheses (the console language follows the account
// and can be English). Written to keep readers from getting confused rather than to tell them more. Sources: the comment
// at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>Un export Firestore bien plus simple que la méthode officielle</h1>

      <p className="lead">
        Pour sauvegarder et restaurer, utilisez la méthode officielle (export géré). Si vous avez besoin d’un fichier CSV
        ou JSON, Firexport est bien plus simple. Il suffit jusqu’à 50&nbsp;000 documents&nbsp;; au-delà, la méthode officielle
        est préférable.
      </p>

      <Updated date={guide.updated}>Firexport est une extension Chrome que nous développons.</Updated>

      <h2 id="choose">Choisir selon votre besoin</h2>

      <ChooseMethod
        labels={{
          question: 'De quoi avez-vous besoin\u202F?',
          file: 'Fichiers CSV ou JSON',
          backup: 'Sauvegarde et restau\u00ADration',
          analysis: 'Analyse BigQuery',
          small: 'Jusqu’à 50\u00A0000',
          large: 'Plus de 50\u00A0000',
          firexport: 'Firexport',
          firexportLines: ['Directement dans la console', 'Fichiers CSV, JSON, YAML'],
          official: 'Méthode officielle',
          officialLines: ['Export géré, sauvegardes planifiées', 'Chargement dans BigQuery'],
        }}
      />

      <p>
        Récupérez avec Firexport les fichiers de 50&nbsp;000 documents au plus, et utilisez la méthode officielle pour les
        sauvegardes, l’analyse et les fichiers de plus de 50&nbsp;000. En pratique, 97,6&nbsp;% des exports faits avec
        Firexport sur un an portaient sur 10&nbsp;000 documents ou moins.
      </p>

      <h2 id="compare">La méthode officielle et Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>Méthode officielle (export géré)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Ce qu’il faut</th>
              <td>La formule Blaze, des rôles IAM, un bucket Cloud Storage, la gcloud CLI</td>
              <td>Chrome, connecté à la console</td>
            </tr>
            <tr>
              <th scope="row">Ce que vous obtenez</th>
              <td>Un format que vous ne pouvez pas ouvrir directement (LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">Portée</th>
              <td>Toute la base de données ou des groupes de collections. Un export complet inclut les sous-collections</td>
              <td>Les résultats d’une seule requête. Les sous-collections ne sont pas incluses</td>
            </tr>
            <tr>
              <th scope="row">Valeurs</th>
              <td>Les types d’origine</td>
              <td>Les valeurs d’origine</td>
            </tr>
            <tr>
              <th scope="row">Coût</th>
              <td>Une lecture par document, plus Cloud Storage</td>
              <td>
                Une lecture par document (quand la console exécute la requête). Firexport n’ajoute aucune lecture, sauf
                si vous lui faites compléter les valeurs longues que tronque l’éditeur de requêtes des bases de données
                Enterprise (une de plus par document concerné)
              </td>
            </tr>
            <tr>
              <th scope="row">Restauration</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>Ne sert pas aux sauvegardes</td>
            </tr>
            <tr>
              <th scope="row">Lieu d’exécution</th>
              <td>Le serveur</td>
              <td>L’onglet de votre navigateur. Testé jusqu’à 50&nbsp;000 documents</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La méthode officielle exporte en une seule commande, <code>gcloud firestore export gs://NOM_DU_BUCKET</code>, et
        restaure avec <code>gcloud firestore import</code>. Un import écrase les documents qui ont le même ID.
      </p>

      <h2 id="firexport">Obtenir un fichier avec Firexport</h2>

      <ol>
        <li>
          Dans <strong>Firestore Database</strong>, passez de la <strong>vue en panneau (Panel view)</strong> au{' '}
          <strong>générateur de requêtes (Query builder)</strong>.
        </li>
        <li>Choisissez la collection et exécutez la requête. Pour toute la collection, exécutez-la sans limite.</li>
        <li>
          <strong>Cliquez sur Exporter et choisissez un format.</strong>
        </li>
      </ol>

      <p>
        <strong>Pour les sous-collections, exécutez une requête de groupe de collections</strong> et activez
        «&nbsp;Inclure le chemin du document&nbsp;» dans les paramètres.
      </p>

      <InstallCta slug={guide.slug}>
        Obtenez les résultats de vos requêtes Firestore dans un fichier, directement depuis la console Firebase.
      </InstallCta>

      <h2 id="size">Jusqu’à combien de documents</h2>

      <p>
        Firexport suffit jusqu’à un fichier d’environ 25&nbsp;Mo. Avec des documents de taille ordinaire, cela correspond à
        environ 50&nbsp;000 documents&nbsp;; avec de gros documents, le fichier atteint 25&nbsp;Mo avec moins de documents.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>Taille du fichier</th>
              <th>Ce que fait Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jusqu’à 25&nbsp;Mo</td>
              <td>Télécharge le fichier dès que vous cliquez</td>
            </tr>
            <tr>
              <td>Plus de 25&nbsp;Mo</td>
              <td>
                Demande d’abord où enregistrer, puis écrit dans le fichier page par page. L’export n’a jamais besoin de
                tenir dans la mémoire de l’onglet
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        L’écriture page par page s’active selon la taille estimée du fichier, et non selon le nombre de documents&nbsp;: une
        collection de gros documents s’exporte donc quand même jusqu’au bout sans problème de mémoire. Cela prend un temps
        proportionnel au nombre de documents (156 secondes pour 50&nbsp;000)&nbsp;; pour des données qui dépassent souvent
        25&nbsp;Mo, la méthode officielle, qui s’exécute sur le serveur, est donc préférable.
      </p>

      <p>
        La limite du générateur de requêtes va jusqu’à 10&nbsp;000&nbsp;: pour en obtenir davantage, exécutez la requête sans
        limite.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>&nbsp;: la formule Blaze, les autorisations, le format
          LevelDB, une lecture par document, l’écrasement lors de l’import
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>&nbsp;: les sauvegardes planifiées, la restauration dans une
          nouvelle base de données
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>&nbsp;: le chargement dans BigQuery exige{' '}
          <code>--collection-ids</code> lors de l’export
        </li>
      </ul>
    </>
  );
}
