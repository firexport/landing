import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// French. The same article as en.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Firebase and Google Cloud console controls are named in French with the English name in
// parentheses (the console's language follows the account and may be English).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('fr');

export default function Body() {
  return (
    <>
      <p className="lead">
        Depuis le 1er septembre 2026, le prix de Firebase Remote Config dépend de la fréquence à laquelle les
        applications récupèrent leur configuration. Les 100 000 premiers fetchs par jour sont gratuits dans toutes les
        formules. Au-delà, les projets Blaze paient chaque fetch et les projets Spark finissent par être limités. La
        plupart des applications restent sous la barre. Que la vôtre y reste dépend moins du nombre de vos utilisateurs
        que d’un réglage dans votre code : l’intervalle minimal de fetch.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Moins de 100 000 fetchs par jour</strong> par projet : rien ne change, avec Spark comme avec Blaze.{' '}
            <a className="underline underline-offset-2" href="#count">Comment vérifier</a>
          </li>
          <li>
            <strong>Un projet Spark existant au-dessus de la barre</strong> : passer à Blaze avant le 15 novembre 2026
            repousse le début de la facturation du 1er décembre 2026 au 1er février 2027.{' '}
            <a className="underline underline-offset-2" href="#dates">Les dates</a>
          </li>
          <li>
            <strong>Au-dessus de la barre avec Blaze</strong> : 0,06 $ pour 10 000 fetchs, et 0,01 $ pour 10 000 au-delà
            de 10 millions par jour. 1 million de fetchs par jour coûte environ 162 $ par mois.{' '}
            <a className="underline underline-offset-2" href="#estimate">Votre estimation</a>
          </li>
          <li>
            <strong>L’intervalle par défaut de 12 heures</strong> limite un appareil à environ deux fetchs par jour. Un
            intervalle plus court, <code>fetch(0)</code>, les mises à jour en temps réel et les chargements côté serveur
            sont ce qui fait dépasser la barre.{' '}
            <a className="underline underline-offset-2" href="#reduce">Les solutions</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">Les tarifs</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark (sans frais)</th>
              <th>Blaze (paiement à l’usage)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Jusqu’à 100 000 fetchs par jour</th>
              <td>Gratuit</td>
              <td>Gratuit</td>
            </tr>
            <tr>
              <th scope="row">De 100 001 à 10 000 000 par jour</th>
              <td>Limitation, après une période de grâce de 30 jours</td>
              <td>0,06 $ pour 10 000 (0,000006 $ l’unité)</td>
            </tr>
            <tr>
              <th scope="row">Plus de 10 000 000 par jour</th>
              <td>Limitation</td>
              <td>0,01 $ pour 10 000 (0,000001 $ l’unité)</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing, déploiements, personnalisation</th>
              <td>Inclus</td>
              <td>Inclus</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          Les 100 000 s’entendent <strong>par projet</strong>. Une application Android, une application iOS et un site
          web du même projet se les partagent.
        </li>
        <li>
          Ils s’entendent <strong>par jour</strong>, et un jour calme ne compense pas un jour chargé. Un jour de lancement
          à un million de fetchs coûte 5,40 $, même si le reste du mois reste sous les 100 000.
        </li>
        <li>
          Ni votre code ni la version de votre SDK n’ont à changer. Firebase compte les fetchs de son côté, dans les deux
          formules.
        </li>
      </ul>

      <h2 id="dates">Quand la nouvelle tarification s’applique à votre projet</h2>

      <p>
        Les projets qui ont activé Remote Config avant le 1er septembre 2026 ont d’abord droit à une période de
        transition. Laquelle dépend de la formule du projet :
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Votre projet</th>
              <th>Les nouvelles règles s’appliquent</th>
              <th>Plus de 100 000 fetchs par jour</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A commencé à utiliser Remote Config le 1er septembre 2026 ou après</td>
              <td>Déjà</td>
              <td>Spark : limitation après 30 jours. Blaze : facturation.</td>
            </tr>
            <tr>
              <td>Existant, en formule Blaze</td>
              <td>À partir du 1er février 2027</td>
              <td>Facturation. Rien à faire.</td>
            </tr>
            <tr>
              <td>Existant, en formule Spark, passé à Blaze avant le 15 novembre 2026</td>
              <td>À partir du 1er février 2027</td>
              <td>Facturation</td>
            </tr>
            <tr>
              <td>Existant, qui reste en formule Spark</td>
              <td>À partir du 1er décembre 2026</td>
              <td>Limitation après 30 jours</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La page des tarifs ne dit pas ce qu’il advient d’un projet Spark passé à Blaze entre le 15 novembre et le
        1er décembre. Si c’est ce que vous prévoyez, comptez sur une facturation à partir du 1er décembre.
      </p>

      <h3 id="upgrade-before-november-15">Faut-il passer à Blaze avant le 15 novembre ?</h3>

      <ul>
        <li>
          <strong>Si votre projet fait moins de 100 000 fetchs par jour</strong>, non. Spark continue de fonctionner comme
          avant, et Blaze aussi.
        </li>
        <li>
          <strong>S’il en fait plus, ou s’en approche</strong>, passer à Blaze avant le 15 novembre vous laisse deux
          mois, décembre et janvier, pour réduire les fetchs avant toute facturation. L’alternative, avec Spark, c’est la
          limitation, ce qui est pire que quelques dollars pour la plupart des applications.
        </li>
        <li>
          Blaze associe le projet à un compte Cloud Billing et n’a pas de plafond de dépenses. Les autres produits
          gardent leur utilisation sans frais, et vous ne payez que ce qui la dépasse. Configurez une alerte budgétaire
          au moment du passage (
          <a href="#alerts">voir plus bas</a>).
        </li>
      </ul>

      <h3 id="throttling">Ce que signifie la limitation avec Spark</h3>

      <p>
        Le premier jour où un projet Spark dépasse 100 000 fetchs déclenche une période de grâce de 30 jours, pendant
        laquelle chaque fetch est encore servi. Le décompte ne s’interrompt pas et ne repart pas de zéro si
        l’utilisation repasse sous la barre entre-temps. À partir du 31e jour, les fetchs au-delà du 100 000e de chaque
        jour sont refusés. L’application continue de fonctionner, mais un appareil dont le fetch est refusé garde les
        valeurs qu’il a déjà, ou ses valeurs par défaut intégrées à l’application : un déploiement, un test A/B ou un
        kill switch ne l’atteint pas. Les administrateurs du projet reçoivent des e-mails et voient une bannière dans la
        console à l’approche de la limite : un avertissement dans votre boîte de réception, c’est le moment de regarder.
      </p>

      <h2 id="count">Compter vos fetchs</h2>

      <p>Un fetch est une requête qui atteint le serveur Remote Config :</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Compte</th>
              <th>Ne compte pas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> et <code>fetchAndActivate()</code> quand ils vont jusqu’au serveur
              </td>
              <td>
                Les mêmes appels faits pendant l’intervalle minimal de fetch, auxquels le SDK répond depuis l’appareil
              </td>
            </tr>
            <tr>
              <td>Le téléchargement qui suit une mise à jour en temps réel</td>
              <td>Le maintien de la connexion en temps réel</td>
            </tr>
            <tr>
              <td>La lecture du modèle avec l’API REST ou un Admin SDK, Remote Config côté serveur compris</td>
              <td>
                <code>activate()</code>, <code>getString()</code> et toute autre lecture de valeurs sur l’appareil
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Les appels que d’autres produits Firebase font en interne ne comptent pas non plus. Pour voir combien de fetchs
        fait votre projet :
      </p>

      <ul>
        <li>
          <strong>Console Firebase</strong> :{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">Utilisation et facturation (Usage and billing)</a>,
          section Remote Config. Avec Spark, la carte de progression du quota compare les fetchs du jour à 100 000. Avec
          Blaze, un graphique à barres répartit chaque jour entre les paliers de prix.
        </li>
        <li>
          <strong>Console Google Cloud</strong> : IAM et administration &gt; Quotas et limites du système (IAM &amp;
          Admin &gt; Quotas &amp; System Limits), filtré sur{' '}
          <code>firebaseremoteconfig.googleapis.com</code>, dans les deux formules. Avec Blaze, les rapports Cloud Billing
          affichent les frais sous le SKU <em>Fetch Requests</em> : <code>37B1-4623-6F54</code> pour
          les projets créés le 1er septembre 2026 ou après, <code>598C-0184-404A</code> pour les plus anciens.
        </li>
      </ul>

      <p>
        Divisez ensuite les fetchs d’un jour type par les utilisateurs actifs de ce jour-là dans Analytics. Avec
        l’intervalle par défaut de 12 heures et sans écouteur en temps réel, un appareil ne peut pas faire plus de deux
        fetchs par jour environ : le résultat est donc de 2 ou moins, un peu plus si beaucoup d’utilisateurs ont
        l’application sur plusieurs appareils ou viennent sur votre site web depuis plusieurs navigateurs. Nettement
        au-dessus de 2, quelque chose dans votre code contourne l’intervalle, et la{' '}
        <a href="#reduce">section sur les fetchs en trop</a> montre où chercher.
      </p>

      <h2 id="estimate">Ce que votre application va payer</h2>

      <p>
        Les fetchs quotidiens, ce sont les utilisateurs actifs par jour multipliés par les fetchs par utilisateur et par
        jour. Saisissez vos propres chiffres, ou ceux que vous attendez après un lancement :
      </p>

      <FetchCalculator lang="fr" />

      <p>Quelques ordres de grandeur, avec Blaze, pour un mois de 30 jours identiques :</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Utilisateurs actifs par jour</th>
              <th>Fetchs par utilisateur</th>
              <th>Fetchs par jour</th>
              <th>Un mois avec Blaze</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        À un million d’utilisateurs par jour, passer de 10 fetchs par utilisateur à 2 fait économiser environ 1 440 $
        par mois. Dans l’autre sens, voici combien d’utilisateurs par jour tiennent dans les 100 000 gratuits :
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fetchs par utilisateur et par jour</th>
              <th>Gratuit jusqu’à environ</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} utilisateurs actifs par jour</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">D’où viennent les fetchs en trop, et comment les réduire</h2>

      <p>
        Chaque méthode de fetch vérifie d’abord l’intervalle minimal de fetch. Tant qu’il n’est pas écoulé, le SDK
        renvoie les valeurs qu’il a déjà et aucune requête n’est envoyée. Le nombre de fetchs d’une application dépend
        donc de la façon dont cet intervalle est réglé, et des quelques éléments qui le contournent. Commencez par
        trouver chaque endroit où votre code le règle ou le contourne :
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. Un intervalle de fetch court resté en production</h3>

      <p>
        La valeur par défaut est de 12 heures sur Android, les plateformes Apple, le web et Flutter. Les valeurs plus
        courtes viennent de configurations de développement et d’exemples : le code de démarrage Flutter de Firebase
        lui-même fixe une heure « pour permettre des actualisations fréquentes », et beaucoup de tutoriels le
        recopient. Livrée telle quelle, une heure permet à chaque appareil un fetch par session qui démarre une heure
        après le dernier fetch, jusqu’à 24 fois par jour. Réservez les valeurs courtes aux builds de débogage :
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        Pour les valeurs qui changent rarement, Firebase conseille d’aller plus loin, jusqu’à 24 ou 48 heures. Si vous
        avez raccourci l’intervalle pour que les modifications atteignent vite les utilisateurs, les mises à jour en
        temps réel (<a href="#real-time">4</a>) le font avec un fetch par modification au lieu d’un par session.
      </p>

      <h3 id="fetch-zero">2. Un fetch(0) issu d’un correctif « Remote Config ne se met pas à jour »</h3>

      <p>
        Une réponse fréquente à « mes nouvelles valeurs n’apparaissent pas » consiste à passer un intervalle de zéro à
        l’appel de fetch. Sur Android et les plateformes Apple, cet argument l’emporte sur les paramètres : l’appel va
        donc au serveur à chaque fois, quel que soit l’intervalle configuré :
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        Supprimez l’argument et laissez l’intervalle configuré s’appliquer. Les valeurs que voit un utilisateur se
        mettent toujours à jour dans les 12 heures, ou immédiatement avec un écouteur en temps réel.
      </p>

      <h3 id="every-screen">3. Un fetch à chaque écran, à chaque reprise ou à chaque réveil en arrière-plan</h3>

      <p>
        Un fetch dans la mise en place de chaque écran, dans chaque <code>onResume</code>, à chaque montage de
        composant, ou dans{' '}
        <code>Application.onCreate</code>, qui s’exécute aussi quand un message push ou une tâche en arrière-plan
        réveille l’application, multiplie tout ce que l’intervalle permet. Avec 12 heures, cela ajoute peu, puisque la
        plupart de ces appels reçoivent une réponse sur l’appareil. Avec un intervalle court ou <code>fetch(0)</code>,
        c’est de là que viennent les gros volumes. Faites un seul fetch, quand l’application démarre au premier plan, et
        lisez les valeurs avec les getters partout ailleurs. Firebase appelle ceux en arrière-plan des « fetchs
        fantômes » (ghost fetches) et les cite parmi les premières choses à vérifier.
      </p>

      <h3 id="real-time">4. Mises à jour en temps réel et publications fréquentes</h3>

      <p>
        Un écouteur en temps réel garde une connexion ouverte tant que l’application est au premier plan, et cette
        connexion est gratuite. Quand vous publiez une nouvelle version du modèle, chaque appareil à l’écoute la
        télécharge, et chaque téléchargement est un fetch qui ignore l’intervalle. Un appareil qui ouvre l’application
        plus tard avec une version plus ancienne la reçoit de la même façon. Chaque publication, quoi qu’elle modifie,
        coûte donc jusqu’à un fetch par appareil qui exécute votre application avant la publication suivante.
      </p>

      <p>
        200 000 appareils un jour où vous publiez 10 fois, cela fait jusqu’à 2 millions de fetchs rien que pour le
        temps réel, soit environ 12 $ ce jour-là à 0,06 $ pour 10 000. Regroupez les modifications en une seule publication plutôt
        qu’en plusieurs petites, et n’ajoutez l’écouteur que là où un changement instantané compte, comme pour un kill
        switch.
      </p>

      <h3 id="server">5. Charger le modèle à chaque requête serveur</h3>

      <p>
        Remote Config côté serveur, encore en version Preview, télécharge le modèle entier avec un Admin SDK, et chaque
        téléchargement est un fetch. Appeler <code>getServerTemplate()</code> dans un gestionnaire Cloud Function ou
        Cloud Run en fait un par requête : un endpoint très sollicité peut ainsi dépasser à lui seul 100 000 par jour.
        Chargez-le une fois par instance de serveur et actualisez-le avec un minuteur :
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        Une actualisation toutes les 10 minutes, c’est 144 fetchs par jour pour chaque instance en cours d’exécution,
        quel que soit le trafic. Les scripts et les jobs de CI qui lisent le modèle via l’API REST comptent aussi, mais
        rarement assez pour peser.
      </p>

      <h2 id="alerts">Configurer une alerte budgétaire en passant à Blaze</h2>

      <p>
        Blaze n’a pas de plafond strict. Dans la console Google Cloud, ouvrez <strong>Facturation (Billing)</strong> &gt;{' '}
        <strong>Budgets et alertes (Budgets &amp; alerts)</strong> et créez un budget pour le projet, proche de ce que
        vous donne le calculateur ci-dessus. Par défaut, il envoie un e-mail aux administrateurs de facturation à 50 %,
        90 % et 100 % du montant. Il n’arrête pas les dépenses : considérez donc le premier e-mail comme le signal pour
        regarder le graphique Remote Config de la page Utilisation et facturation (Usage and billing).
      </p>

      <h2 id="faq">Questions fréquentes</h2>

      <h3>Firebase Remote Config est-il toujours gratuit ?</h3>
      <p>
        Jusqu’à 100 000 fetchs par jour et par projet, avec Spark comme avec Blaze. La lecture des valeurs sur
        l’appareil, A/B Testing, les déploiements et la personnalisation ne coûtent rien de plus. Au-delà de 100 000
        par jour, les projets Blaze paient 0,06 $ pour 10 000 fetchs et les projets Spark sont limités après une période
        de grâce de 30 jours.
      </p>

      <h3>Quand les projets existants commencent-ils à payer ?</h3>
      <p>
        Les projets en formule Blaze, le 1er février 2027. Les projets en formule Spark ne sont pas facturés : la limite
        de 100 000 s’applique à eux à partir du 1er décembre 2026, sauf s’ils passent à Blaze avant le 15 novembre 2026,
        auquel cas la facturation commence le 1er février 2027.
      </p>

      <h3>La limite de 100 000 fetchs s’applique-t-elle par application ou par projet ?</h3>
      <p>Par projet. Toutes les applications enregistrées dans un projet Firebase se la partagent.</p>

      <h3>Dois-je modifier mon code ou mettre à jour le SDK ?</h3>
      <p>
        Non. Le comptage se fait sur les serveurs de Firebase, et passer de Spark à Blaze, ou l’inverse, ne demande
        aucun changement dans l’application. Modifier le code n’a d’intérêt que si vous voulez moins de fetchs.
      </p>

      <h3>Remote Config en temps réel coûte-t-il plus cher ?</h3>
      <p>
        La connexion ouverte ne compte pas. Chaque téléchargement d’une nouvelle version du modèle après une
        publication compte, un par appareil, et il ignore l’intervalle minimal de fetch.
      </p>

      <h3>Pourquoi mes utilisateurs ne reçoivent-ils pas les nouvelles valeurs Remote Config ?</h3>
      <p>
        Le plus souvent à cause de l’intervalle minimal de fetch : un appareil garde ses valeurs jusqu’à 12 heures par
        défaut, et les valeurs récupérées ne s’appliquent qu’après <code>activate()</code>. Depuis la nouvelle
        tarification, un projet Spark peut aussi être limité une fois qu’il a dépassé 100 000 fetchs par jour pendant
        plus de 30 jours. Vérifiez la section Remote Config d’Utilisation et facturation (Usage and billing) avant de
        raccourcir l’intervalle, ce qui aggraverait la limitation.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Tarifs de Remote Config</a> : tarifs, dates de
          transition, ce qui compte comme un fetch, où voir l’utilisation
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Limitation dans Remote Config
          </a>{' '}
          et{' '}
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            stratégies de chargement
          </a>{' '}
          : la valeur par défaut de 12 heures et ce qui la remplace
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            Remote Config en temps réel
          </a>{' '}
          : comment les mises à jour sont téléchargées
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            Remote Config côté serveur
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Budgets et alertes Cloud Billing
          </a>
        </li>
      </ul>
    </>
  );
}
