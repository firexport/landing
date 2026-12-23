import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>CSV と JSON を Firestore にインポートする方法</h1>

      <p className="lead">
        Firebase コンソールで Firestore にドキュメントを入れる手段は、1 件ずつ追加する
        <strong>ドキュメントを追加（Add document）</strong>だけで、ファイルを読み込むボタンはありません。Google 自身のインポートである{' '}
        <code>gcloud firestore import</code> が読むのは Firestore 独自のエクスポート ファイルだけで、CSV や JSON
        は読めません。ファイルをコレクションに入れる方法は 3 つあります。どれが合うかは、ファイルの大きさと、ファイルがどこから来たかによります。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、CSV か JSON のファイルを 1 つのコレクションに入れたい',
            what: 'コンソールのパネルビュー（Panel view）からブラウザ拡張機能でインポートします。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: 'とても大きなファイル、スケジュールで実行するジョブ、または独自の変換',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '別のプロジェクトやバックアップからデータベース全体を移したい',
            what: 'gcloud のマネージド エクスポートとインポート（CSV や JSON は読みません）。',
            anchor: 'gcloud-import',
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
              <th>3. gcloud のマネージド インポート</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストールし、Google アカウントを接続</td>
              <td>Node.js と Google Cloud の認証情報</td>
              <td>Cloud Storage バケットと gcloud</td>
            </tr>
            <tr>
              <th scope="row">読み込めるもの</th>
              <td>CSV、JSON、JSON Lines、または貼り付けたテキスト</td>
              <td>CSV、JSON、JSON Lines（コードが読むもの）</td>
              <td>Firestore 独自のエクスポート ファイルだけ</td>
            </tr>
            <tr>
              <th scope="row">フィールドのタイプ</th>
              <td>フィールドごとに、プレビューを見ながら選ぶ</td>
              <td>コードが変換するもの</td>
              <td>エクスポートのまま</td>
            </tr>
            <tr>
              <th scope="row">既存のドキュメント</th>
              <td>そのままにする、置き換える、統合する</td>
              <td>create、set、merge</td>
              <td>上書きされる</td>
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

      <h2 id="firebase-console">1. Firexport で Firebase コンソールからインポート</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、Firestore のパネルビュー（Panel
        view）で、各コレクションの<strong>ドキュメントを追加（Add document）</strong>の行の右端にインポート アイコンを追加する無料の
        Chrome 拡張機能です。接続した Google アカウントで書き込むので、サービス アカウント キーもコードの準備も不要です。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Firestore Database</strong> &gt; <strong>データ（Data）</strong>を
          <strong>パネルビュー（Panel view）</strong>で開き、インポート先のコレクションをクリックします。
        </li>
        <li>
          <strong>ドキュメントを追加（Add document）</strong>の行の右端にあるインポート アイコンをクリックします。
        </li>
        <li>
          CSV、JSON、JSON Lines のファイルを選ぶかドロップします。または<strong>テキストを貼り付け</strong>に切り替えて、
          <strong>読み込む</strong>をクリックします。
        </li>
        <li>
          各フィールドのタイプと、ドキュメント ID をどこから取るかを確認し、ドキュメントがすでにある場合の動作を選びます。
        </li>
        <li>
          初回は、ウィンドウから <strong>Google アカウントを接続</strong>するよう求められます。プロジェクトに書き込めるアカウントを選び、Google
          のウィンドウでアクセスを許可します。そのあと<strong>インポート</strong>をクリックします。
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="Firebase コンソールの Firestore のパネルビュー（Panel view）と、Firexport がドキュメントを追加（Add document）の行の端に追加したインポート アイコン"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>インポート アイコンは、データを入れたいコレクションのドキュメントを追加（Add document）の右端にあります。</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="CSV を読み込んだあとのインポート ウィンドウ。ドキュメント 3 件、フィールド 8 個と、フィールドごとに選んだタイプが表示されている"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>各列は、提案されたタイプつきのフィールドになります。Document ID 列はドキュメント ID になります。</figcaption>
      </figure>

      <h3 id="field-types">フィールドのタイプとドキュメント ID</h3>

      <ul>
        <li>
          CSV のセルはテキストで、JSON にはタイムスタンプも参照もありません。そこで Firexport は、各フィールドの値からタイプを提案します。文字列、整数、数値
          (double)、ブール値、タイムスタンプ、参照、ジオポイント、バイト (base64)、またはインポートしない、のいずれかです。提案するのはすべての値が合うときだけで、どれも変更できます。
        </li>
        <li>
          タイムスタンプは ISO 8601（<code>2026-10-01T09:30:00Z</code>）、ブラウザのタイムゾーンでの{' '}
          <code>2026-10-01 09:30:00</code>、またはミリ秒で書けます。参照は <code>users/u1</code>{' '}
          のようなパスで書けます。マップと配列の中の値は JSON のタイプのままなので、ネストしたデータは JSON に入れてください。CSV
          の列は常に最上位のフィールド 1 つになります。
        </li>
        <li>
          ドキュメント ID は、選んだ列、JSON オブジェクトのキー、または新しいランダム ID から取ります。<code>Document ID</code>{' '}
          列は自動で選ばれるので、Firexport でエクスポートしたファイルはそのままインポートできます。<code>/users/u1</code>{' '}
          のようにパスで書かれた ID は最後の区切りを使います。
        </li>
        <li>
          プレビューには、最初のドキュメントが書き込まれるとおりの形で、各値のタイプとともに表示されます。タイプに合わない値や重複した
          ID など、書き込めない行は一覧に表示され、何かを送る前に除外されます。
        </li>
      </ul>

      <h3 id="existing-documents">ドキュメントがすでにある場合</h3>

      <p>
        デフォルトの<strong>そのままにする</strong>は、新しいドキュメントだけを作成します。ID がすでにある行は失敗し、一覧に表示されます。
        <strong>置き換える</strong>では、ドキュメントはファイルにあるフィールドだけになります。<strong>統合する</strong>は、ファイルのフィールドをマップの中まで書き込み、ドキュメントのほかのフィールドは残します。新しいランダム
        ID が既存のドキュメントと重なることはありません。
      </p>

      <figure>
        <img
          src={importRun}
          alt="既存のドキュメントに対する 3 つの選択肢、最初のドキュメントのタイプつきプレビュー、「ドキュメント 3 件をインポート」ボタン"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>開始する前に、ドキュメントの書き込み先がウィンドウに表示されます。</figcaption>
      </figure>

      <p>
        ドキュメント 1 件が Firestore の書き込み 1 回で、プロジェクトに課金されます。Firexport は毎秒最大 500
        回の書き込みを送り、一時的な理由で失敗した書き込みは再試行します。すべての行を書き込むと、ウィンドウは短い通知を出して閉じます。失敗した行があれば一覧にし、CSV
        のレポートを用意し、再開もできます。書き込みは接続したアカウントの権限で行われるので、セキュリティ
        ルールは適用されません。ファイルはブラウザから直接 Google に送られ、私たちには一切送られません。ファイルと貼り付けたテキストは
        100 MB まで扱えます。
      </p>

      <InstallCta slug={guide.slug}>
        スクリプトもサービス アカウント キーもなしで、CSV や JSON のファイルをコンソールから Firestore にインポートしましょう。
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトでインポート</h2>

      <p>
        100 MB を超えるファイル、スケジュールで実行するインポート、独自の変換には、Firebase Admin SDK を使う Node.js
        スクリプトで行を直接書き込みます。下のスクリプトは、ヘッダー行つきの CSV、JSON 配列、ドキュメント ID をキーにした JSON
        オブジェクト、または JSON Lines を読み込み、1 行につき 1 つのドキュメントを書き込みます。Firestore
        に書き込めるアカウントが必要です。プロジェクトのオーナーか編集者、または Cloud Datastore ユーザーのロールです。
      </p>

      <ol>
        <li>
          SDK と CSV パーサーをインストール: <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          ローカルの認証情報でサインイン: <code>gcloud auth application-default login</code>。サーバーでは代わりに{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> でサービス アカウント キーを指定します。
        </li>
        <li>
          下のスクリプトを <code>import-to-firestore.mjs</code> として保存し、<code>your-project-id</code> を置き換え、
          <code>TYPES</code> を自分のフィールドに合わせて、<code>node import-to-firestore.mjs orders.csv orders</code>{' '}
          を実行します。
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          CSV のセルはテキストです。スクリプトは <code>TYPES</code>{' '}
          にあるフィールドだけを変換し、残りは文字列のままにします。空のセルはフィールドなしになります。JSON
          の値はタイプを保ち、マップと配列はそのまま書き込まれます。ただし、配列の中に直接ある配列は例外で、Firestore が受け付けません。
        </li>
        <li>
          何かを書き込む前にすべての行を変換するので、不正な値があると、インポートを途中まで残すのではなく、その行とフィールドを示してスクリプトが止まります。
        </li>
        <li>
          <code>MODE</code> が <code>&apos;create&apos;</code>{' '}
          なら、既存のドキュメントには手を付けず、その行は失敗として一覧に出ます。<code>&apos;set&apos;</code>{' '}
          は置き換え、<code>&apos;merge&apos;</code> はファイルのフィールドを追加します。ID のない行は実行のたびに新しいランダム ID
          になるので、スクリプトを 2 回実行するとそれらの行は重複します。
        </li>
        <li>
          <code>BulkWriter</code> は書き込みをまとめ、毎秒 500 回から始めて Firestore の 500/50/5
          ルールが許す範囲で増やし、一時的な理由で失敗した書き込みを再試行します。コレクションには{' '}
          <code>users/u1/orders</code> のようなサブコレクションのパスも指定できます。方法 1 と同じくセキュリティ
          ルールは適用されず、ドキュメント 1 件が書き込み 1 回です。
        </li>
      </ul>

      <h2 id="gcloud-import">3. gcloud のマネージド インポートでデータベース全体をコピー</h2>

      <p>
        <code>gcloud firestore import</code>（Google Cloud コンソールの Firestore のインポート/エクスポート
        ページにもあります）は、Firestore のマネージド インポートです。読むのは <code>gcloud firestore export</code>{' '}
        が Cloud Storage バケットに書き出した Firestore 独自の形式のものだけで、CSV や JSON
        は読みません。バックアップの復元や、別のプロジェクトやデータベースへコレクションをタイプを保ったままコピーするのに使います。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>課金の有効化（Blaze プラン）が必要です。インポートはドキュメントごとに 1 回の書き込みです。</li>
        <li>
          インポートは同じ ID のドキュメントを上書きし、ほかのドキュメントはそのまま残します。Cloud Functions
          はトリガーされません。
        </li>
        <li>
          アカウントには、オーナー、Cloud Datastore オーナー、または Cloud Datastore インポート / エクスポート管理者のロールが必要です。別のプロジェクトのバケットからインポートするには、インポート先プロジェクトの
          Firestore サービス エージェントである{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code> に、そのバケットへのアクセス権が必要です。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase コンソールから CSV や JSON のファイルを Firestore にインポートできますか？',
    answer:
      'いいえ。Firestore のデータタブではドキュメントを追加（Add document）でドキュメントを 1 件ずつ追加するだけで、gcloud firestore import は Firestore 独自のエクスポート ファイルしか読みません。CSV や JSON のファイルを読み込むには、Admin SDK スクリプトか、コンソールにインポートを追加する Firexport のようなブラウザ拡張機能が必要です。',
  },
  {
    question: 'JSON ファイルを Firestore にどうインポートしますか？',
    answer:
      'ドキュメントごとに 1 つのオブジェクトを持つ JSON 配列か、ドキュメント ID をキーにしたオブジェクトを使います。Firexport では、コレクションのドキュメントを追加（Add document）の行にあるインポート アイコンをクリックしてファイルを選びます。マップと配列は JSON のタイプのままです。Admin SDK では、上のスクリプトのように、ファイルを読み込んで各オブジェクトを BulkWriter で書き込みます。',
  },
  {
    question: 'タイムスタンプや参照はどうインポートされますか？',
    answer:
      'CSV と JSON は Firestore のタイプを持てないので、ファイルの中のタイムスタンプは、何かが変換するまでただのテキストです。Firexport は、フィールドのタイプをタイムスタンプ、参照、ジオポイントにすると変換します。スクリプトでは、たとえば Timestamp.fromDate(new Date(value)) や db.doc(path) で自分で変換します。',
  },
  {
    question: 'インポートにセキュリティ ルールは適用されますか？',
    answer:
      'いいえ。Firexport のインポート、Admin SDK、gcloud はどれもアカウントの IAM 権限で書き込み、セキュリティ ルールが適用されるのはクライアント SDK だけです。インポートする前に、データとアカウントを確認してください。',
  },
  {
    question: 'Firestore へのインポートにはどれくらい費用がかかりますか？',
    answer:
      'どの方法でも、インポートするドキュメント 1 件が書き込み 1 回です。無料の Spark プランでは 1 日 20,000 回の書き込みから差し引かれ、それを超えた書き込みは割り当てがリセットされるまで失敗します。Blaze プランでは、無料枠を超えた書き込みはデータベースのロケーションの料金で課金されます。',
  },
];
