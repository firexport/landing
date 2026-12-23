import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the
// code is the one in ../code.ts). Console controls are named in Japanese with the English name in parentheses (the
// console's language follows the account and may be English). No line breaks inside a sentence: JSX turns them into
// spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        旧 Google ログイン SDK の <code>ApiException: 10</code> と、Credential Manager の{' '}
        <code>[28444] Developer console is not set up correctly</code>{' '}
        は、同じ設定の問題です。ログインをリクエストしたアプリ（パッケージ名と、このビルドに署名した証明書の SHA-1）か、アプリが渡したウェブ クライアント ID
        が、プロジェクトに登録されている値と一致していないという意味です。直すのはコードではなく、登録内容です。まず、いま実行しているビルドに署名した鍵の
        SHA-1 が Firebase に登録されているか確認してください。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>名前が違うだけで、同じエラーです。</strong>10 は旧 SDK の <code>DEVELOPER_ERROR</code> で、28444 は
            Credential Manager が返す、同じ意味のメッセージです。原因はパッケージ名、署名の SHA-1、ウェブ クライアント ID のいずれかです。
            <a className="underline underline-offset-2" href="#same-error">エラーの見分け方</a>
          </li>
          <li>
            <strong>実行中のビルドに署名した鍵の SHA-1 を登録します。</strong>デバッグ鍵、アップロード鍵、Google Play
            のアプリ署名鍵はすべて異なります。
            <a className="underline underline-offset-2" href="#sha1">ビルドごとの SHA-1</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code> にはウェブ クライアント ID を渡します。
            </strong>
            Android クライアント ID ではありません。
            <a className="underline underline-offset-2" href="#client-id">渡す値</a>
          </li>
          <li>
            <strong>旧 SDK は 2026 年 8 月に削除されました。</strong>Credential Manager では、同じ設定エラーがユーザーによるキャンセルのように見えることもあります。
            <a className="underline underline-offset-2" href="#credential-manager">移行するとき</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">エラーの見分け方</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>エラー</th>
              <th>発生する場所</th>
              <th>意味</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>旧 Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>。アプリの設定が間違っています。
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager。Flutter の <code>google_sign_in</code> 7 では{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>ドキュメントにないコードです。メッセージのとおり、OAuth の設定がアプリと一致していません。</td>
            </tr>
            <tr>
              <td>ユーザーがキャンセルしていないのにキャンセル</td>
              <td>
                Credential Manager（<code>GetCredentialCancellationException</code>、Flutter では <code>canceled</code>）
              </td>
              <td>設定エラーがキャンセルとして報告されることがあります。</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>旧 Google Sign-In for Android</td>
              <td>Firebase のドキュメントによると、サポート メールアドレスが設定されていないか、SHA 鍵が抜けています。</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                設定の問題ではありません。デバイスに Google アカウントがないか、このアプリにログインしたことのあるアカウントだけを表示する設定になっています（
                <a href="#credential-manager">後述</a>）。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        最初の 3 つは原因が同じです。Flutter プラグインのドキュメント（<Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>
        ）は、設定エラーのよくある原因として、ビルドの署名 SHA の登録漏れや誤り、サーバー側に登録したパッケージ名の誤り、
        <code>serverClientId</code> の指定漏れや誤りを挙げています。この順に確認してください。
      </p>

      <h2 id="sha1">このビルドに署名した鍵の SHA-1</h2>

      <p>
        Google は、ログインをリクエストしたアプリを、パッケージ名と APK に署名した証明書の SHA-1 で識別します。パッケージ名は{' '}
        <code>build.gradle</code> の <code>applicationId</code>（ビルドタイプで付けた接尾辞を含む）で、Firebase に登録した
        Android アプリのものと同じである必要があります。署名は、アプリをどうインストールしたかによって変わります。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>インストールしたビルド</th>
              <th>署名した鍵</th>
              <th>SHA-1 の確認先</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Android Studio から実行したデバッグビルド</th>
              <td>このコンピュータのデバッグ キーストア（コンピュータごとに異なる）</td>
              <td>
                <code>signingReport</code> の debug の項目
              </td>
            </tr>
            <tr>
              <th scope="row">自分で署名してインストールしたリリースビルド</th>
              <td>自分のアップロード鍵（リリース鍵）</td>
              <td>
                <code>signingReport</code> の release の項目
              </td>
            </tr>
            <tr>
              <th scope="row">Google Play からインストールしたアプリ（すべてのトラック）</th>
              <td>Google が保持するアプリ署名鍵</td>
              <td>Play Console の Play アプリ署名の管理（Manage Play app signing）ページ</td>
            </tr>
            <tr>
              <th scope="row">内部アプリ共有（Internal app sharing）でインストールしたアプリ</th>
              <td>Play の内部テスト版証明書</td>
              <td>Play Console の内部アプリ共有ページにある内部テスト版証明書（Internal test certificate）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        見つけた SHA-1 を、Firebase コンソールのプロジェクトの設定（Project settings） &gt; 全般（General） &gt;
        マイアプリ（Your apps）で、Android アプリの SHA 証明書フィンガープリント（SHA certificate fingerprints）に追加し、
        <code>google-services.json</code> をダウンロードし直して置き換えます。Firebase が、そのフィンガープリントに対応する Android
        OAuth クライアントを作成します。使う鍵をすべて登録しておけば、どの経路でインストールしてもログインできます。
      </p>

      <ul>
        <li>
          <strong>自分でインストールすると動くのに、Play から入手すると失敗するなら、</strong>アプリ署名鍵の登録が抜けています。Play
          は、アップロード鍵ではなく、Google が保持するアプリ署名鍵でアプリを再署名します。
        </li>
        <li>
          <strong>新しく作成したアプリは、</strong>デフォルトで量子対応（quantum-ready）の署名になり、Play が 3
          つの鍵で署名します。その場合 Play Console ヘルプは、3 つのフィンガープリントをすべて API プロバイダに登録するよう案内しています。
        </li>
        <li>
          <strong>同じパッケージ名と SHA-1 の組み合わせは、</strong>Firebase と Google Cloud のすべてのプロジェクトを通じて、1
          つのプロジェクトにしか登録できません。開発用と本番用でプロジェクトを分けているなら、ビルドごとにパッケージ名を変えてください。
        </li>
      </ul>

      <h2 id="client-id">serverClientId にはウェブ クライアント ID</h2>

      <p>
        <code>serverClientId</code> には、Google Cloud プロジェクトにあるウェブ アプリケーション タイプの OAuth クライアント ID
        を渡します。Google ID トークンの宛先（audience）として使われる値なので、Android クライアント ID を渡してはいけません。Firebase
        プロジェクトなら <code>google-services.json</code> の <code>client_type</code> が 3 の項目で、google-services
        プラグインがこれを <code>R.string.default_web_client_id</code> として生成します。
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            Flutter の <code>google_sign_in</code> 7 は、
          </strong>
          <code>google-services.json</code> にウェブ クライアントの項目があれば、<code>serverClientId</code>{' '}
          を指定しなくてもその値を読み取ります。項目がなければ、Firebase プロジェクトにウェブアプリを追加して、ファイルをダウンロードし直してください。Android
          では <code>clientId</code> は使いません。
        </li>
        <li>
          <strong>6.x から 7 に上げてから初めて 28444 が出たなら、</strong>
          <code>serverClientId</code> を疑ってください。Flutter チームは、6.x が使っていた旧 SDK はこの値を常に検証していたわけではないため、間違った値でも動いていた可能性があると説明しています（
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>）。
        </li>
      </ul>

      <h2 id="credential-manager">旧 SDK から Credential Manager に移行するとき</h2>

      <p>
        旧 Google Sign-In for Android の API は、<code>play-services-auth</code> 22.0.0（2026 年 8 月 26
        日）で削除されました。このバージョン以降を使うと、<code>GoogleSignInClient</code>{' '}
        で書いたログインのコードはコンパイルできないので、Credential Manager に移行してください。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>旧 SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>GoogleSignInClient</code> のログイン画面
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code>（ボタン）または <code>GetGoogleIdOption</code>（ボトムシート）
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> に <code>setFilterByAuthorizedAccounts(true)</code>、
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                <code>serverClientId</code> に同じウェブ クライアント ID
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
                <code>[28444] Developer console is not set up correctly</code> またはキャンセル
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code> のデフォルト値は <code>true</code> です。
          </strong>
          このアプリにログインしたことのないユーザーには <code>NoCredentialException</code>{' '}
          が発生するので、新規登録と初回ログインでは <code>false</code> にするか、ボタンフローを使ってください。
        </li>
        <li>
          <strong>エミュレータでは Google アカウントにログインしておきます。</strong>Google APIs
          を含むシステム イメージを使ってください。デバイスにアカウントがないと <code>NoCredentialException</code> が発生します。
        </li>
      </ul>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>、
          <Ext href={SRC.releases}>Play 開発者サービスのリリースノート</Ext>: 10 の意味、Google Sign-In API の削除
        </li>
        <li>
          <Ext href={SRC.migration}>旧 Google Sign-In からの移行</Ext>、
          <Ext href={SRC.implementation}>Credential Manager で Sign in with Google を実装する</Ext>、
          <Ext href={SRC.troubleshooting}>Credential Manager のトラブルシューティング</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Android で Google を使用して認証する（Firebase）</Ext>、
          <Ext href={SRC.firebaseFaq}>Firebase Android のトラブルシューティング FAQ</Ext>、
          <Ext href={SRC.servicesPlugin}>google-services プラグイン</Ext>、
          <Ext href={SRC.firebaseFingerprints}>SHA フィンガープリントと OAuth クライアント（Firebase ヘルプ）</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth クライアント（Google Cloud ヘルプ）</Ext>、
          <Ext href={SRC.clientAuth}>SHA-1 の確認</Ext>、<Ext href={SRC.playSigning}>Play アプリ署名</Ext>、
          <Ext href={SRC.internalSharing}>内部アプリ共有</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>、
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>（28444 の報告）、
          <Ext href={SRC.codelab}>Sign in with Google Codelab</Ext>
        </li>
      </ul>
    </>
  );
}
