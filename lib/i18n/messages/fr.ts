// French, in the vous form. The terms follow the extension's translation (firexport's utils/i18n/messages/fr.ts):
// générateur de requêtes, Exporter, console Firebase, Nouveautés.

import type { Messages } from './en';

export const fr: Messages = {
  site: {
    tagline: 'La boîte à outils qui manquait à la console Firebase',
    logoAlt: 'Logo Firexport',
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store et Google Sheets sont des marques de Google LLC. Firexport n’est ni affilié à Google ni approuvé par Google.',
  },

  nav: {
    product: 'Produit',
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    faq: 'FAQ',
    changelog: 'Nouveautés',
    roadmap: 'Notre histoire',
    guides: 'Guides',
    blog: 'Blog',
    support: 'Assistance',
    feedback: 'Envoyer un commentaire',
    privacy: 'Politique de confidentialité',
    language: 'Langue',
    menu: 'Ouvrir ou fermer le menu',
    install: 'Ajouter à Chrome',
  },

  guides: {
    firestoreExport: 'L’export Firestore le plus simple',
    csv: 'Exporter Firestore en CSV',
    json: 'Exporter Firestore en JSON',
    excel: 'Exporter Firestore vers Excel',
    authUsers: 'Exporter les utilisateurs Firebase Auth',
    importFirestore: 'Importer du CSV et du JSON dans Firestore',
    renameDoc: 'Renommer un document Firestore',
    customClaims: 'Définir des revendications personnalisées Firebase',
    rulesIndexes: 'Exporter les règles et les index Firestore',
    emulatorImport: 'Importer les données de production dans l’émulateur Firestore',
    enterpriseIndexes: 'Gérer les index de Firestore Enterprise',
  },

  guidePage: {
    breadcrumb: 'Guides',
    updated: 'Mis à jour le {date}.',
    shortAnswer: 'La réponse courte',
    faq: 'FAQ',
    more: 'Autres guides',
    all: 'Tous les guides',
    addToChrome: 'Ajouter à Chrome — gratuit',
  },
  guidesPage: {
    title: 'Guides',
    description:
      'Comment exporter, importer et modifier des données Firestore, exporter les règles et les index, et gérer les utilisateurs Firebase Auth.',
    groups: {
      export: 'Exporter des données Firestore',
      importEdit: 'Importer et modifier des données Firestore',
      rulesIndexes: 'Règles et index',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: 'Blog',
    description:
      'Des notes sur Firebase : Firestore, Authentication, règles de sécurité et le reste.',
    empty: 'Aucun article pour l’instant.',
    updated: 'Mis à jour le {date}',
    more: 'Autres articles',
    all: 'Tous les articles',
    onlyIn: 'Cet article n’est disponible qu’en {language}.',
  },

  home: {
    title: 'Firexport : export, import, édition Firestore',
    description:
      'Ce qui manque à la console Firebase : export et import CSV/JSON, édition et restauration de documents, utilisateurs Auth. Gratuit.',
    hero: {
      builtFor: 'Conçu pour {firebase}',
      title: 'La boîte à outils qui manquait à la console Firebase',
      description:
        'Les agents IA gèrent Firebase, mais vous ouvrez toujours la console. Firexport comble ce qui lui manque.',
      cta: 'Ajouter à Chrome — c’est gratuit',
    },
    reviews: {
      title: 'Ce qu’en disent les utilisateurs',
      storeReview: 'Avis sur le Chrome Web Store',
      redditUser: 'Utilisateur de Reddit',
    },
    features: {
      title: 'Ce qui manque à la console',
      places: {
        document: 'Document',
        collection: 'Collection',
        query: 'Générateur de requêtes',
        script: 'Script',
        explain: 'Résumé de l’explication de la requête',
        editor: 'Éditeur de requêtes',
        rules: 'Règles',
        indexes: 'Index',
        insights: 'Insights sur les requêtes',
        users: 'Liste des utilisateurs',
        user: 'Utilisateur',
      },
      close: 'Fermer',
      items: {
        edit: { title: 'Modifier tout le document', text: 'Tous les champs dans un formulaire, enregistrés en une fois.' },
        history: { title: 'Restaurer une ancienne version', text: 'Récupérez des champs ou des documents supprimés.' },
        copy: { title: 'Copier en JSON', text: 'Un clic, et le document est dans le presse-papiers.' },
        renameDoc: { title: 'Modifier l’ID du document', text: 'Tout son contenu suit.' },
        goTo: { title: 'Accéder au document', text: 'Collez son ID : vous y êtes.' },
        import: { title: 'Importer du CSV et du JSON', text: 'Déposez un fichier, et voilà vos documents.' },
        renameCollection: {
          title: 'Modifier l’ID de la collection',
          text: 'Tous les documents suivent, sous-collections comprises.',
        },
        quick: { title: 'Requêtes rapides', text: 'Enregistrez un filtre, relancez-le d’un clic.' },
        words: {
          title: 'Requête avec vos propres mots',
          text: 'Écrivez ce que vous cherchez : Gemini en fait une requête.',
        },
        listFields: { title: 'Champs dans la liste', text: 'Jusqu’à trois valeurs sur chaque ligne de document.' },
        export: { title: 'Exporter les résultats d’une requête', text: 'En CSV, JSON, JSON Lines ou YAML.' },
        chart: {
          title: 'Résultats de requête en graphiques',
          text: 'Barres, courbes, anneau et plus. Enregistrez en PNG ou SVG.',
        },
        script: {
          title: 'Exécuter des scripts',
          text: 'Du code Admin SDK dans la console, en lecture seule par défaut.',
        },
        explain: { title: 'L’explication de requête d’un coup d’œil', text: 'Lectures, durée et index sur une seule carte.' },
        explainGemini: {
          title: 'Demander à Gemini l’explication de la requête',
          text: 'Pourquoi elle lit autant, et comment lire moins.',
        },
        builder: {
          title: 'Générateur de requêtes pour Enterprise',
          text: 'Composez vos requêtes Pipeline ou MongoDB dans un formulaire.',
        },
        rules: { title: 'Exporter les règles', text: 'Enregistrez-les dans un fichier firestore.rules.' },
        indexes: { title: 'Exporter les index', text: 'Enregistrez-les dans un fichier firestore.indexes.json.' },
        insights: { title: 'Exporter les insights sur les requêtes', text: 'Les principales requêtes, en CSV ou JSON.' },
        meter: { title: 'Utilisation de la console', text: 'Lectures, écritures et suppressions de la console et de Firexport.' },
        usersExport: { title: 'Exporter les utilisateurs', text: 'Tous, ou les résultats d’une recherche, en CSV ou JSON.' },
        usersImport: {
          title: 'Importer des utilisateurs',
          text: 'Ajoutez-en plusieurs à la fois depuis un fichier CSV ou JSON.',
        },
        addUser: {
          title: 'Ajouter un utilisateur avec tous ses champs',
          text: 'UID, revendications personnalisées, fournisseurs, etc.',
        },
        details: {
          title: 'Détails de l’utilisateur',
          text: 'Revendications personnalisées, seconds facteurs, dates exactes.',
        },
        editUser: {
          title: 'Modifier un utilisateur',
          text: 'Tous les champs, revendications personnalisées comprises.',
        },
        userColumns: {
          title: 'Choisir les colonnes',
          text: 'Revendications, téléphone et plus en colonnes. Élargissez le tableau.',
        },
      },
    },
    compare: {
      title: 'Ce que Pro ajoute',
      included: 'Inclus',
      notIncluded: 'Non inclus',
      rows: {
        projects: { label: 'Projets', free: '1 projet actif', pro: 'Tous les projets' },
        rest: { label: 'Toutes les fonctions' },
      },
    },
    pricing: {
      title: 'Commencez gratuitement. Passez à Pro quand vous en avez besoin.',
      subtitle: 'Payez une fois pour vous, au mois pour votre équipe.',
      audienceLabel: 'Forfaits pour',
      audience: { personal: 'Individuel', team: 'Équipe' },
      comingSoon: 'Bientôt disponible',
      free: {
        name: 'Free',
        priceNote: 'Gratuit, sans limite de durée',
        cta: 'Ajouter à Chrome',
        features: [
          '1 projet actif',
          'Import dans Firestore et Auth (CSV et JSON)',
          'Export de Firestore et d’Auth en CSV et JSON',
          'Export des règles vers firestore.rules',
          'Export des index vers firestore.indexes.json',
          'Accès à un document par son ID',
          'Copie d’un document en JSON',
          'Historique, ID et utilisateurs',
          'Requêtes rapides',
          'Générateur de requêtes pour Enterprise',
          'Détails des utilisateurs Auth',
          'Utilisation de la console Firebase',
          'Design aligné sur la console',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: 'Paiement unique, accès à vie',
        perMember: 'par membre / mois',
        cta: 'Passer à Pro',
        features: [
          'Tout ce qu’offre Free',
          'Tous les projets',
        ],
        refundPolicy: 'Remboursement sous 7 jours',
        activateUpTo: 'Activez jusqu’à {limit} compte(s) lié(s) à un navigateur, sur plusieurs appareils',
        teamFeatures: [
          'Tout ce qu’offre Pro, pour chaque membre',
          'Gestion des licences de l’équipe',
          'Facturé au mois, par membre',
        ],
        teamInterest: 'Votre équipe est intéressée ? Écrivez à {email}.',
      },
    },
    faqTitle: 'Questions fréquentes',
    faq: {
      free: {
        question: 'Firexport est-il gratuit ?',
        lines: [
          'Oui, et sans limite de durée. Le forfait Free comprend toutes les fonctions, dans un seul projet : le projet actif.',
          'Pro fonctionne dans tous vos projets. Pour vous, c’est un paiement unique ; un forfait mensuel pour les équipes arrive bientôt.',
        ],
      },
      google: {
        question: 'Pourquoi Firexport demande-t-il l’accès à mon compte Google ?',
        lines: [
          'Les exports et les vues fonctionnent à partir de la page de la console, sans aucune autorisation. Les imports, la modification d’un document en une seule écriture, le changement d’ID, l’historique des documents, Script, la création d’un index depuis l’explication d’une requête, ainsi que la modification et l’ajout avancé d’utilisateurs, passent par les API de Google : ils demandent donc l’autorisation de votre propre compte Google, au moment où vous les utilisez. Il en va de même si, en exportant les résultats de l’éditeur de requêtes ou en les affichant en graphique, vous faites compléter les valeurs longues que la console tronque.',
          'Ils agissent avec les droits de ce compte : les règles de sécurité ne s’appliquent donc pas. Le jeton d’accès reste dans votre navigateur et n’est envoyé qu’à Google.',
        ],
      },
      reads: {
        question: 'Firexport consomme-t-il des lectures ou des écritures Firestore ?',
        lines: [
          'Exporter les résultats d’une requête ou en faire un graphique n’ajoute aucune lecture : la console a déjà lu ces documents en exécutant votre requête. Les exports de règles, d’index et d’insights sur les requêtes ne lisent rien dans votre base de données.',
          'Une seule exception, et seulement si vous la choisissez : l’éditeur de requêtes de la console n’envoie pas les valeurs longues en entier, et si vous faites compléter les originaux à l’export ou pour un graphique, Firexport lit une fois chaque document contenant une valeur tronquée.',
          'Les imports, les modifications, les changements d’ID et les restaurations écrivent dans votre projet et sont facturés comme n’importe quelle écriture. Chaque version de l’historique d’un document compte pour une lecture, et une requête rapide consomme des lectures comme n’importe quelle requête. Un script lit et écrit ce que votre code demande ; pour indiquer à Gemini la structure de la base, il lit quelques documents, et « Analyser » s’arrête à 2 000 lectures.',
        ],
      },
      data: {
        question: 'Que collecte Firexport ?',
        answer:
          'Firexport envoie des statistiques d’utilisation à Mixpanel, dont l’adresse e-mail du compte connecté à la console Firebase et l’URL de la page de la console. Les fichiers que vous exportez sont créés dans votre navigateur et ne sont jamais envoyés sur un serveur. La {link} détaille tout ce qui est collecté.',
      },
      collection: {
        question: 'Puis-je exporter une collection entière, ou ses sous-collections ?',
        lines: [
          'Une collection entière, oui. Dans le générateur de requêtes, lancez une requête sur la collection sans limite, puis cliquez sur Exporter. Firexport enregistre toutes les pages de résultats.',
          'Les sous-collections ne sont pas incluses. Interrogez-les une par une, ou lancez une requête de groupe de collections et activez Inclure le chemin du document dans les Paramètres.',
        ],
      },
      excel: {
        question: 'Puis-je ouvrir le fichier dans Excel ou Google Sheets ?',
        lines: [
          'Oui. Les fichiers CSV s’y ouvrent avec les bons caractères, accents compris. Si Excel met chaque ligne dans une seule colonne, choisissez le point-virgule comme séparateur CSV dans les Paramètres.',
          'À l’ouverture d’un CSV, Excel et Google Sheets transforment les ID comme 000111 en nombres. Pour les garder tels quels, importez le fichier et passez cette colonne au format Texte.',
        ],
      },
      noButton: {
        question: 'Je ne vois pas le bouton Exporter. Que vérifier ?',
        lines: [
          'Rechargez l’onglet de la console s’il était ouvert avant l’installation de Firexport.',
          'Dans Firestore, la vue en panneau, affichée par défaut, n’a pas de bouton Exporter. Passez au générateur de requêtes ou, sur les bases de données Enterprise, à l’éditeur de requêtes.',
          'Le bouton Exporter reste grisé tant que votre requête ne renvoie aucun résultat.',
        ],
      },
      agents: {
        question: 'Mon agent IA peut-il utiliser Firexport ?',
        lines: [
          'Pas comme un outil qu’il pourrait appeler. Firexport n’a ni API, ni CLI, ni serveur MCP : il ajoute des boutons et des vues à la console Firebase, pour la personne qui s’en sert. Les agents passent par des outils comme le Firebase MCP server, la Firebase CLI ou un script Admin SDK.',
        ],
      },
      lifetime: {
        question: 'J’ai acheté la licence À vie. Qu’est-ce que ça change ?',
        lines: [
          'Rien. La licence À vie correspond au forfait Pro Individuel : elle vous reste acquise, avec toutes les fonctions ajoutées par la suite.',
        ],
      },
      browsers: {
        question: 'Quels navigateurs sont compatibles ?',
        lines: ['Chrome et les autres navigateurs basés sur Chromium. Safari et Firefox ne sont pas pris en charge.'],
      },
      feedback: {
        question: 'Comment donner mon avis ou signaler un bug ?',
        answer: 'Passez par le {form} ou écrivez à {email}. Votre message arrive directement au développeur.',
        formLink: 'formulaire de commentaires',
        shipped: 'Pour voir ce qui est déjà sorti, consultez les {changelog}.',
        changelogLink: 'nouveautés',
      },
    },
    privacyLink: 'politique de confidentialité',
    ctaTitle: 'Donnez à la console les outils qui lui manquent',
    ctaDescription: 'Gratuit, et prêt dès que vous rouvrez la console Firebase.',
  },

  englishOnly: {
    changelog: 'Les notes de version sont rédigées en anglais.',
    privacy: 'Cette politique de confidentialité n’est disponible qu’en anglais.',
    guide: 'Ce guide n’est disponible qu’en anglais.',
  },

  uninstalled: {
    title: 'Firexport supprimé',
    heading: 'Firexport a été supprimé',
    lead: 'Dommage de vous voir partir. Qu’est-ce qui vous a poussé à le supprimer ? Votre réponse arrive directement au développeur et prend environ 30 secondes.',
    reinstall: 'Supprimé par erreur ? {link}',
    reinstallLink: 'Réinstaller depuis le Chrome Web Store',
    questions: 'Une question ou un bug à signaler ? {email}',
    cloudBackup: 'Si vous vous étiez connecté avec Google, retirer Firexport ne supprime pas ce que l’enregistrement dans le cloud a conservé : c’est supprimé après 24 mois sans modification. Pour le supprimer plus tôt, écrivez à {email} depuis l’adresse de ce compte Google.',
    survey: {
      reasonLegend: 'Qu’est-ce qui vous a poussé à supprimer Firexport ?',
      reasons: {
        export_button_not_found: 'Je n’ai pas trouvé le bouton Exporter',
        nothing_in_console: 'Rien ne s’est affiché dans la console Firebase',
        did_not_know_how: 'Je ne savais pas comment l’utiliser',
        needs_paid_license: 'Il faut une licence payante',
        export_not_what_needed: 'Il n’a pas exporté ce dont j’avais besoin',
        needed_once: 'Je n’en avais besoin qu’une fois',
        just_trying: 'Je voulais juste l’essayer',
        other: 'Autre',
      },
      otherLabel: 'Autre raison',
      otherPlaceholder: 'Dites-nous en plus',
      pickOne: 'Choisissez au moins une réponse.',
      surfaceLegend: 'Où utilisez-vous Firestore ?',
      surfaces: {
        firebase_console: 'Console Firebase (console.firebase.google.com)',
        cloud_console: 'Console Google Cloud (console.cloud.google.com)',
        both: 'Les deux',
      },
      commentLabel: 'Autre chose à nous dire ?',
      commentPlaceholder: 'Que cherchiez-vous à exporter ? Qu’est-ce qui a bloqué ?',
      emailLabel: 'Votre e-mail, seulement si vous souhaitez une réponse',
      emailPlaceholder: 'vous@exemple.com',
      send: 'Envoyer',
      sending: 'Envoi…',
      failed: 'Votre réponse n’a pas été envoyée. Réessayez, ou écrivez à {email}.',
      thanksTitle: 'Merci',
      thanksBody: 'Votre réponse arrive directement au développeur. Si vous avez laissé un e-mail, vous recevrez peut-être une réponse.',
    },
  },

  feedback: {
    title: 'Envoyer un commentaire',
    description: 'Signalez un bug, proposez une idée ou posez une question sur Firexport. Votre message arrive directement au développeur.',
    lead: 'Un bug, une idée ou une question ? Votre message arrive directement au développeur.',
    kindLegend: 'Sujet',
    kinds: { bug: 'Bug', idea: 'Idée', question: 'Question', other: 'Autre' },
    messageLabel: 'Message',
    messagePlaceholder: 'Que s’est-il passé, ou qu’est-ce qui vous aiderait ?',
    emailLabel: 'Votre e-mail, seulement si vous souhaitez une réponse',
    emailPlaceholder: 'vous@exemple.com',
    send: 'Envoyer',
    sending: 'Envoi…',
    failed: 'Votre message n’a pas été envoyé. Réessayez, ou écrivez à {email}.',
    thanksTitle: 'Merci',
    thanksBody: 'Votre message est arrivé au développeur. Si vous avez laissé un e-mail, la réponse vous y parviendra.',
    sendAnother: 'En envoyer un autre',
    orEmail: 'Vous préférez l’e-mail ? {email}',
  },

  welcome: {
    title: 'Firexport installé',
    heading: 'Firexport est prêt !',
    lead: 'Il ajoute de nouveaux boutons à votre console Firebase. Voici ce qu’ils font.',
    openConsole: 'Ouvrir la console Firebase',
    questions: 'Des questions ? {email}',
  },

  error: {
    notFoundTitle: '404 Page introuvable',
    notFoundText: 'Cette page est introuvable.',
    serverErrorTitle: '500 Erreur interne du serveur',
    serverErrorText: 'Une erreur s’est produite.',
  },
};
