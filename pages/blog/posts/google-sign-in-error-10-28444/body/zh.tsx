import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Chinese with the English name in
// parentheses (the console's language follows the account and may be English). No line breaks inside a sentence: JSX
// turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        旧版 Google 登录 SDK 的 <code>ApiException: 10</code> 和 Credential Manager 的{' '}
        <code>[28444] Developer console is not set up correctly</code>{' '}
        是同一个配置问题。意思是，请求登录的应用（软件包名称和这个 build 的签名证书的 SHA-1）或应用传入的 Web
        客户端 ID，与项目中注册的值不一致。要改的是注册的值，而不是代码。请先确认 Firebase 中有当前运行的 build 的签名密钥 SHA-1。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>名字不同，其实是同一个错误。</strong>10 是旧版 SDK 的 <code>DEVELOPER_ERROR</code>，28444 则是
            Credential Manager 返回的同一含义的消息。原因在于软件包名称、签名 SHA-1、Web 客户端 ID 中的某一项。
            <a className="underline underline-offset-2" href="#same-error">区分错误</a>
          </li>
          <li>
            <strong>注册正在运行的 build 的签名密钥 SHA-1。</strong>调试密钥、上传密钥和 Google Play 的应用签名密钥各不相同。
            <a className="underline underline-offset-2" href="#sha1">各 build 的 SHA-1</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code> 要填 Web 客户端 ID。
            </strong>
            不是 Android 客户端 ID。
            <a className="underline underline-offset-2" href="#client-id">要填的值</a>
          </li>
          <li>
            <strong>旧版 SDK 已于 2026 年 8 月移除。</strong>在 Credential Manager 中，同样的配置错误有时看起来像是用户取消了操作。
            <a className="underline underline-offset-2" href="#credential-manager">迁移时</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">区分错误</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>错误</th>
              <th>出现位置</th>
              <th>含义</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>旧版 Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>。应用配置有误。
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager。在 Flutter 的 <code>google_sign_in</code> 7 中为{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>文档中没有这个错误代码。正如消息所说，OAuth 配置与应用不匹配。</td>
            </tr>
            <tr>
              <td>用户未取消却返回取消</td>
              <td>
                Credential Manager（<code>GetCredentialCancellationException</code>，Flutter 中为 <code>canceled</code>）
              </td>
              <td>配置错误有时会被报告为取消。</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>旧版 Google Sign-In for Android</td>
              <td>根据 Firebase 文档，原因是没有添加支持电子邮件地址，或者缺少 SHA 密钥。</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                不是配置问题。设备上没有 Google 账号，或者设置成了只显示登录过此应用的账号（见
                <a href="#credential-manager">下文</a>）。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        前三种的原因相同。Flutter 插件的文档（<Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>
        ）列出的常见配置错误来源是：build 的签名 SHA 缺失或有误、服务器端注册的软件包名称有误、<code>serverClientId</code>{' '}
        缺失或有误。请按这个顺序检查。
      </p>

      <h2 id="sha1">这个 build 的签名密钥 SHA-1</h2>

      <p>
        Google 通过软件包名称和 APK 签名证书的 SHA-1 来识别请求登录的应用。软件包名称就是 <code>build.gradle</code> 中的{' '}
        <code>applicationId</code>（包括 build 类型添加的后缀），必须与 Firebase 中注册的 Android 应用一致。签名则取决于应用的安装方式。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>安装的 build</th>
              <th>签名所用的密钥</th>
              <th>查看 SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">从 Android Studio 运行的调试 build</th>
              <td>这台电脑的调试密钥库（每台电脑都不同）</td>
              <td>
                <code>signingReport</code> 中的 debug 条目
              </td>
            </tr>
            <tr>
              <th scope="row">自己签名并安装的发布 build</th>
              <td>你的上传密钥（发布密钥）</td>
              <td>
                <code>signingReport</code> 中的 release 条目
              </td>
            </tr>
            <tr>
              <th scope="row">从 Google Play 安装的应用（所有轨道）</th>
              <td>Google 持有的应用签名密钥</td>
              <td>Play Console 的管理 Play 应用签名（Manage Play app signing）页面</td>
            </tr>
            <tr>
              <th scope="row">通过内部应用分享（Internal app sharing）安装的应用</th>
              <td>Play 的内部测试证书</td>
              <td>Play Console 内部应用分享页面上的内部测试证书（Internal test certificate）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        在 Firebase 控制台的项目设置（Project settings） &gt; 常规（General） &gt; 您的应用（Your apps）中，把找到的 SHA-1
        添加到 Android 应用的 SHA 证书指纹（SHA certificate fingerprints），然后重新下载 <code>google-services.json</code>{' '}
        替换原来的文件。Firebase 会为这个指纹创建 Android OAuth 客户端。把用到的密钥全部注册好，无论通过哪种途径安装都能登录。
      </p>

      <ul>
        <li>
          <strong>如果自己安装没问题，从 Play 安装却失败，</strong>就是缺少应用签名密钥。Play 会用 Google
          持有的应用签名密钥重新签名，而不是你的上传密钥。
        </li>
        <li>
          <strong>新创建的应用</strong>默认采用量子就绪（quantum-ready）签名，由 Play 用三个密钥签名。这时 Play Console
          帮助会提示你向 API 提供商注册全部三个指纹。
        </li>
        <li>
          <strong>同一对软件包名称和 SHA-1</strong>{' '}
          在所有 Firebase 和 Google Cloud 项目中只能注册到一个项目。如果开发和生产分别使用不同的项目，请为每个 build
          设置不同的软件包名称。
        </li>
      </ul>

      <h2 id="client-id">serverClientId 要填 Web 客户端 ID</h2>

      <p>
        <code>serverClientId</code> 要填 Google Cloud 项目中 Web 应用类型的 OAuth 客户端 ID。这个值会用作 Google ID
        令牌的受众（audience），所以不能填 Android 客户端 ID。在 Firebase 项目中，它就是 <code>google-services.json</code>{' '}
        里 <code>client_type</code> 为 3 的条目，google-services 插件会把它生成为{' '}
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
          在 <code>google-services.json</code> 中有 Web 客户端条目时，即使不传 <code>serverClientId</code>{' '}
          也会读取这个值。如果没有这个条目，请在 Firebase 项目中添加一个 Web 应用，然后重新下载该文件。在 Android 上不会用到{' '}
          <code>clientId</code>。
        </li>
        <li>
          <strong>如果从 6.x 升级到 7 之后才开始出现 28444，</strong>请怀疑是 <code>serverClientId</code> 的问题。Flutter
          团队解释说，6.x 使用的旧版 SDK 并不总是检查这个值，所以错误的值也可能曾经正常工作（
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>）。
        </li>
      </ul>

      <h2 id="credential-manager">从旧版 SDK 迁移到 Credential Manager 时</h2>

      <p>
        旧版 Google Sign-In for Android 的 API 已在 <code>play-services-auth</code> 22.0.0（2026 年 8 月 26
        日）中移除。使用这个版本或更高版本时，基于 <code>GoogleSignInClient</code> 编写的登录代码无法编译，所以请迁移到
        Credential Manager。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>旧版 SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>GoogleSignInClient</code> 的登录界面
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code>（按钮）或 <code>GetGoogleIdOption</code>（底部动作条）
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                在 <code>GetGoogleIdOption</code> 中设置 <code>setFilterByAuthorizedAccounts(true)</code>、
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                在 <code>serverClientId</code> 中填同一个 Web 客户端 ID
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
            <code>setFilterByAuthorizedAccounts</code> 的默认值是 <code>true</code>。
          </strong>
          对从未登录过此应用的用户，会出现 <code>NoCredentialException</code>，所以在注册和首次登录时请设为{' '}
          <code>false</code>，或者使用按钮流程。
        </li>
        <li>
          <strong>在模拟器上要先登录 Google 账号。</strong>请使用带有 Google APIs 的系统映像。设备上没有账号时会出现{' '}
          <code>NoCredentialException</code>。
        </li>
      </ul>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>、
          <Ext href={SRC.releases}>Play 服务版本说明</Ext>：10 的含义、Google Sign-In API 的移除
        </li>
        <li>
          <Ext href={SRC.migration}>从旧版 Google Sign-In 迁移</Ext>、
          <Ext href={SRC.implementation}>用 Credential Manager 实现 Sign in with Google</Ext>、
          <Ext href={SRC.troubleshooting}>Credential Manager 问题排查</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>在 Android 上使用 Google 账号进行身份验证（Firebase）</Ext>、
          <Ext href={SRC.firebaseFaq}>Firebase Android 问题排查 FAQ</Ext>、
          <Ext href={SRC.servicesPlugin}>google-services 插件</Ext>、
          <Ext href={SRC.firebaseFingerprints}>SHA 指纹和 OAuth 客户端（Firebase 帮助）</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth 客户端（Google Cloud 帮助）</Ext>、
          <Ext href={SRC.clientAuth}>获取 SHA-1</Ext>、<Ext href={SRC.playSigning}>Play 应用签名</Ext>、
          <Ext href={SRC.internalSharing}>内部应用分享</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>、
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>（28444 的报告）、
          <Ext href={SRC.codelab}>Sign in with Google Codelab</Ext>
        </li>
      </ul>
    </>
  );
}
