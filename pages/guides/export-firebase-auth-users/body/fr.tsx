import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment exporter les utilisateurs de Firebase Authentication</h1>

      <p className="lead">
        L’onglet Utilisateurs (Users) de Firebase Authentication liste tous les comptes de votre projet, mais ne
        permet pas de les télécharger : son seul menu contient les paramètres de hachage du mot de passe. Il existe
        trois façons de sortir vos utilisateurs dans un fichier. Celle qui convient dépend de l’usage du fichier :
        une liste à lire, à partager ou à envoyer par e-mail, ou un transfert vers un autre projet.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Une liste d’utilisateurs pour un tableur, tout de suite',
            what: 'exportez-la depuis l’onglet Utilisateurs (Users) avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Transférer des utilisateurs vers un autre projet, mots de passe compris',
            what: 'firebase auth:export, puis firebase auth:import.',
            anchor: 'firebase-cli',
            method: 'Méthode 2',
          },
          {
            when: 'Un export planifié, ou des colonnes à votre façon',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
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
              <th>2. Firebase CLI</th>
              <th>3. Script Admin SDK</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome</td>
              <td>Node.js et la Firebase CLI</td>
              <td>Node.js et des identifiants Google Cloud</td>
            </tr>
            <tr>
              <th scope="row">Formats</th>
              <td>CSV avec une ligne d’en-tête, ou JSON</td>
              <td>CSV sans ligne d’en-tête, ou JSON</td>
              <td>CSV avec une ligne d’en-tête (ou ce que votre code écrit)</td>
            </tr>
            <tr>
              <th scope="row">Dates</th>
              <td>ISO 8601</td>
              <td>Millisecondes depuis l’epoch</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">Revendications personnalisées</th>
              <td>Incluses</td>
              <td>Incluses</td>
              <td>Incluses</td>
            </tr>
            <tr>
              <th scope="row">Hachages de mot de passe</th>
              <td>Jamais lus</td>
              <td>Inclus (rôle Éditeur ou Propriétaire)</td>
              <td>Exclus</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exporter depuis la console Firebase avec Firexport</h2>

      <p>
        Dans la console Firebase, <strong>Authentication</strong> &gt; <strong>Utilisateurs (Users)</strong> affiche
        vos utilisateurs dans un tableau, une page à la fois, sans rien pour les télécharger.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute un bouton Exporter à ce tableau.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Authentication</strong> et l’onglet{' '}
          <strong>Utilisateurs (Users)</strong>.
        </li>
        <li>
          Cliquez sur <strong>Exporter</strong>, à droite du bouton <strong>Ajouter un utilisateur (Add user)</strong>.
          Firexport parcourt toutes les pages du tableau et télécharge un seul fichier CSV. Pour du JSON, ouvrez le
          menu <strong>⋮</strong> à côté du bouton et choisissez <strong>Exporter en JSON</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="L’onglet Utilisateurs de Firebase Authentication, avec le bouton Exporter que Firexport ajoute à côté du bouton Ajouter un utilisateur, menu ouvert"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Le bouton Exporter se trouve à droite du bouton Ajouter un utilisateur. Son menu propose CSV et JSON.</figcaption>
      </figure>

      <p>Ce qui se retrouve dans le fichier :</p>
      <ul>
        <li>
          L’enregistrement complet de chaque utilisateur, sous les noms du SDK Admin :{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>,{' '}
          <code>phoneNumber</code>, <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code>, ainsi que les dates de création, de connexion et de jeton en ISO 8601 (UTC).
        </li>
        <li>
          Les noms de colonnes sont en anglais quelle que soit la langue de la console : chaque export a donc les
          mêmes colonnes.
        </li>
      </ul>

      <p>
        Les hachages de mot de passe ne sont jamais lus, et les données de vos utilisateurs restent dans votre
        navigateur : le fichier y est construit, et il ne va nulle part ailleurs que dans vos téléchargements. Aucune
        clé de compte de service ni CLI à configurer : cela fonctionne dans la session de console où vous êtes déjà
        connecté. L’extension fonctionne dans Chrome et les autres navigateurs basés sur Chromium. Firexport est
        gratuit dans un projet, le projet actif, et fonctionne dans tous les projets avec Pro.
      </p>

      <h3 id="user-details">Un utilisateur à la fois</h3>

      <p>
        Pour vérifier un seul utilisateur, survolez sa ligne. Une icône d’information, au début des actions de la
        ligne, ouvre une fiche avec l’enregistrement complet : nom à afficher, e-mail validé, fournisseurs, dates de
        connexion et de jeton, revendications personnalisées et seconds facteurs. L’icône de copie de la fiche place
        l’utilisateur dans le presse-papiers en JSON.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="La fiche de détails d’un utilisateur à côté du tableau Utilisateurs, avec les fournisseurs, les dates de connexion, les revendications personnalisées et un second facteur"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>La fiche montre ce que le tableau Utilisateurs laisse de côté.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exportez vos utilisateurs Firebase depuis la console, sans CLI ni clé de compte de service.
      </InstallCta>

      <h2 id="firebase-cli">2. Exporter avec la Firebase CLI</h2>

      <p>
        La commande <code>auth:export</code> de la Firebase CLI télécharge tous les comptes d’un projet dans un seul
        fichier. Elle est faite pour transférer des utilisateurs vers un autre projet avec <code>auth:import</code>,
        elle inclut donc les hachages de mot de passe et les sels. Cela fait aussi du fichier un identifiant sensible :
        tenez-le à l’écart des drives partagés et des e-mails. Les champs de hachage et de sel exigent un compte avec
        le rôle Éditeur ou Propriétaire sur le projet.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          Le nom du fichier détermine le format : <code>users.json</code> ou <code>users.csv</code>.
        </li>
        <li>
          Le CSV n’a pas de ligne d’en-tête. Ses colonnes suivent un ordre fixe : UID, e-mail, e-mail validé, hachage
          du mot de passe, sel, nom et URL de la photo, quatre colonnes par fournisseur pour Google, Facebook, Twitter
          et GitHub, puis date de création, date de dernière connexion, numéro de téléphone et quelques autres. La{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=fr" target="_blank" rel="noopener noreferrer">
            référence auth:export
          </a>{' '}
          de Google les liste. Les dates sont en millisecondes depuis l’epoch.
        </li>
        <li>
          Le JSON garde les noms propres à l’API : <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code>, et <code>customAttributes</code> pour les
          revendications personnalisées (une chaîne JSON).
        </li>
        <li>
          Seuls les mots de passe hachés avec le scrypt de Firebase sont exportés. Les utilisateurs importés avec un
          autre algorithme qui ne se sont pas connectés depuis sortent avec des champs de hachage et de sel vides.
        </li>
      </ul>

      <p>
        Pour transférer les utilisateurs, importez le fichier dans l’autre projet avec les paramètres de hachage de
        l’ancien projet (Authentication &gt; Utilisateurs (Users) &gt; <strong>⋮</strong> &gt;{' '}
        <strong>Paramètres de hachage du mot de passe (Password hash parameters)</strong>). Les utilisateurs gardent
        leurs UID et peuvent se connecter avec le même mot de passe.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Exporter avec un script Admin SDK</h2>

      <p>
        Pour des colonnes à votre façon, ou un export qui s’exécute selon un planning, un court script Node.js avec le
        SDK Admin Firebase liste tous les utilisateurs et écrit un CSV avec une ligne d’en-tête. Il lui faut un compte
        qui peut lire les utilisateurs : un Propriétaire ou un Éditeur du projet, ou le rôle Lecteur Firebase
        Authentication.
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
          Enregistrez le script ci-dessous sous <code>export-users.mjs</code>, remplacez{' '}
          <code>your-project-id</code> et exécutez <code>node export-users.mjs</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Si un appel échoue parce que l’API exige un projet de quota (« requires a quota project »), exécutez{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> et réessayez.
        </li>
        <li>
          <code>listUsers</code> renvoie les utilisateurs dans l’ordre des UID, pas par date d’inscription. Triez les
          lignes si vous avez besoin de cet ordre.
        </li>
        <li>
          Le SDK ne renvoie les hachages de mot de passe qu’à un compte qui a l’autorisation{' '}
          <code>firebaseauth.configs.getHashConfig</code>, et le script les laisse de côté dans tous les cas. Pour
          transférer des utilisateurs avec leurs mots de passe, utilisez la méthode 2.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'La console Firebase peut-elle exporter les utilisateurs d’Authentication ?',
    answer:
      'Non. L’onglet Utilisateurs (Users) a un champ de recherche, Ajouter un utilisateur (Add user), un bouton d’actualisation et un menu dont le seul élément est Paramètres de hachage du mot de passe (Password hash parameters). Pour mettre les utilisateurs dans un fichier, il faut la Firebase CLI (firebase auth:export), le SDK Admin, ou une extension de navigateur qui ajoute un bouton Exporter à cet onglet.',
  },
  {
    question: 'Comment obtenir la liste de tous les e-mails des utilisateurs dans Firebase ?',
    answer:
      'Exportez les utilisateurs et gardez la colonne de l’e-mail. Dans un script Admin SDK, récupérez user.email depuis listUsers.',
  },
  {
    question: 'L’export inclut-il les mots de passe des utilisateurs ?',
    answer:
      'Aucune méthode ne donne les mots de passe en clair, car Firebase ne les stocke jamais. firebase auth:export inclut les hachages de mot de passe et les sels, dont firebase auth:import se sert pour transférer des utilisateurs avec des mots de passe qui fonctionnent. Firexport ne lit jamais les hachages, et le SDK Admin ne les renvoie qu’avec une autorisation supplémentaire.',
  },
  {
    question: 'Comment transférer des utilisateurs vers un autre projet Firebase ?',
    answer:
      'Exécutez firebase auth:export users.json sur l’ancien projet, puis firebase auth:import users.json sur le nouveau avec --hash-algo=SCRYPT et la clé de hachage, le séparateur de sel, le nombre de tours et le coût mémoire indiqués dans les Paramètres de hachage du mot de passe (Password hash parameters) de l’ancien projet. Un fichier sans hachages, issu de Firexport ou d’un script, obligerait chaque utilisateur à mot de passe à réinitialiser son mot de passe.',
  },
  {
    question: 'Puis-je ouvrir l’export dans Excel ou Google Sheets ?',
    answer:
      'Oui. Toutes les méthodes présentées ici écrivent du CSV, que les deux ouvrent. Le CSV de Firexport et celui du script commencent par une marque d’ordre des octets, donc Excel lit les noms dans toutes les langues. Si les noms s’affichent mal dans un CSV qui n’en a pas, importez-le avec Données > À partir d’un fichier texte/CSV (Data > From Text/CSV) et réglez Origine du fichier (File Origin) sur 65001 : Unicode (UTF-8).',
  },
];
