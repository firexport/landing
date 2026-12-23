import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何將正式環境 Firestore 資料匯入模擬器</h1>

      <p className="lead">
        Firestore 模擬器啟動時是空的，停止後就會忘掉所有資料。Firebase
        的說明文件介紹了如何儲存和載入模擬器自己的資料，卻沒有介紹如何把正式環境資料放進去。有三種方法。只要載入一次資料並存到資料夾，模擬器之後每次啟動都會帶著這些資料。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '一個集合的樣本，任何方案都適用',
            what: '用瀏覽器擴充功能從控制台匯出成 JSON，再用一段簡短的指令碼寫入模擬器。',
            anchor: 'firexport-json',
            method: '方法 1',
          },
          {
            when: '含子集合的集合，每種類型都完整保留',
            what: '一段從正式環境讀取、寫入模擬器的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-copy',
            method: '方法 2',
          },
          {
            when: '整個資料庫，使用 Blaze 方案',
            what: '代管匯出，下載後用 --import 啟動。',
            anchor: 'managed-export',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport JSON + 填充指令碼</th>
              <th>2. Admin SDK 複製</th>
              <th>3. 代管匯出 + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">取得的資料</th>
              <td>一個查詢的結果</td>
              <td>你指定的集合，含子集合</td>
              <td>整個資料庫</td>
            </tr>
            <tr>
              <th scope="row">欄位類型</th>
              <td>保留數字、對應和陣列；時間戳記、地理位置點和參照由指令碼轉換</td>
              <td>全部保留</td>
              <td>全部保留</td>
            </tr>
            <tr>
              <th scope="row">需要啟用計費</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
            <tr>
              <th scope="row">計費的讀取次數</th>
              <td>結果中每份文件約一次</td>
              <td>每份文件兩次（讀取文件本身，並列出它的子集合）</td>
              <td>每份文件一次，另加值區的儲存費用</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        三種方法都需要 Firebase CLI 和 Java 21 以上版本：firebase-tools 15 會顯示「firebase-tools no longer supports Java
        version before 21」並停止。寫入模擬器不花錢，讀取正式環境則要付費。
      </p>

      <h2 id="firexport-json">1. 用 Firexport 匯出 JSON，再向模擬器填充資料</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免費的 Chrome 擴充功能，會在 Firebase
        控制台中 Firestore 的查詢建構工具（Query builder）加入一個「匯出」按鈕。把正式環境的樣本匯出成 JSON，再由一段簡短的
        Admin SDK 指令碼寫入模擬器。全程不需要計費，也不需要服務帳戶金鑰。Firexport 在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Firestore Database</strong>，切換到<strong>查詢建構工具（Query builder）</strong>
          ，選擇集合，為想要的樣本加入限制或篩選條件，然後按一下<strong>執行（Run）</strong>。
        </li>
        <li>
          開啟<strong>匯出</strong>旁的 <strong>⋮</strong> 選單並選擇<strong>匯出為 JSON</strong>。
        </li>
        <li>
          啟動模擬器：<code>{START_EMULATOR}</code>
        </li>
        <li>
          執行 <code>npm install firebase-admin</code>，把下面的指令碼存成 <code>seed-emulator.mjs</code>，把{' '}
          <code>your-project-id</code> 設為模擬器的專案 ID、把 <code>TYPES</code> 設為你的欄位，然後執行{' '}
          <code>node seed-emulator.mjs orders.json orders</code>。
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
        <figcaption>「匯出為 JSON」位於「匯出」按鈕旁的 ⋮ 選單中。</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          指令碼會在建立用戶端之前設定 <code>FIRESTORE_EMULATOR_HOST</code>，所以只會寫入模擬器。在模擬器中，Admin SDK
          的寫入同樣會略過安全性規則，再次執行則會覆寫 ID 相同的文件。
        </li>
        <li>
          JSON 會保留數字、布林值、null、對應和陣列。時間戳記、地理位置點和參照會變成文字：請把這些欄位列在{' '}
          <code>TYPES</code> 中（<code>settings.updatedAt</code> 可以深入對應內部），否則它們會維持字串。
        </li>
        <li>
          Firexport 會完整寫出這些值：ISO 8601
          時間戳記、完整的參照路徑，以及以緯度和經度表示的地理位置點。
        </li>
        <li>
          子集合請以集合群組執行查詢，並在選單的<strong>設定</strong>中開啟<strong>加入文件路徑</strong>
          。這樣每一列都會有 <code>Document Path</code>，指令碼會把每份文件寫到該路徑，因此可以省略集合引數。
        </li>
      </ul>

      <InstallCta slug={guide.slug}>從控制台把正式環境的樣本匯出成 JSON，再用它向模擬器填充資料。</InstallCta>

      <h2 id="admin-sdk-copy">2. 用 Admin SDK 指令碼從正式環境複製</h2>

      <p>
        這段指令碼會用你自己的憑證從正式環境讀取你指定的集合，並把每份文件寫到模擬器中的相同路徑，子集合也包括在內。值會維持各自的
        Firestore 類型：時間戳記、地理位置點、位元組和參照。你的帳戶需要讀取權限：Owner、Editor 或 Cloud Datastore Viewer。
      </p>

      <ol>
        <li>
          安裝 SDK：<code>npm install firebase-admin</code>
        </li>
        <li>
          登入以取得本機憑證：<code>gcloud auth application-default login</code>
        </li>
        <li>
          用相同的專案 ID 啟動模擬器：<code>{START_EMULATOR}</code>
        </li>
        <li>
          把指令碼存成 <code>copy-to-emulator.mjs</code>，設定 <code>PROJECT_ID</code>，然後在沒有設定{' '}
          <code>FIRESTORE_EMULATOR_HOST</code> 的 shell 中執行 <code>node copy-to-emulator.mjs users orders</code>。
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          它需要兩個應用程式，因為 <code>FIRESTORE_EMULATOR_HOST</code> 會把每個 Admin SDK
          用戶端都導向模擬器，正式環境的也不例外。所以設定了這個變數時它會拒絕執行，而且只把第二個用戶端指向{' '}
          <code>127.0.0.1:8080</code>。
        </li>
        <li>
          <code>LIMIT</code> 會限制每個集合的文件數，每一層都適用。每份文件算一次計費讀取，列出它的子集合再算一次。
        </li>
        <li>本身不存在但有子集合的文件（控制台把它的 ID 顯示為斜體）會被略過，它底下的內容也一樣。</li>
        <li>
          為了不讓真實使用者的姓名和電子郵件留在你的筆電上，請在寫入之前修改它們，例如{' '}
          <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>。
        </li>
      </ul>

      <h2 id="managed-export">3. 用 --import 載入代管匯出</h2>

      <p>
        模擬器儲存資料的格式和 Firestore 的代管匯出相同，<code>--import</code>{' '}
        也能讀取代管匯出：下載下來，傳入它的資料夾即可。它需要啟用計費（Blaze 方案）、一個 Cloud Storage 值區，以及 Owner
        角色，或是 Cloud Datastore Import Export Admin 加上 Storage Admin 角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          傳入存放 <code>.overall_export_metadata</code>{' '}
          檔案的資料夾，並讓兩者保持相同名稱（<code>prod-export/prod-export.overall_export_metadata</code>）。CLI
          會顯示「Detected non-emulator Firestore export」。較早的答案會為此寫一個{' '}
          <code>firebase-export-metadata.json</code>，其實不需要。
        </li>
        <li>匯入的文件會顯示在模擬器執行時使用的專案 ID 之下，所以它不必和正式環境的專案 ID 相同。</li>
        <li>匯出時每份文件算一次讀取。完成後請從值區刪除它，以免繼續產生儲存費用。</li>
      </ul>

      <h2 id="keep-data">在多次執行之間保留資料</h2>

      <p>
        資料載入之後，把它存到一個資料夾，之後都從這個資料夾啟動。資料夾裡是模擬器自己的匯出，所以{' '}
        <code>--import</code> 可以直接讀取。
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> 只會在模擬器正常關閉時寫入。如果處理程序被強制終止，啟動以來的變更都會遺失。
        </li>
        <li>
          提交這個資料夾，讓團隊和 CI 使用相同的資料；如果裡面有真實使用者的資料，就把它加入 <code>.gitignore</code>。
        </li>
        <li>
          如果正式環境使用 Firestore Enterprise 版，請在 <code>firebase.json</code> 的 <code>firestore</code>{' '}
          下設定 <code>&quot;edition&quot;: &quot;enterprise&quot;</code>。模擬器的記錄會顯示它以哪個版本啟動；較舊的
          Firebase CLI（例如 15.12）會忽略這項設定。
        </li>
      </ul>

      <h2 id="not-showing">Emulator UI 沒有顯示資料時</h2>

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
            <tr>
              <td>指令碼說已寫入文件，但 UI 是空的</td>
              <td>模擬器依專案 ID 分別保存寫入的資料，而指令碼用了另一個 ID</td>
              <td>
                使用模擬器啟動時的 ID（<code>firebase use</code> 或 <code>--project</code>）
              </td>
            </tr>
            <tr>
              <td>文件寫進了正式環境</td>
              <td>
                建立用戶端時沒有設定 <code>FIRESTORE_EMULATOR_HOST</code>
              </td>
              <td>
                像填充指令碼那樣，在 <code>getFirestore()</code> 之前把它設為 <code>127.0.0.1:8080</code>
              </td>
            </tr>
            <tr>
              <td>具名資料庫看起來是空的</td>
              <td>UI 開啟的是預設資料庫</td>
              <td>
                前往 <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>重新啟動後資料不見了</td>
              <td>模擬器只把資料保存在記憶體中</td>
              <td>
                用 <code>--import=./seed --export-on-exit</code> 啟動它
              </td>
            </tr>
            <tr>
              <td>你的應用程式仍顯示舊資料</td>
              <td>用戶端 SDK 的離線快取</td>
              <td>使用模擬器時關閉持久化</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'firebase emulators:start --import 能讀取 gcloud firestore export 的匯出嗎？',
    answer:
      '可以，只要它在你的磁碟上。用 gcloud storage cp 下載匯出資料夾，再把它傳給 --import：Firebase CLI 會找到其中的 .overall_export_metadata 檔案並載入。資料夾和該檔案都要維持匯出的名稱。',
  },
  {
    question: '沒有 Blaze 方案，可以把正式環境資料載入模擬器嗎？',
    answer:
      '可以。代管匯出需要計費，但另外兩種方法不需要：從正式環境讀取並寫入模擬器的 Admin SDK 指令碼，或是從控制台匯出的 JSON（例如用 Firexport），再由填充指令碼寫入模擬器。兩者都會讀取正式環境的文件，並從每天 50,000 次的免費讀取配額中扣除。',
  },
  {
    question: '如何在重新啟動之間保留 Firestore 模擬器的資料？',
    answer:
      '用 firebase emulators:start --import=./seed --export-on-exit 啟動它。它會在啟動時載入該資料夾，並在你按 Ctrl+C 停止時把資料寫回去。firebase emulators:export ./seed 可以隨時儲存執行中的模擬器資料。',
  },
  {
    question: '為什麼 Emulator UI 沒有顯示我填充的資料？',
    answer:
      '通常是專案 ID 的問題。模擬器依專案 ID 分別保存透過 SDK 寫入的資料，而 UI 顯示的是模擬器啟動時使用的那一個。請用同一個 ID 初始化 Admin SDK。如果文件反而寫進了正式環境，就是建立用戶端之前沒有設定 FIRESTORE_EMULATOR_HOST。',
  },
  {
    question: '向模擬器填充資料時，安全性規則會生效嗎？',
    answer:
      '不會。Admin SDK 以管理員身分連線到模擬器，所以不論規則為何都能填充資料。你的應用程式透過用戶端 SDK 發出的要求，仍會依 firestore.rules 檢查。',
  },
];
