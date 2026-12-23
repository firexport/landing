import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console controls are
// named in French with the English name in parentheses (the console's language follows the account and may be English).
// Sizes are in Kio, as in Firebase's French docs. How the numbers were measured is in ko.tsx's header comment.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Consulter des données dans la console Firebase, ce sont aussi des lectures Firestore. Elles sont facturées
        exactement comme celles de votre application, et la facture ne peut pas les distinguer. Nous avons compté
        nous-mêmes les requêtes réseau de la console et comparé le résultat aux métriques de Cloud Monitoring.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>La vue en panneau lit chaque document deux fois.</strong> Un clic sur une grande collection coûte
            608 lectures.{' '}
            <a className="underline underline-offset-2" href="#panel">
              Vue en panneau
            </a>
          </li>
          <li>
            <strong>Le générateur de requêtes lit deux fois par résultat.</strong> L’ouverture en ajoute 52 : 66
            résultats coûtent donc 184 lectures.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              Générateur de requêtes
            </a>
          </li>
          <li>
            <strong>Les onglets ouverts continuent de lire.</strong> Chaque changement d’un document dans la vue en
            panneau coûte 1 lecture.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              Onglets ouverts
            </a>
          </li>
          <li>
            <strong>L’onglet Utilisation ne compte pas comme la facturation.</strong> C’est la facture qui fait
            foi.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              Différences
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">Lectures par action</h2>

      <p>Édition Standard, selon les règles de facturation.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ce que vous faites</th>
              <th>Lectures</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Ouvrir l’onglet Données (Data)</th>
              <td>1 (liste des collections de premier niveau)</td>
            </tr>
            <tr>
              <th scope="row">Ouvrir une collection dans la vue en panneau</th>
              <td>Nombre de documents × 2 + 8 (jusqu’à 300)</td>
            </tr>
            <tr>
              <th scope="row">Faire défiler la liste jusqu’aux 300 documents suivants</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">Ouvrir un document</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">Ouvrir le générateur de requêtes</th>
              <td>Jusqu’à 52, plus la première exécution</td>
            </tr>
            <tr>
              <th scope="row">Exécuter le générateur de requêtes</th>
              <td>2 par résultat</td>
            </tr>
            <tr>
              <th scope="row">Requête sans résultat</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">Agrégation comme COUNT</th>
              <td>1 par tranche de 1 000 entrées d’index</td>
            </tr>
            <tr>
              <th scope="row">Laisser la vue en panneau ouverte</th>
              <td>1 par document ajouté ou modifié à l’écran</td>
            </tr>
            <tr>
              <th scope="row">Recharger</th>
              <td>Tout l’écran actuel, relu depuis le début</td>
            </tr>
            <tr>
              <th scope="row">Onglets Règles, Index et Utilisation</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">Vue en panneau : deux fois par document</h2>

      <p>
        Quand vous ouvrez une collection dans la vue en panneau (Panel view), la console reçoit deux fois les mêmes
        documents.
      </p>

      <ol>
        <li>
          <strong>La liste des ID de document.</strong> Seulement les ID, sans les champs, mais 1 lecture par document.
          300 à la fois.
        </li>
        <li>
          <strong>Une requête en temps réel sur la même plage.</strong> Elle reçoit de nouveau les documents de la
          liste, avec leurs champs, et continue de les observer. Encore 1 par document.
        </li>
      </ol>

      <p>
        S’y ajoutent le premier document, qui s’ouvre automatiquement (2), et des requêtes que la console lance puis
        referme aussitôt (6) : +8.
      </p>

      <ul>
        <li>
          <strong>Collection de 23 documents</strong> : 54.
        </li>
        <li>
          <strong>Collection de plus de 300 documents</strong> : 608 en un clic. Puis 600 chaque fois que vous faites
          défiler la liste pour charger les 300 suivants.
        </li>
        <li>
          <strong>Faire défiler 10 000 documents jusqu’au bout</strong> : environ 20 000, soit 40 % de l’usage gratuit
          quotidien (50 000).
        </li>
        <li>
          <strong>Chaque document ouvert coûte 2</strong> : 1 pour le document, 1 pour vérifier s’il a des
          sous-collections.
        </li>
      </ul>

      <h2 id="query-builder">Générateur de requêtes : deux fois par résultat</h2>

      <p>Chaque fois que le générateur de requêtes (Query builder) exécute une requête, il lit deux choses.</p>

      <ul>
        <li>
          <strong>Tous les résultats</strong> : 1 par résultat.
        </li>
        <li>
          <strong>Une vérification des sous-collections par ligne de résultat</strong> : 1 par ligne. Avec 120
          résultats, 120 vérifications.
        </li>
      </ul>

      <p>L’ouverture en ajoute 52.</p>

      <ul>
        <li>
          <strong>Les 50 premiers documents de la collection</strong> : quelle que soit la requête, la console en reçoit
          50 dans l’ordre des ID de document, puis arrête aussitôt de les observer. 50.
        </li>
        <li>
          <strong>Deux listes de collections</strong> : les collections de premier niveau et le sélecteur de
          collections. 2.
        </li>
      </ul>

      <p>
        Puis la requête de l’URL, ou la dernière utilisée, s’exécute tout de suite. Il suffit de passer de la vue en
        panneau au générateur de requêtes.
      </p>

      <p>
        Dans un nouvel onglet, une requête de 66 résultats coûte 52 + 66 × 2 = 184 à l’ouverture, puis 132 à chaque
        nouvelle exécution. Même une requête de 3 résultats seulement coûte 58 à l’ouverture. Sur les 184, l’onglet
        Explication de la requête (Query Explain) n’affiche que les lectures des résultats (66).
      </p>

      <p>
        Si seul le nombre vous intéresse, COUNT coûte bien moins cher : 1 par tranche de 1 000 entrées d’index, donc
        compter 10 000 documents ne coûte que 10.
      </p>

      <h2 id="open-tabs">Les onglets ouverts continuent de lire</h2>

      <ul>
        <li>
          Tant que la page Firestore est ouverte, la console observe en temps réel les documents de la vue en panneau.
          Elle n’observe pas les résultats du générateur de requêtes.
        </li>
        <li>
          Un document observé ajouté ou modifié : 1. Modifié au point de sortir des résultats : 1 aussi. Supprimé : 0.
        </li>
        <li>
          Un seul document affiché qui change chaque seconde coûte au moins 86 400 lectures par jour. À lui seul, il
          dépasse l’usage gratuit.
        </li>
        <li>Un rechargement relit depuis le début les requêtes de l’écran actuel.</li>
        <li>
          Une connexion coupée puis rétablie (portable refermé, changement de réseau) peut aussi être facturée comme
          une nouvelle requête.
        </li>
      </ul>

      <h2 id="dashboard">L’onglet Utilisation ne compte pas comme la facturation</h2>

      <p>
        L’onglet Utilisation (Usage) de Firestore et Cloud Monitoring comptent les lectures autrement que la
        facturation. En cas d’écart, c’est la facture qui fait foi.
      </p>

      <ul>
        <li>
          <strong>Listes d’ID de collection</strong> : le tableau de bord compte 1 par ID renvoyé, la facturation 1 par
          requête. La vérification d’un document sans sous-collection fait donc 0 sur le tableau de bord et 1 sur la
          facture.
        </li>
        <li>
          <strong>Requêtes sans résultat</strong> : 0 sur le tableau de bord, 1 sur la facture.
        </li>
        <li>
          <strong>Exemple</strong> : la requête de 66 résultats ci-dessus fait 170 sur le tableau de bord (mesuré) et
          184 selon les règles de facturation.
        </li>
      </ul>

      <h2 id="enterprise">Édition Enterprise</h2>

      <ul>
        <li>
          Les lectures se comptent à la taille des données lues, pas au nombre de documents (unités de lecture de
          4 Kio).
        </li>
        <li>
          L’éditeur de requêtes (Query Editor) indique à chaque exécution, dans l’onglet Explication de la requête, le
          nombre exact d’unités de lecture. Une exécution qui a lu 100 documents (11,63 Kio) a coûté 3 unités de
          lecture.
        </li>
      </ul>

      <h2 id="reduce">Réduire les lectures</h2>

      <ol>
        <li>
          <strong>Fermez l’onglet quand vous avez fini.</strong> C’est d’autant plus important que la collection change
          souvent.
        </li>
        <li>
          <strong>Consultez les grandes collections dans le générateur de requêtes, avec un petit LIMIT.</strong> La
          vue en panneau coûte 608 en un clic, une requête LIMIT 10 coûte 72 à l’ouverture, 20 à chaque nouvelle
          exécution et rien de plus tant qu’elle reste ouverte.
        </li>
        <li>
          <strong>Comptez avec COUNT.</strong> Cela coûte des milliers de fois moins que de faire défiler la liste
          jusqu’au bout.
        </li>
        <li>
          <strong>Vérifiez le coût d’une requête dans l’onglet Explication de la requête.</strong> Chaque exécution y
          affiche les lectures dues aux résultats.
        </li>
      </ol>

      <h2 id="method">Comment nous avons mesuré</h2>

      <p>
        Sur un projet de test (Standard, Chrome), nous avons intercepté et compté les requêtes réseau de la console. Les
        26 septembre et 20 octobre 2026, nous avons recoupé nos chiffres avec le{' '}
        <code>document/read_ops_count</code> de Cloud Monitoring pour la même minute, puis nous avons revérifié les 11
        et 12 décembre dans la console actuelle. Pour compter, nous avons utilisé{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        , qui compte pour chaque onglet de la console selon les règles de cet article (gratuit).
      </p>

      <ul>
        <li>
          Le nombre de documents dans l’onglet Réseau du navigateur n’est pas le nombre de lectures. Les mêmes
          documents renvoyés par le serveur quand il resynchronisait ses résultats (RESET) n’ont pas été facturés.
        </li>
        <li>
          La console change sans préavis. Entre septembre et octobre déjà, ce qu’envoie le générateur de requêtes a
          changé.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>Gérer les données dans la console</Ext>,{' '}
          <Ext href={SRC.billingFaq}>la console dans la FAQ sur la facturation</Ext> : les lectures de la console sont
          facturées, la facture ne distingue pas la console de l’application, et la console utilise des requêtes en
          temps réel tant que la page est ouverte.
        </li>
        <li>
          <Ext href={SRC.pricing}>Tarifs de Firestore</Ext> : mises à jour en temps réel, écouteurs déconnectés,
          minimum de 1, agrégations, usage gratuit.{' '}
          <Ext href={SRC.otherQueries}>Requêtes autres que les lectures de documents</Ext> : une liste d’ID de
          collection compte 1 par requête.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>Surveiller l’utilisation</Ext> : écarts entre le tableau de bord d’utilisation et
          la facturation.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>, <Ext href={SRC.enterprisePricing}>tarifs d’Enterprise</Ext>.
        </li>
      </ul>
    </>
  );
}
