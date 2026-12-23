import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors and tables. The numbers and the
// arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on Seoul's Firestore
// prices. No line breaks inside a sentence: JSX turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        2027 年を目前に控えた 2026 年 11 月現在、新しく始めるウェブ・AI プロジェクトでは Supabase
        がデフォルトになっています。開発者調査のデータベース ランキング、npm のダウンロード数、AI
        アプリ ビルダーの標準バックエンドのどれもが Supabase を指しています。それでも Firebase
        はなかなか良い選択肢です。弱点とされてきた SQL と検索も 2025～2026 年に SQL Connect と Firestore Enterprise
        エディションで使えるようになり、モバイル アプリと小さなプロジェクトには今も Firebase のほうが向いています。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>新しいプロジェクトの主流は Supabase です。</strong>Stack Overflow の 2026
            年調査のデータベース ランキングでは 7.7% で Firestore（4.8%）を上回り、npm のダウンロード数はこの 1 年で Firebase
            を抜いて、その 1.8 倍になりました。
            <a className="underline underline-offset-2" href="#popular">根拠</a>
          </li>
          <li>
            <strong>プラットフォーム全体では、まだ Firebase のほうが大きいです。</strong>同じ調査のクラウド開発の項目では
            11.1% 対 6.9% で、Google Play の Android アプリの 77% に Firebase SDK が入っています。
            <a className="underline underline-offset-2" href="#installed">根拠</a>
          </li>
          <li>
            <strong>それでも Firebase はなかなか良い選択肢です。</strong>SQL（SQL Connect）と検索・結合（Firestore
            Enterprise）が加わり、プッシュ通知・クラッシュ レポート・分析・オフライン同期は Supabase
            にはない一式です。小さなプロジェクトなら、止まらない無料プランで長く続けられます。
            <a className="underline underline-offset-2" href="#firebase">良い理由</a>
          </li>
          <li>
            <strong>料金は規模で分かれます。</strong>小さなアプリなら Firebase はほぼ $0 で、読み取りが増えると Supabase
            のほうが安くなります。
            <a className="underline underline-offset-2" href="#pricing">計算</a>
          </li>
          <li>
            <strong>リレーショナル データ、移植性、料金の上限では Supabase が勝ります。</strong>
            <a className="underline underline-offset-2" href="#choose">どちらを選ぶか</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">主流は Supabase です</h2>

      <p>新しいプロジェクトで何が選ばれているかを示す指標は、ほとんどが Supabase に傾いています。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>指標</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: 過去 1 年によく使ったデータベース
              </th>
              <td className="tabular-nums">7.7%</td>
              <td className="tabular-nums">Firestore 4.8%、Realtime Database 4.2%</td>
            </tr>
            <tr>
              <th scope="row">同じ設問、経験 1～5 年の開発者</th>
              <td className="tabular-nums">12.4%</td>
              <td className="tabular-nums">Firestore 6.8%</td>
            </tr>
            <tr>
              <th scope="row">同じ設問、使った人のうち使い続けたい人の割合</th>
              <td className="tabular-nums">41.3%</td>
              <td className="tabular-nums">Firestore 34.0%、Realtime Database 38.7%</td>
            </tr>
            <tr>
              <th scope="row">同じ設問、来年使いたい人の割合</th>
              <td className="tabular-nums">5.8%</td>
              <td className="tabular-nums">Firestore 2.8%、Realtime Database 3.0%</td>
            </tr>
            <tr>
              <th scope="row">npm の月間ダウンロード数、クライアント・サーバー SDK の合計（2025 年 11 月 → 2026 年 10 月）</th>
              <td className="tabular-nums">2,579 万 → 1 億 6,242 万</td>
              <td className="tabular-nums">2,824 万 → 9,240 万</td>
            </tr>
            <tr>
              <th scope="row">会社が公表した規模</th>
              <td>
                開発者 1,000 万人近く、新しいデータベースの 60% 以上を AI ツールが作成、資金調達前の企業価値 100
                億ドル（2026 年 6 月）
              </td>
              <td>2021 年の「毎月 300 万のアプリ」以降、発表なし</td>
            </tr>
            <tr>
              <th scope="row">AI アプリ ビルダー</th>
              <td>Lovable と Bolt のデフォルトのバックエンドが Supabase ベース、v0 の連携先一覧にもある</td>
              <td>
                Google AI Studio が Firestore と Auth を接続（2026 年 3 月）。Lovable・Bolt・v0 にはデータベース連携なし
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">プラットフォーム全体では、まだ Firebase のほうが大きい</h3>

      <p>
        データベースだけでなく、認証、プッシュ通知、ホスティングまで含めたプラットフォームとして尋ねると、Firebase
        を使う人のほうが多くなります。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>指標</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: 過去 1 年によく使ったクラウド開発ツール
              </th>
              <td className="tabular-nums">6.9%</td>
              <td className="tabular-nums">11.1%</td>
            </tr>
            <tr>
              <th scope="row">同じ設問、使った人のうち使い続けたい人の割合</th>
              <td className="tabular-nums">45.2%</td>
              <td className="tabular-nums">38.6%</td>
            </tr>
            <tr>
              <th scope="row">同じ設問、来年使いたい人の割合</th>
              <td className="tabular-nums">5.4%</td>
              <td className="tabular-nums">6.3%</td>
            </tr>
            <tr>
              <th scope="row">Google Play の Android アプリのうち SDK を含む割合（AppBrain）</th>
              <td>集計なし</td>
              <td className="tabular-nums">76.7%</td>
            </tr>
            <tr>
              <th scope="row">Flutter パッケージの 30 日間のダウンロード数（pub.dev）</th>
              <td className="tabular-nums">131 万（supabase_flutter）</td>
              <td className="tabular-nums">590 万（共通パッケージ firebase_core）。Firestore だけなら 165 万</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        数字は割り引いて見てください。npm は同じ期間に react も約 4 倍になるほど全体が膨らんでいます（CI や AI
        エージェントによるインストールとみられます）。Supabase のデータベースのかなりの部分は Lovable
        のようなビルダーがユーザーの代わりに作ったもので、AppBrain は Firebase SDK を 1
        つでも含むアプリを数えるので、Firestore を使っている割合ではありません。2026 年の調査のデータベース設問の回答者（12,061
        人）は 2025 年の半分に届きません。それでも方向ははっきりしています。新しいウェブ・AI プロジェクトはまず Supabase
        を思い浮かべ、すでに動いているアプリ、特にモバイル アプリは Firebase 上のほうが多いのです。
      </p>

      <h2 id="firebase">それでも Firebase がなかなか良い理由</h2>

      <h3 id="caught-up">1. 弱点とされてきた部分が補われました</h3>

      <p>比較記事によく出てくる Firebase の弱点の多くは、2026 年 11 月時点では当てはまりません。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>よく言われること</th>
              <th>現在</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase には SQL がない</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext>（旧 Data Connect）がマネージド PostgreSQL（Cloud
                SQL）をつなぎます。2026 年 4 月の名称変更とともに、SQL の直接記述、リアルタイム更新、オフライン キャッシュが加わりました。クレジットカードなしで
                90 日間試せて、その後は月 $9.37 からです。
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore は検索と結合ができない</th>
              <td>
                Enterprise エディションの <Ext href={SRC.pipelines}>Pipeline クエリ</Ext>で、サブクエリによる結合（2026 年 4
                月）、テキスト・地理空間検索と条件付きの一括更新・削除（2026 年 10 月）が一般提供になりました。
              </td>
            </tr>
            <tr>
              <th scope="row">集計ができない</th>
              <td>
                <Ext href={SRC.aggregation}>count、sum、average</Ext> は Standard でも使え、グループごとの集計は Enterprise
                の Pipeline でできます。
              </td>
            </tr>
            <tr>
              <th scope="row">ベクトル検索は pgvector だけ</th>
              <td>
                Firestore の<Ext href={SRC.vectorSearch}>ベクトル（KNN）検索</Ext>は 2024 年 9 月から正式な機能です。
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore 独自の API に縛られる</th>
              <td>
                <Ext href={SRC.mongoCompat}>MongoDB 互換モード</Ext>（2025 年 8 月に一般提供）で作った Enterprise
                データベースは、MongoDB のドライバとツールで扱えます。既存の Firestore アプリに追加できる機能ではありません。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        ただし Pipeline クエリはリアルタイム リスナーとオフラインに対応しておらず、Enterprise
        エディションでしか使えません。エディションはあとから変えられないので、新しいデータベースなら先に{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise と Standard</PostLink> の記事を読んでください。
      </p>

      <h3 id="mobile">2. モバイル アプリに必要なものが一式そろっています</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>必要なもの</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">プッシュ通知</th>
              <td>Cloud Messaging（FCM）、無料</td>
              <td>
                なし。<Ext href={SRC.supabasePush}>公式ガイド</Ext>も FCM か Expo で送る
              </td>
            </tr>
            <tr>
              <th scope="row">クラッシュ レポート</th>
              <td>Crashlytics、モバイルは無料</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">アプリ分析、A/B テスト</th>
              <td>Analytics、A/B Testing、無料</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">リモート設定</th>
              <td>
                Remote Config、1 日 10 万回のフェッチまで無料（
                <PostLink slug="firebase-remote-config-pricing">料金</PostLink>）
              </td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">テスト ビルドの配布</th>
              <td>App Distribution、無料</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">オフライン同期</th>
              <td>
                Firestore SDK に<Ext href={SRC.offline}>内蔵</Ext>（Android・Apple はデフォルトで有効）
              </td>
              <td>
                なし。<Ext href={SRC.supabaseOffline}>PowerSync</Ext> などのパートナー ツールを組み合わせる
              </td>
            </tr>
            <tr>
              <th scope="row">公式クライアント SDK</th>
              <td>Web、Android、Apple、Flutter、Unity、C++</td>
              <td>JavaScript、Flutter、Swift、Python（ベータ）、C#。Kotlin はコミュニティによる管理</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        バックエンドを Supabase で組んでも、プッシュ通知は公式ガイドどおり FCM か Expo
        を経由し、クラッシュ レポートとアプリ分析は Firebase でもほかのサービスでも別に組み込む必要があります。Supabase
        も<Ext href={SRC.supabaseVsFirebase}>自社の比較ページ</Ext>で、Firebase のオフライン対応と SDK
        の成熟度を認めています。
      </p>

      <h3 id="free">3. 小さなプロジェクトは無料で長く続けられます</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase（Spark）</th>
              <th>Supabase（Free）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">使わないと止まるか</th>
              <td>止まらない</td>
              <td>
                7 日間アクティビティが少ないと<Ext href={SRC.supabasePausing}>一時停止</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">無料プロジェクト</th>
              <td>
                アカウントあたり<Ext href={SRC.projectQuota}>通常 5～10 個</Ext>、それぞれに無料枠
              </td>
              <td>アクティブなもの 2 個</td>
            </tr>
            <tr>
              <th scope="row">データベース</th>
              <td>Firestore（Standard）1 GiB、1 日に読み取り 5 万・書き込み 2 万</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">認証</th>
              <td>
                電話認証以外のほとんどが<Ext href={SRC.noCostProducts}>ユーザー数に関係なく無料</Ext>。MFA・SAML には
                Identity Platform が必要で、Spark では <Ext href={SRC.authLimits}>1 日 3,000 人</Ext>が上限
              </td>
              <td>
                5 万 MAU、<Ext href={SRC.supabaseTotp}>TOTP MFA</Ext> を含む。標準のメールはチーム メンバー宛てのみ、
                <Ext href={SRC.supabaseSmtp}>1 時間に 2 通</Ext>までなので外部の SMTP が必要
              </td>
            </tr>
            <tr>
              <th scope="row">ファイル ストレージ</th>
              <td>
                なし（<Ext href={SRC.storageOnBlaze}>2026 年 2 月から</Ext> Blaze が必要）
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">サーバー関数</th>
              <td>なし（Blaze が必要）</td>
              <td>月 50 万回</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        ファイル ストレージや関数のために Blaze にアップグレードしても、月額の基本料金はなく、無料枠もそのままです。ただし請求先アカウントをリンクする必要があり、Firestore
        には超えたら止まる上限がありません。Supabase の有料プラン（Pro）は月 $25 からです。
      </p>

      <h2 id="supabase">Supabase がはっきり勝るところ</h2>

      <ul>
        <li>
          <strong>リレーショナル データ。</strong>本物の Postgres なので、外部キー制約、SQL の結合、
          <Ext href={SRC.supabaseExtensions}>50 を超える拡張機能</Ext>（pgvector を含む）を 1
          つのデータベースで使えます。Firebase では SQL Connect を別に追加する必要があり、そうするとデータが Firestore と
          Postgres に分かれます。
        </li>
        <li>
          <strong>ロックインされにくいです。</strong>プラットフォームがオープンソース（Apache-2.0）なので Docker を使って
          <Ext href={SRC.selfHosting}>自分で立ち上げられ</Ext>、データは標準の Postgres のまま持ち出せます。Firebase
          はセルフホストできず（<Ext href={SRC.emulator}>エミュレータ</Ext>は本番用ではありません）、Firestore の
          <Ext href={SRC.firestoreExport}>マネージド エクスポート</Ext>は Blaze でしか使えず、JSON ではなく LevelDB
          形式で出力されます。
        </li>
        <li>
          <strong>料金に上限をかけられます。</strong>Pro プランは
          <Ext href={SRC.supabaseSpendCap}>支出上限（spend cap）</Ext>
          がデフォルトで有効で、含まれる使用量を超える利用を止めます。ただしディスク使用量が約 7 GB（8 GB の
          90%）を超えたら、ディスクを拡張するには<Ext href={SRC.supabaseDiskSize}>この上限をオフにする</Ext>
          必要があります。Firebase の予算アラートは Firestore を止めず、2026 年に導入された
          <Ext href={SRC.firebaseSpendCaps}>支出上限</Ext>も Cloud Functions、App Hosting、AI Logic
          など一部のサービスにしか適用されません。
        </li>
        <li>
          <strong>AI ビルダーや Postgres のツールとそのままつながります。</strong>Lovable・Bolt のデフォルトであり、PR
          ごとに別のデータベースを立ち上げる<Ext href={SRC.branching}>ブランチング</Ext>や、Postgres 向けの
          ORM・マイグレーション ツールもそのまま使えます。
        </li>
      </ul>

      <h2 id="pricing">料金: 小さいうちは Firebase、読み取りが増えたら Supabase</h2>

      <p>
        課金の仕組みが違います。Firebase はドキュメントを読み書きするたびに料金がかかり、Supabase は月 $25（Pro）に加えて、プロジェクトごとに選ぶコンピュート（サーバーのサイズ）の料金を払います。同じアプリを両方の方式で計算するとこうなります。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>アプリ（1 か月）</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">サイド プロジェクト: 1,000 MAU、1 日の読み取り 2 万、データ 0.8 GB</th>
              <td className="tabular-nums">$0</td>
              <td className="tabular-nums">$25（500 MB を超えるので Pro）。500 MB 以下で毎週使うなら $0</td>
            </tr>
            <tr>
              <th scope="row">成長中: 5 万 MAU、1 日の読み取り 200 万・書き込み 50 万、データ 20 GB、転送 200 GB</th>
              <td className="tabular-nums">約 $56</td>
              <td className="tabular-nums">約 $32（Small）～$77（Medium）</td>
            </tr>
            <tr>
              <th scope="row">読み取りが多いアプリ: 上と同じで、1 日の読み取り 1,000 万、転送 1 TB</th>
              <td className="tabular-nums">約 $224</td>
              <td className="tabular-nums">約 $145（Medium）～$195（Large）</td>
            </tr>
            <tr>
              <th scope="row">認証のみ: 50 万 MAU</th>
              <td className="tabular-nums">$0。MFA のために Identity Platform にアップグレードすると $2,115</td>
              <td className="tabular-nums">$1,300（Pro に含まれる 10 万人を超えた分、TOTP MFA を含む）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Firebase は <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> の us-central1 の単価と{' '}
        <Ext href={SRC.identityPricing}>Identity Platform</Ext> の料金、Supabase は{' '}
        <Ext href={SRC.supabasePricing}>Pro プラン</Ext>と<Ext href={SRC.supabaseCompute}>コンピュート</Ext>
        の料金で計算しました。同じデータが両方で同じ容量を占めると仮定し、ファイル ストレージと関数は除いています。Firestore
        はクエリごとの最低 1 回分、offset で飛ばしたドキュメント、セキュリティ ルールの <code>get()</code>・
        <code>exists()</code>{' '}
        の呼び出しも読み取りとして数えるので、実際の読み取りは増えがちです。必要なコンピュートはクエリ次第なので範囲で示し、データ 20
        GB の 2 つの例は Supabase の支出上限をオフにした状態です。
      </p>

      <p>
        小さなアプリなら Firebase はほぼ無料で、読み取りが増えるほど、ドキュメントごとに課金される Firebase
        が先に高くなります。ユーザーが数十万人になれば、MFA・SAML が要らない限り、認証は Firebase が有利です。Supabase
        はコンピュートのサイズで費用が決まるので、負荷を測ってから選んでください。
      </p>

      <h2 id="caveats">選ぶ前に知っておきたい弱点</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>サービスの終了が多いです。</strong>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> は 2025 年 8 月に停止し、
          <Ext href={SRC.studioSunset}>Firebase Studio</Ext>（2027 年 3 月 22 日）、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>（2027 年 3 月 31 日）、
          <Ext href={SRC.mlSunset}>Firebase ML</Ext>（2027 年 6 月 15 日）、
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>（2027 年 9 月 30 日）も終了を控えています。
        </li>
        <li>
          <strong>無料の範囲が狭まっています。</strong>Cloud Storage は 2026 年 2 月から Blaze でしか使えず、
          <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> は 2026 年 9 月から、1 日 10 万回のフェッチを超えると Blaze では課金され、Spark ではリクエストが制限されるようになりました（既存のプロジェクトは
          Spark が 2026 年 12 月、Blaze が 2027 年 2 月から）。
        </li>
        <li>
          <strong>Google 側の問題でアプリが止まることもあります。</strong>2026 年 9 月 29 日には、Google
          のサーバーが返した 1 つのレスポンスが原因で、何も新しくデプロイしていない iOS アプリが Firebase Analytics SDK
          の中で<Ext href={SRC.iosCrash}>クラッシュ</Ext>しました。
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>有料プランではプロジェクトごとにコンピュート料金がかかります。</strong>Pro の $10 クレジットは Micro（月約
          $10）1 つ分なので、プロジェクトが増えるたびにその分が加わり、接続数もコンピュートのサイズに縛られます（Micro
          は直接接続 60 個）。
        </li>
        <li>
          <strong>可用性の保証が弱いです。</strong>稼働率の <Ext href={SRC.supabaseSla}>SLA</Ext> は Enterprise
          プランにしかなく（99.9%）、通常のプロジェクトは Postgres 1 台で動いていて
          <Ext href={SRC.multigres}>自動フェイルオーバーがありません</Ext>。2026 年 2 月 12 日には、Supabase 自身の設定ミスで
          us-east-2 リージョンのすべてのサービスが <Ext href={SRC.supabaseIncident}>3 時間 42 分</Ext>
          停止しました。Firestore の <Ext href={SRC.firestoreSla}>SLA</Ext> は 99.999%（マルチリージョン）、99.99%（リージョン）です。
        </li>
        <li>
          <strong>RLS のミスがそのままデータの露出になります。</strong>2026 年 10 月の{' '}
          <Ext href={SRC.upguard}>UpGuard のレポート</Ext>は、Supabase を使っている形跡のあるドメイン約 30
          万件を調べ、誰でも読めるテーブルがあるデータベースを 16,326
          個見つけました。プラットフォームの欠陥ではなくアプリの設定の問題で（Firebase
          もセキュリティ ルールの書き方を誤れば同じです）、Supabase は 2026 年 10 月 30 日から新しいテーブルを API に
          <Ext href={SRC.explicitGrants}>自動では公開しなくなりました</Ext>。
        </li>
        <li>
          <strong>変更が多いです。</strong>従来の anon・service_role キーは{' '}
          <Ext href={SRC.apiKeys}>2026 年末までに非推奨（deprecated）</Ext>
          になる予定なので、古いチュートリアルや AI が書いたコードは新しいキーに移行する必要があります。Queues と Vault
          はアルファ、Cron はベータです（<Ext href={SRC.supabaseFeatures}>機能一覧</Ext>）。
        </li>
      </ul>

      <h2 id="choose">こんなときはこちら</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>状況</th>
              <th>選ぶもの</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">プッシュ通知、クラッシュ レポート、分析が必要なモバイル アプリ</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">オフラインでも動く必要があるアプリ</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">トラフィックが少ないまま無料で長く動かしておくサイド プロジェクト</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">MFA なしで数十万人以上のユーザーを受け入れるアプリ</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">リレーショナル データで、SQL、結合、外部キーが中心になるアプリ</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">読み取りと転送が非常に多いアプリ</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">Lovable・Bolt などの AI ビルダーや Postgres のツールで作るアプリ</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">あとで移行したりセルフホストしたりする可能性があるアプリ</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">データが小さく、月額料金に上限が欠かせないアプリ</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        組み合わせて使っても構いません。Supabase は{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth をサードパーティ認証として</Ext>
        公式にサポートしているので、認証とプッシュ通知・クラッシュ レポートは Firebase に置き、データだけを Supabase
        に置くこともできます。
      </p>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 のデータベース</Ext>、<Ext href={SRC.soCloud}>クラウド開発</Ext>、
          <Ext href={SRC.soMethodology}>調査方法</Ext>、<Ext href={SRC.npmSupabase}>npm supabase-js</Ext>、
          <Ext href={SRC.npmFirebase}>firebase</Ext>、<Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>、
          <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>、<Ext href={SRC.pubFirebase}>firebase_core</Ext>、
          <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>、<Ext href={SRC.appBrain}>AppBrain</Ext>: 利用状況
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase のシリーズ F</Ext>、<Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>、
          <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>、<Ext href={SRC.boltCloud}>Bolt Cloud</Ext>、
          <Ext href={SRC.v0Databases}>v0 のデータベース</Ext>、<Ext href={SRC.aiStudio}>Google AI Studio との連携</Ext>
          : 規模と AI ビルダー
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>SQL Connect の発表</Ext>、<Ext href={SRC.sqlConnectPricing}>SQL Connect の料金</Ext>、
          <Ext href={SRC.firestoreReleaseNotes}>Firestore リリースノート</Ext>、<Ext href={SRC.pipelines}>Pipeline</Ext>、
          <Ext href={SRC.aggregation}>集計</Ext>、<Ext href={SRC.vectorSearch}>ベクトル検索</Ext>、
          <Ext href={SRC.mongoCompat}>MongoDB 互換</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase の料金</Ext>、<Ext href={SRC.noCostProducts}>Firebase の無料プロダクト</Ext>、
          <Ext href={SRC.authLimits}>Authentication の上限</Ext>、<Ext href={SRC.offline}>Firestore のオフライン</Ext>、
          <Ext href={SRC.projectQuota}>プロジェクトの上限</Ext>、<Ext href={SRC.storageOnBlaze}>Storage の料金プラン変更</Ext>、
          <Ext href={SRC.supabasePush}>Supabase のプッシュ通知</Ext>、<Ext href={SRC.supabaseOffline}>PowerSync</Ext>、
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>、<Ext href={SRC.supabasePausing}>一時停止</Ext>、
          <Ext href={SRC.supabaseTotp}>Supabase TOTP MFA</Ext>、<Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>、
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore の料金</Ext>、<Ext href={SRC.identityPricing}>Identity Platform の料金</Ext>、
          <Ext href={SRC.supabasePricing}>Supabase の料金</Ext>、<Ext href={SRC.supabaseCompute}>コンピュートとディスク</Ext>、
          <Ext href={SRC.supabaseDiskSize}>データベースのサイズ</Ext>、<Ext href={SRC.supabaseSpendCap}>Supabase の支出上限</Ext>、
          <Ext href={SRC.firebaseSpendCaps}>Firebase の支出上限</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres の拡張機能</Ext>、<Ext href={SRC.selfHosting}>セルフホスティング</Ext>、
          <Ext href={SRC.branching}>ブランチング</Ext>、<Ext href={SRC.emulator}>Firebase エミュレータ</Ext>、
          <Ext href={SRC.firestoreExport}>Firestore のエクスポート</Ext>、
          <Ext href={SRC.firebaseAuthOnSupabase}>Supabase の Firebase Auth サポート</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>、<Ext href={SRC.studioSunset}>Firebase Studio</Ext>、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>、<Ext href={SRC.mlSunset}>Firebase ML</Ext>、
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>、<Ext href={SRC.remoteConfigPricing}>Remote Config の料金</Ext>、
          <Ext href={SRC.iosCrash}>iOS の Analytics クラッシュ</Ext>: Firebase の変化
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>、<Ext href={SRC.supabaseSla}>Supabase SLA</Ext>、
          <Ext href={SRC.multigres}>Multigres</Ext>、<Ext href={SRC.supabaseIncident}>2026 年 2 月の障害</Ext>、
          <Ext href={SRC.upguard}>UpGuard の調査</Ext>、<Ext href={SRC.explicitGrants}>テーブル公開の変更</Ext>、
          <Ext href={SRC.apiKeys}>API キーの変更</Ext>、<Ext href={SRC.supabaseFeatures}>Supabase の機能一覧</Ext>
        </li>
      </ul>
    </>
  );
}
