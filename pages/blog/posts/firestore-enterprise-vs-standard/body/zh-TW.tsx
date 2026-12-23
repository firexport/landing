import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors, tables and
// code blocks (the code is the one in ../code.ts). Console controls are named in Chinese with the English name in
// parentheses (the console's language follows the account and may be English). No line breaks inside a sentence: JSX
// turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        建立 Firestore 資料庫時選擇的版本（Standard 或 Enterprise）之後無法變更。Enterprise 版的 Native 模式已在 2026 年 4
        月正式推出（GA），現在新應用程式從 Enterprise 開始比較划算。前提是你要自己負責索引和用戶端存取。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>選之後比較不會卡住的那一個。</strong>Standard 的限制只能靠搬移資料解決，Enterprise 的問題大多部署一個索引就能解決。
            <a className="underline underline-offset-2" href="#one-way">原因</a>
          </li>
          <li>
            <strong>程式碼不變，查詢更多。</strong>即時監聽器、離線和安全性規則與 Standard 相同，還多了能做搜尋、匯總和聯結的 Pipeline 查詢。
            <a className="underline underline-offset-2" href="#more-queries">多了什麼</a>
          </li>
          <li>
            <strong>有索引的讀取更便宜。</strong>以 ID 讀取 4 KiB 以內的文件，費用是 Standard 的六分之一。寫入的索引越多越貴，刪除則一律比較貴。
            <a className="underline underline-offset-2" href="#pricing">價格比較</a>
          </li>
          <li>
            <strong>索引和存取要自己負責。</strong>沒有索引的查詢不會報錯，而是讀取整個集合，別人也能故意這麼做。
            <a className="underline underline-offset-2" href="#indexes">要做的事</a>
          </li>
        </ul>
      </div>

      <h2 id="why">為什麼預設選 Enterprise</h2>

      <h3 id="one-way">1. 無法變更，所以選比較不會卡住的那一個</h3>

      <p>
        版本在建立資料庫時決定，之後不會改變。要變更，就得把資料搬到新的資料庫、重新建立索引、TTL 和備份設定，並發布新版應用程式，讓它連到新的資料庫（
        <Ext href={SRC.migrate}>遷移指南</Ext>）。
      </p>

      <p>
        所以應該從之後比較不會卡住的那一邊開始。在 Standard 上卡住的是搜尋、匯總、聯結這類功能，只能靠遷移或改結構來繞過。在 Enterprise
        上卡住的大多是缺少索引，程式碼和資料都不必動，部署索引就好。
      </p>

      <h3 id="more-queries">2. 同樣的程式碼，更多的查詢</h3>

      <p>
        Enterprise 的 Native 模式使用和 Standard 相同的 Firebase SDK 與相同的查詢（Core 作業）。
        <code>where()</code>、<code>orderBy()</code>、<code>onSnapshot()</code>{' '}
        監聽器、離線快取和安全性規則照常運作，也支援本機模擬器、Cloud Functions（第 2 代）觸發條件、與 Standard 相同的區域，以及 Spark
        方案的免費用量。不同的是排序：排序值相同的文件之間不會依文件 ID 排列，所以如果用游標分頁，請在 <code>orderBy</code>{' '}
        加上文件 ID。
      </p>

      <p>在這之上還有 Pipeline 查詢。在 Standard 上需要變通的事，變成一個查詢。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>想做的事</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">全文搜尋</th>
              <td>同步到外部搜尋服務（Algolia 等）</td>
              <td>文字搜尋</td>
            </tr>
            <tr>
              <th scope="row">找出半徑內的地點</th>
              <td>建立 geohash 欄位做範圍查詢</td>
              <td>地理空間搜尋</td>
            </tr>
            <tr>
              <th scope="row">以部分字串或規則運算式比對</th>
              <td>只能前綴比對</td>
              <td>
                <code>str_contains</code>、<code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">分組合計、不重複值的數量</th>
              <td>逐組匯總，或維護計數器文件</td>
              <td>
                一個 <code>aggregate</code> 階段
              </td>
            </tr>
            <tr>
              <th scope="row">合併讀取其他集合</th>
              <td>反正規化，或讀取多次</td>
              <td>子查詢聯結</td>
            </tr>
            <tr>
              <th scope="row">批次更新、刪除符合條件的文件</th>
              <td>先讀取再分批寫入的指令碼</td>
              <td>
                <code>update</code>、<code>delete</code> 階段
              </td>
            </tr>
            <tr>
              <th scope="row">防止值重複</th>
              <td>以該值為 ID 的文件加上交易</td>
              <td>唯一索引</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        文字搜尋、地理空間搜尋和批次更新刪除（DML）已在 2026 年 10 月正式推出。不過 Pipeline 是執行一次就結束的讀取，沒有即時監聽和離線支援，安全性規則在 Pipeline
        中也只認得與常數比較的簡單篩選條件。畫面上的清單和即時更新用 Core 查詢，搜尋、匯總和報表用 Pipeline，複雜的 Pipeline
        放到伺服器上（Admin SDK、Cloud Functions）執行。
      </p>

      <h3 id="pricing">3. 有索引的讀取更便宜</h3>

      <p>
        Standard 依文件數量計費，Enterprise 依讀寫的位元組計費。以下是 us-central1 在 2026 年 11 月的
        <Ext href={SRC.pricing}>價格</Ext>。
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
              <th scope="row">讀取</th>
              <td>每百萬份文件 US$0.30</td>
              <td>每 4 KiB 1 個單位，每百萬單位 US$0.05</td>
            </tr>
            <tr>
              <th scope="row">寫入</th>
              <td>每百萬份文件 US$0.90，索引更新免費</td>
              <td>每 1 KiB 1 個單位，每百萬單位 US$0.26；每個索引項目另加 1 個單位</td>
            </tr>
            <tr>
              <th scope="row">刪除</th>
              <td>每百萬份文件 US$0.10</td>
              <td>以寫入單位計（文件 + 索引項目）</td>
            </tr>
            <tr>
              <th scope="row">即時更新</th>
              <td>以讀取計，每百萬次 US$0.30</td>
              <td>每 4 KiB 1 個單位，每百萬單位 US$0.30；4 KiB 以內的文件價格相同</td>
            </tr>
            <tr>
              <th scope="row">儲存空間</th>
              <td>每 GiB 每月約 US$0.15，所有欄位的自動索引也計入</td>
              <td>每 GiB 每月約 US$0.23，只計入你建立的索引</td>
            </tr>
            <tr>
              <th scope="row">每日免費用量</th>
              <td>讀取 5 萬、寫入 2 萬、刪除 2 萬</td>
              <td>讀取 5 萬、寫入 4 萬、即時更新 5 萬單位</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>讀取</strong>：以 ID 讀取 4 KiB 以內的文件，Enterprise 只要六分之一，24 KiB 以內也相同或更便宜。查詢還要加上讀取索引的費用，結果只有
          1 筆時是三分之一，結果越多越接近六分之一。
        </li>
        <li>
          <strong>寫入</strong>：新寫入 1 KiB 的文件時，索引項目不超過 2 個，Enterprise 比較便宜（每百萬次 US$0.78），3
          個起就比較貴（US$1.04）。變更有索引欄位的更新，每個變動的項目要 2 個單位，所以更快變貴。
        </li>
        <li>
          <strong>刪除</strong>：最小的文件也要 1 個單位（US$0.26），所以一律比 Standard（US$0.10）貴。
        </li>
      </ul>

      <p>讀取遠多於寫入的應用程式，用 Enterprise 比較便宜。寫入和刪除多的應用程式，請先用自己的文件大小和索引數量算一算。</p>

      <h2 id="indexes">代價：索引和存取要自己負責</h2>

      <p>
        Standard 只執行能使用索引的查詢。每個欄位都會自動建立索引，需要複合索引的查詢會回傳錯誤，並附上建立該索引的連結。所以查詢費用只跟結果數量有關。
      </p>

      <p>
        Enterprise 不會自動建立索引，沒有索引也會執行查詢。代價是讀取整個集合並依讀取的位元組計費；排序也在記憶體中進行，可能碰到每個查詢的記憶體上限（128
        MiB）。因為不會報錯，開發時只有幾十份文件看不出來，資料變多才會浮現。
      </p>

      <p>
        以下是以使用者名稱找 1 位使用者的查詢執行一百萬次的費用。文件大小 2 KiB，第一列是 Google 的
        <Ext href={SRC.queryPricing}>定價範例</Ext>，第二列把同樣的計算擴大到 10 萬份文件。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>集合</th>
              <th>Standard（自動索引）</th>
              <th>Enterprise（有索引）</th>
              <th>Enterprise（無索引）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 份文件</th>
              <td className="tabular-nums">US$0.30</td>
              <td className="tabular-nums">US$0.10</td>
              <td className="tabular-nums">US$2.50</td>
            </tr>
            <tr>
              <th scope="row">10 萬份文件</th>
              <td className="tabular-nums">US$0.30</td>
              <td className="tabular-nums">US$0.10</td>
              <td className="tabular-nums">US$2,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>一個索引讓同一個查詢的費用相差 2.5 萬倍（100,000 × 2 KiB ÷ 4 KiB = 每次查詢 50,000 個單位）。</p>

      <p>
        別人也能利用這個差距。只要用戶端能列出某個集合，任何人都可以加上一個針對無索引欄位的篩選條件，讓 Firestore
        掃描他能讀取的整個範圍。沒有符合的文件，所以 <code>limit</code>{' '}
        也沒用；安全性規則也擋不住額外加在查詢上的篩選條件。在 Standard 上，這樣的查詢只會回傳錯誤。
      </p>

      <h3 id="habits">四件要做的事</h3>

      <ol>
        <li>
          <strong>寫查詢時，順手寫索引。</strong>對持續成長的集合，每種 <code>where</code>、<code>orderBy</code>{' '}
          組合都在 <code>firestore.indexes.json</code> 寫好索引，再用 <code>firebase deploy --only firestore:indexes</code>{' '}
          部署。Standard 以前自動建立的單一欄位索引也要自己寫。以文件 ID 讀取不需要索引。下面是{' '}
          <code>{INDEXED_QUERY}</code> 對應的索引。
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>上線前用 Query Explain 檢查。</strong>在 Firebase 控制台 Firestore 的資料（Data）分頁，用查詢編輯器（Query
          Editor）以相同條件執行查詢，再打開 Query Explain 分頁。如果執行樹的最底層是 <code>TableScan</code>
          ，就是沒用索引、讀取了整個集合。
        </li>
        <li>
          <strong>收緊用戶端存取。</strong>強制啟用 <Ext href={SRC.appCheck}>App Check</Ext>
          ，拒絕不是來自你應用程式的要求；用安全性規則把清單讀取限定在有索引欄位的相等條件，例如{' '}
          <code>resource.data.ownerId == request.auth.uid</code>。這樣即使有人觸發掃描，也只會在該使用者的文件範圍內結束。
        </li>
        <li>
          <strong>開啟 Query Insights 和預算快訊。</strong>Query Insights 會顯示常用的查詢及其效能，幫你找出需要索引的地方。如果使用
          Blaze 方案，也請設定 Cloud Billing 預算快訊。
        </li>
      </ol>

      <p>
        在實際營運中找出缺少的索引並交給 AI 代理程式的方法，整理在 <Link href={guidePath('firestore-enterprise-indexes')}>Firestore Enterprise 索引管理指南</Link>中。
      </p>

      <h2 id="setup">從 Enterprise 開始</h2>

      <p>
        在 Firebase 控制台的 Firestore 中點選建立資料庫（Create database），選擇 Enterprise 和 Native 模式，再設定 ID
        和位置。即時更新（Realtime Updates）請保持開啟（預設值）。建立後也可以用{' '}
        <Ext href={SRC.gcloudUpdate}>gcloud</Ext> 變更，但關閉期間資料庫不能使用監聽器。接下來有三點和 Standard 不同。
      </p>

      <ol>
        <li>
          <strong>在程式碼中傳入資料庫 ID。</strong>Enterprise 資料庫是你自己命名的資料庫，<code>(default)</code> 只有 Standard
          才有。SDK 預設會連到 <code>(default)</code>，除非另外指定。
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>在 firebase.json 寫明資料庫和版本。</strong>這樣規則和索引會部署到該資料庫，模擬器也會以 Enterprise
          啟動。請先在控制台建立資料庫。如果寫明的資料庫不存在，<code>firebase deploy</code> 會代為建立，而 Firebase CLI 15.12
          這時會建立成 Firebase SDK 無法使用的 MongoDB 相容模式。
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>免費用量只會給第一個建立的資料庫。</strong>如果專案裡有沒在用的 Standard 資料庫，請先刪除它，再建立 Enterprise
          資料庫，免費用量才會歸到 Enterprise。
        </li>
      </ol>

      <h2 id="standard">Standard 仍然比較合適的情況</h2>

      <ul>
        <li>
          <strong>已經在 Standard 上執行的應用程式。</strong>在真正需要 Pipeline 之前不要遷移。
        </li>
        <li>
          <strong>沒有人負責查詢和索引的專案。</strong>不執行無索引查詢的 Standard 就是安全網。
        </li>
        <li>
          <strong>用戶端直接讀取大型公開集合的應用程式。</strong>無法用規則縮小範圍的公開清單，任何人都能觸發整個集合的掃描。
        </li>
        <li>
          <strong>寫入和刪除很多，或主要讀取大型文件的應用程式。</strong>超過上面的損益平衡點，Standard 比較便宜。
        </li>
        <li>
          <strong>
            需要使用以 <code>(default)</code> 資料庫或 Cloud Functions 第 1 代為前提的工具時。
          </strong>
          Enterprise 是具名資料庫，也不支援第 1 代觸發條件。
        </li>
      </ul>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Firestore 版本</Ext>、<Ext href={SRC.compare}>Native 模式的版本比較</Ext>、
          <Ext href={SRC.overview}>Enterprise Native 模式總覽</Ext>：功能、索引、排序和掃描的差異
        </li>
        <li>
          <Ext href={SRC.pricing}>Enterprise 價格</Ext>、<Ext href={SRC.queryPricing}>查詢價格範例</Ext>、
          <Ext href={SRC.writePricing}>寫入和刪除價格範例</Ext>、<Ext href={SRC.firebasePricing}>Firebase 價格方案</Ext>
          ：單價和免費用量
        </li>
        <li>
          <Ext href={SRC.migrate}>從 Standard 遷移到 Enterprise</Ext>、<Ext href={SRC.releaseNotes}>Firestore 版本資訊</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Enterprise 入門</Ext>、<Ext href={SRC.databases}>管理資料庫</Ext>、
          <Ext href={SRC.restDatabases}>資料庫設定（REST）</Ext>、
          <Ext href={SRC.gcloudUpdate}>變更資料庫設定（gcloud）</Ext>、<Ext href={SRC.locations}>位置</Ext>、
          <Ext href={SRC.quotas}>配額和免費用量</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Enterprise 索引</Ext>、<Ext href={SRC.indexesJson}>索引 JSON 格式</Ext>、
          <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Pipeline 安全性規則</Ext>、<Ext href={SRC.appCheck}>App Check</Ext>、
          <Ext href={SRC.functions}>Cloud Functions 觸發條件</Ext>、<Ext href={SRC.emulator}>模擬器</Ext>
        </li>
      </ul>
    </>
  );
}
