import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Traditional Chinese (Taiwan). The same article as ko.tsx (the original), with the same sections, anchors, tables and
// code blocks (the code is the one in ../code.ts). The CLI's columns (Version, Runtime) stay in English. No line breaks
// inside a sentence: JSX turns them into spaces. “可能會遭到停用” is the wording of Google's policy (may be disabled), and the
// policy gives no date. Google's Traditional Chinese docs also say “停用” for decommission.

export default function Body() {
  return (
    <>
      <p className="lead">
        Cloud Functions 的 Node.js 20 執行階段已於 2026 年 10 月 30 日停用（decommission）。現在無法再用 Node.js 20
        部署新函式或更新現有函式，所以 <code>firebase deploy</code> 會因下面的錯誤而停止。要修改的只有{' '}
        <code>functions/package.json</code> 中的一行。如果只有第 2 代函式，請升級到 Node.js 24；如果有第 1 代函式，請升級到
        Node.js 22。
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">重點整理</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>問題不只是無法部署。</strong>已部署的函式仍在執行，但不再提供安全性修補程式，也可能遭到停用，而且沒有確定的日期。
            <a className="underline underline-offset-2" href="#dates">日期與含義</a>
          </li>
          <li>
            <strong>改一行，再重新部署。</strong>把 <code>engines.node</code> 改成 <code>{'"24"'}</code> 或{' '}
            <code>{'"22"'}</code>。如果 <code>firebase.json</code> 中有 <code>runtime</code>，就以它為準。
            <a className="underline underline-offset-2" href="#upgrade">修改方法</a>
          </li>
          <li>
            <strong>第 2 代用 24，第 1 代用 22。</strong>第 1 代函式最後能用的是 Node.js 22，所以必須在 22 停用的 2027 年 10 月
            31 日之前遷移至第 2 代。
            <a className="underline underline-offset-2" href="#first-gen">第 1 代函式</a>
          </li>
          <li>
            <strong>如果升級 SDK，請注意兩件事。</strong>
            <code>firebase-functions</code> 7 移除了 <code>functions.config()</code>，<code>firebase-admin</code> 14 只能在
            Node.js 22 以上版本執行。
            <a className="underline underline-offset-2" href="#sdk">SDK 版本</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">日期與含義</h2>

      <p>
        這是 Google Cloud 的<Ext href={SRC.runtimeSupport}>執行階段支援時間表</Ext>。淘汰（deprecation）期間仍可部署；停用（decommission）之後，既不能建立新函式，也不能更新函式。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>執行階段</th>
              <th>可用的函式</th>
              <th>淘汰</th>
              <th>停用</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>僅限第 2 代</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>停用後會有以下變化。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>淘汰期間</th>
              <th>停用後</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">新部署或更新</th>
              <td>可以</td>
              <td>不可以</td>
            </tr>
            <tr>
              <th scope="row">已部署的函式</th>
              <td>照常執行</td>
              <td>仍會執行，但可能遭到停用</td>
            </tr>
            <tr>
              <th scope="row">Node.js 和作業系統的安全性修補程式</th>
              <td>有</td>
              <td>無</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        政策沒有說明函式何時會遭到停用。即使是現在運作正常的函式，一到要修正錯誤的時候也無法部署，而且無法預知它何時會停止運作。也沒有繞過的方法。即使關閉
        CLI 的執行階段檢查，伺服器端也會另外擋下（<Ext href={SRC.cliExperiments}>CLI 原始碼</Ext>）。
      </p>

      <h2 id="upgrade">升級到 Node.js 24 或 22</h2>

      <ol>
        <li>
          <strong>確認每個函式是第幾代、使用哪個執行階段。</strong>執行 <code>firebase functions:list</code>：Version 欄為{' '}
          <code>v1</code> 表示第 1 代，為 <code>v2</code> 表示第 2 代；Runtime 欄是目前的執行階段。
        </li>
        <li>
          <strong>選擇版本。</strong>執行階段不是依函式個別設定，而是每個程式碼集（通常是 <code>functions</code>{' '}
          資料夾）一個。只要有一個第 1 代函式就選 22，全部都是第 2 代就選 24。24 可以用到 2028 年 10 月 31 日，但不支援第 1
          代。Firebase 說明文件的版本清單裡還沒有 24，不過 Google Cloud 的時間表已將它列為第 2 代可用，Firebase CLI 也從 14.26.0
          開始支援。
        </li>
        <li>
          <strong>
            修改 <code>package.json</code> 中的一行。
          </strong>
          值是單一主要版本號碼。如果寫成 <code>{'>=22'}</code> 或 <code>22.x</code> 這類範圍，CLI 會產生{' '}
          <code>Detected node engine ... which is not a supported version</code> 錯誤。
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            如果 <code>firebase.json</code> 中有 <code>runtime</code>，CLI 會優先使用這個值。這時請改那裡。
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>本機和 CI 的 Node.js 也要統一成相同版本。</strong>模擬器會用本機安裝的 Node.js 執行函式。版本不同時，它只會發出{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code>{' '}
          警告，然後照樣用 20 執行，結果測試就會在與正式環境不同的版本上執行。
        </li>
        <li>
          <strong>部署。</strong>執行 <code>firebase deploy --only functions</code>，然後確認{' '}
          <code>firebase functions:list</code> 的 Runtime 欄已變成 <code>nodejs24</code>（或 <code>nodejs22</code>）。
        </li>
      </ol>

      <h2 id="sdk">SDK 版本</h2>

      <p>如果在升級 Node.js 的同時也升級 SDK，請確認下列事項。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>套件</th>
              <th>要確認的事項</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code>（CLI）
              </th>
              <td>
                從 13.11.0 開始可部署 <code>nodejs22</code>，從 14.26.0 開始可部署 <code>nodejs24</code>。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                低於 6.2.0 的版本中，含有頂層 <code>await</code> 的 ESM 程式碼在 Node.js 22.12 以上版本會無法執行。7.0.0 移除了{' '}
                <code>functions.config()</code>，呼叫時會發生執行階段錯誤。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                14 只能在 Node.js 22 以上版本執行，而且必須搭配 <code>firebase-functions</code> 7.3.0
                以上版本使用（peer 依附元件）。13 可在 Node.js 18 以上版本執行。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        如果還在使用 <code>functions.config()</code>，請把 <code>firebase-functions</code> 維持在 6.x，只升級 Node.js。2027 年 3
        月之後，使用 <code>functions.config()</code> 的部署也會失敗，所以在那之前要遷移到
        <Ext href={SRC.configEnv}>環境變數或 Secret Manager</Ext>。
      </p>

      <h2 id="first-gen">第 1 代函式</h2>

      <p>
        第 1 代函式能用的最後一個執行階段是 Node.js 22，而 22 將於 2027 年 10 月 31 日停用。在那之前必須遷移至第 2
        代。Firebase CLI 15.35.0 的警告將 22 的停用日期顯示為 2028-10-31，但應以 Google Cloud 執行階段支援時間表上的 2027-10-31 為準（<Ext href={SRC.cliRuntimeTable}>CLI 原始碼</Ext>）。函式無法在名稱不變的情況下直接切換，所以 Firebase 建議用新名稱部署第 2 代函式，把流量轉移過去之後，再刪除第 1
        代函式（<Ext href={SRC.upgrade}>升級指南</Ext>）。遷移時容易遇到的問題如下。
      </p>

      <ul>
        <li>
          <strong>網址會改變。</strong>HTTP、可呼叫和工作佇列函式的新名稱就是新網址。先把應用程式和 Webhook 改為使用新網址，再用{' '}
          <code>firebase functions:delete</code> 刪除舊函式。
        </li>
        <li>
          <strong>事件會處理兩次。</strong>在兩個函式並存期間，Firestore、Storage 等事件觸發條件會讓兩個函式都針對同一個事件執行。請確保執行兩次也會得到相同結果。
        </li>
        <li>
          <strong>有些功能沒有。</strong>第 2 代沒有 <code>functions.config()</code> 和 Analytics 事件觸發條件，Authentication
          的使用者建立和刪除觸發條件（<code>onUserCreated</code>、<code>onUserDeleted</code>）仍是預先發布版（Preview）。
        </li>
        <li>
          <strong>預設值不同。</strong>一個執行個體預設最多同時處理 80 個要求，預設服務帳戶也會換成 Compute Engine
          預設服務帳戶。如果你在全域變數中存放每個要求各不相同的值，或把 IAM 權限授予了 App Engine 預設服務帳戶，就需要修改。
        </li>
      </ul>

      <h2 id="extensions">擴充功能（Extensions）</h2>

      <p>
        已安裝的擴充功能同樣在 Cloud Functions 上執行，執行階段由擴充功能的版本決定。Firebase 建議將擴充功能更新至最新版本。
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        Firebase Extensions 服務將於 2027 年 3 月 31 日停止運作。已安裝的擴充功能在那之後仍會執行，但無法再使用更新等管理功能。大多數擴充功能是以第
        1 代函式建構，執行階段停用後可能會停止執行或遭到停用。如果是要繼續使用的功能，也請規劃改用自己編寫的函式。
      </p>

      <h2 id="sources">資料來源</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>執行階段支援時間表</Ext>、<Ext href={SRC.releaseNotes}>Cloud Functions 版本資訊</Ext>
          ：日期、淘汰與停用的含義、第 1 代對 Node.js 22 和第 2 代對 Node.js 24 的支援
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>管理函式（設定 Node.js 版本）</Ext>、
          <Ext href={SRC.faq}>Cloud Functions 常見問題</Ext>：<code>engines</code> 和 <code>runtime</code>、擴充功能的執行階段
        </li>
        <li>
          Firebase CLI 15.35.0 原始碼：<Ext href={SRC.cliRuntimes}>執行階段檢查和錯誤訊息</Ext>、
          <Ext href={SRC.cliRuntimeTable}>執行階段日期</Ext>、
          <Ext href={SRC.cliEngines}>
            讀取 <code>engines</code>
          </Ext>
          、<Ext href={SRC.cliEmulator}>模擬器如何選擇 Node.js</Ext>、<Ext href={SRC.cliExperiments}>伺服器端檢查</Ext>
        </li>
        <li>
          <Ext href={SRC.toolsReleases}>firebase-tools</Ext>、<Ext href={SRC.functionsReleases}>firebase-functions</Ext>、
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext> 的版本資訊、<Ext href={SRC.configEnv}>環境設定</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>從第 1 代升級至第 2 代</Ext>、<Ext href={SRC.comparison}>版本比較</Ext>、
          <Ext href={SRC.authEvents}>Authentication 觸發條件</Ext>、<Ext href={SRC.extensionsFaq}>擴充功能常見問題</Ext>、
          <Ext href={SRC.extensionYaml}>extension.yaml 參考資料</Ext>
        </li>
      </ul>
    </>
  );
}
