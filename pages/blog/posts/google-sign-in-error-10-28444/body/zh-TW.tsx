import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors, tables and
// code blocks (the code is the one in ../code.ts). Console controls are named in Chinese with the English name in
// parentheses (the console's language follows the account and may be English). No line breaks inside a sentence: JSX
// turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        舊版 Google 登入 SDK 的 <code>ApiException: 10</code> 和 Credential Manager 的{' '}
        <code>[28444] Developer console is not set up correctly</code>{' '}
        是同一個設定問題。意思是，要求登入的應用程式（套件名稱和這個版本的簽署憑證 SHA-1）或應用程式傳入的網頁用戶端
        ID，與專案中註冊的值不符。要改的是註冊的值，而不是程式碼。請先確認 Firebase 中有目前執行中版本的簽署金鑰 SHA-1。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>名稱不同，其實是同一個錯誤。</strong>10 是舊版 SDK 的 <code>DEVELOPER_ERROR</code>，28444 則是
            Credential Manager 傳回的同義訊息。原因在於套件名稱、簽署 SHA-1、網頁用戶端 ID 其中之一。
            <a className="underline underline-offset-2" href="#same-error">區分錯誤</a>
          </li>
          <li>
            <strong>註冊執行中版本的簽署金鑰 SHA-1。</strong>偵錯金鑰、上傳金鑰和 Google Play 的應用程式簽署金鑰都不一樣。
            <a className="underline underline-offset-2" href="#sha1">各版本的 SHA-1</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code> 要填網頁用戶端 ID。
            </strong>
            不是 Android 用戶端 ID。
            <a className="underline underline-offset-2" href="#client-id">要填的值</a>
          </li>
          <li>
            <strong>舊版 SDK 已在 2026 年 8 月移除。</strong>在 Credential Manager 中，同樣的設定錯誤有時看起來像是使用者取消了操作。
            <a className="underline underline-offset-2" href="#credential-manager">遷移時</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">區分錯誤</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>錯誤</th>
              <th>出現位置</th>
              <th>意思</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>舊版 Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>。應用程式設定有誤。
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager。在 Flutter 的 <code>google_sign_in</code> 7 中為{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>文件中沒有這個錯誤代碼。如訊息所說，OAuth 設定與應用程式不符。</td>
            </tr>
            <tr>
              <td>使用者沒取消卻回報取消</td>
              <td>
                Credential Manager（<code>GetCredentialCancellationException</code>，Flutter 中為 <code>canceled</code>）
              </td>
              <td>設定錯誤有時會被回報為取消。</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>舊版 Google Sign-In for Android</td>
              <td>根據 Firebase 文件，原因是沒有新增支援電子郵件地址，或缺少 SHA 金鑰。</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                不是設定問題。裝置上沒有 Google 帳戶，或設定成只顯示登入過這個應用程式的帳戶（見
                <a href="#credential-manager">下文</a>）。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        前三種的原因相同。Flutter 外掛程式的文件（<Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>
        ）列出的常見設定錯誤來源是：建構版本的簽署 SHA 缺漏或錯誤、伺服器端註冊的套件名稱錯誤、<code>serverClientId</code>{' '}
        缺漏或錯誤。請依這個順序檢查。
      </p>

      <h2 id="sha1">這個版本的簽署金鑰 SHA-1</h2>

      <p>
        Google 透過套件名稱和 APK 簽署憑證的 SHA-1 來辨識要求登入的應用程式。套件名稱就是 <code>build.gradle</code> 中的{' '}
        <code>applicationId</code>（包括建構類型加上的後綴），必須與 Firebase 中註冊的 Android 應用程式一致。簽署則取決於應用程式的安裝方式。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>安裝的版本</th>
              <th>簽署所用的金鑰</th>
              <th>查看 SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">從 Android Studio 執行的偵錯版本</th>
              <td>這台電腦的偵錯 KeyStore（每台電腦都不同）</td>
              <td>
                <code>signingReport</code> 中的 debug 項目
              </td>
            </tr>
            <tr>
              <th scope="row">自行簽署並安裝的發布版本</th>
              <td>你的上傳金鑰（發布金鑰）</td>
              <td>
                <code>signingReport</code> 中的 release 項目
              </td>
            </tr>
            <tr>
              <th scope="row">從 Google Play 安裝的應用程式（所有測試群組和正式版）</th>
              <td>Google 持有的應用程式簽署金鑰</td>
              <td>Play Console 的管理 Play 應用程式簽署（Manage Play app signing）頁面</td>
            </tr>
            <tr>
              <th scope="row">透過內部應用程式分享（Internal app sharing）安裝的應用程式</th>
              <td>Play 的內部測試憑證</td>
              <td>Play Console 內部應用程式分享頁面上的內部測試憑證（Internal test certificate）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        在 Firebase 控制台的專案設定（Project settings） &gt; 一般（General） &gt; 您的應用程式（Your apps）中，將找到的 SHA-1
        新增到 Android 應用程式的 SHA 憑證指紋（SHA certificate fingerprints），然後重新下載 <code>google-services.json</code>{' '}
        並取代舊檔案。Firebase 會為這個指紋建立 Android OAuth 用戶端。把用到的金鑰全部註冊好，不論透過哪種方式安裝都能登入。
      </p>

      <ul>
        <li>
          <strong>如果自行安裝可以登入，從 Play 安裝卻失敗，</strong>就是缺少應用程式簽署金鑰。Play 會以 Google
          持有的應用程式簽署金鑰重新簽署，而不是你的上傳金鑰。
        </li>
        <li>
          <strong>新建立的應用程式</strong>預設會採用具備量子抗性（quantum-ready）的簽署，由 Play 以三把金鑰簽署。這時 Play Console
          說明文件會提示你向 API 供應商註冊全部三個指紋。
        </li>
        <li>
          <strong>同一組套件名稱和 SHA-1</strong>{' '}
          在所有 Firebase 和 Google Cloud 專案中只能註冊在一個專案。如果開發和正式環境分別使用不同的專案，請為每個建構版本設定不同的套件名稱。
        </li>
      </ul>

      <h2 id="client-id">serverClientId 要填網頁用戶端 ID</h2>

      <p>
        <code>serverClientId</code> 要填 Google Cloud 專案中網頁應用程式類型的 OAuth 用戶端 ID。這個值會用作 Google ID
        權杖的接收對象（audience），所以不能填 Android 用戶端 ID。在 Firebase 專案中，它就是 <code>google-services.json</code>{' '}
        裡 <code>client_type</code> 為 3 的項目，google-services 外掛程式會把它產生為{' '}
        <code>R.string.default_web_client_id</code>。
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            Flutter 的 <code>google_sign_in</code> 7
          </strong>{' '}
          在 <code>google-services.json</code> 中有網頁用戶端項目時，即使不傳 <code>serverClientId</code>{' '}
          也會讀取這個值。如果沒有這個項目，請在 Firebase 專案中新增網頁應用程式，然後重新下載檔案。在 Android 上不會用到{' '}
          <code>clientId</code>。
        </li>
        <li>
          <strong>如果從 6.x 升級到 7 之後才開始出現 28444，</strong>請懷疑是 <code>serverClientId</code> 的問題。Flutter
          團隊說明，6.x 使用的舊版 SDK 不一定每次都會檢查這個值，所以錯誤的值也可能曾經正常運作（
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>）。
        </li>
      </ul>

      <h2 id="credential-manager">從舊版 SDK 遷移到 Credential Manager 時</h2>

      <p>
        舊版 Google Sign-In for Android 的 API 已在 <code>play-services-auth</code> 22.0.0（2026 年 8 月 26
        日）中移除。使用這個版本以上時，以 <code>GoogleSignInClient</code> 撰寫的登入程式碼會無法編譯，所以請遷移到
        Credential Manager。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>舊版 SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>GoogleSignInClient</code> 的登入畫面
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code>（按鈕）或 <code>GetGoogleIdOption</code>（底部功能表）
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                在 <code>GetGoogleIdOption</code> 中設定 <code>setFilterByAuthorizedAccounts(true)</code>、
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                在 <code>serverClientId</code> 中填同一個網頁用戶端 ID
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> 或取消
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code> 的預設值是 <code>true</code>。
          </strong>
          對從未登入過這個應用程式的使用者，會出現 <code>NoCredentialException</code>，所以註冊和首次登入時請設為{' '}
          <code>false</code>，或使用按鈕流程。
        </li>
        <li>
          <strong>在模擬器上要先登入 Google 帳戶。</strong>請使用含有 Google APIs 的系統映像檔。裝置上沒有帳戶時會出現{' '}
          <code>NoCredentialException</code>。
        </li>
      </ul>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>、
          <Ext href={SRC.releases}>Play 服務版本資訊</Ext>：10 的意思、Google Sign-In API 的移除
        </li>
        <li>
          <Ext href={SRC.migration}>從舊版 Google Sign-In 遷移</Ext>、
          <Ext href={SRC.implementation}>以 Credential Manager 導入 Sign in with Google</Ext>、
          <Ext href={SRC.troubleshooting}>Credential Manager 疑難排解</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>在 Android 上透過 Google 驗證（Firebase）</Ext>、
          <Ext href={SRC.firebaseFaq}>Firebase Android 疑難排解 FAQ</Ext>、
          <Ext href={SRC.servicesPlugin}>google-services 外掛程式</Ext>、
          <Ext href={SRC.firebaseFingerprints}>SHA 指紋和 OAuth 用戶端（Firebase 說明）</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth 用戶端（Google Cloud 說明）</Ext>、
          <Ext href={SRC.clientAuth}>取得 SHA-1</Ext>、<Ext href={SRC.playSigning}>Play 應用程式簽署</Ext>、
          <Ext href={SRC.internalSharing}>內部應用程式分享</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>、
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>（28444 的回報）、
          <Ext href={SRC.codelab}>Sign in with Google Codelab</Ext>
        </li>
      </ul>
    </>
  );
}
