import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment définir des revendications personnalisées dans Firebase Authentication</h1>

      <p className="lead">
        Les revendications personnalisées (custom claims) sont des valeurs que vous associez à un utilisateur Firebase, comme{' '}
        <code>admin: true</code>, et qui sont transmises dans son jeton d’ID. C’est ainsi que la plupart des
        applications attribuent à un utilisateur un rôle que les règles de sécurité et un backend peuvent vérifier. La
        console Firebase ne permet pas de les définir, et ne les affiche même pas : Authentication &gt; Utilisateurs
        (Users) n’a aucun champ pour les revendications. Elles se définissent avec le SDK Admin, et il existe trois
        façons de le faire, selon qui attribue le rôle et à quelle fréquence.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un rôle pour un utilisateur ou quelques-uns, tout de suite',
            what: 'définissez-le depuis l’onglet Utilisateurs (Users) avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'La même revendication pour de nombreux utilisateurs, depuis un terminal',
            what: 'un court script Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Méthode 2',
          },
          {
            when: 'Des rôles qu’attribuent les administrateurs de votre propre application',
            what: 'une Cloud Function appelable.',
            anchor: 'cloud-function',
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
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome, connecter votre compte Google</td>
              <td>Node.js et des identifiants Google Cloud</td>
              <td>Une fonction déployée et du code dans votre application</td>
            </tr>
            <tr>
              <th scope="row">Qui définit les revendications</th>
              <td>Vous, dans la console</td>
              <td>Vous, dans un terminal</td>
              <td>Les administrateurs de votre application</td>
            </tr>
            <tr>
              <th scope="row">Revendications existantes</th>
              <td>Affichées, et conservées sauf si vous les supprimez</td>
              <td>Conservées, et les nouvelles y sont fusionnées</td>
              <td>Conservées, et les nouvelles y sont fusionnées</td>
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

      <h2 id="firebase-console">1. Définir des revendications dans la console Firebase avec Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute <strong>Modifier l’utilisateur</strong> au menu ⋮ de chaque utilisateur dans Authentication &gt;
        Utilisateurs (Users). Sa fenêtre affiche les revendications personnalisées de l’utilisateur sous forme de lignes
        que vous pouvez ajouter, modifier et supprimer, à côté de son e-mail, de son mot de passe, de son profil et de
        ses fournisseurs de connexion. Elle enregistre avec un compte Google que vous connectez, donc il n’y a ni clé de
        compte de service ni code à configurer.
      </p>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Authentication</strong> &gt; <strong>Utilisateurs (Users)</strong>.
        </li>
        <li>
          Survolez la ligne de l’utilisateur, cliquez sur le ⋮ à son extrémité droite, puis sur{' '}
          <strong>Modifier l’utilisateur</strong>.
        </li>
        <li>
          La première fois, la fenêtre vous demande de <strong>Connecter un compte Google</strong> : choisissez le
          compte avec lequel vous êtes connecté à la console et, dans la fenêtre de Google, autorisez-le à gérer les
          utilisateurs de Firebase Authentication.
        </li>
        <li>
          Sous <strong>Revendications personnalisées</strong>, cliquez sur <strong>Ajouter une revendication</strong>,
          saisissez son nom, par exemple <code>admin</code>, et choisissez un type : string, number, boolean, object,
          array ou null. Les objets et les tableaux contiennent eux-mêmes d’autres lignes.
        </li>
        <li>
          Cliquez sur <strong>Enregistrer</strong>. Seul ce que vous avez modifié est enregistré, et les autres
          revendications de l’utilisateur restent telles quelles.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Ce que vérifie la fenêtre</h3>

      <ul>
        <li>
          La taille. Firebase accepte au plus 1 000 octets de revendications par utilisateur. La fenêtre compte les
          octets au fil de la saisie et n’enregistre rien au-delà de la limite.
        </li>
        <li>
          Les noms réservés. Une revendication de premier niveau ne peut pas porter un nom que Firebase réserve à ses
          propres champs du jeton, comme <code>sub</code>, <code>aud</code>, <code>exp</code> ou <code>firebase</code>.
          La fenêtre signale un tel nom avant que vous n’enregistriez.
        </li>
        <li>
          Les modifications faites par quelqu’un d’autre. Si l’utilisateur a changé après l’ouverture de la fenêtre,
          rien n’est enregistré, et vous pouvez lire les dernières valeurs et réessayer.
        </li>
      </ul>

      <p>
        Pour voir les revendications d’un utilisateur sans rien modifier, cliquez sur l’icône d’information, au début
        des actions de la ligne : sa fiche présente l’enregistrement complet de l’utilisateur, revendications
        personnalisées comprises. Pour attribuer un rôle à un utilisateur qui n’existe pas encore, le menu ⋮ du bouton{' '}
        <strong>Ajouter un utilisateur</strong> propose <strong>Avancé</strong>, qui accepte les revendications en même
        temps que le reste. Les enregistrements utilisent les autorisations du compte connecté, qui doivent permettre de
        gérer les utilisateurs de Firebase Authentication. Les données de vos utilisateurs vont de votre navigateur
        directement chez Google, et jamais chez nous. La fonction Modifier l’utilisateur est gratuite dans un
        projet, le projet actif, et dans tous avec Pro.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="La fiche de détails d’un utilisateur que Firexport ajoute à Authentication > Utilisateurs, avec vers le bas ses revendications personnalisées : role admin et team support"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>La fiche de l’icône d’information montre les revendications que la console n’affiche pas, ici un rôle et une équipe.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Définissez et vérifiez les revendications personnalisées Firebase depuis la console, sans script ni clé de
        compte de service.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Définir des revendications avec un script Admin SDK</h2>

      <p>
        Pour attribuer la même revendication à de nombreux utilisateurs, ou pour la garder dans un script que vous
        pouvez réexécuter, utilisez le SDK Admin Firebase depuis Node.js. Le script ci-dessous prend les revendications
        en JSON et autant d’UID ou d’e-mails que vous voulez, et fusionne les revendications avec celles que chaque
        utilisateur possède déjà. Il lui faut un compte qui peut gérer les utilisateurs : un Propriétaire ou un Éditeur
        du projet, ou le rôle Administrateur Firebase Authentication.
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
          Enregistrez le script ci-dessous sous <code>set-claims.mjs</code>, remplacez <code>your-project-id</code> et
          exécutez <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code>.
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> remplace toutes les revendications d’un utilisateur par ce que vous lui
          passez. C’est pourquoi le script lit d’abord les revendications actuelles : l’appeler avec seulement{' '}
          <code>{'{"admin":true}'}</code> supprimerait les autres.
        </li>
        <li>
          Une valeur <code>null</code> supprime cette revendication : <code>{'{"admin":null}'}</code> retire donc le
          rôle.
        </li>
        <li>
          Avec des revendications de plus de 1 000 octets, ou un nom réservé, le SDK Admin lève une erreur, et
          l’utilisateur concerné garde les revendications qu’il avait.
        </li>
      </ul>

      <h2 id="cloud-function">3. Laisser les administrateurs de votre application définir des revendications avec une Cloud Function</h2>

      <p>
        Quand les rôles font partie de votre application, par exemple un écran d’administration où l’on nomme des
        modérateurs, le SDK Admin doit s’exécuter sur un serveur que vous contrôlez. Une Cloud Function appelable est
        l’endroit habituel. Celle ci-dessous permet à un utilisateur dont le jeton indique déjà <code>admin: true</code>{' '}
        de définir les revendications d’un autre utilisateur. Le déploiement de fonctions exige la formule Blaze.
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>Déployez-la avec <code>firebase deploy --only functions</code>, puis appelez-la depuis l’application :</p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        Il faut bien un premier administrateur. Donnez à ce compte sa revendication <code>admin</code> avec la méthode 1
        ou 2.
      </p>

      <h2 id="use-claims">Quand les nouvelles revendications prennent effet, et comment les utiliser</h2>

      <p>
        Les revendications se trouvent dans le jeton d’ID, que Firebase renouvelle environ une fois par heure. Un
        utilisateur voit les nouvelles revendications au prochain renouvellement ou à sa prochaine connexion. Pour les
        obtenir tout de suite, l’application peut appeler <code>getIdToken(true)</code> sur l’utilisateur connecté, puis
        les lire avec <code>getIdTokenResult()</code>. Les règles de sécurité les lisent dans{' '}
        <code>request.auth.token</code> :
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          Les revendications servent à contrôler l’accès, pas à stocker des données de profil. Elles accompagnent
          chaque requête, et Firebase les plafonne à 1 000 octets.
        </li>
        <li>
          L’utilisateur peut lire ses propres revendications en décodant son jeton : n’y mettez donc pas de secrets.
        </li>
        <li>
          Pour obtenir les revendications de tous les utilisateurs dans un seul fichier, exportez les utilisateurs. Le{' '}
          <Link href={guidePath('export-firebase-auth-users')}>guide pour exporter les utilisateurs Firebase Auth</Link>{' '}
          présente trois méthodes.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Peut-on définir des revendications personnalisées dans la console Firebase ?',
    answer:
      'Pas avec la console seule. Authentication > Utilisateurs (Users) n’a aucun champ pour les revendications personnalisées et ne les affiche pas. Elles se définissent avec le SDK Admin, depuis un script, un serveur ou une Cloud Function, ou avec une extension de navigateur comme Firexport, qui ajoute Modifier l’utilisateur à l’onglet Utilisateurs (Users).',
  },
  {
    question: 'Comment voir les revendications personnalisées d’un utilisateur ?',
    answer:
      'La console ne les affiche pas. Avec le SDK Admin, getUser(uid) les renvoie dans customClaims. Dans l’application, getIdTokenResult() les renvoie dans claims pour l’utilisateur connecté. Firexport les affiche dans la fiche d’information de chaque ligne d’Authentication > Utilisateurs (Users).',
  },
  {
    question: 'Pourquoi mon application ne voit-elle pas les nouvelles revendications personnalisées ?',
    answer:
      'Les revendications sont lues dans le jeton d’ID, et le jeton actuel de l’utilisateur a été émis avant que vous ne les définissiez. Firebase le renouvelle dans l’heure, et une nouvelle connexion en fournit un nouveau. Pour les prendre en compte immédiatement, appelez getIdToken(true) sur l’utilisateur connecté.',
  },
  {
    question: 'setCustomUserClaims remplace-t-il les revendications existantes ?',
    answer:
      'Oui. Il remplace les revendications de l’utilisateur par exactement l’objet que vous passez : toute revendication absente de cet objet est supprimée. Lisez les revendications actuelles avec getUser() et fusionnez-y votre modification, comme le fait le script ci-dessus. Passer null les supprime toutes.',
  },
  {
    question: 'Quelle taille peuvent atteindre les revendications personnalisées Firebase ?',
    answer:
      'Au plus 1 000 octets pour l’ensemble des revendications d’un utilisateur, en JSON. Les noms de premier niveau que Firebase utilise pour ses propres champs du jeton sont réservés : acr, amr, at_hash, aud, auth_time, azp, cnf, c_hash, exp, firebase, iat, iss, jti, nbf, nonce et sub.',
  },
];
