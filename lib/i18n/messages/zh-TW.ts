// Traditional Chinese (Taiwan). The terms follow the extension's translation (firexport's
// utils/i18n/messages/zh-TW.ts): 查詢建構工具, 匯出, Firebase 控制台, 更新記錄.

import type { Messages } from './en';

export const zhTW: Messages = {
  site: {
    tagline: 'Firebase 控制台早該有的工具',
    logoAlt: 'Firexport 標誌',
    trademark:
      'Firebase、Cloud Firestore、Gemini、Google Chrome、Chrome Web Store 和 Google Sheets 是 Google LLC 的商標。Firexport 與 Google 並無關聯，也未獲 Google 認可。',
  },

  nav: {
    product: '產品',
    features: '功能',
    pricing: '價格',
    faq: '常見問題',
    changelog: '更新記錄',
    roadmap: 'Firexport 的故事',
    guides: '指南',
    blog: '部落格',
    support: '支援',
    feedback: '傳送意見回饋',
    privacy: '隱私權政策',
    language: '語言',
    menu: '開啟或關閉選單',
    install: '加到 Chrome',
  },

  guides: {
    firestoreExport: '最簡單的 Firestore 匯出',
    csv: '將 Firestore 匯出為 CSV',
    json: '將 Firestore 匯出為 JSON',
    excel: '將 Firestore 匯出為 Excel',
    authUsers: '匯出 Firebase Auth 使用者',
    importFirestore: '將 CSV 和 JSON 匯入 Firestore',
    renameDoc: '重新命名 Firestore 文件',
    customClaims: '設定 Firebase 自訂聲明',
    rulesIndexes: '匯出 Firestore 規則和索引',
    emulatorImport: '將正式環境 Firestore 資料匯入模擬器',
    enterpriseIndexes: '管理 Firestore Enterprise 索引',
  },

  guidePage: {
    breadcrumb: '指南',
    updated: '更新於 {date}。',
    shortAnswer: '簡短回答',
    faq: '常見問題',
    more: '更多指南',
    all: '所有指南',
    addToChrome: '加到 Chrome — 免費',
  },
  guidesPage: {
    title: '指南',
    description:
      '如何匯出、匯入和編輯 Firestore 資料，匯出規則和索引，以及管理 Firebase Auth 使用者。',
    groups: {
      export: '匯出 Firestore 資料',
      importEdit: '匯入和編輯 Firestore 資料',
      rulesIndexes: '規則和索引',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: '部落格',
    description:
      '關於 Firebase 的筆記：Firestore、Authentication、安全性規則等。',
    empty: '還沒有文章。',
    updated: '更新於 {date}',
    more: '更多文章',
    all: '所有文章',
    onlyIn: '本文僅提供{language}版本。',
  },

  home: {
    title: 'Firexport：Firestore 匯出、匯入與編輯',
    description:
      'Firebase 控制台早該有的工具：匯出與匯入 CSV/JSON、編輯與還原文件、管理 Auth 使用者。提供免費方案。',
    hero: {
      builtFor: '專為 {firebase} 打造',
      title: 'Firebase 控制台早該有的工具',
      description: 'AI 代理程式管理 Firebase，但你還是會打開控制台。缺少的功能，Firexport 幫你補上。',
      cta: '免費加到 Chrome',
    },
    reviews: {
      title: '使用者怎麼說',
      storeReview: 'Chrome 線上應用程式商店評論',
      redditUser: 'Reddit 使用者',
    },
    features: {
      title: '控制台少了這些功能',
      places: {
        document: '文件',
        collection: '集合',
        query: '查詢建構工具',
        script: '腳本',
        explain: '查詢說明摘要',
        editor: '查詢編輯器',
        rules: '規則',
        indexes: '索引',
        insights: '查詢洞察',
        users: '使用者清單',
        user: '使用者',
      },
      close: '關閉',
      items: {
        edit: { title: '編輯整份文件', text: '所有欄位都在一個表單裡，存一次就好。' },
        history: { title: '還原舊版本', text: '找回欄位或已刪除的文件。' },
        copy: { title: '複製為 JSON', text: '點一下就把文件複製到剪貼簿。' },
        renameDoc: { title: '變更文件 ID', text: '裡面的內容會全部一起搬過去。' },
        goTo: { title: '用 ID 直達文件', text: '貼上文件 ID，馬上就到。' },
        import: { title: '匯入 CSV 和 JSON', text: '把檔案拖進來，就會變成文件。' },
        renameCollection: { title: '變更集合 ID', text: '所有文件連同子集合都會一起搬過去。' },
        quick: { title: '快速查詢', text: '把篩選條件存起來，點一下就能執行。' },
        words: { title: '用自然語言查詢', text: '寫下想找什麼，Gemini 幫你寫成查詢。' },
        listFields: { title: '在清單中顯示欄位', text: '每列文件最多顯示三個欄位值。' },
        export: { title: '匯出查詢結果', text: '存成 CSV、JSON、JSON Lines 或 YAML。' },
        chart: { title: '以圖表查看查詢結果', text: '長條圖、折線圖、環圈圖等，可存成 PNG 或 SVG。' },
        script: { title: '執行腳本', text: '在控制台執行 Admin SDK 程式碼，預設唯讀。' },
        explain: { title: '查詢說明一目了然', text: '讀取次數、用時和索引，一張卡片看清楚。' },
        explainGemini: { title: '向 Gemini 詢問查詢說明', text: '為什麼讀了這麼多，又怎樣少讀一些。' },
        builder: { title: 'Enterprise 版查詢建構工具', text: '填表單就能寫出 Pipeline 或 MongoDB 查詢。' },
        rules: { title: '匯出規則', text: '存成 firestore.rules 檔案。' },
        indexes: { title: '匯出索引', text: '存成 firestore.indexes.json 檔案。' },
        insights: { title: '匯出查詢洞察', text: '把熱門查詢存成 CSV 或 JSON。' },
        meter: { title: '控制台用量', text: '看看控制台和 Firexport 用了多少次讀取、寫入和刪除。' },
        usersExport: { title: '匯出使用者', text: '所有使用者或搜尋結果，存成 CSV 或 JSON。' },
        usersImport: { title: '匯入使用者', text: '從 CSV 或 JSON 一次新增多位使用者。' },
        addUser: { title: '新增使用者，每個欄位都能填', text: 'UID、自訂聲明、供應商等，建立時就設好。' },
        details: { title: '查看使用者詳細資料', text: '看得到自訂聲明、第二重驗證和確切時間。' },
        editUser: { title: '編輯使用者', text: '每個欄位都能改，連自訂聲明也可以。' },
        userColumns: { title: '選擇顯示欄位', text: '自訂聲明、電話號碼等都能成欄，表格還能加寬。' },
      },
    },
    compare: {
      title: 'Pro 比 Free 多了什麼',
      included: '包含',
      notIncluded: '不包含',
      rows: {
        projects: { label: '專案', free: '1 個已啟用的專案', pro: '所有專案' },
        rest: { label: '所有功能' },
      },
    },
    pricing: {
      title: '先免費用，需要更多功能再升級 Pro',
      subtitle: '個人一次付清，團隊按月訂閱。',
      audienceLabel: '方案適用對象',
      audience: { personal: '個人', team: '團隊' },
      comingSoon: '即將推出',
      free: {
        name: 'Free',
        priceNote: '永久免費',
        cta: '加到 Chrome',
        features: [
          '1 個已啟用的專案',
          '將 CSV 和 JSON 匯入 Firestore 和 Auth',
          '將 Firestore 和 Auth 匯出為 CSV 和 JSON',
          '將規則匯出為 firestore.rules',
          '將索引匯出為 firestore.indexes.json',
          '依 ID 前往文件',
          '以 JSON 格式複製文件',
          '文件歷史記錄、變更 ID、編輯使用者',
          '快速查詢',
          '適用於 Enterprise 資料庫的查詢建構工具',
          'Auth 使用者詳細資料',
          'Firebase 控制台用量',
          '與控制台一致的設計',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: '一次付清，終身使用',
        perMember: '每位成員每月',
        cta: '升級 Pro',
        features: [
          '包含 Free 的所有功能',
          '所有專案',
        ],
        refundPolicy: '7 天退款政策',
        activateUpTo: '可跨裝置啟用最多 {limit} 個已連結瀏覽器的帳戶',
        teamFeatures: [
          '每位成員都能用 Pro 的所有功能',
          '集中管理團隊授權',
          '依成員人數按月計費',
        ],
        teamInterest: '想讓團隊一起用？寫信到 {email}。',
      },
    },
    faqTitle: '常見問題',
    faq: {
      free: {
        question: 'Firexport 免費嗎？',
        lines: [
          '是的，Free 方案沒有使用期限，所有功能都能在 1 個已啟用的專案中使用。',
          'Pro 可用於所有專案。個人方案一次付清；團隊的月繳方案即將推出。',
        ],
      },
      google: {
        question: '為什麼 Firexport 需要我的 Google 帳戶？',
        lines: [
          '匯出和各種檢視直接使用控制台頁面上的資料，不需要任何權限。匯入、整份文件編輯、變更 ID、文件歷史記錄、腳本、從查詢說明建立索引、「編輯使用者」和「新增使用者（進階）」要透過 Google 的 API，所以用到這些功能時，會請你以自己的 Google 帳戶授權。匯出查詢編輯器的結果或繪成圖表時，如果要把被控制台截斷的較長的值補回原始值，也需要同樣的授權。',
          '這些操作以該帳戶的權限執行，因此不受安全性規則限制。存取權杖只留在你的瀏覽器，也只會傳給 Google。',
        ],
      },
      reads: {
        question: 'Firexport 會耗用 Firestore 的讀取或寫入嗎？',
        lines: [
          '匯出查詢結果或繪成圖表不會增加讀取次數，因為控制台執行查詢時就已經讀過這些文件了。匯出規則、索引和查詢洞察，也完全不會讀取你的資料庫。',
          '只有一個例外，而且要你自己選擇才會發生：控制台的查詢編輯器不會完整傳送較長的值；如果匯出或繪製圖表時選擇補回原始值，Firexport 會把含有被截斷值的文件各讀取一次。',
          '匯入、編輯、變更 ID 和還原會寫入你的專案，跟一般寫入一樣計費。文件歷史記錄裡的每個版本算一次讀取；快速查詢則和一般查詢一樣計算讀取。腳本的讀寫取決於你的程式碼；為了把資料庫結構告訴 Gemini，它會讀取幾份文件，「掃描」最多讀取 2,000 次。',
        ],
      },
      data: {
        question: 'Firexport 會收集哪些資料？',
        answer:
          'Firexport 會將使用分析資料傳送到 Mixpanel，包括登入 Firebase 控制台的電子郵件地址，以及控制台頁面的網址。匯出的檔案在你的瀏覽器裡產生，完全不會上傳。完整的收集項目請見{link}。',
      },
      collection: {
        question: '可以匯出整個集合或子集合嗎？',
        lines: [
          '整個集合可以。在查詢建構工具中查詢該集合、不設數量上限，再點選「匯出」。Firexport 會把結果的每一頁都存下來。',
          '子集合不會一起匯出。請逐一查詢每個子集合，或執行集合群組查詢，並在「設定」中開啟「加入文件路徑」。',
        ],
      },
      excel: {
        question: '匯出的檔案能用 Excel 或 Google Sheets 開啟嗎？',
        lines: [
          '可以，CSV 檔案用兩者開啟都不會出現亂碼。如果 Excel 把每一列都擠在同一欄，請在「設定」中選擇分號分隔符號。',
          'Excel 和 Google Sheets 開啟 CSV 時，會把 000111 這類 ID 轉成數字。想保留原樣，請改用匯入方式開啟檔案，並把該欄設為「文字」。',
        ],
      },
      noButton: {
        question: '看不到「匯出」按鈕，要檢查什麼？',
        lines: [
          '如果安裝 Firexport 前就開著控制台分頁，請重新載入。',
          'Firestore 預設的面板檢視沒有「匯出」按鈕。請切換到查詢建構工具；Enterprise 資料庫則切換到查詢編輯器。',
          '查詢有結果之前，「匯出」按鈕無法使用。',
        ],
      },
      agents: {
        question: 'AI 代理程式能使用 Firexport 嗎？',
        lines: [
          '無法當成工具呼叫。Firexport 沒有 API、CLI 或 MCP server，它在 Firebase 控制台加上按鈕和畫面，是給操作控制台的人用的。代理程式要透過 Firebase MCP server、Firebase CLI 或 Admin SDK 指令碼等工具來操作。',
        ],
      },
      lifetime: {
        question: '我買了永久授權，會有什麼改變嗎？',
        lines: ['不會。永久授權就是個人版 Pro，終身有效，之後新增的功能也全都包含在內。'],
      },
      browsers: {
        question: '支援哪些瀏覽器？',
        lines: ['支援 Chrome 和其他 Chromium 核心的瀏覽器，不支援 Safari 和 Firefox。'],
      },
      feedback: {
        question: '要怎麼提供意見或回報錯誤？',
        answer: '請填寫{form}，或寄信到 {email}，訊息會直接送到開發者手上。',
        formLink: '意見回饋表單',
        shipped: '已推出的功能都記在{changelog}裡。',
        changelogLink: '更新記錄',
      },
    },
    privacyLink: '隱私權政策',
    ctaTitle: '把缺少的工具裝進控制台',
    ctaDescription: '免費，下次打開 Firebase 控制台就能用。',
  },

  englishOnly: {
    changelog: '版本資訊以英文撰寫。',
    privacy: '本隱私權政策目前僅提供英文版。',
    guide: '本指南目前僅提供英文版。',
  },

  uninstalled: {
    title: 'Firexport 已移除',
    heading: 'Firexport 已被移除',
    lead: '很遺憾看到你離開。是什麼讓你移除了它？你的回答會直接送達開發者，大約只需 30 秒。',
    reinstall: '不小心移除了？{link}',
    reinstallLink: '從 Chrome 線上應用程式商店重新安裝',
    questions: '有問題或要回報錯誤？{email}',
    cloudBackup: '如果你用 Google 帳戶登入過，移除 Firexport 不會刪除雲端儲存的內容；它會在 24 個月沒有變更後被刪除。如需提前刪除，請用該 Google 帳戶的電子郵件寄信至 {email}。',
    survey: {
      reasonLegend: '是什麼讓你移除了 Firexport？',
      reasons: {
        export_button_not_found: '找不到「匯出」按鈕',
        nothing_in_console: 'Firebase 控制台中沒有任何顯示',
        did_not_know_how: '不知道怎麼用',
        needs_paid_license: '需要付費授權',
        export_not_what_needed: '沒有匯出我需要的內容',
        needed_once: '只需要用一次',
        just_trying: '只是試用看看',
        other: '其他',
      },
      otherLabel: '其他原因',
      otherPlaceholder: '請詳細說明',
      pickOne: '請至少選擇一項。',
      surfaceLegend: '你在哪裡使用 Firestore？',
      surfaces: {
        firebase_console: 'Firebase 控制台 (console.firebase.google.com)',
        cloud_console: 'Google Cloud 控制台 (console.cloud.google.com)',
        both: '兩者都用',
      },
      commentLabel: '還有什麼想告訴我們的嗎？',
      commentPlaceholder: '你想匯出什麼？遇到了什麼阻礙？',
      emailLabel: '你的電子郵件（只在希望收到回覆時填寫）',
      emailPlaceholder: 'you@example.com',
      send: '送出',
      sending: '傳送中…',
      failed: '回答未能送出。請再試一次，或寄信到 {email}。',
      thanksTitle: '謝謝你',
      thanksBody: '你的回答會直接送達開發者。如果留了電子郵件，你可能會收到回覆。',
    },
  },

  feedback: {
    title: '傳送意見回饋',
    description: '回報 Firexport 的錯誤、提出建議或提問。訊息會直接送達開發者。',
    lead: '發現錯誤、有想法或問題嗎？會直接送達開發者。',
    kindLegend: '類型',
    kinds: { bug: '錯誤', idea: '建議', question: '問題', other: '其他' },
    messageLabel: '內容',
    messagePlaceholder: '發生了什麼事？什麼會對你有幫助？',
    emailLabel: '你的電子郵件（只在希望收到回覆時填寫）',
    emailPlaceholder: 'you@example.com',
    send: '送出',
    sending: '傳送中…',
    failed: '訊息未能送出。請再試一次，或寄信到 {email}。',
    thanksTitle: '謝謝你',
    thanksBody: '你的訊息已送達開發者。如果留了電子郵件，我們會回覆到那個地址。',
    sendAnother: '再傳一則',
    orEmail: '想用電子郵件嗎？{email}',
  },

  welcome: {
    title: 'Firexport 已安裝',
    heading: 'Firexport 準備好了！',
    lead: '它會在 Firebase 控制台加上新按鈕。來看看它們能做什麼。',
    openConsole: '開啟 Firebase 控制台',
    questions: '有疑問？{email}',
  },

  error: {
    notFoundTitle: '404 找不到頁面',
    notFoundText: '找不到這個頁面。',
    serverErrorTitle: '500 伺服器內部錯誤',
    serverErrorText: '發生了問題。',
  },
};
