import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// Japanese. Console controls are named in Japanese with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>本番の Firestore データをエミュレータにインポートする方法</h1>

      <p className="lead">
        Firestore エミュレータは空の状態で起動し、停止するとすべて忘れます。Firebase
        のドキュメントにあるのはエミュレータ自身のデータの保存と読み込みで、本番データを入れる方法はありません。方法は 3 つあります。データを一度読み込んでフォルダに保存すれば、エミュレータは毎回そのデータで起動します。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 と 3 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'コレクションのサンプルを、どのプランでも',
            what: 'ブラウザ拡張機能でコンソールから JSON にエクスポートし、短いスクリプトでエミュレータに書き込みます。',
            anchor: 'firexport-json',
            method: '方法 1',
          },
          {
            when: 'サブコレクションを含むコレクションを、すべてのタイプを正確に',
            what: '本番を読み取ってエミュレータに書き込む Admin SDK スクリプト。',
            anchor: 'admin-sdk-copy',
            method: '方法 2',
          },
          {
            when: 'データベース全体を、Blaze プランで',
            what: 'マネージド エクスポートをダウンロードし、--import で起動。',
            anchor: 'managed-export',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport の JSON + シード スクリプト</th>
              <th>2. Admin SDK でコピー</th>
              <th>3. マネージド エクスポート + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">得られるもの</th>
              <td>1 つのクエリの結果</td>
              <td>指定したコレクションと、そのサブコレクション</td>
              <td>データベース全体</td>
            </tr>
            <tr>
              <th scope="row">フィールドのタイプ</th>
              <td>数値、マップ、配列はそのまま。タイムスタンプ、ジオポイント、参照はスクリプトが変換</td>
              <td>すべてそのまま</td>
              <td>すべてそのまま</td>
            </tr>
            <tr>
              <th scope="row">課金の有効化</th>
              <td>不要</td>
              <td>不要</td>
              <td>必要（Blaze プラン）</td>
            </tr>
            <tr>
              <th scope="row">課金される読み取り</th>
              <td>結果のドキュメント 1 件につき約 1 回</td>
              <td>ドキュメント 1 件につき 2 回（ドキュメントの読み取りと、サブコレクションの一覧）</td>
              <td>ドキュメント 1 件につき 1 回と、バケットのストレージ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        3 つとも Firebase CLI と Java 21 以降が必要です。firebase-tools 15 は「firebase-tools no longer supports Java
        version before 21」で止まります。エミュレータへの書き込みは無料ですが、本番の読み取りには費用がかかります。
      </p>

      <h2 id="firexport-json">1. Firexport で JSON をエクスポートし、エミュレータに投入</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> は、Firebase コンソールの Firestore
        のクエリビルダー（Query builder）にエクスポート ボタンを追加する無料の Chrome 拡張機能です。本番のサンプルを JSON
        としてエクスポートし、短い Admin SDK スクリプトでエミュレータに書き込みます。課金もサービス アカウント キーも不要です。
        Firexport は有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome ウェブストアから Firexport</a> をインストールします。
        </li>
        <li>
          Firebase コンソールで <strong>Firestore Database</strong> を開き、<strong>クエリビルダー（Query builder）</strong>
          に切り替えてコレクションを選び、欲しいサンプルに合わせて上限やフィルタを加えて、<strong>実行（Run）</strong>をクリックします。
        </li>
        <li>
          <strong>エクスポート</strong>の横の <strong>⋮</strong> メニューを開き、<strong>JSON にエクスポート</strong>を選びます。
        </li>
        <li>
          エミュレータを起動: <code>{START_EMULATOR}</code>
        </li>
        <li>
          <code>npm install firebase-admin</code> を実行し、下のスクリプトを <code>seed-emulator.mjs</code> として保存して、
          <code>your-project-id</code> をエミュレータのプロジェクト ID に、<code>TYPES</code>{' '}
          を自分のフィールドに合わせて書き換え、<code>node seed-emulator.mjs orders.json orders</code> を実行します。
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
        <figcaption>「JSON にエクスポート」は、エクスポート ボタンの横の ⋮ メニューにあります。</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          スクリプトはクライアントを作る前に <code>FIRESTORE_EMULATOR_HOST</code>{' '}
          を設定するので、書き込み先は必ずエミュレータです。エミュレータでも Admin SDK の書き込みにはセキュリティ
          ルールが適用されず、もう一度実行すると同じ ID が上書きされます。
        </li>
        <li>
          JSON は数値、ブール値、null、マップ、配列を保ちます。タイムスタンプ、ジオポイント、参照はテキストとして届くので、それらのフィールドを{' '}
          <code>TYPES</code> に書いてください（<code>settings.updatedAt</code> はマップの中を指します）。書かないと文字列のままです。
        </li>
        <li>
          Firexport はそれらの値を完全な形で書き出します。タイムスタンプは ISO 8601、参照は完全なパス、ジオポイントは緯度と経度です。
        </li>
        <li>
          サブコレクションの場合は、コレクション グループとしてクエリを実行し、メニューの<strong>設定</strong>で
          <strong>ドキュメント パスを含める</strong>をオンにします。各行に <code>Document Path</code>{' '}
          が付き、スクリプトは各ドキュメントをそのパスに書き込むので、コレクションの引数は省略できます。
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        本番のサンプルをコンソールから JSON にエクスポートして、エミュレータに投入しましょう。
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Admin SDK スクリプトで本番からコピー</h2>

      <p>
        このスクリプトは、指定したコレクションを自分の認証情報で本番から読み取り、各ドキュメントをサブコレクションも含めてエミュレータの同じパスに書き込みます。値はタイムスタンプ、ジオポイント、バイト、参照まで
        Firestore のタイプを保ちます。アカウントには読み取り権限が必要です。オーナー、編集者、または Cloud Datastore 閲覧者のロールです。
      </p>

      <ol>
        <li>
          SDK をインストール: <code>npm install firebase-admin</code>
        </li>
        <li>
          ローカルの認証情報でサインイン: <code>gcloud auth application-default login</code>
        </li>
        <li>
          同じプロジェクト ID でエミュレータを起動: <code>{START_EMULATOR}</code>
        </li>
        <li>
          スクリプトを <code>copy-to-emulator.mjs</code> として保存し、<code>PROJECT_ID</code> を書き換えて、
          <code>FIRESTORE_EMULATOR_HOST</code> のないシェルで <code>node copy-to-emulator.mjs users orders</code>{' '}
          を実行します。
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          アプリが 2 つ必要なのは、<code>FIRESTORE_EMULATOR_HOST</code> があると、本番用も含めてすべての Admin SDK
          クライアントがエミュレータにつながるからです。そのため、この変数が設定されているとスクリプトは実行を拒み、2 つ目のクライアントだけを{' '}
          <code>127.0.0.1:8080</code> に向けます。
        </li>
        <li>
          <code>LIMIT</code> は各コレクションの件数の上限で、どの階層にも適用されます。ドキュメント 1 件が課金される読み取り 1
          回で、そのサブコレクションの一覧でさらに 1 回かかります。
        </li>
        <li>
          それ自体は存在せずサブコレクションだけを持つドキュメント（コンソールが ID を斜体で表示するもの）は、その下のものごとスキップされます。
        </li>
        <li>
          実在するユーザーの名前やメールアドレスをノート PC に置きたくなければ、書き込む前に変えてください。たとえば{' '}
          <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code> のようにします。
        </li>
      </ul>

      <h2 id="managed-export">3. マネージド エクスポートを --import で読み込む</h2>

      <p>
        エミュレータはデータを Firestore のマネージド エクスポートと同じ形式で保存し、<code>--import</code>{' '}
        はマネージド エクスポートも読めます。ダウンロードして、そのフォルダを渡すだけです。課金の有効化（Blaze
        プラン）、Cloud Storage バケット、そしてオーナーのロール、または Cloud Datastore インポート /
        エクスポート管理者とストレージ管理者のロールが必要です。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          <code>.overall_export_metadata</code> ファイルが入っているフォルダを渡し、2 つは同じ名前のままにしておきます（
          <code>prod-export/prod-export.overall_export_metadata</code>）。CLI には「Detected non-emulator Firestore
          export」と表示されます。古い回答ではそのために <code>firebase-export-metadata.json</code>{' '}
          を書いていますが、必要ありません。
        </li>
        <li>
          インポートしたドキュメントは、エミュレータを起動したプロジェクト ID の下に表示されるので、本番の ID
          と同じでなくてかまいません。
        </li>
        <li>
          エクスポートはドキュメントごとに 1 回の読み取りとして課金されます。終わったら、ストレージの費用がかからないようバケットから削除してください。
        </li>
      </ul>

      <h2 id="keep-data">起動をまたいでデータを残す</h2>

      <p>
        データを入れたら、それをフォルダに保存し、以後はそのフォルダから起動します。中身はエミュレータ自身のエクスポートなので、
        <code>--import</code> がそのまま読めます。
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code>{' '}
          が書き出すのは、エミュレータが正常に終了したときだけです。プロセスが強制終了されると、起動してからの変更は失われます。
        </li>
        <li>
          フォルダをコミットしてチームと CI に同じデータを渡すか、実在するユーザーのデータを含むなら <code>.gitignore</code>{' '}
          に追加します。
        </li>
        <li>
          本番が Firestore の Enterprise エディションなら、<code>firebase.json</code> の <code>firestore</code>{' '}
          に <code>&quot;edition&quot;: &quot;enterprise&quot;</code>{' '}
          を書きます。どのエディションで起動したかはエミュレータのログに出ます。15.12 のような古い Firebase CLI
          はこの設定を無視します。
        </li>
      </ul>

      <h2 id="not-showing">Emulator UI にデータが表示されないとき</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>見えるもの</th>
              <th>理由</th>
              <th>直し方</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>スクリプトはドキュメントを書き込んだと表示するのに、UI が空</td>
              <td>エミュレータは書き込まれたデータをプロジェクト ID ごとに保持し、スクリプトは別の ID を使った</td>
              <td>
                エミュレータを起動した ID を使う（<code>firebase use</code> または <code>--project</code>）
              </td>
            </tr>
            <tr>
              <td>ドキュメントが本番に書き込まれた</td>
              <td>
                クライアントを作ったときに <code>FIRESTORE_EMULATOR_HOST</code> が設定されていなかった
              </td>
              <td>
                シード スクリプトと同じように、<code>getFirestore()</code> の前に <code>127.0.0.1:8080</code> に設定する
              </td>
            </tr>
            <tr>
              <td>名前付きデータベースが空に見える</td>
              <td>UI はデフォルトのデータベースを開く</td>
              <td>
                <code>localhost:4000/firestore/DATABASE_ID/data</code> を開く
              </td>
            </tr>
            <tr>
              <td>再起動するとデータが消える</td>
              <td>エミュレータはデータをメモリにしか持たない</td>
              <td>
                <code>--import=./seed --export-on-exit</code> を付けて起動する
              </td>
            </tr>
            <tr>
              <td>アプリに古いデータが表示されたまま</td>
              <td>クライアント SDK のオフライン キャッシュ</td>
              <td>エミュレータを使う間はオフライン永続性をオフにする</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'firebase emulators:start --import で gcloud firestore export のエクスポートを読めますか？',
    answer:
      'はい、ディスクにダウンロードすれば読めます。gcloud storage cp でエクスポートのフォルダをダウンロードし、--import に渡します。Firebase CLI が中の .overall_export_metadata ファイルを見つけて読み込みます。フォルダとこのファイルは、エクスポートの名前のままにしておきます。',
  },
  {
    question: 'Blaze プランなしで本番データをエミュレータに読み込めますか？',
    answer:
      'はい。マネージド エクスポートには課金が必要ですが、ほかの 2 つの方法は不要です。本番を読み取ってエミュレータに書き込む Admin SDK スクリプトと、コンソールからの JSON エクスポート（たとえば Firexport）をシード スクリプトでエミュレータに書き込む方法です。どちらも本番のドキュメントを読み取るので、1 日 50,000 回の無料の読み取りから差し引かれます。',
  },
  {
    question: 'Firestore エミュレータのデータを再起動のあとも残すにはどうしますか？',
    answer:
      'firebase emulators:start --import=./seed --export-on-exit で起動します。起動時にフォルダを読み込み、Ctrl+C で停止したときにデータを書き戻します。実行中のエミュレータは、firebase emulators:export ./seed でいつでも保存できます。',
  },
  {
    question: '投入したデータが Emulator UI に表示されないのはなぜですか？',
    answer:
      'たいていはプロジェクト ID です。エミュレータは SDK から書き込まれたデータをプロジェクト ID ごとに保持し、UI はエミュレータを起動した ID のデータを表示します。Admin SDK をその同じ ID で初期化してください。ドキュメントが本番に入ってしまったなら、クライアントを作る前に FIRESTORE_EMULATOR_HOST が設定されていませんでした。',
  },
  {
    question: 'エミュレータにデータを投入するとき、セキュリティ ルールは適用されますか？',
    answer:
      'いいえ。Admin SDK は管理者としてエミュレータに接続するので、どんなルールでも投入できます。クライアント SDK を通したアプリのリクエストは、引き続き firestore.rules でチェックされます。',
  },
];
