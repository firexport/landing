import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何匯出 Firebase Authentication 使用者</h1>

      <p className="lead">
        Firebase Authentication 的使用者（Users）分頁會列出專案中的每個帳戶，卻無法把它們下載下來：它唯一的選單裡只有密碼雜湊參數。要把使用者匯出成檔案，有三種方法。哪一種合適，取決於檔案的用途：是用來查看、分享或寄送電子郵件的名單，還是要搬到另一個專案。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要一份放進試算表的使用者清單',
            what: '用瀏覽器擴充功能從使用者（Users）分頁匯出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '把使用者連同密碼搬到另一個專案',
            what: '先執行 firebase auth:export，再執行 firebase auth:import。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: '需要排程匯出，或依自己的方式安排欄位',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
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
              <th>3. Admin SDK 指令碼</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能</td>
              <td>Node.js 和 Firebase CLI</td>
              <td>Node.js 和 Google Cloud 憑證</td>
            </tr>
            <tr>
              <th scope="row">格式</th>
              <td>含標題列的 CSV，或 JSON</td>
              <td>不含標題列的 CSV，或 JSON</td>
              <td>含標題列的 CSV（或你的程式碼寫出的格式）</td>
            </tr>
            <tr>
              <th scope="row">時間</th>
              <td>ISO 8601</td>
              <td>epoch 毫秒</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">自訂聲明</th>
              <td>包含</td>
              <td>包含</td>
              <td>包含</td>
            </tr>
            <tr>
              <th scope="row">密碼雜湊</th>
              <td>從不讀取</td>
              <td>包含（需 Editor 或 Owner 角色）</td>
              <td>不包含</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 從 Firebase 控制台匯出</h2>

      <p>
        在 Firebase 控制台中，<strong>Authentication</strong> &gt; <strong>使用者（Users）</strong>會把你的使用者顯示在表格中，一次一頁，但沒有任何下載它們的方法。<a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>{' '}
        是一款免費的 Chrome 擴充功能，會在這個表格上加入一個「匯出」按鈕。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Authentication</strong>，然後開啟<strong>使用者（Users）</strong>分頁。
        </li>
        <li>
          按一下<strong>匯出</strong>，它就在<strong>新增使用者（Add user）</strong>的右側。
          Firexport 會走過表格的每一頁，下載一個 CSV 檔案。要匯出 JSON，開啟按鈕旁的 <strong>⋮</strong> 選單並選擇<strong>匯出為 JSON</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="Firebase Authentication 的使用者（Users）分頁，以及 Firexport 在新增使用者（Add user）旁加入的「匯出」按鈕，其選單已開啟"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>「匯出」位於新增使用者（Add user）的右側，選單中有 CSV 和 JSON。</figcaption>
      </figure>

      <p>檔案裡會有：</p>
      <ul>
        <li>
          每位使用者的完整記錄，採用 Admin SDK 的名稱：<code>email</code>、
          <code>emailVerified</code>、<code>displayName</code>、<code>phoneNumber</code>、<code>photoURL</code>、
          <code>providerData</code>、<code>customClaims</code>、
          <code>multiFactor</code>，以及以 ISO 8601（UTC）表示的建立、登入和權杖時間。
        </li>
        <li>無論控制台使用哪種語言，欄名都是英文，所以每次匯出的欄位都相同。</li>
      </ul>

      <p>
        密碼雜湊從不會被讀取，你的使用者資料也只留在你的瀏覽器中：檔案在瀏覽器內產生，除了你的下載資料夾之外哪裡都不會去。不需要服務帳戶金鑰，也不需要設定 CLI，因為它在你已登入的控制台工作階段中執行。它可在 Chrome 及其他以 Chromium
        為基礎的瀏覽器中執行。Firexport 在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <h3 id="user-details">一次查看一位使用者</h3>

      <p>
        要查看單一使用者，把滑鼠游標移到該使用者的那一列上。該列動作最前面的資訊圖示會開啟一張卡片，顯示完整記錄：顯示名稱、電子郵件已驗證、供應商、登入和權杖時間、自訂聲明和第二重驗證。卡片上的複製圖示會以 JSON 格式把這位使用者複製到剪貼簿。
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="使用者（Users）表格旁一位使用者的詳細資料卡片，顯示供應商、登入時間、自訂聲明和一項第二重驗證"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>卡片會顯示使用者（Users）表格省略的內容。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        不用 CLI、不用服務帳戶金鑰，直接從控制台匯出你的 Firebase 使用者。
      </InstallCta>

      <h2 id="firebase-cli">2. 用 Firebase CLI 匯出</h2>

      <p>
        Firebase CLI 的 <code>auth:export</code> 指令會把專案中的每個帳戶下載到一個檔案。它是為了搭配{' '}
        <code>auth:import</code> 把使用者搬到另一個專案而設計的，所以包含密碼雜湊和鹽值。這也讓這個檔案等同於憑證：別把它放在共用雲端硬碟，也別用電子郵件寄出。雜湊和鹽值欄位需要在專案上具有 Editor 或 Owner 角色的帳戶。
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          檔案名稱決定格式：<code>users.json</code> 或 <code>users.csv</code>。
        </li>
        <li>
          CSV 沒有標題列。欄位依固定順序排列：UID、電子郵件、電子郵件是否已驗證、密碼雜湊、鹽值、名稱和相片網址，
          Google、Facebook、Twitter 和 GitHub 各四欄，接著是建立時間、上次登入時間、電話號碼和其他幾欄。Google 的{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=zh-tw" target="_blank" rel="noopener noreferrer">
            auth:export 參考資料
          </a>
          列出了這些欄位。時間是 epoch 毫秒。
        </li>
        <li>
          JSON 保留 API 自己的名稱：<code>localId</code>、<code>createdAt</code>、<code>lastSignedInAt</code>、
          <code>providerUserInfo</code>，以及存放自訂聲明的 <code>customAttributes</code>（一個 JSON 字串）。
        </li>
        <li>
          只有以 Firebase 的 scrypt 演算法雜湊的密碼才會被匯出。以其他演算法匯入、之後一直沒有登入過的使用者，匯出時雜湊和鹽值欄位會是空的。
        </li>
      </ul>

      <p>
        要搬移使用者，請用舊專案的雜湊參數把檔案匯入另一個專案，這些參數位於 Authentication &gt; 使用者（Users） &gt;{' '}
        <strong>⋮</strong> &gt; <strong>密碼雜湊參數（Password hash parameters）</strong>。使用者會保留原本的 UID，也能用相同的密碼登入。
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. 用 Admin SDK 指令碼匯出</h2>

      <p>
        如果要依自己的方式安排欄位，或者匯出需要排程執行，一段使用 Firebase Admin SDK 的簡短 Node.js
        指令碼就能列出所有使用者，並寫出含標題列的 CSV。它需要一個能讀取使用者的帳戶：專案 Owner 或 Editor，或者
        Firebase Authentication Viewer 角色。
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
          把下面的指令碼存成 <code>export-users.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node export-users.mjs</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          如果呼叫因為 API「需要配額專案（requires a quota project）」而失敗，執行{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> 後再試一次。
        </li>
        <li>
          <code>listUsers</code> 依 UID 順序回傳使用者，而不是依註冊日期。如果需要那種順序，請自行排序資料列。
        </li>
        <li>
          SDK 只會把密碼雜湊回傳給具有 <code>firebaseauth.configs.getHashConfig</code> 權限的帳戶，而這個指令碼無論如何都不會輸出它們。要連同密碼一起搬移使用者，請使用方法 2。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能匯出 Authentication 使用者嗎？',
    answer:
      '不能。使用者（Users）分頁只有搜尋框、新增使用者（Add user）、重新整理按鈕，以及一個唯一項目是密碼雜湊參數（Password hash parameters）的選單。要把使用者存成檔案，需要 Firebase CLI（firebase auth:export）、Admin SDK，或是在這個分頁加入「匯出」按鈕的瀏覽器擴充功能。',
  },
  {
    question: '如何從 Firebase 取得所有使用者電子郵件的清單？',
    answer:
      '匯出使用者後保留電子郵件那一欄即可。在 Admin SDK 指令碼中，從 listUsers 收集 user.email。',
  },
  {
    question: '匯出的內容包含使用者的密碼嗎？',
    answer:
      '沒有任何方法能取得明文密碼，因為 Firebase 從不儲存明文密碼。firebase auth:export 包含密碼雜湊和鹽值，firebase auth:import 會用它們搬移使用者，讓密碼照常可用。Firexport 從不讀取雜湊，Admin SDK 則只在有額外權限時才會回傳它們。',
  },
  {
    question: '如何把使用者搬到另一個 Firebase 專案？',
    answer:
      '在舊專案執行 firebase auth:export users.json，再在新專案執行 firebase auth:import users.json，並加上 --hash-algo=SCRYPT，以及舊專案密碼雜湊參數（Password hash parameters）中的雜湊金鑰、鹽值分隔符、輪數和記憶體成本。若使用不含雜湊的檔案（來自 Firexport 或指令碼），每位以密碼登入的使用者都得重設密碼。',
  },
  {
    question: '可以在 Excel 或 Google 試算表中開啟匯出的檔案嗎？',
    answer:
      '可以。這裡的每種方法都會寫出 CSV，兩者都能開啟。Firexport 和指令碼產生的 CSV 都以位元組順序標記開頭，所以 Excel 能正確讀取任何語言的名稱。如果在沒有位元組順序標記的 CSV 中名稱變成亂碼，請透過資料 > 從文字/CSV（Data > From Text/CSV）匯入，並把檔案原點（File Origin）設為 65001: Unicode (UTF-8)。',
  },
];
