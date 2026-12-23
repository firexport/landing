import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Commands, error messages and the CLI's columns (Version, Runtime) stay in English.
// Deprecation and decommission are “obsolescence” and “mise hors service”, as in Google Cloud's French docs.

export default function Body() {
  return (
    <>
      <p className="lead">
        Le 30 octobre 2026, l’environnement d’exécution Node.js 20 de Cloud Functions a été mis hors service
        (decommission). Vous ne pouvez plus déployer ni mettre à jour de fonctions sur Node.js 20, si bien que{' '}
        <code>firebase deploy</code> s’arrête sur l’erreur ci-dessous. La correction tient en une ligne de{' '}
        <code>functions/package.json</code>. Si vous n’avez que des fonctions de 2e génération, passez à Node.js 24 ;
        si vous avez des fonctions de 1re génération, passez à Node.js 22.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Il n’y a pas que les déploiements.</strong> Les fonctions déjà déployées tournent encore, mais ne
            reçoivent plus de correctifs de sécurité et peuvent être désactivées, sans date fixée.{' '}
            <a className="underline underline-offset-2" href="#dates">Les dates et leur sens</a>
          </li>
          <li>
            <strong>Changez une ligne et redéployez.</strong> Définissez <code>engines.node</code> sur{' '}
            <code>{'"24"'}</code> ou <code>{'"22"'}</code>. Si <code>firebase.json</code> contient <code>runtime</code>,
            c’est cette valeur qui prime. <a className="underline underline-offset-2" href="#upgrade">Comment faire</a>
          </li>
          <li>
            <strong>24 pour la 2e génération, 22 pour la 1re.</strong> Node.js 22 est le dernier environnement
            d’exécution des fonctions de 1re génération : elles doivent passer à la 2e génération avant la fin de
            Node.js 22, le 31 octobre 2027.{' '}
            <a className="underline underline-offset-2" href="#first-gen">Fonctions de 1re génération</a>
          </li>
          <li>
            <strong>Si vous mettez à jour les SDK, vérifiez deux points.</strong> <code>firebase-functions</code> 7 a
            supprimé <code>functions.config()</code>, et <code>firebase-admin</code> 14 ne fonctionne qu’à partir de
            Node.js 22. <a className="underline underline-offset-2" href="#sdk">Versions des SDK</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">Les dates et leur sens</h2>

      <p>
        Voici le <Ext href={SRC.runtimeSupport}>calendrier de prise en charge des environnements d’exécution</Ext> de
        Google Cloud. Pendant la période d’obsolescence (deprecation), vous pouvez encore déployer ; après la mise hors
        service (decommission), vous ne pouvez plus ni créer ni mettre à jour de fonctions sur cet environnement
        d’exécution.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Environnement d’exécution</th>
              <th>Fonctions qui peuvent l’utiliser</th>
              <th>Obsolescence</th>
              <th>Mise hors service</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1re génération, 2e génération</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1re génération, 2e génération</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1re génération, 2e génération</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>2e génération uniquement</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Voici ce qui change à la mise hors service.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Pendant l’obsolescence</th>
              <th>Après la mise hors service</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Déployer ou mettre à jour</th>
              <td>Oui</td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Fonctions déjà déployées</th>
              <td>S’exécutent</td>
              <td>S’exécutent, mais peuvent être désactivées</td>
            </tr>
            <tr>
              <th scope="row">Correctifs de sécurité de Node.js et de l’OS</th>
              <td>Oui</td>
              <td>Aucun</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La politique ne fixe aucune date de désactivation. Une fonction qui tourne bien aujourd’hui ne peut plus être
        redéployée au moment où vous devez corriger un bug, et vous ne savez pas quand elle risque de s’arrêter.
        Impossible non plus de contourner le blocage : même si vous désactivez la vérification d’environnement
        d’exécution de la CLI, le serveur bloque de son côté (
        <Ext href={SRC.cliExperiments}>code source de la CLI</Ext>).
      </p>

      <h2 id="upgrade">Passer à Node.js 24 ou 22</h2>

      <ol>
        <li>
          <strong>Vérifiez la génération et l’environnement d’exécution de chaque fonction.</strong> Exécutez{' '}
          <code>firebase functions:list</code>. Dans la colonne Version, <code>v1</code> correspond à la 1re génération
          et <code>v2</code> à la 2e ; la colonne Runtime indique l’environnement d’exécution actuel.
        </li>
        <li>
          <strong>Choisissez une version.</strong> L’environnement d’exécution se définit par codebase (en général le
          dossier <code>functions</code>), et non par fonction. Si au moins une fonction est de 1re génération,
          choisissez 22 ; si toutes sont de 2e génération, choisissez 24. Node.js 24 reste utilisable jusqu’au
          31 octobre 2028, mais n’est pas compatible avec la 1re génération. La liste des versions de la documentation
          Firebase ne mentionne pas encore 24, mais le calendrier de Cloud l’indique pour la 2e génération, et la
          Firebase CLI le prend en charge depuis la version 14.26.0.
        </li>
        <li>
          <strong>
            Changez une ligne dans <code>package.json</code>.
          </strong>{' '}
          La valeur est un seul numéro de version majeure. Avec une plage comme <code>{'>=22'}</code> ou{' '}
          <code>22.x</code>, la CLI échoue avec l’erreur{' '}
          <code>Detected node engine ... which is not a supported version</code>.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            Si <code>firebase.json</code> contient <code>runtime</code>, la CLI utilise d’abord cette valeur : c’est
            alors elle qu’il faut modifier.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Utilisez la même version de Node.js en local et en CI.</strong> L’émulateur exécute vos fonctions avec
          le Node.js installé sur la machine. Si les versions diffèrent, il affiche seulement l’avertissement{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code> et les exécute
          quand même sous Node.js 20 : vos tests tournent alors sur une autre version que la production.
        </li>
        <li>
          <strong>Déployez.</strong> Exécutez <code>firebase deploy --only functions</code>, puis vérifiez que la
          colonne Runtime de <code>firebase functions:list</code> indique désormais <code>nodejs24</code> (ou{' '}
          <code>nodejs22</code>).
        </li>
      </ol>

      <h2 id="sdk">Versions des SDK</h2>

      <p>Si vous mettez à jour les SDK en même temps que Node.js, vérifiez les points suivants.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>À vérifier</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                Peut déployer <code>nodejs22</code> à partir de la 13.11.0 et <code>nodejs24</code> à partir de la
                14.26.0.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                Avant la 6.2.0, du code ESM avec un <code>await</code> au niveau supérieur plante sur Node.js 22.12 et
                versions ultérieures. La 7.0.0 a supprimé <code>functions.config()</code> : l’appeler provoque une
                erreur d’exécution.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                La 14 ne fonctionne qu’à partir de Node.js 22 et doit être utilisée avec{' '}
                <code>firebase-functions</code> 7.3.0 ou version ultérieure (dépendance peer). La 13 fonctionne à partir
                de Node.js 18.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Si vous utilisez encore <code>functions.config()</code>, gardez <code>firebase-functions</code> en 6.x et ne
        changez que Node.js. Les déploiements avec <code>functions.config()</code> échoueront aussi après mars 2027 :
        d’ici là, passez aux <Ext href={SRC.configEnv}>variables d’environnement ou à Secret Manager</Ext>.
      </p>

      <h2 id="first-gen">Fonctions de 1re génération</h2>

      <p>
        Le dernier environnement d’exécution utilisable par les fonctions de 1re génération est Node.js 22, qui sera mis
        hors service le 31 octobre 2027. D’ici là, elles doivent passer à la 2e génération. Les avertissements de la
        Firebase CLI 15.35.0 donnent 2028-10-31 comme date de mise hors service de Node.js 22, mais c’est la date du
        calendrier de Google Cloud, 2027-10-31, qui fait foi (
        <Ext href={SRC.cliRuntimeTable}>code source de la CLI</Ext>). Comme on ne peut pas convertir directement une
        fonction en gardant le même nom, Firebase recommande de déployer la fonction de 2e génération sous un nouveau
        nom, d’y migrer le trafic, puis de supprimer celle de 1re génération (
        <Ext href={SRC.upgrade}>guide de mise à niveau</Ext>). Voici les points qui peuvent coincer pendant la
        migration.
      </p>

      <ul>
        <li>
          <strong>Les URL changent.</strong> Pour les fonctions HTTP, appelables et de file d’attente de tâches, un
          nouveau nom signifie une nouvelle URL. Faites pointer vos applications et vos webhooks vers la nouvelle URL,
          puis supprimez l’ancienne fonction avec <code>firebase functions:delete</code>.
        </li>
        <li>
          <strong>Les événements sont traités deux fois.</strong> Tant que les deux fonctions coexistent, les
          déclencheurs d’événements comme ceux de Firestore ou de Storage exécutent les deux pour un même événement.
          Faites en sorte que deux exécutions donnent le même résultat.
        </li>
        <li>
          <strong>Certaines choses manquent.</strong> La 2e génération n’a ni <code>functions.config()</code> ni
          déclencheurs d’événements Analytics, et les déclencheurs Authentication de création et de suppression
          d’utilisateurs (<code>onUserCreated</code>, <code>onUserDeleted</code>) sont encore en version Preview.
        </li>
        <li>
          <strong>Les valeurs par défaut diffèrent.</strong> Une instance traite par défaut jusqu’à 80 requêtes à la
          fois, et le compte de service par défaut devient le compte de service par défaut Compute Engine. Si vous
          stockez dans des variables globales des valeurs propres à chaque requête, ou si vous avez accordé des
          autorisations IAM au compte de service par défaut App Engine, vous devez corriger cela.
        </li>
      </ul>

      <h2 id="extensions">Extensions</h2>

      <p>
        Les extensions installées tournent elles aussi sur Cloud Functions, et c’est la version de l’extension qui
        détermine leur environnement d’exécution. Firebase recommande de mettre à jour les extensions vers leur dernière
        version.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        Le service d’extensions Firebase sera arrêté le 31 mars 2027. Les extensions installées continueront de
        s’exécuter ensuite, mais les fonctionnalités de gestion, comme les mises à jour, ne seront plus disponibles. La
        plupart reposent sur des fonctions de 1re génération : elles peuvent s’arrêter ou être désactivées une fois leur
        environnement d’exécution mis hors service. Si vous comptez continuer à utiliser ce que fait une extension,
        prévoyez aussi de le reprendre dans votre propre fonction.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>Calendrier de prise en charge des environnements d’exécution</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notes de version de Cloud Functions</Ext> : dates, sens de l’obsolescence et de
          la mise hors service, prise en charge de Node.js 22 en 1re génération et de Node.js 24 en 2e génération
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>Gérer les fonctions (définir la version de Node.js)</Ext>,{' '}
          <Ext href={SRC.faq}>questions fréquentes sur Cloud Functions</Ext> : <code>engines</code> et{' '}
          <code>runtime</code>, environnement d’exécution des extensions
        </li>
        <li>
          Code source de la Firebase CLI 15.35.0 :{' '}
          <Ext href={SRC.cliRuntimes}>vérification de l’environnement d’exécution et message d’erreur</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>dates des environnements d’exécution</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            lecture d’<code>engines</code>
          </Ext>
          , <Ext href={SRC.cliEmulator}>choix de Node.js par l’émulateur</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>vérifications côté serveur</Ext>
        </li>
        <li>
          Notes de version de <Ext href={SRC.toolsReleases}>firebase-tools</Ext>,{' '}
          <Ext href={SRC.functionsReleases}>firebase-functions</Ext> et{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext>,{' '}
          <Ext href={SRC.configEnv}>configuration de l’environnement</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>Passer de la 1re à la 2e génération</Ext>,{' '}
          <Ext href={SRC.comparison}>comparaison des générations</Ext>,{' '}
          <Ext href={SRC.authEvents}>déclencheurs Authentication</Ext>,{' '}
          <Ext href={SRC.extensionsFaq}>questions fréquentes sur les extensions</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>référence d’extension.yaml</Ext>
        </li>
      </ul>
    </>
  );
}
