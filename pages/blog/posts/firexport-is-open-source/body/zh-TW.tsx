import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        2026 年 12 月 23 日，Firexport 的程式碼在 GitHub 上公開。擴充功能的用法和以前一樣，Free 和 Pro 也沒有變動。新增的有兩點：任何人都可以閱讀程式碼；錯誤、建議和問題也有了公開的地方。
      </p>

      <RepositoryButton />

      <h2 id="public">公開了哪些內容</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>：擴充功能本身。所有功能（包括 Pro）的程式碼均以{' '}
          <Ext href={SRC.license}>GPL-3.0</Ext> 或更新版本公開。
        </li>
        <li><Ext href={SRC.landing}>firexport/landing</Ext>：你正在瀏覽的網站。程式碼採用 GPL，文字和圖片除外。</li>
        <li><Ext href={SRC.functions}>firexport/functions</Ext>：當 Firebase 控制台有變動、Firexport 無法讀取某個部分時，接收相應回報的伺服器函式。</li>
      </ul>

      <h2 id="check">你可以自行確認的內容</h2>

      <p>Firexport 在 Firebase 控制台內執行，就在你的資料旁邊。現在你可以透過程式碼確認它在那裡做了什麼。</p>

      <ul>
        <li><Ext href={SRC.analytics}>傳送哪些資料</Ext>：使用分析中的每一項，以及傳送它的程式碼位置。</li>
        <li><Ext href={SRC.architecture}>如何運作</Ext>：各部分的作用以及彼此傳遞的內容。</li>
        <li><Ext href={SRC.security}>發現安全漏洞？</Ext>請私下回報，不要建立公開的 issue。</li>
      </ul>

      <h2 id="plans">Free 和 Pro 維持不變</h2>

      <p>兩個方案的功能相同。Free 可在 1 個已啟用的專案中使用，一次付清的 Pro 可在所有專案中使用。檢查 Pro 的程式碼也在存放庫裡。購買 Pro 的收入用來支持 Firexport 的開發。</p>

      <p>
        你也可以<Ext href={SRC.build}>自行建置</Ext>。自行建置的版本名為「Firexport (unofficial build)」，不會傳送使用分析資料，也不會連線到 Firexport
        的伺服器。它也沒有 Google 登入，因此匯入、文件歷史記錄等需要登入的功能，要在你建立自己的 OAuth 用戶端後才能使用。
      </p>

      <h2 id="feedback">意見回饋改到 GitHub Issues</h2>

      <p>GitHub Issues 取代了原本的意見回饋表單。每個人都能看到一則回報的後續，遇到同樣問題的人也可以補充。可以用中文寫。</p>

      <ul>
        <li><Ext href={SRC.bug}>回報錯誤</Ext></li>
        <li><Ext href={SRC.idea}>提出建議</Ext></li>
        <li><Ext href={SRC.question}>提問</Ext></li>
      </ul>

      <p>如果<Ext href={SRC.issues}>已經有人提過</Ext>，請按一個 👍。</p>

      <p>issue 是公開的。購買或授權金鑰相關問題，請寄信到 <SupportEmail />。</p>

      <h2 id="contribute">參與開發</h2>

      <p>
        歡迎提交 pull request，即使只是修正一處不自然的翻譯也可以。<Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> 說明了如何開始。為存放庫加一顆星，可以幫助其他
        Firebase 開發者找到 Firexport。
      </p>
    </>
  );
}
