// Japanese. The terms follow the extension's translation (firexport's utils/i18n/messages/ja.ts): クエリビルダー, エクスポート,
// Firebase コンソール, 変更履歴.

import type { Messages } from './en';

export const ja: Messages = {
  site: {
    tagline: 'Firebase コンソールに足りなかったツール',
    logoAlt: 'Firexport のロゴ',
    trademark:
      'Firebase、Cloud Firestore、Gemini、Google Chrome、Chrome Web Store、Google Sheets は Google LLC の商標です。Firexport は Google と提携しておらず、Google の承認を受けたものでもありません。',
  },

  nav: {
    product: '製品',
    features: '機能',
    pricing: '料金',
    faq: 'FAQ',
    changelog: '変更履歴',
    roadmap: 'Firexport の歩み',
    guides: 'ガイド',
    blog: 'ブログ',
    support: 'サポート',
    feedback: 'フィードバックを送る',
    privacy: 'プライバシーポリシー',
    language: '言語',
    menu: 'メニューを開閉',
    install: 'Chrome に追加',
  },

  guides: {
    firestoreExport: '一番簡単な Firestore エクスポート',
    csv: 'Firestore を CSV にエクスポート',
    json: 'Firestore を JSON にエクスポート',
    excel: 'Firestore を Excel にエクスポート',
    authUsers: 'Firebase Auth のユーザーをエクスポート',
    importFirestore: 'CSV・JSON を Firestore にインポート',
    renameDoc: 'Firestore のドキュメント名を変更',
    customClaims: 'Firebase のカスタム クレームを設定',
    rulesIndexes: 'Firestore のルールとインデックスをエクスポート',
    emulatorImport: '本番の Firestore データをエミュレータに読み込む',
    enterpriseIndexes: 'Firestore Enterprise のインデックス管理',
  },

  guidePage: {
    breadcrumb: 'ガイド',
    updated: '{date} 更新。',
    shortAnswer: '結論から言うと',
    faq: 'FAQ',
    more: 'ほかのガイド',
    all: 'すべてのガイド',
    addToChrome: 'Chrome に追加 — 無料',
  },
  guidesPage: {
    title: 'ガイド',
    description:
      'Firestore データのエクスポート・インポート・編集、ルールとインデックスのエクスポート、Firebase Auth のユーザー管理の方法。',
    groups: {
      export: 'Firestore データのエクスポート',
      importEdit: 'Firestore データのインポートと編集',
      rulesIndexes: 'ルールとインデックス',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: 'ブログ',
    description:
      'Firestore、Authentication、セキュリティルールなど、Firebase についてのノート。',
    empty: 'まだ記事はありません。',
    updated: '{date} 更新',
    more: 'ほかの記事',
    all: 'すべての記事',
    onlyIn: 'この記事は{language}でのみ公開されています。',
  },

  home: {
    title: 'Firexport: Firestore エクスポート・インポート・編集',
    description:
      'Firebase コンソールに、足りなかったツールを。CSV・JSON のエクスポートとインポート、ドキュメントの編集と復元、Auth ユーザー管理。無料プランあり。',
    hero: {
      builtFor: '{firebase} 専用',
      title: 'Firebase コンソールに、足りなかったツールを。',
      description: 'AI エージェントが Firebase を管理しても、コンソールは今も開くもの。足りない機能は Firexport が補います。',
      cta: '無料で Chrome に追加',
    },
    reviews: {
      title: 'ユーザーの声',
      storeReview: 'Chrome ウェブストアのレビュー',
      redditUser: 'Reddit ユーザー',
    },
    features: {
      title: 'コンソールにない機能',
      places: {
        document: 'ドキュメント',
        collection: 'コレクション',
        query: 'クエリビルダー',
        script: 'スクリプト',
        explain: 'クエリの説明の概要',
        editor: 'クエリエディタ',
        rules: 'ルール',
        indexes: 'インデックス',
        insights: 'クエリ分析',
        users: 'ユーザー一覧',
        user: 'ユーザー',
      },
      close: '閉じる',
      items: {
        edit: { title: 'ドキュメントをまとめて編集', text: 'すべてのフィールドを 1 つのフォームで。保存は 1 回で済みます。' },
        history: { title: '過去のバージョンを復元', text: 'フィールド単位でも、削除したドキュメントでも元に戻せます。' },
        copy: { title: 'JSON としてコピー', text: 'ワンクリックで、ドキュメントをクリップボードに。' },
        renameDoc: { title: 'ドキュメント ID を変更', text: '中身もまるごと新しい ID に移ります。' },
        goTo: { title: 'ID でドキュメントに移動', text: 'ドキュメント ID を貼り付けるだけで、すぐに開きます。' },
        import: { title: 'CSV・JSON をインポート', text: 'ファイルをドロップすれば、ドキュメントになります。' },
        renameCollection: { title: 'コレクション ID を変更', text: 'すべてのドキュメントが、サブコレクションごと移ります。' },
        quick: { title: 'クイッククエリ', text: 'フィルタを保存して、ワンクリックで実行。' },
        words: { title: '言葉でクエリを実行', text: '探したいものを書けば、Gemini がクエリにします。' },
        listFields: { title: '一覧にフィールドを表示', text: 'ドキュメントごとに、値を 3 つまで表示します。' },
        export: { title: 'クエリ結果をエクスポート', text: 'CSV、JSON、JSON Lines、YAML に対応。' },
        chart: { title: 'クエリ結果をグラフで表示', text: '棒、折れ線、ドーナツなど。PNG か SVG で保存できます。' },
        script: { title: 'スクリプトを実行', text: 'コンソールで Admin SDK のコードを実行。最初は読み取り専用です。' },
        explain: { title: 'クエリの説明をひと目で', text: '読み取り数、時間、使ったインデックスを 1 枚のカードに。' },
        explainGemini: { title: 'クエリの説明を Gemini に聞く', text: 'なぜそれだけ読み取ったか、どう減らせるかをやさしく。' },
        builder: { title: 'Enterprise 向けクエリビルダー', text: 'Pipeline や MongoDB のクエリを、フォームで組み立てられます。' },
        rules: { title: 'ルールをエクスポート', text: 'firestore.rules として保存できます。' },
        indexes: { title: 'インデックスをエクスポート', text: 'firestore.indexes.json として保存できます。' },
        insights: { title: 'クエリ分析をエクスポート', text: '上位のクエリを CSV か JSON で保存。' },
        meter: { title: 'コンソールの使用状況', text: 'コンソールと Firexport の読み取り・書き込み・削除がわかります。' },
        usersExport: { title: 'ユーザーをエクスポート', text: '全ユーザーでも検索結果だけでも、CSV か JSON で。' },
        usersImport: { title: 'ユーザーをインポート', text: 'CSV か JSON から、複数まとめて追加できます。' },
        addUser: { title: '全項目を指定してユーザーを追加', text: 'UID、カスタム クレーム、プロバイダなども指定できます。' },
        details: { title: 'ユーザーの詳細を表示', text: 'カスタム クレーム、第 2 要素、正確な日時まで確認できます。' },
        editUser: { title: 'ユーザーを編集', text: 'カスタム クレームまで、すべての項目を編集できます。' },
        userColumns: { title: '表示する列を選ぶ', text: 'クレームや電話番号も列に。表を横に広げることもできます。' },
      },
    },
    compare: {
      title: 'Free と Pro の違い',
      included: 'あり',
      notIncluded: 'なし',
      rows: {
        projects: { label: 'プロジェクト', free: '有効なプロジェクト 1 つ', pro: 'すべてのプロジェクト' },
        rest: { label: 'すべての機能' },
      },
    },
    pricing: {
      title: 'まずは無料で。物足りなくなったら Pro へ。',
      subtitle: '個人は買い切り、チームは月額。',
      audienceLabel: '利用形態',
      audience: { personal: '個人', team: 'チーム' },
      comingSoon: '近日提供予定',
      free: {
        name: 'Free',
        priceNote: 'ずっと無料',
        cta: 'Chrome に追加',
        features: [
          '有効なプロジェクト 1 つ',
          'CSV・JSON を Firestore と Auth にインポート',
          'Firestore と Auth を CSV・JSON にエクスポート',
          'ルールを firestore.rules にエクスポート',
          'インデックスを firestore.indexes.json にエクスポート',
          'ID でドキュメントに移動',
          'ドキュメントを JSON としてコピー',
          '履歴・ID 変更・ユーザー編集',
          'クイッククエリ',
          'Enterprise データベース用のクエリビルダー',
          'Auth ユーザーの詳細',
          'Firebase コンソールの使用状況',
          'コンソールに合わせたデザイン',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: '買い切りで、ずっと使えます',
        perMember: 'メンバー 1 人あたり / 月',
        cta: 'Pro を購入',
        features: [
          'Free のすべての機能',
          'すべてのプロジェクト',
        ],
        refundPolicy: '7 日間の返金ポリシー',
        activateUpTo: 'デバイスをまたいで、ブラウザにリンクされたアカウント最大 {limit} 件で有効化できます',
        teamFeatures: [
          'メンバー全員に Pro のすべての機能',
          'チームのライセンスを一括管理',
          'メンバー数に応じて毎月請求',
        ],
        teamInterest: 'チームでのご利用は、{email} までメールでご連絡ください。',
      },
    },
    faqTitle: 'よくある質問',
    faq: {
      free: {
        question: 'Firexport は無料ですか？',
        lines: [
          'はい。Free プランに期限はなく、有効なプロジェクト 1 つですべての機能を使えます。',
          'Pro ならすべてのプロジェクトで使えます。個人向けは買い切りで、チーム向けの月額プランも近日提供予定です。',
        ],
      },
      google: {
        question: 'Google アカウントへのアクセス許可が必要なのはなぜですか？',
        lines: [
          'エクスポートと表示だけの機能はコンソールのページ上で動くため、許可は要りません。インポート、1 回の書き込みで保存するドキュメント編集、ID の変更、ドキュメント履歴、スクリプト、クエリの説明からのインデックス作成、「ユーザーを編集」、「ユーザーを追加（詳細）」は Google の API を通すため、使うときに、ご自身の Google アカウントへのアクセス許可を求めます。クエリエディタの結果をエクスポートしたりグラフにしたりするときに、コンソールが途中で切った長い値を元の値で埋める場合も同じです。',
          'これらはそのアカウントの権限で動くため、セキュリティ ルールは適用されません。アクセス トークンはブラウザ内にとどまり、Google 以外には送られません。',
        ],
      },
      reads: {
        question: 'Firexport を使うと、Firestore の読み取りや書き込みは増えますか？',
        lines: [
          'クエリ結果のエクスポートやグラフでは、読み取りは増えません。対象のドキュメントは、クエリを実行した時点でコンソールがすでに読み取っているためです。ルール、インデックス、クエリ分析のエクスポートは、データベースから何も読み取りません。',
          '例外は 1 つだけで、ご自身で選んだ場合に限ります。コンソールのクエリエディタは長い値を最後まで送りません。エクスポートやグラフのときに元の値で埋めると、途中で切れた値があるドキュメントを 1 件につき 1 回読み取ります。',
          'インポート、編集、ID の変更、復元はプロジェクトへの書き込みになり、通常の書き込みと同じく課金されます。ドキュメント履歴はバージョン 1 つにつき 1 回の読み取りです。クイッククエリの読み取りは、通常のクエリと変わりません。スクリプトは、コードが読み書きする分だけ読み取りと書き込みが発生します。Gemini にデータベースの構造を伝えるためにドキュメントをいくつか読み取り、「スキャン」は 2,000 回の読み取りで止まります。',
        ],
      },
      data: {
        question: 'Firexport はどんな情報を収集しますか？',
        answer:
          'Firexport は利用状況の分析データを Mixpanel に送信します。これには、Firebase コンソールにログインしているアカウントのメールアドレスと、コンソールのページの URL が含まれます。エクスポートしたファイルはブラウザ内で作られ、アップロードされることはありません。収集する情報はすべて{link}に記載しています。',
      },
      collection: {
        question: 'コレクション全体や、サブコレクションもエクスポートできますか？',
        lines: [
          'コレクション全体はエクスポートできます。クエリビルダーで件数の上限を付けずにコレクションをクエリし、「エクスポート」をクリックしてください。結果は Firexport が全ページ分保存します。',
          'サブコレクションは含まれません。1 つずつクエリするか、コレクション グループ クエリを実行して、設定で「ドキュメント パスを含める」をオンにしてください。',
        ],
      },
      excel: {
        question: 'Excel や Google スプレッドシートで開けますか？',
        lines: [
          'はい。CSV はどちらで開いても文字化けしません。Excel で 1 行が 1 つの列にまとまってしまう場合は、設定の「CSV の区切り文字」でセミコロンを選んでください。',
          'Excel や Google スプレッドシートで CSV を開くと、000111 のような ID が数値に変わってしまいます。そのまま残すには、ファイルを開かずにインポートし、その列を「テキスト」に設定してください。',
        ],
      },
      noButton: {
        question: 'エクスポート ボタンが見当たらないときは？',
        lines: [
          'Firexport をインストールする前から開いていたコンソールのタブは、再読み込みしてください。',
          'Firestore で最初に表示されるパネルビューには、エクスポート ボタンがありません。クエリビルダーに、Enterprise データベースならクエリエディタに切り替えてください。',
          'クエリの結果が出るまで、エクスポートは押せません。',
        ],
      },
      agents: {
        question: 'AI エージェントから Firexport を使えますか？',
        lines: [
          'エージェントが呼び出すツールとしては使えません。Firexport には API も CLI も MCP server もなく、Firebase コンソールを使う人のためにボタンや画面を追加するものです。エージェントは、Firebase MCP server、Firebase CLI、Admin SDK のスクリプトなどを通じて作業します。',
        ],
      },
      lifetime: {
        question: '永久ライセンスを購入しました。何か変わりますか？',
        lines: ['変わりません。永久ライセンスは個人向けの Pro です。今後追加される機能も含め、ずっとお使いいただけます。'],
      },
      browsers: {
        question: 'どのブラウザで使えますか？',
        lines: ['Chrome のほか、Chromium ベースのブラウザで使えます。Safari と Firefox には対応していません。'],
      },
      feedback: {
        question: 'フィードバックやバグ報告はどこから送れますか？',
        answer: '{form}から送るか、{email} までメールでご連絡ください。開発者に直接届きます。',
        formLink: 'フィードバック フォーム',
        shipped: 'これまでのリリース内容は{changelog}で確認できます。',
        changelogLink: '変更履歴',
      },
    },
    privacyLink: 'プライバシーポリシー',
    ctaTitle: '足りなかったツールを、いつものコンソールで',
    ctaDescription: '無料です。次に Firebase コンソールを開いたときから使えます。',
  },

  englishOnly: {
    changelog: 'リリースノートは英語で書かれています。',
    privacy: 'このプライバシーポリシーは英語版のみ提供しています。',
    guide: 'このガイドは英語版のみ提供しています。',
  },

  uninstalled: {
    title: 'Firexport を削除しました',
    heading: 'Firexport が削除されました',
    lead: 'ご利用ありがとうございました。差し支えなければ、削除した理由を教えてください。回答は開発者に直接届き、30 秒ほどで終わります。',
    reinstall: '誤って削除しましたか？ {link}',
    reinstallLink: 'Chrome ウェブストアから再インストール',
    questions: 'ご質問やバグ報告は {email}',
    cloudBackup: 'Google アカウントでログインしていた場合、Firexport を削除してもクラウド保存に保存された内容は消えません。24 か月変更がなければ削除されます。それより前に削除するには、その Google アカウントのアドレスから {email} までメールしてください。',
    survey: {
      reasonLegend: 'Firexport を削除した理由は何ですか？',
      reasons: {
        export_button_not_found: 'エクスポート ボタンが見つからなかった',
        nothing_in_console: 'Firebase コンソールに何も表示されなかった',
        did_not_know_how: '使い方がわからなかった',
        needs_paid_license: '有料ライセンスが必要だった',
        export_not_what_needed: '必要なデータがエクスポートされなかった',
        needed_once: '一度だけ必要だった',
        just_trying: '試しに使ってみただけ',
        other: 'その他',
      },
      otherLabel: 'その他の理由',
      otherPlaceholder: '詳しく教えてください',
      pickOne: '1 つ以上選んでください。',
      surfaceLegend: 'Firestore はどこで使っていますか？',
      surfaces: {
        firebase_console: 'Firebase コンソール (console.firebase.google.com)',
        cloud_console: 'Google Cloud コンソール (console.cloud.google.com)',
        both: '両方',
      },
      commentLabel: '他に伝えておきたいことはありますか？',
      commentPlaceholder: '何をエクスポートしようとしましたか？ 何がうまくいきませんでしたか？',
      emailLabel: '返信を希望する場合のみ、メールアドレスを入力してください',
      emailPlaceholder: 'you@example.com',
      send: '送信',
      sending: '送信中…',
      failed: '回答を送信できませんでした。もう一度お試しいただくか、{email} までメールをお送りください。',
      thanksTitle: 'ありがとうございます',
      thanksBody: '回答は開発者に直接届きます。メールアドレスを残された場合は、返信することがあります。',
    },
  },

  feedback: {
    title: 'フィードバックを送る',
    description: 'Firexport のバグ報告、アイデアの提案、ご質問はこちらから。メッセージは開発者に直接届きます。',
    lead: 'バグ、アイデア、ご質問はありますか？ 開発者に直接届きます。',
    kindLegend: 'トピック',
    kinds: { bug: 'バグ', idea: 'アイデア', question: '質問', other: 'その他' },
    messageLabel: '内容',
    messagePlaceholder: '何が起きましたか？ 何があると便利ですか？',
    emailLabel: '返信を希望する場合のみ、メールアドレスを入力してください',
    emailPlaceholder: 'you@example.com',
    send: '送信',
    sending: '送信中…',
    failed: 'メッセージを送信できませんでした。もう一度お試しいただくか、{email} までメールをお送りください。',
    thanksTitle: 'ありがとうございます',
    thanksBody: 'メッセージは開発者に届きました。メールアドレスを残された場合は、そちらに返信します。',
    sendAnother: 'もう一件送る',
    orEmail: 'メールの方がよろしければ {email}',
  },

  welcome: {
    title: 'Firexport をインストールしました',
    heading: 'Firexport の準備ができました！',
    lead: 'Firebase コンソールに新しいボタンが増えます。それぞれの役目はこちら。',
    openConsole: 'Firebase コンソールを開く',
    questions: 'ご質問は {email}',
  },

  error: {
    notFoundTitle: '404 ページが見つかりません',
    notFoundText: 'このページは見つかりませんでした。',
    serverErrorTitle: '500 サーバーエラー',
    serverErrorText: '問題が発生しました。',
  },
};
