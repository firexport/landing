import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English). Firexport's own UI names follow the extension's translation (firexport's
// utils/i18n/messages/ja.ts: `docRename` …).
export default function Body() {
  return (
    <>
      <h1>Firestore のドキュメント名（ドキュメント ID）を変更する方法</h1>

      <p className="lead">
        Firestore では、ドキュメントの名前を変更できません。ドキュメント ID はパスの一部で、Firebase コンソールにも SDK
        にも ID を変える手段はありません。名前を変えるには、新しい ID でドキュメントを作り直して古いドキュメントを削除し、サブコレクションの中身もすべて一緒に移す必要があります。ドキュメントを削除しても、サブコレクションには手が付かないからです。方法は
        3 つあり、どれが合うかは、ドキュメントの下にどれだけのデータがあるかによります。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、ドキュメント 1 件をサブコレクションごと移したい',
            what: 'コンソールのパネルビュー（Panel view）からブラウザ拡張機能で ID を変更します。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '下に 250 件を超えるドキュメントがある、または多くのドキュメントの名前を変えたい',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: 'サブコレクションのない小さなドキュメントで、何もインストールしたくない',
            what: 'コンソールで手作業でコピーします。',
            anchor: 'by-hand',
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
              <th>3. コンソールで手作業</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストールし、Google アカウントを接続</td>
              <td>Node.js と Google Cloud の認証情報</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">サブコレクション</th>
              <td>すべての階層まで移動</td>
              <td>すべての階層まで移動</td>
              <td>元の場所に残る</td>
            </tr>
            <tr>
              <th scope="row">フィールドの値</th>
              <td>そのまま保たれる</td>
              <td>保たれる（ただし 2.0 のような double は整数になる）</td>
              <td>入力し直す</td>
            </tr>
            <tr>
              <th scope="row">すべてか無か</th>
              <td>はい（1 回の書き込み）</td>
              <td>はい（1 つのバッチで、10 MiB まで）</td>
              <td>いいえ</td>
            </tr>
            <tr>
              <th scope="row">規模</th>
              <td>ドキュメント 250 件まで</td>
              <td>上限なし</td>
              <td>フィールド数個</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport で Firebase コンソールから ID を変更</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、Firestore のパネルビュー（Panel
        view）で、各ドキュメントの ⋮ メニューに<strong>ドキュメント ID を変更</strong>を追加する無料の Chrome
        拡張機能です。ドキュメントとそのサブコレクションの中身すべてを 1
        回の書き込みで新しい ID に移すので、すべて行われるか、何も行われないかのどちらかです。接続した Google
        アカウントで書き込むので、サービス アカウント キーもコードの準備も不要です。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Firestore Database</strong> &gt; <strong>データ（Data）</strong>を
          <strong>パネルビュー（Panel view）</strong>で開き、ドキュメントがあるコレクションをクリックします。
        </li>
        <li>
          一覧でドキュメントにカーソルを合わせ、ID の左に現れる ⋮ をクリックして、<strong>ドキュメント ID を変更</strong>
          を選びます。
        </li>
        <li>
          初回は、ウィンドウから <strong>Google アカウントを接続</strong>するよう求められます。コンソールにログインしているアカウントを選び、Google
          のウィンドウでアクセスを許可します。
        </li>
        <li>
          <strong>新しいドキュメント ID</strong>を入力し、<strong>ID を変更</strong>をクリックします。サブコレクションのないドキュメントはすぐに移動します。
        </li>
        <li>
          サブコレクションがある場合、Firexport はまずそれを読み込み、移動するドキュメントの件数、それに必要な書き込みの回数、確認に使った読み取りの回数を表示します。
          <strong>移動</strong>をクリックします。そのあとコンソールが新しい ID のドキュメントを開きます。
        </li>
      </ol>

      <h3 id="what-firexport-checks">移動が止まる場合</h3>

      <ul>
        <li>
          新しい ID か、その下にすでにドキュメントがある場合。Firexport は上書きしません。書き込みは拒否され、何も変わりません。
        </li>
        <li>
          Firexport が読み込んだあとで、いずれかのドキュメントが変更された場合。そのまま書き込むと、古い内容が新しい ID
          に作られ、新しい内容は削除されてしまいます。そのため何も書き込まれず、もう一度試せます。
        </li>
        <li>
          ドキュメントが 250 件を超える場合、または 1 回の書き込みで運べる量（10 MiB）を超える場合。Firexport
          は何かを書き込む前に止まります。方法 2 を使ってください。
        </li>
        <li>
          Firestore が許可しない ID。<code>/</code> を含む ID、<code>.</code> や <code>..</code>{' '}
          だけの ID、先頭と末尾がどちらも <code>__</code> の ID、1,500 バイトを超える ID です。前後の空白も ID
          の一部なので、入力欄は空白をそのまま残します。
        </li>
      </ul>

      <p>
        Firexport はコンソールの表示ではなく Firestore から読み込んだものを書き込むので、すべてのフィールドが値もタイプもそのまま保たれます。書き込みは接続したアカウントの権限で行われるので、セキュリティ
        ルールは適用されません。ドキュメントはブラウザから直接 Google に送られ、私たちには一切送られません。ドキュメント ID
        の変更は有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <InstallCta slug={guide.slug}>
        コンソールから Firestore のドキュメント ID を、サブコレクションごと 1 回の書き込みで変更しましょう。
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトで移動</h2>

      <p>
        下に 250 件を超えるドキュメントがあるドキュメントや、多くのドキュメントの名前を変える場合は、Firebase Admin SDK
        を使う Node.js スクリプトで同じ移動ができます。下のスクリプトは、ドキュメントとその下のすべてのサブコレクションを読み込み、それぞれを新しいパスに作成してから古いものを削除します。新しいパスは別のコレクションにあってもかまわないので、同じスクリプトでドキュメントを移動することもできます。Firestore
        に書き込めるアカウントが必要です。プロジェクトのオーナーか編集者、または Cloud Datastore ユーザーのロールです。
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
          下のスクリプトを <code>rename-document.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、
          <code>node rename-document.mjs users/alice users/alice-smith</code> を実行します。
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code>{' '}
          は、自身のフィールドはないもののサブコレクションを持つ場所（コンソールで斜体で表示される ID）も返すので、スクリプトはその下のドキュメントにも届きます。その場所自体はコピーされませんが、サブコレクションが移ると新しいパスに現れます。
        </li>
        <li>
          <code>ONE_BATCH</code>{' '}
          がオンなら、すべての作成と削除が 1 つのバッチに入ります。新しいパスにすでにドキュメントがある場合や、スクリプトが読み込んだあとに変更されたドキュメントがある場合、Firestore
          はバッチを拒否し、何も書き込まれません。
        </li>
        <li>
          1 つのバッチで運べるのは 10 MiB までです。それより大きなツリーでは <code>ONE_BATCH</code> を{' '}
          <code>false</code> にします。スクリプトは <code>BulkWriter</code>{' '}
          ですべてをコピーし、すべてのコピーが書き込めた場合にだけ古いドキュメントを削除します。これはすべてか無かではないので、実行中はそれらのドキュメントに書き込まないでください。
        </li>
        <li>
          方法 1 と同じくセキュリティ ルールは適用されません。タイムスタンプ、参照、ジオポイント、バイトはタイプを保ち、
          <code>useBigInt</code> によって 2<sup>53</sup> を超える整数も正確に保たれます。Admin SDK
          が保てないものが 1 つあります。<code>2.0</code> のように小数部のない double はただの数値として読み込まれ、整数の{' '}
          <code>2</code> として書き戻されます。
        </li>
      </ul>

      <h2 id="by-hand">3. コンソールで手作業でコピー</h2>

      <p>
        フィールドが少なくサブコレクションのないドキュメントなら、コンソールだけで足ります。互いに結びついていない 2
        回の書き込みになり、値はすべて入力し直します。
      </p>

      <ol>
        <li>ドキュメントを開き、各フィールドの名前、タイプ、値を控えます。</li>
        <li>
          同じコレクションで<strong>ドキュメントを追加（Add document）</strong>をクリックし、
          <strong>ドキュメント ID（Document ID）</strong>に新しい ID を入力して、同じフィールドを同じタイプで追加します。
          <strong>保存（Save）</strong>をクリックします。
        </li>
        <li>
          新しいドキュメントを確認してから、古いドキュメントの ⋮ メニューを開いて
          <strong>ドキュメントを削除（Delete document）</strong>をクリックします。
        </li>
      </ol>

      <p>
        入力しながらタイプに注意してください。文字列のフィールドに数値を入力すると文字列のままで、タイムスタンプはタイムスタンプのタイプで入力し直す必要があります。サブコレクションは一緒に移りません。サブコレクションはそれぞれ、同じ方法でドキュメントを
        1 件ずつコピーする必要があります。
      </p>

      <h2 id="what-changes">新しい ID で変わること</h2>

      <p>どの方法で移しても、新しい ID のドキュメントは新しいドキュメントです。そのため、次のことが起こります。</p>

      <ul>
        <li>
          <strong>作成日時。</strong>移動した各ドキュメントの作成日時と更新日時は新しくなります。
        </li>
        <li>
          <strong>参照。</strong>ほかのドキュメントにある参照フィールドは古いパスを指したままです。<code>ownerId</code>{' '}
          のように文字列で保存した ID も同じです。自分で更新してください。
        </li>
        <li>
          <strong>Cloud Functions とリスナー。</strong>移動した各ドキュメントで作成と削除のトリガーが発火し、コレクションをリッスンしているアプリには、ドキュメントが
          1 件削除されて別の 1 件が追加されたように見えます。
        </li>
        <li>
          <strong>費用。</strong>移動した各ドキュメントは、請求上 1 回の書き込みと 1
          回の削除になり、さらにそれを見つけて読み込むための読み取りがかかります。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firestore でドキュメントの名前を変更できますか？',
    answer:
      '直接はできません。Firestore には名前を変更する操作がなく、ドキュメント ID は作成後に変えられません。名前を変えるには、新しい ID で同じデータのドキュメントを作成し、古いドキュメントを削除します。Firexport の「ドキュメント ID を変更」と上の Admin SDK スクリプトは、その両方を 1 回の書き込みで行います。',
  },
  {
    question: 'ドキュメントの名前を変えると、サブコレクションも移動しますか？',
    answer:
      'サブコレクションも移した場合だけです。サブコレクションはドキュメントのデータではなくパスに属しているので、フィールドをコピーしてもサブコレクションは元の場所に残り、古いドキュメントを削除してもサブコレクションは削除されません。Firexport と上のスクリプトは、どの階層のサブコレクションもすべてドキュメントと一緒に移します。',
  },
  {
    question: 'Firestore でコレクションの名前を変更できますか？',
    answer:
      'いいえ。コレクションはその中のドキュメントによってのみ存在するので、名前を変えるには、すべてのドキュメントを新しいコレクション名に移す必要があります。コンソールも Firexport もそれを 1 回の操作では行えません。上の移動をドキュメントごとに実行するスクリプトなら行えます。',
  },
  {
    question: '古いドキュメントへの参照はどうなりますか？',
    answer:
      '古いパスを指したままですが、そのパスは移動後には存在しません。Firestore は、ほかのドキュメントにある参照フィールドや保存された ID を更新しないので、名前を変えたあとで探して更新してください。',
  },
  {
    question: 'Firestore のドキュメントの名前を変えるには、どれくらい費用がかかりますか？',
    answer:
      '移動するドキュメント 1 件につき書き込み 1 回と削除 1 回、さらにそのドキュメントとサブコレクションを見つけるための読み取りがかかります。Firexport は「移動」を押す前にその数を表示します。無料の Spark プランでは、1 日 20,000 回の書き込みと 20,000 回の削除から差し引かれます。',
  },
];
