import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment renommer un document Firestore (modifier son ID)</h1>

      <p className="lead">
        Firestore ne sait pas renommer un document. L’ID d’un document fait partie de son chemin, et ni la console
        Firebase ni les SDK ne permettent de le modifier. Renommer revient à recréer le document sous le nouvel ID et à
        supprimer l’ancien, avec tout le contenu de ses sous-collections, auxquelles la suppression d’un document ne
        touche pas. Il existe trois façons de le faire, selon ce qui se trouve sous le document.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un document, avec ses sous-collections, tout de suite',
            what: 'modifiez son ID depuis la vue en panneau (Panel view) de la console avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Plus de 250 documents en dessous, ou de nombreux documents à renommer',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Un petit document sans sous-collections, et rien à installer',
            what: 'copiez-le à la main dans la console.',
            anchor: 'by-hand',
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
              <th>3. À la main dans la console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome, connecter votre compte Google</td>
              <td>Node.js et des identifiants Google Cloud</td>
              <td>Aucune</td>
            </tr>
            <tr>
              <th scope="row">Sous-collections</th>
              <td>Déplacées, à tous les niveaux</td>
              <td>Déplacées, à tous les niveaux</td>
              <td>Laissées sur place</td>
            </tr>
            <tr>
              <th scope="row">Valeurs des champs</th>
              <td>Conservées à l’identique</td>
              <td>Conservées, sauf un double comme 2.0, qui devient un entier</td>
              <td>Ressaisies</td>
            </tr>
            <tr>
              <th scope="row">Tout ou rien</th>
              <td>Oui, une seule écriture</td>
              <td>Oui, en un seul lot (jusqu’à 10 Mio)</td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Taille</th>
              <td>Jusqu’à 250 documents</td>
              <td>Aucune limite</td>
              <td>Quelques champs</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Modifier l’ID depuis la console Firebase avec Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute <strong>Modifier l’ID du document</strong> au menu ⋮ de chaque document dans la vue en panneau (Panel
        view) de Firestore. Elle déplace le document et tout le contenu de ses sous-collections vers le nouvel ID en une
        seule écriture : tout se fait, ou rien ne se fait. Elle écrit avec un compte Google que vous connectez, donc il
        n’y a ni clé de compte de service ni code à configurer.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Firestore Database</strong> &gt; <strong>Données (Data)</strong> en{' '}
          <strong>vue en panneau (Panel view)</strong> et cliquez sur la collection qui contient le document.
        </li>
        <li>
          Survolez le document dans la liste et cliquez sur le ⋮ qui apparaît à gauche de son ID, puis sur{' '}
          <strong>Modifier l’ID du document</strong>.
        </li>
        <li>
          La première fois, la fenêtre vous demande de <strong>Connecter un compte Google</strong> : choisissez le
          compte avec lequel vous êtes connecté à la console et autorisez l’accès dans la fenêtre de Google.
        </li>
        <li>
          Saisissez le nouvel ID dans <strong>Nouvel ID du document</strong> et cliquez sur{' '}
          <strong>Modifier l’ID</strong>. Un document sans sous-collections est déplacé immédiatement.
        </li>
        <li>
          S’il a des sous-collections, Firexport les lit d’abord et indique combien de documents seront déplacés,
          combien d’écritures cela demande et combien de lectures il a fallu pour vérifier. Cliquez sur{' '}
          <strong>Déplacer</strong>. La console ouvre ensuite le document sous son nouvel ID.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Ce qui bloque un déplacement</h3>

      <ul>
        <li>
          Un document existe déjà au nouvel ID, ou en dessous. Firexport n’écrase jamais rien : l’écriture est refusée
          et rien ne change.
        </li>
        <li>
          L’un des documents a changé après sa lecture par Firexport. Sinon, l’ancien contenu arriverait sous le nouvel
          ID pendant que le nouveau contenu serait supprimé : rien n’est donc écrit, et vous pouvez réessayer.
        </li>
        <li>
          Plus de 250 documents, ou plus que ce qu’une écriture peut contenir (10 Mio). Firexport s’arrête avant
          d’écrire quoi que ce soit ; utilisez la méthode 2.
        </li>
        <li>
          Un ID que Firestore n’accepte pas : un ID qui contient <code>/</code>, qui vaut <code>.</code> ou{' '}
          <code>..</code>, qui commence et finit par <code>__</code>, ou qui dépasse 1 500 octets. Les espaces au début
          ou à la fin font partie de l’ID, et le champ les conserve donc.
        </li>
      </ul>

      <p>
        Chaque champ garde exactement sa valeur et son type, car Firexport écrit ce qu’il a lu dans Firestore et non ce
        que la console affiche. Les écritures utilisent les autorisations du compte connecté, donc les règles de
        sécurité ne s’appliquent pas. Les documents vont de votre navigateur directement chez Google, et jamais chez
        nous. La fonction Modifier l’ID du document est gratuite dans un projet, le projet actif, et dans tous avec Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Modifiez l’ID d’un document Firestore depuis la console, avec ses sous-collections, en une seule écriture.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Le déplacer avec un script Admin SDK</h2>

      <p>
        Pour un document sous lequel se trouvent plus de 250 documents, ou pour renommer de nombreux documents, un
        script Node.js avec le SDK Admin Firebase fait le même déplacement. Celui ci-dessous lit le document et toutes
        les sous-collections qui se trouvent dessous, puis recrée chaque document au nouveau chemin et supprime les
        anciens. Le nouveau chemin peut aussi se trouver dans une autre collection : le même script sert donc à
        déplacer un document. Il lui faut un compte qui peut écrire dans Firestore : un Propriétaire ou un Éditeur du
        projet, ou le rôle Utilisateur Cloud Datastore.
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
          Enregistrez le script ci-dessous sous <code>rename-document.mjs</code>, remplacez{' '}
          <code>your-project-id</code> et exécutez <code>node rename-document.mjs users/alice users/alice-smith</code>.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> renvoie aussi un emplacement qui a des sous-collections mais aucun champ propre
          (les ID en italique dans la console), si bien que le script atteint les documents qui se trouvent dessous.
          L’emplacement lui-même n’est pas copié : il apparaît au nouveau chemin dès que ses sous-collections y
          arrivent.
        </li>
        <li>
          Avec <code>ONE_BATCH</code> activé, chaque création et chaque suppression passent dans un seul lot. Si un
          document existe déjà au nouveau chemin, ou si l’un d’eux a changé après sa lecture par le script, Firestore
          rejette le lot et rien n’est écrit.
        </li>
        <li>
          Un lot peut contenir jusqu’à 10 Mio. Pour une arborescence plus grande, réglez <code>ONE_BATCH</code> sur{' '}
          <code>false</code> : le script copie tout avec <code>BulkWriter</code> et ne supprime les anciens documents
          que si chaque copie a été écrite. Ce n’est pas du tout ou rien : n’écrivez donc pas dans ces documents
          pendant son exécution.
        </li>
        <li>
          Comme la méthode 1, il contourne les règles de sécurité. Les horodatages, les références, les geopoints et
          les octets gardent leur type, et <code>useBigInt</code> garde exacts les entiers au-delà de 2<sup>53</sup>.
          Seule chose que le SDK Admin ne peut pas conserver : un double sans partie décimale, comme <code>2.0</code>,
          est lu comme un simple nombre et réécrit sous la forme de l’entier <code>2</code>.
        </li>
      </ul>

      <h2 id="by-hand">3. Le copier à la main dans la console</h2>

      <p>
        Pour un document avec quelques champs et aucune sous-collection, la console suffit. Il faut deux écritures qui
        ne sont pas liées entre elles, et vous ressaisissez chaque valeur.
      </p>

      <ol>
        <li>Ouvrez le document et notez le nom, le type et la valeur de chaque champ.</li>
        <li>
          Dans la même collection, cliquez sur <strong>Ajouter un document (Add document)</strong>, saisissez le nouvel
          ID dans <strong>ID du document (Document ID)</strong> et ajoutez les mêmes champs avec les mêmes types.
          Cliquez sur <strong>Enregistrer (Save)</strong>.
        </li>
        <li>
          Vérifiez le nouveau document, puis ouvrez le menu ⋮ de l’ancien et cliquez sur{' '}
          <strong>Supprimer le document (Delete document)</strong>.
        </li>
      </ol>

      <p>
        Surveillez les types au fur et à mesure : un nombre saisi dans un champ de type chaîne reste une chaîne, et un
        horodatage doit être ressaisi avec le type horodatage. Les sous-collections ne suivent pas. Il faudrait copier
        chacune de la même façon, un document à la fois.
      </p>

      <h2 id="what-changes">Ce que change un nouvel ID</h2>

      <p>Quelle que soit la méthode, le document sous le nouvel ID est un nouveau document. Cela a quelques conséquences.</p>

      <ul>
        <li>
          <strong>Date de création.</strong> Chaque document déplacé reçoit de nouvelles dates de création et de mise à
          jour.
        </li>
        <li>
          <strong>Références.</strong> Les champs de type référence des autres documents pointent toujours vers
          l’ancien chemin, tout comme les ID stockés sous forme de chaînes, par exemple un <code>ownerId</code>.
          Mettez-les à jour vous-même.
        </li>
        <li>
          <strong>Cloud Functions et écouteurs.</strong> Chaque document déplacé active les déclencheurs de création et
          de suppression, et les applications qui écoutent la collection voient un document supprimé et un autre
          ajouté.
        </li>
        <li>
          <strong>Coût.</strong> Chaque document déplacé compte pour une écriture et une suppression sur la facture,
          plus les lectures pour le trouver et le lire.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Peut-on renommer un document dans Firestore ?',
    answer:
      'Pas directement. Firestore n’a pas d’opération de renommage, et l’ID d’un document ne peut plus changer une fois celui-ci créé. Pour renommer un document, créez-en un avec le nouvel ID et les mêmes données, puis supprimez l’ancien. La fonction Modifier l’ID du document de Firexport et le script Admin SDK ci-dessus font les deux en une seule écriture.',
  },
  {
    question: 'Renommer un document déplace-t-il ses sous-collections ?',
    answer:
      'Seulement si vous les déplacez aussi. Les sous-collections sont rattachées au chemin du document, pas à ses données : copier les champs les laisse donc sur place, et supprimer l’ancien document ne les supprime pas non plus. Firexport et le script ci-dessus déplacent toutes les sous-collections, à tous les niveaux, avec le document.',
  },
  {
    question: 'Puis-je renommer une collection dans Firestore ?',
    answer:
      'Non. Une collection n’existe qu’à travers les documents qu’elle contient : la renommer revient donc à déplacer chaque document vers le nouveau nom de collection. Ni la console ni Firexport ne le font en une seule étape ; un script qui effectue le déplacement ci-dessus pour chaque document, si.',
  },
  {
    question: 'Qu’advient-il des références à l’ancien document ?',
    answer:
      'Elles pointent toujours vers l’ancien chemin, qui n’existe plus après le déplacement. Firestore ne met à jour ni les champs de référence ni les ID stockés dans d’autres documents : retrouvez-les et mettez-les à jour après le renommage.',
  },
  {
    question: 'Combien coûte le renommage d’un document Firestore ?',
    answer:
      'Chaque document déplacé correspond à une écriture et une suppression, plus les lectures pour le trouver, lui et ses sous-collections. Firexport affiche ce nombre avant que vous ne cliquiez sur Déplacer. Avec la formule Spark gratuite, cela entre dans les 20 000 écritures et les 20 000 suppressions par jour.',
  },
];
