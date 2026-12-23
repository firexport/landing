import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English). Firexport's own UI names follow the extension's translation (firexport's
// utils/i18n/messages/ja.ts: `export`, `rulesExport`, `indexesExport` …).
export default function Body() {
  return (
    <>
      <h1>Firestore のセキュリティ ルールとインデックスをエクスポートする方法</h1>

      <p className="lead">
        Firebase コンソールは Firestore のセキュリティ ルールをエディタに、インデックスを表に表示しますが、どちらもファイルとして保存するボタンはありません。Firebase
        CLI がデプロイするファイルは <code>firestore.rules</code> と <code>firestore.indexes.json</code> です。これらを取り出す方法は 3
        つあります。どれが合うかは、プロジェクト フォルダからデプロイしているかどうかと、ルールのどのバージョンが必要かによります。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'CLI を使わずに、コンソールからルールやインデックスをファイルにしたい',
            what: 'ルール（Rules）タブとインデックス（Indexes）タブから、ブラウザ拡張機能でエクスポートします。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: 'firebase deploy でデプロイするプロジェクト フォルダ',
            what: 'firebase init firestore、または firebase firestore:indexes。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: 'ルールだけを、一度きり',
            what: 'ルール（Rules）タブからコピーします。',
            anchor: 'copy-rules',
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
              <th>3. コンソールからコピー</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備</th>
              <td>Chrome 拡張機能をインストール</td>
              <td>Node.js と Firebase CLI</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">ルール</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>ファイルに貼り付ける</td>
            </tr>
            <tr>
              <th scope="row">過去のバージョンと下書き</th>
              <td>はい（エディタに表示されているもの）</td>
              <td>いいえ（最後に公開されたルール）</td>
              <td>はい</td>
            </tr>
            <tr>
              <th scope="row">インデックス</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>いいえ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport で Firebase コンソールからエクスポート</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、Firestore のルール（Rules）タブとインデックス（Indexes）タブに
        <strong>エクスポート</strong> ボタンを追加する無料の Chrome 拡張機能です。サインインは不要で、データベースからは何も読み取りません。Firexport
        は、コンソールがすでに表示しているものを保存します。有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <h3 id="rules">セキュリティ ルール</h3>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Firestore Database</strong> &gt; <strong>ルール（Rules）</strong>を開きます。
        </li>
        <li>
          過去のバージョンをエクスポートするには、左の一覧でそのバージョンを選びます。エディタ上でまだ公開していない変更は、現在の状態のままエクスポートされます。
        </li>
        <li>
          エディタの上のバーの右端にある<strong>エクスポート</strong>をクリックします。Firexport がエディタのテキストを{' '}
          <code>firestore.rules</code> として保存します。
        </li>
      </ol>

      <p>
        ファイルの中身は、コメントや空行も含めて、エディタの内容とバイト単位でまったく同じです。
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="Firebase コンソールの Firestore のルール（Rules）タブ。左に過去のバージョンが並び、ルール エディタの上に Firexport が追加したエクスポート ボタンがある"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>エクスポート ボタンはエディタの上にあり、左で選んだバージョンを保存します。</figcaption>
      </figure>

      <h3 id="indexes">インデックス</h3>

      <ol>
        <li>
          <strong>Firestore Database</strong> &gt; <strong>インデックス（Indexes）</strong>を開きます。
        </li>
        <li>
          <strong>インデックスを追加（Add index）</strong>の横にある<strong>エクスポート</strong>をクリックします。
        </li>
      </ol>

      <ul>
        <li>
          Firexport は <code>firestore.indexes.json</code>{' '}
          を保存します。どちらの表を表示していても、複合インデックスとフィールドのオーバーライドをまとめて、
          <code>firebase firestore:indexes</code> が出力する形式で書き出します。名前付きデータベースでは、ファイル名は{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code> になります。
        </li>
        <li>
          CLI のファイルとの違いが 1 つあります。TTL ポリシーがあり、インデックスの除外がないフィールドは含まれません。コンソールがそうしたフィールドを読み込まないためです。
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Firebase コンソールの Firestore のインデックス（Indexes）タブ。複合インデックスが並び、インデックスを追加（Add index）の横に Firexport が追加したエクスポート ボタンがある"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>
          エクスポート ボタンはインデックスを追加（Add index）の横にあります。表のページをめくっても、データベースからは何も読み取りません。
        </figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Firebase CLI をインストールせずに、Firestore のルールとインデックスをコンソールからエクスポートしましょう。
      </InstallCta>

      <h2 id="firebase-cli">2. Firebase CLI でダウンロード</h2>

      <p>
        Firebase CLI は、フォルダに Firestore を設定するときに両方のファイルを書き出します。<code>firebase init firestore</code>{' '}
        が、プロジェクトにデプロイされているルールとインデックスをダウンロードします。インデックスだけなら、
        <code>firebase firestore:indexes</code> が <code>firestore.indexes.json</code> を出力します。どちらも無料で、Node.js
        が必要です。
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> はプロジェクトとファイル名を尋ね、それらのファイルを指す <code>firebase.json</code>{' '}
          を書き出します。ダウンロードされるのは最後に公開されたルールで、過去のバージョンや未公開の下書きではありません。
        </li>
        <li>
          <code>(default)</code> 以外のデータベースでは、<code>firestore:indexes</code> に <code>--database &lt;id&gt;</code>{' '}
          を付けます。<code>init</code> はどのデータベースを設定するかを尋ねますが、ルールはデータベース名を指定せずに取得するので、
          <code>firestore.rules</code> が意図したデータベースのものか確認してください。
        </li>
      </ul>

      <h2 id="copy-rules">3. コンソールからルールをコピー</h2>

      <p>
        現在のルールを一度取り出すだけなら、コンソールで足ります。<strong>Firestore Database</strong> &gt;{' '}
        <strong>ルール（Rules）</strong>を開き、エディタ内をクリックして Ctrl+A（Mac では ⌘A）ですべて選択してコピーし、
        <code>firestore.rules</code> という名前のファイルに貼り付けます。過去のバージョンをコピーするには、先に左でそのバージョンを選びます。
      </p>

      <p>
        インデックスにはこうした近道がありません。インデックス（Indexes）タブはテキストではなく表なので、ファイルにするには各インデックスを{' '}
        <code>firestore.indexes.json</code> に手で書き込むことになります。
      </p>

      <h2 id="deploy">ファイルをデプロイし直す</h2>

      <p>
        どちらのファイルも、それらの名前を記した <code>firebase.json</code>（<code>firebase init firestore</code>{' '}
        が書き出すもの）と同じフォルダに置きます:
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        そのあと <code>firebase deploy --only firestore</code> を実行します。片方だけなら <code>firestore:rules</code> か{' '}
        <code>firestore:indexes</code> にします。
      </p>

      <ul>
        <li>
          ファイルにないインデックスがプロジェクトにある場合、CLI はそれらを表示し、削除する前に確認します。<code>--force</code>{' '}
          を付けると確認せずに削除します。ファイルにない TTL ポリシーは削除されません。
        </li>
        <li>
          同じルールとインデックスを別のプロジェクトに、たとえば本番からステージングにデプロイするには、<code>--project</code>{' '}
          を付けます。
        </li>
        <li>デプロイしたルールはすべてのクライアントにすぐ適用されるので、変更はまず Firestore エミュレータで試してください。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase コンソールから Firestore のセキュリティ ルールをダウンロードできますか？',
    answer:
      'ボタンではできません。ルール（Rules）タブはルールをエディタに表示するので、そこからコピーできます。firebase init firestore はルールを firestore.rules にダウンロードし、Firexport のようなブラウザ拡張機能は、ルールを firestore.rules として保存するエクスポート ボタンを追加します。',
  },
  {
    question: 'Firestore のインデックスを firestore.indexes.json にエクスポートするには、どうすればよいですか？',
    answer:
      'Firebase CLI で firebase firestore:indexes > firestore.indexes.json を実行するか、Firexport でインデックス（Indexes）タブからファイルをエクスポートします。どちらも、複合インデックスとフィールドのオーバーライドを firebase deploy が読み込む形式で書き出します。',
  },
  {
    question: 'Firestore のインデックスを別のプロジェクトにどうコピーしますか？',
    answer:
      '元のプロジェクトから firestore.indexes.json をエクスポートし、もう一方のプロジェクトの ID を指定して firebase deploy --only firestore:indexes --project を実行します。新しいインデックスはバックグラウンドで作成され、それを必要とするクエリは、インデックスが有効（Enabled）と表示されるまで失敗します。',
  },
  {
    question: 'Firestore のルールの過去のバージョンを取得できますか？',
    answer:
      'はい、コンソールから取得できます。ルール（Rules）タブの左に過去のバージョンが並んでいるので、1 つを選んで表示し、コピーするか Firexport でエクスポートします。firebase init firestore がダウンロードするのは、最後に公開されたルールだけです。',
  },
  {
    question: 'ルールやインデックスをエクスポートすると、Firestore の読み取りが発生しますか？',
    answer:
      'いいえ。ルールとインデックスの定義はドキュメントではないので、コンソール、CLI、Firexport のどれで保存しても、データベースからは何も読み取りません。',
  },
];
