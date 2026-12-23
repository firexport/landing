import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English). Firexport's own UI names follow the extension's translation (firexport's
// utils/i18n/messages/ja.ts: `authEditUser`, `authClaims`, `authAddUser` …). A claim's types (string, number …) are
// JSON's words, which the extension doesn't translate either, so they stay in English.
export default function Body() {
  return (
    <>
      <h1>Firebase Authentication でカスタム クレームを設定する方法</h1>

      <p className="lead">
        カスタム クレーム（custom claims）は、<code>admin: true</code> のように Firebase のユーザーに付ける値で、ユーザーの ID
        トークンに含まれて送られます。多くのアプリは、セキュリティ ルールやバックエンドで確認できるロールを、この仕組みでユーザーに与えています。Firebase
        コンソールではカスタム クレームを設定できず、表示さえされません。Authentication &gt; ユーザー（Users）には、クレームの欄がありません。設定には
        Admin SDK を使います。その方法は 3 つあり、誰がロールを与えるのか、どれくらいの頻度なのかによって使い分けます。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、1 人か数人のユーザーにロールを与えたい',
            what: 'ユーザー（Users）タブからブラウザ拡張機能で設定します。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: 'ターミナルから、多くのユーザーに同じクレームを設定したい',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: 'アプリの管理者がロールを割り当てられるようにしたい',
            what: 'Cloud Functions の呼び出し可能関数。',
            anchor: 'cloud-function',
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
              <th>2. Admin SDK スクリプト</th>
              <th>3. Cloud Functions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストールし、Google アカウントを接続</td>
              <td>Node.js と Google Cloud の認証情報</td>
              <td>デプロイした関数と、アプリ側のコード</td>
            </tr>
            <tr>
              <th scope="row">クレームを設定する人</th>
              <td>自分（コンソールで）</td>
              <td>自分（ターミナルで）</td>
              <td>アプリの管理者</td>
            </tr>
            <tr>
              <th scope="row">既存のクレーム</th>
              <td>表示され、削除しない限り保たれる</td>
              <td>保たれ、新しいクレームがマージされる</td>
              <td>保たれ、新しいクレームがマージされる</td>
            </tr>
            <tr>
              <th scope="row">課金の有効化</th>
              <td>不要</td>
              <td>不要</td>
              <td>必要（Blaze プラン）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport で Firebase コンソールからクレームを設定</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、Authentication &gt;
        ユーザー（Users）で各ユーザーの ⋮ メニューに<strong>ユーザーを編集</strong>を追加する無料の Chrome
        拡張機能です。そのウィンドウには、メールアドレス、パスワード、プロフィール、ログイン プロバイダと並んで、ユーザーのカスタム
        クレームが行として表示され、追加・変更・削除できます。接続した Google アカウントで保存するので、サービス アカウント
        キーもコードの準備も不要です。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Authentication</strong> &gt; <strong>ユーザー（Users）</strong>を開きます。
        </li>
        <li>
          ユーザーの行にカーソルを合わせ、右端の ⋮ をクリックして、<strong>ユーザーを編集</strong>を選びます。
        </li>
        <li>
          初回は、ウィンドウから <strong>Google アカウントを接続</strong>するよう求められます。コンソールにログインしているアカウントを選び、Google
          のウィンドウで Firebase Authentication のユーザーの管理を許可します。
        </li>
        <li>
          <strong>カスタム クレーム</strong>で<strong>クレームを追加</strong>をクリックし、<code>admin</code>{' '}
          のような名前を入力して、タイプを string、number、boolean、object、array、null から選びます。object と array
          の中には、さらに行を入れられます。
        </li>
        <li>
          <strong>保存</strong>をクリックします。変更した部分だけが保存され、ユーザーのほかのクレームはそのまま残ります。
        </li>
      </ol>

      <h3 id="what-firexport-checks">ウィンドウが確認すること</h3>

      <ul>
        <li>
          サイズ。Firebase が受け付けるクレームは、ユーザー 1 人あたり 1,000
          バイトまでです。ウィンドウは入力に合わせてバイト数を数え、上限を超えると保存しません。
        </li>
        <li>
          予約された名前。トップレベルのクレームには、<code>sub</code>、<code>aud</code>、<code>exp</code>、
          <code>firebase</code> のように、Firebase がトークン自身の項目のために予約している名前は使えません。そうした名前があると、保存する前にウィンドウが印を付けます。
        </li>
        <li>
          ほかの人による変更。ウィンドウを開いたあとでユーザーが変更されていた場合、何も保存されません。最新の値を読み込んで、もう一度試せます。
        </li>
      </ul>

      <p>
        何も変えずにユーザーのクレームを見るには、行の操作の先頭にある情報アイコンをクリックします。開くカードにはユーザーのレコード全体が載っていて、カスタム
        クレームも含まれます。まだ存在しないユーザーにロールを与えるには、<strong>ユーザーを追加</strong>ボタンの ⋮
        メニューにある<strong>詳細</strong>を使います。ほかの項目と一緒にクレームも指定できます。保存は接続したアカウントの権限で行われるため、そのアカウントには
        Firebase Authentication のユーザーを管理する権限が必要です。ユーザーのデータはブラウザから直接 Google
        に送られ、私たちには一切送られません。ユーザーの編集は有効なプロジェクト 1 つで無料、
        Pro ならすべてのプロジェクトで使えます。
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="Firexport が Authentication > ユーザー（Users）に追加するユーザーの詳細カード。下のほうに、ユーザーのカスタム クレーム（role が admin、team が support）が表示されている"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>情報アイコンのカードには、コンソールが表示しないクレームが表示されます。ここではロールとチームです。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        スクリプトもサービス アカウント キーもなしで、Firebase のカスタム クレームをコンソールから設定・確認しましょう。
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトでクレームを設定</h2>

      <p>
        多くのユーザーに同じクレームを与える場合や、何度でも実行できるスクリプトとして残しておきたい場合は、Node.js から Firebase
        Admin SDK を使います。下のスクリプトは、クレームを JSON で、UID かメールアドレスをいくつでも受け取り、各ユーザーがすでに持っているクレームにマージします。ユーザーを管理できるアカウントが必要です。プロジェクトのオーナーか編集者、または
        Firebase Authentication 管理者のロールです。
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
          下のスクリプトを <code>set-claims.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、
          <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code> を実行します。
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code>{' '}
          は、ユーザーのクレームを渡したものですべて置き換えます。スクリプトが最初に今のクレームを読み込むのはそのためです。
          <code>{'{"admin":true}'}</code> だけを渡して呼び出すと、ほかのクレームは削除されてしまいます。
        </li>
        <li>
          値を <code>null</code> にするとそのクレームが削除されるので、<code>{'{"admin":null}'}</code>{' '}
          でロールを外せます。
        </li>
        <li>
          1,000 バイトを超えるクレームや予約された名前のクレームでは Admin SDK
          がエラーを投げ、そのユーザーのクレームは元のまま残ります。
        </li>
      </ul>

      <h2 id="cloud-function">3. Cloud Functions でアプリの管理者がクレームを設定できるようにする</h2>

      <p>
        モデレーターを任命する管理画面のように、ロールがアプリの一部である場合、Admin SDK
        は自分が管理するサーバーで実行する必要があります。その場所としては、Cloud Functions
        の呼び出し可能関数が一般的です。下の関数では、トークンにすでに <code>admin: true</code>{' '}
        があるユーザーが、別のユーザーにクレームを設定できます。関数のデプロイには Blaze プランが必要です。
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>
        <code>firebase deploy --only functions</code> でデプロイし、アプリから呼び出します:
      </p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        誰かが最初の管理者にならなければなりません。その 1 つのアカウントには、方法 1 か 2 で <code>admin</code>{' '}
        クレームを付けてください。
      </p>

      <h2 id="use-claims">新しいクレームが反映されるタイミングと使い方</h2>

      <p>
        クレームは ID トークンの中にあり、Firebase はこのトークンを約 1 時間ごとに更新します。ユーザーに新しいクレームが反映されるのは、次の更新か次のログインのときです。すぐに取得するには、アプリでログイン中のユーザーに対して{' '}
        <code>getIdToken(true)</code> を呼び出してから、<code>getIdTokenResult()</code> で読み取ります。セキュリティ ルールでは <code>request.auth.token</code> から読み取ります:
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          クレームはアクセス制御のためのもので、プロフィールのデータを入れる場所ではありません。すべてのリクエストに付いて送られ、Firebase
          はサイズを 1,000 バイトまでに制限しています。
        </li>
        <li>ユーザーは自分のトークンをデコードすれば自分のクレームを読めるので、秘密の情報は入れないでください。</li>
        <li>
          全ユーザーのクレームを 1 つのファイルにまとめるには、ユーザーをエクスポートします。
          <Link href={guidePath('export-firebase-auth-users')}>Firebase Auth のユーザーをエクスポートするガイド</Link>
          で 3 つの方法を紹介しています。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase コンソールでカスタム クレームを設定できますか？',
    answer:
      'コンソールだけではできません。Authentication > ユーザー（Users）にはカスタム クレームの欄がなく、表示もされません。設定するには、スクリプト、サーバー、または Cloud Functions から Admin SDK を使うか、ユーザー（Users）タブに「ユーザーを編集」を追加する Firexport のようなブラウザ拡張機能を使います。',
  },
  {
    question: 'ユーザーのカスタム クレームはどう確認しますか？',
    answer:
      'コンソールには表示されません。Admin SDK では、getUser(uid) が customClaims として返します。アプリでは、getIdTokenResult() がログイン中のユーザーのクレームを claims として返します。Firexport では、Authentication > ユーザー（Users）の各行の情報カードに表示されます。',
  },
  {
    question: 'アプリに新しいカスタム クレームが反映されないのはなぜですか？',
    answer:
      'クレームは ID トークンから読み取られます。ユーザーの今のトークンは、クレームを設定する前に発行されたものです。Firebase は 1 時間以内にトークンを更新し、ログインし直すと新しいトークンが発行されます。すぐに反映させるには、ログイン中のユーザーに対して getIdToken(true) を呼び出します。',
  },
  {
    question: 'setCustomUserClaims は既存のクレームを置き換えますか？',
    answer:
      'はい。ユーザーのクレームを、渡したオブジェクトとまったく同じ内容にするので、そこに含まれないクレームは削除されます。上のスクリプトのように、getUser() で今のクレームを読み込み、変更をそこにマージしてください。null を渡すと、すべて削除されます。',
  },
  {
    question: 'Firebase のカスタム クレームは、どれくらいの大きさまで設定できますか？',
    answer:
      '1 人のユーザーのクレームすべてを合わせて、JSON で 1,000 バイトまでです。Firebase がトークン自身の項目に使う名前は、トップレベルでは予約されています: acr、amr、at_hash、aud、auth_time、azp、cnf、c_hash、exp、firebase、iat、iss、jti、nbf、nonce、sub。',
  },
];
