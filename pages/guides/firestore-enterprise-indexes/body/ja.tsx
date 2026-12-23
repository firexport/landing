import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Japanese. Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console controls are
// named in Japanese with the English name in parentheses, as in the Enterprise vs Standard post's translation.
export default function Body() {
  return (
    <>
      <h1>Firestore Enterprise のインデックス管理、これだけ覚えておきましょう</h1>

      <p className="lead">
        Firestore Enterprise は、合うインデックスがなくてもクエリを実行します。コレクション全体をスキャンし、スキャンした分の料金がかかるだけです。そのため、足りないインデックスはエラーにならず料金と遅延にだけ表れ、ドキュメントが少ない開発中は気づくこともありません。{' '}
        <strong>
          クエリに合わせたインデックス作りは AI エージェントに任せ、人は AI が見落としたものを下の 2 つの方法で見つけて、もう一度任せれば十分です。
        </strong>
      </p>

      <p>
        読み取りの料金は読み取ったデータ 4 KiB ごとに 1 ユニットなので、インデックスがないと料金はコレクションのサイズに応じて増えます。2 KiB のドキュメント 10 万件から 1 件を探すクエリは、インデックスがあれば 2 ユニット、なければ 5 万ユニットです（
        <Ext href={SRC.queryPricing}>クエリの料金例</Ext>）。
      </p>

      <Updated date={guide.updated}>このガイドで紹介する拡張機能 Firexport は私たちのものです。なくても同じことができます。</Updated>

      <ShortAnswer
        items={[
          {
            when: 'クエリが遅い、または高いと気づいたとき',
            what: 'そのクエリを AI に渡し、Query Explain で原因を突き止めて直してもらいます。',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: '問題になりそうなクエリを先回りして探すとき',
            what: 'Query Insights のデータをエクスポートして AI に渡し、改善してもらいます。',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. 遅い・高いクエリは Query Explain で AI に直してもらう</h2>

      <p>
        AI エージェントはサーバー クライアント ライブラリで Query Explain を自分で実行できるので、どのクエリが遅いか、高いかを伝えるだけで十分です（
        <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>クエリのパフォーマンスを最適化する</Ext>）。
      </p>

      <p>
        自分で見たい場合は、コンソールで Firestore のデータ（Data）タブにあるクエリ エディタ（Query Editor）で同じ条件を実行し、Query Explain タブを開きます。実行ツリーのいちばん下が <code>TableScan</code>{' '}
        なら、インデックスを使わずに全体をスキャンしています。コンソールはクエリを実際に実行するので、クエリの料金がそのままかかります。Firexport を使うと、この結果を読み取りユニット、レイテンシ、実行ツリーのカードで見られます。
      </p>

      <h2 id="query-insights">2. 問題になりそうなクエリは、Query Insights をエクスポートして AI に先回りで探してもらう</h2>

      <p>
        Query Explain は選んだクエリしか見ませんが、コンソールの Firestore にある Query Insights タブは、実際に実行されているクエリを形ごとにまとめ、実行回数、平均返却数、平均スキャン ドキュメント数、平均スキャン インデックス エントリ数を最大 30 日分表示します（
        <Ext href={SRC.insights}>Query Insights</Ext>）。AI は、返却数よりはるかに多くスキャンしているクエリを選び、必要なインデックスを追加します。
      </p>

      <p>
        Query Insights にはドキュメント化された API がなく、エージェントは自分で読めません。人が取り出して渡すことで、この点検が始まります。コンソールの表をコピーして渡しても構いません。
      </p>

      <p>
        Firexport は Query Insights タブの期間選択の右にエクスポート ボタンを追加し、上位 100 件のクエリを CSV か JSON で保存します。丸めていない値とクエリのサンプルも含まれます。データベースは読み取りません。30 日が過ぎる前に残しておく、インデックス変更の前後を比べる、AI エージェントに渡す、といったときに使います。Firexport は有効なプロジェクト 1 つで無料、Pro ならすべてのプロジェクトで使えます。
      </p>

      <InstallCta slug={guide.slug}>Query Insights を CSV か JSON でエクスポートして、AI エージェントに渡してみましょう。</InstallCta>

      <p>
        Query Insights はインデックスのおすすめも表示します。クエリの行からおすすめを開いて保存すると、インデックスがすぐにデータベースに作成されます。おすすめは過去の記録から定期的に作られ、新しい複合インデックスだけを提案します。既存のインデックスの変更や削除を提案することはありません。
      </p>

      <p>
        Query Insights は開かないと見えません。スキャンが急に増えたら通知が来るよう、Cloud Monitoring のアラート ポリシーを 1 つ設定しておきます。課金される読み取りユニット（
        <code>firestore.googleapis.com/api/billable_read_units</code>）か、クエリごとのスキャン ドキュメント数（
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>）に設定します（
        <Ext href={SRC.metrics}>指標の一覧</Ext>）。アラート ポリシーの作成も AI に頼めば済みます。
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">出典</h2>

      <p>2026-11-20 に確認しました。Enterprise のドキュメントはすべて 2026-11-18 に更新された版です。</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>インデックスの概要</Ext>: 自動インデックスなし
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>クエリのパフォーマンスを最適化する</Ext>:
          実行ツリー、TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: 表示項目、30 日間の保持、インデックスのおすすめとその制限
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>料金の例</Ext>、<Ext href={SRC.queryPricing}>クエリの料金例</Ext>、
          <Ext href={SRC.quotas}>上限</Ext>: 読み取りユニット、Query Explain の料金、128 MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring の指標</Ext>: <code>billable_read_units</code>、
          <code>scanned_documents_counts</code>
        </li>
        <li>Firexport の実測（2026-09-24）: コンソールのクエリ エディタは常に analyze モードで実行</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'Firestore Enterprise でインデックスなしにクエリするとどうなりますか？',
    answer:
      'エラーにならずに実行されます。コレクション全体をスキャンし（TableScan）、スキャンしたバイト数に応じて読み取りユニットが課金され、並べ替えはメモリ上で行われます。クエリあたりのメモリ上限は 128 MiB です。',
  },
  {
    question: 'Firestore Enterprise は単一フィールド インデックスを自動で作りますか？',
    answer:
      'いいえ。インデックスは何も自動で作りません。orderBy が 1 つだけのクエリでも、スキャンを避けるには専用のインデックスが必要です。',
  },
  {
    question: 'クエリがインデックスを使っているかはどう確認しますか？',
    answer:
      'Query Explain で実行ツリーのいちばん下のノードを見ます。TableScan ならインデックスを使っておらず、インデックスを使っていればそのインデックスの ID とフィールドが表示されます。',
  },
  {
    question: 'Query Insights のインデックスのおすすめは自動で適用されますか？',
    answer: 'いいえ。おすすめを開いて自分で保存したときだけ作成されます。',
  },
];
