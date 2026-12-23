import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何重新命名 Firestore 文件（變更文件 ID）</h1>

      <p className="lead">
        Firestore 無法重新命名文件。文件 ID 是路徑的一部分，Firebase 控制台和 SDK 都沒有變更它的方法。要重新命名，就得在新的 ID 下重新建立文件、再刪除舊的文件，子集合中的所有內容也要一起這樣處理，因為刪除文件並不會動到子集合。有三種方法可以做到。哪一種合適，取決於文件底下有多少內容。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要重新命名一份文件，連同它的子集合',
            what: '用瀏覽器擴充功能從控制台的面板檢視（Panel view）變更 ID。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '文件底下超過 250 份文件，或有許多文件要重新命名',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '沒有子集合的小型文件，而且不想安裝任何東西',
            what: '在控制台中手動複製。',
            anchor: 'by-hand',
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
              <th>3. 在控制台中手動複製</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能，連結你的 Google 帳戶</td>
              <td>Node.js 和 Google Cloud 憑證</td>
              <td>不需要</td>
            </tr>
            <tr>
              <th scope="row">子集合</th>
              <td>一併移動，每一層都包括</td>
              <td>一併移動，每一層都包括</td>
              <td>留在原處</td>
            </tr>
            <tr>
              <th scope="row">欄位值</th>
              <td>完全保留</td>
              <td>保留，但像 2.0 這樣的 double 會變成整數</td>
              <td>重新輸入</td>
            </tr>
            <tr>
              <th scope="row">全有或全無</th>
              <td>是，一次寫入</td>
              <td>是，在一個批次中（最多 10 MiB）</td>
              <td>否</td>
            </tr>
            <tr>
              <th scope="row">規模</th>
              <td>最多 250 份文件</td>
              <td>沒有限制</td>
              <td>幾個欄位</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 從 Firebase 控制台變更 ID</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免費的 Chrome 擴充功能，會在 Firestore
        面板檢視（Panel view）中每份文件的 ⋮ 選單裡加入<strong>變更文件 ID</strong>。它會以一次寫入把文件及其子集合中的所有內容移到新的 ID，所以要嘛全部完成，要嘛都不做。它用你連結的 Google
        帳戶寫入，所以不需要設定服務帳戶金鑰，也不需要寫程式碼。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Firestore Database</strong> &gt; <strong>資料（Data）</strong>的
          <strong>面板檢視（Panel view）</strong>，然後按一下文件所在的集合。
        </li>
        <li>
          在清單中將滑鼠游標移到該文件上，按一下 ID 左側出現的 ⋮，再按一下<strong>變更文件 ID</strong>。
        </li>
        <li>
          第一次使用時，視窗會要求你<strong>連結 Google 帳戶</strong>：選擇已登入控制台的帳戶，並在 Google 的視窗中允許存取。
        </li>
        <li>
          輸入<strong>新的文件 ID</strong>，然後按一下<strong>變更 ID</strong>。沒有子集合的文件會立即移動。
        </li>
        <li>
          如果文件有子集合，Firexport 會先讀取它們，並顯示將移動多少份文件、需要多少次寫入，以及檢查時用了多少次讀取。按一下
          <strong>移動</strong>。接著控制台會開啟新 ID 下的這份文件。
        </li>
      </ol>

      <h3 id="what-firexport-checks">哪些情況下不會移動</h3>

      <ul>
        <li>
          新的 ID（或其下）已有文件。Firexport 從不覆寫：這次寫入會被拒絕，不會有任何變更。
        </li>
        <li>
          Firexport 讀取之後，其中任何一份文件有了變更。否則舊的內容會被寫到新的 ID 下，新的內容卻被刪除，所以不會寫入任何資料，你可以再試一次。
        </li>
        <li>
          超過 250 份文件，或資料超過一次寫入能承載的上限（10 MiB）。Firexport 會在寫入任何資料之前停止；請改用方法 2。
        </li>
        <li>
          Firestore 不允許的 ID：含有 <code>/</code>、整個 ID 就是 <code>.</code> 或 <code>..</code>、以{' '}
          <code>__</code> 開頭並結尾，或超過 1,500 位元組。前後的空格也是 ID 的一部分，所以輸入框會保留它們。
        </li>
      </ul>

      <p>
        每個欄位都會完整保留原本的值和類型，因為 Firexport 寫入的是它從 Firestore 讀取的內容，而不是控制台顯示的內容。寫入使用已連結帳戶的權限，所以不受安全性規則限制。文件從你的瀏覽器直接送到 Google，從不經過我們。「變更文件 ID」在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <InstallCta slug={guide.slug}>
        直接從控制台變更 Firestore 文件的 ID，連同子集合，一次寫入完成。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼移動</h2>

      <p>
        如果文件底下超過 250 份文件，或要重新命名許多文件，一段使用 Firebase Admin SDK 的 Node.js
        指令碼可以完成同樣的移動。下面這段指令碼會讀取文件及其下的每個子集合，接著在新路徑逐一建立每份文件，再刪除舊的文件。新路徑也可以在另一個集合中，所以同一段指令碼也能用來移動文件。它需要一個能寫入
        Firestore 的帳戶：專案 Owner 或 Editor，或者 Cloud Datastore User 角色。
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
          把下面的指令碼存成 <code>rename-document.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node rename-document.mjs users/alice users/alice-smith</code>。
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> 也會回傳只有子集合、本身沒有任何欄位的位置（也就是控制台中以斜體顯示的
          ID），所以指令碼能找到它底下的文件。這個位置本身不會被複製：它的子集合出現在新路徑下之後，它也會跟著出現在那裡。
        </li>
        <li>
          開啟 <code>ONE_BATCH</code> 時，每一次建立和刪除都放在同一個批次中。如果新路徑已有文件，或某份文件在指令碼讀取後有了變更，Firestore
          會拒絕這個批次，不會寫入任何資料。
        </li>
        <li>
          一個批次最多可承載 10 MiB。文件樹更大時，把 <code>ONE_BATCH</code> 設為 <code>false</code>：指令碼會用{' '}
          <code>BulkWriter</code> 複製所有內容，只有在每份副本都寫入後才刪除舊的文件。這樣就不是全有或全無了，所以執行期間請不要寫入這些文件。
        </li>
        <li>
          和方法 1 一樣，它會略過安全性規則。時間戳記、參照、地理點和位元組都會保留原本的類型，<code>useBigInt</code>{' '}
          則讓超過 2<sup>53</sup> 的整數保持精確。只有一點是 Admin SDK 無法保留的：沒有小數部分的 double（例如{' '}
          <code>2.0</code>）會被讀成一般的數字，再以整數 <code>2</code> 寫回。
        </li>
      </ul>

      <h2 id="by-hand">3. 在控制台中手動複製</h2>

      <p>
        如果文件只有幾個欄位、沒有子集合，只用控制台就夠了。這需要兩次彼此獨立的寫入，而且每個值都要重新輸入。
      </p>

      <ol>
        <li>開啟文件，記下每個欄位的名稱、類型和值。</li>
        <li>
          在同一個集合中按一下<strong>新增文件（Add document）</strong>，在<strong>文件 ID（Document ID）</strong>
          中輸入新的 ID，再以相同的類型加入相同的欄位。按一下<strong>儲存（Save）</strong>。
        </li>
        <li>
          確認新文件無誤後，開啟舊文件的 ⋮ 選單，按一下<strong>刪除文件（Delete document）</strong>。
        </li>
      </ol>

      <p>
        操作時請留意類型：在字串欄位中輸入的數字仍然是字串，時間戳記也必須以時間戳記類型重新輸入。子集合不會跟著過去，每個子集合都得用同樣的方式，一次一份文件地複製。
      </p>

      <h2 id="what-changes">新的 ID 會改變什麼</h2>

      <p>無論用哪種方法移動，新 ID 下的文件都是一份新文件。這會帶來幾個影響。</p>

      <ul>
        <li>
          <strong>建立時間。</strong>每份移動的文件都會有新的建立時間和更新時間。
        </li>
        <li>
          <strong>參照。</strong>其他文件中的參照欄位仍然指向舊路徑，以字串儲存的 ID（例如 <code>ownerId</code>
          ）也一樣。請自行更新它們。
        </li>
        <li>
          <strong>Cloud Functions 和監聽器。</strong>每份移動的文件都會引發建立和刪除觸發條件，監聽該集合的應用程式會看到一份文件被移除、另一份文件被新增。
        </li>
        <li>
          <strong>費用。</strong>每份移動的文件在帳單上算一次寫入和一次刪除，另外還有找到並讀取它所需的讀取次數。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '可以在 Firestore 中重新命名文件嗎？',
    answer:
      '無法直接重新命名。Firestore 沒有重新命名的操作，文件 ID 一經建立就無法變更。要重新命名，請用新的 ID 和相同的資料建立一份文件，再刪除舊的文件。Firexport 的「變更文件 ID」和上面的 Admin SDK 指令碼會以一次寫入完成這兩個步驟。',
  },
  {
    question: '重新命名文件會一起移動子集合嗎？',
    answer:
      '只有在你也移動它們時才會。子集合屬於文件的路徑，而不是文件的資料，所以複製欄位時不會帶上它們，刪除舊文件也不會刪除它們。Firexport 和上面的指令碼會把每一層的所有子集合都和文件一起移動。',
  },
  {
    question: '可以在 Firestore 中重新命名集合嗎？',
    answer:
      '不能。集合只因其中的文件而存在，所以重新命名集合，就是把每份文件移到新的集合名稱下。控制台和 Firexport 都無法一步完成；對每份文件執行上述移動的指令碼可以做到。',
  },
  {
    question: '指向舊文件的參照會怎麼樣？',
    answer:
      '它們會繼續指向舊路徑，而移動之後這個路徑已不存在。Firestore 不會更新其他文件中儲存的參照欄位或 ID，所以重新命名後請找出並更新它們。',
  },
  {
    question: '重新命名 Firestore 文件要花多少錢？',
    answer:
      '每份移動的文件算一次寫入和一次刪除，另外還有找到它及其子集合所需的讀取。Firexport 會在你按下「移動」之前顯示這些數字。在免費的 Spark 方案中，這會從每天 20,000 次寫入和 20,000 次刪除的配額中扣除。',
  },
];
