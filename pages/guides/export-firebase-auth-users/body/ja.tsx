import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firebase Authentication のユーザーをエクスポートする方法</h1>

      <p className="lead">
        Firebase Authentication のユーザー（Users）タブにはプロジェクトのすべてのアカウントが表示されますが、ダウンロードはできません。そこにあるメニューは
        1 つだけで、中身はパスワード ハッシュ パラメータです。ユーザーをファイルとして取り出す方法は
        3 つあります。どれが合うかはファイルの用途によります。読む・共有する・メールを送るための一覧か、別のプロジェクトへの移行かです。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、スプレッドシートで使うユーザー一覧が欲しい',
            what: 'ユーザー（Users）タブからブラウザ拡張機能でエクスポートします。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: 'パスワードも含めて、ユーザーを別のプロジェクトに移したい',
            what: 'firebase auth:export のあと、firebase auth:import。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: 'スケジュールで実行したい、または列を自分で決めたい',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. コンソール + 拡張機能</th>
              <th>2. Firebase CLI</th>
              <th>3. Admin SDK スクリプト</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストール</td>
              <td>Node.js と Firebase CLI</td>
              <td>Node.js と Google Cloud の認証情報</td>
            </tr>
            <tr>
              <th scope="row">形式</th>
              <td>ヘッダー行つきの CSV、または JSON</td>
              <td>ヘッダー行なしの CSV、または JSON</td>
              <td>ヘッダー行つきの CSV（またはコードが書き出すもの）</td>
            </tr>
            <tr>
              <th scope="row">日時</th>
              <td>ISO 8601</td>
              <td>エポックからのミリ秒</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">カスタム クレーム</th>
              <td>含む</td>
              <td>含む</td>
              <td>含む</td>
            </tr>
            <tr>
              <th scope="row">パスワード ハッシュ</th>
              <td>一切読み取らない</td>
              <td>含む（編集者またはオーナーのロール）</td>
              <td>含めない</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport で Firebase コンソールからエクスポート</h2>

      <p>
        Firebase コンソールの <strong>Authentication</strong> &gt; <strong>ユーザー（Users）</strong>には、ユーザーが表に
        1 ページずつ表示されますが、それをダウンロードする手段はありません。{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、その表にエクスポート ボタンを追加する無料の
        Chrome 拡張機能です。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Authentication</strong> を開き、<strong>ユーザー（Users）</strong>タブを開きます。
        </li>
        <li>
          <strong>ユーザーを追加（Add user）</strong>の右にある<strong>エクスポート</strong>をクリックします。Firexport
          が表の全ページをたどり、CSV ファイルを 1 つダウンロードします。JSON にするには、ボタンの横の <strong>⋮</strong> メニューを開いて{' '}
          <strong>JSON にエクスポート</strong>を選びます。
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="Firebase Authentication のユーザー（Users）タブと、Firexport がユーザーを追加（Add user）の横に追加したエクスポート ボタン（メニューを開いた状態）"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>エクスポート ボタンはユーザーを追加（Add user）の右にあります。そのメニューに CSV と JSON があります。</figcaption>
      </figure>

      <p>ファイルに入るもの:</p>
      <ul>
        <li>
          各ユーザーのレコード全体が Admin SDK の名前で入ります。<code>email</code>、
          <code>emailVerified</code>、<code>displayName</code>、<code>phoneNumber</code>、<code>photoURL</code>、
          <code>providerData</code>、<code>customClaims</code>、<code>multiFactor</code>、そして
          ISO 8601（UTC）の作成・ログイン・トークンの日時です。
        </li>
        <li>列名はコンソールの言語にかかわらず英語なので、どのエクスポートも同じ列になります。</li>
      </ul>

      <p>
        パスワード ハッシュは一切読み取らず、ユーザーのデータはブラウザの中にとどまります。ファイルはブラウザの中で作られ、ダウンロード先以外のどこにも送られません。すでにサインインしているコンソールのセッションで動くので、サービス アカウント キーも CLI の設定も不要です。Chrome
        とその他の Chromium ベースのブラウザで動きます。Firexport は有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <h3 id="user-details">ユーザーを 1 人ずつ確認する</h3>

      <p>
        1 人のユーザーを確認するには、その行にマウスを重ねます。行の操作の先頭にある情報アイコンで、レコード全体を載せたカードが開きます。表示名、メール確認済み、プロバイダ、ログインとトークンの日時、カスタム
        クレーム、第 2 要素です。カードのコピー アイコンで、このユーザーを JSON としてクリップボードにコピーできます。
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="ユーザー（Users）の表の横に開いたユーザーの詳細カード。プロバイダ、ログイン日時、カスタム クレーム、第 2 要素が表示されている"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>カードには、ユーザー（Users）の表には出ない情報が表示されます。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        CLI もサービス アカウント キーもなしで、Firebase のユーザーをコンソールからエクスポートしましょう。
      </InstallCta>

      <h2 id="firebase-cli">2. Firebase CLI でエクスポート</h2>

      <p>
        Firebase CLI の <code>auth:export</code> コマンドは、プロジェクトのすべてのアカウントを 1 つのファイルにダウンロードします。
        <code>auth:import</code> でユーザーを別のプロジェクトに移すためのものなので、パスワード ハッシュとソルトも含まれます。そのため、このファイル自体が認証情報になります。共有ドライブやメールには置かないでください。ハッシュとソルトのフィールドを得るには、プロジェクトで編集者またはオーナーのロールを持つアカウントが必要です。
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          ファイル名で形式が決まります: <code>users.json</code> または <code>users.csv</code>。
        </li>
        <li>
          CSV にはヘッダー行がありません。列の順序は固定です: UID、メールアドレス、メール確認済み、パスワード ハッシュ、ソルト、名前と写真の
          URL、Google・Facebook・Twitter・GitHub それぞれに 4 列、続いて作成日時、最終ログイン日時、電話番号、ほか数列。列の一覧は
          Google の{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=ja" target="_blank" rel="noopener noreferrer">
            auth:export のリファレンス
          </a>
          にあります。日時はエポックからのミリ秒です。
        </li>
        <li>
          JSON は API 自身の名前のままです: <code>localId</code>、<code>createdAt</code>、<code>lastSignedInAt</code>、
          <code>providerUserInfo</code>、そしてカスタム クレームを表す <code>customAttributes</code>（JSON 文字列）。
        </li>
        <li>
          エクスポートされるのは、Firebase の scrypt でハッシュされたパスワードだけです。別のアルゴリズムでインポートされ、その後一度もログインしていないユーザーは、ハッシュとソルトのフィールドが空になります。
        </li>
      </ul>

      <p>
        ユーザーを移すには、元のプロジェクトのハッシュ パラメータ（Authentication &gt; ユーザー（Users） &gt;{' '}
        <strong>⋮</strong> &gt; <strong>パスワード ハッシュ パラメータ（Password hash parameters）</strong>）を指定して、ファイルを移行先のプロジェクトにインポートします。ユーザーは
        UID を保ったまま、同じパスワードでログインできます。
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Admin SDK スクリプトでエクスポート</h2>

      <p>
        独自の列が欲しい場合や、エクスポートをスケジュールで実行したい場合は、Firebase Admin SDK を使う短い Node.js
        スクリプトで、すべてのユーザーを一覧してヘッダー行つきの CSV を書き出せます。ユーザーを読み取れるアカウントが必要です。プロジェクトのオーナーか編集者、または
        Firebase Authentication 閲覧者のロールです。
      </p>

      <ol>
        <li>
          SDK をインストール: <code>npm install firebase-admin</code>
        </li>
        <li>
          ローカルの認証情報でサインイン: <code>gcloud auth application-default login</code>。サーバーでは代わりに{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> でサービス アカウント キーを指定します。
        </li>
        <li>
          下のスクリプトを <code>export-users.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、{' '}
          <code>node export-users.mjs</code> を実行します。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          呼び出しが「requires a quota project」（割り当てプロジェクトが必要）というエラーで失敗した場合は、
          <code>gcloud auth application-default set-quota-project your-project-id</code> を実行して、もう一度試してください。
        </li>
        <li>
          <code>listUsers</code> はユーザーを登録日順ではなく UID 順に返します。その順序が必要なら、行を並べ替えてください。
        </li>
        <li>
          SDK がパスワード ハッシュを返すのは{' '}
          <code>firebaseauth.configs.getHashConfig</code> 権限を持つアカウントに対してだけで、このスクリプトはいずれにしてもハッシュを含めません。パスワードごとユーザーを移すには、方法
          2 を使ってください。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase コンソールから Authentication のユーザーをエクスポートできますか？',
    answer:
      'いいえ。ユーザー（Users）タブにあるのは、検索ボックス、ユーザーを追加（Add user）、更新ボタン、そして項目がパスワード ハッシュ パラメータ（Password hash parameters）だけのメニューです。ユーザーをファイルに取り出すには、Firebase CLI（firebase auth:export）、Admin SDK、またはそのタブにエクスポート ボタンを追加するブラウザ拡張機能が必要です。',
  },
  {
    question: 'Firebase の全ユーザーのメールアドレス一覧はどう取得しますか？',
    answer:
      'ユーザーをエクスポートして、メールアドレスの列を残します。Admin SDK スクリプトなら、listUsers から user.email を集めます。',
  },
  {
    question: 'エクスポートにユーザーのパスワードは含まれますか？',
    answer:
      '平文のパスワードはどの方法でも得られません。Firebase はそもそもパスワードを保存していないからです。firebase auth:export にはパスワード ハッシュとソルトが含まれ、firebase auth:import はそれを使って、パスワードが使える状態のままユーザーを移します。Firexport はハッシュを一切読み取らず、Admin SDK は追加の権限があるときだけハッシュを返します。',
  },
  {
    question: 'ユーザーを別の Firebase プロジェクトにどう移しますか？',
    answer:
      '元のプロジェクトで firebase auth:export users.json を実行し、新しいプロジェクトで firebase auth:import users.json を実行します。その際、--hash-algo=SCRYPT と、元のプロジェクトのパスワード ハッシュ パラメータ（Password hash parameters）にあるハッシュ キー、ソルト区切り文字、ラウンド数、メモリ コストを指定します。Firexport やスクリプトで作ったハッシュのないファイルでは、パスワードでログインするユーザー全員がパスワードを再設定することになります。',
  },
  {
    question: 'エクスポートを Excel や Google スプレッドシートで開けますか？',
    answer:
      'はい。ここで紹介したどの方法も CSV を書き出し、どちらでも開けます。Firexport とスクリプトの CSV はバイト順マークで始まるので、Excel はどの言語の名前も正しく読みます。バイト順マークのない CSV で名前が文字化けする場合は、データ > テキストまたは CSV から（Data > From Text/CSV）で取り込み、元のファイル（File Origin）を 65001: Unicode (UTF-8) にしてください。',
  },
];
