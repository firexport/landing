import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// Traditional Chinese (Taiwan). Console controls are named in Chinese with the English name in parentheses (the
// console's language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何在 Firebase Authentication 中設定自訂聲明</h1>

      <p className="lead">
        自訂聲明（custom claims）是附加在 Firebase 使用者身上的值，例如 <code>admin: true</code>，會隨著使用者的 ID 權杖一起傳送。大多數應用程式都是用它來賦予使用者角色，讓安全性規則和後端能夠檢查。Firebase 控制台無法設定自訂聲明，甚至不會顯示它們：Authentication &gt; 使用者（Users）中沒有任何聲明欄位。自訂聲明要透過 Admin SDK 設定，有三種方法可以做到。哪一種合適，取決於由誰賦予角色，以及多久賦予一次。
      </p>

      <Updated date={guide.updated}>方法 1 中的擴充功能 Firexport 是我們開發的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '現在就要為一位或幾位使用者設定角色',
            what: '用瀏覽器擴充功能在使用者（Users）分頁中設定。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '從終端機為許多使用者設定相同的聲明',
            what: '一段簡短的 Admin SDK 指令碼。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '由應用程式自己的管理員指派角色',
            what: '一個可呼叫的 Cloud Function。',
            anchor: 'cloud-function',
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
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">準備工作</th>
              <td>安裝一個 Chrome 擴充功能，連結你的 Google 帳戶</td>
              <td>Node.js 和 Google Cloud 憑證</td>
              <td>一個已部署的函式，以及應用程式中的程式碼</td>
            </tr>
            <tr>
              <th scope="row">由誰設定聲明</th>
              <td>你，在控制台中</td>
              <td>你，在終端機中</td>
              <td>應用程式的管理員</td>
            </tr>
            <tr>
              <th scope="row">現有的聲明</th>
              <td>會顯示出來，除非你刪除，否則都會保留</td>
              <td>保留，新的聲明會合併進去</td>
              <td>保留，新的聲明會合併進去</td>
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

      <h2 id="firebase-console">1. 用 Firexport 在 Firebase 控制台中設定聲明</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免費的 Chrome 擴充功能，會在
        Authentication &gt; 使用者（Users）中每位使用者的 ⋮ 選單裡加入<strong>編輯使用者</strong>。它的視窗會把使用者的自訂聲明顯示成一列一列可以新增、變更和刪除的項目，與電子郵件、密碼、個人資料和登入供應商並列。它用你連結的 Google
        帳戶儲存，所以不需要設定服務帳戶金鑰，也不需要寫程式碼。
      </p>

      <ol>
        <li>
          從 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 線上應用程式商店安裝 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台開啟 <strong>Authentication</strong> &gt; <strong>使用者（Users）</strong>。
        </li>
        <li>
          將滑鼠游標移到該使用者的那一列上，按一下該列右端的 ⋮，再按一下<strong>編輯使用者</strong>。
        </li>
        <li>
          第一次使用時，視窗會要求你<strong>連結 Google 帳戶</strong>：選擇已登入控制台的帳戶，並在 Google
          的視窗中允許它管理 Firebase Authentication 使用者。
        </li>
        <li>
          在<strong>自訂聲明</strong>下按一下<strong>新增聲明</strong>，輸入名稱，例如 <code>admin</code>，再選擇類型：string、number、boolean、object、array
          或 null。object 和 array 裡面還可以再放更多列。
        </li>
        <li>
          按一下<strong>儲存</strong>。只會儲存你變更的部分，這位使用者的其他聲明都會維持原樣。
        </li>
      </ol>

      <h3 id="what-firexport-checks">視窗會檢查哪些項目</h3>

      <ul>
        <li>
          大小。Firebase 每位使用者最多只接受 1,000 位元組的聲明。視窗會在你輸入時計算位元組數，超過上限就不會儲存。
        </li>
        <li>
          保留名稱。頂層聲明不能使用 Firebase 保留給自己權杖欄位的名稱，例如 <code>sub</code>、<code>aud</code>、
          <code>exp</code> 或 <code>firebase</code>。視窗會在你儲存之前標示出這類名稱。
        </li>
        <li>
          其他人所做的變更。如果在你開啟視窗之後這位使用者有了變更，就不會儲存任何內容，你可以讀取最新的值後再試一次。
        </li>
      </ul>

      <p>
        如果只想查看使用者的聲明而不做任何變更，請按一下該列動作最前面的資訊圖示：它的卡片會列出使用者的完整記錄，包括自訂聲明。要把角色指派給還不存在的使用者，<strong>新增使用者</strong>按鈕的
        ⋮ 選單裡有<strong>進階</strong>，可以連同其他欄位一起設定聲明。儲存時使用已連結帳戶的權限，這些權限必須包括管理 Firebase Authentication
        使用者。你的使用者資料從你的瀏覽器直接送到 Google，從不經過我們。「編輯使用者」在 1 個已啟用的專案中免費，Pro 可用於所有專案。
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="Firexport 加到 Authentication > 使用者（Users）的使用者詳細資料卡片，靠近底部顯示使用者的自訂聲明：role 為 admin，team 為 support"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>資訊圖示開啟的卡片會顯示控制台看不到的聲明，這裡是一個角色和一個團隊。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        不用指令碼、不用服務帳戶金鑰，直接在控制台設定和查看 Firebase 自訂聲明。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 指令碼設定聲明</h2>

      <p>
        如果要把相同的聲明指派給許多使用者，或想把它保存在可以再次執行的指令碼中，請在 Node.js 中使用 Firebase Admin
        SDK。下面這段指令碼接受 JSON 格式的聲明和任意數量的 UID 或電子郵件，並把聲明合併到每位使用者現有的聲明中。它需要一個能管理使用者的帳戶：專案 Owner 或 Editor，或者
        Firebase Authentication Admin 角色。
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
          把下面的指令碼存成 <code>set-claims.mjs</code>，替換 <code>your-project-id</code>，然後執行{' '}
          <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code>。
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> 會用你傳入的內容取代使用者的所有聲明。這就是指令碼先讀取目前聲明的原因：如果只傳入{' '}
          <code>{'{"admin":true}'}</code> 呼叫它，其他聲明都會被刪除。
        </li>
        <li>
          值為 <code>null</code> 會移除該聲明，所以 <code>{'{"admin":null}'}</code> 會收回這個角色。
        </li>
        <li>
          聲明超過 1,000 位元組或使用保留名稱時，Admin SDK 會擲回錯誤，該使用者會保留原本的聲明。
        </li>
      </ul>

      <h2 id="cloud-function">3. 用 Cloud Function 讓應用程式的管理員設定聲明</h2>

      <p>
        當角色是應用程式的一部分時，例如在管理畫面中指派版主，Admin SDK 就必須在你掌控的伺服器上執行。通常會放在可呼叫的 Cloud
        Function 中。下面這個函式讓權杖中已經有 <code>admin: true</code> 的使用者為其他使用者設定聲明。部署函式需要 Blaze 方案。
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>用 <code>firebase deploy --only functions</code> 部署，然後從應用程式呼叫它：</p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        總得有人當第一位管理員。請用方法 1 或 2 為那一個帳戶設定 <code>admin</code> 聲明。
      </p>

      <h2 id="use-claims">新的聲明何時生效，以及如何使用</h2>

      <p>
        聲明存放在 ID 權杖中，而 Firebase 大約每小時重新整理一次權杖。使用者會在下次重新整理或下次登入時取得新的聲明。若要立即取得，應用程式可以對已登入的使用者呼叫{' '}
        <code>getIdToken(true)</code>，再用 <code>getIdTokenResult()</code> 讀取聲明。安全性規則則從{' '}
        <code>request.auth.token</code> 讀取它們：
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          聲明是用來控管存取權的，而不是用來存放個人資料。它們會隨每個要求一起傳送，而且 Firebase 將它們限制在 1,000 位元組以內。
        </li>
        <li>
          使用者只要解碼自己的權杖，就能讀到自己的聲明，所以不要在其中放入機密資訊。
        </li>
        <li>
          要把每位使用者的聲明集中到一個檔案中，請匯出使用者。
          <Link href={guidePath('export-firebase-auth-users')}>匯出 Firebase Auth 使用者的指南</Link>介紹了三種方法。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '可以在 Firebase 控制台中設定自訂聲明嗎？',
    answer:
      '只用控制台做不到。Authentication > 使用者（Users）沒有自訂聲明的欄位，也不會顯示它們。要設定自訂聲明，必須在指令碼、伺服器或 Cloud Function 中使用 Admin SDK，或使用 Firexport 這類瀏覽器擴充功能，它會在使用者（Users）分頁加入「編輯使用者」。',
  },
  {
    question: '如何查看使用者的自訂聲明？',
    answer:
      '控制台不會顯示它們。使用 Admin SDK 時，getUser(uid) 會以 customClaims 回傳它們。在應用程式中，getIdTokenResult() 會以 claims 回傳已登入使用者的聲明。Firexport 會在 Authentication > 使用者（Users）每一列的資訊卡片上顯示它們。',
  },
  {
    question: '為什麼我的應用程式看不到新的自訂聲明？',
    answer:
      '聲明是從 ID 權杖讀取的，而使用者目前的權杖是在你設定聲明之前核發的。Firebase 會在一小時內重新整理權杖，重新登入也會取得新的權杖。若要立即取得新的聲明，請對已登入的使用者呼叫 getIdToken(true)。',
  },
  {
    question: 'setCustomUserClaims 會取代現有的聲明嗎？',
    answer:
      '會。它會把使用者的聲明設定成和你傳入的物件完全相同，所以不在其中的聲明都會被移除。請先用 getUser() 讀取目前的聲明，再把你的變更合併進去，就像上面的指令碼那樣。傳入 null 則會移除所有聲明。',
  },
  {
    question: 'Firebase 自訂聲明最大可以多大？',
    answer:
      '一位使用者的所有聲明合計最多 1,000 位元組（以 JSON 計算）。Firebase 用於自己權杖欄位的頂層名稱是保留名稱：acr、amr、at_hash、aud、auth_time、azp、cnf、c_hash、exp、firebase、iat、iss、jti、nbf、nonce 和 sub。',
  },
];
