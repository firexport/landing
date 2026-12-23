import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Traditional Chinese (Taiwan). The Korean article (body/ko.tsx) is the original; this one says the same in the same
// sections and anchors. Console control names are in Chinese with the English name in full-width parentheses (the
// console's language follows the account setting and may be English). Written to keep readers from getting confused
// rather than to tell them more. Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>比官方方法簡單得多的 Firestore 匯出</h1>

      <p className="lead">
        要備份和還原，請用官方方法（代管匯出）。如果需要 CSV 或 JSON 檔案，Firexport 簡單得多。5 萬份文件以內用
        Firexport 就夠了，超過的話用官方方法比較好。
      </p>

      <Updated date={guide.updated}>Firexport 是我們開發的 Chrome 擴充功能。</Updated>

      <h2 id="choose">依需求選擇</h2>

      <ChooseMethod
        labels={{
          question: '你需要什麼？',
          file: 'CSV、JSON 檔案',
          backup: '備份、還原',
          analysis: 'BigQuery 分析',
          small: '5 萬份以內',
          large: '超過 5 萬份',
          firexport: 'Firexport',
          firexportLines: ['直接在控制台', 'CSV、JSON、YAML 檔案'],
          official: '官方方法',
          officialLines: ['代管匯出、排程備份', '載入 BigQuery'],
        }}
      />

      <p>
        5 萬份以內的檔案用 Firexport 下載，備份、分析和超過 5 萬份的檔案用官方方法。實際上，一年內用 Firexport
        進行的匯出中，有 97.6% 在 1 萬份以內。
      </p>

      <h2 id="compare">官方方法與 Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th />
              <th>官方方法（代管匯出）</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">需要什麼</th>
              <td>Blaze 方案、IAM 權限、Cloud Storage 值區、gcloud CLI</td>
              <td>Chrome、已登入控制台</td>
            </tr>
            <tr>
              <th scope="row">得到什麼</th>
              <td>無法直接開啟的格式（LevelDB）</td>
              <td>CSV、JSON、JSON Lines、YAML</td>
            </tr>
            <tr>
              <th scope="row">範圍</th>
              <td>整個資料庫或集合群組。完整匯出會包含子集合</td>
              <td>一個查詢的結果。不含子集合</td>
            </tr>
            <tr>
              <th scope="row">值</th>
              <td>保留原始類型</td>
              <td>原始值</td>
            </tr>
            <tr>
              <th scope="row">費用</th>
              <td>每份文件讀取 1 次 + Cloud Storage 費用</td>
              <td>
                每份文件讀取 1 次（控制台執行查詢時）。Firexport 不會額外增加讀取；只有當你選擇把 Enterprise 資料庫的查詢編輯器截斷的較長的值補回原始值時，才會對含有這些值的文件各多讀取 1 次
              </td>
            </tr>
            <tr>
              <th scope="row">還原</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>不是用來備份的</td>
            </tr>
            <tr>
              <th scope="row">在哪裡執行</th>
              <td>伺服器</td>
              <td>瀏覽器分頁。已測試到 5 萬份</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        官方方法用一行 <code>gcloud firestore export gs://BUCKET_NAME</code> 匯出，再用{' '}
        <code>gcloud firestore import</code> 還原。匯入時，ID 相同的文件會被覆寫。
      </p>

      <h2 id="firexport">用 Firexport 下載檔案</h2>

      <ol>
        <li>
          在 <strong>Firestore Database</strong> 中，從<strong>面板檢視（Panel view）</strong>切換到
          <strong>查詢建構工具（Query builder）</strong>。
        </li>
        <li>選擇集合並執行。需要整個集合時，不設 limit 直接執行。</li>
        <li>
          <strong>按一下「匯出」，再選擇格式。</strong>
        </li>
      </ol>

      <p>
        <strong>需要子集合時，請執行集合群組查詢</strong>，並在設定中開啟「加入文件路徑」。
      </p>

      <InstallCta slug={guide.slug}>直接從 Firebase 控制台，把 Firestore 查詢結果下載成檔案。</InstallCta>

      <h2 id="size">最多能匯出多少份</h2>

      <p>
        Firexport 足以處理大約 25 MB 以內的檔案。一般大小的文件約為 5 萬份；文件較大時，不到這個份數就會達到 25 MB。
      </p>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th>檔案大小</th>
              <th>Firexport 的處理方式</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25 MB 以內</td>
              <td>按一下就直接下載</td>
            </tr>
            <tr>
              <td>超過 25 MB</td>
              <td>先詢問要儲存到哪裡，再一頁一頁寫入檔案。不會把整個匯出都放進分頁的記憶體</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        逐頁寫入是依預估的檔案大小啟動，而不是依文件份數。所以即使是文件很大的集合，也不用擔心記憶體，可以一直匯出到最後。不過所需時間與份數成正比（5
        萬份要 156 秒），所以如果資料常常超過 25 MB，在伺服器上執行的官方方法比較好。
      </p>

      <p>查詢建構工具的 limit 最多是 1 萬，所以要取得更多，請不設 limit 執行。</p>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>：Blaze 方案、權限、LevelDB 格式、每份文件讀取 1
          次的費用、匯入時覆寫
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>：排程備份、還原到新的資料庫
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>：要載入 BigQuery，匯出時需要{' '}
          <code>--collection-ids</code>
        </li>
      </ul>
    </>
  );
}
