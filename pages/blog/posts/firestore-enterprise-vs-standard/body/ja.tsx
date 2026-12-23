import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the
// code is the one in ../code.ts). Console controls are named in Japanese with the English name in parentheses (the
// console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        Firestore データベースを作るときに選ぶエディション（Standard または Enterprise）は、あとから変えられません。Enterprise
        エディションの Native モードが 2026 年 4 月に一般提供（GA）になった今、新しいアプリは Enterprise で始めるほうが有利です。ただし、インデックスとクライアントからのアクセスを自分で管理することが条件です。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>あとで行き詰まりにくいほうを選びましょう。</strong>Standard
            の限界はデータを移さないと解消できませんが、Enterprise の問題はたいていインデックスをデプロイすれば解決します。
            <a className="underline underline-offset-2" href="#one-way">理由</a>
          </li>
          <li>
            <strong>コードはそのまま、クエリは増える。</strong>リアルタイム リスナー、オフライン、セキュリティ ルールは Standard
            と同じで、検索・集計・結合ができる Pipeline クエリが加わります。
            <a className="underline underline-offset-2" href="#more-queries">増えるもの</a>
          </li>
          <li>
            <strong>インデックスを使う読み取りは安くなります。</strong>4 KiB 以下のドキュメントを ID で読むと Standard の 6
            分の 1 です。書き込みはインデックスが多いほど高くなり、削除は常に高くなります。
            <a className="underline underline-offset-2" href="#pricing">料金の比較</a>
          </li>
          <li>
            <strong>インデックスとアクセスは自分で管理します。</strong>インデックスのないクエリはエラーなしでコレクション全体を読み、他人が意図的にそうさせることもできます。
            <a className="underline underline-offset-2" href="#indexes">守ること</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Enterprise をデフォルトにする理由</h2>

      <h3 id="one-way">1. 変えられないから、行き詰まりにくいほうへ</h3>

      <p>
        エディションはデータベースを作るときに決まり、その後は変わりません。変えるには、新しいデータベースにデータを移し、インデックスと
        TTL・バックアップの設定を作り直し、アプリが新しいデータベースを参照するように新しいバージョンをリリースする必要があります（
        <Ext href={SRC.migrate}>移行ガイド</Ext>）。
      </p>

      <p>
        だから、あとで行き詰まりにくいほうで始めるべきです。Standard
        で行き詰まるのは検索、集計、結合といった機能なので、移行するか構造を変えて回避するしかありません。Enterprise
        で行き詰まるのはたいていインデックスの不足なので、コードとデータはそのままで、インデックスをデプロイすれば済みます。
      </p>

      <h3 id="more-queries">2. 同じコードに、クエリが加わる</h3>

      <p>
        Enterprise の Native モードは、Standard と同じ Firebase SDK と同じクエリ（Core オペレーション）を使います。
        <code>where()</code>、<code>orderBy()</code>、<code>onSnapshot()</code>{' '}
        リスナー、オフライン キャッシュ、セキュリティ ルールはそのまま動き、ローカル エミュレータ、Cloud Functions（第 2
        世代）のトリガー、Standard と同じリージョン、Spark プランの無料枠にも対応しています。違うのは並べ替えです。並べ替えの値が同じドキュメント同士の順序をドキュメント
        ID で決めてくれないので、カーソルでページ送りをするなら <code>orderBy</code> にドキュメント ID を加えてください。
      </p>

      <p>その上に Pipeline クエリが加わります。Standard では回避策が必要だったことが、クエリ 1 つで済みます。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>やりたいこと</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">本文の全文検索</th>
              <td>外部の検索サービス（Algolia など）に同期</td>
              <td>テキスト検索</td>
            </tr>
            <tr>
              <th scope="row">半径内の場所を探す</th>
              <td>geohash フィールドを作って範囲クエリ</td>
              <td>地理空間検索</td>
            </tr>
            <tr>
              <th scope="row">文字列の一部・正規表現で探す</th>
              <td>前方一致のみ</td>
              <td>
                <code>str_contains</code>、<code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">グループごとの合計、ユニークな値の数</th>
              <td>グループごとに集計するか、カウンタ ドキュメントを維持</td>
              <td>
                <code>aggregate</code> ステージ 1 つ
              </td>
            </tr>
            <tr>
              <th scope="row">別のコレクションと合わせて読む</th>
              <td>非正規化するか、何度も読む</td>
              <td>サブクエリによる結合</td>
            </tr>
            <tr>
              <th scope="row">条件に合うドキュメントの一括更新・削除</th>
              <td>読み取ってバッチで書き込むスクリプト</td>
              <td>
                <code>update</code>・<code>delete</code> ステージ
              </td>
            </tr>
            <tr>
              <th scope="row">値の重複を防ぐ</th>
              <td>その値を ID にしたドキュメントとトランザクション</td>
              <td>ユニーク インデックス</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        テキスト検索・地理空間検索と一括更新・削除（DML）は 2026 年 10 月に一般提供になりました。ただし Pipeline
        は 1 回実行して終わる読み取りなので、リアルタイム リスナーとオフラインはなく、セキュリティ ルールは Pipeline
        では定数と比較する単純なフィルタしか理解しません。画面の一覧とリアルタイムの更新は Core クエリ、検索・集計・レポートは
        Pipeline と分け、複雑な Pipeline はサーバー（Admin SDK、Cloud Functions）で実行しましょう。
      </p>

      <h3 id="pricing">3. インデックスを使う読み取りは安い</h3>

      <p>
        Standard はドキュメントの数で、Enterprise は読み書きしたバイト数で料金を計算します。us-central1 の 2026 年 11
        月時点の<Ext href={SRC.pricing}>料金</Ext>です。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">読み取り</th>
              <td>100 万ドキュメントで $0.30</td>
              <td>4 KiB ごとに 1 ユニット、100 万ユニットで $0.05</td>
            </tr>
            <tr>
              <th scope="row">書き込み</th>
              <td>100 万ドキュメントで $0.90、インデックスの更新は無料</td>
              <td>1 KiB ごとに 1 ユニット、100 万ユニットで $0.26。インデックス エントリごとに 1 ユニット追加</td>
            </tr>
            <tr>
              <th scope="row">削除</th>
              <td>100 万ドキュメントで $0.10</td>
              <td>書き込みユニット（ドキュメント + インデックス エントリ）</td>
            </tr>
            <tr>
              <th scope="row">リアルタイム アップデート</th>
              <td>読み取りとして計算、100 万件で $0.30</td>
              <td>4 KiB ごとに 1 ユニット、100 万ユニットで $0.30。4 KiB 以下のドキュメントは同じ料金</td>
            </tr>
            <tr>
              <th scope="row">保存</th>
              <td>1 GiB あたり月約 $0.15。全フィールドの自動インデックスも容量に含む</td>
              <td>1 GiB あたり月約 $0.23。自分で作ったインデックスだけを含む</td>
            </tr>
            <tr>
              <th scope="row">1 日の無料枠</th>
              <td>読み取り 5 万、書き込み 2 万、削除 2 万</td>
              <td>読み取り 5 万、書き込み 4 万、リアルタイム 5 万ユニット</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>読み取り</strong>: 4 KiB 以下のドキュメントを ID で読むと Enterprise は 6 分の 1 で、24 KiB
          までは同じか安くなります。クエリはインデックスを読む分が加わるので、結果が 1 件なら 3 分の 1、件数が多いほど 6
          分の 1 に近づきます。
        </li>
        <li>
          <strong>書き込み</strong>: 1 KiB のドキュメントを新しく書くとき、インデックス エントリが 2 つまでなら Enterprise
          が安く（100 万件で $0.78）、3 つ以上だと高くなります（$1.04）。インデックスのあるフィールドを変える更新は、変わるエントリごとに
          2 ユニットかかるので、より早く高くなります。
        </li>
        <li>
          <strong>削除</strong>: 最小のドキュメントでも 1 ユニット（$0.26）なので、Standard（$0.10）より常に高くなります。
        </li>
      </ul>

      <p>
        書き込みより読み取りがずっと多いアプリなら、Enterprise のほうが安くなります。書き込みと削除が多いアプリは、ドキュメントのサイズとインデックスの数で先に計算してみてください。
      </p>

      <h2 id="indexes">代償: インデックスとアクセスは自分で管理する</h2>

      <p>
        Standard はインデックスを使えるクエリしか実行しません。フィールドごとにインデックスが自動で作られ、複合インデックスが必要なクエリは、そのインデックスを作るリンク付きのエラーを返します。そのため、クエリの費用は結果の件数だけで決まります。
      </p>

      <p>
        Enterprise はインデックスを自動で作らず、インデックスがなくてもクエリを実行します。その代わりコレクション全体を読み、読んだバイト数だけ課金されます。並べ替えもメモリ上で行うので、クエリあたりのメモリ上限（128
        MiB）に達することがあります。エラーが出ないので、ドキュメントが数十件の開発中には気づかず、データが増えてから表に出ます。
      </p>

      <p>
        ユーザー名で 1 人を探すクエリを 100 万回実行したときの料金です。ドキュメントは 2 KiB で、1 行目は Google の
        <Ext href={SRC.queryPricing}>料金の例</Ext>、2 行目は同じ計算をドキュメント 10 万件に広げたものです。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>コレクション</th>
              <th>Standard（自動インデックス）</th>
              <th>Enterprise（インデックスあり）</th>
              <th>Enterprise（インデックスなし）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">ドキュメント 100 件</th>
              <td className="tabular-nums">$0.30</td>
              <td className="tabular-nums">$0.10</td>
              <td className="tabular-nums">$2.50</td>
            </tr>
            <tr>
              <th scope="row">ドキュメント 10 万件</th>
              <td className="tabular-nums">$0.30</td>
              <td className="tabular-nums">$0.10</td>
              <td className="tabular-nums">$2,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        インデックス 1 つで、同じクエリの料金に 2 万 5 千倍の差が出ます（100,000 × 2 KiB ÷ 4 KiB = クエリ 1 回で 50,000
        ユニット）。
      </p>

      <p>
        この差は他人にも使えます。クライアントが一覧を読めるコレクションなら、誰でもインデックスのないフィールドでフィルタを付けて、読める範囲全体をスキャンさせられます。一致するドキュメントがないので{' '}
        <code>limit</code>{' '}
        も効かず、セキュリティ ルールはクエリに付け足されたフィルタを防げません。Standard ではこのクエリはエラーで終わります。
      </p>

      <h3 id="habits">守ること 4 つ</h3>

      <ol>
        <li>
          <strong>クエリを書くときにインデックスも書きます。</strong>増え続けるコレクションに使う <code>where</code>・
          <code>orderBy</code> の組み合わせごとに、インデックスを <code>firestore.indexes.json</code> に書き、
          <code>firebase deploy --only firestore:indexes</code> でデプロイします。Standard
          が自動で作っていた単一フィールドのインデックスも自分で書きます。ドキュメント ID
          で読むときはインデックスは要りません。次は <code>{INDEXED_QUERY}</code> 用のインデックスです。
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>リリース前に Query Explain で確認します。</strong>Firebase コンソールで Firestore のデータ（Data）タブにあるクエリ
          エディタ（Query Editor）で同じ条件を実行し、Query Explain タブを開きます。実行ツリーのいちばん下が{' '}
          <code>TableScan</code> なら、インデックスなしでコレクション全体を読んでいます。
        </li>
        <li>
          <strong>クライアントのアクセスを絞ります。</strong>
          <Ext href={SRC.appCheck}>App Check</Ext>{' '}
          を適用してアプリ以外からのリクエストを拒否し、セキュリティ ルールで一覧の読み取りを{' '}
          <code>resource.data.ownerId == request.auth.uid</code>{' '}
          のように、インデックスのあるフィールドの等価条件に縛ります。そうすれば、スキャンが起きてもそのユーザーのドキュメントの中で終わります。
        </li>
        <li>
          <strong>Query Insights と予算アラートを有効にします。</strong>Query Insights
          はよく実行されるクエリとそのパフォーマンスを示し、インデックスが必要な場所を教えてくれます。Blaze プランなら Cloud Billing
          の予算アラートも設定しておきましょう。
        </li>
      </ol>

      <p>
        運用中に足りないインデックスを見つけて AI エージェントに任せる方法は、<Link href={guidePath('firestore-enterprise-indexes')}>Firestore Enterprise のインデックス管理ガイド</Link>にまとめました。
      </p>

      <h2 id="setup">Enterprise で始める</h2>

      <p>
        Firebase コンソールの Firestore でデータベースの作成（Create database）をクリックし、Enterprise と Native
        モードを選んで、ID とロケーションを決めます。リアルタイム アップデート（Realtime
        Updates）はオンのまま（デフォルト）にしてください。あとから <Ext href={SRC.gcloudUpdate}>gcloud</Ext>{' '}
        で変えることもできますが、オフのあいだはリスナーを使えません。そのあと、次の 3 点が Standard と違います。
      </p>

      <ol>
        <li>
          <strong>コードにデータベース ID を渡します。</strong>Enterprise のデータベースは自分で名前を付けたデータベースで、
          <code>(default)</code> は Standard にしかありません。SDK は指定しない限り <code>(default)</code> に接続します。
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>firebase.json にデータベースとエディションを書きます。</strong>ルールとインデックスがそのデータベースにデプロイされ、エミュレータも
          Enterprise で起動します。データベースはコンソールで先に作ってください。書かれたデータベースが存在しないと{' '}
          <code>firebase deploy</code> が代わりに作りますが、Firebase CLI 15.12 はその際、Firebase SDK から使えない MongoDB
          互換モードで作ります。
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>無料枠は最初に作ったデータベース 1 つにだけ付きます。</strong>使っていない Standard
          データベースがプロジェクトにあるなら、それを削除してから Enterprise を作ってください。そうすれば無料枠が Enterprise
          に付きます。
        </li>
      </ol>

      <h2 id="standard">Standard のほうがまだ向いているケース</h2>

      <ul>
        <li>
          <strong>すでに Standard で動いているアプリ。</strong>Pipeline が本当に必要になるまでは移さないでください。
        </li>
        <li>
          <strong>クエリとインデックスを管理する人がいないプロジェクト。</strong>インデックスのないクエリをそもそも実行しない
          Standard が安全装置になります。
        </li>
        <li>
          <strong>大きな公開コレクションをクライアントが直接読むアプリ。</strong>ルールで範囲を絞れない公開の一覧は、誰でも全体スキャンを起こせます。
        </li>
        <li>
          <strong>書き込み・削除が多い、または大きなドキュメントを主に読むアプリ。</strong>上の損益分岐点を超えるなら Standard
          のほうが安くなります。
        </li>
        <li>
          <strong>
            <code>(default)</code> データベースや Cloud Functions 第 1 世代を前提にしたツールを使う必要があるとき。
          </strong>
          Enterprise は名前付きのデータベースで、第 1 世代のトリガーに対応していません。
        </li>
      </ul>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Firestore のエディション</Ext>、
          <Ext href={SRC.compare}>Native モードのエディション比較</Ext>、
          <Ext href={SRC.overview}>Enterprise Native モードの概要</Ext>: 機能、インデックス、並べ替え、スキャンの違い
        </li>
        <li>
          <Ext href={SRC.pricing}>Enterprise の料金</Ext>、<Ext href={SRC.queryPricing}>クエリの料金の例</Ext>、
          <Ext href={SRC.writePricing}>書き込み・削除の料金の例</Ext>、<Ext href={SRC.firebasePricing}>Firebase の料金プラン</Ext>
          : 単価と無料枠
        </li>
        <li>
          <Ext href={SRC.migrate}>Standard から Enterprise への移行</Ext>、
          <Ext href={SRC.releaseNotes}>Firestore リリースノート</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Enterprise を使ってみる</Ext>、<Ext href={SRC.databases}>データベースの管理</Ext>、
          <Ext href={SRC.restDatabases}>データベースの設定（REST）</Ext>、
          <Ext href={SRC.gcloudUpdate}>データベースの設定変更（gcloud）</Ext>、
          <Ext href={SRC.locations}>ロケーション</Ext>、<Ext href={SRC.quotas}>上限と無料枠</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Enterprise のインデックス</Ext>、<Ext href={SRC.indexesJson}>インデックスの JSON 形式</Ext>
          、<Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Pipeline のセキュリティ ルール</Ext>、<Ext href={SRC.appCheck}>App Check</Ext>、
          <Ext href={SRC.functions}>Cloud Functions のトリガー</Ext>、<Ext href={SRC.emulator}>エミュレータ</Ext>
        </li>
      </ul>
    </>
  );
}
