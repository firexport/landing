import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// French. Console controls are named in French with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>Comment exporter des données Firestore en JSON</h1>

      <p className="lead">
        Realtime Database a un bouton Exporter au format JSON dans la console Firebase. Firestore, non. Il existe trois
        façons pratiques de sortir des documents Firestore en JSON, des résultats d’une requête à une collection
        entière avec ses sous-collections.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Les résultats d’une requête, tout de suite',
            what: 'exécutez-la dans le générateur de requêtes (Query builder) de la console et exportez-la avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Une collection avec ses sous-collections, ou un export répétable',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Tous les documents d’une grande collection, ou vous utilisez déjà BigQuery',
            what: 'export géré avec gcloud, puis BigQuery vers JSON.',
            anchor: 'gcloud-bigquery',
            method: 'Méthode 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Console + extension</th>
              <th>2. Script Admin SDK</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome</td>
              <td>Node.js et des identifiants Google Cloud</td>
              <td>Un bucket Cloud Storage et un ensemble de données BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Facturation activée</th>
              <td>Inutile</td>
              <td>Inutile</td>
              <td>Obligatoire (formule Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Fichier</th>
              <td>Un tableau JSON</td>
              <td>Un tableau JSON</td>
              <td>JSON délimité par des sauts de ligne, un document par ligne</td>
            </tr>
            <tr>
              <th scope="row">Sous-collections</th>
              <td>À part, en requête de groupe de collections</td>
              <td>Imbriquées sous chaque document (facultatif)</td>
              <td>À part, une table par ID de collection</td>
            </tr>
            <tr>
              <th scope="row">Horodatages</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>Texte d’horodatage BigQuery</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exporter depuis la console Firebase avec Firexport</h2>

      <p>
        La page Firestore de la console Firebase a un <strong>générateur de requêtes (Query builder)</strong> qui
        exécute une requête et affiche les résultats dans un tableau, mais rien pour les télécharger.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute un bouton Exporter à côté de ces résultats.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Firestore Database</strong> et passez de la{' '}
          <strong>vue en panneau (Panel view)</strong> au <strong>générateur de requêtes (Query builder)</strong> (en
          haut à droite de l’onglet Données).
        </li>
        <li>
          Choisissez la collection sous <strong>Portée de la requête (Query scope)</strong> et{' '}
          <strong>Chemin (Path)</strong>, ajoutez des filtres ou une limite si vous voulez, et cliquez sur{' '}
          <strong>Exécuter (Run)</strong>.
        </li>
        <li>
          Ouvrez le menu <strong>⋮</strong> à côté du bouton <strong>Exporter</strong> et choisissez{' '}
          <strong>Exporter en JSON</strong>. Firexport parcourt toutes les pages de résultats et télécharge un seul
          fichier JSON. (Le bouton Exporter lui-même enregistre du CSV.)
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Le générateur de requêtes Firestore dans la console Firebase, avec le bouton Exporter que Firexport ajoute au-dessus des résultats"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Le bouton Exporter et son menu ⋮ se trouvent au-dessus des résultats du générateur de requêtes.</figcaption>
      </figure>

      <p>
        Le fichier est un tableau JSON avec un objet par document : une clé <code>Document ID</code>, puis les champs
        du document. Les nombres, booléens et null gardent leur type JSON, et les maps et tableaux sortent imbriqués,
        en entier, même là où la console les coupe par « … ». Les horodatages, geopoints et références, que la console
        n’affiche que sous forme de texte, sont restaurés à partir des données que la console a déjà chargées :
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        Aucune clé de compte de service ni facturation à configurer : cela fonctionne dans la session de console où
        vous êtes déjà connecté, et le fichier est construit dans votre navigateur. Cela fonctionne dans Chrome et les
        autres navigateurs basés sur Chromium. Firexport est gratuit dans un projet, le projet actif, et fonctionne
        dans tous les projets avec Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exportez votre prochaine requête Firestore en JSON depuis la console, sans script ni clé de compte de service.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exporter avec un script Admin SDK</h2>

      <p>
        Un court script Node.js avec le SDK Admin Firebase peut exporter une collection entière, et descendre dans les
        sous-collections, ce qu’aucune des deux autres méthodes ne fait. Il lui faut un compte qui peut lire
        Firestore : un Propriétaire ou un Éditeur du projet, ou le rôle Lecteur Cloud Datastore.
      </p>

      <ol>
        <li>
          Installez le SDK : <code>npm install firebase-admin</code>
        </li>
        <li>
          Connectez-vous pour obtenir des identifiants locaux : <code>gcloud auth application-default login</code>.
          Sur un serveur, faites plutôt pointer <code>GOOGLE_APPLICATION_CREDENTIALS</code> vers une clé de compte de
          service.
        </li>
        <li>
          Enregistrez le script ci-dessous sous <code>export-to-json.mjs</code>, remplacez{' '}
          <code>your-project-id</code> et exécutez <code>node export-to-json.mjs users</code>. Ajoutez{' '}
          <code>--subcollections</code> pour inclure les sous-collections de chaque document.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Avec <code>--subcollections</code>, chaque document qui a des sous-collections reçoit une clé{' '}
          <code>__collections__</code> qui les contient, imbriquées aussi profond qu’elles vont. Les trouver coûte une
          requête de plus par document, donc les grandes collections prennent plus de temps.
        </li>
        <li>
          Les sous-collections sous un document qui n’existe pas lui-même (la console affiche son ID en italique) ne
          sont pas atteintes depuis la collection parente. Exportez-les par groupe de collections.
        </li>
        <li>
          Le script garde tout en mémoire avant d’écrire le fichier. Pour des millions de documents, utilisez la
          méthode 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exporter avec gcloud et BigQuery</h2>

      <p>
        L’export géré de Firestore écrit une sauvegarde dans Cloud Storage au format propre de Firestore, pas en JSON.
        BigQuery peut charger ce format et le réécrire en JSON. C’est la voie pour les grandes collections, mais elle
        exige la facturation activée (formule Blaze) et l’autorisation d’exécuter des exports et d’écrire dans le
        bucket. La{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=fr" target="_blank" rel="noopener noreferrer">
          documentation d’export et d’import
        </a>{' '}
        de Google liste les rôles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Le fichier est du JSON délimité par des sauts de ligne : un document par ligne, pas un tableau. Pour en faire
          un tableau, exécutez <code>jq -s . users.json &gt; users-array.json</code>.
        </li>
        <li>
          Les maps et les tableaux restent imbriqués. Chaque ligne a aussi un objet <code>__key__</code> issu de
          l’export, qui contient l’ID du document.
        </li>
        <li>
          BigQuery écrit au plus 1 Go par fichier. Au-delà, utilisez un joker comme{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code>.
        </li>
        <li>
          L’export est facturé une lecture de document par document. Supprimez le dossier d’export une fois terminé
          pour qu’il cesse d’occuper Cloud Storage.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'La console Firebase peut-elle exporter des données Firestore en JSON ?',
    answer:
      'Non. Realtime Database a Exporter au format JSON dans le menu de sa visionneuse de données, mais l’onglet Données de Firestore n’a pas de téléchargement. L’export géré (la page Importer/Exporter de la console Google Cloud, ou gcloud firestore export) écrit une sauvegarde au format propre de Firestore dans Cloud Storage, pas du JSON.',
  },
  {
    question: 'Pourquoi l’API REST de Firestore renvoie-t-elle des valeurs comme {"stringValue": "..."} ?',
    answer:
      'L’API REST enveloppe chaque champ dans son type : stringValue, integerValue, timestampValue, mapValue, etc. C’est du JSON, mais pas la forme de vos documents. Le SDK Admin (méthode 2) retire ces types pour vous.',
  },
  {
    question: 'Puis-je réimporter le JSON dans Firestore ?',
    answer:
      'Pas directement. gcloud firestore import ne lit que les exports gérés, et aucun de ces fichiers JSON n’en est un. Pour charger un fichier JSON, réécrivez-le avec un script (le BulkWriter du SDK Admin gère les gros lots). Si le but est de restaurer des données, utilisez l’export et l’import gérés plutôt que du JSON.',
  },
  {
    question: 'Exporter des données Firestore coûte-t-il de l’argent ?',
    answer:
      'Chaque méthode lit chaque document exporté au moins une fois, et Firestore facture ces lectures de documents. Dans le quota gratuit quotidien, cela ne coûte rien. L’export géré exige en plus la facturation activée sur le projet, et ses fichiers occupent Cloud Storage jusqu’à ce que vous les supprimiez.',
  },
];
