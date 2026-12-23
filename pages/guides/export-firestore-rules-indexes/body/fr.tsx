import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// French. Console controls are named in French with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Comment exporter les règles de sécurité et les index Firestore</h1>

      <p className="lead">
        La console Firebase affiche vos règles de sécurité Firestore dans un éditeur et vos index dans un tableau, mais
        aucun bouton ne permet de les enregistrer dans un fichier. Les fichiers que déploie la Firebase CLI sont{' '}
        <code>firestore.rules</code> et <code>firestore.indexes.json</code>. Il existe trois façons de les obtenir.
        Celle qui convient dépend de deux choses : si vous déployez depuis un dossier de projet, et quelle version des
        règles il vous faut.
      </p>

      <Updated date={guide.updated}>Firexport, l’extension de la méthode 1, est la nôtre. Les méthodes 2 et 3 n’en ont pas besoin.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Les règles ou les index dans un fichier, depuis la console, sans la CLI',
            what: 'exportez-les depuis les onglets Règles (Rules) et Index (Indexes) avec une extension de navigateur.',
            anchor: 'firebase-console',
            method: 'Méthode 1',
          },
          {
            when: 'Un dossier de projet depuis lequel vous déployez avec firebase deploy',
            what: 'firebase init firestore, ou firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: 'Méthode 2',
          },
          {
            when: 'Seulement les règles, une seule fois',
            what: 'copiez-les depuis l’onglet Règles (Rules).',
            anchor: 'copy-rules',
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
              <th>3. Copie depuis la console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mise en place</th>
              <td>Installer une extension Chrome</td>
              <td>Node.js et la Firebase CLI</td>
              <td>Aucune</td>
            </tr>
            <tr>
              <th scope="row">Règles</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>Collées dans un fichier</td>
            </tr>
            <tr>
              <th scope="row">Versions précédentes et brouillons</th>
              <td>Oui, celle qu’affiche l’éditeur</td>
              <td>Non, les dernières règles publiées</td>
              <td>Oui</td>
            </tr>
            <tr>
              <th scope="row">Index</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>Non</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exporter depuis la console Firebase avec Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> est une extension Chrome gratuite qui
        ajoute un bouton <strong>Exporter</strong> aux onglets Règles (Rules) et Index (Indexes) de Firestore. Aucune
        connexion n’est demandée, et rien n’est lu dans votre base de données : Firexport enregistre ce que la console
        affiche déjà. Il est gratuit dans un projet, le projet actif, et fonctionne dans tous les projets avec Pro.
      </p>

      <h3 id="rules">Règles de sécurité</h3>

      <ol>
        <li>
          Installez <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport depuis le Chrome Web Store</a>.
        </li>
        <li>
          Dans la console Firebase, ouvrez <strong>Firestore Database</strong> &gt; <strong>Règles (Rules)</strong>.
        </li>
        <li>
          Pour exporter une version précédente, choisissez-la dans la liste de gauche. Les modifications non publiées de
          l’éditeur sont exportées telles quelles.
        </li>
        <li>
          Cliquez sur <strong>Exporter</strong>, à l’extrémité droite de la barre au-dessus de l’éditeur. Firexport
          enregistre le texte de l’éditeur sous <code>firestore.rules</code>.
        </li>
      </ol>

      <p>
        Le fichier contient exactement ce que contient l’éditeur, octet pour octet, commentaires et lignes vides
        compris.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="L’onglet Règles de Firestore dans la console Firebase, avec les versions précédentes à gauche et le bouton Exporter que Firexport ajoute au-dessus de l’éditeur de règles"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Le bouton Exporter se trouve au-dessus de l’éditeur et enregistre la version choisie à gauche.</figcaption>
      </figure>

      <h3 id="indexes">Index</h3>

      <ol>
        <li>
          Ouvrez <strong>Firestore Database</strong> &gt; <strong>Index (Indexes)</strong>.
        </li>
        <li>
          Cliquez sur <strong>Exporter</strong>, à côté du bouton <strong>Ajouter un index (Add index)</strong>.
        </li>
      </ol>

      <ul>
        <li>
          Firexport enregistre <code>firestore.indexes.json</code> : les index composites et les
          remplacements de champ ensemble, quel que soit le tableau affiché, au format que produit{' '}
          <code>firebase firestore:indexes</code>. Pour une base de données nommée, le fichier s’appelle{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code>.
        </li>
        <li>
          Une différence avec le fichier de la CLI : un champ doté d’une règle TTL mais sans exemption d’index n’y
          figure pas, car la console ne charge pas ces champs.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="L’onglet Index de Firestore dans la console Firebase, avec la liste des index composites et le bouton Exporter que Firexport ajoute à côté du bouton Ajouter un index"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Le bouton Exporter se trouve à côté du bouton Ajouter un index. Tourner les pages du tableau ne lit rien dans votre base de données.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exportez les règles et les index Firestore depuis la console, sans installer la Firebase CLI.
      </InstallCta>

      <h2 id="firebase-cli">2. Les télécharger avec la Firebase CLI</h2>

      <p>
        La Firebase CLI écrit les deux fichiers quand elle configure Firestore dans un dossier :{' '}
        <code>firebase init firestore</code> télécharge les règles et les index déployés sur le projet. Pour les index
        seuls, <code>firebase firestore:indexes</code> affiche le contenu de <code>firestore.indexes.json</code>. Les
        deux commandes sont gratuites et nécessitent Node.js.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> demande le projet et les noms des fichiers, et écrit un <code>firebase.json</code> qui
          pointe vers eux. La commande télécharge les dernières règles publiées, et non une version précédente ou un
          brouillon non publié.
        </li>
        <li>
          Pour une base de données autre que <code>(default)</code>, ajoutez <code>--database &lt;id&gt;</code> à{' '}
          <code>firestore:indexes</code>. <code>init</code> demande quelle base de données configurer, mais récupère
          les règles sans le nom de la base : vérifiez donc que <code>firestore.rules</code> provient bien de celle que
          vous vouliez.
        </li>
      </ul>

      <h2 id="copy-rules">3. Copier les règles depuis la console</h2>

      <p>
        Pour les règles actuelles, une seule fois, la console suffit. Ouvrez <strong>Firestore Database</strong> &gt;{' '}
        <strong>Règles (Rules)</strong>, cliquez dans l’éditeur, sélectionnez tout avec Ctrl+A (⌘A sur Mac), copiez,
        puis collez le tout dans un fichier nommé <code>firestore.rules</code>. Pour copier une version précédente,
        choisissez-la d’abord à gauche.
      </p>

      <p>
        Les index n’ont pas ce raccourci. L’onglet Index (Indexes) est un tableau, pas du texte : pour en faire un
        fichier, il faut écrire chaque index à la main dans <code>firestore.indexes.json</code>.
      </p>

      <h2 id="deploy">Redéployer les fichiers</h2>

      <p>
        Les deux fichiers se placent à côté d’un <code>firebase.json</code> qui les nomme, celui qu’écrit{' '}
        <code>firebase init firestore</code> :
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        Exécutez ensuite <code>firebase deploy --only firestore</code>, ou <code>firestore:rules</code> ou{' '}
        <code>firestore:indexes</code> pour n’en déployer qu’un.
      </p>

      <ul>
        <li>
          Si le projet a des index que le fichier ne liste pas, la CLI les affiche et demande confirmation avant de les
          supprimer. <code>--force</code> les supprime sans demander. Une règle TTL absente du fichier n’est pas
          supprimée.
        </li>
        <li>
          Ajoutez <code>--project</code> pour déployer les mêmes règles et index sur un autre projet, par exemple de la
          production vers la préproduction.
        </li>
        <li>
          Les règles déployées s’appliquent immédiatement à tous les clients : testez donc d’abord vos modifications
          dans l’émulateur Firestore.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Peut-on télécharger les règles de sécurité Firestore depuis la console Firebase ?',
    answer:
      'Aucun bouton ne le permet. L’onglet Règles (Rules) les affiche dans un éditeur depuis lequel vous pouvez les copier, firebase init firestore les télécharge dans firestore.rules, et une extension de navigateur comme Firexport ajoute un bouton Exporter qui les enregistre sous firestore.rules.',
  },
  {
    question: 'Comment exporter les index Firestore dans firestore.indexes.json ?',
    answer:
      'Exécutez firebase firestore:indexes > firestore.indexes.json avec la Firebase CLI, ou exportez le fichier depuis l’onglet Index (Indexes) avec Firexport. Les deux écrivent les index composites et les remplacements de champ au format que lit firebase deploy.',
  },
  {
    question: 'Comment copier les index Firestore vers un autre projet ?',
    answer:
      'Exportez firestore.indexes.json depuis le premier projet, puis exécutez firebase deploy --only firestore:indexes --project suivi de l’ID de l’autre projet. Les nouveaux index sont créés en arrière-plan, et les requêtes qui en exigent un échouent tant qu’il n’apparaît pas comme Activé (Enabled).',
  },
  {
    question: 'Puis-je récupérer une version précédente de mes règles Firestore ?',
    answer:
      'Oui, depuis la console. L’onglet Règles (Rules) liste les versions précédentes à gauche ; choisissez-en une pour l’afficher, puis copiez-la ou exportez-la avec Firexport. firebase init firestore ne télécharge que les dernières règles publiées.',
  },
  {
    question: 'Exporter les règles ou les index coûte-t-il des lectures Firestore ?',
    answer:
      'Non. Les règles et les définitions d’index ne sont pas des documents : les enregistrer ne lit donc rien dans votre base de données, que ce soit depuis la console, avec la CLI ou avec Firexport.',
  },
];
