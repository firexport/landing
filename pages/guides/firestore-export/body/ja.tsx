import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Japanese. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// Console control names are in Japanese with the English name in full-width parentheses (the console language follows
// the account setting and may be English). Written to keep readers from getting confused rather than to tell them more.
// Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>公式の方法よりずっと簡単な Firestore エクスポート</h1>

      <p className="lead">
        バックアップと復元には、公式の方法（マネージド エクスポート）を使ってください。CSV や JSON のファイルが必要なら、Firexport
        のほうがずっと簡単です。ドキュメント 5 万件までなら Firexport で十分で、それより多ければ公式の方法のほうが向いています。
      </p>

      <Updated date={guide.updated}>Firexport は私たちが作っている Chrome 拡張機能です。</Updated>

      <h2 id="choose">目的別に選ぶ</h2>

      <ChooseMethod
        labels={{
          question: '何が必要ですか？',
          file: 'CSV・JSON ファイル',
          backup: 'バックアップと復元',
          analysis: 'BigQuery 分析',
          small: '5 万件以下',
          large: '5 万件超',
          firexport: 'Firexport',
          firexportLines: ['コンソールから直接', 'CSV・JSON・YAML ファイル'],
          official: '公式の方法',
          officialLines: ['マネージド エクスポート、定期バックアップ', 'BigQuery への読み込み'],
        }}
      />

      <p>
        5 万件以下のファイルは Firexport で取り出し、バックアップ・分析・5 万件を超えるファイルには公式の方法を使います。実際、Firexport
        で行われた 1 年分のエクスポートのうち、97.6% は 1 万件以下でした。
      </p>

      <h2 id="compare">公式の方法と Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th />
              <th>公式の方法（マネージド エクスポート）</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">必要なもの</th>
              <td>Blaze プラン、IAM 権限、Cloud Storage バケット、gcloud CLI</td>
              <td>Chrome、コンソールへのログイン</td>
            </tr>
            <tr>
              <th scope="row">出力</th>
              <td>そのままでは開けない形式（LevelDB）</td>
              <td>CSV、JSON、JSON Lines、YAML</td>
            </tr>
            <tr>
              <th scope="row">範囲</th>
              <td>データベース全体またはコレクション グループ。全体のエクスポートにはサブコレクションも入ります</td>
              <td>1 つのクエリの結果。サブコレクションは入りません</td>
            </tr>
            <tr>
              <th scope="row">値</th>
              <td>元の型のまま</td>
              <td>元の値</td>
            </tr>
            <tr>
              <th scope="row">費用</th>
              <td>ドキュメントごとに読み取り 1 回 + Cloud Storage の料金</td>
              <td>
                ドキュメントごとに読み取り 1 回（コンソールがクエリするとき）。Firexport が増やす読み取りはありません。ただし、Enterprise データベースのクエリエディタが途中で切った長い値を元の値で埋める場合は、その値があるドキュメントごとにもう 1 回読み取ります
              </td>
            </tr>
            <tr>
              <th scope="row">復元</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>バックアップ用ではありません</td>
            </tr>
            <tr>
              <th scope="row">動く場所</th>
              <td>サーバー</td>
              <td>ブラウザのタブ。5 万件まで確認済み</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        公式の方法は <code>gcloud firestore export gs://BUCKET_NAME</code> の 1 行でエクスポートし、
        <code>gcloud firestore import</code> で復元します。インポートすると、同じ ID のドキュメントは上書きされます。
      </p>

      <h2 id="firexport">Firexport でファイルを取り出す</h2>

      <ol>
        <li>
          <strong>Firestore Database</strong> で、<strong>パネルビュー（Panel view）</strong>から
          <strong>クエリビルダー（Query builder）</strong>に切り替えます。
        </li>
        <li>コレクションを選んで実行します。コレクション全体が必要なら、limit なしで実行します。</li>
        <li>
          <strong>エクスポートをクリックし、形式を選びます。</strong>
        </li>
      </ol>

      <p>
        <strong>サブコレクションが必要なら、コレクション グループのクエリを実行</strong>し、設定で「ドキュメント パスを含める」をオンにします。
      </p>

      <InstallCta slug={guide.slug}>Firestore のクエリ結果を、Firebase コンソールから直接ファイルとして保存してみましょう。</InstallCta>

      <h2 id="size">何件まで扱えるか</h2>

      <p>
        Firexport で十分なのは、ファイルサイズ約 25 MB までです。ドキュメントが普通の大きさなら約 5 万件で、ドキュメントが大きければ、それより少ない件数で
        25 MB になります。
      </p>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th>ファイルサイズ</th>
              <th>Firexport の動作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25 MB 以下</td>
              <td>クリックするとすぐにダウンロードされます</td>
            </tr>
            <tr>
              <td>25 MB 超</td>
              <td>
                先に保存先を尋ね、ページごとにファイルへ書き込んでいきます。エクスポート全体をタブのメモリに載せることはありません
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        ページごとの書き込みは、件数ではなく、エクスポートするファイルの推定サイズに応じてオンになります。そのため、ドキュメントが大きいコレクションも、メモリの心配なく最後までエクスポートできます。ただし件数に比例して時間がかかるので（5
        万件で 156 秒）、25 MB をよく超えるデータなら、サーバーで動く公式の方法のほうが向いています。
      </p>

      <p>クエリビルダーの limit は最大 1 万件なので、それより多く取り出すには limit なしで実行します。</p>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: Blaze プラン、権限、LevelDB 形式、ドキュメントごとの読み取り料金、インポート時の上書き
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: 定期バックアップ、新しいデータベースへの復元
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: BigQuery に読み込むには、エクスポート時に{' '}
          <code>--collection-ids</code> が必要
        </li>
      </ul>
    </>
  );
}
