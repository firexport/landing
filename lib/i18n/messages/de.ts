// German, in the formal Sie form. The terms follow the extension's translation (firexport's utils/i18n/messages/de.ts):
// Abfrage-Builder, Exportieren, Firebase Console, Änderungsprotokoll.

import type { Messages } from './en';

export const de: Messages = {
  site: {
    tagline: 'Die fehlenden Werkzeuge für die Firebase Console',
    logoAlt: 'Firexport-Logo',
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store und Google Sheets sind Marken der Google LLC. Firexport steht in keiner Verbindung zu Google und wird von Google weder unterstützt noch empfohlen.',
  },

  nav: {
    product: 'Produkt',
    features: 'Funktionen',
    pricing: 'Preise',
    faq: 'FAQ',
    changelog: 'Änderungsprotokoll',
    roadmap: 'Unsere Geschichte',
    guides: 'Anleitungen',
    blog: 'Blog',
    support: 'Support',
    feedback: 'Feedback senden',
    privacy: 'Datenschutzerklärung',
    language: 'Sprache',
    menu: 'Menü öffnen oder schließen',
    install: 'Zu Chrome hinzufügen',
  },

  guides: {
    firestoreExport: 'Firestore am einfachsten exportieren',
    csv: 'Firestore als CSV exportieren',
    json: 'Firestore als JSON exportieren',
    excel: 'Firestore nach Excel exportieren',
    authUsers: 'Firebase-Auth-Nutzer exportieren',
    importFirestore: 'CSV & JSON in Firestore importieren',
    renameDoc: 'Firestore-Dokument umbenennen',
    customClaims: 'Benutzerdefinierte Firebase-Claims festlegen',
    rulesIndexes: 'Firestore-Regeln & -Indizes exportieren',
    emulatorImport: 'Produktionsdaten in den Firestore-Emulator laden',
    enterpriseIndexes: 'Firestore-Enterprise-Indizes verwalten',
  },

  guidePage: {
    breadcrumb: 'Anleitungen',
    updated: 'Aktualisiert am {date}.',
    shortAnswer: 'Die kurze Antwort',
    faq: 'FAQ',
    more: 'Weitere Anleitungen',
    all: 'Alle Anleitungen',
    addToChrome: 'Zu Chrome hinzufügen – kostenlos',
  },
  guidesPage: {
    title: 'Anleitungen',
    description:
      'Firestore-Daten exportieren, importieren und bearbeiten, Regeln und Indizes exportieren, Firebase-Auth-Nutzer verwalten.',
    groups: {
      export: 'Firestore-Daten exportieren',
      importEdit: 'Firestore-Daten importieren und bearbeiten',
      rulesIndexes: 'Regeln & Indizes',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: 'Blog',
    description:
      'Notizen zu Firebase: Firestore, Authentication, Sicherheitsregeln und mehr.',
    empty: 'Noch keine Beiträge.',
    updated: 'Aktualisiert am {date}',
    more: 'Weitere Beiträge',
    all: 'Alle Beiträge',
    onlyIn: 'Dieser Beitrag ist nur auf {language} verfügbar.',
  },

  home: {
    title: 'Firexport: Firestore-Export & -Import',
    description:
      'Was der Firebase Console fehlt: CSV/JSON ex- und importieren, Dokumente bearbeiten und wiederherstellen, Auth-Nutzer. Kostenlos.',
    hero: {
      builtFor: 'Entwickelt für {firebase}',
      title: 'Die fehlenden Werkzeuge für die Firebase Console',
      description: 'KI-Agenten verwalten Firebase. Die Console öffnen Sie trotzdem. Firexport ergänzt, was ihr fehlt.',
      cta: 'Zu Chrome hinzufügen – kostenlos',
    },
    reviews: {
      title: 'Das sagen Nutzer',
      storeReview: 'Rezension im Chrome Web Store',
      redditUser: 'Reddit-Nutzer',
    },
    features: {
      title: 'Was der Console fehlt',
      places: {
        document: 'Dokument',
        collection: 'Sammlung',
        query: 'Abfrage-Builder',
        script: 'Skript',
        explain: 'Zusammenfassung der Abfrageerklärung',
        editor: 'Abfrageeditor',
        rules: 'Regeln',
        indexes: 'Indexe',
        insights: 'Abfragestatistiken',
        users: 'Nutzerliste',
        user: 'Nutzer',
      },
      close: 'Schließen',
      items: {
        edit: { title: 'Ganze Dokumente bearbeiten', text: 'Alle Felder in einem Formular. Einmal speichern.' },
        history: { title: 'Frühere Versionen wiederherstellen', text: 'Felder oder gelöschte Dokumente zurückholen.' },
        copy: { title: 'Als JSON kopieren', text: 'Ein Klick, und das Dokument liegt in der Zwischenablage.' },
        renameDoc: { title: 'Dokument-ID ändern', text: 'Alles darin zieht mit um.' },
        goTo: { title: 'Per ID zum Dokument', text: 'Dokument-ID einfügen – schon sind Sie da.' },
        import: { title: 'CSV & JSON importieren', text: 'Datei hineinziehen – fertig sind die Dokumente.' },
        renameCollection: { title: 'Sammlungs-ID ändern', text: 'Alle Dokumente ziehen mit um, samt Untersammlungen.' },
        quick: { title: 'Schnellabfragen', text: 'Filter speichern, per Klick ausführen.' },
        words: {
          title: 'Abfragen in eigenen Worten',
          text: 'Schreiben Sie, was Sie suchen – Gemini macht die Abfrage daraus.',
        },
        listFields: { title: 'Felder in der Liste', text: 'Bis zu drei Werte in jeder Dokumentzeile.' },
        export: { title: 'Abfrageergebnisse exportieren', text: 'Als CSV, JSON, JSON Lines oder YAML.' },
        chart: {
          title: 'Abfrageergebnisse als Diagramm',
          text: 'Balken, Linie, Ring und mehr. Als PNG oder SVG speichern.',
        },
        script: { title: 'Skripte ausführen', text: 'Admin-SDK-Code in der Console. Standardmäßig schreibgeschützt.' },
        explain: { title: 'Abfrageerklärung auf einen Blick', text: 'Lesevorgänge, Laufzeit und Indexe auf einer Karte.' },
        explainGemini: {
          title: 'Gemini zur Abfrageerklärung fragen',
          text: 'Warum so viel gelesen wird und wie es weniger wird.',
        },
        builder: { title: 'Abfrage-Builder für Enterprise', text: 'Pipeline- oder MongoDB-Abfragen per Formular erstellen.' },
        rules: { title: 'Regeln exportieren', text: 'Als firestore.rules speichern.' },
        indexes: { title: 'Indexe exportieren', text: 'Als firestore.indexes.json speichern.' },
        insights: { title: 'Abfragestatistiken exportieren', text: 'Die Top-Abfragen als CSV oder JSON.' },
        meter: { title: 'Console-Nutzung', text: 'Lese-, Schreib- und Löschvorgänge von Console und Firexport.' },
        usersExport: { title: 'Nutzer exportieren', text: 'Alle Nutzer oder nur Suchtreffer – als CSV oder JSON.' },
        usersImport: { title: 'Nutzer importieren', text: 'Mehrere auf einmal aus CSV oder JSON anlegen.' },
        addUser: { title: 'Nutzer mit allen Feldern anlegen', text: 'UID, benutzerdefinierte Claims, Anbieter und mehr.' },
        details: { title: 'Nutzerdetails ansehen', text: 'Benutzerdefinierte Claims, zweite Faktoren, genaue Zeitstempel.' },
        editUser: { title: 'Nutzer bearbeiten', text: 'Jedes Feld, auch benutzerdefinierte Claims.' },
        userColumns: {
          title: 'Nutzerspalten wählen',
          text: 'Claims, Telefonnummer und mehr als Spalten. Tabelle verbreitern.',
        },
      },
    },
    compare: {
      title: 'Was Pro zusätzlich bietet',
      included: 'Enthalten',
      notIncluded: 'Nicht enthalten',
      rows: {
        projects: { label: 'Projekte', free: '1 aktives Projekt', pro: 'Alle Projekte' },
        rest: { label: 'Alle Funktionen' },
      },
    },
    pricing: {
      title: 'Kostenlos starten. Pro, wenn Sie mehr brauchen.',
      subtitle: 'Einmalzahlung für Sie, Monatsabo für Ihr Team.',
      audienceLabel: 'Tarife für',
      audience: { personal: 'Einzelperson', team: 'Team' },
      comingSoon: 'Bald verfügbar',
      free: {
        name: 'Free',
        priceNote: 'Dauerhaft kostenlos',
        cta: 'Zu Chrome hinzufügen',
        features: [
          '1 aktives Projekt',
          'CSV & JSON in Firestore & Auth importieren',
          'Firestore & Auth als CSV & JSON exportieren',
          'Regeln als firestore.rules exportieren',
          'Indizes als firestore.indexes.json exportieren',
          'Per ID zu einem Dokument wechseln',
          'Dokument als JSON kopieren',
          'Verlauf, IDs, Nutzer bearbeiten',
          'Schnellabfragen',
          'Abfrage-Builder für Enterprise-Datenbanken',
          'Auth-Nutzerdetails',
          'Console-Nutzung für Firestore',
          'An die Console angepasstes Design',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: 'Einmal zahlen, lebenslang nutzen',
        perMember: 'pro Mitglied und Monat',
        cta: 'Pro kaufen',
        features: [
          'Alles aus Free',
          'Alle Projekte',
        ],
        refundPolicy: 'Rückerstattung innerhalb von 7 Tagen',
        activateUpTo: 'Auf bis zu {limit} mit dem Browser verknüpften Konten geräteübergreifend aktivierbar',
        teamFeatures: [
          'Alles aus Pro für jedes Mitglied',
          'Lizenzverwaltung für das Team',
          'Monatliche Abrechnung pro Mitglied',
        ],
        teamInterest: 'Pro für Ihr Team? Schreiben Sie an {email}.',
      },
    },
    faqTitle: 'Häufige Fragen',
    faq: {
      free: {
        question: 'Ist Firexport kostenlos?',
        lines: [
          'Ja, ohne Zeitlimit. Der Free-Tarif enthält alle Funktionen, in einem Projekt: dem aktiven.',
          'Pro funktioniert in allen Projekten. Für Einzelpersonen ist Pro eine Einmalzahlung; ein Monatstarif für Teams folgt in Kürze.',
        ],
      },
      google: {
        question: 'Warum fragt Firexport nach meinem Google-Konto?',
        lines: [
          'Exporte und Ansichten laufen direkt auf der Console-Seite und brauchen keine Berechtigung. Importe, Dokumentänderungen in einem Schreibvorgang, ID-Änderungen, der Dokumentverlauf, Skript, das Anlegen eines Index aus einer Abfrageerklärung, „Nutzer bearbeiten“ und die Option „Erweitert“ unter „Nutzer hinzufügen“ laufen über die APIs von Google. Deshalb fragen sie dort, wo Sie sie nutzen, nach der Berechtigung Ihres eigenen Google-Kontos. Dasselbe gilt, wenn Sie beim Export oder Diagramm aus dem Abfrageeditor die langen Werte ergänzen lassen, die die Console gekürzt sendet.',
          'Dabei gelten die Rechte dieses Kontos, nicht die Sicherheitsregeln. Das Zugriffstoken bleibt in Ihrem Browser und geht nur an Google.',
        ],
      },
      reads: {
        question: 'Verbraucht Firexport Lese- oder Schreibvorgänge in Firestore?',
        lines: [
          'Exportierte Abfrageergebnisse und ihre Diagramme kosten keine zusätzlichen Lesevorgänge: Die Console hat die Dokumente schon gelesen, als sie Ihre Abfrage ausgeführt hat. Exporte von Regeln, Indexen und Abfragestatistiken lesen nichts aus Ihrer Datenbank.',
          'Eine Ausnahme gibt es, und nur auf Ihren Wunsch: Der Abfrageeditor der Console sendet lange Werte nicht vollständig. Wenn Sie beim Export oder Diagramm die Originale ergänzen lassen, liest Firexport jedes Dokument mit gekürzten Werten einmal.',
          'Importe, Bearbeitungen, ID-Änderungen und Wiederherstellungen schreiben in Ihr Projekt und werden wie jeder Schreibvorgang abgerechnet. Jede Version im Dokumentverlauf kostet einen Lesevorgang, und eine Schnellabfrage kostet so viel wie jede andere Abfrage. Ein Skript liest und schreibt, was Ihr Code verlangt. Um Gemini die Struktur der Datenbank zu nennen, liest es einige Dokumente, und „Scannen“ hört nach 2.000 Lesevorgängen auf.',
        ],
      },
      data: {
        question: 'Welche Daten erhebt Firexport?',
        answer:
          'Firexport sendet Nutzungsdaten zur Analyse an Mixpanel, darunter die E-Mail-Adresse, mit der Sie in der Firebase Console angemeldet sind, und die URL der Console-Seite. Ihre Exportdateien entstehen in Ihrem Browser und werden nie hochgeladen. Alles, was erhoben wird, steht in der {link}.',
      },
      collection: {
        question: 'Kann ich eine ganze Sammlung oder ihre Untersammlungen exportieren?',
        lines: [
          'Ganze Sammlungen ja. Fragen Sie die Sammlung im Abfrage-Builder ohne Limit ab und klicken Sie auf „Exportieren“. Firexport speichert alle Seiten des Ergebnisses.',
          'Untersammlungen sind nicht dabei. Fragen Sie jede einzeln ab, oder führen Sie eine Sammlungsgruppenabfrage aus und aktivieren Sie in den Einstellungen „Dokumentpfad einschließen“.',
        ],
      },
      excel: {
        question: 'Kann ich die Datei in Excel oder Google Sheets öffnen?',
        lines: [
          'Ja. CSV-Dateien öffnen sich in beiden mit korrekten Zeichen, auch Umlauten. Landet in Excel jede Zeile in einer einzigen Spalte, wählen Sie in den Einstellungen das Semikolon als Trennzeichen.',
          'Beim Öffnen einer CSV machen Excel und Google Sheets aus IDs wie 000111 Zahlen. Damit sie bleiben, wie sie sind, importieren Sie die Datei stattdessen und stellen die Spalte auf „Text“.',
        ],
      },
      noButton: {
        question: 'Ich sehe den Button „Exportieren“ nicht. Woran liegt das?',
        lines: [
          'Laden Sie den Console-Tab neu, falls er schon vor der Installation von Firexport offen war.',
          'In Firestore hat die standardmäßige Bereichsansicht keinen Button „Exportieren“. Wechseln Sie zum Abfrage-Builder, bei Enterprise-Datenbanken zum Abfrageeditor.',
          '„Exportieren“ bleibt ausgegraut, bis Ihre Abfrage Ergebnisse liefert.',
        ],
      },
      agents: {
        question: 'Kann mein KI-Agent Firexport nutzen?',
        lines: [
          'Nicht als Werkzeug, das er selbst aufrufen kann. Firexport hat keine API, keine CLI und keinen MCP-Server: Es ergänzt die Firebase Console um Buttons und Ansichten für den Menschen, der sie bedient. Agenten arbeiten mit Werkzeugen wie dem MCP-Server von Firebase, der Firebase CLI oder einem Skript mit dem Admin SDK.',
        ],
      },
      lifetime: {
        question: 'Ich habe die Lizenz „Lebenslang“ gekauft. Ändert sich etwas?',
        lines: [
          'Nein. „Lebenslang“ ist Pro für Einzelpersonen: Die Lizenz bleibt Ihnen dauerhaft erhalten – mit allen Funktionen, die später dazukommen.',
        ],
      },
      browsers: {
        question: 'In welchen Browsern funktioniert Firexport?',
        lines: ['In Chrome und anderen Chromium-basierten Browsern. Safari und Firefox werden nicht unterstützt.'],
      },
      feedback: {
        question: 'Wie kann ich Feedback geben oder einen Fehler melden?',
        answer: 'Über das {form} oder per E-Mail an {email}. Ihre Nachricht geht direkt an den Entwickler.',
        formLink: 'Feedback-Formular',
        shipped: 'Was schon veröffentlicht ist, steht im {changelog}.',
        changelogLink: 'Änderungsprotokoll',
      },
    },
    privacyLink: 'Datenschutzerklärung',
    ctaTitle: 'Geben Sie der Console, was ihr fehlt',
    ctaDescription: 'Kostenlos – und schon da, wenn Sie die Firebase Console das nächste Mal öffnen.',
  },

  englishOnly: {
    changelog: 'Die Versionshinweise sind auf Englisch verfasst.',
    privacy: 'Diese Datenschutzerklärung ist nur auf Englisch verfügbar.',
    guide: 'Diese Anleitung ist nur auf Englisch verfügbar.',
  },

  uninstalled: {
    title: 'Firexport entfernt',
    heading: 'Firexport wurde entfernt',
    lead: 'Schade, dass Sie gehen. Was hat Sie dazu bewogen? Ihre Antwort geht direkt an den Entwickler und dauert etwa 30 Sekunden.',
    reinstall: 'Versehentlich entfernt? {link}',
    reinstallLink: 'Aus dem Chrome Web Store neu installieren',
    questions: 'Fragen oder ein Fehler zu melden? {email}',
    cloudBackup: 'Wenn Sie sich mit Google angemeldet hatten, wird das in der Cloud-Speicherung Gespeicherte durch das Entfernen von Firexport nicht gelöscht – es wird nach 24 Monaten ohne Änderung gelöscht. Um es früher zu löschen, schreiben Sie von der Adresse dieses Google-Kontos an {email}.',
    survey: {
      reasonLegend: 'Was hat Sie dazu bewogen, Firexport zu entfernen?',
      reasons: {
        export_button_not_found: 'Ich habe den Exportieren-Button nicht gefunden',
        nothing_in_console: 'In der Firebase Console war nichts zu sehen',
        did_not_know_how: 'Ich wusste nicht, wie man es benutzt',
        needs_paid_license: 'Es braucht eine kostenpflichtige Lizenz',
        export_not_what_needed: 'Es hat nicht exportiert, was ich brauchte',
        needed_once: 'Ich brauchte es nur einmal',
        just_trying: 'Ich wollte es nur ausprobieren',
        other: 'Sonstiges',
      },
      otherLabel: 'Sonstiger Grund',
      otherPlaceholder: 'Erzählen Sie uns mehr',
      pickOne: 'Wählen Sie mindestens einen Punkt.',
      surfaceLegend: 'Wo verwenden Sie Firestore?',
      surfaces: {
        firebase_console: 'Firebase Console (console.firebase.google.com)',
        cloud_console: 'Google Cloud Console (console.cloud.google.com)',
        both: 'Beides',
      },
      commentLabel: 'Gibt es sonst noch etwas, das wir wissen sollten?',
      commentPlaceholder: 'Was wollten Sie exportieren? Was stand im Weg?',
      emailLabel: 'Ihre E-Mail-Adresse, nur wenn Sie eine Antwort möchten',
      emailPlaceholder: 'sie@beispiel.de',
      send: 'Senden',
      sending: 'Wird gesendet…',
      failed: 'Ihre Antwort wurde nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an {email}.',
      thanksTitle: 'Vielen Dank',
      thanksBody: 'Ihre Antwort geht direkt an den Entwickler. Wenn Sie eine E-Mail-Adresse hinterlassen haben, erhalten Sie vielleicht eine Antwort.',
    },
  },

  feedback: {
    title: 'Feedback senden',
    description: 'Melden Sie einen Fehler, schlagen Sie eine Idee vor oder stellen Sie eine Frage zu Firexport. Ihre Nachricht geht direkt an den Entwickler.',
    lead: 'Ein Fehler, eine Idee oder eine Frage? Ihre Nachricht geht direkt an den Entwickler.',
    kindLegend: 'Thema',
    kinds: { bug: 'Fehler', idea: 'Idee', question: 'Frage', other: 'Sonstiges' },
    messageLabel: 'Nachricht',
    messagePlaceholder: 'Was ist passiert, oder was würde Ihnen helfen?',
    emailLabel: 'Ihre E-Mail-Adresse, nur wenn Sie eine Antwort möchten',
    emailPlaceholder: 'sie@beispiel.de',
    send: 'Senden',
    sending: 'Wird gesendet…',
    failed: 'Ihre Nachricht wurde nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an {email}.',
    thanksTitle: 'Vielen Dank',
    thanksBody: 'Ihre Nachricht ist beim Entwickler angekommen. Wenn Sie eine E-Mail-Adresse hinterlassen haben, kommt die Antwort dorthin.',
    sendAnother: 'Noch eine senden',
    orEmail: 'Lieber per E-Mail? {email}',
  },

  welcome: {
    title: 'Firexport installiert',
    heading: 'Firexport ist bereit!',
    lead: 'Es fügt Ihrer Firebase Console neue Buttons hinzu. Das machen sie.',
    openConsole: 'Firebase Console öffnen',
    questions: 'Fragen? {email}',
  },

  error: {
    notFoundTitle: '404 Seite nicht gefunden',
    notFoundText: 'Diese Seite wurde nicht gefunden.',
    serverErrorTitle: '500 Interner Serverfehler',
    serverErrorText: 'Etwas ist schiefgelaufen.',
  },
};
