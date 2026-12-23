// Spanish (Latin American, with “tú”). The terms follow the extension's translation (firexport's
// utils/i18n/messages/es.ts): compilador de consultas, Exportar, Firebase console, Novedades.

import type { Messages } from './en';

export const es: Messages = {
  site: {
    tagline: 'Las herramientas que le faltan a Firebase console',
    logoAlt: 'Logotipo de Firexport',
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store y Google Sheets son marcas comerciales de Google LLC. Firexport no está afiliado a Google ni cuenta con su respaldo.',
  },

  nav: {
    product: 'Producto',
    features: 'Funciones',
    pricing: 'Precios',
    faq: 'Preguntas frecuentes',
    changelog: 'Novedades',
    roadmap: 'Nuestra historia',
    guides: 'Guías',
    blog: 'Blog',
    support: 'Soporte',
    feedback: 'Enviar comentarios',
    privacy: 'Política de privacidad',
    language: 'Idioma',
    menu: 'Abrir o cerrar el menú',
    install: 'Agregar a Chrome',
  },

  guides: {
    firestoreExport: 'La exportación más fácil de Firestore',
    csv: 'Exportar Firestore a CSV',
    json: 'Exportar Firestore a JSON',
    excel: 'Exportar Firestore a Excel',
    authUsers: 'Exportar usuarios de Firebase Auth',
    importFirestore: 'Importar CSV y JSON a Firestore',
    renameDoc: 'Renombrar un documento de Firestore',
    customClaims: 'Asignar reclamaciones personalizadas en Firebase',
    rulesIndexes: 'Exportar reglas e índices de Firestore',
    emulatorImport: 'Importar datos de producción al emulador de Firestore',
    enterpriseIndexes: 'Gestionar los índices de Firestore Enterprise',
  },

  guidePage: {
    breadcrumb: 'Guías',
    updated: 'Actualizado el {date}.',
    shortAnswer: 'La respuesta corta',
    faq: 'Preguntas frecuentes',
    more: 'Más guías',
    all: 'Todas las guías',
    addToChrome: 'Añadir a Chrome — gratis',
  },
  guidesPage: {
    title: 'Guías',
    description:
      'Cómo exportar, importar y editar datos de Firestore, exportar reglas e índices y gestionar usuarios de Firebase Auth.',
    groups: {
      export: 'Exportar datos de Firestore',
      importEdit: 'Importar y editar datos de Firestore',
      rulesIndexes: 'Reglas e índices',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: 'Blog',
    description:
      'Notas sobre Firebase: Firestore, Authentication, reglas de seguridad y más.',
    empty: 'Todavía no hay artículos.',
    updated: 'Actualizado el {date}',
    more: 'Más artículos',
    all: 'Todos los artículos',
    onlyIn: 'Este artículo solo está disponible en {language}.',
  },

  home: {
    title: 'Firexport: exporta, importa y edita Firestore',
    description:
      'Lo que le falta a la consola de Firebase: exporta e importa CSV/JSON, edita y restaura documentos, usuarios de Auth. Gratis.',
    hero: {
      builtFor: 'Hecho para {firebase}',
      title: 'Las herramientas que le faltan a Firebase console',
      description: 'Los agentes de IA administran Firebase, pero tú sigues abriendo la consola. Firexport completa lo que le falta.',
      cta: 'Agregar a Chrome — es gratis',
    },
    reviews: {
      title: 'Lo que dicen los usuarios',
      storeReview: 'Reseña en Chrome Web Store',
      redditUser: 'Usuario de Reddit',
    },
    features: {
      title: 'Lo que le falta a la consola',
      places: {
        document: 'Documento',
        collection: 'Colección',
        query: 'Compilador de consultas',
        script: 'Script',
        explain: 'Resumen de la explicación de la consulta',
        editor: 'Editor de consultas',
        rules: 'Reglas',
        indexes: 'Índices',
        insights: 'Estadísticas de consultas',
        users: 'Lista de usuarios',
        user: 'Usuario',
      },
      close: 'Cerrar',
      items: {
        edit: { title: 'Editar todo el documento', text: 'Todos los campos en un formulario. Guardas una sola vez.' },
        history: { title: 'Restaurar versiones anteriores', text: 'Recupera campos o documentos borrados.' },
        copy: { title: 'Copiar como JSON', text: 'Un clic y el documento queda en tu portapapeles.' },
        renameDoc: { title: 'Cambiar ID del documento', text: 'Se mueve con todo lo que tiene dentro.' },
        goTo: { title: 'Ir directo a un documento', text: 'Pega su ID y ya estás ahí.' },
        import: { title: 'Importar CSV y JSON', text: 'Arrastra un archivo y se convierte en documentos.' },
        renameCollection: { title: 'Cambiar ID de la colección', text: 'Se mueven todos los documentos, con sus subcolecciones.' },
        quick: { title: 'Consultas rápidas', text: 'Guarda un filtro y ejecútalo con un clic.' },
        words: {
          title: 'Consulta con tus propias palabras',
          text: 'Escribe lo que buscas y Gemini lo convierte en consulta.',
        },
        listFields: { title: 'Campos en la lista', text: 'Hasta tres valores en cada fila de documento.' },
        export: { title: 'Exportar resultados de consultas', text: 'En CSV, JSON, JSON Lines o YAML.' },
        chart: {
          title: 'Resultados de consulta en gráficos',
          text: 'Barras, líneas, anillo y más. Guárdalo en PNG o SVG.',
        },
        script: { title: 'Ejecutar scripts', text: 'Código del Admin SDK en la consola. Solo lectura por defecto.' },
        explain: { title: 'Explicación de un vistazo', text: 'Lecturas, tiempo e índices en una sola tarjeta.' },
        explainGemini: {
          title: 'Preguntar a Gemini sobre la explicación de la consulta',
          text: 'Por qué leyó tanto y cómo leer menos.',
        },
        builder: {
          title: 'Compilador de consultas para Enterprise',
          text: 'Arma consultas de Pipeline o MongoDB con un formulario.',
        },
        rules: { title: 'Exportar reglas', text: 'Guárdalas como firestore.rules.' },
        indexes: { title: 'Exportar índices', text: 'Guárdalos como firestore.indexes.json.' },
        insights: { title: 'Exportar estadísticas de consultas', text: 'Las consultas principales, en CSV o JSON.' },
        meter: { title: 'Uso de la consola', text: 'Lecturas, escrituras y eliminaciones de la consola y de Firexport.' },
        usersExport: { title: 'Exportar usuarios', text: 'Todos o solo los de una búsqueda, en CSV o JSON.' },
        usersImport: { title: 'Importar usuarios', text: 'Agrega varios a la vez desde un CSV o JSON.' },
        addUser: {
          title: 'Agregar usuario con todos los campos',
          text: 'UID, reclamaciones personalizadas, proveedores y más.',
        },
        details: {
          title: 'Detalles del usuario',
          text: 'Reclamaciones personalizadas, segundos factores y fechas con hora exacta.',
        },
        editUser: { title: 'Editar usuario', text: 'Todos los campos, incluidas las reclamaciones personalizadas.' },
        userColumns: {
          title: 'Elegir columnas de usuarios',
          text: 'Reclamaciones, teléfono y más como columnas. Ensancha la tabla.',
        },
      },
    },
    compare: {
      title: 'Lo que suma Pro',
      included: 'Incluido',
      notIncluded: 'No incluido',
      rows: {
        projects: { label: 'Proyectos', free: '1 proyecto activo', pro: 'Todos los proyectos' },
        rest: { label: 'Todas las funciones' },
      },
    },
    pricing: {
      title: 'Empieza gratis. Pásate a Pro cuando necesites más.',
      subtitle: 'Pago único para ti. Mensual para tu equipo.',
      audienceLabel: 'Planes para',
      audience: { personal: 'Personal', team: 'Equipo' },
      comingSoon: 'Próximamente',
      free: {
        name: 'Free',
        priceNote: 'Gratis para siempre',
        cta: 'Agregar a Chrome',
        features: [
          '1 proyecto activo',
          'Importa CSV y JSON a Firestore y Auth',
          'Exporta Firestore y Auth a CSV y JSON',
          'Exporta las reglas a firestore.rules',
          'Exporta los índices a firestore.indexes.json',
          'Abre un documento por su ID',
          'Copia un documento como JSON',
          'Historial, IDs y usuarios',
          'Consultas rápidas',
          'Compilador de consultas para Enterprise',
          'Detalles de usuarios de Auth',
          'Uso de la consola de Firebase',
          'Diseño acorde a la consola',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: 'Un solo pago y es tuyo de por vida',
        perMember: 'por miembro / mes',
        cta: 'Obtener Pro',
        features: [
          'Todo lo de Free',
          'Todos los proyectos',
        ],
        refundPolicy: 'Política de reembolso de 7 días',
        activateUpTo: 'Activa hasta {limit} cuenta(s) vinculada(s) al navegador en distintos dispositivos',
        teamFeatures: [
          'Todo lo de Pro para cada miembro',
          'Administración de las licencias del equipo',
          'Facturación mensual por miembro',
        ],
        teamInterest: '¿Lo quieres para tu equipo? Escribe a {email}.',
      },
    },
    faqTitle: 'Preguntas frecuentes',
    faq: {
      free: {
        question: '¿Firexport es gratis?',
        lines: [
          'Sí. El plan Free tiene todas las funciones y no tiene límite de tiempo, en un solo proyecto: el activo.',
          'Pro funciona en todos los proyectos. Para ti es un pago único; pronto habrá un plan mensual para equipos.',
        ],
      },
      google: {
        question: '¿Por qué Firexport me pide mi cuenta de Google?',
        lines: [
          'Las exportaciones y las vistas usan lo que ya está en la página de la consola y no necesitan permiso. Las importaciones, la edición de documentos en una sola escritura, los cambios de ID, el historial del documento, Script, crear un índice desde la explicación de una consulta, Editar usuario y la opción Avanzado de Agregar usuario pasan por las API de Google; por eso, al usarlos, te piden permiso con tu propia cuenta de Google. Lo mismo pasa al completar los valores largos que el editor de consultas de la consola recorta, cuando exportas sus resultados o los ves en un gráfico.',
          'Actúan con los permisos de esa cuenta, así que las reglas de seguridad no se aplican. El token de acceso se queda en tu navegador y solo se envía a Google.',
        ],
      },
      reads: {
        question: '¿Firexport consume lecturas o escrituras de Firestore?',
        lines: [
          'Exportar resultados de consultas o verlos en un gráfico no suma lecturas: la consola ya leyó esos documentos al ejecutar tu consulta. Exportar reglas, índices o estadísticas de consultas no lee nada de tu base de datos.',
          'Hay una excepción, y solo si tú la eliges: el editor de consultas de la consola no envía completos los valores largos, y completar los originales al exportar o graficar lee una vez cada documento con valores recortados.',
          'Las importaciones, ediciones, cambios de ID y restauraciones sí escriben en tu proyecto y se cobran como cualquier escritura. Cada versión del historial del documento cuenta como una lectura, y una consulta rápida lee lo mismo que cualquier consulta que ejecutes. Script lee y escribe lo que pida tu código; para contarle a Gemini la estructura de la base de datos lee algunos documentos, y Escanear se detiene en 2000 lecturas.',
        ],
      },
      data: {
        question: '¿Qué datos recopila Firexport?',
        answer:
          'Firexport envía datos de uso a Mixpanel, incluidos el correo de la cuenta con la que iniciaste sesión en Firebase console y la URL de la página de la consola. Los archivos que exportas se generan en tu navegador y nunca se suben. La {link} detalla todo lo que recopila.',
      },
      collection: {
        question: '¿Puedo exportar una colección entera o sus subcolecciones?',
        lines: [
          'Una colección entera, sí. En el compilador de consultas, consulta la colección sin ponerle límite y haz clic en Exportar. Firexport guarda todas las páginas del resultado.',
          'Las subcolecciones no se incluyen. Consulta cada una por separado, o ejecuta una consulta de grupo de colecciones y activa Incluir la ruta del documento en Configuración.',
        ],
      },
      excel: {
        question: '¿Puedo abrir el archivo en Excel o Google Sheets?',
        lines: [
          'Sí. Los CSV se abren en ambos con los caracteres correctos. Si Excel pone cada fila en una sola columna, elige el separador punto y coma en Configuración.',
          'Al abrir un CSV, Excel y Google Sheets convierten IDs como 000111 en números. Para que queden tal cual, importa el archivo y define esa columna como Texto.',
        ],
      },
      noButton: {
        question: 'No veo el botón Exportar. ¿Qué reviso?',
        lines: [
          'Si la pestaña de la consola ya estaba abierta antes de instalar Firexport, recárgala.',
          'En Firestore, la vista de panel, que es la predeterminada, no tiene botón Exportar. Cambia al compilador de consultas o, en bases de datos Enterprise, al editor de consultas.',
          'Exportar se activa cuando tu consulta devuelve resultados.',
        ],
      },
      agents: {
        question: '¿Mi agente de IA puede usar Firexport?',
        lines: [
          'No como una herramienta que pueda llamar. Firexport no tiene API, CLI ni servidor MCP: agrega botones y vistas a Firebase console para quien la usa. Los agentes trabajan con herramientas como el Firebase MCP server, la Firebase CLI o un script con el Admin SDK.',
        ],
      },
      lifetime: {
        question: 'Compré la licencia De por vida. ¿Cambia algo?',
        lines: ['No. De por vida es el plan Pro Personal: es tuyo para siempre, con todas las funciones que lleguen después.'],
      },
      browsers: {
        question: '¿En qué navegadores funciona?',
        lines: ['En Chrome y otros navegadores basados en Chromium. Safari y Firefox no son compatibles.'],
      },
      feedback: {
        question: '¿Cómo envío comentarios o reporto un error?',
        answer: 'Usa el {form} o escribe a {email}. Llega directo al desarrollador.',
        formLink: 'formulario de comentarios',
        shipped: 'Lo que ya salió está en {changelog}.',
        changelogLink: 'Novedades',
      },
    },
    privacyLink: 'política de privacidad',
    ctaTitle: 'Tu consola, con las herramientas que le faltaban',
    ctaDescription: 'Gratis, y ya estarán ahí la próxima vez que abras Firebase console.',
  },

  englishOnly: {
    changelog: 'Las notas de cada versión están escritas en inglés.',
    privacy: 'Esta política de privacidad solo está disponible en inglés.',
    guide: 'Esta guía solo está disponible en inglés.',
  },

  uninstalled: {
    title: 'Firexport eliminado',
    heading: 'Firexport se ha eliminado',
    lead: 'Lamentamos que te vayas. ¿Qué te llevó a eliminarlo? Tu respuesta llega directamente al desarrollador y toma unos 30 segundos.',
    reinstall: '¿Lo eliminaste por accidente? {link}',
    reinstallLink: 'Reinstalar desde Chrome Web Store',
    questions: '¿Preguntas o un error que informar? {email}',
    cloudBackup: 'Si iniciaste sesión con Google, quitar Firexport no borra lo que guardó el guardado en la nube: se elimina tras 24 meses sin cambios. Para eliminarlo antes, escribe a {email} desde la dirección de esa cuenta de Google.',
    survey: {
      reasonLegend: '¿Qué te llevó a eliminar Firexport?',
      reasons: {
        export_button_not_found: 'No encontré el botón Exportar',
        nothing_in_console: 'No apareció nada en Firebase console',
        did_not_know_how: 'No supe cómo usarlo',
        needs_paid_license: 'Necesita una licencia de pago',
        export_not_what_needed: 'No exportó lo que necesitaba',
        needed_once: 'Solo lo necesitaba una vez',
        just_trying: 'Solo lo estaba probando',
        other: 'Otro',
      },
      otherLabel: 'Otro motivo',
      otherPlaceholder: 'Cuéntanos más',
      pickOne: 'Elige al menos una opción.',
      surfaceLegend: '¿Dónde usas Firestore?',
      surfaces: {
        firebase_console: 'Firebase console (console.firebase.google.com)',
        cloud_console: 'Consola de Google Cloud (console.cloud.google.com)',
        both: 'En ambas',
      },
      commentLabel: '¿Algo más que debamos saber?',
      commentPlaceholder: '¿Qué intentabas exportar? ¿Qué se interpuso?',
      emailLabel: 'Tu correo, solo si quieres una respuesta',
      emailPlaceholder: 'tu@ejemplo.com',
      send: 'Enviar',
      sending: 'Enviando…',
      failed: 'Tu respuesta no se envió. Inténtalo de nuevo o escribe a {email}.',
      thanksTitle: 'Gracias',
      thanksBody: 'Tu respuesta llega directamente al desarrollador. Si dejaste un correo, es posible que recibas respuesta.',
    },
  },

  feedback: {
    title: 'Enviar comentarios',
    description: 'Informa de un error, sugiere una idea o haz una pregunta sobre Firexport. Tu mensaje llega directamente al desarrollador.',
    lead: '¿Un error, una idea o una pregunta? Llega directamente al desarrollador.',
    kindLegend: 'Tema',
    kinds: { bug: 'Error', idea: 'Idea', question: 'Pregunta', other: 'Otro' },
    messageLabel: 'Mensaje',
    messagePlaceholder: '¿Qué pasó o qué te ayudaría?',
    emailLabel: 'Tu correo, solo si quieres una respuesta',
    emailPlaceholder: 'tu@ejemplo.com',
    send: 'Enviar',
    sending: 'Enviando…',
    failed: 'Tu mensaje no se envió. Inténtalo de nuevo o escribe a {email}.',
    thanksTitle: 'Gracias',
    thanksBody: 'Tu mensaje llegó al desarrollador. Si dejaste un correo, recibirás la respuesta allí.',
    sendAnother: 'Enviar otro',
    orEmail: '¿Prefieres el correo? {email}',
  },

  welcome: {
    title: 'Firexport instalado',
    heading: '¡Firexport está listo!',
    lead: 'Agrega botones nuevos a tu Firebase console. Esto es lo que hacen.',
    openConsole: 'Abrir la Firebase console',
    questions: '¿Preguntas? {email}',
  },

  error: {
    notFoundTitle: '404 Página no encontrada',
    notFoundText: 'No se encontró esta página.',
    serverErrorTitle: '500 Error interno del servidor',
    serverErrorText: 'Algo salió mal.',
  },
};
