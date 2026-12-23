import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors and tables.
// Console controls are named in Chinese with the English name in parentheses (the console's language follows the
// account and may be English). How the numbers were measured is in ko.tsx's header comment. No line breaks inside a
// sentence: JSX turns them into spaces.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        在 Firebase 控制台查看資料，也會產生 Firestore 讀取。計費方式和應用程式的讀取完全相同，帳單也無法區分兩者。以下是直接計算控制台收發的要求，再與
        Cloud Monitoring 指標比對的結果。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>面板檢視每份文件都讀取兩次。</strong>大型集合點一下就是 608。
            <a className="underline underline-offset-2" href="#panel">
              面板檢視
            </a>
          </li>
          <li>
            <strong>查詢建構工具每筆結果讀取兩次。</strong>開啟時再加 52，66 筆結果就是 184。
            <a className="underline underline-offset-2" href="#query-builder">
              查詢建構工具
            </a>
          </li>
          <li>
            <strong>開著的分頁會持續讀取。</strong>面板檢視中的文件每變更一次計 1。
            <a className="underline underline-offset-2" href="#open-tabs">
              開著的分頁
            </a>
          </li>
          <li>
            <strong>用量分頁的計算方式和計費不同。</strong>以帳單為準。
            <a className="underline underline-offset-2" href="#dashboard">
              差異
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">各操作的讀取次數</h2>

      <p>Standard 版，依計費規則計算。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>操作</th>
              <th>讀取</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">開啟資料（Data）分頁</th>
              <td>1（頂層集合清單）</td>
            </tr>
            <tr>
              <th scope="row">在面板檢視開啟集合</th>
              <td>文件數 × 2 + 8（300 份以內）</td>
            </tr>
            <tr>
              <th scope="row">往下捲動文件清單，載入接下來的 300 份</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">開啟一份文件</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">開啟查詢建構工具</th>
              <td>最多 52 + 第一次執行</td>
            </tr>
            <tr>
              <th scope="row">執行查詢建構工具</th>
              <td>每筆結果 2</td>
            </tr>
            <tr>
              <th scope="row">結果為 0 筆的查詢</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">COUNT 等匯總</th>
              <td>每 1,000 個索引項目計 1</td>
            </tr>
            <tr>
              <th scope="row">讓面板檢視保持開啟</th>
              <td>畫面上的文件每新增或變更一次計 1</td>
            </tr>
            <tr>
              <th scope="row">重新整理</th>
              <td>目前畫面的內容從頭重新讀取</td>
            </tr>
            <tr>
              <th scope="row">規則、索引、用量分頁</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">面板檢視：每份文件兩次</h2>

      <p>在面板檢視（Panel view）開啟集合時，控制台會把同樣的文件接收兩次。</p>

      <ol>
        <li>
          <strong>文件 ID 清單。</strong>只接收 ID，不含欄位，但每份文件仍計 1。一次 300 份。
        </li>
        <li>
          <strong>相同範圍的即時查詢。</strong>把清單中的文件連同欄位再接收一次，並持續監看。每份文件再計 1。
        </li>
      </ol>

      <p>再加上自動開啟的第一份文件（2），以及控制台短暫開啟又關閉的查詢（6），就是 +8。</p>

      <ul>
        <li>
          <strong>23 份文件的集合</strong>：54。
        </li>
        <li>
          <strong>超過 300 份文件的集合</strong>：點一下就是 608。每次往下捲動清單、載入接下來的 300 份，就是 600。
        </li>
        <li>
          <strong>1 萬份文件一路捲到底</strong>：約 2 萬，是每日免費用量（5 萬）的 40%。
        </li>
        <li>
          <strong>每開啟一份文件計 2</strong>：該文件 1，檢查是否有子集合 1。
        </li>
      </ul>

      <h2 id="query-builder">查詢建構工具：每筆結果兩次</h2>

      <p>在查詢建構工具（Query builder）每次執行查詢，都會產生兩種讀取。</p>

      <ul>
        <li>
          <strong>全部結果</strong>：每筆結果 1。
        </li>
        <li>
          <strong>每列結果檢查子集合</strong>：每列 1。120 筆結果就檢查 120 次。
        </li>
      </ul>

      <p>開啟時再加 52。</p>

      <ul>
        <li>
          <strong>該集合的前 50 份文件</strong>：無論查詢是什麼，都依文件 ID 順序接收 50 份，隨即關閉。50。
        </li>
        <li>
          <strong>兩個集合清單</strong>：頂層集合清單和集合選擇器。2。
        </li>
      </ul>

      <p>而且網址中的查詢或上次使用的查詢會立即執行。光是從面板檢視切換到查詢建構工具，就會這樣。</p>

      <p>
        在新分頁中，開啟結果為 66 筆的查詢是 52 + 66 × 2 = 184，再次執行是 132。結果只有 3 筆的查詢，開啟時也要
        58。查詢說明（Query Explain）分頁顯示的讀取次數，只有 184 次中的全部結果（66）。
      </p>

      <p>只需要數量時，COUNT 便宜得多。每 1,000 個索引項目計 1，數 1 萬筆也只要 10。</p>

      <h2 id="open-tabs">開著的分頁會持續讀取</h2>

      <ul>
        <li>Firestore 頁面開著時，控制台會即時監看面板檢視中的文件。查詢建構工具的結果則不監看。</li>
        <li>監看中的文件新增或變更計 1，因變更而移出結果也計 1。刪除計 0。</li>
        <li>只要畫面上開著一份每秒變更一次的文件，一天就有 86,400 以上。光它一份就超出免費用量。</li>
        <li>重新整理會從頭重新接收目前畫面上的查詢。</li>
        <li>連線中斷後重新連上時（闔上筆電、切換網路），也可能以新查詢計費。</li>
      </ul>

      <h2 id="dashboard">用量分頁的計算方式和計費不同</h2>

      <p>Firestore 的用量（Usage）分頁和 Cloud Monitoring 的讀取次數，計算方式和計費不同。兩者不一致時，以帳單為準。</p>

      <ul>
        <li>
          <strong>集合 ID 清單</strong>：資訊主頁依傳回的每個 ID 計 1，計費依每次要求計 1。所以檢查沒有子集合的文件，資訊主頁是
          0，計費是 1。
        </li>
        <li>
          <strong>結果為 0 筆的查詢</strong>：資訊主頁 0，計費 1。
        </li>
        <li>
          <strong>範例</strong>：上面結果為 66 筆的查詢，資訊主頁是 170（實測），依計費規則是 184。
        </li>
      </ul>

      <h2 id="enterprise">Enterprise 版</h2>

      <ul>
        <li>不是依文件數，而是依讀取的資料大小計算（以 4 KiB 為單位的讀取單位）。</li>
        <li>
          查詢編輯器（Query Editor）每次執行都會在查詢說明分頁寫出確切的讀取單位。讀取 100 份文件（11.63
          KiB）的一次執行是 3 個讀取單位。
        </li>
      </ul>

      <h2 id="reduce">如何減少讀取</h2>

      <ol>
        <li>
          <strong>看完就關閉分頁。</strong>集合變動越頻繁，這點越重要。
        </li>
        <li>
          <strong>大型集合用查詢建構工具加上小的 LIMIT 查看。</strong>面板檢視點一下是 608，LIMIT 10 的查詢開啟時是 72，再次執行是
          20，開著也不會再讀取。
        </li>
        <li>
          <strong>數量用 COUNT 計算。</strong>只有把清單捲到底的幾千分之一。
        </li>
        <li>
          <strong>在查詢說明分頁確認查詢費用。</strong>每次執行都會顯示結果部分的讀取次數。
        </li>
      </ol>

      <h2 id="method">測量方法</h2>

      <p>
        在測試專案（Standard、Chrome）中攔截並計算了控制台收發的要求。2026 年 9 月 26 日和 10 月 20 日與同一分鐘的 Cloud
        Monitoring <code>document/read_ops_count</code> 比對，12 月 11 日和 12 日又在目前的控制台上再次確認。計算時使用的是{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        。它依本文的規則，分別計算每個控制台分頁（免費）。
      </p>

      <ul>
        <li>
          瀏覽器網路分頁中的文件數不是讀取次數。伺服器重新同步結果（RESET）時再次送出的相同文件，並沒有計費。
        </li>
        <li>控制台會在沒有預告的情況下改變。9 月到 10 月之間，查詢建構工具的要求也變了。</li>
      </ul>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>使用控制台管理資料</Ext>、<Ext href={SRC.billingFaq}>計費常見問題中的控制台使用</Ext>
          ：控制台的讀取也會計費，帳單無法區分控制台和應用程式，頁面開著時會使用即時查詢。
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore 價格</Ext>：即時更新、中斷連線的監聽器、最少計 1、匯總、免費用量。
          <Ext href={SRC.otherQueries}>文件讀取以外的查詢</Ext>：集合 ID 清單每次要求計 1。
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>監控用量</Ext>：用量資訊主頁和計費的差異。
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>、<Ext href={SRC.enterprisePricing}>Enterprise 價格</Ext>。
        </li>
      </ul>
    </>
  );
}
