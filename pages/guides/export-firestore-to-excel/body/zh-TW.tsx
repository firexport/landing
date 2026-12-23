import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Traditional Chinese (Taiwan). The console's and Excel's controls are named in Chinese with the English name in
// parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>帶重音的文字或非拉丁文字亂碼：「José Müller」顯示成「JosÃ© MÃ¼ller」</>,
    cause: <>CSV 是不帶位元組順序標記（BOM）的 UTF-8，所以 Excel 用系統的舊版編碼讀取</>,
    fix: <>使用以 BOM 開頭的 CSV（Firexport 的就是），或把<strong>檔案原點（File Origin）</strong>設為 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>每一列都擠在 A 欄裡</>,
    cause: <>你所在地區的清單分隔符號是分號（歐洲常見），而檔案用的是逗號</>,
    fix: <>把<strong>分隔符號（Delimiter）</strong>設為逗號</>,
  },
  {
    symptom: <>「00123」變成 123，20 位數的 ID 變成 1.23457E+19</>,
    cause: <>Excel 會把任何看起來像數字的內容轉成數字，而數字只保留 15 位</>,
    fix: <>把資料類型偵測設為<strong>不要偵測資料類型（Do not detect data types）</strong>，讓每一欄都以文字匯入</>,
  },
  {
    symptom: <>時間戳記依文字而不是依日期排序</>,
    cause: <>直接開啟時，Excel 會把 2026-08-24T04:16:09Z 這樣的 ISO 8601 文字留作文字。關閉類型偵測後，每一欄都是文字</>,
    fix: <>在<strong>轉換資料（Transform Data）</strong>中把該欄的類型改為日期/時間/時區</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>如何將 Firestore 資料匯出到 Excel</h1>

      <p className="lead">
        Excel 無法直接讀取 Firestore，所以每條路線都要經過一個檔案：在 Excel 中開啟的 CSV，或由指令碼替你寫出的 .xlsx。
        拿到檔案是容易的部分。開啟它時不讓 Excel 弄亂文字、丟掉前導零或把所有內容塞進一欄，才是大多數人卡住的地方，
        本指南也會講到這些。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要某一個查詢的結果',
            what: '在控制台的查詢建構工具（Query builder）中用瀏覽器擴充功能匯出 CSV，然後透過資料 > 從文字/CSV（Data > From Text/CSV）匯入。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '整個集合，且數字和日期已經帶有正確類型',
            what: '一段寫出 .xlsx 檔案的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '用 Google 試算表而不是 Excel',
            what: '透過檔案 > 匯入（File > Import）匯入任一檔案。',
            anchor: 'google-sheets',
            method: 'Google 試算表',
          },
        ]}
      />

      <h2 id="firebase-console">1. 從 Firebase 控制台匯出 CSV，然後在 Excel 中開啟</h2>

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
          按一下結果上方的<strong>匯出</strong>。Firexport 會走過結果的每一頁，下載一個 CSV 檔案。
        </li>
        <li>
          在 Excel 中，前往<strong>資料 &gt; 從文字/CSV（Data &gt; From Text/CSV）</strong>（「取得及轉換資料」群組），選擇檔案，
          檢查預覽，然後按一下<strong>載入（Load）</strong>。如果預覽看起來不對，下面的表格會告訴你該改哪個設定。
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

      <p>
        Firexport 的 CSV 以 UTF-8 位元組順序標記開頭，所以即使你只是按兩下檔案，Excel 也能正確讀取非英文文字。不過按兩下
        仍會讓 Excel 猜測分隔符號和類型，這就是為什麼匯入對話方塊是更穩妥的路線。Firexport 會寫出 Excel
        能轉換成日期的 ISO 8601 時間戳記，並還原被控制台用「…」截斷的長對應和陣列。它在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <InstallCta slug={guide.slug}>
        直接從控制台把你的下一個 Firestore 查詢匯出成能在 Excel 中乾淨開啟的 CSV。
      </InstallCta>

      <h3 id="csv-problems">當 Excel 把 CSV 弄壞時</h3>

      <p>
        無論你用哪種方式匯出，任何 CSV 都可能出現這些問題。所有修正都在<strong>從文字/CSV（From Text/CSV）</strong>預覽的設定裡。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>你看到的現象</th>
              <th>原因</th>
              <th>修正</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        對應和陣列會以文字形式放在一個儲存格裡，因為一個儲存格只能放一個值。如果你需要把它們的欄位拆成欄，在
        <strong>轉換資料（Transform Data）</strong>中選取該欄，使用<strong>剖析 &gt; JSON（Parse &gt; JSON）</strong>，然後展開。
        這要求每個儲存格都是有效的 JSON，Firexport 和下面的指令碼總是這樣寫。
      </p>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼寫出 .xlsx 檔案</h2>

      <p>
        指令碼可以跳過 CSV 這一步，直接寫出 Excel 活頁簿，每個儲存格一開始就是正確的類型：數字是數字，時間戳記是日期，ID
        是文字，所以不會丟掉前導零。它需要 Node.js 和一個能讀取 Firestore 的帳戶：專案 Owner 或 Editor，或者 Cloud
        Datastore Viewer 角色。
      </p>

      <ol>
        <li>
          安裝 Admin SDK 和 ExcelJS：<code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          登入以取得本機憑證：<code>gcloud auth application-default login</code>。在伺服器上，改為讓{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服務帳戶金鑰。
        </li>
        <li>
          把下面的指令碼存成 <code>export-to-excel.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node export-to-excel.mjs users</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          活頁簿有一個以集合命名的工作表，帶有粗體且凍結的標題列：一個 <code>documentId</code> 欄，然後是每個欄位一欄。
        </li>
        <li>
          時間戳記是顯示為 <code>yyyy-mm-dd hh:mm:ss</code> 的 Excel 日期，採用 UTC。對應、陣列和地理位置點是 JSON 文字，
          參照是文件路徑。
        </li>
        <li>
          一個 Excel 工作表可容納 1,048,576 列，指令碼在寫入檔案之前會把每一列都放在記憶體中。對於更大的集合，請使用
          <Link href={guidePath('export-firestore-to-csv')}>CSV 指南</Link>中的 gcloud 和 BigQuery 路線。
        </li>
      </ul>

      <h2 id="google-sheets">Google 試算表</h2>

      <p>
        Google 試算表可以開啟這兩種檔案。前往<strong>檔案 &gt; 匯入（File &gt; Import）</strong>，上傳 CSV 或 .xlsx，
        然後選擇放到哪裡（新試算表、新工作表或目前的工作表）。
      </p>

      <ul>
        <li>對於 CSV，把分隔符號設為<strong>逗號</strong>（或保留「自動偵測」）。</li>
        <li>
          如果你的資料裡有帶前導零的 ID、電話號碼或代碼，請取消勾選
          <strong>將文字轉換為數字、日期和公式（Convert text to numbers, dates, and formulas）</strong>。否則試算表會把
          「00123」變成 123。
        </li>
        <li>一個試算表所有工作表加起來最多可容納 1000 萬個儲存格。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Excel 能直接連線 Firestore 嗎？',
    answer:
      '沒有內建連接器：Excel 的「取得資料」裡沒有 Firestore 資料來源。你需要先匯出一個檔案，要嘛是 Excel 匯入的 CSV，要嘛是指令碼寫出的 .xlsx，如本指南所示。',
  },
  {
    question: '為什麼 Excel 在我的 CSV 裡顯示「JosÃ©」這樣的亂碼？',
    answer:
      '檔案是 UTF-8 但沒有位元組順序標記，所以 Excel 用系統的舊版編碼讀取。請使用以 BOM 開頭的 CSV（Firexport 的就是），或透過資料 > 從文字/CSV（Data > From Text/CSV）匯入並把檔案原點（File Origin）設為 65001: Unicode (UTF-8)。',
  },
  {
    question: 'Excel 或 Google 試算表能容納多少列？',
    answer:
      '一個 Excel 工作表可容納 1,048,576 列，一個儲存格最多 32,767 個字元。一個 Google 試算表總共可容納 1000 萬個儲存格。對於更大的集合，請用 gcloud 和 BigQuery 匯出成 CSV，並在那裡處理資料。',
  },
  {
    question: '匯出 Firestore 資料要花錢嗎？',
    answer:
      '每種方法都會至少讀取一次每份匯出的文件，Firestore 會把這些計為文件讀取。在每日免費配額內不花錢。',
  },
];
