import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore のデータを CSV にエクスポートする方法</h1>

      <p className="lead">
        Firebase コンソールは Firestore のデータを表示しますが、CSV としてダウンロードするボタンはありません。Firestore
        から CSV ファイルを取り出す実用的な方法は 3 つあります。どれが合うかは、データの量と、どれだけの準備をするかによります。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、1 つのクエリの結果だけ',
            what: 'コンソールのクエリビルダー（Query builder）で実行し、ブラウザ拡張機能でエクスポートします。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '繰り返し実行したい、または列の形を自分で決めたい',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大きなコレクションの全ドキュメント、またはすでに BigQuery を使っている',
            what: 'gcloud のマネージド エクスポートのあと、BigQuery から CSV へ。',
            anchor: 'gcloud-bigquery',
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
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストール</td>
              <td>Node.js と Google Cloud の認証情報</td>
              <td>Cloud Storage バケットと BigQuery データセット</td>
            </tr>
            <tr>
              <th scope="row">課金の有効化</th>
              <td>不要</td>
              <td>不要</td>
              <td>必要（Blaze プラン）</td>
            </tr>
            <tr>
              <th scope="row">エクスポート対象</th>
              <td>クエリビルダーのクエリ 1 つ（フィルタ・並び順・上限つき）</td>
              <td>コードがクエリしたもの</td>
              <td>コレクション全体</td>
            </tr>
            <tr>
              <th scope="row">タイムスタンプ</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery の TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">マップと配列</th>
              <td>1 つのセルに JSON</td>
              <td>1 つのセルに JSON</td>
              <td>フラット化クエリのあと、1 つのセルに JSON</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport で Firebase コンソールからエクスポート</h2>

      <p>
        Firebase コンソールの Firestore ページには、クエリを実行して結果を表に表示する
        <strong>クエリビルダー（Query builder）</strong>がありますが、それをダウンロードする手段はありません。{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、その結果の横にエクスポート
        ボタンを追加する無料の Chrome 拡張機能です。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Firestore Database</strong> を開き、<strong>パネルビュー（Panel view）</strong>から
          <strong>クエリビルダー（Query builder）</strong>に切り替えます（データタブの右上）。
        </li>
        <li>
          <strong>クエリのスコープ（Query scope）</strong>と<strong>パス（Path）</strong>でコレクションを選び、必要なら
          フィルタや上限を加えて、<strong>実行（Run）</strong>をクリックします。
        </li>
        <li>
          結果の上の<strong>エクスポート</strong>をクリックします。Firexport が結果の全ページをたどり、CSV ファイルを 1 つ
          ダウンロードします。JSON にするには、ボタンの横の <strong>⋮</strong> メニューを開いて{' '}
          <strong>JSON にエクスポート</strong>を選びます。
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Firebase コンソールの Firestore クエリビルダーと、Firexport がクエリ結果の上に追加したエクスポート ボタン"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>エクスポート ボタンはクエリビルダーの結果の上にあります。</figcaption>
      </figure>

      <p>ファイルに入るもの:</p>
      <ul>
        <li>ドキュメント ID（Document ID）の列、続いてコンソールの表に表示される順にフィールドごとの列。</li>
        <li>
          値はコンソールの表示どおりではなく、Firestore に保存されているとおりです。コンソールがすでに読み込んだデータから、
          ISO 8601 のタイムスタンプ、参照の完全なパス、ジオポイント、切り詰められていないマップと配列を復元します。
        </li>
      </ul>

      <p>
        サービス アカウント キーも課金の設定も不要です。すでにサインインしているコンソールのセッションで動き、ファイルは
        ブラウザの中で作られます。一度に 1 つのクエリをエクスポートするので、サブコレクションはコレクション グループとして
        クエリしたときだけ含まれます。Chrome とその他の Chromium ベースのブラウザで動きます。Firexport は有効なプロジェクト
        1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <InstallCta slug={guide.slug}>
        スクリプトもサービス アカウント キーもなしで、次の Firestore クエリをコンソールからエクスポートしましょう。
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトでエクスポート</h2>

      <p>
        拡張機能を使いたくない場合や、エクスポートをスケジュールで実行する必要がある場合は、Firebase Admin SDK を使う短い
        Node.js スクリプトで済みます。Firestore を読めるアカウントが必要です。プロジェクトのオーナーか編集者、または Cloud
        Datastore 閲覧者のロールです。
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
          下のスクリプトを <code>export-to-csv.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、{' '}
          <code>node export-to-csv.mjs users</code> を実行します。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          すべての親をまたいでサブコレクションをエクスポートするには、<code>db.collection</code> を{' '}
          <code>db.collectionGroup</code> に変えます。
        </li>
        <li>
          このスクリプトはファイルを書く前に全行をメモリに保持します。数百万ドキュメントなら方法 3 を使ってください。
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. gcloud と BigQuery でエクスポート</h2>

      <p>
        Firestore のマネージド エクスポートは、CSV ではなく Firestore 独自の形式のバックアップを Cloud Storage に
        書き出します。BigQuery はその形式を読み込んで CSV を書き出せます。大きなコレクション向けの道ですが、課金の有効化
        （Blaze プラン）と、エクスポートを実行してバケットに書き込む権限が必要です。必要なロールは Google の
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=ja" target="_blank" rel="noopener noreferrer">
          エクスポートとインポートのドキュメント
        </a>
        にあります。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery はネストした列を CSV に書けませんが、Firestore のエクスポートから読み込んだ表には必ず 1 つあります。
        ドキュメント ID を持つ <code>__key__</code> です。そこで先にクエリでマップと配列を JSON テキストにしたフラットな
        コピーを作り、それを抽出します。
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery はファイル 1 つに最大 1 GB を書きます。それより大きい場合は{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code> のようなワイルドカードを使います。
        </li>
        <li>
          エクスポートはドキュメントごとに 1 回の読み取りとして課金されます。終わったら、Cloud Storage を使い続けないよう
          エクスポート フォルダを削除してください。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase コンソールから Firestore のデータを CSV にエクスポートできますか？',
    answer:
      'いいえ。Firebase コンソールの Firestore ページにダウンロード ボタンはありません。マネージド エクスポート（Google Cloud コンソールのインポート/エクスポート ページ、または gcloud firestore export）は、Firestore 独自の形式のバックアップを Cloud Storage に書き出します。データの復元のためのもので、スプレッドシートで開くためのものではありません。',
  },
  {
    question: 'Firestore のデータのエクスポートには費用がかかりますか？',
    answer:
      'どの方法でもエクスポートする各ドキュメントを少なくとも 1 回読み取り、Firestore はそれをドキュメントの読み取りとして課金します。1 日の無料枠の範囲内なら費用はかかりません。マネージド エクスポートはさらにプロジェクトで課金が有効である必要があり、そのファイルは削除するまで Cloud Storage を使います。',
  },
  {
    question: 'サブコレクションはどうエクスポートしますか？',
    answer:
      'コレクション グループとしてクエリします。コンソールでは、クエリビルダーのクエリのスコープ（Query scope）でコレクション グループ（Collection group）を選びます。スクリプトでは db.collection() の代わりに db.collectionGroup() を使います。gcloud では、サブコレクションの ID を --collection-ids に渡します。',
  },
  {
    question: '代わりに JSON にエクスポートできますか？',
    answer:
      'はい。Firexport のエクスポート メニューに JSON にエクスポートがあります。スクリプトなら CSV の代わりに JSON.stringify(rows) を書けます。BigQuery からは bq extract --destination_format=NEWLINE_DELIMITED_JSON でマップと配列をネストしたまま出せます。',
  },
];
