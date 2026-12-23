import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>Firestore のデータを JSON にエクスポートする方法</h1>

      <p className="lead">
        Realtime Database には Firebase コンソールに「JSON をエクスポート」ボタンがありますが、Firestore にはありません。
        Firestore のドキュメントを JSON として取り出す実用的な方法は 3 つあり、1 つのクエリの結果から、サブコレクションを含む
        コレクション全体まで扱えます。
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
            when: 'サブコレクションを含むコレクション、または繰り返し実行するエクスポート',
            what: '短い Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大きなコレクションの全ドキュメント、またはすでに BigQuery を使っている',
            what: 'gcloud のマネージド エクスポートのあと、BigQuery から JSON へ。',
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
              <th scope="row">ファイル</th>
              <td>JSON 配列 1 つ</td>
              <td>JSON 配列 1 つ</td>
              <td>改行区切りの JSON。1 行に 1 ドキュメント</td>
            </tr>
            <tr>
              <th scope="row">サブコレクション</th>
              <td>別途、コレクション グループのクエリとして</td>
              <td>各ドキュメントの下にネスト（任意）</td>
              <td>別途、コレクション ID ごとに 1 テーブル</td>
            </tr>
            <tr>
              <th scope="row">タイムスタンプ</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery のタイムスタンプ文字列</td>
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
          <strong>エクスポート</strong> ボタンの横の <strong>⋮</strong> メニューを開き、<strong>JSON にエクスポート</strong>
          を選びます。Firexport が結果の全ページをたどり、JSON ファイルを 1 つダウンロードします（エクスポート ボタン自体は
          CSV を保存します）。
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
        <figcaption>エクスポート ボタンとその ⋮ メニューは、クエリビルダーの結果の上にあります。</figcaption>
      </figure>

      <p>
        ファイルはドキュメントごとに 1 つのオブジェクトを持つ JSON 配列 1 つです。<code>Document ID</code> キーのあとに
        ドキュメントのフィールドが続きます。数値・ブール値・null は JSON の型のまま、マップと配列はネストしたまま、コンソールが
        「…」で切ったものも完全な形で出ます。コンソールがテキストとしてしか表示しないタイムスタンプ・ジオポイント・参照は、
        コンソールがすでに読み込んだデータから復元されます:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        サービス アカウント キーも課金の設定も不要です。すでにサインインしているコンソールのセッションで動き、ファイルは
        ブラウザの中で作られます。Chrome とその他の Chromium ベースのブラウザで動きます。Firexport は有効なプロジェクト
        1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <InstallCta slug={guide.slug}>
        スクリプトもサービス アカウント キーもなしで、次の Firestore クエリをコンソールから JSON にエクスポートしましょう。
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトでエクスポート</h2>

      <p>
        Firebase Admin SDK を使う短い Node.js スクリプトはコレクション全体をエクスポートでき、ほかの 2 つの方法にはできない
        サブコレクションへの下降もできます。Firestore を読めるアカウントが必要です。プロジェクトのオーナーか編集者、
        または Cloud Datastore 閲覧者のロールです。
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
          下のスクリプトを <code>export-to-json.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、{' '}
          <code>node export-to-json.mjs users</code> を実行します。各ドキュメントのサブコレクションも含めるには{' '}
          <code>--subcollections</code> を付けます。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>--subcollections</code> を付けると、サブコレクションを持つ各ドキュメントに、それらを収めた{' '}
          <code>__collections__</code> キーが付き、深さのぶんだけネストします。見つけるのにドキュメントごとに 1 回余分な
          リクエストがかかるので、大きなコレクションでは時間がかかります。
        </li>
        <li>
          それ自体が存在しないドキュメント（コンソールが ID を斜体で表示するもの）の下のサブコレクションには、親の
          コレクションからは届きません。そういうものはコレクション グループでエクスポートしてください。
        </li>
        <li>
          このスクリプトはファイルを書く前にすべてをメモリに保持します。数百万ドキュメントなら方法 3 を使ってください。
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. gcloud と BigQuery でエクスポート</h2>

      <p>
        Firestore のマネージド エクスポートは、JSON ではなく Firestore 独自の形式のバックアップを Cloud Storage に
        書き出します。BigQuery はその形式を読み込んで JSON として書き戻せます。大きなコレクション向けの道ですが、課金の
        有効化（Blaze プラン）と、エクスポートを実行してバケットに書き込む権限が必要です。必要なロールは Google の
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=ja" target="_blank" rel="noopener noreferrer">
          エクスポートとインポートのドキュメント
        </a>
        にあります。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          ファイルは改行区切りの JSON です。1 つの配列ではなく、1 行に 1 ドキュメントです。配列にするには{' '}
          <code>jq -s . users.json &gt; users-array.json</code> を実行します。
        </li>
        <li>
          マップと配列はネストしたままです。各行にはエクスポート由来の <code>__key__</code> オブジェクトもあり、そこに
          ドキュメント ID が入っています。
        </li>
        <li>
          BigQuery はファイル 1 つに最大 1 GB を書きます。それより大きい場合は{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code> のようなワイルドカードを使います。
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
    question: 'Firebase コンソールから Firestore のデータを JSON にエクスポートできますか？',
    answer:
      'いいえ。Realtime Database にはデータビューアのメニューに「JSON をエクスポート」がありますが、Firestore のデータタブにダウンロードはありません。マネージド エクスポート（Google Cloud コンソールのインポート/エクスポート ページ、または gcloud firestore export）は、JSON ではなく Firestore 独自の形式のバックアップを Cloud Storage に書き出します。',
  },
  {
    question: 'Firestore の REST API はなぜ {"stringValue": "..."} のような値を返すのですか？',
    answer:
      'REST API はすべてのフィールドを stringValue、integerValue、timestampValue、mapValue などの型で包みます。JSON ではありますが、ドキュメントの形ではありません。Admin SDK（方法 2）がその型を外してくれます。',
  },
  {
    question: 'JSON を Firestore に戻せますか？',
    answer:
      '直接は戻せません。gcloud firestore import はマネージド エクスポートしか読まず、これらの JSON ファイルはどれもそれではありません。JSON ファイルを読み込むには、スクリプトで書き戻します（大きなバッチは Admin SDK の BulkWriter が扱います）。データの復元が目的なら、JSON ではなくマネージド エクスポートとインポートを使ってください。',
  },
  {
    question: 'Firestore のデータのエクスポートには費用がかかりますか？',
    answer:
      'どの方法でもエクスポートする各ドキュメントを少なくとも 1 回読み取り、Firestore はそれをドキュメントの読み取りとして課金します。1 日の無料枠の範囲内なら費用はかかりません。マネージド エクスポートはさらにプロジェクトで課金が有効である必要があり、そのファイルは削除するまで Cloud Storage を使います。',
  },
];
