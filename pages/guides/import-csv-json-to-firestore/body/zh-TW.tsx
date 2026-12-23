import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何將 CSV 和 JSON 匯入 Firestore</h1>

      <p className="lead">
        Firebase 控制台只能用新增文件（Add document）一次新增一份 Firestore 文件，沒有載入檔案的按鈕。Google 自己的匯入功能{' '}
        <code>gcloud firestore import</code> 只讀取 Firestore 自己的匯出檔案，不讀取 CSV 或 JSON。要把檔案放進集合，有三種方法。哪一種合適，取決於檔案的大小和它的來源。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要把一個 CSV 或 JSON 檔案匯入一個集合',
            what: '用瀏覽器擴充功能從控制台的面板檢視（Panel view）匯入。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '非常大的檔案、排程執行的工作，或依自己的方式轉換資料',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '從另一個專案或備份搬入整個資料庫',
            what: '用 gcloud 代管匯出和匯入（它不讀取 CSV 或 JSON）。',
            anchor: 'gcloud-import',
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
              <th>3. gcloud 代管匯入</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能，連結你的 Google 帳戶</td>
              <td>Node.js 和 Google Cloud 憑證</td>
              <td>Cloud Storage 值區和 gcloud</td>
            </tr>
            <tr>
              <th scope="row">可讀取</th>
              <td>CSV、JSON、JSON Lines 或貼上的文字</td>
              <td>CSV、JSON、JSON Lines（你的程式碼讀取的格式）</td>
              <td>只有 Firestore 自己的匯出檔案</td>
            </tr>
            <tr>
              <th scope="row">欄位類型</th>
              <td>逐一為每個欄位選擇，並可預覽</td>
              <td>由你的程式碼轉換</td>
              <td>沿用匯出時的類型</td>
            </tr>
            <tr>
              <th scope="row">現有文件</th>
              <td>保留、取代或合併</td>
              <td>建立、設定或合併</td>
              <td>會被覆寫</td>
            </tr>
            <tr>
              <th scope="row">需要啟用計費</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 從 Firebase 控制台匯入</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免費的 Chrome 擴充功能，會在 Firestore
        的面板檢視（Panel view）中加入一個匯入圖示，位於每個集合<strong>新增文件（Add document）</strong>那一列的右端。它用你連結的 Google
        帳戶寫入，所以不需要設定服務帳戶金鑰，也不需要寫程式碼。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Firestore Database</strong> &gt; <strong>資料（Data）</strong>的
          <strong>面板檢視（Panel view）</strong>，然後按一下要匯入的集合。
        </li>
        <li>
          按一下<strong>新增文件（Add document）</strong>那一列右端的匯入圖示。
        </li>
        <li>
          選擇或拖放一個 CSV、JSON 或 JSON Lines 檔案，或者切換到<strong>貼上文字</strong>，然後按一下<strong>讀取</strong>。
        </li>
        <li>
          確認每個欄位的類型和文件 ID 的來源，並選擇文件已存在時要怎麼處理。
        </li>
        <li>
          第一次使用時，視窗會要求你<strong>連結 Google 帳戶</strong>：選擇可以寫入該專案的帳戶，並在 Google
          的視窗中允許存取。然後按一下<strong>匯入</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="Firebase 控制台中 Firestore 的面板檢視（Panel view），以及 Firexport 在新增文件（Add document）那一列末端加入的匯入圖示"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>匯入圖示就在你要填入資料的那個集合裡，位於新增文件（Add document）的右端。</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="讀取 CSV 後的匯入視窗：三份文件、八個欄位，每個欄位都已選好類型"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>每一欄都會成為一個欄位，並附上建議的類型。Document ID 欄會成為文件 ID。</figcaption>
      </figure>

      <h3 id="field-types">欄位類型和文件 ID</h3>

      <ul>
        <li>
          CSV 的儲存格都是文字，JSON 也沒有時間戳記或參照。所以 Firexport 會依每個欄位的值建議一個類型：字串、整數、數字
          (double)、布林值、時間戳記、參照、地理點或位元組 (base64)，或者「不匯入」。只有在每個值都符合時才會建議該類型，而且每一個你都可以更改。
        </li>
        <li>
          時間戳記可以是 ISO 8601（<code>2026-10-01T09:30:00Z</code>）、瀏覽器時區的 <code>2026-10-01 09:30:00</code>
          ，或毫秒數。參照可以是 <code>users/u1</code> 這樣的路徑。對應和陣列中的值會維持 JSON
          類型，所以巢狀資料應該放在 JSON 裡：CSV 的一欄永遠是一個頂層欄位。
        </li>
        <li>
          文件 ID 可以來自你選擇的一欄、JSON 物件的鍵，或是新的隨機 ID。<code>Document ID</code>{' '}
          欄會自動被選為 ID 的來源，所以 Firexport 匯出的檔案可以直接匯入。以路徑形式（例如 <code>/users/u1</code>）寫的 ID
          會使用最後一個區段。
        </li>
        <li>
          預覽會顯示第一份文件寫入後的樣子，以及每個值的類型。無法寫入的列（例如值不符合其類型，或 ID
          重複）會被列出，並在送出任何資料之前排除。
        </li>
      </ul>

      <h3 id="existing-documents">文件已存在時</h3>

      <p>
        預設的<strong>保留原文件</strong>只會建立新文件：ID 已存在的列會失敗並列出。<strong>取代</strong>
        會讓文件的欄位與檔案中的完全一致。<strong>合併</strong>會寫入檔案中的欄位（包括對應內部），並保留文件的其他欄位。新的隨機 ID
        不會與現有文件重複。
      </p>

      <figure>
        <img
          src={importRun}
          alt="現有文件的三個選項、第一份文件及其類型的預覽，以及「匯入 3 份文件」按鈕"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>開始之前，視窗會告訴你文件將寫入哪裡。</figcaption>
      </figure>

      <p>
        每份文件算一次 Firestore 寫入，費用計入該專案。Firexport 每秒最多送出 500
        次寫入，並重試因暫時性原因失敗的寫入。所有列都寫入後，視窗會關閉並顯示簡短的通知；如果有失敗的列，視窗會列出它們、提供 CSV
        報告，並可以繼續匯入。寫入使用已連結帳戶的權限，所以不受安全性規則限制。你的檔案從瀏覽器直接送到 Google，從不經過我們。檔案和貼上的文字最大可達
        100 MB。
      </p>

      <InstallCta slug={guide.slug}>
        不用指令碼、不用服務帳戶金鑰，直接從控制台把 CSV 或 JSON 檔案匯入 Firestore。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼匯入</h2>

      <p>
        如果檔案超過 100 MB、匯入需要排程執行，或者要依自己的方式轉換資料，一段使用 Firebase Admin SDK 的 Node.js
        指令碼可以自己寫入這些列。下面這段指令碼可以讀取含標題列的 CSV、JSON 陣列、以文件 ID 為鍵的 JSON 物件，或 JSON
        Lines，並為每一列寫入一份文件。它需要一個能寫入 Firestore 的帳戶：專案 Owner 或 Editor，或者 Cloud Datastore User 角色。
      </p>

      <ol>
        <li>
          安裝 SDK 和 CSV 剖析器：<code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          登入以取得本機憑證：<code>gcloud auth application-default login</code>。在伺服器上，改為讓{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服務帳戶金鑰。
        </li>
        <li>
          把下面的指令碼存成 <code>import-to-firestore.mjs</code>，替換 <code>your-project-id</code>，把{' '}
          <code>TYPES</code> 設為你的欄位，然後執行 <code>node import-to-firestore.mjs orders.csv orders</code>。
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          CSV 的儲存格都是文字：指令碼只轉換 <code>TYPES</code> 中列出的欄位，其餘的保留為字串。空白的儲存格不會寫成欄位。JSON
          的值會維持原本的類型，對應和陣列會原樣寫入，只有直接位於另一個陣列中的陣列例外，因為 Firestore 不接受。
        </li>
        <li>
          指令碼會在寫入任何資料之前轉換每一列，所以遇到錯誤的值時，它會停下來並指出所在的列和欄位，而不是留下只完成一半的匯入。
        </li>
        <li>
          把 <code>MODE</code> 設為 <code>&apos;create&apos;</code> 時，現有文件不會被更動，它們的列會列為失敗。
          <code>&apos;set&apos;</code> 會取代它們，<code>&apos;merge&apos;</code> 會加入檔案中的欄位。沒有 ID
          的列每次執行都會得到新的隨機 ID，所以執行兩次指令碼會讓它們重複。
        </li>
        <li>
          <code>BulkWriter</code> 會把寫入分批，從每秒 500 次開始，在 Firestore 的 500/50/5
          規則允許的範圍內逐步提高，並重試因暫時性原因失敗的寫入。集合可以是子集合路徑，例如 <code>users/u1/orders</code>
          。和方法 1 一樣，它會略過安全性規則，每份文件算一次寫入。
        </li>
      </ul>

      <h2 id="gcloud-import">3. 用 gcloud 代管匯入複製整個資料庫</h2>

      <p>
        <code>gcloud firestore import</code>（也可以在 Google Cloud 控制台中 Firestore 的匯入/匯出頁面使用）是 Firestore
        的代管匯入。它只讀取 <code>gcloud firestore export</code> 以 Firestore 自己的格式寫入 Cloud Storage
        值區的內容，不讀取 CSV 或 JSON。用它來還原備份，或把集合從一個專案或資料庫複製到另一個，並完整保留它們的類型。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>需要啟用計費（Blaze 方案）。匯入時每份文件算一次寫入。</li>
        <li>
          匯入會覆寫 ID 相同的文件，其他文件則保持不變。它不會觸發 Cloud Functions。
        </li>
        <li>
          你的帳戶需要 Owner、Cloud Datastore Owner 或 Cloud Datastore Import Export Admin
          角色。要從另一個專案的值區匯入，目標專案的 Firestore 服務代理人{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code> 需要能存取該值區。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 CSV 或 JSON 檔案匯入 Firestore 嗎？',
    answer:
      '不能。Firestore 的「資料」分頁只能用新增文件（Add document）一次新增一份文件，而 gcloud firestore import 只讀取 Firestore 自己的匯出檔案。要載入 CSV 或 JSON 檔案，需要 Admin SDK 指令碼，或是在控制台加入匯入功能的瀏覽器擴充功能，例如 Firexport。',
  },
  {
    question: '如何把 JSON 檔案匯入 Firestore？',
    answer:
      '使用 JSON 物件陣列（每份文件一個物件），或以文件 ID 為鍵的物件。在 Firexport 中，按一下集合新增文件（Add document）那一列上的匯入圖示，然後選擇檔案；對應和陣列會維持 JSON 類型。使用 Admin SDK 時，讀取檔案，再像上面的指令碼那樣用 BulkWriter 寫入每個物件。',
  },
  {
    question: '時間戳記和參照要怎麼匯入？',
    answer:
      'CSV 和 JSON 無法攜帶 Firestore 的類型，所以檔案中的時間戳記在被轉換之前只是文字。在 Firexport 中，把欄位的類型設為時間戳記、參照或地理點，它就會進行轉換。在指令碼中，請自行轉換，例如用 Timestamp.fromDate(new Date(value)) 或 db.doc(path)。',
  },
  {
    question: '匯入會受安全性規則限制嗎？',
    answer:
      '不會。Firexport 的匯入、Admin SDK 和 gcloud 都以某個帳戶的 IAM 權限寫入，而安全性規則只適用於用戶端 SDK。匯入之前，請先檢查資料和帳戶。',
  },
  {
    question: '匯入 Firestore 要花多少錢？',
    answer:
      '無論使用哪種方法，每份匯入的文件都算一次寫入。在免費的 Spark 方案中，這會從每天 20,000 次寫入的配額中扣除，超過之後的寫入會失敗，直到配額重設為止。在 Blaze 方案中，超出免費額度的寫入會依資料庫位置的費率計費。',
  },
];
