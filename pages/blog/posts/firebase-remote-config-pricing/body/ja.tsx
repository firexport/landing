import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// Japanese. The same article as en.tsx (the original), with the same sections, anchors, tables and code blocks (the
// code is the one in ../code.ts). The terms follow the calculator's (../FetchCalculator.tsx, `WORDS.ja`). Console
// controls are named in Japanese with the English name in parentheses (the console's language follows the account and
// may be English). A large number has its form in 万 in parentheses where it first appears, like “（10 万回）”.

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('ja');

export default function Body() {
  return (
    <>
      <p className="lead">
        2026 年 9 月 1 日から、Firebase Remote Config の料金は、アプリが構成をフェッチする頻度で決まるようになりました。1 日の最初の
        100,000 回（10 万回）のフェッチは、どのプランでも無料です。それを超えると、Blaze プロジェクトはフェッチごとに課金され、Spark
        プロジェクトはいずれスロットリングされます。ほとんどのアプリは無料枠に収まります。自分のアプリが収まるかどうかは、ユーザー数よりも、コードの中の
        1 つの設定、つまり最小フェッチ間隔で決まります。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>プロジェクトあたり 1 日 100,000 回未満のフェッチ</strong>: Spark でも Blaze でも、何も変わりません。
            <a className="underline underline-offset-2" href="#count">確認方法</a>
          </li>
          <li>
            <strong>無料枠を超えている Spark の既存プロジェクト</strong>: 2026 年 11 月 15 日より前に Blaze
            にアップグレードすると、課金の開始が 2026 年 12 月 1 日から 2027 年 2 月 1 日に移ります。
            <a className="underline underline-offset-2" href="#dates">日程</a>
          </li>
          <li>
            <strong>Blaze で無料枠を超えた分</strong>: 10,000 回あたり $0.06、1 日 10,000,000 回（1,000 万回）を超えた分は
            10,000 回あたり $0.01 です。1 日 1,000,000 回（100 万回）のフェッチで、月に約 $162 です。
            <a className="underline underline-offset-2" href="#estimate">見積もり</a>
          </li>
          <li>
            <strong>デフォルトの 12 時間の間隔</strong>では、1 台の端末のフェッチは 1 日 2
            回ほどに抑えられます。アプリが無料枠を超える原因は、それより短い間隔、<code>fetch(0)</code>、リアルタイム更新、サーバー側での読み込みです。
            <a className="underline underline-offset-2" href="#reduce">対策</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">料金</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark（無料）</th>
              <th>Blaze（従量課金制）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1 日 100,000 回までのフェッチ</th>
              <td>無料</td>
              <td>無料</td>
            </tr>
            <tr>
              <th scope="row">1 日 100,001～10,000,000 回</th>
              <td>30 日間の猶予期間のあと、スロットリング</td>
              <td>10,000 回あたり $0.06（1 回 $0.000006）</td>
            </tr>
            <tr>
              <th scope="row">1 日 10,000,000 回超</th>
              <td>スロットリング</td>
              <td>10,000 回あたり $0.01（1 回 $0.000001）</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing、ロールアウト、パーソナライズ</th>
              <td>含まれる</td>
              <td>含まれる</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          100,000 回は<strong>プロジェクトごと</strong>です。同じプロジェクトの Android アプリ、iOS
          アプリ、ウェブサイトは、この 100,000 回を共有します。
        </li>
        <li>
          <strong>1 日ごと</strong>でもあり、フェッチの少ない日が多い日の埋め合わせをすることはありません。1 日に 1,000,000
          回のフェッチがあったリリース日は、月のほかの日が 100,000 回を下回っていても $5.40 かかります。
        </li>
        <li>
          コードも SDK のバージョンも変える必要はありません。Firebase 側でフェッチを計測します。どちらのプランでも同じです。
        </li>
      </ul>

      <h2 id="dates">新しい料金がプロジェクトに適用される時期</h2>

      <p>
        2026 年 9 月 1 日より前に Remote Config を有効にしたプロジェクトには、まず移行期間があります。どの期間になるかは、プロジェクトのプランによります:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>プロジェクト</th>
              <th>新しいルールの適用開始</th>
              <th>1 日 100,000 回を超えた場合</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2026 年 9 月 1 日以降に Remote Config を使い始めた</td>
              <td>適用済み</td>
              <td>Spark: 30 日後にスロットリング。Blaze: 課金。</td>
            </tr>
            <tr>
              <td>既存、Blaze を利用中</td>
              <td>2027 年 2 月 1 日</td>
              <td>課金。対応は不要。</td>
            </tr>
            <tr>
              <td>既存、Spark を利用中で、2026 年 11 月 15 日より前に Blaze にアップグレード</td>
              <td>2027 年 2 月 1 日</td>
              <td>課金</td>
            </tr>
            <tr>
              <td>既存、Spark のまま</td>
              <td>2026 年 12 月 1 日</td>
              <td>30 日後にスロットリング</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        11 月 15 日から 12 月 1 日のあいだにアップグレードした Spark プロジェクトがどうなるかは、料金ページに書かれていません。そうするつもりなら、12 月 1
        日から課金されるものと考えてください。
      </p>

      <h3 id="upgrade-before-november-15">11 月 15 日より前にアップグレードすべきか</h3>

      <ul>
        <li>
          <strong>プロジェクトのフェッチが 1 日 100,000 回未満なら</strong>、その必要はありません。Spark はこれまでどおり使えますし、Blaze
          も同じです。
        </li>
        <li>
          <strong>それより多い、または近いなら</strong>、11 月 15 日より前にアップグレードすると、何かが課金される前にフェッチを減らすための期間が 2
          か月（12 月と 1 月）できます。Spark での代わりはスロットリングで、ほとんどのアプリにとっては数ドルを払うより悪い結果です。
        </li>
        <li>
          Blaze ではプロジェクトが Cloud Billing アカウントにリンクされ、支出の上限はありません。ほかのプロダクトの無料枠はそのまま残り、支払うのはそれを超えた分だけです。アップグレードするときに予算アラートを設定しましょう（
          <a href="#alerts">後述</a>）。
        </li>
      </ul>

      <h3 id="throttling">Spark でスロットリングされると何が起きるか</h3>

      <p>
        Spark プロジェクトのフェッチが初めて 1 日 100,000 回を超えた日に、30 日間の猶予期間が始まります。その間、フェッチはすべてこれまでどおり処理されます。途中で使用量が無料枠を下回っても、カウントダウンは一時停止もリセットもされません。31
        日目からは、毎日 100,000 回目より後のフェッチが拒否されます。アプリは動き続けますが、フェッチを拒否された端末は、すでに持っている値か、アプリ内のデフォルト値のままになります。ロールアウトも
        A/B テストもキルスイッチも、その端末には届きません。使用量が上限に近づくと、プロジェクトの管理者にメールが届き、コンソールにバナーが表示されます。受信トレイに警告が届いたら、それが確認するタイミングです。
      </p>

      <h2 id="count">フェッチ数を数える</h2>

      <p>フェッチとは、Remote Config サーバーに届くリクエストのことです:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>カウントされる</th>
              <th>カウントされない</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                サーバーに届く <code>fetch()</code> と <code>fetchAndActivate()</code>
              </td>
              <td>最小フェッチ間隔内の同じ呼び出し（SDK が端末上で応答する）</td>
            </tr>
            <tr>
              <td>リアルタイム更新のあとのダウンロード</td>
              <td>リアルタイム接続を開いたままにすること</td>
            </tr>
            <tr>
              <td>REST API や Admin SDK でのテンプレートの読み取り（サーバーサイド Remote Config も含む）</td>
              <td>
                <code>activate()</code>、<code>getString()</code>、その他すべての端末上での値の読み取り
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        ほかの Firebase プロダクトが内部で行う呼び出しもカウントされません。プロジェクトのフェッチ数は、次の場所で確認できます:
      </p>

      <ul>
        <li>
          <strong>Firebase コンソール</strong>:{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">使用量と請求額（Usage and billing）</a>の Remote Config
          セクション。Spark では、割り当ての進捗状況カードに、100,000 回に対するその日のフェッチ数が表示されます。Blaze
          では、棒グラフが各日のフェッチ数を料金階層ごとに分けて表示します。
        </li>
        <li>
          <strong>Google Cloud コンソール</strong>: IAM と管理（IAM &amp; Admin） &gt; 割り当てとシステム上限（Quotas &amp;
          System Limits）を開き、<code>firebaseremoteconfig.googleapis.com</code>{' '}
          で絞り込みます。どちらのプランでも使えます。Blaze では、Cloud Billing のレポートで、料金が SKU{' '}
          <em>Fetch Requests</em> に計上されます。2026 年 9 月 1 日以降に作成されたプロジェクトは{' '}
          <code>37B1-4623-6F54</code>、それより前のプロジェクトは <code>598C-0184-404A</code> です。
        </li>
      </ul>

      <p>
        次に、普段の 1 日のフェッチ数を、Analytics でのその日のアクティブ ユーザー数で割ります。デフォルトの 12
        時間の間隔でリアルタイム リスナーがなければ、1 台の端末がフェッチできるのは 1 日に 2 回ほどまでなので、結果は 2
        以下になります。複数の端末にアプリを入れているユーザーや、複数のブラウザからウェブサイトにアクセスするユーザーが多ければ、少し多くなります。2
        を大きく超えるなら、コードのどこかが間隔を飛ばしています。どこを見ればよいかは
        <a href="#reduce">余分なフェッチのセクション</a>で説明しています。
      </p>

      <h2 id="estimate">アプリが支払う金額</h2>

      <p>
        1 日のフェッチ数は、1 日のアクティブ ユーザー数に、ユーザー 1 人あたりの 1 日のフェッチ数を掛けたものです。自分の数字か、リリース後に見込む数字を入れてください:
      </p>

      <FetchCalculator lang="ja" />

      <p>いくつかの規模での例です（Blaze、同じ日が 30 日続く月の場合）:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>1 日のアクティブ ユーザー数</th>
              <th>ユーザー 1 人あたりのフェッチ数</th>
              <th>1 日のフェッチ数</th>
              <th>Blaze での 1 か月</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        1 日のユーザーが 1,000,000 人なら、1 人あたりのフェッチを 10 回から 2 回に減らすと、月に約 $1,440
        節約できます。逆に見ると、無料の 100,000 回に収まる 1 日のユーザー数は次のとおりです:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>ユーザー 1 人あたりの 1 日のフェッチ数</th>
              <th>無料で収まる目安</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">1 日のアクティブ ユーザー {count.format(FREE_FETCHES / perUser)} 人</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">余分なフェッチの原因と減らし方</h2>

      <p>
        どのフェッチ メソッドも、最初に最小フェッチ間隔を確認します。間隔内であれば、SDK はすでに持っている値を返し、リクエストは送られません。そのため、アプリのフェッチ数は、この間隔の設定と、間隔を迂回する少数の要因で決まります。まず、コードの中でこの間隔を設定している箇所と、飛ばしている箇所をすべて見つけましょう:
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. 本番環境に残った短いフェッチ間隔</h3>

      <p>
        デフォルトは、Android、Apple プラットフォーム、ウェブ、Flutter のいずれでも 12
        時間です。それより短い値は、開発用の設定やサンプルから入り込みます。Firebase 自身の Flutter のスタートガイドのコードは「頻繁に更新できるように」1
        時間に設定しており、多くのチュートリアルがそれを写しています。そのままリリースすると、1 時間の間隔では、前回のフェッチから 1
        時間以上たって始まるセッションごとに各端末が 1 回フェッチでき、最大で 1 日 24
        回になります。短い値はデバッグ ビルドだけにとどめましょう:
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        めったに変わらない値については、Firebase はさらに長い 24 時間や 48
        時間を勧めています。変更をすばやくユーザーに届けるために間隔を短くしていたのなら、リアルタイム更新（<a href="#real-time">4</a>）を使えば、セッションごとに
        1 回ではなく、変更ごとに 1 回のフェッチで同じことができます。
      </p>

      <h3 id="fetch-zero">2. 「Remote Config が更新されない」の対処で入れた fetch(0)</h3>

      <p>
        「新しい値が反映されない」という質問によくある回答が、フェッチの呼び出しに 0 の間隔を渡すことです。Android と Apple
        プラットフォームでは、この引数が設定より優先されるので、間隔をどう設定していても、呼び出しは毎回サーバーに届きます:
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        引数を削除して、設定した間隔を適用させましょう。それでもユーザーに見える値は 12 時間以内に更新され、リアルタイム
        リスナーがあればすぐに更新されます。
      </p>

      <h3 id="every-screen">3. 画面ごと、再開ごと、バックグラウンドでの起動ごとのフェッチ</h3>

      <p>
        各画面の初期化、<code>onResume</code> のたび、コンポーネントのマウントのたびに行うフェッチや、プッシュ
        メッセージやバックグラウンド ジョブがアプリを起動したときにも実行される <code>Application.onCreate</code>{' '}
        でのフェッチは、間隔が許す範囲のフェッチを何倍にも増やします。12
        時間の間隔なら、そうした呼び出しのほとんどは端末上で応答されるので、増える分はわずかです。短い間隔や <code>fetch(0)</code>{' '}
        と組み合わさると、ここが大量のフェッチの原因になります。フェッチはアプリがフォアグラウンドで起動したときに 1
        回だけ行い、ほかの場所ではゲッターで値を読み取りましょう。Firebase はバックグラウンドでのフェッチを「ゴースト
        フェッチ」と呼び、最初に監査すべきものの 1 つに挙げています。
      </p>

      <h3 id="real-time">4. リアルタイム更新と頻繁な公開</h3>

      <p>
        リアルタイム リスナーは、アプリがフォアグラウンドにある間、接続を開いたままにします。この接続は無料です。新しいテンプレート
        バージョンを公開すると、リッスンしているすべての端末がそれをダウンロードし、そのダウンロードはそれぞれ、間隔を無視するフェッチになります。古いバージョンを持ったまま後でアプリを開いた端末も、同じようにダウンロードします。そのため、公開するたびに、変更の内容にかかわらず、次の公開までにアプリを実行する端末
        1 台につき最大 1 回のフェッチがかかります。
      </p>

      <p>
        端末 200,000 台（20 万台）で 1 日に 10 回公開すると、リアルタイムだけで最大 2,000,000 回（200 万回）のフェッチになり、10,000
        回あたり $0.06 で、その日は約 $12 です。小さな公開を何度も行うのではなく、編集をまとめて 1
        回で公開し、リスナーはキルスイッチのように即座の変更が重要な場所にだけ追加しましょう。
      </p>

      <h3 id="server">5. サーバーへのリクエストごとのテンプレートの読み込み</h3>

      <p>
        まだプレビュー版のサーバーサイド Remote Config は、Admin SDK でテンプレート全体をダウンロードし、そのダウンロードはそれぞれがフェッチです。Cloud
        Functions の関数や Cloud Run のハンドラの中で <code>getServerTemplate()</code>{' '}
        を呼び出すと、リクエストごとに 1 回フェッチすることになり、アクセスの多いエンドポイント 1 つだけで 1 日 100,000
        回を超えることがあります。サーバー インスタンスごとに 1 回読み込み、タイマーで更新しましょう:
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        10 分ごとの更新は、トラフィックにかかわらず、実行中のインスタンス 1 つにつき 1 日 144 回のフェッチです。REST API
        でテンプレートを読み取るスクリプトや CI ジョブもカウントされますが、問題になるほどの回数になることはまれです。
      </p>

      <h2 id="alerts">Blaze に移行したら予算アラートを設定する</h2>

      <p>
        Blaze には厳密な上限がありません。Google Cloud コンソールで<strong>お支払い（Billing）</strong> &gt;{' '}
        <strong>予算とアラート（Budgets &amp; alerts）</strong>を開き、上の計算ツールで出た金額に近い額で、プロジェクトの予算を作成します。デフォルトでは、金額の
        50%、90%、100% で請求先アカウントの管理者にメールが送られます。支出は止まらないので、最初のメールが届いたら、使用量と請求額（Usage and
        billing）ページの Remote Config のグラフを確認する合図と考えてください。
      </p>

      <h2 id="faq">よくある質問</h2>

      <h3>Firebase Remote Config は今も無料で使えますか？</h3>
      <p>
        プロジェクトあたり 1 日 100,000 回のフェッチまでは、Spark でも Blaze でも無料です。端末上での値の読み取り、A/B
        Testing、ロールアウト、パーソナライズに追加料金はかかりません。1 日 100,000 回を超えると、Blaze プロジェクトは 10,000
        回あたり $0.06 を支払い、Spark プロジェクトは 30 日間の猶予期間のあとスロットリングされます。
      </p>

      <h3>既存のプロジェクトでは、Remote Config の課金はいつから始まりますか？</h3>
      <p>
        Blaze のプロジェクトは 2027 年 2 月 1 日からです。Spark のプロジェクトは課金されません。2026 年 12 月 1 日から 100,000
        回の上限が適用されます。ただし、2026 年 11 月 15 日より前に Blaze にアップグレードした場合は、2027 年 2 月 1
        日から課金が始まります。
      </p>

      <h3>100,000 回の上限はアプリごとですか、プロジェクトごとですか？</h3>
      <p>プロジェクトごとです。Firebase プロジェクトに登録されたすべてのアプリで共有します。</p>

      <h3>コードの変更や SDK のアップデートは必要ですか？</h3>
      <p>
        いいえ。計測は Firebase のサーバーで行われ、Spark と Blaze の切り替えにもアプリの変更は必要ありません。コードの変更が意味を持つのは、フェッチを減らしたい場合だけです。
      </p>

      <h3>リアルタイム Remote Config を使うと料金は高くなりますか？</h3>
      <p>
        開いている接続はカウントされません。カウントされるのは、公開後に新しいテンプレート
        バージョンをダウンロードするたびで、端末ごとに 1 回、最小フェッチ間隔を無視して発生します。
      </p>

      <h3>Remote Config の新しい値がユーザーに反映されないのはなぜですか？</h3>
      <p>
        たいていは最小フェッチ間隔が原因です。デフォルトでは端末は値を最大 12 時間保持し、フェッチした値は <code>activate()</code>{' '}
        のあとでしか適用されません。新しい料金体系になってからは、1 日 100,000 回を超えるようになって 30 日を過ぎた Spark
        プロジェクトは、スロットリングされることもあります。間隔を短くする前に、使用量と請求額（Usage and billing）の Remote Config
        セクションを確認してください。間隔を短くすると、スロットリングが悪化します。
      </p>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Remote Config の料金</a>:
          料金、移行の日程、フェッチとしてカウントされるもの、使用量の確認場所
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Remote Config のスロットリング
          </a>
          と
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            読み込み方法
          </a>
          : デフォルトの 12 時間と、それより優先されるもの
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            リアルタイム Remote Config
          </a>
          : 更新がダウンロードされる仕組み
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            サーバーサイド Remote Config
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Cloud Billing の予算とアラート
          </a>
        </li>
      </ul>
    </>
  );
}
