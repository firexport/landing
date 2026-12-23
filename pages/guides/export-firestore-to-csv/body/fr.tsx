import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment exporter des données Firestore en CSV</h1>

      <p className="lead">
        La console Firebase affiche vos données Firestore, mais n’a aucun bouton pour les télécharger en CSV. Il
        existe trois façons pratiques d’obtenir un fichier CSV depuis Firestore. Celle qui convient dépend de la
        quantité de données et de la mise en place que vous acceptez de faire.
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
            when: 'Un export répétable, ou des colonnes à votre façon',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Tous les documents d’une grande collection, ou vous utilisez déjà BigQuery',
            what: 'export géré avec gcloud, puis BigQuery vers CSV.',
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
              <th scope="row">Exporte</th>
              <td>Une requête du générateur de requêtes, avec ses filtres, son tri et sa limite</td>
              <td>Ce que votre code interroge</td>
              <td>Des collections entières</td>
            </tr>
            <tr>
              <th scope="row">Horodatages</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>TIMESTAMP BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Maps et tableaux</th>
              <td>Du JSON dans une cellule</td>
              <td>Du JSON dans une cellule</td>
              <td>Du JSON dans une cellule, après une requête d’aplatissement</td>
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
          Cliquez sur <strong>Exporter</strong> au-dessus des résultats. Firexport parcourt toutes les pages de
          résultats et télécharge un seul fichier CSV. Pour du JSON, ouvrez le menu <strong>⋮</strong> à côté du bouton
          et choisissez <strong>Exporter en JSON</strong>.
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
        <figcaption>Le bouton Exporter se trouve au-dessus des résultats du générateur de requêtes.</figcaption>
      </figure>

      <p>Ce qui se retrouve dans le fichier :</p>
      <ul>
        <li>Une colonne Document ID, puis une colonne par champ, telles que le tableau de la console les affiche.</li>
        <li>
          Les valeurs telles que Firestore les stocke, et non telles que la console les affiche : les horodatages
          ISO 8601, les chemins de référence complets, les geopoints et les maps et tableaux non tronqués, restaurés
          à partir des données que la console a déjà chargées.
        </li>
      </ul>

      <p>
        Aucune clé de compte de service ni facturation à configurer : cela fonctionne dans la session de console où
        vous êtes déjà connecté, et le fichier est construit dans votre navigateur. Une requête est exportée à la
        fois, donc une sous-collection n’est incluse que si vous l’interrogez en tant que groupe de collections. Cela
        fonctionne dans Chrome et les autres navigateurs basés sur Chromium. Firexport est gratuit dans un projet, le
        projet actif, et fonctionne dans tous les projets avec Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exportez votre prochaine requête Firestore depuis la console, sans script ni clé de compte de service.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exporter avec un script Admin SDK</h2>

      <p>
        Si vous préférez éviter une extension, ou si l’export doit s’exécuter selon un planning, un court script
        Node.js avec le SDK Admin Firebase fait l’affaire. Il lui faut un compte qui peut lire Firestore : un
        Propriétaire ou un Éditeur du projet, ou le rôle Lecteur Cloud Datastore.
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
          Enregistrez le script ci-dessous sous <code>export-to-csv.mjs</code>, remplacez{' '}
          <code>your-project-id</code> et exécutez <code>node export-to-csv.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Pour exporter une sous-collection sous tous les parents, remplacez <code>db.collection</code> par{' '}
          <code>db.collectionGroup</code>.
        </li>
        <li>
          Le script garde toutes les lignes en mémoire avant d’écrire le fichier. Pour des millions de documents,
          utilisez la méthode 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exporter avec gcloud et BigQuery</h2>

      <p>
        L’export géré de Firestore écrit une sauvegarde dans Cloud Storage au format propre de Firestore, pas en CSV.
        BigQuery peut charger ce format et écrire du CSV. C’est la voie pour les grandes collections, mais elle exige
        la facturation activée (formule Blaze) et l’autorisation d’exécuter des exports et d’écrire dans le bucket. La{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=fr" target="_blank" rel="noopener noreferrer">
          documentation d’export et d’import
        </a>{' '}
        de Google liste les rôles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery ne peut pas écrire de colonnes imbriquées en CSV, et toute table chargée depuis un export Firestore
        en a une : <code>__key__</code>, qui contient l’ID du document. Faites donc d’abord une copie plate avec une
        requête, en transformant les maps et les tableaux en texte JSON, puis extrayez-la.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery écrit au plus 1 Go par fichier. Au-delà, utilisez un joker comme{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code>.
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
    question: 'La console Firebase peut-elle exporter des données Firestore en CSV ?',
    answer:
      'Non. La page Firestore de la console Firebase n’a pas de bouton de téléchargement. L’export géré (la page Importer/Exporter de la console Google Cloud, ou gcloud firestore export) écrit une sauvegarde au format propre de Firestore dans Cloud Storage. Il sert à restaurer des données, pas à les ouvrir dans un tableur.',
  },
  {
    question: 'Exporter des données Firestore coûte-t-il de l’argent ?',
    answer:
      'Chaque méthode lit chaque document exporté au moins une fois, et Firestore facture ces lectures de documents. Dans le quota gratuit quotidien, cela ne coûte rien. L’export géré exige en plus la facturation activée sur le projet, et ses fichiers occupent Cloud Storage jusqu’à ce que vous les supprimiez.',
  },
  {
    question: 'Comment exporter une sous-collection ?',
    answer:
      'Interrogez-la en tant que groupe de collections. Dans la console, choisissez Groupe de collections (Collection group) comme Portée de la requête (Query scope) dans le générateur de requêtes. Dans un script, utilisez db.collectionGroup() au lieu de db.collection(). Avec gcloud, passez l’ID de la sous-collection à --collection-ids.',
  },
  {
    question: 'Puis-je exporter en JSON à la place ?',
    answer:
      'Oui. Le menu Exporter de Firexport propose Exporter en JSON. Un script peut écrire JSON.stringify(rows) au lieu de CSV. Depuis BigQuery, bq extract --destination_format=NEWLINE_DELIMITED_JSON garde les maps et les tableaux imbriqués.',
  },
];
