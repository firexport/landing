// Simplified Chinese. The terms follow the extension's translation (firexport's utils/i18n/messages/zh.ts): 查询构建器, 导出,
// Firebase 控制台, 更新日志.

import type { Messages } from './en';

export const zh: Messages = {
  site: {
    tagline: '补齐 Firebase 控制台缺的工具',
    logoAlt: 'Firexport 徽标',
    trademark:
      'Firebase、Cloud Firestore、Gemini、Google Chrome、Chrome Web Store 和 Google Sheets 是 Google LLC 的商标。Firexport 与 Google 没有关联，也未获得 Google 的认可。',
  },

  nav: {
    product: '产品',
    features: '功能',
    pricing: '价格',
    faq: '常见问题',
    changelog: '更新日志',
    roadmap: 'Firexport 的故事',
    guides: '指南',
    blog: '博客',
    support: '支持',
    feedback: '发送反馈',
    privacy: '隐私政策',
    language: '语言',
    menu: '打开或关闭菜单',
    install: '添加到 Chrome',
  },

  guides: {
    firestoreExport: '最简单的 Firestore 导出',
    csv: '将 Firestore 导出为 CSV',
    json: '将 Firestore 导出为 JSON',
    excel: '将 Firestore 导出为 Excel',
    authUsers: '导出 Firebase Auth 用户',
    importFirestore: '将 CSV 和 JSON 导入 Firestore',
    renameDoc: '重命名 Firestore 文档',
    customClaims: '设置 Firebase 自定义声明',
    rulesIndexes: '导出 Firestore 规则和索引',
    emulatorImport: '将生产环境 Firestore 数据导入模拟器',
    enterpriseIndexes: '管理 Firestore Enterprise 索引',
  },

  guidePage: {
    breadcrumb: '指南',
    updated: '更新于 {date}。',
    shortAnswer: '简短回答',
    faq: '常见问题',
    more: '更多指南',
    all: '全部指南',
    addToChrome: '添加到 Chrome — 免费',
  },
  guidesPage: {
    title: '指南',
    description:
      '如何导出、导入和编辑 Firestore 数据，导出规则和索引，以及管理 Firebase Auth 用户。',
    groups: {
      export: '导出 Firestore 数据',
      importEdit: '导入和编辑 Firestore 数据',
      rulesIndexes: '规则和索引',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: '博客',
    description:
      '关于 Firebase 的笔记：Firestore、Authentication、安全规则等。',
    empty: '还没有文章。',
    updated: '更新于 {date}',
    more: '更多文章',
    all: '全部文章',
    onlyIn: '本文仅提供{language}版本。',
  },

  home: {
    title: 'Firexport：Firestore 导出、导入与编辑',
    description:
      '补齐 Firebase 控制台缺的工具：导出和导入 CSV/JSON，编辑和恢复文档，管理 Auth 用户。提供免费方案。',
    hero: {
      builtFor: '专为 {firebase} 打造',
      title: '补齐 Firebase 控制台缺的工具',
      description: 'AI 智能体管理 Firebase，但你还是会打开控制台。缺的功能，Firexport 补上。',
      cta: '免费添加到 Chrome',
    },
    reviews: {
      title: '用户怎么说',
      storeReview: 'Chrome 应用商店评价',
      redditUser: 'Reddit 用户',
    },
    features: {
      title: '控制台原本没有的功能',
      places: {
        document: '文档',
        collection: '集合',
        query: '查询构建器',
        script: '脚本',
        explain: '查询说明摘要',
        editor: '查询编辑器',
        rules: '规则',
        indexes: '索引',
        insights: '查询数据分析',
        users: '用户列表',
        user: '用户',
      },
      close: '关闭',
      items: {
        edit: { title: '编辑整个文档', text: '所有字段都在一个表单里，保存一次就好。' },
        history: { title: '恢复旧版本', text: '字段能找回，删掉的文档也能恢复。' },
        copy: { title: '复制为 JSON', text: '点一下，文档就进了剪贴板。' },
        renameDoc: { title: '更改文档 ID', text: '里面的内容会一起搬过去。' },
        goTo: { title: '按 ID 直达', text: '粘贴文档 ID，立刻打开。' },
        import: { title: '导入 CSV 和 JSON', text: '拖入文件，就能生成文档。' },
        renameCollection: { title: '更改集合 ID', text: '所有文档连同子集合，一起搬过去。' },
        quick: { title: '快速查询', text: '存好过滤条件，一键运行。' },
        words: { title: '用自然语言查询', text: '写下想找什么，Gemini 帮你写成查询。' },
        listFields: { title: '在列表中显示字段', text: '每行文档最多显示三个字段值。' },
        export: { title: '导出查询结果', text: 'CSV、JSON、JSON Lines、YAML 任选。' },
        chart: { title: '以图表查看查询结果', text: '柱状图、折线图、环形图等，可存为 PNG 或 SVG。' },
        script: { title: '运行脚本', text: '在控制台运行 Admin SDK 代码，默认只读。' },
        explain: { title: '查询说明一目了然', text: '读取次数、用时和索引都在一张卡片上。' },
        explainGemini: { title: '向 Gemini 询问查询说明', text: '为什么读了这么多，又怎样少读一些。' },
        builder: { title: 'Enterprise 查询构建器', text: '填个表单，就能写出 Pipeline 或 MongoDB 查询。' },
        rules: { title: '导出规则', text: '保存为 firestore.rules 文件。' },
        indexes: { title: '导出索引', text: '保存为 firestore.indexes.json 文件。' },
        insights: { title: '导出查询数据分析', text: '把热门查询存成 CSV 或 JSON。' },
        meter: { title: '控制台使用量', text: '看看控制台和 Firexport 用了多少次读取、写入和删除。' },
        usersExport: { title: '导出用户', text: '全部用户或搜索结果，导出为 CSV 或 JSON。' },
        usersImport: { title: '导入用户', text: '用 CSV 或 JSON 批量添加用户。' },
        addUser: { title: '添加用户，字段一个不少', text: 'UID、自定义声明、提供方等都能填。' },
        details: { title: '查看用户详情', text: '自定义声明、第二重验证、确切时间都能看到。' },
        editUser: { title: '编辑用户', text: '每个字段都能改，连自定义声明也行。' },
        userColumns: { title: '选择显示列', text: '自定义声明、电话号码等都能成列，表格还能加宽。' },
      },
    },
    compare: {
      title: 'Pro 比 Free 多了什么',
      included: '包含',
      notIncluded: '不包含',
      rows: {
        projects: { label: '项目', free: '1 个已激活的项目', pro: '所有项目' },
        rest: { label: '所有功能' },
      },
    },
    pricing: {
      title: '先免费用，不够用再升级 Pro',
      subtitle: '个人一次买断，团队按月付费。',
      audienceLabel: '方案适用对象',
      audience: { personal: '个人', team: '团队' },
      comingSoon: '即将推出',
      free: {
        name: 'Free',
        priceNote: '永久免费',
        cta: '添加到 Chrome',
        features: [
          '1 个已激活的项目',
          '将 CSV 和 JSON 导入 Firestore 和 Auth',
          '将 Firestore 和 Auth 导出为 CSV 和 JSON',
          '将规则导出为 firestore.rules',
          '将索引导出为 firestore.indexes.json',
          '按 ID 转到文档',
          '以 JSON 形式复制文档',
          '文档历史、更改 ID、编辑用户',
          '快速查询',
          '适用于 Enterprise 数据库的查询构建器',
          'Auth 用户详情',
          'Firebase 控制台使用量',
          '与控制台风格一致的设计',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: '一次付款，永久使用',
        perMember: '每位成员每月',
        cta: '购买 Pro',
        features: [
          '包含 Free 的全部功能',
          '所有项目',
        ],
        refundPolicy: '7 天退款政策',
        activateUpTo: '最多可在 {limit} 个与浏览器关联的账号上激活（可跨设备）',
        teamFeatures: [
          '每位成员都能用 Pro 的全部功能',
          '集中管理团队许可证',
          '按月、按人数计费',
        ],
        teamInterest: '想给团队用？发邮件到 {email}。',
      },
    },
    faqTitle: '常见问题',
    faq: {
      free: {
        question: 'Firexport 免费吗？',
        lines: [
          '是的。Free 方案没有使用期限，所有功能都可以在 1 个已激活的项目中使用。',
          'Pro 可用于所有项目。个人版一次付款即可；团队按月付费的方案即将推出。',
        ],
      },
      google: {
        question: 'Firexport 为什么要用我的 Google 账号？',
        lines: [
          '导出和查看类功能直接使用控制台页面上的数据，不需要任何授权。导入、编辑文档（一次写入）、更改 ID、文档历史、脚本、从查询说明创建索引、“编辑用户”和“添加用户（高级）”要调用 Google 的 API，所以在你用到时，会请求你本人 Google 账号的授权。导出查询编辑器的结果或将其绘成图表时，如果要把被控制台截断的较长的值补全为原始值，也需要同样的授权。',
          '这些操作以该账号的权限执行，因此不受安全规则限制。访问令牌只保存在你的浏览器里，也只会发送给 Google。',
        ],
      },
      reads: {
        question: 'Firexport 会消耗 Firestore 读取或写入次数吗？',
        lines: [
          '导出查询结果或将其绘成图表不会增加读取次数：控制台运行查询时，已经读过这些文档了。导出规则、索引和查询数据分析，也不会从你的数据库读取任何内容。',
          '只有一个例外，而且要你自己选择才会发生：控制台的查询编辑器不会完整发送较长的值；如果导出或绘制图表时选择补全为原始值，Firexport 会把含有被截断值的文档各读取一次。',
          '导入、编辑、更改 ID 和恢复会写入你的项目，和普通写入一样计费。文档历史里的每个版本算一次读取；快速查询的读取次数，和你平时运行的查询一样。脚本的读写取决于你的代码；为了把数据库结构告诉 Gemini，它会读取几份文档，“扫描”最多读取 2,000 次。',
        ],
      },
      data: {
        question: 'Firexport 会收集哪些信息？',
        answer:
          'Firexport 会把使用统计发送到 Mixpanel，其中包括登录 Firebase 控制台的邮箱地址和控制台页面的网址。导出的文件在浏览器里生成，从不上传。收集的全部内容都列在{link}里。',
      },
      collection: {
        question: '能导出整个集合吗？子集合呢？',
        lines: [
          '整个集合可以。在查询构建器里查询该集合，不设限制，然后点击“导出”。Firexport 会把结果的每一页都保存下来。',
          '子集合不会一起导出。可以逐个查询，或者运行集合组查询，并在“设置”里开启“包含文档路径”。',
        ],
      },
      excel: {
        question: '导出的文件能用 Excel 或 Google Sheets 打开吗？',
        lines: [
          '可以。CSV 文件用这两款软件打开都不会乱码。如果 Excel 把每一行都挤在一列里，请在“设置”中选择分号分隔符。',
          'Excel 和 Google Sheets 打开 CSV 时，会把 000111 这样的 ID 转成数字。想保持原样，请用导入的方式打开文件，并把该列设为“文本”。',
        ],
      },
      noButton: {
        question: '找不到“导出”按钮，该检查什么？',
        lines: [
          '如果在安装 Firexport 之前就打开了控制台标签页，请刷新一下。',
          'Firestore 默认的面板视图里没有“导出”按钮。请切换到查询构建器；如果是 Enterprise 数据库，请切换到查询编辑器。',
          '查询返回结果之前，“导出”按钮不可用。',
        ],
      },
      agents: {
        question: '我的 AI 智能体能用 Firexport 吗？',
        lines: [
          '不能作为工具来调用。Firexport 没有 API、CLI 或 MCP server，它是在 Firebase 控制台里，为使用控制台的人加上按钮和视图。智能体可以通过 Firebase MCP server、Firebase CLI 或 Admin SDK 脚本等工具来操作。',
        ],
      },
      lifetime: {
        question: '我买了永久版，会受影响吗？',
        lines: ['不会。永久版就是个人版 Pro：永久归你所有，以后新增的功能也都包含在内。'],
      },
      browsers: {
        question: '支持哪些浏览器？',
        lines: ['Chrome 及其他基于 Chromium 的浏览器。不支持 Safari 和 Firefox。'],
      },
      feedback: {
        question: '怎么发送反馈或报告 bug？',
        answer: '填写{form}，或发邮件到 {email}，开发者会直接收到。',
        formLink: '反馈表单',
        shipped: '已上线的内容见{changelog}。',
        changelogLink: '更新日志',
      },
    },
    privacyLink: '隐私政策',
    ctaTitle: '给控制台装上它缺的工具',
    ctaDescription: '免费安装，下次打开 Firebase 控制台就能用上。',
  },

  englishOnly: {
    changelog: '发布说明以英文撰写。',
    privacy: '本隐私政策目前仅提供英文版。',
    guide: '本指南目前仅提供英文版。',
  },

  uninstalled: {
    title: 'Firexport 已卸载',
    heading: 'Firexport 已被移除',
    lead: '很遗憾看到您离开。是什么让您卸载了它？您的回答会直接送达开发者，大约只需 30 秒。',
    reinstall: '不小心卸载了？{link}',
    reinstallLink: '从 Chrome 应用商店重新安装',
    questions: '有问题或要报告错误？{email}',
    cloudBackup: '如果你用 Google 账号登录过，移除 Firexport 不会删除云端保存的内容；它会在 24 个月没有变更后被删除。如需提前删除，请用该 Google 账号的邮箱发邮件至 {email}。',
    survey: {
      reasonLegend: '是什么让您卸载了 Firexport？',
      reasons: {
        export_button_not_found: '找不到“导出”按钮',
        nothing_in_console: 'Firebase 控制台中没有任何显示',
        did_not_know_how: '不知道怎么用',
        needs_paid_license: '需要付费许可证',
        export_not_what_needed: '没有导出我需要的内容',
        needed_once: '只需要用一次',
        just_trying: '只是试用一下',
        other: '其他',
      },
      otherLabel: '其他原因',
      otherPlaceholder: '请详细说明',
      pickOne: '请至少选择一项。',
      surfaceLegend: '您在哪里使用 Firestore？',
      surfaces: {
        firebase_console: 'Firebase 控制台 (console.firebase.google.com)',
        cloud_console: 'Google Cloud 控制台 (console.cloud.google.com)',
        both: '两者都用',
      },
      commentLabel: '还有什么想告诉我们的吗？',
      commentPlaceholder: '您想导出什么？遇到了什么阻碍？',
      emailLabel: '您的邮箱（仅在希望收到回复时填写）',
      emailPlaceholder: 'you@example.com',
      send: '发送',
      sending: '发送中…',
      failed: '回答未能发送。请重试，或发邮件至 {email}。',
      thanksTitle: '谢谢您',
      thanksBody: '您的回答会直接送达开发者。如果留了邮箱，您可能会收到回复。',
    },
  },

  feedback: {
    title: '发送反馈',
    description: '报告 Firexport 的错误、提出建议或提问。消息会直接送达开发者。',
    lead: '发现错误、有想法或问题？会直接送达开发者。',
    kindLegend: '类型',
    kinds: { bug: '错误', idea: '建议', question: '问题', other: '其他' },
    messageLabel: '内容',
    messagePlaceholder: '发生了什么？什么会对您有帮助？',
    emailLabel: '您的邮箱（仅在希望收到回复时填写）',
    emailPlaceholder: 'you@example.com',
    send: '发送',
    sending: '发送中…',
    failed: '消息未能发送。请重试，或发邮件至 {email}。',
    thanksTitle: '谢谢您',
    thanksBody: '您的消息已送达开发者。如果留了邮箱，我们会回复到该邮箱。',
    sendAnother: '再发一条',
    orEmail: '更喜欢用邮件？{email}',
  },

  welcome: {
    title: 'Firexport 已安装',
    heading: 'Firexport 准备好了！',
    lead: '它会在 Firebase 控制台里加上新按钮。来看看它们能做什么。',
    openConsole: '打开 Firebase 控制台',
    questions: '有疑问？{email}',
  },

  error: {
    notFoundTitle: '404 页面未找到',
    notFoundText: '找不到此页面。',
    serverErrorTitle: '500 服务器内部错误',
    serverErrorText: '出了点问题。',
  },
};
