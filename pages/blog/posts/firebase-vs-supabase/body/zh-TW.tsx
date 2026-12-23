import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors and tables.
// The numbers and the arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on
// Seoul's Firestore prices. No line breaks inside a sentence: JSX turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        2027 年將至。截至 2026 年 11 月，新啟動的網頁和 AI 專案預設選的是 Supabase。開發者調查的資料庫排名、npm
        下載量、AI 應用程式建構工具的預設後端，全都指向 Supabase。不過 Firebase 依然相當不錯。過去被視為弱點的 SQL
        和搜尋，也在 2025 至 2026 年隨著 SQL Connect 和 Firestore Enterprise 版補上了，而且它仍然更適合行動應用程式和小型專案。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>新專案的主流是 Supabase。</strong>在 Stack Overflow 2026 調查的資料庫排名中，它以 7.7% 領先 Firestore（4.8%），npm
            下載量也在一年內超越 Firebase，達到其 1.8 倍。
            <a className="underline underline-offset-2" href="#popular">數據</a>
          </li>
          <li>
            <strong>以整個平台來看，Firebase 仍然比較大。</strong>同一份調查的雲端開發項目是 11.1% 對 6.9%，Google Play 上
            77% 的 Android 應用程式內含 Firebase SDK。
            <a className="underline underline-offset-2" href="#installed">數據</a>
          </li>
          <li>
            <strong>不過 Firebase 依然相當不錯。</strong>它有了 SQL（SQL Connect）以及搜尋和聯結（Firestore
            Enterprise），而推播、當機報告、分析和離線同步這一整套是 Supabase 沒有的。小型專案靠不會暫停的免費方案就能用很久。
            <a className="underline underline-offset-2" href="#firebase">不錯的理由</a>
          </li>
          <li>
            <strong>費用依規模而定。</strong>小型應用程式用 Firebase 幾乎是 US$0，讀取變多時 Supabase 比較便宜。
            <a className="underline underline-offset-2" href="#pricing">計算</a>
          </li>
          <li>
            <strong>關聯式資料、可攜性和費用上限，Supabase 比較好。</strong>
            <a className="underline underline-offset-2" href="#choose">何時選哪個</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">主流是 Supabase</h2>

      <p>能看出新專案選擇什麼的指標，大多偏向 Supabase。</p>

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
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>：過去一年大量使用的資料庫
              </th>
              <td className="tabular-nums">7.7%</td>
              <td className="tabular-nums">Firestore 4.8%、Realtime Database 4.2%</td>
            </tr>
            <tr>
              <th scope="row">同一題，年資 1 至 5 年的開發者</th>
              <td className="tabular-nums">12.4%</td>
              <td className="tabular-nums">Firestore 6.8%</td>
            </tr>
            <tr>
              <th scope="row">同一題，用過的人中想繼續使用的比例</th>
              <td className="tabular-nums">41.3%</td>
              <td className="tabular-nums">Firestore 34.0%、Realtime Database 38.7%</td>
            </tr>
            <tr>
              <th scope="row">同一題，明年想使用的比例</th>
              <td className="tabular-nums">5.8%</td>
              <td className="tabular-nums">Firestore 2.8%、Realtime Database 3.0%</td>
            </tr>
            <tr>
              <th scope="row">npm 每月下載量，用戶端與伺服器 SDK 合計（2025 年 11 月 → 2026 年 10 月）</th>
              <td className="tabular-nums">2,579 萬 → 1 億 6,242 萬</td>
              <td className="tabular-nums">2,824 萬 → 9,240 萬</td>
            </tr>
            <tr>
              <th scope="row">公司公布的規模</th>
              <td>近 1,000 萬名開發者，60% 以上的新資料庫由 AI 工具建立，投資前估值 100 億美元（2026 年 6 月）</td>
              <td>自 2021 年的「每月 300 萬個應用程式」之後未再公布</td>
            </tr>
            <tr>
              <th scope="row">AI 應用程式建構工具</th>
              <td>Lovable 和 Bolt 的預設後端以 Supabase 為基礎，v0 的整合清單中也有它</td>
              <td>Google AI Studio 可以接上 Firestore 和 Auth（2026 年 3 月）。Lovable、Bolt、v0 沒有它的資料庫整合</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">以整個平台來看，Firebase 仍然比較大</h3>

      <p>如果問的不只是資料庫，而是連同驗證、推播、代管在內的整個平台，使用 Firebase 的人比較多。</p>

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
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>：過去一年大量使用的雲端開發工具
              </th>
              <td className="tabular-nums">6.9%</td>
              <td className="tabular-nums">11.1%</td>
            </tr>
            <tr>
              <th scope="row">同一題，用過的人中想繼續使用的比例</th>
              <td className="tabular-nums">45.2%</td>
              <td className="tabular-nums">38.6%</td>
            </tr>
            <tr>
              <th scope="row">同一題，明年想使用的比例</th>
              <td className="tabular-nums">5.4%</td>
              <td className="tabular-nums">6.3%</td>
            </tr>
            <tr>
              <th scope="row">Google Play 上內含該 SDK 的 Android 應用程式比例（AppBrain）</th>
              <td>沒有統計</td>
              <td className="tabular-nums">76.7%</td>
            </tr>
            <tr>
              <th scope="row">Flutter 套件 30 天下載量（pub.dev）</th>
              <td className="tabular-nums">131 萬（supabase_flutter）</td>
              <td className="tabular-nums">590 萬（共用套件 firebase_core）。單看 Firestore 是 165 萬</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        看這些數字要打點折扣。npm 整體都在膨脹，同期間連 react 也成長到約 4 倍（看來是 CI 和 AI 代理程式的安裝所致）。Supabase
        的資料庫有相當多是 Lovable 這類建構工具替使用者建立的；AppBrain 只要應用程式內含任何一個 Firebase SDK 就計入，所以這並不是使用
        Firestore 的比例。2026 年調查中資料庫題目的回答者（12,061 人）不到 2025 年的一半。儘管如此，方向很清楚：新的網頁和 AI
        專案會先想到 Supabase，而已經在運作的應用程式，特別是行動應用程式，更多是建立在 Firebase 上。
      </p>

      <h2 id="firebase">為什麼 Firebase 依然相當不錯</h2>

      <h3 id="caught-up">1. 過去被視為弱點的部分已經補上</h3>

      <p>比較文章中常提到的 Firebase 弱點，有不少到 2026 年 11 月已經不成立。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>常見說法</th>
              <th>現在</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase 沒有 SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext>（舊稱 Data Connect）可以接上代管的 PostgreSQL（Cloud
                SQL）。2026 年 4 月改名時，加入了直接撰寫 SQL、即時更新和離線快取。不必綁信用卡就能試用 90 天，之後每月 US$9.37 起。
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore 不能搜尋和聯結</th>
              <td>
                Enterprise 版的 <Ext href={SRC.pipelines}>Pipeline 查詢</Ext>已正式推出子查詢聯結（2026 年 4 月），以及文字和地理空間搜尋、依條件批次更新和刪除（2026
                年 10 月）。
              </td>
            </tr>
            <tr>
              <th scope="row">不能匯總</th>
              <td>
                <Ext href={SRC.aggregation}>count、sum、average</Ext> 在 Standard 也能用，分組匯總則可以在 Enterprise
                Pipeline 中進行。
              </td>
            </tr>
            <tr>
              <th scope="row">向量搜尋只有 pgvector</th>
              <td>
                Firestore 的<Ext href={SRC.vectorSearch}>向量（KNN）搜尋</Ext>自 2024 年 9 月起就是正式功能。
              </td>
            </tr>
            <tr>
              <th scope="row">會被綁在 Firestore 專用 API 上</th>
              <td>
                以 <Ext href={SRC.mongoCompat}>MongoDB 相容模式</Ext>（2025 年 8 月正式推出）建立的 Enterprise 資料庫，可以用
                MongoDB 驅動程式和工具操作。這不是加在現有 Firestore 應用程式上的功能。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        不過 Pipeline 查詢不支援即時監聽器和離線，而且只能在 Enterprise 版使用。版本之後無法變更，所以如果是新資料庫，請先看{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise 與 Standard</PostLink> 這篇文章。
      </p>

      <h3 id="mobile">2. 行動應用程式需要的功能一次備齊</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>需要的功能</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">推播通知</th>
              <td>Cloud Messaging（FCM），免費</td>
              <td>
                沒有。連<Ext href={SRC.supabasePush}>官方指南</Ext>也是透過 FCM 或 Expo 傳送
              </td>
            </tr>
            <tr>
              <th scope="row">當機報告</th>
              <td>Crashlytics，行動平台免費</td>
              <td>沒有</td>
            </tr>
            <tr>
              <th scope="row">應用程式分析、A/B 測試</th>
              <td>Analytics、A/B Testing，免費</td>
              <td>沒有</td>
            </tr>
            <tr>
              <th scope="row">遠端設定</th>
              <td>
                Remote Config，每天 10 萬次 fetch 以內免費（
                <PostLink slug="firebase-remote-config-pricing">價格</PostLink>）
              </td>
              <td>沒有</td>
            </tr>
            <tr>
              <th scope="row">發布測試版本</th>
              <td>App Distribution，免費</td>
              <td>沒有</td>
            </tr>
            <tr>
              <th scope="row">離線同步</th>
              <td>
                Firestore SDK 已<Ext href={SRC.offline}>內建</Ext>（Android 和 Apple 預設開啟）
              </td>
              <td>
                沒有。要接上 <Ext href={SRC.supabaseOffline}>PowerSync</Ext> 等合作夥伴工具
              </td>
            </tr>
            <tr>
              <th scope="row">官方用戶端 SDK</th>
              <td>Web、Android、Apple、Flutter、Unity、C++</td>
              <td>JavaScript、Flutter、Swift、Python（Beta 版）、C#。Kotlin 由社群維護</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        就算用 Supabase 建置後端，推播也要照官方指南透過 FCM 或 Expo，當機報告和應用程式分析則要另外接上 Firebase
        或其他服務。Supabase 也在<Ext href={SRC.supabaseVsFirebase}>自家的比較頁面</Ext>上承認 Firebase 的離線支援和 SDK 成熟度。
      </p>

      <h3 id="free">3. 小型專案可以長期免費使用</h3>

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
              <th scope="row">沒在用會暫停嗎</th>
              <td>不會暫停</td>
              <td>
                7 天內活動量少就會<Ext href={SRC.supabasePausing}>暫停</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">免費專案</th>
              <td>
                每個帳戶<Ext href={SRC.projectQuota}>通常 5 至 10 個</Ext>，各有各的免費用量
              </td>
              <td>啟用中的專案 2 個</td>
            </tr>
            <tr>
              <th scope="row">資料庫</th>
              <td>Firestore（Standard）1 GiB，每天讀取 5 萬次、寫入 2 萬次</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">驗證</th>
              <td>
                除了電話驗證，大部分功能都<Ext href={SRC.noCostProducts}>不論使用者人數一律免費</Ext>。MFA 和 SAML 需要 Identity
                Platform，在 Spark 上有<Ext href={SRC.authLimits}>每天 3,000 人</Ext>的上限
              </td>
              <td>
                5 萬 MAU，含 <Ext href={SRC.supabaseTotp}>TOTP MFA</Ext>。內建郵件只能寄給團隊成員，且<Ext href={SRC.supabaseSmtp}>每小時 2 封</Ext>
                ，所以需要外部 SMTP
              </td>
            </tr>
            <tr>
              <th scope="row">檔案儲存空間</th>
              <td>
                沒有（<Ext href={SRC.storageOnBlaze}>2026 年 2 月起</Ext>需要 Blaze）
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">伺服器函式</th>
              <td>沒有（需要 Blaze）</td>
              <td>每月 50 萬次</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        就算因為需要檔案儲存或函式而升級到 Blaze，也沒有每月基本費用，免費用量也照舊。不過必須連結帳單帳戶，而且 Firestore 沒有超過就停止的上限。Supabase
        的付費方案（Pro）每月 US$25 起。
      </p>

      <h2 id="supabase">Supabase 明顯勝出的地方</h2>

      <ul>
        <li>
          <strong>關聯式資料。</strong>因為是真正的 Postgres，外鍵限制、SQL 聯結和{' '}
          <Ext href={SRC.supabaseExtensions}>50 多個擴充功能</Ext>（含 pgvector）都能在同一個資料庫中使用。在 Firebase 上得另外接上
          SQL Connect，這樣資料就會分散在 Firestore 和 Postgres 兩處。
        </li>
        <li>
          <strong>容易離開。</strong>平台是開源的（Apache-2.0），可以用 Docker <Ext href={SRC.selfHosting}>自行架設</Ext>
          ，資料也能以標準 Postgres 原樣帶走。Firebase 無法自行架設（<Ext href={SRC.emulator}>模擬器</Ext>不是給正式環境用的），Firestore
          的<Ext href={SRC.firestoreExport}>代管匯出</Ext>只能在 Blaze 上使用，而且匯出的是 LevelDB 格式，不是 JSON。
        </li>
        <li>
          <strong>可以為費用設上限。</strong>Pro 方案預設啟用<Ext href={SRC.supabaseSpendCap}>支出上限（spend cap）</Ext>
          ，阻擋超出內含用量的使用。不過磁碟用量超過約 7 GB（8 GB 的 90%）時，必須<Ext href={SRC.supabaseDiskSize}>關閉這個上限</Ext>
          ，磁碟才會擴充。Firebase 的預算快訊不會讓 Firestore 停止，2026 年新增的<Ext href={SRC.firebaseSpendCaps}>支出上限</Ext>
          也只適用於 Cloud Functions、App Hosting、AI Logic 等部分服務。
        </li>
        <li>
          <strong>AI 建構工具和 Postgres 工具直接就能用。</strong>它是 Lovable 和 Bolt 的預設選項，也能直接使用為每個 PR
          建立獨立資料庫的<Ext href={SRC.branching}>分支功能</Ext>，以及 Postgres 的 ORM 和遷移工具。
        </li>
      </ul>

      <h2 id="pricing">費用：規模小選 Firebase，讀取變多選 Supabase</h2>

      <p>
        兩者的計費方式不同。Firebase 每次讀寫文件都要付費，Supabase 則是每月 US$25（Pro），再加上每個專案所選運算資源（伺服器大小）的費用。用兩種方式計算同一個應用程式，結果如下。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>應用程式（每月）</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">個人專案：1,000 MAU，每天讀取 2 萬次，資料 0.8 GB</th>
              <td className="tabular-nums">US$0</td>
              <td className="tabular-nums">US$25（超過 500 MB，所以要用 Pro）。500 MB 以下且每週都有使用則為 US$0</td>
            </tr>
            <tr>
              <th scope="row">成長中：5 萬 MAU，每天讀取 200 萬次、寫入 50 萬次，資料 20 GB，傳輸 200 GB</th>
              <td className="tabular-nums">約 US$56</td>
              <td className="tabular-nums">約 US$32（Small）至 US$77（Medium）</td>
            </tr>
            <tr>
              <th scope="row">讀取量大的應用程式：同上，但每天讀取 1,000 萬次、傳輸 1 TB</th>
              <td className="tabular-nums">約 US$224</td>
              <td className="tabular-nums">約 US$145（Medium）至 US$195（Large）</td>
            </tr>
            <tr>
              <th scope="row">只用驗證：50 萬 MAU</th>
              <td className="tabular-nums">US$0。為了 MFA 升級到 Identity Platform 則為 US$2,115</td>
              <td className="tabular-nums">US$1,300（超出 Pro 內含的 10 萬人，含 TOTP MFA）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Firebase 以 <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> 的 us-central1 單價和{' '}
        <Ext href={SRC.identityPricing}>Identity Platform</Ext> 價格計算，Supabase 以{' '}
        <Ext href={SRC.supabasePricing}>Pro 方案</Ext>和<Ext href={SRC.supabaseCompute}>運算資源</Ext>
        價格計算。假設相同資料在兩邊佔用相同容量，並排除檔案儲存和函式。Firestore 每個查詢至少算 1 次讀取，用 offset 跳過的文件和安全性規則中的{' '}
        <code>get()</code>、<code>exists()</code> 呼叫也算讀取，所以實際讀取次數很容易增加。所需的運算資源取決於查詢，因此以範圍表示；資料 20 GB
        的兩個例子是在關閉 Supabase 支出上限的狀態下計算。
      </p>

      <p>
        小型應用程式用 Firebase 幾乎免費，而讀取越多，按文件計費的 Firebase 就越早變貴。使用者達到數十萬人時，只要不需要 MFA 或
        SAML，驗證用 Firebase 比較划算。Supabase 的費用由運算資源的大小決定，請先測量負載再選擇。
      </p>

      <h2 id="caveats">選擇前要知道的弱點</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>產品常被收掉。</strong>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> 已在 2025 年 8 月關閉，
          <Ext href={SRC.studioSunset}>Firebase Studio</Ext>（2027 年 3 月 22 日）、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>（2027 年 3 月 31 日）、<Ext href={SRC.mlSunset}>Firebase ML</Ext>
          （2027 年 6 月 15 日）、<Ext href={SRC.testLabSunset}>Test Lab</Ext>（2027 年 9 月 30 日）也即將停止服務。
        </li>
        <li>
          <strong>免費範圍正在縮小。</strong>Cloud Storage 自 2026 年 2 月起只能在 Blaze 上使用，
          <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> 自 2026 年 9 月起每天超過 10 萬次 fetch 後，Blaze 方案開始計費，Spark 方案則會受到限制（現有專案：Spark
          方案從 2026 年 12 月起，Blaze 方案從 2027 年 2 月起）。
        </li>
        <li>
          <strong>Google 端的問題也可能讓應用程式停擺。</strong>2026 年 9 月 29 日，因為 Google 伺服器傳來的一個回應，沒有部署任何新版本的
          iOS 應用程式在 Firebase Analytics SDK 中發生<Ext href={SRC.iosCrash}>當機</Ext>。
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>付費方案每個專案都要付運算資源費用。</strong>Pro 的 US$10 抵用額度相當於 1 個 Micro（每月約
          US$10），所以每多一個專案就多付一份，連線數也和運算資源大小綁在一起（Micro 為 60 個直接連線）。
        </li>
        <li>
          <strong>可用性保障較弱。</strong>正常運作時間的 <Ext href={SRC.supabaseSla}>SLA</Ext> 只有 Enterprise
          方案才有（99.9%），一般專案以單一 Postgres 執行，<Ext href={SRC.multigres}>沒有自動容錯移轉</Ext>。2026 年 2 月 12
          日，因為自身的設定錯誤，us-east-2 區域的所有服務停擺了 <Ext href={SRC.supabaseIncident}>3 小時 42 分鐘</Ext>。Firestore
          的 <Ext href={SRC.firestoreSla}>SLA</Ext> 是 99.999%（多區域）、99.99%（區域）。
        </li>
        <li>
          <strong>RLS 設定錯誤就等於資料外露。</strong>2026 年 10 月的 <Ext href={SRC.upguard}>UpGuard 報告</Ext>
          檢視了約 30 萬個有使用 Supabase 跡象的網域，找出 16,326 個含有任何人都能讀取之資料表的資料庫。這不是平台缺陷，而是應用程式設定的問題（Firebase
          的安全性規則寫錯也一樣），而 Supabase 自 2026 年 10 月 30 日起，新資料表<Ext href={SRC.explicitGrants}>不再自動開放給 API</Ext>。
        </li>
        <li>
          <strong>變動很多。</strong>舊的 anon 和 service_role 金鑰預計
          <Ext href={SRC.apiKeys}>在 2026 年底前淘汰（deprecated）</Ext>，舊教學和 AI 寫的程式碼都得改用新金鑰；Queues 和 Vault 是
          Alpha 版，Cron 是 Beta 版（<Ext href={SRC.supabaseFeatures}>功能清單</Ext>）。
        </li>
      </ul>

      <h2 id="choose">什麼情況選哪個</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>情況</th>
              <th>選擇</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">需要推播、當機報告和分析的行動應用程式</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">離線時也要能運作的應用程式</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">流量不大、想長期免費運作的個人專案</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">不用 MFA、要承載數十萬名以上使用者的應用程式</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">資料是關聯式的，SQL、聯結和外鍵是核心的應用程式</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">讀取和傳輸量非常大的應用程式</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">用 Lovable、Bolt 等 AI 建構工具或 Postgres 工具開發的應用程式</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">之後可能需要搬遷或自行架設的應用程式</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">資料量小、一定要有月費上限的應用程式</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        也可以混合使用。Supabase 官方支援<Ext href={SRC.firebaseAuthOnSupabase}>以 Firebase Auth 作為外部驗證</Ext>
        ，所以也可以把驗證、推播和當機報告留在 Firebase，只把資料放在 Supabase。
      </p>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 資料庫</Ext>、<Ext href={SRC.soCloud}>雲端開發</Ext>、
          <Ext href={SRC.soMethodology}>調查方法</Ext>、<Ext href={SRC.npmSupabase}>npm supabase-js</Ext>、
          <Ext href={SRC.npmFirebase}>firebase</Ext>、<Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>、
          <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>、<Ext href={SRC.pubFirebase}>firebase_core</Ext>、
          <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>、<Ext href={SRC.appBrain}>AppBrain</Ext>：使用量
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase F 輪募資</Ext>、<Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>、
          <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>、<Ext href={SRC.boltCloud}>Bolt Cloud</Ext>、
          <Ext href={SRC.v0Databases}>v0 資料庫</Ext>、<Ext href={SRC.aiStudio}>Google AI Studio 整合</Ext>：規模和 AI
          建構工具
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>SQL Connect 發表</Ext>、<Ext href={SRC.sqlConnectPricing}>SQL Connect 價格</Ext>、
          <Ext href={SRC.firestoreReleaseNotes}>Firestore 版本資訊</Ext>、<Ext href={SRC.pipelines}>Pipeline</Ext>、
          <Ext href={SRC.aggregation}>匯總</Ext>、<Ext href={SRC.vectorSearch}>向量搜尋</Ext>、
          <Ext href={SRC.mongoCompat}>MongoDB 相容</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase 價格</Ext>、<Ext href={SRC.noCostProducts}>Firebase 免費產品</Ext>、
          <Ext href={SRC.authLimits}>Authentication 限制</Ext>、<Ext href={SRC.offline}>Firestore 離線</Ext>、
          <Ext href={SRC.projectQuota}>專案上限</Ext>、<Ext href={SRC.storageOnBlaze}>Storage 方案異動</Ext>、
          <Ext href={SRC.supabasePush}>Supabase 推播</Ext>、<Ext href={SRC.supabaseOffline}>PowerSync</Ext>、
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>、<Ext href={SRC.supabasePausing}>暫停</Ext>、
          <Ext href={SRC.supabaseTotp}>Supabase TOTP MFA</Ext>、<Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>、
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore 價格</Ext>、<Ext href={SRC.identityPricing}>Identity Platform 價格</Ext>、
          <Ext href={SRC.supabasePricing}>Supabase 價格</Ext>、<Ext href={SRC.supabaseCompute}>運算資源和磁碟</Ext>、
          <Ext href={SRC.supabaseDiskSize}>資料庫大小</Ext>、<Ext href={SRC.supabaseSpendCap}>Supabase 支出上限</Ext>、
          <Ext href={SRC.firebaseSpendCaps}>Firebase 支出上限</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres 擴充功能</Ext>、<Ext href={SRC.selfHosting}>自行架設</Ext>、
          <Ext href={SRC.branching}>分支功能</Ext>、<Ext href={SRC.emulator}>Firebase 模擬器</Ext>、
          <Ext href={SRC.firestoreExport}>Firestore 匯出</Ext>、
          <Ext href={SRC.firebaseAuthOnSupabase}>Supabase 的 Firebase Auth 支援</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>、<Ext href={SRC.studioSunset}>Firebase Studio</Ext>、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>、<Ext href={SRC.mlSunset}>Firebase ML</Ext>、
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>、<Ext href={SRC.remoteConfigPricing}>Remote Config 價格</Ext>、
          <Ext href={SRC.iosCrash}>iOS Analytics 當機</Ext>：Firebase 的變化
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>、<Ext href={SRC.supabaseSla}>Supabase SLA</Ext>、
          <Ext href={SRC.multigres}>Multigres</Ext>、<Ext href={SRC.supabaseIncident}>2026 年 2 月的服務中斷</Ext>、
          <Ext href={SRC.upguard}>UpGuard 調查</Ext>、<Ext href={SRC.explicitGrants}>資料表公開方式變更</Ext>、
          <Ext href={SRC.apiKeys}>API 金鑰變更</Ext>、<Ext href={SRC.supabaseFeatures}>Supabase 功能清單</Ext>
        </li>
      </ul>
    </>
  );
}
