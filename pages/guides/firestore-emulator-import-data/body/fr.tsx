import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment importer les données de production dans l’émulateur Firestore</h1>

      <p className="lead">
        L’émulateur Firestore démarre vide et oublie tout quand il s’arrête. La documentation de Firebase explique
        comment l’émulateur enregistre et charge ses propres données, pas comment y faire entrer les données de
        production. Il existe trois façons de faire. Chargez les données une fois, enregistrez-les dans un dossier, et
        l’émulateur démarre avec elles à chaque fois.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un échantillon d’une collection, avec n’importe quelle formule',
            what: 'exportez-le en JSON depuis la console avec une extension de navigateur et écrivez-le dans l’émulateur avec un court script.',
            anchor: 'firexport-json',
            method: 'Méthode 1',
          },
          {
            when: 'Des collections et leurs sous-collections, chaque type à l’identique',
            what: 'un script Admin SDK qui lit la production et écrit dans l’émulateur.',
            anchor: 'admin-sdk-copy',
            method: 'Méthode 2',
          },
          {
            when: 'Toute la base de données, avec la formule Blaze',
            what: 'un export géré, téléchargé puis chargé au démarrage avec --import.',
            anchor: 'managed-export',
            method: 'Méthode 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. JSON Firexport + script de seed</th>
              <th>2. Copie avec le SDK Admin</th>
              <th>3. Export géré + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Ce que vous obtenez</th>
              <td>Les résultats d’une requête</td>
              <td>Les collections que vous indiquez, avec leurs sous-collections</td>
              <td>Toute la base de données</td>
            </tr>
            <tr>
              <th scope="row">Types de champs</th>
              <td>Nombres, maps et tableaux conservés ; horodatages, geopoints et références convertis par le script</td>
              <td>Tous conservés</td>
              <td>Tous conservés</td>
            </tr>
            <tr>
              <th scope="row">Facturation activée</th>
              <td>Inutile</td>
              <td>Inutile</td>
              <td>Obligatoire (formule Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Lectures facturées</th>
              <td>Environ une par document dans les résultats</td>
              <td>Deux par document (il le lit, puis liste ses sous-collections)</td>
              <td>Une par document, plus le stockage du bucket</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Les trois nécessitent la Firebase CLI et Java 21 ou une version ultérieure : firebase-tools 15 s’arrête avec
        « firebase-tools no longer supports Java version before 21 ». Les écritures dans l’émulateur ne coûtent rien ;
        les lectures en production, si.
      </p>

      <h2 id="firexport-json">1. Exporter du JSON avec Firexport, puis alimenter l’émulateur</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute un bouton Exporter au générateur de requêtes (Query builder) de Firestore dans la console Firebase.
        Exportez un échantillon de la production en JSON, puis un court script Admin SDK l’écrit dans l’émulateur. Ni
        facturation ni clé de compte de service ne sont nécessaires. Firexport est gratuit dans un projet, le projet
        actif, et fonctionne dans tous les projets avec Pro.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Firestore Database</strong>, passez au{' '}
          <strong>générateur de requêtes (Query builder)</strong>, choisissez la collection, ajoutez une limite ou des
          filtres pour l’échantillon voulu, et cliquez sur <strong>Exécuter (Run)</strong>.
        </li>
        <li>
          Ouvrez le menu <strong>⋮</strong> à côté du bouton <strong>Exporter</strong> et choisissez{' '}
          <strong>Exporter en JSON</strong>.
        </li>
        <li>
          Démarrez l’émulateur : <code>{START_EMULATOR}</code>
        </li>
        <li>
          Exécutez <code>npm install firebase-admin</code>, enregistrez le script ci-dessous sous{' '}
          <code>seed-emulator.mjs</code>, remplacez <code>your-project-id</code> par l’ID de projet de l’émulateur,
          réglez <code>TYPES</code> selon vos champs, et exécutez{' '}
          <code>node seed-emulator.mjs orders.json orders</code>.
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
        <figcaption>Exporter en JSON se trouve dans le menu ⋮ à côté du bouton Exporter.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Le script définit <code>FIRESTORE_EMULATOR_HOST</code> avant de créer le client : il n’écrit donc jamais
          ailleurs que dans l’émulateur. Là aussi, les écritures du SDK Admin contournent les règles de sécurité, et
          une deuxième exécution écrase les mêmes ID.
        </li>
        <li>
          Le JSON conserve les nombres, booléens, null, maps et tableaux. Les horodatages, geopoints et références
          arrivent sous forme de texte : listez ces champs dans <code>TYPES</code> (<code>settings.updatedAt</code>{' '}
          atteint un champ d’une map), sinon ils restent des chaînes.
        </li>
        <li>
          Firexport écrit ces valeurs en entier : horodatages ISO 8601, chemins de référence complets, et geopoints en
          latitude et longitude.
        </li>
        <li>
          Pour une sous-collection, exécutez la requête en tant que groupe de collections (Collection group) et
          activez <strong>Inclure le chemin du document</strong> dans les <strong>Paramètres</strong> du menu. Chaque
          ligne a alors un <code>Document Path</code>, et le script écrit chaque document à ce chemin : l’argument de
          collection peut donc être omis.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        Exportez en JSON un échantillon de la production depuis la console, puis chargez-le dans l’émulateur.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Copier depuis la production avec un script Admin SDK</h2>

      <p>
        Ce script lit en production les collections que vous indiquez, avec vos propres identifiants, et écrit chaque
        document au même chemin dans l’émulateur, sous-collections comprises. Les valeurs gardent leurs types
        Firestore : horodatages, geopoints, octets et références. Votre compte a besoin d’un accès en lecture :
        Propriétaire, Éditeur ou Lecteur Cloud Datastore.
      </p>

      <ol>
        <li>
          Installez le SDK : <code>npm install firebase-admin</code>
        </li>
        <li>
          Connectez-vous pour obtenir des identifiants locaux : <code>gcloud auth application-default login</code>
        </li>
        <li>
          Démarrez l’émulateur avec le même ID de projet : <code>{START_EMULATOR}</code>
        </li>
        <li>
          Enregistrez le script sous <code>copy-to-emulator.mjs</code>, renseignez <code>PROJECT_ID</code>, et
          exécutez <code>node copy-to-emulator.mjs users orders</code> dans un shell sans{' '}
          <code>FIRESTORE_EMULATOR_HOST</code>.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Il lui faut deux applications, car <code>FIRESTORE_EMULATOR_HOST</code> envoie tous les clients du SDK Admin
          vers l’émulateur, celui de la production compris. Il refuse donc de s’exécuter si la variable est définie, et
          ne fait pointer que son second client vers <code>127.0.0.1:8080</code>.
        </li>
        <li>
          <code>LIMIT</code> plafonne chaque collection, à tous les niveaux. Chaque document est une lecture facturée,
          et lister ses sous-collections en coûte une de plus.
        </li>
        <li>
          Un document qui n’existe pas lui-même mais a des sous-collections (la console affiche son ID en italique) est
          ignoré, ainsi que tout ce qui se trouve en dessous.
        </li>
        <li>
          Pour que les noms et e-mails de vrais utilisateurs ne se retrouvent pas sur votre ordinateur, modifiez-les
          avant de les écrire, par exemple <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>.
        </li>
      </ul>

      <h2 id="managed-export">3. Charger un export géré avec --import</h2>

      <p>
        L’émulateur enregistre ses données dans le même format que l’export géré de Firestore, et{' '}
        <code>--import</code> lit aussi un export géré : téléchargez-le et passez son dossier. Il faut la facturation
        activée (formule Blaze), un bucket Cloud Storage, et le rôle Propriétaire, ou Administrateur
        d’importation/exportation Cloud Datastore avec Administrateur de l’espace de stockage.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Passez le dossier qui contient le fichier <code>.overall_export_metadata</code>, et gardez le même nom aux
          deux (<code>prod-export/prod-export.overall_export_metadata</code>). La CLI affiche « Detected non-emulator
          Firestore export ». D’anciennes réponses écrivent pour cela un fichier{' '}
          <code>firebase-export-metadata.json</code> ; ce n’est pas nécessaire.
        </li>
        <li>
          Les documents importés apparaissent sous l’ID de projet avec lequel l’émulateur tourne, quel qu’il soit : il
          n’a donc pas besoin de correspondre à celui de la production.
        </li>
        <li>
          L’export est facturé une lecture par document. Supprimez-le ensuite du bucket pour qu’il cesse de coûter du
          stockage.
        </li>
      </ul>

      <h2 id="keep-data">Conserver les données entre deux exécutions</h2>

      <p>
        Une fois les données chargées, enregistrez-les dans un dossier et démarrez désormais depuis ce dossier. Il
        contient l’export propre de l’émulateur : <code>--import</code> le lit donc directement.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> n’écrit que si l’émulateur s’arrête proprement. Si le processus est tué, les
          modifications faites depuis le démarrage sont perdues.
        </li>
        <li>
          Versionnez le dossier pour donner les mêmes données à l’équipe et à la CI, ou ajoutez-le à{' '}
          <code>.gitignore</code> s’il contient des données de vrais utilisateurs.
        </li>
        <li>
          Si la production utilise l’édition Enterprise de Firestore, mettez{' '}
          <code>&quot;edition&quot;: &quot;enterprise&quot;</code> sous <code>firestore</code> dans{' '}
          <code>firebase.json</code>. Le journal de l’émulateur indique dans quelle édition il a démarré ; une Firebase
          CLI plus ancienne, comme la 15.12, ignore ce réglage.
        </li>
      </ul>

      <h2 id="not-showing">Quand l’Emulator UI n’affiche aucune donnée</h2>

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
            <tr>
              <td>Le script dit avoir écrit les documents, mais l’UI est vide</td>
              <td>L’émulateur garde les données écrites par ID de projet, et le script en a utilisé un autre</td>
              <td>
                Utilisez l’ID avec lequel l’émulateur a démarré (<code>firebase use</code> ou <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>Les documents sont partis en production</td>
              <td>
                <code>FIRESTORE_EMULATOR_HOST</code> n’était pas défini à la création du client
              </td>
              <td>
                Réglez-le sur <code>127.0.0.1:8080</code> avant <code>getFirestore()</code>, comme le fait le script de
                seed
              </td>
            </tr>
            <tr>
              <td>Une base de données nommée semble vide</td>
              <td>L’UI ouvre la base de données par défaut</td>
              <td>
                Allez sur <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>Les données ont disparu après un redémarrage</td>
              <td>L’émulateur ne garde les données qu’en mémoire</td>
              <td>
                Démarrez-le avec <code>--import=./seed --export-on-exit</code>
              </td>
            </tr>
            <tr>
              <td>Votre application affiche encore d’anciennes données</td>
              <td>Le cache hors ligne du SDK client</td>
              <td>Désactivez la persistance pendant que vous utilisez l’émulateur</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'firebase emulators:start --import peut-il lire un export de gcloud firestore ?',
    answer:
      'Oui, une fois qu’il est sur votre disque. Téléchargez le dossier de l’export avec gcloud storage cp et passez-le à --import : la Firebase CLI trouve le fichier .overall_export_metadata qu’il contient et le charge. Le dossier et ce fichier doivent garder le nom de l’export.',
  },
  {
    question: 'Puis-je charger des données de production dans l’émulateur sans la formule Blaze ?',
    answer:
      'Oui. L’export géré nécessite la facturation, mais pas deux autres méthodes : un script Admin SDK qui lit la production et écrit dans l’émulateur, ou un export JSON depuis la console (avec Firexport, par exemple) qu’un script de seed écrit dans l’émulateur. Les deux lisent des documents de production, qui comptent dans les 50 000 lectures gratuites par jour.',
  },
  {
    question: 'Comment conserver les données de l’émulateur Firestore entre les redémarrages ?',
    answer:
      'Démarrez-le avec firebase emulators:start --import=./seed --export-on-exit. Il charge le dossier au démarrage et y réécrit les données quand vous l’arrêtez avec Ctrl+C. firebase emulators:export ./seed enregistre à tout moment les données d’un émulateur en cours d’exécution.',
  },
  {
    question: 'Pourquoi l’Emulator UI n’affiche-t-elle pas les données que j’ai chargées ?',
    answer:
      'Le plus souvent à cause de l’ID de projet. L’émulateur garde les données écrites via les SDK par ID de projet, et l’UI affiche celles de l’ID avec lequel l’émulateur a démarré. Initialisez le SDK Admin avec ce même ID. Si les documents sont partis en production, FIRESTORE_EMULATOR_HOST n’était pas défini avant la création du client.',
  },
  {
    question: 'Les règles de sécurité s’appliquent-elles quand j’alimente l’émulateur ?',
    answer:
      'Non. Le SDK Admin se connecte à l’émulateur en tant qu’administrateur : l’alimentation fonctionne donc quelles que soient les règles. Les requêtes de votre application via les SDK client restent vérifiées selon firestore.rules.',
  },
];
