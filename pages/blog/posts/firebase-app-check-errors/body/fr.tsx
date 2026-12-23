import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in French with the English name in parentheses (the console's
// language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        Les erreurs App Check surviennent à l’une de deux étapes : quand l’application obtient un jeton auprès de son
        fournisseur d’attestation (Play Integrity, App Attest, reCAPTCHA), ou quand un service Firebase vérifie ce
        jeton. Si la première étape échoue, la seconde échoue aussi : ne vous arrêtez donc pas à l’erreur du service,
        cherchez d’abord l’erreur d’échange de jetons et corrigez les valeurs enregistrées pour votre plateforme. Les
        émulateurs, les simulateurs et localhost ne peuvent pas, par nature, passer l’attestation : ils utilisent un
        jeton de débogage.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Trouvez d’abord l’étape qui a échoué.</strong> Si l’échange de jetons se termine par une erreur 403,
            c’est un problème de configuration du fournisseur ; si seul le service refuse les requêtes, sans erreur
            d’échange, le jeton est absent ou non valide.{' '}
            <a className="underline underline-offset-2" href="#which-step">Les distinguer par le message</a>
          </li>
          <li>
            <strong>En développement, utilisez un jeton de débogage.</strong> Les émulateurs, les simulateurs, localhost
            et les builds signés avec la clé de débogage ne passent pas une vraie attestation.{' '}
            <a className="underline underline-offset-2" href="#debug-token">Comment l’enregistrer</a>
          </li>
          <li>
            <strong>Chaque plateforme a des valeurs qui doivent correspondre.</strong> Sur Android, le SHA-256 du
            certificat de signature ; sur Apple, le Team ID et l’environnement production d’App Attest ; sur le web, les
            domaines de la clé reCAPTCHA.{' '}
            <a className="underline underline-offset-2" href="#platforms">Causes par plateforme</a>
          </li>
          <li>
            <strong>Depuis le 2 novembre 2026, App Check est appliqué automatiquement à AI Logic.</strong> Vous ne
            pouvez le reporter que jusqu’au 21 janvier 2027.{' '}
            <a className="underline underline-offset-2" href="#ai-logic">Que faire</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">Trouver l’étape en échec d’après le message</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Message</th>
              <th>Étape en échec</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android : <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>Obtention du jeton. Le serveur App Check n’a pas accepté le résultat de Play Integrity.</td>
            </tr>
            <tr>
              <td>
                Apple : <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>Obtention du jeton. Le résultat d’App Attest ou de DeviceCheck n’a pas été accepté.</td>
            </tr>
            <tr>
              <td>
                Web : <code>HTTP status: 403. (appCheck/fetch-status-error)</code>, puis <code>appCheck/throttled</code>
              </td>
              <td>
                Obtention du jeton. Le résultat reCAPTCHA n’a pas été accepté, et le SDK ne réessaie pas pendant 24
                heures.
              </td>
            </tr>
            <tr>
              <td>
                Cloud Storage : <code>Firebase App Check token is invalid.</code> (dans le SDK Web,{' '}
                <code>storage/unauthorized-app</code>)
              </td>
              <td>Utilisation du jeton. Il est absent ou non valide.</td>
            </tr>
            <tr>
              <td>
                Fonctions appelables (callable) : <code>functions/unauthenticated</code>
              </td>
              <td>
                Utilisation du jeton. Une fonction avec <code>enforceAppCheck: true</code> l’a refusé. Un jeton Auth
                incorrect donne le même code ; c’est la ligne <code>AppCheck token was rejected</code> du journal de la
                fonction qui permet de les distinguer.
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database : <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>Utilisation du jeton. Il n’est pas valide.</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic : <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                Utilisation du jeton. Voir la section <a href="#ai-logic">AI Logic</a>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Faute de jeton, les requêtes adressées au service ne portent aucun jeton valide (le SDK Web joint à la place un
        jeton factice). Même si l’erreur visible vient du service, vérifiez donc d’abord si une erreur d’obtention du
        jeton apparaît aussi dans les journaux. Après un échec, le SDK attend avant de réessayer : sur le web, 24 heures
        après une erreur 403 ou 404 ; sur Android et Apple, 24 heures après une erreur 400 ou 404 ; et jusqu’à 4 heures
        après les autres erreurs. Cet état ne vit qu’en mémoire : après avoir corrigé la configuration, redémarrez
        l’application ou rechargez la page avant de vérifier.
      </p>

      <h2 id="debug-token">Un jeton de débogage pendant le développement</h2>

      <p>
        Les émulateurs et les simulateurs ne sont pas reconnus comme des appareils valides, et les builds de débogage
        qui ne sont pas sur Google Play ne passent pas Play Integrity. Par principe, on n’ajoute pas localhost à une clé
        reCAPTCHA. Dans ces environnements, activez le fournisseur de débogage et enregistrez dans la console le jeton
        qu’il écrit dans les journaux.
      </p>

      <ol>
        <li>
          <strong>N’activez le fournisseur de débogage que dans les builds de développement.</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>Lancez l’application et cherchez le jeton de débogage dans les journaux.</strong> Les SDK récents
          l’affichent sous la forme <code>{'Firebase App Check debug token: <UUID>'}</code> (dans logcat sur Android,
          la console Xcode sur Apple, la console du navigateur sur le web).
        </li>
        <li>
          <strong>Enregistrez le jeton.</strong> Dans la console Firebase, ouvrez l’onglet Applications (Apps) d’App
          Check, puis choisissez Gérer les jetons de débogage (Manage debug tokens) dans le menu ⋮ de l’application.
          Chaque application peut en avoir jusqu’à 20.
        </li>
      </ol>

      <ul>
        <li>
          <strong>Les jetons changent.</strong> Un nouveau jeton est créé sur Android quand vous effacez les données de
          l’application ou la réinstallez, sur Apple quand vous la réinstallez, et sur le web quand vous utilisez un
          autre profil de navigateur ou effacez les données du site. Le nouveau jeton doit être enregistré à son tour.
        </li>
        <li>
          <strong>En CI, transmettez un jeton déjà enregistré.</strong> Sur le web, la chaîne du jeton dans{' '}
          <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code> ; sur Android, l’argument d’instrumentation{' '}
          <code>firebaseAppCheckDebugSecret</code> ; sur Apple, la variable d’environnement du schéma{' '}
          <code>AppCheckDebugToken</code> ; dans Flutter, le paramètre <code>debugToken</code>.
        </li>
        <li>
          <strong>Traitez le jeton comme un mot de passe.</strong> Ne le mettez pas dans le dépôt, et gardez le
          fournisseur de débogage et son jeton hors des builds de production.
        </li>
      </ul>

      <h2 id="platforms">Causes par plateforme</h2>

      <h3 id="android">Android (Play Integrity)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptôme</th>
              <th>Cause</th>
              <th>Correctif</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Échoue seulement sur les émulateurs ou les builds de débogage</th>
              <td>
                Les émulateurs ne sont pas des appareils valides, et Google Play ne connaît pas la signature de
                débogage.
              </td>
              <td>Jeton de débogage</td>
            </tr>
            <tr>
              <th scope="row">L’application téléchargée depuis Play échoue</th>
              <td>
                Vous avez enregistré le SHA-256 de la clé d’importation. Avec la signature d’application Play, Google
                signe à nouveau l’application avec la clé de signature d’application.
              </td>
              <td>
                Enregistrer dans App Check le SHA-256 du certificat de la clé de signature d’application affiché sur la
                page Gérer la signature d’application Play (Manage Play app signing) de la Play Console
              </td>
            </tr>
            <tr>
              <th scope="row">Une application distribuée hors de Play échoue</th>
              <td>
                Par défaut, seules les versions de l’application reconnues par Google Play (PLAY_RECOGNIZED) passent.
              </td>
              <td>
                Dans les paramètres Play Integrity d’App Check, passer PLAY_RECOGNIZED à Non requis (Not required) et
                relever l’intégrité minimale de l’appareil à Intégrité de l’appareil (Device integrity)
              </td>
            </tr>
            <tr>
              <th scope="row">
                Échoue à mesure que les utilisateurs augmentent (<code>TOO_MANY_REQUESTS</code>, -8)
              </th>
              <td>
                Les projets Cloud non associés dans la Play Console sont limités à 10 000 requêtes Play Integrity par
                jour.
              </td>
              <td>
                Dans la section API Play Integrity de la Play Console, associer le projet Firebase avec Associer un
                projet Cloud (Link Cloud project), puis demander plus de quota si besoin. Seules les applications
                présentes sur Google Play peuvent être associées.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple (App Attest, DeviceCheck)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptôme</th>
              <th>Cause</th>
              <th>Correctif</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Échoue sur le simulateur</th>
              <td>Le simulateur n’est pas un appareil valide.</td>
              <td>Jeton de débogage</td>
            </tr>
            <tr>
              <th scope="row">Seuls les builds installés depuis Xcode échouent</th>
              <td>
                Ajouter la capability App Attest règle l’environnement sur development, et App Check n’accepte pas les
                résultats de cet environnement. Les builds TestFlight et App Store utilisent toujours production.
              </td>
              <td>Régler App Attest Environment sur production dans le fichier d’entitlements</td>
            </tr>
            <tr>
              <th scope="row">Échoue sur tous les appareils</th>
              <td>Le Team ID enregistré dans Firebase n’est pas celui de l’application.</td>
              <td>Saisir le bon Team ID pour l’application Apple dans les paramètres du projet Firebase</td>
            </tr>
            <tr>
              <th scope="row">Échoue sur Mac ou dans les extensions d’application</th>
              <td>App Attest n’est pas pris en charge dans ces environnements.</td>
              <td>
                Ajouter DeviceCheck comme fournisseur de secours. Pour DeviceCheck, enregistrer dans App Check la clé
                (.p8) créée sur le site Apple Developer et son ID de clé
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter : le fournisseur choisi n’est pas utilisé sur les appareils réels</th>
              <td>
                Appeler d’abord <code>FirebaseApp.configure()</code> dans AppDelegate fait ignorer{' '}
                <code>providerApple</code>.
              </td>
              <td>
                Supprimer <code>configure()</code> d’AppDelegate et n’utiliser que{' '}
                <code>Firebase.initializeApp()</code> en Dart
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web (reCAPTCHA)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptôme</th>
              <th>Cause</th>
              <th>Correctif</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Échoue seulement sur le site déployé</th>
              <td>Le domaine ne figure pas dans la liste des domaines de la clé reCAPTCHA.</td>
              <td>
                Ajouter le domaine dans les paramètres de la clé. La prise en compte peut prendre jusqu’à 30 minutes
              </td>
            </tr>
            <tr>
              <th scope="row">Échoue sur localhost</th>
              <td>Les clés de production n’incluent pas localhost.</td>
              <td>Jeton de débogage</td>
            </tr>
            <tr>
              <th scope="row">Échoue après un changement de clé</th>
              <td>La classe du fournisseur et la valeur enregistrée dans Firebase ne vont pas ensemble.</td>
              <td>
                Clé Enterprise : <code>ReCaptchaEnterpriseProvider</code> dans le code et la clé de site dans Firebase.
                Clé v3 : <code>ReCaptchaV3Provider</code> dans le code et la clé secrète dans Firebase
              </td>
            </tr>
            <tr>
              <th scope="row">Échoue encore après la correction</th>
              <td>Après une erreur 403 ou 404, le SDK ne retente pas l’échange de jetons pendant 24 heures.</td>
              <td>Recharger la page. Cet état ne vit qu’en mémoire.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic : App Check appliqué automatiquement depuis le 2 novembre 2026</h2>

      <p>
        Depuis le 2 novembre 2026, Firebase applique automatiquement App Check à Firebase AI Logic dans les projets qui
        ne l’appliquaient pas. Les requêtes sans jeton valide sont bloquées, de même que celles des versions de
        l’application publiées sans App Check. Deux erreurs d’AI Logic mentionnent App Check.
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>La première</strong> signifie qu’une requête sans jeton App Check valide a appelé un modèle qui fait
          souvent l’objet d’abus. Configurez App Check et appliquez-le. Pendant le développement, utilisez le
          fournisseur de débogage.
        </li>
        <li>
          <strong>La seconde</strong> signifie que le projet a été jugé inactif et n’applique pas App Check. Si vous
          l’appliquez déjà et que l’erreur apparaît quand même, vérifiez la protection contre la relecture (replay
          protection) : quand elle est activée, y compris en mode Monitor only, seuls les jetons à usage limité
          (limited-use tokens) sont acceptés.
        </li>
      </ul>

      <p>
        Si des versions sans App Check sont encore entre les mains des utilisateurs, vous pouvez repousser la date à
        laquelle App Check est appliqué. Il suffit de changer la date du sélecteur Applique (Enforces) sur la ligne
        Firebase AI Logic de l’onglet API (APIs) d’App Check ; le 21 janvier 2027 est la dernière date possible. Si la
        ligne indique déjà Appliqué (Enforced), changez la date, puis, dans Configurer (Set up) sur cette ligne, passez
        la Protection de référence (Baseline protection) à Unenforced (monitoring only) et la protection contre la
        relecture à Disabled : ce n’est qu’ainsi qu’App Check
        cesse d’être appliqué. Google le déconseille : publiez donc avant cette date une version qui intègre App Check.
      </p>

      <h2 id="before-enforcing">Avant de l’appliquer à d’autres services</h2>

      <ul>
        <li>
          <strong>Regardez d’abord les métriques.</strong> L’onglet API (APIs) d’App Check répartit les requêtes de
          chaque service en requêtes validées (Verified), de clients obsolètes (Outdated client, sans jeton), d’origine
          inconnue (Unknown origin) et non valides (Invalid). Une fois App Check appliqué, seules les requêtes validées
          passent : appliquez-le quand presque toutes les requêtes récentes sont validées.
        </li>
        <li>
          <strong>Les anciennes versions de l’application sont bloquées.</strong> Les versions sans le SDK App Check
          voient leurs requêtes refusées dès que vous appliquez App Check.
        </li>
        <li>
          <strong>La prise d’effet peut prendre jusqu’à 15 minutes.</strong> Ne jugez pas le résultat dès qu’App Check
          est appliqué.
        </li>
        <li>
          <strong>Dans Cloud Functions, App Check ne peut être appliqué qu’aux fonctions appelables.</strong>{' '}
          Ajoutez <code>enforceAppCheck: true</code> et redéployez pour que cela prenne effet. App Check ne peut pas
          être appliqué aux fonctions <code>onRequest</code> : vérifiez-y vous-même le jeton avec l’Admin SDK.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>Présentation d’App Check</Ext>,{' '}
          <Ext href={SRC.enforcement}>activer l’application d’App Check</Ext>,{' '}
          <Ext href={SRC.metrics}>surveiller les métriques</Ext>,{' '}
          <Ext href={SRC.debugTokenLimit}>limite de jetons de débogage (REST)</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Fournisseur Play Integrity</Ext>,{' '}
          <Ext href={SRC.playQuota}>quota Play Integrity</Ext>,{' '}
          <Ext href={SRC.androidDebug}>fournisseur de débogage pour Android</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>Fournisseur App Attest</Ext>,{' '}
          <Ext href={SRC.deviceCheck}>fournisseur DeviceCheck</Ext>,{' '}
          <Ext href={SRC.appleDebug}>fournisseur de débogage pour Apple</Ext>,{' '}
          <Ext href={SRC.appAttestEnvironment}>environnement App Attest (Apple)</Ext>,{' '}
          <Ext href={SRC.appAttestSupport}>où App Attest est disponible (Apple)</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>Fournisseur reCAPTCHA Enterprise</Ext>,{' '}
          <Ext href={SRC.recaptchaV3}>fournisseur reCAPTCHA v3</Ext>,{' '}
          <Ext href={SRC.recaptchaKey}>créer une clé reCAPTCHA</Ext>,{' '}
          <Ext href={SRC.webDebug}>fournisseur de débogage pour le web</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Fournisseur de débogage pour Flutter</Ext>,{' '}
          <Ext href={SRC.flutterActivate}>
            <code>activate()</code> dans <code>firebase_app_check</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>App Check pour AI Logic</Ext>,{' '}
          <Ext href={SRC.aiLogicErrors}>codes d’erreur d’AI Logic</Ext>,{' '}
          <Ext href={SRC.functions}>App Check pour Cloud Functions</Ext>,{' '}
          <Ext href={SRC.customBackend}>vérifier les jetons dans votre propre backend</Ext>
        </li>
        <li>
          Code source des SDK : <Ext href={SRC.jsThrottle}>limitation des tentatives sur le web</Ext>,{' '}
          <Ext href={SRC.jsPlaceholder}>jeton factice sur le web</Ext>,{' '}
          <Ext href={SRC.jsStorage}>refus de Storage</Ext>,{' '}
          <Ext href={SRC.androidError}>message d’erreur Android</Ext>,{' '}
          <Ext href={SRC.androidBackoff}>nouvelles tentatives sur Android</Ext>,{' '}
          <Ext href={SRC.appleBackoff}>nouvelles tentatives sur Apple</Ext>,{' '}
          <Ext href={SRC.callableServer}>refus des fonctions appelables</Ext>
        </li>
      </ul>
    </>
  );
}
