import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console controls are
// named in Japanese with the English name in parentheses (the console's language follows the account and may be
// English). How the numbers were measured is in ko.tsx's header comment.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Firebase コンソールでデータを見るのも Firestore の読み取りです。アプリの読み取りとまったく同じように課金され、請求書では両者を区別できません。コンソールがやり取りするリクエストを自分で数え、Cloud Monitoring の指標と照らし合わせた結果です。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>パネルビューはドキュメントごとに 2 回読み取ります。</strong>大きなコレクションはクリック 1 回で 608 です。
            <a className="underline underline-offset-2" href="#panel">
              パネルビュー
            </a>
          </li>
          <li>
            <strong>クエリビルダーは結果ごとに 2 回読み取ります。</strong>開くときは 52 が加わり、結果が 66 件なら 184 です。
            <a className="underline underline-offset-2" href="#query-builder">
              クエリビルダー
            </a>
          </li>
          <li>
            <strong>開いたままのタブは読み取り続けます。</strong>パネルビューのドキュメントが変わるたびに 1 です。
            <a className="underline underline-offset-2" href="#open-tabs">
              開いたままのタブ
            </a>
          </li>
          <li>
            <strong>使用状況タブは請求とは数え方が違います。</strong>基準は請求書です。
            <a className="underline underline-offset-2" href="#dashboard">
              違い
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">画面ごとの読み取り数</h2>

      <p>Standard エディションで、課金ルールに基づく数です。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>操作</th>
              <th>読み取り</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">データ（Data）タブを開く</th>
              <td>1（最上位コレクションの一覧）</td>
            </tr>
            <tr>
              <th scope="row">パネルビューでコレクションを開く</th>
              <td>ドキュメント数 × 2 + 8（300 件まで）</td>
            </tr>
            <tr>
              <th scope="row">ドキュメント一覧をスクロールして次の 300 件</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">ドキュメントを 1 つ開く</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">クエリビルダーを開く</th>
              <td>最大 52 + 最初の実行</td>
            </tr>
            <tr>
              <th scope="row">クエリビルダーで実行</th>
              <td>結果ごとに 2</td>
            </tr>
            <tr>
              <th scope="row">結果が 0 件のクエリ</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">COUNT などの集計</th>
              <td>インデックス エントリ 1,000 件ごとに 1</td>
            </tr>
            <tr>
              <th scope="row">パネルビューを開いたままにする</th>
              <td>画面のドキュメントが追加・変更されるたびに 1</td>
            </tr>
            <tr>
              <th scope="row">再読み込み</th>
              <td>今の画面を最初からもう一度</td>
            </tr>
            <tr>
              <th scope="row">ルール・インデックス・使用状況タブ</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">パネルビュー: ドキュメントごとに 2 回</h2>

      <p>パネルビュー（Panel view）でコレクションを開くと、コンソールは同じドキュメントを 2 回受け取ります。</p>

      <ol>
        <li>
          <strong>ドキュメント ID の一覧。</strong>フィールドなしで ID だけを受け取りますが、ドキュメントごとに 1 です。1 回に 300 件。
        </li>
        <li>
          <strong>同じ範囲のリアルタイム クエリ。</strong>一覧で受け取ったドキュメントをフィールドまでもう一度受け取り、監視し続けます。これもドキュメントごとに 1 です。
        </li>
      </ol>

      <p>これに、自動で開く最初のドキュメント（2）と、コンソールが一時的に開いて閉じるクエリ（6）が加わり、+8 です。</p>

      <ul>
        <li>
          <strong>ドキュメント 23 件のコレクション</strong>: 54。
        </li>
        <li>
          <strong>300 件を超えるコレクション</strong>: クリック 1 回で 608。一覧をスクロールして次の 300 件を読み込むたびに 600。
        </li>
        <li>
          <strong>1 万件を最後までスクロールすると</strong>、約 2 万。1 日の無料枠（5 万）の 40% です。
        </li>
        <li>
          <strong>ドキュメントを 1 つ開くたびに 2</strong>: そのドキュメントで 1、サブコレクションがあるかの確認で 1。
        </li>
      </ul>

      <h2 id="query-builder">クエリビルダー: 結果ごとに 2 回</h2>

      <p>クエリビルダー（Query builder）は、クエリを実行するたびに次の 2 つを読み取ります。</p>

      <ul>
        <li>
          <strong>結果全体</strong>: 結果ごとに 1。
        </li>
        <li>
          <strong>結果の行ごとにサブコレクションを確認</strong>: 行ごとに 1。結果が 120 件なら 120 回確認します。
        </li>
      </ul>

      <p>開くときは 52 が加わります。</p>

      <ul>
        <li>
          <strong>そのコレクションの最初の 50 件</strong>: クエリに関係なく、ドキュメント ID 順に 50 件を受け取ってすぐに閉じます。50。
        </li>
        <li>
          <strong>コレクションの一覧 2 つ</strong>: 最上位コレクションの一覧と、コレクションの選択肢。2。
        </li>
      </ul>

      <p>
        そして、URL のクエリか最後に使ったクエリがすぐに実行されます。パネルビューからクエリビルダーに切り替えるだけでもそうなります。
      </p>

      <p>
        新しいタブで結果 66 件のクエリを開くと 52 + 66 × 2 = 184、もう一度実行すると 132 です。結果が 3 件だけのクエリでも、開くときは 58 です。クエリの説明（Query Explain）タブに出る読み取り数は、184 のうち結果全体（66）だけです。
      </p>

      <p>件数だけが必要なら、COUNT のほうがずっと安く済みます。インデックス エントリ 1,000 件ごとに 1 なので、1 万件を数えても 10 です。</p>

      <h2 id="open-tabs">開いたままのタブは読み取り続けます</h2>

      <ul>
        <li>
          Firestore のページが開いている間、コンソールはパネルビューのドキュメントをリアルタイムで監視します。クエリビルダーの結果は監視しません。
        </li>
        <li>監視しているドキュメントが追加・変更されると 1、変更されて結果から外れても 1 です。削除は 0 です。</li>
        <li>1 秒に 1 回変わるドキュメントを 1 つ表示しておくだけでも、1 日 86,400 以上。それだけで無料枠を超えます。</li>
        <li>再読み込みすると、今の画面のクエリを最初から受け取り直します。</li>
        <li>接続が切れてつながり直したとき（ノートパソコンのふたを閉じる、ネットワークを変える）も、新しいクエリとして課金されることがあります。</li>
      </ul>

      <h2 id="dashboard">使用状況タブは請求とは数え方が違います</h2>

      <p>Firestore の使用状況（Usage）タブと Cloud Monitoring の読み取り数は、請求とは数え方が違います。食い違ったら請求書が基準です。</p>

      <ul>
        <li>
          <strong>コレクション ID の一覧</strong>: ダッシュボードは返された ID ごとに、請求はリクエストごとに 1。そのため、サブコレクションのないドキュメントの確認は、ダッシュボードでは 0、請求では 1 です。
        </li>
        <li>
          <strong>結果 0 件のクエリ</strong>: ダッシュボードは 0、請求は 1。
        </li>
        <li>
          <strong>例</strong>: 上の結果 66 件のクエリは、ダッシュボードでは 170（実測）、課金ルールでは 184 です。
        </li>
      </ul>

      <h2 id="enterprise">Enterprise エディション</h2>

      <ul>
        <li>ドキュメントの数ではなく、読み取ったデータのサイズで数えます（4 KiB 単位の読み取りユニット）。</li>
        <li>
          クエリエディタ（Query Editor）は、実行のたびにクエリの説明タブに正確な読み取りユニットを表示します。ドキュメント 100 件（11.63 KiB）を読み取った実行は、読み取りユニット 3 でした。
        </li>
      </ul>

      <h2 id="reduce">減らす方法</h2>

      <ol>
        <li>
          <strong>見終わったらタブを閉じましょう。</strong>頻繁に変わるコレクションほど重要です。
        </li>
        <li>
          <strong>大きなコレクションは、クエリビルダーで小さな LIMIT を付けて見ましょう。</strong>パネルビューはクリック 1 回で 608、LIMIT 10 のクエリは開くと 72、もう一度実行すると 20 で、開いたままにしてもそれ以上読み取りません。
        </li>
        <li>
          <strong>件数は COUNT で数えましょう。</strong>一覧を最後までスクロールするときの数千分の 1 です。
        </li>
        <li>
          <strong>クエリの費用はクエリの説明タブで確認しましょう。</strong>実行のたびに、結果の分の読み取り数が表示されます。
        </li>
      </ol>

      <h2 id="method">測り方</h2>

      <p>
        テスト用のプロジェクト（Standard、Chrome）で、コンソールがやり取りするリクエストをインターセプトして数えました。2026 年 9 月 26 日と 10 月 20 日には同じ 1 分間の Cloud Monitoring <code>document/read_ops_count</code> と照らし合わせ、12 月 11 日と 12 日に現在のコンソールで改めて確認しました。数えるのには{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>{' '}
        を使いました。この記事のルールどおりに、コンソールのタブごとに数えてくれます（無料）。
      </p>

      <ul>
        <li>
          ブラウザのネットワーク タブに出るドキュメントの数は、読み取り数ではありません。サーバーが結果を合わせ直すとき（RESET）に同じドキュメントをもう一度送った分は、課金されませんでした。
        </li>
        <li>コンソールは予告なく変わります。9 月と 10 月の間にも、クエリビルダーのリクエストが変わりました。</li>
      </ul>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>コンソールでのデータ管理</Ext>、<Ext href={SRC.billingFaq}>課金 FAQ のコンソール利用</Ext>: コンソールの読み取りも課金され、請求書ではコンソールとアプリを区別できず、ページが開いている間はリアルタイム クエリを使います。
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore の料金</Ext>: リアルタイム アップデート、接続が切れたリスナー、最低 1、集計、無料枠。<Ext href={SRC.otherQueries}>ドキュメント読み取り以外のクエリ</Ext>: コレクション ID の一覧はリクエストごとに 1。
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>使用状況のモニタリング</Ext>: 使用状況ダッシュボードと請求の違い。
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>、<Ext href={SRC.enterprisePricing}>Enterprise の料金</Ext>。
        </li>
      </ul>
    </>
  );
}
