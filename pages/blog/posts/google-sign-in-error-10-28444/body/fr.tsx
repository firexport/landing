import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in French with the English name in parentheses (the console's
// language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        <code>ApiException: 10</code> de l’ancien SDK Google Sign-In et{' '}
        <code>[28444] Developer console is not set up correctly</code> de Credential Manager sont le même problème de
        configuration. L’application qui demande la connexion (son nom de package et le SHA-1 du certificat qui a signé
        ce build) ou l’ID client Web qu’elle a transmis ne correspond pas à ce qui est enregistré dans le projet. C’est
        l’enregistrement qu’il faut corriger, pas le code. Commencez par vérifier que le SHA-1 de la clé qui a signé le
        build que vous exécutez figure dans Firebase.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Même erreur, autre nom.</strong> 10 est le <code>DEVELOPER_ERROR</code> de l’ancien SDK ; 28444 est
            le message de même sens que renvoie Credential Manager. La cause est le nom de package, le SHA-1 de
            signature ou l’ID client Web.{' '}
            <a className="underline underline-offset-2" href="#same-error">Distinguer les erreurs</a>
          </li>
          <li>
            <strong>Enregistrez le SHA-1 de la clé qui a signé le build en cours d’exécution.</strong> La clé de
            débogage, la clé d’importation et la clé de signature d’application de Google Play sont toutes
            différentes. <a className="underline underline-offset-2" href="#sha1">Le SHA-1 de chaque build</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code> attend l’ID client Web.
            </strong>{' '}
            Pas l’ID client Android.{' '}
            <a className="underline underline-offset-2" href="#client-id">La valeur à passer</a>
          </li>
          <li>
            <strong>L’ancien SDK a été supprimé en août 2026.</strong> Avec Credential Manager, la même erreur de
            configuration peut aussi ressembler à une annulation par l’utilisateur.{' '}
            <a className="underline underline-offset-2" href="#credential-manager">Migrer</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">Distinguer les erreurs</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Erreur</th>
              <th>Où</th>
              <th>Signification</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>L’ancien Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. L’application est mal configurée.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. Dans <code>google_sign_in</code> 7 de Flutter,{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>
                Code non documenté. Comme le dit le message, la configuration OAuth ne correspond pas à l’application.
              </td>
            </tr>
            <tr>
              <td>Annulé sans que l’utilisateur ait annulé</td>
              <td>
                Credential Manager (<code>GetCredentialCancellationException</code>, <code>canceled</code> dans
                Flutter)
              </td>
              <td>Des erreurs de configuration sont parfois signalées comme une annulation.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>L’ancien Google Sign-In for Android</td>
              <td>
                Selon la documentation Firebase, l’adresse e-mail d’assistance n’est pas renseignée ou une clé SHA
                manque.
              </td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                Ce n’est pas un problème de configuration. L’appareil n’a pas de compte Google, ou la requête est
                configurée pour ne proposer que les comptes déjà connectés à l’application (
                <a href="#credential-manager">voir plus bas</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Les trois premières ont les mêmes causes. La documentation du plug-in Flutter (
        <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>) cite comme causes fréquentes des erreurs de
        configuration un SHA de signature manquant ou incorrect pour un build, un nom de package incorrect côté serveur
        et un <code>serverClientId</code> manquant ou incorrect. Vérifiez-les dans cet ordre.
      </p>

      <h2 id="sha1">Le SHA-1 de la clé qui a signé ce build</h2>

      <p>
        Google reconnaît l’application qui demande la connexion à son nom de package et au SHA-1 du certificat qui a
        signé l’APK. Le nom de package est l’<code>applicationId</code> de <code>build.gradle</code> (avec le suffixe
        qu’ajoute le type de compilation, le cas échéant), et il doit être identique à celui de l’application Android
        enregistrée dans Firebase. La signature dépend de la façon dont l’application a été installée.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Build installé</th>
              <th>Signé avec</th>
              <th>Où trouver le SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Build de débogage lancé depuis Android Studio</th>
              <td>Le keystore de débogage de cet ordinateur (différent sur chaque ordinateur)</td>
              <td>
                L’entrée debug de <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Build de release que vous avez signé et installé vous-même</th>
              <td>Votre clé d’importation (de release)</td>
              <td>
                L’entrée release de <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Application installée depuis Google Play (tous les canaux)</th>
              <td>La clé de signature d’application détenue par Google</td>
              <td>La page Gérer la signature d’application Play (Manage Play app signing) de la Play Console</td>
            </tr>
            <tr>
              <th scope="row">Application installée via le Partage interne d’application (Internal app sharing)</th>
              <td>Le certificat de test interne de Play</td>
              <td>
                Certificat de test interne (Internal test certificate), sur la page Partage interne d’application de la
                Play Console
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        Ajoutez le SHA-1 trouvé au champ Empreintes de certificat SHA (SHA certificate fingerprints) de l’application
        Android, dans Paramètres du projet (Project settings) &gt; Général (General) &gt; Vos applications (Your apps)
        de la console Firebase, puis téléchargez à nouveau <code>google-services.json</code> pour remplacer le vôtre.
        Firebase crée le client OAuth Android pour cette empreinte. Enregistrez toutes les clés que vous utilisez : la
        connexion fonctionnera quelle que soit la façon dont l’application a été installée.
      </p>

      <ul>
        <li>
          <strong>Si l’application fonctionne quand vous l’installez vous-même, mais pas depuis Play,</strong> il manque
          la clé de signature d’application. Play signe à nouveau l’application avec la clé de signature d’application
          détenue par Google, et non avec votre clé d’importation.
        </li>
        <li>
          <strong>Les nouvelles applications</strong> sont signées par défaut par Play avec trois clés (signature
          prête pour l’informatique quantique). L’aide de la Play Console vous demande alors d’enregistrer les trois
          empreintes auprès de vos fournisseurs d’API.
        </li>
        <li>
          <strong>Une même paire nom de package et SHA-1</strong> ne peut être enregistrée que dans un seul projet, tous
          projets Firebase et Google Cloud confondus. Si vous séparez projets de développement et de production, donnez
          à chaque build son propre nom de package.
        </li>
      </ul>

      <h2 id="client-id">serverClientId attend l’ID client Web</h2>

      <p>
        <code>serverClientId</code> attend l’ID client OAuth de l’application Web de votre projet Google Cloud. C’est la
        valeur utilisée comme destinataire (audience) des jetons d’ID Google : l’ID client Android n’a donc rien à y
        faire.
        Dans un projet Firebase, c’est l’entrée de <code>google-services.json</code> dont le{' '}
        <code>client_type</code> vaut 3, que le plug-in google-services transforme en{' '}
        <code>R.string.default_web_client_id</code>.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            <code>google_sign_in</code> 7 de Flutter
          </strong>{' '}
          lit cette valeur sans <code>serverClientId</code> quand <code>google-services.json</code> contient une entrée
          de client Web. Sinon, ajoutez une application Web au projet Firebase et téléchargez à nouveau le fichier. Sur
          Android, <code>clientId</code> n’est pas utilisé.
        </li>
        <li>
          <strong>Si 28444 est apparu pour la première fois après le passage de 6.x à 7,</strong> soupçonnez{' '}
          <code>serverClientId</code>. L’équipe Flutter explique que l’ancien SDK qu’utilisait 6.x ne validait pas
          toujours cette valeur, si bien qu’une valeur erronée a pu fonctionner (
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">Passer de l’ancien SDK à Credential Manager</h2>

      <p>
        Les API de l’ancien Google Sign-In for Android ont été supprimées dans <code>play-services-auth</code> 22.0.0
        (26 août 2026). À partir de cette version, le code de connexion écrit avec <code>GoogleSignInClient</code> ne
        compile plus : passez à Credential Manager.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ancien SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                L’écran de connexion de <code>GoogleSignInClient</code>
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code> (bouton) ou <code>GetGoogleIdOption</code> (bottom sheet)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> avec <code>setFilterByAuthorizedAccounts(true)</code> et{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                Le même ID client Web dans <code>serverClientId</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> ou une annulation
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code> vaut <code>true</code> par défaut.
          </strong>{' '}
          Les utilisateurs qui ne se sont jamais connectés à l’application obtiennent une{' '}
          <code>NoCredentialException</code> ; pour l’inscription et la première connexion, passez-le à{' '}
          <code>false</code> ou utilisez le flux du bouton.
        </li>
        <li>
          <strong>Sur un émulateur, connectez-vous à un compte Google.</strong> Utilisez une image système avec Google
          APIs. Sans compte sur l’appareil, vous obtenez une <code>NoCredentialException</code>.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>notes de version des services Google Play</Ext> : sens de 10, suppression des API
          Google Sign-In
        </li>
        <li>
          <Ext href={SRC.migration}>Migrer depuis l’ancien Google Sign-In</Ext>,{' '}
          <Ext href={SRC.implementation}>implémenter Sign in with Google avec Credential Manager</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>dépannage de Credential Manager</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>S’authentifier avec Google sur Android (Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>FAQ de dépannage Firebase pour Android</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>le plug-in google-services</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>empreintes SHA et clients OAuth (Aide Firebase)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>Clients OAuth (Aide Google Cloud)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>obtenir le SHA-1</Ext>,{' '}
          <Ext href={SRC.playSigning}>signature d’application Play</Ext>,{' '}
          <Ext href={SRC.internalSharing}>partage interne d’application</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext> (signalement de 28444),{' '}
          <Ext href={SRC.codelab}>codelab Sign in with Google</Ext>
        </li>
      </ul>
    </>
  );
}
