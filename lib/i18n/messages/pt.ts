// Brazilian Portuguese (with “você”). The terms follow the extension's translation (firexport's
// utils/i18n/messages/pt.ts): criador de consultas, Exportar, Console do Firebase, Novidades.

import type { Messages } from './en';

export const pt: Messages = {
  site: {
    tagline: 'As ferramentas que faltavam no Console do Firebase',
    logoAlt: 'Logotipo do Firexport',
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store e Google Sheets são marcas comerciais da Google LLC. O Firexport não é afiliado ao Google nem endossado por ele.',
  },

  nav: {
    product: 'Produto',
    features: 'Recursos',
    pricing: 'Preços',
    faq: 'Perguntas frequentes',
    changelog: 'Novidades',
    roadmap: 'Nossa história',
    guides: 'Guias',
    blog: 'Blog',
    support: 'Suporte',
    feedback: 'Enviar feedback',
    privacy: 'Política de privacidade',
    language: 'Idioma',
    menu: 'Abrir ou fechar o menu',
    install: 'Adicionar ao Chrome',
  },

  guides: {
    firestoreExport: 'A exportação mais fácil do Firestore',
    csv: 'Exportar o Firestore para CSV',
    json: 'Exportar o Firestore para JSON',
    excel: 'Exportar o Firestore para Excel',
    authUsers: 'Exportar usuários do Firebase Auth',
    importFirestore: 'Importar CSV e JSON no Firestore',
    renameDoc: 'Renomear um documento do Firestore',
    customClaims: 'Definir declarações personalizadas no Firebase',
    rulesIndexes: 'Exportar regras e índices do Firestore',
    emulatorImport: 'Importar dados de produção para o emulador do Firestore',
    enterpriseIndexes: 'Gerenciar os índices do Firestore Enterprise',
  },

  guidePage: {
    breadcrumb: 'Guias',
    updated: 'Atualizado em {date}.',
    shortAnswer: 'A resposta curta',
    faq: 'Perguntas frequentes',
    more: 'Mais guias',
    all: 'Todos os guias',
    addToChrome: 'Adicionar ao Chrome — grátis',
  },
  guidesPage: {
    title: 'Guias',
    description:
      'Como exportar, importar e editar dados do Firestore, exportar regras e índices e gerenciar usuários do Firebase Auth.',
    groups: {
      export: 'Exportar dados do Firestore',
      importEdit: 'Importar e editar dados do Firestore',
      rulesIndexes: 'Regras e índices',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: 'Blog',
    description:
      'Notas sobre o Firebase: Firestore, Authentication, regras de segurança e mais.',
    empty: 'Ainda não há posts.',
    updated: 'Atualizado em {date}',
    more: 'Mais posts',
    all: 'Todos os posts',
    onlyIn: 'Este post está disponível apenas em {language}.',
  },

  home: {
    title: 'Firexport: exporte, importe e edite Firestore',
    description:
      'O que faltava no console do Firebase: exporte e importe CSV/JSON, edite e restaure documentos, gerencie usuários do Auth. Grátis.',
    hero: {
      builtFor: 'Feito para o {firebase}',
      title: 'As ferramentas que faltavam no Console do Firebase',
      description:
        'Agentes de IA gerenciam o Firebase, mas você ainda abre o console. O Firexport completa o que falta nele.',
      cta: 'Adicionar ao Chrome — é grátis',
    },
    reviews: {
      title: 'O que dizem os usuários',
      storeReview: 'Avaliação na Chrome Web Store',
      redditUser: 'Usuário do Reddit',
    },
    features: {
      title: 'O que falta no console',
      places: {
        document: 'Documento',
        collection: 'Coleção',
        query: 'Criador de consultas',
        script: 'Script',
        explain: 'Resumo da explicação da consulta',
        editor: 'Editor de consultas',
        rules: 'Regras',
        indexes: 'Índices',
        insights: 'Insights de consultas',
        users: 'Lista de usuários',
        user: 'Usuário',
      },
      close: 'Fechar',
      items: {
        edit: { title: 'Editar o documento inteiro', text: 'Todos os campos num só formulário. Salve tudo de uma vez.' },
        history: { title: 'Restaurar versões antigas', text: 'Recupere campos ou documentos excluídos.' },
        copy: { title: 'Copiar como JSON', text: 'Um clique e o documento vai para a área de transferência.' },
        renameDoc: { title: 'Alterar ID do documento', text: 'Tudo o que há dentro vai junto.' },
        goTo: { title: 'Ir direto ao documento', text: 'Cole o ID e pronto, já está lá.' },
        import: { title: 'Importar CSV e JSON', text: 'Solte um arquivo e ele vira documentos.' },
        renameCollection: {
          title: 'Alterar ID da coleção',
          text: 'Todos os documentos vão junto, inclusive as subcoleções.',
        },
        quick: { title: 'Criar consultas rápidas', text: 'Salve um filtro e rode com um clique.' },
        words: {
          title: 'Consulta com suas próprias palavras',
          text: 'Escreva o que procura e o Gemini transforma em consulta.',
        },
        listFields: { title: 'Campos na lista', text: 'Até três valores em cada linha de documento.' },
        export: { title: 'Exportar resultados de consultas', text: 'Em CSV, JSON, JSON Lines ou YAML.' },
        chart: {
          title: 'Resultados de consulta em gráficos',
          text: 'Barras, linhas, rosca e mais. Salve em PNG ou SVG.',
        },
        script: { title: 'Executar scripts', text: 'Código do Admin SDK no console. Somente leitura por padrão.' },
        explain: { title: 'Entender a consulta num relance', text: 'Leituras, tempo e índices num só cartão.' },
        explainGemini: {
          title: 'Perguntar ao Gemini sobre a explicação da consulta',
          text: 'Por que leu tanto e como ler menos.',
        },
        builder: { title: 'Montar consultas no Enterprise', text: 'Pipeline ou MongoDB, tudo num formulário.' },
        rules: { title: 'Exportar regras', text: 'Salve como firestore.rules.' },
        indexes: { title: 'Exportar índices', text: 'Salve como firestore.indexes.json.' },
        insights: { title: 'Exportar insights de consultas', text: 'As principais consultas em CSV ou JSON.' },
        meter: { title: 'Uso do console', text: 'Leituras, gravações e exclusões do console e do Firexport.' },
        usersExport: { title: 'Exportar usuários', text: 'Todos ou só os que você buscou, em CSV ou JSON.' },
        usersImport: { title: 'Importar usuários', text: 'Vários de uma vez, de um CSV ou JSON.' },
        addUser: {
          title: 'Adicionar usuário com todos os campos',
          text: 'UID, declarações personalizadas, provedores e mais.',
        },
        details: {
          title: 'Ver detalhes do usuário',
          text: 'Declarações personalizadas, segundos fatores e horários exatos.',
        },
        editUser: { title: 'Editar usuário', text: 'Todos os campos, até as declarações personalizadas.' },
        userColumns: {
          title: 'Escolher colunas de usuários',
          text: 'Declarações, telefone e mais como colunas. Alargue a tabela.',
        },
      },
    },
    compare: {
      title: 'O que o Pro acrescenta',
      included: 'Incluído',
      notIncluded: 'Não incluído',
      rows: {
        projects: { label: 'Projetos', free: '1 projeto ativo', pro: 'Todos os projetos' },
        rest: { label: 'Todos os recursos' },
      },
    },
    pricing: {
      title: 'Comece grátis. Passe para o Pro quando precisar de mais.',
      subtitle: 'Para você, pagamento único. Para a equipe, mensal.',
      audienceLabel: 'Planos para',
      audience: { personal: 'Pessoal', team: 'Equipe' },
      comingSoon: 'Em breve',
      free: {
        name: 'Free',
        priceNote: 'Grátis para sempre',
        cta: 'Adicionar ao Chrome',
        features: [
          '1 projeto ativo',
          'Importação no Firestore e Auth (CSV/JSON)',
          'Exportação de Firestore e Auth (CSV e JSON)',
          'Exportação das regras para firestore.rules',
          'Exportação dos índices para firestore.indexes.json',
          'Acesso a um documento pelo ID',
          'Cópia de um documento como JSON',
          'Histórico, IDs e usuários',
          'Consultas rápidas',
          'Criador de consultas para Enterprise',
          'Detalhes dos usuários do Auth',
          'Uso do console do Firestore',
          'Design alinhado ao console',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: 'Pagamento único, seu para sempre',
        perMember: 'por membro / mês',
        cta: 'Comprar o Pro',
        features: [
          'Tudo do Free',
          'Todos os projetos',
        ],
        refundPolicy: 'Reembolso em até 7 dias',
        activateUpTo: 'Ative em até {limit} conta(s) vinculada(s) ao navegador em vários dispositivos',
        teamFeatures: [
          'Tudo do Pro, para cada membro',
          'Gestão das licenças da equipe',
          'Cobrança mensal, por membro',
        ],
        teamInterest: 'Quer o Pro para a sua equipe? Escreva para {email}.',
      },
    },
    faqTitle: 'Perguntas frequentes',
    faq: {
      free: {
        question: 'O Firexport é grátis?',
        lines: [
          'Sim. O plano Free não expira e tem todos os recursos, em um só projeto: o projeto ativo.',
          'O Pro funciona em todos os projetos. Para você, é um pagamento único; o plano mensal para equipes chega em breve.',
        ],
      },
      google: {
        question: 'Por que o Firexport pede acesso à minha conta do Google?',
        lines: [
          'Exportar e visualizar dados usa o que já está na página do console, sem pedir permissão. Já importações, edições de documento numa só gravação, alterações de ID, o histórico do documento, Script, criar um índice a partir da explicação de uma consulta, Editar usuário e o modo Avançado de Adicionar usuário passam pelas APIs do Google. Por isso, pedem que você autorize com a sua própria conta do Google na hora de usar. O mesmo vale para preencher os valores longos que o editor de consultas do console corta, quando você exporta os resultados dele ou os vê em gráfico.',
          'Essas ações usam o acesso dessa conta, então as regras de segurança não valem para elas. O token de acesso fica no seu navegador e só vai para o Google.',
        ],
      },
      reads: {
        question: 'O Firexport gasta leituras ou gravações do Firestore?',
        lines: [
          'Exportar resultados de consultas ou vê-los em gráfico não gera leituras a mais: o console já leu esses documentos quando rodou sua consulta. Exportar regras, índices e insights de consultas não lê nada do seu banco de dados.',
          'Há uma exceção, e só se você escolher: o editor de consultas do console não envia valores longos por inteiro, e preencher os originais ao exportar ou gerar o gráfico lê uma vez cada documento com valores cortados.',
          'Importações, edições, alterações de ID e restaurações gravam no seu projeto e são cobradas como qualquer gravação. Cada versão no histórico do documento custa uma leitura, e uma consulta rápida lê como qualquer outra consulta que você roda. O Script lê e grava o que o seu código pedir; para informar ao Gemini a estrutura do banco de dados, lê alguns documentos, e Escanear para em 2.000 leituras.',
        ],
      },
      data: {
        question: 'O que o Firexport coleta?',
        answer:
          'O Firexport envia dados de uso para o Mixpanel, entre eles o e-mail com que você entrou no Console do Firebase e o endereço da página do console. Os arquivos que você exporta são gerados no seu navegador e não são enviados a lugar nenhum. A {link} lista tudo o que é coletado.',
      },
      collection: {
        question: 'Posso exportar uma coleção inteira? E as subcoleções?',
        lines: [
          'Uma coleção inteira, sim. No Criador de consultas, rode a consulta na coleção sem limite e clique em Exportar. O Firexport salva todas as páginas do resultado.',
          'As subcoleções ficam de fora. Consulte cada uma separadamente ou rode uma consulta de grupo de coleções e ative Incluir caminho do documento nas Configurações.',
        ],
      },
      excel: {
        question: 'Posso abrir o arquivo no Excel ou no Google Sheets?',
        lines: [
          'Sim. Os arquivos CSV abrem nos dois sem problemas com acentos ou caracteres especiais. Se o Excel colocar cada linha numa coluna só, escolha o separador ponto e vírgula nas Configurações.',
          'Ao abrir um CSV, o Excel e o Google Sheets transformam IDs como 000111 em números. Para mantê-los como estão, importe o arquivo e defina essa coluna como Texto.',
        ],
      },
      noButton: {
        question: 'Não encontro o botão Exportar. O que pode ser?',
        lines: [
          'Recarregue a guia do console se ela já estava aberta antes de você instalar o Firexport.',
          'A visualização em painel, padrão do Firestore, não tem o botão Exportar. Mude para o Criador de consultas ou, em bancos Enterprise, para o Editor de consultas.',
          'O botão Exportar fica desativado até a consulta retornar resultados.',
        ],
      },
      agents: {
        question: 'Meu agente de IA pode usar o Firexport?',
        lines: [
          'Não como uma ferramenta que ele possa chamar. O Firexport não tem API, CLI nem MCP server: ele adiciona botões e telas ao Console do Firebase para quem usa o console. Agentes usam ferramentas como o Firebase MCP server, a Firebase CLI ou um script com o Admin SDK.',
        ],
      },
      lifetime: {
        question: 'Comprei a licença Vitalícia. Muda alguma coisa?',
        lines: ['Não. A Vitalícia é o Pro Pessoal: continua sua para sempre, com todos os recursos que vierem depois.'],
      },
      browsers: {
        question: 'Funciona em quais navegadores?',
        lines: ['No Chrome e em outros navegadores baseados em Chromium. O Safari e o Firefox não são compatíveis.'],
      },
      feedback: {
        question: 'Como envio feedback ou relato um bug?',
        answer: 'Use o {form} ou escreva para {email}. Vai direto para o desenvolvedor.',
        formLink: 'formulário de feedback',
        shipped: 'Veja o que já saiu nas {changelog}.',
        changelogLink: 'novidades',
      },
    },
    privacyLink: 'política de privacidade',
    ctaTitle: 'Abra o console com as ferramentas que faltavam',
    ctaDescription: 'É grátis e já aparece na próxima vez que você abrir o Console do Firebase.',
  },

  englishOnly: {
    changelog: 'As notas de cada versão são escritas em inglês.',
    privacy: 'Esta política de privacidade está disponível apenas em inglês.',
    guide: 'Este guia está disponível apenas em inglês.',
  },

  uninstalled: {
    title: 'Firexport removido',
    heading: 'O Firexport foi removido',
    lead: 'Que pena ver você ir. O que fez você remover a extensão? Sua resposta vai direto para o desenvolvedor e leva uns 30 segundos.',
    reinstall: 'Removeu sem querer? {link}',
    reinstallLink: 'Reinstalar pela Chrome Web Store',
    questions: 'Dúvidas ou um bug para relatar? {email}',
    cloudBackup: 'Se você entrou com o Google, remover o Firexport não apaga o que o salvamento na nuvem guardou: isso é excluído após 24 meses sem alterações. Para excluir antes, escreva para {email} a partir do endereço dessa conta do Google.',
    survey: {
      reasonLegend: 'O que fez você remover o Firexport?',
      reasons: {
        export_button_not_found: 'Não encontrei o botão Exportar',
        nothing_in_console: 'Nada apareceu no Console do Firebase',
        did_not_know_how: 'Não soube como usar',
        needs_paid_license: 'Precisa de uma licença paga',
        export_not_what_needed: 'Não exportou o que eu precisava',
        needed_once: 'Só precisei uma vez',
        just_trying: 'Só estava testando',
        other: 'Outro',
      },
      otherLabel: 'Outro motivo',
      otherPlaceholder: 'Conte mais',
      pickOne: 'Escolha pelo menos uma opção.',
      surfaceLegend: 'Onde você usa o Firestore?',
      surfaces: {
        firebase_console: 'Console do Firebase (console.firebase.google.com)',
        cloud_console: 'Console do Google Cloud (console.cloud.google.com)',
        both: 'Nos dois',
      },
      commentLabel: 'Mais alguma coisa que devemos saber?',
      commentPlaceholder: 'O que você estava tentando exportar? O que atrapalhou?',
      emailLabel: 'Seu e-mail, só se quiser uma resposta',
      emailPlaceholder: 'voce@exemplo.com',
      send: 'Enviar',
      sending: 'Enviando…',
      failed: 'Sua resposta não foi enviada. Tente de novo ou escreva para {email}.',
      thanksTitle: 'Obrigado',
      thanksBody: 'Sua resposta vai direto para o desenvolvedor. Se deixou um e-mail, você pode receber uma resposta.',
    },
  },

  feedback: {
    title: 'Enviar feedback',
    description: 'Relate um bug, sugira uma ideia ou tire uma dúvida sobre o Firexport. Sua mensagem vai direto para o desenvolvedor.',
    lead: 'Um bug, uma ideia ou uma dúvida? Vai direto para o desenvolvedor.',
    kindLegend: 'Assunto',
    kinds: { bug: 'Bug', idea: 'Ideia', question: 'Dúvida', other: 'Outro' },
    messageLabel: 'Mensagem',
    messagePlaceholder: 'O que aconteceu ou o que ajudaria você?',
    emailLabel: 'Seu e-mail, só se quiser uma resposta',
    emailPlaceholder: 'voce@exemplo.com',
    send: 'Enviar',
    sending: 'Enviando…',
    failed: 'Sua mensagem não foi enviada. Tente de novo ou escreva para {email}.',
    thanksTitle: 'Obrigado',
    thanksBody: 'Sua mensagem chegou ao desenvolvedor. Se deixou um e-mail, a resposta vai para ele.',
    sendAnother: 'Enviar outra',
    orEmail: 'Prefere e-mail? {email}',
  },

  welcome: {
    title: 'Firexport instalado',
    heading: 'O Firexport está pronto!',
    lead: 'Ele adiciona botões novos ao Console do Firebase. Veja o que eles fazem.',
    openConsole: 'Abrir o Console do Firebase',
    questions: 'Dúvidas? {email}',
  },

  error: {
    notFoundTitle: '404 Página não encontrada',
    notFoundText: 'Esta página não foi encontrada.',
    serverErrorTitle: '500 Erro interno do servidor',
    serverErrorText: 'Algo deu errado.',
  },
};
