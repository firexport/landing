import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// French. The console's and Excel's controls are named in French with the English name in parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>Le texte accentué ou non latin est illisible : « José Müller » s’affiche « JosÃ© MÃ¼ller »</>,
    cause: <>Le CSV est en UTF-8 sans marque d’ordre des octets (BOM), donc Excel le lit avec l’encodage hérité de votre système</>,
    fix: <>Utilisez un CSV qui commence par un BOM (celui de Firexport le fait), ou réglez <strong>Origine du fichier (File Origin)</strong> sur 65001 : Unicode (UTF-8)</>,
  },
  {
    symptom: <>Toutes les lignes atterrissent dans la colonne A</>,
    cause: <>Votre région utilise le point-virgule comme séparateur de liste (courant en Europe), et le fichier utilise des virgules</>,
    fix: <>Réglez <strong>Délimiteur (Delimiter)</strong> sur Virgule</>,
  },
  {
    symptom: <>« 00123 » devient 123, et un ID à 20 chiffres devient 1,23457E+19</>,
    cause: <>Excel transforme en nombre tout ce qui ressemble à un nombre, et les nombres ne gardent que 15 chiffres</>,
    fix: <>Réglez la détection du type de données sur <strong>Ne pas détecter les types de données (Do not detect data types)</strong>, pour que chaque colonne arrive en texte</>,
  },
  {
    symptom: <>Les horodatages se trient comme du texte, pas comme des dates</>,
    cause: <>Ouvert directement, Excel laisse le texte ISO 8601 comme 2026-08-24T04:16:09Z en texte. Détection des types désactivée, toutes les colonnes sont du texte</>,
    fix: <>Dans <strong>Transformer les données (Transform Data)</strong>, changez le type de la colonne en Date/Heure/Fuseau horaire</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Comment exporter des données Firestore vers Excel</h1>

      <p className="lead">
        Excel ne peut pas lire Firestore directement, donc chaque chemin passe par un fichier : un CSV que vous ouvrez
        dans Excel, ou un .xlsx qu’un script écrit pour vous. Obtenir le fichier est la partie facile. L’ouvrir sans
        qu’Excel abîme le texte, supprime les zéros de tête ou entasse tout dans une colonne, c’est là que la plupart
        des gens bloquent, et ce guide couvre aussi cela.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. La méthode 2 n’en a pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Les résultats d’une requête, tout de suite',
            what: 'exportez un CSV depuis le générateur de requêtes (Query builder) de la console avec une extension de navigateur, puis importez-le avec Données > À partir d’un fichier texte/CSV (Data > From Text/CSV).',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Une collection entière, avec nombres et dates déjà typés',
            what: 'un script Admin SDK qui écrit un fichier .xlsx.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Google Sheets plutôt qu’Excel',
            what: 'importez l’un ou l’autre fichier avec Fichier > Importer (File > Import).',
            anchor: 'google-sheets',
            method: 'Google Sheets',
          },
        ]}
      />

      <h2 id="firebase-console">1. Exporter un CSV depuis la console Firebase, puis l’ouvrir dans Excel</h2>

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
          résultats et télécharge un seul fichier CSV.
        </li>
        <li>
          Dans Excel, allez dans <strong>Données &gt; À partir d’un fichier texte/CSV (Data &gt; From Text/CSV)</strong>{' '}
          (groupe Récupérer et transformer des données), choisissez le fichier, vérifiez l’aperçu et cliquez sur{' '}
          <strong>Charger (Load)</strong>. Le tableau ci-dessous indique quel réglage changer si l’aperçu semble faux.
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

      <p>
        Le CSV de Firexport commence par une marque d’ordre des octets UTF-8, donc Excel lit correctement le texte non
        anglais même si vous double-cliquez simplement sur le fichier. Le double-clic laisse quand même Excel deviner le
        séparateur et les types, c’est pourquoi la boîte de dialogue d’importation est la voie la plus sûre. Firexport
        écrit des horodatages ISO 8601 qu’Excel peut transformer en dates, et restaure les maps et tableaux longs que la
        console coupe par « … ». Il est gratuit dans un projet, le projet actif, et fonctionne dans tous les projets
        avec Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exportez votre prochaine requête Firestore vers un CSV qui s’ouvre proprement dans Excel, directement depuis la
        console.
      </InstallCta>

      <h3 id="csv-problems">Quand Excel abîme un CSV</h3>

      <p>
        Cela arrive avec n’importe quel CSV, quelle que soit la façon dont vous l’avez exporté. Toutes les solutions
        sont des réglages dans l’aperçu de <strong>À partir d’un fichier texte/CSV (From Text/CSV)</strong>.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ce que vous voyez</th>
              <th>Pourquoi</th>
              <th>Solution</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Les maps et les tableaux arrivent en texte dans une cellule, parce qu’une cellule contient une seule valeur. Si
        vous avez besoin de leurs champs en colonnes, sélectionnez la colonne dans{' '}
        <strong>Transformer les données (Transform Data)</strong> et utilisez{' '}
        <strong>Analyser &gt; JSON (Parse &gt; JSON)</strong>, puis développez-la. Cela demande du JSON valide dans
        chaque cellule, ce que Firexport et le script ci-dessous écrivent toujours.
      </p>

      <h2 id="admin-sdk-script">2. Écrire un fichier .xlsx avec un script Admin SDK</h2>

      <p>
        Un script peut sauter l’étape CSV et écrire directement un classeur Excel, chaque cellule ayant déjà le bon
        type : les nombres en nombres, les horodatages en dates et les ID en texte, donc rien ne perd de zéro de tête.
        Il faut Node.js et un compte qui peut lire Firestore : un Propriétaire ou un Éditeur du projet, ou le rôle
        Lecteur Cloud Datastore.
      </p>

      <ol>
        <li>
          Installez le SDK Admin et ExcelJS : <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          Connectez-vous pour obtenir des identifiants locaux : <code>gcloud auth application-default login</code>.
          Sur un serveur, faites plutôt pointer <code>GOOGLE_APPLICATION_CREDENTIALS</code> vers une clé de compte de
          service.
        </li>
        <li>
          Enregistrez le script ci-dessous sous <code>export-to-excel.mjs</code>, remplacez{' '}
          <code>your-project-id</code> et exécutez <code>node export-to-excel.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Le classeur a une feuille nommée d’après la collection, avec une ligne d’en-tête en gras et figée : une
          colonne <code>documentId</code>, puis une colonne par champ.
        </li>
        <li>
          Les horodatages sont des dates Excel affichées <code>yyyy-mm-dd hh:mm:ss</code>, en UTC. Les maps, tableaux
          et geopoints sont du texte JSON, et les références sont des chemins de document.
        </li>
        <li>
          Une feuille Excel contient 1 048 576 lignes, et le script garde chaque ligne en mémoire jusqu’à écrire le
          fichier. Pour de plus grandes collections, utilisez la voie gcloud et BigQuery du{' '}
          <Link href={guidePath('export-firestore-to-csv')}>guide CSV</Link>.
        </li>
      </ul>

      <h2 id="google-sheets">Google Sheets</h2>

      <p>
        Google Sheets ouvre les deux fichiers. Allez dans <strong>Fichier &gt; Importer (File &gt; Import)</strong>,
        chargez le CSV ou le .xlsx et choisissez où il va (une nouvelle feuille de calcul, une nouvelle feuille ou la
        feuille actuelle).
      </p>

      <ul>
        <li>Pour un CSV, réglez le séparateur sur <strong>Virgule</strong> (ou laissez Détecter automatiquement).</li>
        <li>
          Décochez <strong>Convertir le texte en nombres, dates et formules (Convert text to numbers, dates, and
          formulas)</strong> si vos données ont des ID, numéros de téléphone ou codes avec des zéros de tête. Sinon
          Sheets transforme « 00123 » en 123.
        </li>
        <li>Une feuille de calcul contient 10 millions de cellules au total, toutes feuilles confondues.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Excel peut-il se connecter directement à Firestore ?',
    answer:
      'Pas avec un connecteur intégré : Obtenir des données d’Excel n’a pas de source Firestore. Vous exportez d’abord un fichier, soit un CSV qu’Excel importe, soit un .xlsx qu’un script écrit, comme le montre ce guide.',
  },
  {
    question: 'Pourquoi Excel affiche-t-il des caractères illisibles comme « JosÃ© » dans mon CSV ?',
    answer:
      'Le fichier est en UTF-8 mais sans marque d’ordre des octets, donc Excel le lit avec l’encodage hérité de votre système. Utilisez un CSV qui commence par un BOM (celui de Firexport le fait), ou importez-le avec Données > À partir d’un fichier texte/CSV (Data > From Text/CSV) et réglez Origine du fichier (File Origin) sur 65001 : Unicode (UTF-8).',
  },
  {
    question: 'Combien de lignes Excel ou Google Sheets peuvent-ils contenir ?',
    answer:
      'Une feuille de calcul Excel contient 1 048 576 lignes, et une cellule au plus 32 767 caractères. Une feuille de calcul Google Sheets contient 10 millions de cellules au total. Pour de plus grandes collections, exportez en CSV avec gcloud et BigQuery et travaillez les données là-bas.',
  },
  {
    question: 'Exporter des données Firestore coûte-t-il de l’argent ?',
    answer:
      'Chaque méthode lit chaque document exporté au moins une fois, et Firestore facture ces lectures de documents. Dans le quota gratuit quotidien, cela ne coûte rien.',
  },
];
