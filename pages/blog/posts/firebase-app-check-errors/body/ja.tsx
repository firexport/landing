import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// Japanese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the
// code is the one in ../code.ts). Error messages, logs and setting values stay in English too. Console controls are
// named in Japanese with the English name in parentheses (the console's language follows the account and may be
// English).

export default function Body() {
  return (
    <>
      <p className="lead">
        App Check のエラーは、2 つの段階のどちらかで起きます。アプリが証明書プロバイダ（Play Integrity、App Attest、reCAPTCHA）を使ってトークンを受け取る段階か、Firebase のサービスがそのトークンを確認する段階です。前の段階が失敗すると後の段階も失敗するので、サービスのエラーだけを見ずに、まずトークン交換のエラーを探して、プラットフォームごとの登録値を直してください。エミュレータ、シミュレータ、localhost はそもそも証明を通過できないので、デバッグ トークンを使います。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>まず、失敗した段階を見つけます。</strong>トークン交換が 403 で終わったならプロバイダの設定の問題で、交換のエラーがないままサービスだけが拒否するなら、トークンがないか無効です。
            <a className="underline underline-offset-2" href="#which-step">メッセージで見分ける</a>
          </li>
          <li>
            <strong>開発環境ではデバッグ トークンを使います。</strong>エミュレータ、シミュレータ、localhost、デバッグ署名のビルドは、実際の証明を通過できません。
            <a className="underline underline-offset-2" href="#debug-token">登録方法</a>
          </li>
          <li>
            <strong>プラットフォームごとに合わせるべき値があります。</strong>Android は署名証明書の SHA-256、Apple は Team ID と App Attest の production 環境、ウェブは reCAPTCHA キーのドメインです。
            <a className="underline underline-offset-2" href="#platforms">プラットフォーム別の原因</a>
          </li>
          <li>
            <strong>AI Logic には 2026 年 11 月 2 日から App Check が自動で適用されます。</strong>延期できるのは 2027 年 1 月 21 日までです。
            <a className="underline underline-offset-2" href="#ai-logic">対応方法</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">メッセージから失敗した段階を見つける</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>メッセージ</th>
              <th>失敗した段階</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android: <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>トークンの取得。App Check サーバーが Play Integrity の結果を受け付けませんでした。</td>
            </tr>
            <tr>
              <td>
                Apple: <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>トークンの取得。App Attest または DeviceCheck の結果が受け付けられませんでした。</td>
            </tr>
            <tr>
              <td>
                ウェブ: <code>HTTP status: 403. (appCheck/fetch-status-error)</code>、続いて <code>appCheck/throttled</code>
              </td>
              <td>トークンの取得。reCAPTCHA の結果が受け付けられず、SDK は 24 時間、再試行しません。</td>
            </tr>
            <tr>
              <td>
                Cloud Storage: <code>Firebase App Check token is invalid.</code>（ウェブ SDK では <code>storage/unauthorized-app</code>）
              </td>
              <td>トークンの使用。トークンがないか、無効です。</td>
            </tr>
            <tr>
              <td>
                呼び出し可能関数（callable）: <code>functions/unauthenticated</code>
              </td>
              <td>
                トークンの使用。<code>enforceAppCheck: true</code> の関数が拒否しました。Auth トークンが正しくないときと同じコードなので、関数のログの <code>AppCheck token was rejected</code> で見分けます。
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database: <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>トークンの使用。トークンが無効です。</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic: <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                トークンの使用。<a href="#ai-logic">AI Logic</a> の節を参照してください。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        トークンを取得できないと、サービスへのリクエストには有効なトークンが付きません（ウェブ SDK はプレースホルダ トークンを付けて送ります）。そのため、サービス側のエラーが出ていても、トークン取得のエラーが一緒に記録されていないかをまず確認してください。失敗したあと、SDK は再試行を遅らせます。ウェブは 403・404 のあと 24 時間、Android と Apple は 400・404 のあと 24 時間、それ以外のエラーは最大 4 時間です。この状態はメモリ上にしかないので、設定を直したら、アプリを再起動するかページを再読み込みしてから確認してください。
      </p>

      <h2 id="debug-token">開発中はデバッグ トークンを使う</h2>

      <p>
        エミュレータとシミュレータは有効なデバイスとして認められず、Google Play で配信されていないデバッグ ビルドは Play Integrity を通過できません。reCAPTCHA キーには localhost を入れないのが原則です。こうした環境では、デバッグ プロバイダを有効にして、ログに出力されたトークンをコンソールに登録します。
      </p>

      <ol>
        <li>
          <strong>開発ビルドでだけデバッグ プロバイダを有効にします。</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>アプリを実行し、ログで debug token を探します。</strong>最新の SDK は <code>{'Firebase App Check debug token: <UUID>'}</code> の形式で出力します（Android は logcat、Apple は Xcode のコンソール、ウェブはブラウザのコンソール）。
        </li>
        <li>
          <strong>トークンを登録します。</strong>Firebase コンソールの App Check でアプリ（Apps）タブを開き、アプリの ⋮ メニューからデバッグ トークンを管理（Manage debug tokens）を選びます。アプリごとに 20 個まで登録できます。
        </li>
      </ol>

      <ul>
        <li>
          <strong>トークンは変わります。</strong>Android はアプリのデータを消去するか再インストールすると、Apple は再インストールすると、ウェブは別のブラウザ プロファイルを使うかサイトのデータを消去すると、新しいトークンが生成されます。新しいトークンは登録し直す必要があります。
        </li>
        <li>
          <strong>CI では登録済みのトークンを渡します。</strong>ウェブは <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code> にトークンの文字列を入れ、Android はインストルメンテーション テストの引数 <code>firebaseAppCheckDebugSecret</code>、Apple は scheme の環境変数 <code>AppCheckDebugToken</code>、Flutter は <code>debugToken</code> パラメータを使います。
        </li>
        <li>
          <strong>トークンはパスワードと同じように扱います。</strong>リポジトリにコミットせず、デバッグ プロバイダとトークンを本番ビルドに含めないでください。
        </li>
      </ul>

      <h2 id="platforms">プラットフォーム別の原因</h2>

      <h3 id="android">Android（Play Integrity）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症状</th>
              <th>原因</th>
              <th>対処</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">エミュレータやデバッグ ビルドでだけ失敗</th>
              <td>エミュレータは有効なデバイスではなく、デバッグ署名は Google Play が知りません。</td>
              <td>デバッグ トークン</td>
            </tr>
            <tr>
              <th scope="row">Play からインストールしたアプリが失敗</th>
              <td>アップロード鍵の SHA-256 を登録しています。Play アプリ署名を使うと、Google がアプリ署名鍵で署名し直します。</td>
              <td>
                Play Console の Play アプリ署名に移動（Manage Play app signing）で開くページから、アプリ署名鍵の証明書の SHA-256 を App Check に登録
              </td>
            </tr>
            <tr>
              <th scope="row">Play 以外で配布したアプリが失敗</th>
              <td>デフォルトの設定では、Google Play が認識しているアプリのバージョン（PLAY_RECOGNIZED）しか通りません。</td>
              <td>
                App Check の Play Integrity 設定で PLAY_RECOGNIZED を不要（Not required）にし、デバイスの完全性の最小レベルをデバイスの完全性（Device integrity）に上げる
              </td>
            </tr>
            <tr>
              <th scope="row">
                ユーザーが増えるにつれて失敗（<code>TOO_MANY_REQUESTS</code>、-8）
              </th>
              <td>Play Console にリンクされていない Cloud プロジェクトは、Play Integrity のリクエストが 1 日 1 万件に制限されます。</td>
              <td>
                Play Console の Play Integrity API の項目で、Cloud プロジェクトをリンク（Link Cloud project）から Firebase プロジェクトをリンクし、必要なら割り当ての増加をリクエスト。リンクできるのは Google Play にあるアプリだけです。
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
              <th>症状</th>
              <th>原因</th>
              <th>対処</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">シミュレータで失敗</th>
              <td>シミュレータは有効なデバイスではありません。</td>
              <td>デバッグ トークン</td>
            </tr>
            <tr>
              <th scope="row">Xcode からインストールしたビルドだけが失敗</th>
              <td>
                App Attest capability を追加すると環境が development になりますが、App Check はこの環境の結果を受け付けません。TestFlight と App Store のビルドは常に production です。
              </td>
              <td>entitlements ファイルの App Attest Environment を production に</td>
            </tr>
            <tr>
              <th scope="row">すべてのデバイスで失敗</th>
              <td>Firebase に登録した Team ID がアプリのものと違います。</td>
              <td>Firebase のプロジェクトの設定で、Apple アプリに正しい Team ID を入力</td>
            </tr>
            <tr>
              <th scope="row">Mac や App Extension で失敗</th>
              <td>App Attest に対応していない環境です。</td>
              <td>
                DeviceCheck をフォールバックのプロバイダとして追加。DeviceCheck は、Apple デベロッパー サイトで作成した秘密鍵（.p8）とそのキー ID を App Check に登録
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter: 選んだプロバイダが実機で使われない</th>
              <td>
                AppDelegate で <code>FirebaseApp.configure()</code> を先に呼ぶと、<code>providerApple</code> が無視されます。
              </td>
              <td>
                AppDelegate の <code>configure()</code> を削除し、Dart の <code>Firebase.initializeApp()</code> だけを使う
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">ウェブ（reCAPTCHA）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症状</th>
              <th>原因</th>
              <th>対処</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">デプロイしたサイトでだけ失敗</th>
              <td>そのドメインが reCAPTCHA キーのドメイン リストにありません。</td>
              <td>キーの設定にドメインを追加。反映まで最大 30 分</td>
            </tr>
            <tr>
              <th scope="row">localhost で失敗</th>
              <td>本番用のキーには localhost を入れません。</td>
              <td>デバッグ トークン</td>
            </tr>
            <tr>
              <th scope="row">キーを変えたあとに失敗</th>
              <td>プロバイダのクラスと Firebase に登録した値の組み合わせが合っていません。</td>
              <td>
                Enterprise キーはコードに <code>ReCaptchaEnterpriseProvider</code>、Firebase にサイトキー。v3 キーはコードに <code>ReCaptchaV3Provider</code>、Firebase に秘密鍵
              </td>
            </tr>
            <tr>
              <th scope="row">直したのに失敗が続く</th>
              <td>403・404 のあとは、SDK が 24 時間、トークン交換を再試行しません。</td>
              <td>ページを再読み込み。この状態はメモリ上にしかありません。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic: 2026 年 11 月 2 日から自動で適用</h2>

      <p>
        Firebase は 2026 年 11 月 2 日から、App Check を適用していなかったプロジェクトの Firebase AI Logic に、App Check を自動で適用しています。有効なトークンのないリクエストはブロックされ、App Check を組み込まずにリリースしたアプリのバージョンも同じです。App Check に触れている AI Logic のエラーは 2 つあります。
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>1 つ目</strong>は、有効な App Check トークンなしで、不正使用の多いモデルを呼び出した場合です。App Check を設定して適用してください。開発中はデバッグ プロバイダを使います。
        </li>
        <li>
          <strong>2 つ目</strong>は、プロジェクトが非アクティブと判定され、App Check を適用していない場合です。すでに適用しているのに出るなら、リプレイ保護（replay protection）を確認してください。有効になっていると（Monitor only モードを含む）、限定使用のトークン（limited-use token）しか認められません。
        </li>
      </ul>

      <p>
        App Check のないバージョンがまだユーザーの手元にあるなら、適用を延期できます。App Check の API（APIs）タブで Firebase AI Logic の行の Enforces の日付を変えればよく、2027 年 1 月 21 日が最終日です。すでに適用済み（Enforced）なら、日付を変えたうえで、その行の設定（Set up）で基本保護（Baseline protection）を Unenforced (monitoring only) に、リプレイ保護を Disabled に変えないと解除されません。Google が推奨していない方法なので、それまでに App Check を組み込んだバージョンをリリースしてください。
      </p>

      <h2 id="before-enforcing">ほかのサービスに適用する前に</h2>

      <ul>
        <li>
          <strong>まず指標を見ます。</strong>App Check の API（APIs）タブでは、サービスごとのリクエストが確認済み（Verified）、古いクライアント（Outdated client、トークンなし）、送信元が不明（Unknown origin）、無効（Invalid）に分けて表示されます。適用すると確認済みのリクエストしか通らないので、最近のリクエストのほとんどが確認済みになってから適用しましょう。
        </li>
        <li>
          <strong>古いバージョンのアプリはブロックされます。</strong>App Check SDK を含まないバージョンは、適用した瞬間からリクエストが拒否されます。
        </li>
        <li>
          <strong>反映まで最大 15 分かかります。</strong>適用を有効にした直後に結果を判断しないでください。
        </li>
        <li>
          <strong>Cloud Functions で適用できるのは呼び出し可能関数だけです。</strong><code>enforceAppCheck: true</code> を追加して再デプロイすると適用されます。<code>onRequest</code> 関数は App Check の適用の対象外なので、Admin SDK でトークンを自分で検証する必要があります。
        </li>
      </ul>

      <h2 id="sources">出典</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>App Check の概要</Ext>、<Ext href={SRC.enforcement}>適用を有効にする</Ext>、
          <Ext href={SRC.metrics}>指標のモニタリング</Ext>、<Ext href={SRC.debugTokenLimit}>デバッグ トークンの上限（REST）</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Play Integrity プロバイダ</Ext>、<Ext href={SRC.playQuota}>Play Integrity の割り当て</Ext>、
          <Ext href={SRC.androidDebug}>Android のデバッグ プロバイダ</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>App Attest プロバイダ</Ext>、<Ext href={SRC.deviceCheck}>DeviceCheck プロバイダ</Ext>、
          <Ext href={SRC.appleDebug}>Apple のデバッグ プロバイダ</Ext>、
          <Ext href={SRC.appAttestEnvironment}>App Attest の環境（Apple）</Ext>、
          <Ext href={SRC.appAttestSupport}>App Attest を使える環境（Apple）</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>reCAPTCHA Enterprise プロバイダ</Ext>、
          <Ext href={SRC.recaptchaV3}>reCAPTCHA v3 プロバイダ</Ext>、<Ext href={SRC.recaptchaKey}>reCAPTCHA キーの作成</Ext>、
          <Ext href={SRC.webDebug}>ウェブのデバッグ プロバイダ</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Flutter のデバッグ プロバイダ</Ext>、
          <Ext href={SRC.flutterActivate}>
            <code>firebase_app_check</code> の <code>activate()</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>AI Logic の App Check</Ext>、<Ext href={SRC.aiLogicErrors}>AI Logic のエラーコード</Ext>、
          <Ext href={SRC.functions}>Cloud Functions の App Check</Ext>、
          <Ext href={SRC.customBackend}>独自のバックエンドでのトークンの検証</Ext>
        </li>
        <li>
          SDK のソース: <Ext href={SRC.jsThrottle}>ウェブの再試行制限</Ext>、
          <Ext href={SRC.jsPlaceholder}>ウェブのプレースホルダ トークン</Ext>、<Ext href={SRC.jsStorage}>Storage での拒否</Ext>、
          <Ext href={SRC.androidError}>Android のエラー メッセージ</Ext>、<Ext href={SRC.androidBackoff}>Android の再試行</Ext>、
          <Ext href={SRC.appleBackoff}>Apple の再試行</Ext>、<Ext href={SRC.callableServer}>呼び出し可能関数での拒否</Ext>
        </li>
      </ul>
    </>
  );
}
