import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>如何將 Firestore 資料匯出成 JSON</h1>

      <p className="lead">
        Realtime Database 在 Firebase 控制台裡有「匯出 JSON」按鈕，Firestore 沒有。要把 Firestore 文件以 JSON
        形式匯出，有三種實用的方法，從一個查詢的結果到包含子集合的整個集合都能涵蓋。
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
            when: '含子集合的集合，或需要可重複的匯出',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大型集合中的每一份文件，或者你已經在用 BigQuery',
            what: '用 gcloud 代管匯出，再透過 BigQuery 產生 JSON。',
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
              <th scope="row">檔案</th>
              <td>一個 JSON 陣列</td>
              <td>一個 JSON 陣列</td>
              <td>換行分隔的 JSON，每行一份文件</td>
            </tr>
            <tr>
              <th scope="row">子集合</th>
              <td>另外匯出，作為集合群組查詢</td>
              <td>巢狀放在每份文件之下（選用）</td>
              <td>另外匯出，每個集合 ID 一張資料表</td>
            </tr>
            <tr>
              <th scope="row">時間戳記</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery 時間戳記文字</td>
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
          開啟<strong>匯出</strong>按鈕旁的 <strong>⋮</strong> 選單並選擇<strong>匯出為 JSON</strong>。Firexport
          會走過結果的每一頁，下載一個 JSON 檔案。（「匯出」按鈕本身儲存的是 CSV。）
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
        <figcaption>「匯出」按鈕及其 ⋮ 選單位於查詢建構工具結果的上方。</figcaption>
      </figure>

      <p>
        檔案是一個 JSON 陣列，每份文件一個物件：先是 <code>Document ID</code> 鍵，然後是文件的欄位。數字、布林值和
        null 保持它們的 JSON 型別，對應和陣列以巢狀形式輸出，即使被控制台用「…」截斷，也會完整寫出。控制台只以文字顯示的時間戳記、地理位置點和參照，會從控制台已載入的資料中還原：
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        不需要服務帳戶金鑰，也不需要設定計費：它在你已登入的控制台工作階段中執行，檔案在瀏覽器內產生。它可在 Chrome
        及其他以 Chromium 為基礎的瀏覽器中執行。Firexport 在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <InstallCta slug={guide.slug}>
        不用指令碼、不用服務帳戶金鑰，直接從控制台把你的下一個 Firestore 查詢匯出成 JSON。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼匯出</h2>

      <p>
        一段使用 Firebase Admin SDK 的簡短 Node.js 指令碼可以匯出整個集合，還能深入子集合，這是另外兩種方法都做不到的。
        它需要一個能讀取 Firestore 的帳戶：專案 Owner 或 Editor，或者 Cloud Datastore Viewer 角色。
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
          把下面的指令碼存成 <code>export-to-json.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node export-to-json.mjs users</code>。加上 <code>--subcollections</code> 可以包含每份文件的子集合。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          使用 <code>--subcollections</code> 時，每份擁有子集合的文件都會得到一個存放它們的 <code>__collections__</code>{' '}
          鍵，並依實際深度巢狀。尋找子集合每份文件要多發一次要求，所以大型集合會更慢。
        </li>
        <li>
          本身不存在的文件（控制台把它的 ID 顯示為斜體）之下的子集合，從父集合是搆不到的。這類子集合請依集合群組匯出。
        </li>
        <li>指令碼在寫入檔案之前會把所有內容放在記憶體中。如果有數百萬份文件，請使用方法 3。</li>
      </ul>

      <h2 id="gcloud-bigquery">3. 用 gcloud 和 BigQuery 匯出</h2>

      <p>
        Firestore 的代管匯出會把備份以 Firestore 自己的格式寫入 Cloud Storage，而不是 JSON。BigQuery 可以載入這種格式並
        以 JSON 重新寫出。這是大型集合的路線，但需要啟用計費（Blaze 方案），以及執行匯出和寫入值區的權限。Google 的
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=zh-tw" target="_blank" rel="noopener noreferrer">
          匯出和匯入文件
        </a>
        列出了所需的角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          檔案是換行分隔的 JSON：每行一份文件，而不是一個陣列。要把它變成陣列，執行{' '}
          <code>jq -s . users.json &gt; users-array.json</code>。
        </li>
        <li>
          對應和陣列保持巢狀。每一行還有一個來自匯出的 <code>__key__</code> 物件，裡面存放著文件 ID。
        </li>
        <li>
          BigQuery 每個檔案最多寫入 1 GB。更多資料請使用萬用字元，例如 <code>gs://YOUR_BUCKET/users-*.json</code>。
        </li>
        <li>匯出依每份文件一次文件讀取計費。完成後刪除匯出資料夾，以免繼續佔用 Cloud Storage。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 Firestore 資料匯出成 JSON 嗎？',
    answer:
      '不能。Realtime Database 的資料檢視器選單裡有「匯出 JSON」，但 Firestore 的「資料」分頁沒有下載功能。代管匯出（Google Cloud 控制台的匯入/匯出頁面，或 gcloud firestore export）會把 Firestore 自有格式的備份寫入 Cloud Storage，而不是 JSON。',
  },
  {
    question: '為什麼 Firestore REST API 會回傳 {"stringValue": "..."} 這樣的值？',
    answer:
      'REST API 會把每個欄位包在它的型別裡：stringValue、integerValue、timestampValue、mapValue 等等。它是 JSON，但不是你文件本來的形狀。Admin SDK（方法 2）會替你解開這些型別。',
  },
  {
    question: '可以把 JSON 匯回 Firestore 嗎？',
    answer:
      '不能直接匯回。gcloud firestore import 只讀取代管匯出，而這些 JSON 檔案都不是代管匯出。要載入 JSON 檔案，請用指令碼寫回去（Admin SDK 的 BulkWriter 能處理大批量寫入）。如果目標是還原資料，請使用代管匯出和匯入，而不是 JSON。',
  },
  {
    question: '匯出 Firestore 資料要花錢嗎？',
    answer:
      '每種方法都會至少讀取一次每份匯出的文件，Firestore 會把這些計為文件讀取。在每日免費配額內不花錢。代管匯出還需要專案啟用計費，其檔案在刪除之前會一直佔用 Cloud Storage。',
  },
];
