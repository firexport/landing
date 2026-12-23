import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment importer du CSV et du JSON dans Firestore</h1>

      <p className="lead">
        La console Firebase ajoute les documents Firestore un par un, avec Ajouter un document (Add document), et n’a
        aucun bouton pour charger un fichier. L’import fourni par Google, <code>gcloud firestore import</code>, ne lit
        que les fichiers d’export propres à Firestore, pas le CSV ni le JSON. Il existe trois façons de faire entrer un
        fichier dans une collection. Celle qui convient dépend de la taille du fichier et de sa provenance.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un fichier CSV ou JSON dans une collection, tout de suite',
            what: 'importez-le depuis la vue en panneau (Panel view) de la console avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Un très gros fichier, une tâche planifiée, ou des conversions à votre façon',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Une base de données entière depuis un autre projet ou une sauvegarde',
            what: 'export et import gérés avec gcloud (l’import ne lit ni le CSV ni le JSON).',
            anchor: 'gcloud-import',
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
              <th>3. Import géré avec gcloud</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome, connecter votre compte Google</td>
              <td>Node.js et des identifiants Google Cloud</td>
              <td>Un bucket Cloud Storage et gcloud</td>
            </tr>
            <tr>
              <th scope="row">Lit</th>
              <td>CSV, JSON, JSON Lines ou texte collé</td>
              <td>CSV, JSON, JSON Lines (ce que votre code lit)</td>
              <td>Uniquement les fichiers d’export propres à Firestore</td>
            </tr>
            <tr>
              <th scope="row">Types de champs</th>
              <td>Choisis champ par champ, avec un aperçu</td>
              <td>Ce que votre code convertit</td>
              <td>Conservés depuis l’export</td>
            </tr>
            <tr>
              <th scope="row">Documents existants</th>
              <td>Laisser, remplacer ou fusionner</td>
              <td>Créer, remplacer ou fusionner</td>
              <td>Écrasés</td>
            </tr>
            <tr>
              <th scope="row">Facturation activée</th>
              <td>Inutile</td>
              <td>Inutile</td>
              <td>Obligatoire (formule Blaze)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Importer depuis la console Firebase avec Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute une icône d’import à la vue en panneau (Panel view) de Firestore, au bout à droite de la ligne{' '}
        <strong>Ajouter un document (Add document)</strong> de chaque collection. Elle écrit avec un compte Google que
        vous connectez : aucune clé de compte de service ni code à configurer.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Firestore Database</strong> &gt; <strong>Données (Data)</strong> en{' '}
          <strong>vue en panneau (Panel view)</strong> et cliquez sur la collection dans laquelle importer.
        </li>
        <li>
          Cliquez sur l’icône d’import au bout à droite de la ligne <strong>Ajouter un document (Add document)</strong>.
        </li>
        <li>
          Choisissez ou déposez un fichier CSV, JSON ou JSON Lines, ou passez à <strong>Coller du texte</strong> et
          cliquez sur <strong>Lire</strong>.
        </li>
        <li>
          Vérifiez le type de chaque champ et la provenance des ID de documents, et choisissez ce qui se passe si un
          document existe déjà.
        </li>
        <li>
          La première fois, la fenêtre vous demande de <strong>Connecter un compte Google</strong> : choisissez le
          compte qui peut écrire dans le projet et autorisez l’accès dans la fenêtre de Google. Cliquez ensuite sur{' '}
          <strong>Importer</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="La vue en panneau de Firestore dans la console Firebase, avec l’icône d’import que Firexport ajoute au bout de la ligne Ajouter un document"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>L’icône d’import se trouve au bout à droite de la ligne Ajouter un document, dans la collection à remplir.</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="La fenêtre d’import après la lecture d’un CSV : trois documents, huit champs et un type choisi pour chaque champ"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Chaque colonne devient un champ avec un type suggéré. La colonne Document ID fournit les ID.</figcaption>
      </figure>

      <h3 id="field-types">Types de champs et ID de documents</h3>

      <ul>
        <li>
          Les cellules CSV sont du texte, et le JSON n’a ni horodatages ni références. Firexport suggère donc un type
          pour chaque champ d’après ses valeurs : Chaîne, Entier, Nombre (double), Booléen, Horodatage, Référence, Point
          géographique ou Octets (base64), ou Ne pas importer. Il n’en suggère un que si toutes les valeurs y
          correspondent, et vous pouvez tous les changer.
        </li>
        <li>
          Les horodatages peuvent être au format ISO 8601 (<code>2026-10-01T09:30:00Z</code>),{' '}
          <code>2026-10-01 09:30:00</code> dans le fuseau horaire de votre navigateur, ou en millisecondes. Les
          références peuvent être un chemin comme <code>users/u1</code>. Les valeurs dans les maps et les tableaux
          gardent leur type JSON, donc les données imbriquées ont leur place dans du JSON : une colonne CSV est toujours
          un seul champ de premier niveau.
        </li>
        <li>
          Les ID de documents viennent d’une colonne que vous choisissez, des clés d’un objet JSON, ou sont de nouveaux
          ID aléatoires. Une colonne <code>Document ID</code> est choisie pour vous, donc un fichier exporté par
          Firexport s’importe tel quel. Les ID écrits comme des chemins, par exemple <code>/users/u1</code>, utilisent
          leur dernier segment.
        </li>
        <li>
          Un aperçu montre le premier document tel qu’il sera écrit, avec le type de chaque valeur. Les lignes qui ne
          peuvent pas être écrites, comme une valeur qui ne correspond pas à son type ou un ID répété, sont listées et
          laissées de côté avant tout envoi.
        </li>
      </ul>

      <h3 id="existing-documents">Si un document existe déjà</h3>

      <p>
        <strong>Le laisser</strong>, le choix par défaut, ne crée que de nouveaux documents : les lignes dont l’ID
        existe déjà échouent et sont listées. <strong>Le remplacer</strong> donne au document exactement les champs du
        fichier. <strong>Le fusionner</strong> écrit les champs du fichier, y compris dans les maps, et conserve les
        autres champs du document. Les nouveaux ID aléatoires ne correspondent jamais à un document existant.
      </p>

      <figure>
        <img
          src={importRun}
          alt="Les trois choix pour les documents existants, un aperçu du premier document avec ses types et le bouton Importer 3 documents"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>La fenêtre indique où vont les documents avant que vous ne lanciez l’import.</figcaption>
      </figure>

      <p>
        Chaque document correspond à une écriture Firestore, facturée au projet. Firexport envoie jusqu’à 500
        écritures par seconde et relance celles qui ont échoué pour une raison temporaire. Quand toutes les lignes sont
        écrites, la fenêtre se ferme avec une courte notification ; si certaines ont échoué, elle les liste, propose un
        rapport CSV et peut reprendre. Les écritures utilisent les autorisations du compte connecté, donc les règles de
        sécurité ne s’appliquent pas. Votre fichier va de votre navigateur directement chez Google, et jamais chez
        nous. Les fichiers et le texte collé peuvent atteindre 100 Mo.
      </p>

      <InstallCta slug={guide.slug}>
        Importez un fichier CSV ou JSON dans Firestore depuis la console, sans script ni clé de compte de service.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Importer avec un script Admin SDK</h2>

      <p>
        Pour un fichier de plus de 100 Mo, un import qui s’exécute selon un planning, ou des conversions à votre façon,
        un script Node.js avec le SDK Admin Firebase écrit lui-même les lignes. Celui ci-dessous lit un CSV avec une
        ligne d’en-tête, un tableau JSON, un objet JSON indexé par ID de document, ou du JSON Lines, et écrit un
        document par ligne. Il lui faut un compte qui peut écrire dans Firestore : un Propriétaire ou un Éditeur du
        projet, ou le rôle Utilisateur Cloud Datastore.
      </p>

      <ol>
        <li>
          Installez le SDK et un analyseur CSV : <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          Connectez-vous pour obtenir des identifiants locaux : <code>gcloud auth application-default login</code>.
          Sur un serveur, faites plutôt pointer <code>GOOGLE_APPLICATION_CREDENTIALS</code> vers une clé de compte de
          service.
        </li>
        <li>
          Enregistrez le script ci-dessous sous <code>import-to-firestore.mjs</code>, remplacez{' '}
          <code>your-project-id</code>, réglez <code>TYPES</code> selon vos champs, et exécutez{' '}
          <code>node import-to-firestore.mjs orders.csv orders</code>.
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Les cellules CSV sont du texte : le script ne convertit que les champs listés dans <code>TYPES</code> et
          garde les autres comme chaînes. Une cellule vide devient un champ absent. Les valeurs JSON gardent leur type,
          et les maps et les tableaux sont écrits tels quels, sauf un tableau placé directement dans un autre tableau,
          que Firestore refuse.
        </li>
        <li>
          Toutes les lignes sont converties avant la moindre écriture : une valeur incorrecte arrête donc le script en
          indiquant sa ligne et son champ, au lieu de laisser un import à moitié fait.
        </li>
        <li>
          Avec <code>MODE</code> réglé sur <code>&apos;create&apos;</code>, les documents existants restent intacts et
          leurs lignes sont listées comme en échec. <code>&apos;set&apos;</code> les remplace et{' '}
          <code>&apos;merge&apos;</code> y ajoute les champs du fichier. Les lignes sans ID reçoivent un nouvel ID
          aléatoire à chaque exécution : exécuter le script deux fois les duplique donc.
        </li>
        <li>
          <code>BulkWriter</code> regroupe les écritures par lots, démarre à 500 par seconde et accélère autant que la
          règle 500/50/5 de Firestore le permet, et relance les écritures qui ont échoué pour une raison temporaire. La
          collection peut être un chemin de sous-collection, comme <code>users/u1/orders</code>. Comme la méthode 1, le
          script contourne les règles de sécurité, et chaque document correspond à une écriture.
        </li>
      </ul>

      <h2 id="gcloud-import">3. Copier une base de données entière avec l’import géré de gcloud</h2>

      <p>
        <code>gcloud firestore import</code>, également disponible sur la page Importer/Exporter (Import/Export) de
        Firestore dans la console Google Cloud, est l’import géré de Firestore. Il ne lit que ce que{' '}
        <code>gcloud firestore export</code> a écrit dans un bucket Cloud Storage, au format propre de Firestore, pas
        du CSV ni du JSON. Utilisez-le pour restaurer une sauvegarde, ou pour copier des collections d’un projet ou
        d’une base de données à l’autre en gardant leurs types intacts.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>La facturation doit être activée (formule Blaze). L’import compte une écriture par document.</li>
        <li>
          Un import écrase les documents de même ID et laisse les autres documents en place. Il ne déclenche pas Cloud
          Functions.
        </li>
        <li>
          Votre compte a besoin du rôle Propriétaire, Propriétaire Cloud Datastore ou Administrateur
          d’importation/exportation Cloud Datastore. Pour importer depuis le bucket d’un autre projet, l’agent de
          service Firestore du projet de destination,{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code>, doit avoir accès à ce bucket.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'La console Firebase peut-elle importer un fichier CSV ou JSON dans Firestore ?',
    answer:
      'Non. L’onglet Données (Data) de Firestore ajoute les documents un par un avec Ajouter un document (Add document), et gcloud firestore import ne lit que les fichiers d’export propres à Firestore. Pour charger un fichier CSV ou JSON, il faut un script Admin SDK, ou une extension de navigateur comme Firexport qui ajoute un import à la console.',
  },
  {
    question: 'Comment importer un fichier JSON dans Firestore ?',
    answer:
      'Utilisez un tableau JSON d’objets, un par document, ou un objet indexé par ID de document. Dans Firexport, cliquez sur l’icône d’import de la ligne Ajouter un document (Add document) de la collection et choisissez le fichier ; les maps et les tableaux gardent leur type JSON. Avec le SDK Admin, lisez le fichier et écrivez chaque objet avec BulkWriter, comme dans le script ci-dessus.',
  },
  {
    question: 'Comment les horodatages et les références sont-ils importés ?',
    answer:
      'Le CSV et le JSON ne peuvent pas porter les types Firestore : un horodatage dans un fichier n’est donc que du texte tant que rien ne le convertit. Firexport le convertit quand vous réglez le type du champ sur Horodatage, Référence ou Point géographique. Dans un script, convertissez-le vous-même, par exemple avec Timestamp.fromDate(new Date(value)) ou db.doc(path).',
  },
  {
    question: 'Les règles de sécurité s’appliquent-elles à un import ?',
    answer:
      'Non. L’import de Firexport, le SDK Admin et gcloud écrivent tous avec les autorisations IAM d’un compte, et les règles de sécurité ne s’appliquent qu’aux SDK client. Vérifiez les données, et le compte, avant d’importer.',
  },
  {
    question: 'Combien coûte un import dans Firestore ?',
    answer:
      'Chaque document importé correspond à une écriture, quelle que soit la méthode. Avec la formule Spark gratuite, cela entre dans les 20 000 écritures par jour, et les écritures au-delà échouent jusqu’à la réinitialisation du quota. Avec Blaze, les écritures au-delà du quota gratuit sont facturées au tarif de l’emplacement de votre base de données.',
  },
];
