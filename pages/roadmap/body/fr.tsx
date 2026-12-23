import React from 'react';

import { ChangelogLink, HomeLink, PostscriptOn, SupportEmail, WrittenOn } from '../LetterParts';

// French, translated from the Korean original (ko.tsx). The features have the extension's own names.
export default function Body() {
  return (
    <>
      <p>Bonjour, je suis Jerry, le créateur de Firexport.</p>

      <p>
        J’ai publié Firexport pour la première fois en juillet 2024. Rien de grandiose au départ. En utilisant la
        console Firebase, quelque chose me gênait, une idée m’est venue et, avec l’aide de l’IA, j’en ai fait Firexport
        en un rien de temps. C’était plus une impulsion qu’un plan.
      </p>

      <p>
        Mais une fois l’extension publiée, je me suis rendu compte que je n’étais pas le seul que cela gênait. En voyant
        des gens l’installer, l’acheter et m’écrire, j’ai compris que Firexport résolvait un problème bien précis que
        beaucoup voulaient vraiment voir résolu.
      </p>

      <p>
        Pour être honnête, la suite a été un peu différente. Créer Firexport au début était vraiment amusant, mais avec
        le temps, l’envie de changer quoi que ce soit a diminué, tandis que l’effort nécessaire pour le faire a
        augmenté. Je n’étais pas sûr de pouvoir implémenter ce que j’avais en tête, ni que cela fonctionnerait
        correctement une fois fait, et à mesure que mon travail devenait plus prenant, j’avais de moins en moins de
        temps à consacrer à Firexport. C’est ainsi que Firexport est resté un ou deux ans dans l’état « ça marche, alors
        on n’y touche pas ».
      </p>

      <p>
        Ce qui a changé la donne, c’est l’IA. Avec ses progrès rapides, l’effort pour créer et corriger des choses a
        nettement diminué, et j’ai retrouvé le plaisir de développer Firexport. Puis est arrivé un autre changement
        positif, inattendu : moins d’énergie consacrée à l’implémentation, c’était plus de place pour réfléchir à ce
        qu’il fallait construire. J’ai pu prendre du recul, voir plus large, réfléchir plus objectivement à ce que les
        gens veulent vraiment et faire de petites expériences.
      </p>

      <p>
        Ce texte est le fruit de cette réflexion. Avant de publier de nouvelles fonctionnalités, je voulais d’abord
        expliquer par écrit où je vais.
      </p>

      <p>
        <strong>
          Firexport va passer d’« une extension qui exporte » à « une extension qui comble les manques de la console
          Firebase ».
        </strong>
      </p>

      <p>
        En fait, ce changement a déjà commencé. Ces dernières semaines, j’ai discrètement ajouté des fonctionnalités
        comme le Compteur de lectures, qui compte les lectures que la console effectue pendant que vous parcourez
        Firestore, les Requêtes rapides, qui lancent en un clic ou deux un tri ou un filtre fréquent, et un générateur
        de requêtes pour les bases de données Enterprise, qui n’ont qu’un éditeur de code. Ce sont toutes des choses
        qui m’ont fait me demander, en utilisant la console : « pourquoi ça n’existe pas ? » Et il en reste bien plus
        que je n’ai pas encore publiées. Vous pouvez vous en réjouir d’avance.
      </p>

      <p>
        Là où j’imagine Firexport arriver, c’est « The missing toolkit for Firebase console ». Il existait autrefois des
        applications de bureau qui remplaçaient complètement la console pour pallier ses manques. Firexport finira
        peut-être par occuper une place similaire. La différence, c’est qu’il n’est pas nécessaire de quitter la
        console : tout se passe dans la console que vous utilisez déjà, sous la forme d’une extension Chrome.
      </p>

      <p>
        Si vous êtes curieux de découvrir ce qui a été ajouté, consultez d’abord les{' '}
        <ChangelogLink>Nouveautés</ChangelogLink> pour l’instant. Je ne compte pas encore les présenter sur la page
        d’accueil. Je pense qu’il vaut mieux vous laisser les essayer vous-même, petit à petit, plutôt que de tout
        planifier parfaitement pour tout sortir d’un coup. Je vais continuer dans la direction que je me suis fixée et,
        quand les choses auront pris forme, j’en ferai une version officielle et je referai la page d’accueil en même
        temps.
      </p>

      <p>
        Les tarifs vont aussi changer. Le paiement unique actuel laissera probablement place à un abonnement. Je
        l’annoncerai dans les Nouveautés dès que ce sera décidé. Une chose que je peux promettre dès maintenant :{' '}
        <strong>
          si vous avez déjà acheté la licence À vie, vous pourrez continuer à utiliser Firexport à vie après le
          changement de tarifs, avec toutes les fonctionnalités ajoutées à partir de maintenant.
        </strong>
      </p>

      <p>
        Ces temps-ci, créer Firexport est redevenu aussi amusant qu’au début. J’espère que ce plaisir vous parviendra
        aussi. Si quelque chose vous gêne en l’utilisant, ou si vous vous surprenez à penser « j’aimerais que la console
        ait ça », écrivez-moi quand vous voulez à <SupportEmail />. Chacun de ces e-mails est le meilleur indice dont je
        dispose pour décider de la direction de Firexport.
      </p>

      <p>Merci.</p>

      <p>
        Jerry
        <br />
        <WrittenOn />
      </p>

      <hr />

      <p>
        <strong>
          P.-S. (<PostscriptOn />)
        </strong>{' '}
        Tout ce que cette lettre annonçait s’est réalisé. Firexport est devenu la boîte à outils qui manquait à la
        console et, comme promis, la <HomeLink>page d’accueil</HomeLink> a fait peau neuve. Côté tarifs, ce sera une
        licence À vie pour un usage personnel et un forfait mensuel pour les équipes (bientôt disponible), et celles et
        ceux qui ont acheté la licence À vie gardent toutes les fonctionnalités. Je laisse cette lettre ici, en souvenir
        du point de départ.
      </p>
    </>
  );
}
