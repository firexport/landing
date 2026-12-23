import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// French. The same article as ko.tsx (the original), with the same sections, anchors and tables. The numbers and the
// arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on Seoul's Firestore
// prices.

export default function Body() {
  return (
    <>
      <p className="lead">
        En novembre 2026, à l’approche de 2027, Supabase est le choix par défaut des nouveaux projets web et IA. Le
        classement des bases de données d’un sondage auprès des développeurs, les téléchargements npm et le backend par
        défaut des générateurs d’applications IA vont tous dans son sens. Firebase reste pourtant un bon choix. Le SQL
        et la recherche, longtemps cités comme ses points faibles, sont arrivés en 2025-2026 avec SQL Connect et
        l’édition Enterprise de Firestore, et Firebase convient toujours mieux aux applications mobiles et aux petits
        projets.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En bref</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Pour les nouveaux projets, Supabase a la cote.</strong> Dans le classement des bases de données du
            sondage Stack Overflow 2026, il devance Firestore (4,8 %) avec 7,7 %, et en un an ses téléchargements npm
            sont passés devant ceux de Firebase, dont ils font désormais 1,8 fois le volume.{' '}
            <a className="underline underline-offset-2" href="#popular">Les chiffres</a>
          </li>
          <li>
            <strong>Comme plateforme, Firebase reste devant.</strong> Dans la catégorie développement cloud du
            même sondage, c’est 11,1 % contre 6,9 %, et 77 % des applications Android de Google Play contiennent un SDK
            Firebase. <a className="underline underline-offset-2" href="#installed">Les chiffres</a>
          </li>
          <li>
            <strong>Firebase reste pourtant un bon choix.</strong> Il propose désormais du SQL (SQL Connect), de la
            recherche et des jointures (Firestore Enterprise), et réunit notifications push, rapports de plantage,
            analytics et synchronisation hors connexion, un ensemble que Supabase n’a pas. Les petits projets tiennent
            longtemps sur son offre gratuite, qui ne se met jamais en pause.{' '}
            <a className="underline underline-offset-2" href="#firebase">Ses atouts</a>
          </li>
          <li>
            <strong>Le moins cher des deux dépend de la taille.</strong> Une petite application coûte presque 0 $ sur
            Firebase ; quand les lectures augmentent, Supabase revient moins cher.{' '}
            <a className="underline underline-offset-2" href="#pricing">Le calcul</a>
          </li>
          <li>
            <strong>
              Pour les données relationnelles, la portabilité et le plafonnement des dépenses, Supabase fait mieux.
            </strong>{' '}
            <a className="underline underline-offset-2" href="#choose">Lequel choisir, et quand</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">Supabase a la cote</h2>

      <p>La plupart des indicateurs de ce que choisissent les nouveaux projets penchent du côté de Supabase.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicateur</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext> : bases de données les plus utilisées sur l’année
                écoulée
              </th>
              <td className="tabular-nums">7,7 %</td>
              <td className="tabular-nums">Firestore 4,8 %, Realtime Database 4,2 %</td>
            </tr>
            <tr>
              <th scope="row">Même question, développeurs de 1 à 5 ans d’expérience</th>
              <td className="tabular-nums">12,4 %</td>
              <td className="tabular-nums">Firestore 6,8 %</td>
            </tr>
            <tr>
              <th scope="row">Même question, part des utilisateurs qui veulent continuer</th>
              <td className="tabular-nums">41,3 %</td>
              <td className="tabular-nums">Firestore 34,0 %, Realtime Database 38,7 %</td>
            </tr>
            <tr>
              <th scope="row">Même question, part des répondants qui veulent l’utiliser l’an prochain</th>
              <td className="tabular-nums">5,8 %</td>
              <td className="tabular-nums">Firestore 2,8 %, Realtime Database 3,0 %</td>
            </tr>
            <tr>
              <th scope="row">
                Téléchargements npm mensuels, SDK client et serveur cumulés (novembre 2025 → octobre 2026)
              </th>
              <td className="tabular-nums">25,8 millions → 162,4 millions</td>
              <td className="tabular-nums">28,2 millions → 92,4 millions</td>
            </tr>
            <tr>
              <th scope="row">Taille annoncée par l’entreprise</th>
              <td>
                Près de 10 millions de développeurs, plus de 60 % des nouvelles bases créées par des outils d’IA,
                valorisation pré-money de 10 milliards de dollars (juin 2026)
              </td>
              <td>Rien d’annoncé depuis « 3 millions d’applications par mois » en 2021</td>
            </tr>
            <tr>
              <th scope="row">Générateurs d’applications IA</th>
              <td>
                Le backend par défaut de Lovable et de Bolt repose sur Supabase, qui figure aussi parmi les
                intégrations de v0
              </td>
              <td>
                Google AI Studio branche Firestore et Auth (mars 2026). Aucune intégration de base de données dans
                Lovable, Bolt ou v0
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">Comme plateforme, Firebase reste devant</h3>

      <p>
        Quand la question porte sur la plateforme entière, avec l’authentification, les notifications push et
        l’hébergement en plus de la base de données, Firebase compte plus d’utilisateurs.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicateur</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext> : outils de développement cloud les plus utilisés sur
                l’année écoulée
              </th>
              <td className="tabular-nums">6,9 %</td>
              <td className="tabular-nums">11,1 %</td>
            </tr>
            <tr>
              <th scope="row">Même question, part des utilisateurs qui veulent continuer</th>
              <td className="tabular-nums">45,2 %</td>
              <td className="tabular-nums">38,6 %</td>
            </tr>
            <tr>
              <th scope="row">Même question, part des répondants qui veulent l’utiliser l’an prochain</th>
              <td className="tabular-nums">5,4 %</td>
              <td className="tabular-nums">6,3 %</td>
            </tr>
            <tr>
              <th scope="row">Part des applications Android de Google Play qui contiennent le SDK (AppBrain)</th>
              <td>Pas de données</td>
              <td className="tabular-nums">76,7 %</td>
            </tr>
            <tr>
              <th scope="row">Téléchargements du paquet Flutter sur 30 jours (pub.dev)</th>
              <td className="tabular-nums">1,31 million (supabase_flutter)</td>
              <td className="tabular-nums">
                5,9 millions (paquet commun firebase_core). Firestore seul : 1,65 million
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Prenez ces chiffres avec du recul. Sur npm, tout a gonflé : sur la même période, même react a vu ses
        téléchargements multipliés par 4 environ (sans doute à cause des installations par la CI et les agents IA).
        Une bonne partie des bases Supabase sont créées par des générateurs comme Lovable à la place de l’utilisateur,
        et AppBrain compte les applications qui contiennent au moins un SDK Firebase, ce qui ne dit pas combien
        utilisent Firestore. La question sur les bases de données du sondage 2026 a recueilli 12 061 réponses, moins de
        la moitié qu’en 2025. La tendance reste nette : les nouveaux projets web et IA pensent d’abord à Supabase, tandis
        que les applications déjà en production, surtout mobiles, tournent plus souvent sur Firebase.
      </p>

      <h2 id="firebase">Pourquoi Firebase reste un bon choix</h2>

      <h3 id="caught-up">1. Ses points faibles connus ont été comblés</h3>

      <p>Beaucoup des faiblesses de Firebase souvent citées dans les comparatifs ne sont plus vraies en novembre 2026.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ce qu’on entend souvent</th>
              <th>Aujourd’hui</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase n’a pas de SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext> (ex-Data Connect) branche une base PostgreSQL gérée
                (Cloud SQL). Renommé en avril 2026, il a gagné l’écriture directe de SQL, les mises à jour en temps
                réel et un cache hors connexion. On peut l’essayer 90 jours sans carte bancaire, puis à partir de
                9,37 $ par mois.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore ne fait ni recherche ni jointures</th>
              <td>
                Avec les <Ext href={SRC.pipelines}>requêtes Pipeline</Ext> de l’édition Enterprise, les jointures par
                sous-requête (avril 2026), la recherche textuelle et géospatiale et les modifications et suppressions
                en masse conditionnelles (octobre 2026) sont en disponibilité générale.
              </td>
            </tr>
            <tr>
              <th scope="row">Pas d’agrégation</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum et average</Ext> fonctionnent aussi sur Standard, et
                l’agrégation par groupe se fait avec Pipeline sur Enterprise.
              </td>
            </tr>
            <tr>
              <th scope="row">Pour la recherche vectorielle, il n’y a que pgvector</th>
              <td>
                La <Ext href={SRC.vectorSearch}>recherche vectorielle (KNN)</Ext> de Firestore est en disponibilité
                générale depuis septembre 2024.
              </td>
            </tr>
            <tr>
              <th scope="row">On est enfermé dans l’API propre à Firestore</th>
              <td>
                Une base Enterprise créée en <Ext href={SRC.mongoCompat}>mode de compatibilité MongoDB</Ext> (en
                disponibilité générale depuis août 2025) se gère avec les pilotes et outils MongoDB. Ce n’est pas une
                fonctionnalité qu’on ajoute à une application Firestore existante.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Les requêtes Pipeline ne prennent toutefois en charge ni les écouteurs en temps réel ni le mode hors connexion,
        et n’existent que sur l’édition Enterprise. L’édition ne peut plus changer ensuite : pour une nouvelle base,
        lisez d’abord l’article{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise ou Standard</PostLink>.
      </p>

      <h3 id="mobile">2. Tout le nécessaire pour une application mobile, au même endroit</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Besoin</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Notifications push</th>
              <td>Cloud Messaging (FCM), gratuit</td>
              <td>
                Non. Même le <Ext href={SRC.supabasePush}>guide officiel</Ext> envoie via FCM ou Expo
              </td>
            </tr>
            <tr>
              <th scope="row">Rapports de plantage</th>
              <td>Crashlytics, gratuit sur mobile</td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Analyse d’applications, tests A/B</th>
              <td>Analytics, A/B Testing, gratuits</td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Configuration à distance</th>
              <td>
                Remote Config, gratuit jusqu’à 100 000 fetchs par jour (
                <PostLink slug="firebase-remote-config-pricing">tarifs</PostLink>)
              </td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Distribution de versions de test</th>
              <td>App Distribution, gratuit</td>
              <td>Non</td>
            </tr>
            <tr>
              <th scope="row">Synchronisation hors connexion</th>
              <td>
                <Ext href={SRC.offline}>Intégrée</Ext> au SDK Firestore (activée par défaut sur Android et Apple)
              </td>
              <td>
                Non. On ajoute un outil partenaire comme <Ext href={SRC.supabaseOffline}>PowerSync</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">SDK clients officiels</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python (bêta), C#. Kotlin maintenu par la communauté</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Même avec un backend Supabase, les notifications push passent par FCM ou Expo, comme l’indique le guide
        officiel, et il faut ajouter à part les rapports de plantage et l’analyse d’applications, avec Firebase ou un
        autre service. Supabase reconnaît d’ailleurs, sur <Ext href={SRC.supabaseVsFirebase}>sa propre page
        comparative</Ext>, le support hors connexion et la maturité des SDK de Firebase.
      </p>

      <h3 id="free">3. Les petits projets restent longtemps gratuits</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase (Spark)</th>
              <th>Supabase (Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mis en pause sans activité ?</th>
              <td>Jamais</td>
              <td>
                <Ext href={SRC.supabasePausing}>Mise en pause</Ext> après 7 jours de faible activité
              </td>
            </tr>
            <tr>
              <th scope="row">Projets gratuits</th>
              <td>
                <Ext href={SRC.projectQuota}>En général 5 à 10</Ext> par compte, chacun avec son propre usage gratuit
              </td>
              <td>2 actifs</td>
            </tr>
            <tr>
              <th scope="row">Base de données</th>
              <td>Firestore (Standard) 1 Gio, 50 000 lectures et 20 000 écritures par jour</td>
              <td>Postgres 500 Mo</td>
            </tr>
            <tr>
              <th scope="row">Authentification</th>
              <td>
                Presque tout, sauf l’authentification par téléphone, est{' '}
                <Ext href={SRC.noCostProducts}>gratuit quel que soit le nombre d’utilisateurs</Ext>. MFA et SAML
                demandent Identity Platform, limité sur Spark à <Ext href={SRC.authLimits}>3 000 utilisateurs par
                jour</Ext>
              </td>
              <td>
                50 000 MAU, <Ext href={SRC.supabaseTotp}>MFA par TOTP</Ext> comprise. L’e-mail par défaut ne part
                qu’aux membres de l’équipe, à raison de <Ext href={SRC.supabaseSmtp}>2 par heure</Ext> : il faut un
                SMTP externe
              </td>
            </tr>
            <tr>
              <th scope="row">Stockage de fichiers</th>
              <td>
                Non (Blaze obligatoire <Ext href={SRC.storageOnBlaze}>depuis février 2026</Ext>)
              </td>
              <td>1 Go</td>
            </tr>
            <tr>
              <th scope="row">Fonctions serveur</th>
              <td>Non (Blaze obligatoire)</td>
              <td>500 000 appels par mois</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Si vous passez à Blaze pour le stockage de fichiers ou les fonctions, il n’y a pas d’abonnement mensuel et
        l’usage gratuit reste le même. Il faut en revanche associer un compte de facturation, et Firestore n’a aucun
        plafond qui l’arrête une fois dépassé. L’offre payante de Supabase (Pro) commence à 25 $ par mois.
      </p>

      <h2 id="supabase">Là où Supabase fait clairement mieux</h2>

      <ul>
        <li>
          <strong>Les données relationnelles.</strong> C’est un vrai Postgres : contraintes de clé étrangère, jointures
          SQL et <Ext href={SRC.supabaseExtensions}>plus de 50 extensions</Ext> (dont pgvector) dans une seule base.
          Sur Firebase, il faut ajouter SQL Connect, et vos données se partagent alors entre Firestore et Postgres.
        </li>
        <li>
          <strong>Il est facile d’en partir.</strong> La plateforme est open source (Apache-2.0) : vous pouvez{' '}
          <Ext href={SRC.selfHosting}>l’héberger vous-même</Ext> avec Docker, et vos données partent telles quelles en
          Postgres standard. Firebase ne s’auto-héberge pas (l’<Ext href={SRC.emulator}>émulateur</Ext> n’est pas fait
          pour la production), et l’<Ext href={SRC.firestoreExport}>export géré</Ext> de Firestore n’existe qu’avec
          Blaze et sort au format LevelDB, pas en JSON.
        </li>
        <li>
          <strong>Vous pouvez plafonner la facture.</strong> Sur l’offre Pro, le{' '}
          <Ext href={SRC.supabaseSpendCap}>plafond de dépenses (spend cap)</Ext> est activé par défaut et bloque l’usage
          au-delà de ce qui est inclus. Mais dès que le disque dépasse environ 7 Go (90 % de 8 Go), il faut{' '}
          <Ext href={SRC.supabaseDiskSize}>désactiver ce plafond</Ext> pour que le disque s’agrandisse. Côté Firebase,
          les alertes budgétaires n’arrêtent pas Firestore, et les <Ext href={SRC.firebaseSpendCaps}>plafonds de
          dépenses</Ext> apparus en 2026 ne couvrent que certains services comme Cloud Functions, App Hosting ou AI
          Logic.
        </li>
        <li>
          <strong>Les générateurs IA et les outils Postgres se branchent directement.</strong> C’est le choix par
          défaut de Lovable et de Bolt, et vous utilisez tels quels le <Ext href={SRC.branching}>branching</Ext>, qui
          lance une base distincte pour chaque PR, ainsi que les ORM et outils de migration pour Postgres.
        </li>
      </ul>

      <h2 id="pricing">Prix : Firebase si c’est petit, Supabase quand les lectures augmentent</h2>

      <p>
        Les deux ne facturent pas de la même façon. Firebase fait payer chaque lecture et chaque écriture de document ;
        Supabase facture 25 $ par mois (Pro) plus le compute (la taille du serveur) choisi pour chaque projet. Voici la
        même application calculée des deux façons.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Application (par mois)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Projet perso : 1 000 MAU, 20 000 lectures par jour, 0,8 Go de données</th>
              <td className="tabular-nums">0 $</td>
              <td className="tabular-nums">
                25 $ (Pro, car plus de 500 Mo). 0 $ sous 500 Mo si le projet sert chaque semaine
              </td>
            </tr>
            <tr>
              <th scope="row">
                En croissance : 50 000 MAU, 2 millions de lectures et 500 000 écritures par jour, 20 Go de données,
                200 Go de transfert
              </th>
              <td className="tabular-nums">Environ 56 $</td>
              <td className="tabular-nums">Environ 32 $ (Small) à 77 $ (Medium)</td>
            </tr>
            <tr>
              <th scope="row">
                Beaucoup de lectures : comme ci-dessus, mais 10 millions de lectures par jour et 1 To de transfert
              </th>
              <td className="tabular-nums">Environ 224 $</td>
              <td className="tabular-nums">Environ 145 $ (Medium) à 195 $ (Large)</td>
            </tr>
            <tr>
              <th scope="row">Authentification seule : 500 000 MAU</th>
              <td className="tabular-nums">0 $. 2 115 $ si vous passez à Identity Platform pour la MFA</td>
              <td className="tabular-nums">
                1 300 $ (au-delà des 100 000 MAU inclus dans Pro, MFA par TOTP comprise)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Calculs faits avec les prix de <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> en us-central1 et
        d’<Ext href={SRC.identityPricing}>Identity Platform</Ext> pour Firebase, et avec ceux de l’
        <Ext href={SRC.supabasePricing}>offre Pro</Ext> et du <Ext href={SRC.supabaseCompute}>compute</Ext> pour
        Supabase. On suppose que les mêmes données occupent le même espace des deux côtés, et on laisse de côté le
        stockage de fichiers et les fonctions. Firestore compte aussi au moins une lecture par requête, ainsi que les
        documents sautés avec offset et les appels <code>get()</code> et <code>exists()</code> des règles de sécurité :
        les lectures réelles grimpent donc facilement. Le compute nécessaire dépend des requêtes, d’où une fourchette ;
        les deux exemples à 20 Go de données supposent le plafond de dépenses de Supabase désactivé.
      </p>

      <p>
        Une petite application ne coûte presque rien sur Firebase, mais quand les lectures augmentent, c’est Firebase,
        facturé au document, qui devient cher le premier. À plusieurs centaines de milliers d’utilisateurs, Firebase
        est plus avantageux pour l’authentification, tant que vous n’avez besoin ni de MFA ni de SAML. Sur Supabase,
        c’est la taille du compute qui fait le prix : mesurez votre charge avant de choisir.
      </p>

      <h2 id="caveats">Les points faibles à connaître avant de choisir</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>Firebase fait souvent le ménage dans ses produits.</strong>{' '}
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> a été arrêté en août 2025, et{' '}
          <Ext href={SRC.studioSunset}>Firebase Studio</Ext> (22 mars 2027),{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext> (31 mars 2027),{' '}
          <Ext href={SRC.mlSunset}>Firebase ML</Ext> (15 juin 2027) et <Ext href={SRC.testLabSunset}>Test Lab</Ext>{' '}
          (30 septembre 2027) doivent fermer à leur tour.
        </li>
        <li>
          <strong>L’offre gratuite se réduit.</strong> Cloud Storage n’est disponible qu’avec Blaze depuis février 2026,
          et depuis septembre 2026, <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> est facturé au-delà de
          100 000 fetchs par jour sur Blaze et bridé sur Spark (pour les projets existants : à partir de décembre 2026 sur Spark et de février 2027
          sur Blaze).
        </li>
        <li>
          <strong>Un problème chez Google peut faire tomber votre application.</strong> Le 29 septembre 2026, une seule
          réponse envoyée par les serveurs de Google a fait <Ext href={SRC.iosCrash}>planter</Ext>, dans le SDK
          Firebase Analytics, des applications iOS qui n’avaient rien déployé de nouveau.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>En offre payante, chaque projet paie son compute.</strong> Le crédit de 10 $ de Pro couvre une
          instance Micro (environ 10 $ par mois) : chaque projet supplémentaire ajoute ce montant, et le nombre de
          connexions dépend aussi de la taille du compute (60 connexions directes en Micro).
        </li>
        <li>
          <strong>Les garanties de disponibilité sont faibles.</strong> Le <Ext href={SRC.supabaseSla}>SLA</Ext> de
          disponibilité n’existe que sur l’offre Enterprise (99,9 %), et un projet ordinaire tourne sur un seul serveur
          Postgres, <Ext href={SRC.multigres}>sans basculement automatique</Ext>. Le 12 février 2026, une erreur de
          configuration de Supabase a arrêté tous les services de la région us-east-2 pendant{' '}
          <Ext href={SRC.supabaseIncident}>3 heures 42 minutes</Ext>. Le <Ext href={SRC.firestoreSla}>SLA</Ext> de
          Firestore est de 99,999 % (multirégional) et 99,99 % (régional).
        </li>
        <li>
          <strong>Une erreur de RLS expose directement les données.</strong> En octobre 2026, un{' '}
          <Ext href={SRC.upguard}>rapport d’UpGuard</Ext> a examiné environ 300 000 domaines présentant des traces
          d’utilisation de Supabase et trouvé 16 326 bases de données avec des tables lisibles par n’importe qui. Ce n’est pas un défaut
          de la plateforme mais un problème de configuration des applications (c’est pareil sur Firebase avec des règles
          de sécurité mal écrites), et depuis le 30 octobre 2026, Supabase{' '}
          <Ext href={SRC.explicitGrants}>n’expose plus automatiquement</Ext> les nouvelles tables à l’API.
        </li>
        <li>
          <strong>Beaucoup de choses changent.</strong> Les anciennes clés anon et service_role doivent être{' '}
          <Ext href={SRC.apiKeys}>rendues obsolètes (deprecated) d’ici fin 2026</Ext> : le code des anciens tutoriels
          ou écrit par une IA doit passer aux nouvelles clés. Queues et Vault sont en alpha, Cron en bêta (
          <Ext href={SRC.supabaseFeatures}>liste des fonctionnalités</Ext>).
        </li>
      </ul>

      <h2 id="choose">Lequel choisir, et quand</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Choix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                Application mobile qui a besoin de notifications push, de rapports de plantage et d’analyse
              </th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Application qui doit fonctionner hors connexion</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Projet perso à faible trafic à garder longtemps en ligne gratuitement</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Application sans MFA visant des centaines de milliers d’utilisateurs ou plus</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">
                Application aux données relationnelles où SQL, jointures et clés étrangères sont essentiels
              </th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">Application avec énormément de lectures et de transfert</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">
                Application construite avec un générateur IA comme Lovable ou Bolt, ou avec des outils Postgres
              </th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">Application qu’il faudra peut-être migrer ou héberger vous-même plus tard</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">Application aux données modestes qui exige un plafond sur la facture mensuelle</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Vous pouvez aussi combiner les deux. Supabase prend officiellement en charge{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth comme fournisseur d’authentification tiers</Ext> : vous
        pouvez garder l’authentification, les notifications push et les rapports de plantage sur Firebase, et ne mettre
        que les données sur Supabase.
      </p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 : bases de données</Ext>,{' '}
          <Ext href={SRC.soCloud}>développement cloud</Ext>, <Ext href={SRC.soMethodology}>méthodologie</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>,{' '}
          <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>,{' '}
          <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext> : adoption
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Série F de Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase à I/O 2021</Ext>,{' '}
          <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>bases de données v0</Ext>,{' '}
          <Ext href={SRC.aiStudio}>intégration à Google AI Studio</Ext> : taille et générateurs IA
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>Annonce de SQL Connect</Ext>,{' '}
          <Ext href={SRC.sqlConnectPricing}>tarifs de SQL Connect</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>notes de version de Firestore</Ext>,{' '}
          <Ext href={SRC.pipelines}>Pipeline</Ext>, <Ext href={SRC.aggregation}>agrégation</Ext>,{' '}
          <Ext href={SRC.vectorSearch}>recherche vectorielle</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>compatibilité MongoDB</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Tarifs de Firebase</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>produits Firebase sans frais</Ext>,{' '}
          <Ext href={SRC.authLimits}>limites d’Authentication</Ext>,{' '}
          <Ext href={SRC.offline}>Firestore hors connexion</Ext>,{' '}
          <Ext href={SRC.projectQuota}>quota de projets</Ext>,{' '}
          <Ext href={SRC.storageOnBlaze}>changement de formule pour Storage</Ext>,{' '}
          <Ext href={SRC.supabasePush}>push avec Supabase</Ext>, <Ext href={SRC.supabaseOffline}>PowerSync</Ext>,{' '}
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>,{' '}
          <Ext href={SRC.supabasePausing}>mise en pause</Ext>,{' '}
          <Ext href={SRC.supabaseTotp}>MFA par TOTP de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseSmtp}>SMTP de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Tarifs de Firestore</Ext>,{' '}
          <Ext href={SRC.identityPricing}>tarifs d’Identity Platform</Ext>,{' '}
          <Ext href={SRC.supabasePricing}>tarifs de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseCompute}>compute et disque</Ext>,{' '}
          <Ext href={SRC.supabaseDiskSize}>taille de la base de données</Ext>,{' '}
          <Ext href={SRC.supabaseSpendCap}>plafond de dépenses de Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>plafonds de dépenses de Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Extensions Postgres</Ext>,{' '}
          <Ext href={SRC.selfHosting}>auto-hébergement</Ext>, <Ext href={SRC.branching}>branching</Ext>,{' '}
          <Ext href={SRC.emulator}>émulateur Firebase</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>export Firestore</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth sur Supabase</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>,{' '}
          <Ext href={SRC.remoteConfigPricing}>tarifs de Remote Config</Ext>,{' '}
          <Ext href={SRC.iosCrash}>plantage d’Analytics sur iOS</Ext> : évolutions de Firebase
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>SLA de Firestore</Ext>, <Ext href={SRC.supabaseSla}>SLA de Supabase</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>, <Ext href={SRC.supabaseIncident}>panne de février 2026</Ext>,{' '}
          <Ext href={SRC.upguard}>étude d’UpGuard</Ext>,{' '}
          <Ext href={SRC.explicitGrants}>changement d’exposition des tables</Ext>,{' '}
          <Ext href={SRC.apiKeys}>changement des clés d’API</Ext>,{' '}
          <Ext href={SRC.supabaseFeatures}>liste des fonctionnalités de Supabase</Ext>
        </li>
      </ul>
    </>
  );
}
