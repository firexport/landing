import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Japanese. The console's and Excel's controls are named in Japanese with the English name in parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>アクセント付き文字や非ラテン文字が化ける: 「José Müller」が「JosÃ© MÃ¼ller」と表示される</>,
    cause: <>CSV がバイト順マーク（BOM）なしの UTF-8 なので、Excel がシステムの従来のエンコーディングで読む</>,
    fix: <>BOM で始まる CSV を使う（Firexport の CSV はそうです）か、<strong>元のファイル（File Origin）</strong>を 65001: Unicode (UTF-8) にする</>,
  },
  {
    symptom: <>すべての行が A 列に入る</>,
    cause: <>地域設定のリスト区切り記号がセミコロンで（ヨーロッパに多い）、ファイルはカンマを使っている</>,
    fix: <><strong>区切り記号（Delimiter）</strong>をカンマにする</>,
  },
  {
    symptom: <>「00123」が 123 になり、20 桁の ID が 1.23457E+19 になる</>,
    cause: <>Excel は数値に見えるものをすべて数値にし、数値は 15 桁までしか保持しない</>,
    fix: <>データ型の検出を<strong>データ型を検出しない（Do not detect data types）</strong>にして、すべての列をテキストとして取り込む</>,
  },
  {
    symptom: <>タイムスタンプが日付ではなくテキストとして並ぶ</>,
    cause: <>直接開くと、Excel は 2026-08-24T04:16:09Z のような ISO 8601 テキストをテキストのままにする。型の検出を切るとすべての列がテキストになる</>,
    fix: <><strong>データの変換（Transform Data）</strong>で、その列の型を日付/時刻/タイムゾーンに変える</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Firestore のデータを Excel にエクスポートする方法</h1>

      <p className="lead">
        Excel は Firestore を直接読めないので、どの道もファイルを経由します。Excel で開く CSV か、スクリプトが代わりに書く
        .xlsx です。ファイルを得るのは簡単な部分です。Excel が文字を化けさせたり、先頭のゼロを落としたり、すべてを 1 列に
        詰め込んだりせずに開くところで多くの人がつまずくので、このガイドはそこも扱います。
      </p>

      <Updated date={guide.updated}>方法 1 の拡張機能 Firexport は私たちのものです。方法 2 には不要です。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'いま、1 つのクエリの結果だけ',
            what: 'コンソールのクエリビルダー（Query builder）からブラウザ拡張機能で CSV をエクスポートし、データ > テキストまたは CSV から（Data > From Text/CSV）で取り込みます。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: 'コレクション全体を、数値と日付の型が付いた状態で',
            what: '.xlsx ファイルを書く Admin SDK スクリプト。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: 'Excel ではなく Google スプレッドシート',
            what: 'どちらのファイルもファイル > インポート（File > Import）で取り込みます。',
            anchor: 'google-sheets',
            method: 'Google スプレッドシート',
          },
        ]}
      />

      <h2 id="firebase-console">1. Firebase コンソールから CSV をエクスポートし、Excel で開く</h2>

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
          ダウンロードします。
        </li>
        <li>
          Excel で <strong>データ &gt; テキストまたは CSV から（Data &gt; From Text/CSV）</strong>（「データの取得と変換」グループ）
          に進み、ファイルを選んでプレビューを確認し、<strong>読み込み（Load）</strong>をクリックします。プレビューがおかしいときに
          どの設定を変えるかは下の表にあります。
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

      <p>
        Firexport の CSV は UTF-8 のバイト順マークで始まるので、ファイルをダブルクリックしただけでも Excel は英語以外の文字を
        正しく読みます。それでもダブルクリックでは Excel が区切り記号と型を推測するため、インポート ダイアログのほうが安全です。
        Firexport は Excel が日付に変換できる ISO 8601 のタイムスタンプを書き、コンソールが「…」で切った長いマップと配列を
        復元します。有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <InstallCta slug={guide.slug}>
        次の Firestore クエリを、コンソールから直接、Excel できれいに開ける CSV にエクスポートしましょう。
      </InstallCta>

      <h3 id="csv-problems">Excel が CSV を壊すとき</h3>

      <p>
        どの方法でエクスポートしたかに関係なく、どんな CSV でも起こります。直し方はすべて
        <strong>テキストまたは CSV から（From Text/CSV）</strong>のプレビューにある設定です。
      </p>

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
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        マップと配列は 1 つのセルにテキストとして入ります。セルには値が 1 つしか入らないからです。そのフィールドを列にしたい
        場合は、<strong>データの変換（Transform Data）</strong>でその列を選び、<strong>解析 &gt; JSON（Parse &gt; JSON）</strong>を
        使ってから展開します。それにはすべてのセルが有効な JSON である必要があり、Firexport と下のスクリプトは常にそう書きます。
      </p>

      <h2 id="admin-sdk-script">2. Admin SDK スクリプトで .xlsx ファイルを書く</h2>

      <p>
        スクリプトなら CSV の段階を飛ばして Excel ブックを直接書けます。各セルが最初から正しい型で、数値は数値、タイムスタンプは
        日付、ID はテキストなので、先頭のゼロが失われません。Node.js と、Firestore を読めるアカウントが必要です。プロジェクトの
        オーナーか編集者、または Cloud Datastore 閲覧者のロールです。
      </p>

      <ol>
        <li>
          Admin SDK と ExcelJS をインストール: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          ローカルの認証情報でサインイン: <code>gcloud auth application-default login</code>。サーバーでは代わりに{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> でサービス アカウント キーを指定します。
        </li>
        <li>
          下のスクリプトを <code>export-to-excel.mjs</code> として保存し、<code>your-project-id</code> を置き換えて、{' '}
          <code>node export-to-excel.mjs users</code> を実行します。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          ブックにはコレクション名のシートが 1 つあり、太字の固定されたヘッダー行があります。<code>documentId</code> 列、
          続いてフィールドごとの列です。
        </li>
        <li>
          タイムスタンプは <code>yyyy-mm-dd hh:mm:ss</code> で表示される Excel の日付で、UTC です。マップ・配列・ジオポイントは
          JSON テキスト、参照はドキュメント パスです。
        </li>
        <li>
          Excel のシート 1 枚には 1,048,576 行が入り、スクリプトはファイルを書くまで全行をメモリに保持します。より大きな
          コレクションには、<Link href={guidePath('export-firestore-to-csv')}>CSV ガイド</Link>の gcloud と BigQuery の
          道を使ってください。
        </li>
      </ul>

      <h2 id="google-sheets">Google スプレッドシート</h2>

      <p>
        Google スプレッドシートはどちらのファイルも開けます。<strong>ファイル &gt; インポート（File &gt; Import）</strong>に進み、
        CSV か .xlsx をアップロードして、入れる場所（新しいスプレッドシート、新しいシート、現在のシート）を選びます。
      </p>

      <ul>
        <li>CSV の場合、区切り文字を<strong>カンマ</strong>にします（または自動検出のままにします）。</li>
        <li>
          データに先頭ゼロ付きの ID・電話番号・コードがあるなら、
          <strong>テキストを数値、日付、数式に変換する（Convert text to numbers, dates, and formulas）</strong>のチェックを
          外します。外さないとスプレッドシートが「00123」を 123 にします。
        </li>
        <li>スプレッドシート 1 つには、全シート合わせて 1,000 万セルが入ります。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Excel は Firestore に直接接続できますか？',
    answer:
      '組み込みのコネクタではできません。Excel の「データの取得」に Firestore のソースはありません。このガイドのように、まずファイルをエクスポートします。Excel が取り込む CSV か、スクリプトが書く .xlsx です。',
  },
  {
    question: 'CSV で Excel が「JosÃ©」のような文字化けを表示するのはなぜですか？',
    answer:
      'ファイルは UTF-8 ですがバイト順マークがないため、Excel がシステムの従来のエンコーディングで読むからです。BOM で始まる CSV を使う（Firexport の CSV はそうです）か、データ > テキストまたは CSV から（Data > From Text/CSV）で取り込み、元のファイル（File Origin）を 65001: Unicode (UTF-8) にしてください。',
  },
  {
    question: 'Excel や Google スプレッドシートには何行まで入りますか？',
    answer:
      'Excel のワークシート 1 枚には 1,048,576 行が入り、セル 1 つには最大 32,767 文字が入ります。Google スプレッドシート 1 つには合計 1,000 万セルが入ります。より大きなコレクションは、gcloud と BigQuery で CSV にエクスポートし、そこでデータを扱ってください。',
  },
  {
    question: 'Firestore のデータのエクスポートには費用がかかりますか？',
    answer:
      'どの方法でもエクスポートする各ドキュメントを少なくとも 1 回読み取り、Firestore はそれをドキュメントの読み取りとして課金します。1 日の無料枠の範囲内なら費用はかかりません。',
  },
];
