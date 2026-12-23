import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Traditional Chinese (Taiwan). Says what the Korean original (body/ko.tsx) says, in the same sections and anchors.
// Console controls are named in Chinese with the English name in parentheses, as in the Enterprise vs Standard post.
export default function Body() {
  return (
    <>
      <h1>Firestore Enterprise 索引管理，記住這些就夠了</h1>

      <p className="lead">
        Firestore Enterprise 即使沒有相符的索引也會執行查詢。它會掃描整個集合，並依掃描量計費。所以缺少的索引不會報錯，只會反映在費用和延遲上，在文件很少的開發階段甚至察覺不到。{' '}
        <strong>依查詢建立索引的事交給 AI 代理程式，人只要用下面兩種方法找出 AI 漏掉的部分，再交給它處理。</strong>
      </p>

      <p>
        讀取依讀取的資料每 4KiB 計 1 個單位，所以沒有索引時，費用會隨集合大小增加。從 10 萬份 2KiB 文件中查找一筆的查詢，有索引時是 2 個單位，沒有索引時是 5 萬個單位（
        <Ext href={SRC.queryPricing}>查詢計費範例</Ext>）。
      </p>

      <Updated date={guide.updated}>本指南提到的擴充功能 Firexport 是我們開發的。不用它也能做到同樣的事。</Updated>

      <ShortAnswer
        items={[
          {
            when: '發現慢或貴的查詢時',
            what: '把這個查詢交給 AI，讓它用 Query Explain 找出原因並修正。',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: '想提前找出可能出問題的查詢時',
            what: '匯出 Query Insights 資料交給 AI，讓它改善。',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. 慢或貴的查詢，交給 AI 用 Query Explain 修正</h2>

      <p>
        AI 代理程式可以用伺服器用戶端程式庫自己執行 Query Explain，所以只要告訴它哪個查詢慢或貴就行（
        <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>最佳化查詢效能</Ext>）。
      </p>

      <p>
        如果想自己看，在控制台 Firestore 的資料（Data）分頁，用查詢編輯器（Query Editor）以相同條件執行查詢，再打開 Query Explain 分頁。如果執行樹的最底層是 <code>TableScan</code>
        ，表示沒有使用索引、掃描了全部資料。控制台會實際執行查詢，所以會照常產生查詢費用。用 Firexport 可以把這個結果顯示成讀取單位、延遲時間和執行樹的卡片。
      </p>

      <h2 id="query-insights">2. 可能出問題的查詢，匯出 Query Insights 讓 AI 提前找出來</h2>

      <p>
        Query Explain 只看你挑出的查詢，而控制台 Firestore 的 Query Insights 分頁會把實際執行的查詢依形狀分組，顯示最多 30 天的執行次數、平均傳回數、平均掃描文件數和平均掃描索引項目數（
        <Ext href={SRC.insights}>Query Insights</Ext>）。AI 會挑出掃描量遠大於傳回量的查詢，並加上需要的索引。
      </p>

      <p>
        Query Insights 沒有文件化的 API，代理程式無法自己讀取，所以要由人把資料拿出來，這項檢查才會開始。複製控制台裡的表格交給它也可以。
      </p>

      <p>
        Firexport 會在 Query Insights 分頁的時間範圍選擇器右側加上匯出按鈕，把前 100 名的查詢存成 CSV 或 JSON，包含未四捨五入的數值和每個查詢的樣本。它不會讀取資料庫。可以在 30 天到期前保存下來、比較修改索引前後的情況，或交給 AI 代理程式。Firexport 在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <InstallCta slug={guide.slug}>把 Query Insights 匯出成 CSV 或 JSON，交給你的 AI 代理程式試試。</InstallCta>

      <p>
        Query Insights 也會顯示索引建議。在查詢所在列打開建議並儲存，索引會立即在資料庫中建立。建議是根據過去的紀錄定期產生，只會提議新的複合式索引，不會建議修改或刪除現有的索引。
      </p>

      <p>
        Query Insights 要打開才看得到。設定一個 Cloud Monitoring 快訊政策，讓掃描量突然增加時通知你：針對計費的讀取單位（
        <code>firestore.googleapis.com/api/billable_read_units</code>）或每個查詢掃描的文件數（
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>）設定（
        <Ext href={SRC.metrics}>指標清單</Ext>）。快訊政策也可以請 AI 幫你建立。
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">來源</h2>

      <p>2026-11-20 確認。Enterprise 文件皆為 2026-11-18 更新的版本。</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>索引總覽</Ext>：沒有自動索引
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>最佳化查詢效能</Ext>：執行樹、TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>：各項指標、30 天保留期、索引建議及其限制
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>計費範例</Ext>、<Ext href={SRC.queryPricing}>查詢計費範例</Ext>、
          <Ext href={SRC.quotas}>限制</Ext>：讀取單位、Query Explain 的費用、128MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring 指標</Ext>：<code>billable_read_units</code>、
          <code>scanned_documents_counts</code>
        </li>
        <li>Firexport 實測（2026-09-24）：控制台的查詢編輯器一律以 analyze 模式執行</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: '在 Firestore Enterprise 中不用索引查詢會怎樣？',
    answer:
      '會正常執行，不會報錯。它會掃描整個集合（TableScan），依掃描的位元組數收取讀取單位，並在記憶體中排序。每個查詢的記憶體上限是 128MiB。',
  },
  {
    question: 'Firestore Enterprise 會自動建立單一欄位索引嗎？',
    answer: '不會。它不會自動建立任何索引。即使只有一個 orderBy 的查詢，要避免掃描也需要另外的索引。',
  },
  {
    question: '怎麼確認查詢是否使用了索引？',
    answer:
      '在 Query Explain 中查看執行樹最底層的節點。是 TableScan 就表示沒有使用索引；使用索引時會顯示該索引的 ID 和欄位。',
  },
  {
    question: 'Query Insights 的索引建議會自動套用嗎？',
    answer: '不會。只有打開建議並自己儲存後才會建立。',
  },
];
