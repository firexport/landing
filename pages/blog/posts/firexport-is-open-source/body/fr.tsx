import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        Le 23 décembre 2026, le code de Firexport a été publié sur GitHub. L’extension fonctionne comme avant, et Free
        et Pro ne changent pas. Deux nouveautés : tout le monde peut lire le code, et les bugs, les idées et les
        questions ont un lieu public.
      </p>

      <RepositoryButton />

      <h2 id="public">Ce qui est public</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext> : l’extension. Le code de toutes les fonctionnalités,
          Pro compris, est sous <Ext href={SRC.license}>GPL-3.0</Ext> ou version ultérieure.
        </li>
        <li>
          <Ext href={SRC.landing}>firexport/landing</Ext> : le site que vous lisez. Le code est sous GPL ; les textes
          et les images ne le sont pas.
        </li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext> : la fonction serveur qui reçoit un signalement quand la
          console Firebase change et que Firexport n’arrive plus à en lire une partie.
        </li>
      </ul>

      <h2 id="check">Ce que vous pouvez vérifier vous-même</h2>

      <p>
        Firexport fonctionne dans la console Firebase, juste à côté de vos données. Vous pouvez maintenant vérifier
        dans le code ce qu’il y fait.
      </p>

      <ul>
        <li>
          <Ext href={SRC.analytics}>Ce qu’il envoie</Ext> : toutes les statistiques d’utilisation, avec le code qui
          les envoie.
        </li>
        <li>
          <Ext href={SRC.architecture}>Comment il fonctionne</Ext> : le rôle de chaque partie et ce qu’elles
          échangent.
        </li>
        <li>
          <Ext href={SRC.security}>Vous avez trouvé une faille ?</Ext> Signalez-la en privé, pas dans une issue
          publique.
        </li>
      </ul>

      <h2 id="plans">Free et Pro ne changent pas</h2>

      <p>
        Les deux offres ont les mêmes fonctionnalités. Free fonctionne dans un projet actif, et Pro, en paiement
        unique, dans tous. Le code qui vérifie Pro est aussi dans le dépôt. L’achat de Pro est ce qui finance le
        travail sur Firexport.
      </p>

      <p>
        Vous pouvez aussi <Ext href={SRC.build}>la compiler vous-même</Ext>. Votre version s’appelle « Firexport
        (unofficial build) », n’envoie aucune statistique et ne contacte pas les serveurs de Firexport. Elle n’a pas
        non plus de connexion Google : les fonctionnalités qui en ont besoin, comme les imports et l’historique des
        documents, ne marchent qu’après la création de votre propre client OAuth.
      </p>

      <h2 id="feedback">Les retours passent maintenant par GitHub Issues</h2>

      <p>
        GitHub Issues remplace le formulaire de commentaires. Chacun peut voir ce qu’est devenu un signalement, et
        ceux qui ont le même problème peuvent le compléter. Vous pouvez écrire en français.
      </p>

      <ul>
        <li><Ext href={SRC.bug}>Signaler un bug</Ext></li>
        <li><Ext href={SRC.idea}>Proposer une idée</Ext></li>
        <li><Ext href={SRC.question}>Poser une question</Ext></li>
      </ul>

      <p>Si <Ext href={SRC.issues}>quelqu’un l’a déjà publié</Ext>, ajoutez un 👍.</p>

      <p>Les issues sont publiques. Pour un achat ou une clé de licence, écrivez à <SupportEmail />.</p>

      <h2 id="contribute">Participer</h2>

      <p>
        Les pull requests sont les bienvenues, même pour corriger une seule traduction maladroite.{' '}
        <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> explique comment commencer. Une étoile sur le dépôt aide
        d’autres développeurs Firebase à trouver Firexport.
      </p>
    </>
  );
}
