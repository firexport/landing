import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors, tables and
// code blocks (the code is the one in ../code.ts). Error messages, logs and setting values stay in English too. Console
// controls are named in Chinese with the English name in parentheses (the console's language follows the account and
// may be English). No line breaks inside a sentence: JSX turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        App Check 錯誤出在兩個步驟之一：應用程式透過認證供應商（Play Integrity、App Attest、reCAPTCHA）取得權杖的步驟，或 Firebase 服務驗證該權杖的步驟。前一步失敗，後一步也會失敗，所以不要只看服務的錯誤，請先找出權杖交換的錯誤，再修正各平台的註冊值。Android 模擬器、iOS 模擬器和 localhost 本來就無法通過認證，所以要使用偵錯權杖。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>先找出失敗的步驟。</strong>權杖交換以 403 結束，是供應商的設定問題；沒有交換錯誤、只有服務拒絕要求，則是權杖缺少或無效。
            <a className="underline underline-offset-2" href="#which-step">從訊息區分</a>
          </li>
          <li>
            <strong>開發環境使用偵錯權杖。</strong>Android 模擬器、iOS 模擬器、localhost 和偵錯簽署的版本，都無法通過實際的認證。
            <a className="underline underline-offset-2" href="#debug-token">註冊方法</a>
          </li>
          <li>
            <strong>每個平台都有必須相符的值。</strong>Android 是簽署憑證的 SHA-256，Apple 是 Team ID 和 App Attest 的 production 環境，Web 是 reCAPTCHA 金鑰的網域。
            <a className="underline underline-offset-2" href="#platforms">各平台的原因</a>
          </li>
          <li>
            <strong>AI Logic 自 2026 年 11 月 2 日起自動強制執行 App Check。</strong>最晚只能延到 2027 年 1 月 21 日。
            <a className="underline underline-offset-2" href="#ai-logic">該怎麼做</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">從訊息找出失敗的步驟</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>訊息</th>
              <th>失敗的步驟</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android：<code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>取得權杖。App Check 伺服器沒有接受 Play Integrity 的結果。</td>
            </tr>
            <tr>
              <td>
                Apple：<code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>取得權杖。App Attest 或 DeviceCheck 的結果沒有被接受。</td>
            </tr>
            <tr>
              <td>
                Web：<code>HTTP status: 403. (appCheck/fetch-status-error)</code>，接著是 <code>appCheck/throttled</code>
              </td>
              <td>取得權杖。reCAPTCHA 的結果沒有被接受，SDK 在 24 小時內不會重試。</td>
            </tr>
            <tr>
              <td>
                Cloud Storage：<code>Firebase App Check token is invalid.</code>（Web SDK 中為 <code>storage/unauthorized-app</code>）
              </td>
              <td>使用權杖。權杖缺少或無效。</td>
            </tr>
            <tr>
              <td>
                可呼叫函式（callable）：<code>functions/unauthenticated</code>
              </td>
              <td>
                使用權杖。設定了 <code>enforceAppCheck: true</code> 的函式拒絕了要求。Auth 權杖有誤時傳回的也是這個代碼，要靠函式記錄中的 <code>AppCheck token was rejected</code> 來區分。
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database：<code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>使用權杖。權杖無效。</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic：<code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                使用權杖。請參閱 <a href="#ai-logic">AI Logic</a> 一節。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        沒有取得權杖時，服務要求中就沒有有效的權杖（Web SDK 會附上預留位置權杖送出）。所以即使看到的是服務傳回的錯誤，也請先確認是否同時記錄了取得權杖的錯誤。失敗之後，SDK 會延後重試。Web 在 403、404 之後為 24 小時，Android 和 Apple 在 400、404 之後為 24 小時，其他錯誤最多 4 小時。這個狀態只存在記憶體中，所以修正設定後，請重新啟動應用程式或重新整理網頁再確認。
      </p>

      <h2 id="debug-token">開發時使用偵錯權杖</h2>

      <p>
        Android 模擬器和 iOS 模擬器都不算有效裝置，沒有在 Google Play 上架的偵錯版本也無法通過 Play Integrity。原則上不應將 localhost 加入 reCAPTCHA 金鑰。在這些環境中，請啟用偵錯供應商，並將記錄中輸出的權杖註冊到控制台。
      </p>

      <ol>
        <li>
          <strong>只在開發版本中啟用偵錯供應商。</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>執行應用程式，在記錄中找出 debug token。</strong>新版 SDK 會以 <code>{'Firebase App Check debug token: <UUID>'}</code> 的格式輸出（Android 在 logcat，Apple 在 Xcode 主控台，Web 在瀏覽器主控台）。
        </li>
        <li>
          <strong>註冊權杖。</strong>在 Firebase 控制台的 App Check 中開啟應用程式（Apps）分頁，從應用程式的 ⋮ 選單選取管理偵錯權杖（Manage debug tokens）。每個應用程式最多可註冊 20 個。
        </li>
      </ol>

      <ul>
        <li>
          <strong>權杖會改變。</strong>Android 清除應用程式資料或重新安裝、Apple 重新安裝、Web 改用其他瀏覽器設定檔或清除網站資料後，都會產生新的權杖。新的權杖必須重新註冊。
        </li>
        <li>
          <strong>在 CI 中傳入已註冊的權杖。</strong>Web 將權杖字串指定給 <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code>，Android 使用檢測設備測試引數 <code>firebaseAppCheckDebugSecret</code>，Apple 使用 scheme 環境變數 <code>AppCheckDebugToken</code>，Flutter 使用 <code>debugToken</code> 參數。
        </li>
        <li>
          <strong>像對待密碼一樣對待權杖。</strong>不要提交到存放區，也不要將偵錯供應商和權杖放進正式版本。
        </li>
      </ul>

      <h2 id="platforms">各平台的原因</h2>

      <h3 id="android">Android（Play Integrity）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症狀</th>
              <th>原因</th>
              <th>解決方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">只在模擬器或偵錯版本上失敗</th>
              <td>模擬器不是有效裝置，Google Play 也不認得偵錯簽署。</td>
              <td>偵錯權杖</td>
            </tr>
            <tr>
              <th scope="row">從 Play 安裝的應用程式失敗</th>
              <td>註冊的是上傳金鑰的 SHA-256。使用 Play 應用程式簽署時，Google 會用應用程式簽署金鑰重新簽署。</td>
              <td>
                在 Play Console 中點選前往 Play 應用程式簽署（Manage Play app signing），將該頁面上應用程式簽署金鑰憑證的 SHA-256 註冊到 App Check
              </td>
            </tr>
            <tr>
              <th scope="row">在 Play 以外發布的應用程式失敗</th>
              <td>預設設定只放行 Google Play 認得的應用程式版本（PLAY_RECOGNIZED）。</td>
              <td>
                在 App Check 的 Play Integrity 設定中，將 PLAY_RECOGNIZED 改為非必要（Not required），並將最低裝置完整性等級提高到裝置完整性（Device integrity）
              </td>
            </tr>
            <tr>
              <th scope="row">
                使用者變多後失敗（<code>TOO_MANY_REQUESTS</code>，-8）
              </th>
              <td>未連結 Play Console 的 Cloud 專案，Play Integrity 要求每天限 1 萬次。</td>
              <td>
                在 Play Console 的 Play Integrity API 項目中，透過連結雲端專案（Link Cloud project）連結 Firebase 專案，需要時再申請提高配額。只有 Google Play 上的應用程式才能連結。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple（App Attest、DeviceCheck）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症狀</th>
              <th>原因</th>
              <th>解決方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">在模擬器上失敗</th>
              <td>模擬器不是有效裝置。</td>
              <td>偵錯權杖</td>
            </tr>
            <tr>
              <th scope="row">只有從 Xcode 安裝的版本失敗</th>
              <td>
                新增 App Attest capability 後，環境會設為 development，而 App Check 不接受這個環境的結果。TestFlight 和 App Store 的版本一律是 production。
              </td>
              <td>將 entitlements 檔案中的 App Attest Environment 設為 production</td>
            </tr>
            <tr>
              <th scope="row">所有裝置上都失敗</th>
              <td>在 Firebase 註冊的 Team ID 與應用程式的不一致。</td>
              <td>在 Firebase 專案設定的 Apple 應用程式中輸入正確的 Team ID</td>
            </tr>
            <tr>
              <th scope="row">在 Mac 或 App 延伸功能中失敗</th>
              <td>這些環境不支援 App Attest。</td>
              <td>
                加入 DeviceCheck 做為備援供應商。DeviceCheck 需要將在 Apple 開發人員網站建立的私密金鑰（.p8）及其金鑰 ID 註冊到 App Check
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter：選擇的供應商在實體裝置上沒有被使用</th>
              <td>
                如果先在 AppDelegate 中呼叫 <code>FirebaseApp.configure()</code>，<code>providerApple</code> 就會被忽略。
              </td>
              <td>
                刪除 AppDelegate 中的 <code>configure()</code>，只使用 Dart 中的 <code>Firebase.initializeApp()</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web（reCAPTCHA）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症狀</th>
              <th>原因</th>
              <th>解決方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">只在已部署的網站上失敗</th>
              <td>該網域不在 reCAPTCHA 金鑰的網域清單中。</td>
              <td>在金鑰設定中新增網域。最多需要 30 分鐘才會生效</td>
            </tr>
            <tr>
              <th scope="row">在 localhost 上失敗</th>
              <td>正式環境用的金鑰不會加入 localhost。</td>
              <td>偵錯權杖</td>
            </tr>
            <tr>
              <th scope="row">更換金鑰後失敗</th>
              <td>供應商類別與在 Firebase 註冊的值不相符。</td>
              <td>
                Enterprise 金鑰在程式碼中用 <code>ReCaptchaEnterpriseProvider</code>，在 Firebase 中填網站金鑰。v3 金鑰在程式碼中用 <code>ReCaptchaV3Provider</code>，在 Firebase 中填密鑰
              </td>
            </tr>
            <tr>
              <th scope="row">修正後仍然失敗</th>
              <td>403、404 之後，SDK 在 24 小時內不會重試權杖交換。</td>
              <td>重新整理網頁。這個狀態只存在記憶體中。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic：自 2026 年 11 月 2 日起自動強制執行</h2>

      <p>
        自 2026 年 11 月 2 日起，Firebase 會為尚未強制執行 App Check 的專案，自動對 Firebase AI Logic 強制執行 App Check。沒有有效權杖的要求會遭到封鎖，未整合 App Check 就已發布的應用程式版本也一樣。提到 App Check 的 AI Logic 錯誤有兩種。
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>第一種</strong>是在沒有有效 App Check 權杖的情況下，呼叫了常遭濫用的模型。請設定並強制執行 App Check。開發時使用偵錯供應商。
        </li>
        <li>
          <strong>第二種</strong>是專案被判定為閒置，而且沒有強制執行 App Check。如果已經在強制執行卻仍出現這個錯誤，請檢查重播保護（replay protection）。開啟時（包括 Monitor only 模式）只接受有限用途權杖（limited-use token）。
        </li>
      </ul>

      <p>
        如果沒有 App Check 的版本仍在使用者手中，可以延後強制執行。在 App Check 的 API（APIs）分頁中修改 Firebase AI Logic 那一列的 Enforces 日期即可，最晚為 2027 年 1 月 21 日。如果已經處於已強制執行（Enforced）狀態，修改日期後，還要在該列的設定（Set up）中將基本保護（Baseline protection）改為 Unenforced (monitoring only)，將重播保護改為 Disabled，才能解除。Google 不建議這麼做，請在那之前發布已整合 App Check 的版本。
      </p>

      <h2 id="before-enforcing">對其他服務強制執行之前</h2>

      <ul>
        <li>
          <strong>先看指標。</strong>App Check 的 API（APIs）分頁會依服務將要求分為已驗證（Verified）、過時的用戶端（Outdated client，沒有權杖）、來源不明（Unknown origin）和無效（Invalid）。強制執行後只有已驗證的要求能通過，所以請在近期要求幾乎都已驗證時再強制執行。
        </li>
        <li>
          <strong>舊版應用程式會遭到封鎖。</strong>沒有 App Check SDK 的版本，從強制執行的那一刻起，要求就會遭到拒絕。
        </li>
        <li>
          <strong>最多需要 15 分鐘才會生效。</strong>不要一啟用強制執行就判斷結果。
        </li>
        <li>
          <strong>Cloud Functions 只能對可呼叫函式強制執行。</strong>加上 <code>enforceAppCheck: true</code> 並重新部署後才會生效。<code>onRequest</code> 函式不在 App Check 強制執行的範圍內，必須用 Admin SDK 自行驗證權杖。
        </li>
      </ul>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>App Check 總覽</Ext>、<Ext href={SRC.enforcement}>啟用強制執行</Ext>、
          <Ext href={SRC.metrics}>監控指標</Ext>、<Ext href={SRC.debugTokenLimit}>偵錯權杖數量上限（REST）</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Play Integrity 供應商</Ext>、<Ext href={SRC.playQuota}>Play Integrity 配額</Ext>、
          <Ext href={SRC.androidDebug}>Android 偵錯供應商</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>App Attest 供應商</Ext>、<Ext href={SRC.deviceCheck}>DeviceCheck 供應商</Ext>、
          <Ext href={SRC.appleDebug}>Apple 偵錯供應商</Ext>、<Ext href={SRC.appAttestEnvironment}>App Attest 環境（Apple）</Ext>、
          <Ext href={SRC.appAttestSupport}>可使用 App Attest 的環境（Apple）</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>reCAPTCHA Enterprise 供應商</Ext>、
          <Ext href={SRC.recaptchaV3}>reCAPTCHA v3 供應商</Ext>、<Ext href={SRC.recaptchaKey}>建立 reCAPTCHA 金鑰</Ext>、
          <Ext href={SRC.webDebug}>Web 偵錯供應商</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Flutter 偵錯供應商</Ext>、
          <Ext href={SRC.flutterActivate}>
            <code>firebase_app_check</code> 的 <code>activate()</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>AI Logic 的 App Check</Ext>、<Ext href={SRC.aiLogicErrors}>AI Logic 錯誤代碼</Ext>、
          <Ext href={SRC.functions}>Cloud Functions 的 App Check</Ext>、<Ext href={SRC.customBackend}>在自建後端驗證權杖</Ext>
        </li>
        <li>
          SDK 原始碼：<Ext href={SRC.jsThrottle}>Web 的重試限制</Ext>、<Ext href={SRC.jsPlaceholder}>Web 的預留位置權杖</Ext>、
          <Ext href={SRC.jsStorage}>Storage 的拒絕方式</Ext>、<Ext href={SRC.androidError}>Android 錯誤訊息</Ext>、
          <Ext href={SRC.androidBackoff}>Android 重試</Ext>、<Ext href={SRC.appleBackoff}>Apple 重試</Ext>、
          <Ext href={SRC.callableServer}>可呼叫函式的拒絕方式</Ext>
        </li>
      </ul>
    </>
  );
}
