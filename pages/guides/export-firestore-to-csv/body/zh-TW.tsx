import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何將 Firestore 資料匯出成 CSV</h1>

      <p className="lead">
        Firebase 控制台會顯示 Firestore 的資料，卻沒有把它下載成 CSV 的按鈕。要從 Firestore 取得 CSV
        檔案，有三種實用的方法。哪一種合適，取決於資料量和你願意做多少準備工作。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要某一個查詢的結果',
            what: '在控制台的查詢建構工具（Query builder）中執行它，再用瀏覽器擴充功能匯出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '需要可重複的匯出，或依自己的方式安排欄位',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大型集合中的每一份文件，或者你已經在用 BigQuery',
            what: '用 gcloud 代管匯出，再透過 BigQuery 產生 CSV。',
            anchor: 'gcloud-bigquery',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. 控制台 + 擴充功能</th>
              <th>2. Admin SDK 指令碼</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能</td>
              <td>Node.js 和 Google Cloud 憑證</td>
              <td>Cloud Storage 值區和 BigQuery 資料集</td>
            </tr>
            <tr>
              <th scope="row">需要啟用計費</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
            <tr>
              <th scope="row">匯出範圍</th>
              <td>查詢建構工具中的一個查詢，含其篩選、排序和限制</td>
              <td>程式碼查詢到的任何內容</td>
              <td>整個集合</td>
            </tr>
            <tr>
              <th scope="row">時間戳記</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">對應和陣列</th>
              <td>一個儲存格內的 JSON</td>
              <td>一個儲存格內的 JSON</td>
              <td>經扁平化查詢後，一個儲存格內的 JSON</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 從 Firebase 控制台匯出</h2>

      <p>
        Firebase 控制台的 Firestore 頁面有一個<strong>查詢建構工具（Query builder）</strong>，可以執行查詢並把結果顯示在
        表格中，但沒有任何下載它們的方法。<a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>{' '}
        是一款免費的 Chrome 擴充功能，會在這些結果旁邊加入一個「匯出」按鈕。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Firestore Database</strong>，從<strong>面板檢視（Panel view）</strong>切換到
          <strong>查詢建構工具（Query builder）</strong>（「資料」分頁的右上角）。
        </li>
        <li>
          在<strong>查詢範圍（Query scope）</strong>和<strong>路徑（Path）</strong>下選擇集合，需要的話加入篩選條件或限制，
          然後按一下<strong>執行（Run）</strong>。
        </li>
        <li>
          按一下結果上方的<strong>匯出</strong>。Firexport 會走過結果的每一頁，下載一個 CSV 檔案。要匯出 JSON，開啟按鈕旁的{' '}
          <strong>⋮</strong> 選單並選擇<strong>匯出為 JSON</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Firebase 控制台中的 Firestore 查詢建構工具，以及 Firexport 在查詢結果上方加入的「匯出」按鈕"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>「匯出」按鈕位於查詢建構工具結果的上方。</figcaption>
      </figure>

      <p>檔案裡會有：</p>
      <ul>
        <li>一個文件 ID（Document ID）欄，接著每個欄位一欄，順序與控制台表格一致。</li>
        <li>
          值與 Firestore 儲存的一致，而不是控制台顯示的樣子：ISO 8601
          時間戳記、完整的參照路徑、地理位置點以及未截斷的對應和陣列，都從控制台已載入的資料中還原。
        </li>
      </ul>

      <p>
        不需要服務帳戶金鑰，也不需要設定計費：它在你已登入的控制台工作階段中執行，檔案在瀏覽器內產生。它一次匯出一個查詢，
        所以子集合只有在以集合群組查詢時才會一起匯出。它可在 Chrome 及其他以 Chromium 為基礎的瀏覽器中執行。Firexport
        在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <InstallCta slug={guide.slug}>
        不用指令碼、不用服務帳戶金鑰，直接從控制台匯出你的下一個 Firestore 查詢。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼匯出</h2>

      <p>
        如果你不想用擴充功能，或者匯出需要排程執行，一段使用 Firebase Admin SDK 的簡短 Node.js 指令碼就能搞定。它需要一個
        能讀取 Firestore 的帳戶：專案 Owner 或 Editor，或者 Cloud Datastore Viewer 角色。
      </p>

      <ol>
        <li>
          安裝 SDK：<code>npm install firebase-admin</code>
        </li>
        <li>
          登入以取得本機憑證：<code>gcloud auth application-default login</code>。在伺服器上，改為讓{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服務帳戶金鑰。
        </li>
        <li>
          把下面的指令碼存成 <code>export-to-csv.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node export-to-csv.mjs users</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          要匯出所有父文件下的某個子集合，把 <code>db.collection</code> 改成 <code>db.collectionGroup</code>。
        </li>
        <li>指令碼在寫入檔案之前會把所有資料列放在記憶體中。如果有數百萬份文件，請使用方法 3。</li>
      </ul>

      <h2 id="gcloud-bigquery">3. 用 gcloud 和 BigQuery 匯出</h2>

      <p>
        Firestore 的代管匯出會把備份以 Firestore 自己的格式寫入 Cloud Storage，而不是 CSV。BigQuery 可以載入這種格式並
        寫出 CSV。這是大型集合的路線，但需要啟用計費（Blaze 方案），以及執行匯出和寫入值區的權限。Google 的
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=zh-tw" target="_blank" rel="noopener noreferrer">
          匯出和匯入文件
        </a>
        列出了所需的角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery 無法把巢狀欄寫入 CSV，而從 Firestore 匯出載入的每個資料表都有一個：存放文件 ID 的 <code>__key__</code>。
        所以先用查詢做一份扁平副本，把對應和陣列變成 JSON 文字，再擷取它。
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery 每個檔案最多寫入 1 GB。更多資料請使用萬用字元，例如 <code>gs://YOUR_BUCKET/users-*.csv</code>。
        </li>
        <li>匯出依每份文件一次文件讀取計費。完成後刪除匯出資料夾，以免繼續佔用 Cloud Storage。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 Firestore 資料匯出成 CSV 嗎？',
    answer:
      '不能。Firebase 控制台的 Firestore 頁面沒有下載按鈕。代管匯出（Google Cloud 控制台的匯入/匯出頁面，或 gcloud firestore export）會把 Firestore 自有格式的備份寫入 Cloud Storage。它用於還原資料，而不是在試算表中開啟。',
  },
  {
    question: '匯出 Firestore 資料要花錢嗎？',
    answer:
      '每種方法都會至少讀取一次每份匯出的文件，Firestore 會把這些計為文件讀取。在每日免費配額內不花錢。代管匯出還需要專案啟用計費，其檔案在刪除之前會一直佔用 Cloud Storage。',
  },
  {
    question: '如何匯出子集合？',
    answer:
      '把它當作集合群組來查詢。在控制台中，在查詢建構工具的查詢範圍（Query scope）裡選擇集合群組（Collection group）。在指令碼中，用 db.collectionGroup() 取代 db.collection()。使用 gcloud 時，把子集合的 ID 傳給 --collection-ids。',
  },
  {
    question: '可以改成匯出 JSON 嗎？',
    answer:
      '可以。Firexport 的匯出選單中有「匯出為 JSON」。指令碼可以用 JSON.stringify(rows) 取代 CSV。在 BigQuery 中，bq extract --destination_format=NEWLINE_DELIMITED_JSON 會保留對應和陣列的巢狀結構。',
  },
];
