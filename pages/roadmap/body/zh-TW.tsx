import React from 'react';

import { ChangelogLink, HomeLink, PostscriptOn, SupportEmail, WrittenOn } from '../LetterParts';

// Traditional Chinese (Taiwan), translated from the Korean original (ko.tsx). The features have the extension's own
// names. Each paragraph is on one line: JSX turns a line break into a space, and there is none between Chinese
// characters.
export default function Body() {
  return (
    <>
      <p>你好，我是 Firexport 的開發者 Jerry。</p>

      <p>
        我第一次推出 Firexport 是在 2024 年 7 月。一開始並沒有什麼遠大的計畫。我在使用 Firebase 控制台時自己覺得不方便，靠著 AI 的幫忙，把突然想到的點子一下子做成了 Firexport。與其說是計畫，不如說比較像一時衝動。
      </p>

      <p>
        可是推出之後才發現，覺得不方便的不只我一個。看著大家安裝、付費、寄信給我，我才明白 Firexport 解決了一個大家真正想解決的明確問題。
      </p>

      <p>
        老實說，後來的情況有點不一樣。剛開始做的時候真的很好玩，但隨著時間過去，想改點什麼的動力越來越少，改動帶來的負擔卻越來越大。我不確定自己能不能做出想做的東西，也不確定做出來能不能正常運作；再加上公司的工作越來越忙，能花在 Firexport 上的心力也越來越少。就這樣，Firexport 在「能用就別動」的狀態下停留了一兩年。
      </p>

      <p>
        轉機來自 AI。隨著 AI 快速進步，做東西、改東西的負擔明顯減輕，我也因此重新找回開發 Firexport 的樂趣。還有一個意想不到的好變化：花在實作上的力氣少了，我就有餘裕去思考「應該做什麼」。我可以退一步看得更廣，更客觀地推敲大家真正想要的是什麼，也能做些小規模的實驗。
      </p>

      <p>這篇文章就是這些思考的結果。在推出更多功能之前，我想先把自己要往哪裡去寫下來。</p>

      <p>
        <strong>接下來，Firexport 將從「幫你匯出資料的擴充功能」，擴展成「填補 Firebase 控制台空白的擴充功能」。</strong>
      </p>

      <p>
        其實這個變化已經開始了。最近幾週，我悄悄加入了幾個功能：計算控制台在你瀏覽 Firestore 時產生多少次讀取的「讀取計量器」、點一兩下就能執行常用排序或篩選條件的「快速查詢」，以及為只有程式碼編輯器的 Enterprise 資料庫準備的查詢建構工具。這些都是我在使用控制台時覺得「為什麼沒有這個？」的東西。而且，還有更多尚未推出的功能。敬請期待。
      </p>

      <p>
        我心目中 Firexport 的終點是「The missing toolkit for Firebase console」。過去曾有一些桌面應用程式，為了彌補控制台的不足而乾脆取代了控制台。Firexport 最後或許也會站上類似的位置。不同的是，你不必離開控制台。它就在你一直在用的控制台裡，以 Chrome 擴充功能的形式存在。
      </p>

      <p>
        如果想知道新增了哪些功能，目前請先看<ChangelogLink>更新記錄</ChangelogLink>。我暫時不打算把它們放進首頁的介紹。比起把所有計畫都定得完美再一次推出，我覺得讓大家一點一點親自試用會更好。我會照著這次定下的方向繼續前進，等它成形之後，再以正式版本推出，同時幫首頁換上新面貌。
      </p>

      <p>
        價格方案也會調整。目前的一次性付費方式，大概會改成訂閱制。一確定就會透過更新記錄通知大家。有一件事我現在就可以承諾：<strong>已經購買永久授權的使用者，在價格方案改變之後也可以永久使用，之後新增的所有功能也都能照常使用。</strong>
      </p>

      <p>
        最近，開發 Firexport 又像一開始那樣好玩了。希望這份樂趣也能傳達給使用它的你。如果在使用時遇到不方便的地方，或是有「要是控制台有這個就好了」的想法，隨時寄信到 <SupportEmail /> 告訴我。每一封這樣的信，都是決定 Firexport 前進方向最重要的線索。
      </p>

      <p>謝謝。</p>

      <p>
        Jerry
        <br />
        <WrittenOn />
      </p>

      <hr />

      <p>
        <strong>附言（<PostscriptOn />）</strong>這封信裡寫下的事，都已經實現了。Firexport 成了填補控制台空白的工具，也照約定為<HomeLink>首頁</HomeLink>換上了新面貌。價格方案定為個人的永久授權和團隊的月訂閱（即將推出），已經購買永久授權的使用者，依然可以使用所有功能。這封信就留在這裡，當作一切起點的紀錄。
      </p>
    </>
  );
}
