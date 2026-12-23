import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the
// code is the one in ../code.ts). The CLI's columns (Version, Runtime) stay in English. No line breaks inside a
// sentence: JSX turns them into spaces. “無効にされる可能性がある” is the wording of Google's policy (may be disabled), and the
// policy gives no date.

export default function Body() {
  return (
    <>
      <p className="lead">
        2026 年 10 月 30 日、Cloud Functions の Node.js 20 ランタイムが廃止（decommission）されました。Node.js 20
        では関数を新しくデプロイすることも更新することもできなくなったため、<code>firebase deploy</code>{' '}
        は次のエラーで止まります。直すのは <code>functions/package.json</code> の 1 行です。第 2 世代の関数だけなら
        Node.js 24 に、第 1 世代の関数があるなら Node.js 22 に上げてください。
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>問題はデプロイだけではありません。</strong>デプロイ済みの関数はまだ動きますが、セキュリティ
            パッチはもう提供されず、日付は決まっていないものの無効にされる可能性があります。
            <a className="underline underline-offset-2" href="#dates">日付とその意味</a>
          </li>
          <li>
            <strong>1 行を変えて再デプロイします。</strong>
            <code>engines.node</code> を <code>{'"24"'}</code> か <code>{'"22"'}</code> に変えます。
            <code>firebase.json</code> に <code>runtime</code> があれば、そちらが優先されます。
            <a className="underline underline-offset-2" href="#upgrade">変更方法</a>
          </li>
          <li>
            <strong>第 2 世代は 24、第 1 世代は 22。</strong>第 1 世代の関数は Node.js 22 が最後なので、22 が終わる 2027
            年 10 月 31 日より前に第 2 世代へ移行する必要があります。
            <a className="underline underline-offset-2" href="#first-gen">第 1 世代の関数</a>
          </li>
          <li>
            <strong>SDK を上げるなら、2 つの点を確認します。</strong>
            <code>firebase-functions</code> 7 では <code>functions.config()</code> がなくなり、
            <code>firebase-admin</code> 14 は Node.js 22 以降でしか動きません。
            <a className="underline underline-offset-2" href="#sdk">SDK のバージョン</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">日付とその意味</h2>

      <p>
        Google Cloud の<Ext href={SRC.runtimeSupport}>ランタイム サポート スケジュール</Ext>です。非推奨（deprecation）の期間中はまだデプロイでき、廃止（decommission）後は新しく作成することも更新することもできません。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>ランタイム</th>
              <th>使える関数</th>
              <th>非推奨</th>
              <th>廃止</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>第 1 世代、第 2 世代</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>第 1 世代、第 2 世代</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>第 1 世代、第 2 世代</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>第 2 世代のみ</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>廃止されると次の点が変わります。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>非推奨期間</th>
              <th>廃止後</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">新規デプロイ・更新</th>
              <td>できる</td>
              <td>できない</td>
            </tr>
            <tr>
              <th scope="row">デプロイ済みの関数</th>
              <td>実行される</td>
              <td>実行されるが、無効にされる可能性あり</td>
            </tr>
            <tr>
              <th scope="row">Node.js・OS のセキュリティ パッチ</th>
              <td>適用される</td>
              <td>なし</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        無効にされる日付はポリシーに書かれていません。今は問題なく動いている関数も、バグを直そうとした瞬間にデプロイできなくなり、いつ止まるかもわかりません。回避策もありません。CLI
        のランタイム チェックをオフにしても、サーバーが別途ブロックします（<Ext href={SRC.cliExperiments}>CLI のソース</Ext>）。
      </p>

      <h2 id="upgrade">Node.js 24 か 22 に上げる</h2>

      <ol>
        <li>
          <strong>関数ごとに世代とランタイムを確認します。</strong>
          <code>firebase functions:list</code> を実行すると、Version 列が <code>v1</code> なら第 1 世代、<code>v2</code>{' '}
          なら第 2 世代で、Runtime 列が現在のランタイムです。
        </li>
        <li>
          <strong>バージョンを選びます。</strong>ランタイムは関数ごとではなく、コードベース（通常は <code>functions</code>{' '}
          フォルダ）ごとに 1 つです。第 1 世代の関数が 1 つでもあれば 22、すべて第 2 世代なら 24 を選んでください。24 は 2028 年
          10 月 31 日まで使えますが、第 1 世代には対応していません。Firebase のドキュメントのバージョン一覧にはまだ 24
          がありませんが、Google Cloud のスケジュールには第 2 世代向けとして載っていて、Firebase CLI は 14.26.0
          から対応しています。
        </li>
        <li>
          <strong>
            <code>package.json</code> の 1 行を変更します。
          </strong>
          値はメジャー バージョンの数字 1 つです。<code>{'>=22'}</code> や <code>22.x</code> のような範囲を書くと、CLI が{' '}
          <code>Detected node engine ... which is not a supported version</code> というエラーを出します。
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            <code>firebase.json</code> に <code>runtime</code> があれば、CLI はその値を先に使います。その場合はそちらを変更してください。
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>ローカルと CI の Node.js も同じバージョンにそろえます。</strong>エミュレータは、インストールされている
          Node.js で関数を実行します。バージョンが違うと{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code>{' '}
          という警告を出すだけで、そのまま 20 で実行するため、テストが本番環境とは違うバージョンで動くことになります。
        </li>
        <li>
          <strong>デプロイします。</strong>
          <code>firebase deploy --only functions</code> を実行したあと、<code>firebase functions:list</code> の Runtime
          列が <code>nodejs24</code>（または <code>nodejs22</code>）に変わったことを確認します。
        </li>
      </ol>

      <h2 id="sdk">SDK のバージョン</h2>

      <p>Node.js と一緒に SDK も上げるなら、次の点を確認してください。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>パッケージ</th>
              <th>確認すること</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code>（CLI）
              </th>
              <td>
                <code>nodejs22</code> は 13.11.0 から、<code>nodejs24</code> は 14.26.0 からデプロイできます。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                6.2.0 未満では、トップレベルの <code>await</code> を含む ESM コードが Node.js 22.12 以降で動かなくなります。7.0.0
                で <code>functions.config()</code> が削除され、呼び出すと実行時エラーになります。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                14 は Node.js 22 以降でしか動かず、<code>firebase-functions</code> 7.3.0 以降と一緒に使う必要があります（peer
                依存関係）。13 は Node.js 18 以降で動作します。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <code>functions.config()</code> をまだ使っているなら、<code>firebase-functions</code> は 6.x のままにして Node.js
        だけを上げてください。<code>functions.config()</code> を使ったデプロイも 2027 年 3 月以降は失敗するので、それまでに
        <Ext href={SRC.configEnv}>環境変数か Secret Manager</Ext> に移す必要があります。
      </p>

      <h2 id="first-gen">第 1 世代の関数</h2>

      <p>
        第 1 世代の関数が使える最後のランタイムは Node.js 22 で、22 は 2027 年 10 月 31 日に廃止されます。それまでに第 2
        世代へ移行する必要があります。Firebase CLI 15.35.0 の警告は 22 の廃止日を 2028-10-31 と表示しますが、基準は Google Cloud のランタイム サポート スケジュールにある 2027-10-31 です（<Ext href={SRC.cliRuntimeTable}>CLI のソース</Ext>）。同じ名前のままでは切り替えられないため、Firebase
        は、第 2 世代の関数を新しい名前でデプロイし、トラフィックを移してから第 1 世代の関数を削除するよう案内しています（
        <Ext href={SRC.upgrade}>アップグレード ガイド</Ext>）。移行でつまずきやすい点は次のとおりです。
      </p>

      <ul>
        <li>
          <strong>URL が変わります。</strong>HTTP 関数、呼び出し可能関数、タスクキュー関数では、新しい名前がそのまま新しい URL
          になります。アプリと Webhook を新しい URL に切り替えてから、<code>firebase functions:delete</code>{' '}
          で古い関数を削除します。
        </li>
        <li>
          <strong>イベントが 2 回処理されます。</strong>Firestore や Storage などのイベント
          トリガーは、2 つの関数が共存している間、同じイベントに対して両方が実行されます。2 回実行されても結果が同じになるようにしてください。
        </li>
        <li>
          <strong>ないものがあります。</strong>第 2 世代には <code>functions.config()</code> と Analytics のイベント
          トリガーがなく、Authentication のユーザー作成・削除トリガー（<code>onUserCreated</code>、<code>onUserDeleted</code>
          ）はまだプレビュー版です。
        </li>
        <li>
          <strong>デフォルトが違います。</strong>1 つのインスタンスがデフォルトで最大 80 件のリクエストを同時に処理し、デフォルトのサービス
          アカウントが Compute Engine のデフォルトのサービス アカウントに変わります。グローバル変数にリクエストごとに異なる値を入れていたり、IAM
          の権限を App Engine のデフォルトのサービス アカウントに付与していたりする場合は、修正が必要です。
        </li>
      </ul>

      <h2 id="extensions">拡張機能（Extensions）</h2>

      <p>
        インストールした拡張機能も Cloud Functions で動いていて、そのランタイムは拡張機能のバージョンで決まります。Firebase
        は、拡張機能を最新バージョンに更新するよう案内しています。
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        Firebase Extensions サービスは 2027 年 3 月 31 日に廃止されます。インストール済みの拡張機能はその後も実行されますが、更新などの管理機能は使えなくなります。ほとんどは第
        1 世代の関数で作られているため、ランタイムが廃止されると停止したり無効にされたりする可能性があります。使い続ける機能なら、自分で作った関数に移す計画も立てておきましょう。
      </p>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>ランタイム サポート スケジュール</Ext>、
          <Ext href={SRC.releaseNotes}>Cloud Functions リリースノート</Ext>: 日付、非推奨と廃止の意味、第 1 世代の Node.js 22
          と第 2 世代の Node.js 24 のサポート
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>関数の管理（Node.js のバージョンの設定）</Ext>、
          <Ext href={SRC.faq}>Cloud Functions のよくある質問</Ext>: <code>engines</code> と <code>runtime</code>、拡張機能のランタイム
        </li>
        <li>
          Firebase CLI 15.35.0 のソース: <Ext href={SRC.cliRuntimes}>ランタイムのチェックとエラー メッセージ</Ext>、
          <Ext href={SRC.cliRuntimeTable}>ランタイムの日付</Ext>、
          <Ext href={SRC.cliEngines}>
            <code>engines</code> の読み取り
          </Ext>
          、<Ext href={SRC.cliEmulator}>エミュレータによる Node.js の選択</Ext>、
          <Ext href={SRC.cliExperiments}>サーバー側のチェック</Ext>
        </li>
        <li>
          <Ext href={SRC.toolsReleases}>firebase-tools</Ext>、<Ext href={SRC.functionsReleases}>firebase-functions</Ext>、
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext> のリリースノート、<Ext href={SRC.configEnv}>環境の構成</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>第 1 世代から第 2 世代へのアップグレード</Ext>、<Ext href={SRC.comparison}>バージョンの比較</Ext>、
          <Ext href={SRC.authEvents}>Authentication トリガー</Ext>、<Ext href={SRC.extensionsFaq}>拡張機能のよくある質問</Ext>、
          <Ext href={SRC.extensionYaml}>extension.yaml リファレンス</Ext>
        </li>
      </ul>
    </>
  );
}
