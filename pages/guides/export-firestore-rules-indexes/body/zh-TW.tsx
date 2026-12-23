import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何匯出 Firestore 安全性規則和索引</h1>

      <p className="lead">
        Firebase 控制台會在編輯器中顯示 Firestore 的安全性規則，在表格中顯示索引，卻沒有把兩者存成檔案的按鈕。Firebase CLI 部署的檔案是 <code>firestore.rules</code> 和{' '}
        <code>firestore.indexes.json</code>。要取得它們，有三種方法。哪一種合適，取決於你是否從專案資料夾部署，以及你需要哪個版本的規則。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '不用 CLI，直接從控制台把規則或索引存成檔案',
            what: '用瀏覽器擴充功能從規則（Rules）和索引（Indexes）分頁匯出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '要放進用 firebase deploy 部署的專案資料夾',
            what: '執行 firebase init firestore，或 firebase firestore:indexes。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: '只要規則，而且只要一次',
            what: '從規則（Rules）分頁複製。',
            anchor: 'copy-rules',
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
              <th>2. Firebase CLI</th>
              <th>3. 從控制台複製</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能</td>
              <td>Node.js 和 Firebase CLI</td>
              <td>不需要</td>
            </tr>
            <tr>
              <th scope="row">規則</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>貼到檔案中</td>
            </tr>
            <tr>
              <th scope="row">舊版本和草稿</th>
              <td>可以，以編輯器顯示的為準</td>
              <td>不行，只有最新發布的規則</td>
              <td>可以</td>
            </tr>
            <tr>
              <th scope="row">索引</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>不行</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 從 Firebase 控制台匯出</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免費的 Chrome 擴充功能，會在 Firestore 的規則（Rules）和索引（Indexes）分頁加入
        <strong>匯出</strong>按鈕。不需要另外登入，也不會從你的資料庫讀取任何內容：Firexport
        儲存的是控制台已經顯示的內容。它在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <h3 id="rules">安全性規則</h3>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Firestore Database</strong> &gt; <strong>規則（Rules）</strong>。
        </li>
        <li>
          要匯出舊版本，請在左側清單中選擇它。編輯器中尚未發布的變更會照目前的樣子匯出。
        </li>
        <li>
          按一下<strong>匯出</strong>，它在編輯器上方那一列的右端。Firexport 會把編輯器中的文字存成 <code>firestore.rules</code>。
        </li>
      </ol>

      <p>
        檔案的內容與編輯器中的內容逐位元組完全相同，連註解和空白行都包括在內。
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="Firebase 控制台中 Firestore 的規則（Rules）分頁，左側是過去的版本，規則編輯器上方是 Firexport 加入的「匯出」按鈕"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>「匯出」位於編輯器上方，會儲存你在左側選擇的版本。</figcaption>
      </figure>

      <h3 id="indexes">索引</h3>

      <ol>
        <li>
          開啟 <strong>Firestore Database</strong> &gt; <strong>索引（Indexes）</strong>。
        </li>
        <li>
          按一下<strong>匯出</strong>，它就在<strong>新增索引（Add index）</strong>旁邊。
        </li>
      </ol>

      <ul>
        <li>
          Firexport 會儲存 <code>firestore.indexes.json</code>：無論顯示的是哪個表格，複合式索引和欄位覆寫都會一起寫入，格式與{' '}
          <code>firebase firestore:indexes</code> 輸出的相同。若是具名資料庫，檔名為 <code>firestore.&lt;database&gt;.indexes.json</code>。
        </li>
        <li>
          與 CLI 產生的檔案有一點不同：設有 TTL 政策但沒有索引豁免的欄位不會出現在其中，因為控制台不會載入這些欄位。
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Firebase 控制台中 Firestore 的索引（Indexes）分頁列出複合式索引，新增索引（Add index）旁邊是 Firexport 加入的「匯出」按鈕"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>「匯出」位於新增索引（Add index）旁邊。翻動表格的頁面不會從你的資料庫讀取任何內容。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        不用安裝 Firebase CLI，直接從控制台匯出 Firestore 規則和索引。
      </InstallCta>

      <h2 id="firebase-cli">2. 用 Firebase CLI 下載</h2>

      <p>
        Firebase CLI 在資料夾中設定 Firestore 時會寫出這兩個檔案：<code>firebase init firestore</code>{' '}
        會下載已部署到專案的規則和索引。如果只要索引，<code>firebase firestore:indexes</code> 會輸出{' '}
        <code>firestore.indexes.json</code> 的內容。兩者都免費，且需要 Node.js。
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> 會詢問專案和檔案名稱，並寫出一個指向這些檔案的 <code>firebase.json</code>。它下載的是最新發布的規則，而不是舊版本或尚未發布的草稿。
        </li>
        <li>
          對於 <code>(default)</code> 以外的資料庫，請把 <code>--database &lt;id&gt;</code> 加進{' '}
          <code>firestore:indexes</code> 指令。<code>init</code> 會詢問要設定哪個資料庫，但查詢規則時不會帶上資料庫名稱，所以請確認{' '}
          <code>firestore.rules</code> 來自你要的那個資料庫。
        </li>
      </ul>

      <h2 id="copy-rules">3. 從控制台複製規則</h2>

      <p>
        如果只是要一次取得目前的規則，只用控制台就夠了。開啟 <strong>Firestore Database</strong> &gt;{' '}
        <strong>規則（Rules）</strong>，在編輯器中按一下，用 Ctrl+A（Mac 上為 ⌘A）全選，複製後貼到名為 <code>firestore.rules</code> 的檔案中。要複製舊版本，請先在左側選擇它。
      </p>

      <p>
        索引沒有這樣的捷徑。索引（Indexes）分頁是表格，不是文字，所以要做成檔案，就得把每個索引手動寫進 <code>firestore.indexes.json</code>。
      </p>

      <h2 id="deploy">把檔案部署回去</h2>

      <p>
        兩個檔案要放在列出它們名稱的 <code>firebase.json</code> 旁邊，也就是 <code>firebase init firestore</code>{' '}
        寫出的那個檔案：
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        然後執行 <code>firebase deploy --only firestore</code>；只要部署其中一個時，改用 <code>firestore:rules</code> 或{' '}
        <code>firestore:indexes</code>。
      </p>

      <ul>
        <li>
          如果專案中有檔案沒有列出的索引，CLI 會顯示它們，並在刪除前先詢問。<code>--force</code> 會不經詢問直接刪除。檔案中沒有的 TTL 政策不會被刪除。
        </li>
        <li>
          加上 <code>--project</code>，即可把相同的規則和索引部署到另一個專案，例如從正式環境部署到測試環境。
        </li>
        <li>部署的規則會立即對所有用戶端生效，所以請先在 Firestore 模擬器中測試變更。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能下載 Firestore 安全性規則嗎？',
    answer:
      '沒有按鈕可以下載。規則（Rules）分頁會在編輯器中顯示規則，你可以從中複製；firebase init firestore 會把它們下載到 firestore.rules；Firexport 這類瀏覽器擴充功能則會加入「匯出」按鈕，把它們存成 firestore.rules。',
  },
  {
    question: '如何把 Firestore 索引匯出成 firestore.indexes.json？',
    answer:
      '用 Firebase CLI 執行 firebase firestore:indexes > firestore.indexes.json，或用 Firexport 從索引（Indexes）分頁匯出這個檔案。兩者都會以 firebase deploy 讀取的格式寫出複合式索引和欄位覆寫。',
  },
  {
    question: '如何把 Firestore 索引複製到另一個專案？',
    answer:
      '從第一個專案匯出 firestore.indexes.json，然後執行 firebase deploy --only firestore:indexes --project 並指定另一個專案的 ID。新索引會在背景中建立，需要該索引的查詢在它顯示為已啟用（Enabled）之前都會失敗。',
  },
  {
    question: '可以取得舊版本的 Firestore 規則嗎？',
    answer:
      '可以，從控制台取得。規則（Rules）分頁的左側列出過去的版本；選擇其中一個即可查看，然後複製它，或用 Firexport 匯出。firebase init firestore 只會下載最新發布的規則。',
  },
  {
    question: '匯出規則或索引會消耗 Firestore 讀取次數嗎？',
    answer:
      '不會。規則和索引定義不是文件，所以無論是從控制台、CLI 還是 Firexport 儲存，都不會從你的資料庫讀取任何內容。',
  },
];
