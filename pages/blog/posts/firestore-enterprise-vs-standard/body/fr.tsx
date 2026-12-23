import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in French with the English name in parentheses (the console's
// language follows the account and may be English). Sizes are in Kio, Mio and Gio, as in Firebase's French docs.

export default function Body() {
  return (
    <>
      <p className="lead">
        L’édition choisie à la création d’une base Firestore, Standard ou Enterprise, ne peut plus changer ensuite.
        Maintenant que le mode natif de l’édition Enterprise est en disponibilité générale (GA) depuis avril 2026, mieux
        vaut démarrer les nouvelles applications sur Enterprise. À une condition : gérer vous-même les index et l’accès
        des clients.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Choisissez celle qui vous bloquera le moins.</strong> Les limites de Standard ne se lèvent qu’en
            migrant les données ; les problèmes d’Enterprise se règlent le plus souvent en déployant un index.{' '}
            <a className="underline underline-offset-2" href="#one-way">Pourquoi</a>
          </li>
          <li>
            <strong>Le même code, plus de requêtes.</strong> Les écouteurs en temps réel, le mode hors connexion et les
            règles de sécurité fonctionnent comme sur Standard, et les requêtes Pipeline ajoutent recherche, agrégation
            et jointures. <a className="underline underline-offset-2" href="#more-queries">Ce que vous gagnez</a>
          </li>
          <li>
            <strong>Les lectures indexées coûtent moins cher.</strong> Lire par ID un document de 4 Kio ou moins coûte
            six fois moins que sur Standard. Les écritures coûtent plus cher à mesure que les index s’ajoutent, et les
            suppressions coûtent toujours plus. <a className="underline underline-offset-2" href="#pricing">Prix</a>
          </li>
          <li>
            <strong>Index et accès sont à votre charge.</strong> Une requête sans index lit toute la collection sans
            erreur, et quelqu’un d’autre peut le provoquer exprès.{' '}
            <a className="underline underline-offset-2" href="#indexes">Que faire</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Pourquoi Enterprise est le meilleur choix par défaut</h2>

      <h3 id="one-way">1. Impossible de changer, alors partez du côté qui bloque le moins</h3>

      <p>
        L’édition est fixée à la création de la base et ne change plus. En changer, c’est déplacer les données vers une
        nouvelle base, recréer les index et les réglages de TTL et de sauvegarde, puis publier une version de
        l’application qui pointe vers la nouvelle base (<Ext href={SRC.migrate}>guide de migration</Ext>).
      </p>

      <p>
        Mieux vaut donc partir du côté où vous risquez le moins d’être bloqué. Ce qui bloque sur Standard, ce sont des
        fonctionnalités comme la recherche, l’agrégation ou les jointures, qu’on contourne en migrant ou en
        restructurant. Ce qui bloque sur Enterprise, c’est le plus souvent un index manquant : vous le déployez sans
        toucher au code ni aux données.
      </p>

      <h3 id="more-queries">2. Le même code, plus de requêtes</h3>

      <p>
        Le mode natif d’Enterprise utilise les mêmes SDK Firebase et les mêmes requêtes (opérations Core) que Standard.{' '}
        <code>where()</code>, <code>orderBy()</code>, les écouteurs <code>onSnapshot()</code>, le cache hors connexion
        et les règles de sécurité fonctionnent tels quels, et il prend en charge l’émulateur local, les déclencheurs
        Cloud Functions (2e génération), les mêmes régions que Standard et l’usage gratuit du forfait Spark. Une
        différence : le tri. Les documents qui ont la même valeur de tri ne sont pas départagés par leur ID ; si vous
        paginez avec des curseurs, ajoutez l’ID du document à votre <code>orderBy</code>.
      </p>

      <p>S’y ajoutent les requêtes Pipeline. Ce qu’il fallait contourner sur Standard tient en une seule requête.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ce que vous voulez faire</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Recherche en texte intégral</th>
              <td>Synchroniser avec un service de recherche externe (Algolia, etc.)</td>
              <td>Recherche textuelle</td>
            </tr>
            <tr>
              <th scope="row">Lieux dans un rayon donné</th>
              <td>Ajouter un champ geohash et faire des requêtes par plage</td>
              <td>Recherche géospatiale</td>
            </tr>
            <tr>
              <th scope="row">Chercher une partie de texte ou une regex</th>
              <td>Correspondance de préfixe uniquement</td>
              <td>
                <code>str_contains</code>, <code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Totaux par groupe, nombre de valeurs distinctes</th>
              <td>Agréger chaque groupe à part ou tenir des documents compteurs</td>
              <td>
                Une seule étape <code>aggregate</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Lire en combinant une autre collection</th>
              <td>Dénormaliser ou lire plusieurs fois</td>
              <td>Jointures par sous-requête</td>
            </tr>
            <tr>
              <th scope="row">Modifier ou supprimer en masse ce qui correspond</th>
              <td>Un script qui lit puis écrit par lots</td>
              <td>
                Étapes <code>update</code> et <code>delete</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Empêcher les doublons</th>
              <td>Un document dont l’ID est la valeur, plus une transaction</td>
              <td>Index unique</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La recherche textuelle, la recherche géospatiale et les modifications et suppressions en masse (DML) sont en
        disponibilité générale depuis octobre 2026. Mais Pipeline fait des lectures ponctuelles : pas d’écouteurs en
        temps réel ni de mode hors connexion, et dans Pipeline les règles de sécurité ne comprennent que des filtres
        simples comparant un champ à une constante. Gardez les listes affichées et les mises à jour en direct sur des
        requêtes Core, utilisez Pipeline pour la recherche, l’agrégation et les rapports, et exécutez les Pipeline
        complexes côté serveur (Admin SDK, Cloud Functions).
      </p>

      <h3 id="pricing">3. Les lectures indexées coûtent moins cher</h3>

      <p>
        Standard facture au nombre de documents, Enterprise aux octets lus et écrits. Voici les{' '}
        <Ext href={SRC.pricing}>prix</Ext> de us-central1 en novembre 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lectures</th>
              <td>0,30 $ par million de documents</td>
              <td>1 unité par tranche de 4 Kio, 0,05 $ par million d’unités</td>
            </tr>
            <tr>
              <th scope="row">Écritures</th>
              <td>0,90 $ par million de documents, mise à jour des index gratuite</td>
              <td>1 unité par tranche de 1 Kio, 0,26 $ par million d’unités, plus 1 unité par entrée d’index</td>
            </tr>
            <tr>
              <th scope="row">Suppressions</th>
              <td>0,10 $ par million de documents</td>
              <td>Unités d’écriture (document + entrées d’index)</td>
            </tr>
            <tr>
              <th scope="row">Mises à jour en temps réel</th>
              <td>Comptées comme des lectures, 0,30 $ par million</td>
              <td>
                1 unité par tranche de 4 Kio, 0,30 $ par million d’unités ; même prix pour les documents de 4 Kio ou
                moins
              </td>
            </tr>
            <tr>
              <th scope="row">Stockage</th>
              <td>Environ 0,15 $ par Gio et par mois, index automatiques de chaque champ compris</td>
              <td>Environ 0,23 $ par Gio et par mois, seulement les index que vous créez</td>
            </tr>
            <tr>
              <th scope="row">Gratuit par jour</th>
              <td>50 000 lectures, 20 000 écritures, 20 000 suppressions</td>
              <td>50 000 unités de lecture, 40 000 d’écriture et 50 000 de temps réel</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>Lectures</strong> : lire par ID un document de 4 Kio ou moins coûte six fois moins sur Enterprise, et
          autant ou moins jusqu’à 24 Kio. Les requêtes paient en plus la lecture de l’index : avec un seul résultat,
          elles coûtent trois fois moins, et plus il y a de résultats, plus on se rapproche de six fois moins.
        </li>
        <li>
          <strong>Écritures</strong> : créer un document de 1 Kio revient moins cher sur Enterprise avec 2 entrées
          d’index au plus (0,78 $ par million) et plus cher dès 3 (1,04 $). Les mises à jour qui modifient un champ
          indexé coûtent 2 unités par entrée modifiée ; elles deviennent donc chères plus vite.
        </li>
        <li>
          <strong>Suppressions</strong> : même le plus petit document coûte 1 unité (0,26 $), donc toujours plus que sur
          Standard (0,10 $).
        </li>
      </ul>

      <p>
        Si votre application lit bien plus qu’elle n’écrit, Enterprise revient moins cher. Si elle écrit et supprime
        beaucoup, faites d’abord ce calcul avec la taille de vos documents et votre nombre d’index.
      </p>

      <h2 id="indexes">La contrepartie : index et accès sont à votre charge</h2>

      <p>
        Standard n’exécute que les requêtes qu’un index peut servir. Chaque champ reçoit un index automatique, et une
        requête qui a besoin d’un index composite échoue avec une erreur qui donne le lien pour le créer. Le coût d’une
        requête ne dépend donc que du nombre de résultats.
      </p>

      <p>
        Enterprise ne crée aucun index et exécute les requêtes même sans index. En contrepartie, il lit toute la
        collection et facture les octets lus, et il trie en mémoire, ce qui peut atteindre la limite de mémoire par
        requête (128 Mio). Faute d’erreur, rien ne se voit pendant le développement avec quelques dizaines de
        documents ; le problème apparaît quand les données grossissent.
      </p>

      <p>
        Voici ce que coûte un million d’exécutions d’une requête qui cherche un utilisateur par son nom d’utilisateur.
        Les documents font 2 Kio ; la première ligne est l’<Ext href={SRC.queryPricing}>exemple de tarification</Ext>{' '}
        de Google, la seconde le même calcul avec 100 000 documents.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Collection</th>
              <th>Standard (index automatique)</th>
              <th>Enterprise (avec index)</th>
              <th>Enterprise (sans index)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 documents</th>
              <td className="tabular-nums">0,30 $</td>
              <td className="tabular-nums">0,10 $</td>
              <td className="tabular-nums">2,50 $</td>
            </tr>
            <tr>
              <th scope="row">100 000 documents</th>
              <td className="tabular-nums">0,30 $</td>
              <td className="tabular-nums">0,10 $</td>
              <td className="tabular-nums">2 500 $</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Un seul index fait varier de 25 000 fois le coût de la même requête (100 000 × 2 Kio ÷ 4 Kio = 50 000 unités
        par requête).
      </p>

      <p>
        D’autres peuvent aussi exploiter cet écart. Si des clients peuvent lister une collection, n’importe qui peut
        ajouter un filtre sur un champ non indexé et faire parcourir à Firestore tout ce qu’il a le droit de lire. Rien
        ne correspond, donc <code>limit</code> n’y change rien, et les règles de sécurité ne peuvent pas bloquer un
        filtre ajouté à une requête. Sur Standard, une telle requête échoue tout simplement.
      </p>

      <h3 id="habits">Quatre réflexes</h3>

      <ol>
        <li>
          <strong>Écrivez l’index en même temps que la requête.</strong> Pour chaque combinaison de <code>where</code>{' '}
          et d’<code>orderBy</code> sur une collection qui continue de grossir, ajoutez un index à{' '}
          <code>firestore.indexes.json</code> et déployez-le avec{' '}
          <code>firebase deploy --only firestore:indexes</code>. Cela inclut les index à champ unique que Standard
          créait pour vous. Les lectures par ID de document n’ont pas besoin d’index. Voici l’index pour{' '}
          <code>{INDEXED_QUERY}</code> :
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Vérifiez avec Query Explain avant de publier.</strong> Dans la console Firebase, exécutez la même
          requête dans l’éditeur de requêtes (Query Editor) de l’onglet Données (Data) de Firestore, puis ouvrez
          l’onglet Query Explain. Si le bas de l’arbre d’exécution est un <code>TableScan</code>, la collection entière
          a été lue sans index.
        </li>
        <li>
          <strong>Encadrez l’accès des clients.</strong> Appliquez <Ext href={SRC.appCheck}>App Check</Ext> pour rejeter
          les requêtes qui ne viennent pas de votre application, et utilisez les règles de sécurité pour lier les
          lectures de liste à une égalité sur un champ indexé, comme{' '}
          <code>resource.data.ownerId == request.auth.uid</code>. Ainsi, si quelqu’un déclenche un parcours, il reste
          limité aux documents de cet utilisateur.
        </li>
        <li>
          <strong>Activez Query Insights et les alertes budgétaires.</strong> Query Insights montre vos requêtes
          fréquentes et leurs performances, ce qui indique où il manque un index. Avec le forfait Blaze, configurez aussi
          une alerte budgétaire Cloud Billing.
        </li>
      </ol>

      <p>
        Pour trouver en production les index manquants et les confier à un agent d’IA, voyez le <Link href={guidePath('firestore-enterprise-indexes')}>guide de gestion des index Firestore Enterprise</Link>.
      </p>

      <h2 id="setup">Démarrer sur Enterprise</h2>

      <p>
        Dans la console Firebase, ouvrez Firestore, cliquez sur Créer une base de données (Create database), choisissez
        Enterprise et le mode natif (Native mode), puis définissez un ID et un emplacement. Laissez les mises à jour en
        temps réel (Realtime Updates) activées, ce qui est le réglage par défaut. Vous pourrez les modifier plus tard
        avec <Ext href={SRC.gcloudUpdate}>gcloud</Ext>, mais tant qu’elles sont désactivées, la base ne peut pas servir
        d’écouteurs. Ensuite, trois choses diffèrent de Standard.
      </p>

      <ol>
        <li>
          <strong>Passez l’ID de la base dans votre code.</strong> Une base Enterprise est une base que vous nommez
          vous-même ; <code>(default)</code> n’existe que sur Standard. Les SDK se connectent à <code>(default)</code>{' '}
          si vous ne leur indiquez rien d’autre.
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>Indiquez la base et l’édition dans firebase.json.</strong> Les règles et les index sont alors
          déployés sur cette base, et l’émulateur démarre en Enterprise. Créez d’abord la base dans la console. Si la
          base indiquée n’existe pas, <code>firebase deploy</code> la crée à votre place, et Firebase CLI 15.12 la crée
          alors en mode de compatibilité MongoDB, inutilisable par les SDK Firebase.
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>L’usage gratuit va à la première base créée, et à elle seule.</strong> Si le projet contient une base
          Standard que vous n’utilisez pas, supprimez-la avant de créer la base Enterprise, pour que l’usage gratuit
          revienne à Enterprise.
        </li>
      </ol>

      <h2 id="standard">Quand Standard reste le meilleur choix</h2>

      <ul>
        <li>
          <strong>Les applications qui tournent déjà sur Standard.</strong> Ne migrez pas tant que vous n’avez pas
          vraiment besoin de Pipeline.
        </li>
        <li>
          <strong>Les projets où personne ne surveille requêtes et index.</strong> Le refus de Standard d’exécuter une
          requête sans index vous sert de filet de sécurité.
        </li>
        <li>
          <strong>Les applications dont les clients lisent directement de grandes collections publiques.</strong> Sur
          les listes publiques que les règles ne peuvent pas restreindre, n’importe qui peut déclencher un parcours
          complet.
        </li>
        <li>
          <strong>Les applications qui écrivent et suppriment beaucoup, ou lisent surtout de gros documents.</strong>{' '}
          Au-delà des seuils ci-dessus, Standard revient moins cher.
        </li>
        <li>
          <strong>
            Quand vous avez besoin d’outils qui supposent la base <code>(default)</code> ou Cloud Functions de 1re
            génération.
          </strong>{' '}
          Les bases Enterprise sont nommées, et les déclencheurs de 1re génération ne les prennent pas en charge.
        </li>
      </ul>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Éditions de Firestore</Ext>,{' '}
          <Ext href={SRC.compare}>comparaison des éditions en mode natif</Ext>,{' '}
          <Ext href={SRC.overview}>présentation du mode natif d’Enterprise</Ext> : différences de fonctionnalités,
          d’index, de tri et de parcours
        </li>
        <li>
          <Ext href={SRC.pricing}>Tarifs d’Enterprise</Ext>,{' '}
          <Ext href={SRC.queryPricing}>exemples de tarifs des requêtes</Ext>,{' '}
          <Ext href={SRC.writePricing}>exemples de tarifs des écritures et suppressions</Ext>,{' '}
          <Ext href={SRC.firebasePricing}>tarifs de Firebase</Ext> : prix et usage gratuit
        </li>
        <li>
          <Ext href={SRC.migrate}>Migrer de Standard vers Enterprise</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notes de version de Firestore</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Premiers pas avec Enterprise</Ext>,{' '}
          <Ext href={SRC.databases}>gérer les bases de données</Ext>,{' '}
          <Ext href={SRC.restDatabases}>paramètres de base de données (REST)</Ext>,{' '}
          <Ext href={SRC.gcloudUpdate}>modifier les paramètres de base de données (gcloud)</Ext>,{' '}
          <Ext href={SRC.locations}>emplacements</Ext>, <Ext href={SRC.quotas}>quotas et usage gratuit</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Index d’Enterprise</Ext>, <Ext href={SRC.indexesJson}>format JSON des index</Ext>,{' '}
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Règles de sécurité pour Pipeline</Ext>, <Ext href={SRC.appCheck}>App Check</Ext>
          , <Ext href={SRC.functions}>déclencheurs Cloud Functions</Ext>, <Ext href={SRC.emulator}>émulateur</Ext>
        </li>
      </ul>
    </>
  );
}
