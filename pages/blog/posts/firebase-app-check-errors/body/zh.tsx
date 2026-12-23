import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Error messages, logs and setting values stay in English too. Console
// controls are named in Chinese with the English name in parentheses (the console's language follows the account and
// may be English). No line breaks inside a sentence: JSX turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        App Check 错误出在两个步骤中的一个：应用通过证明提供方（Play Integrity、App Attest、reCAPTCHA）获取令牌的步骤，或 Firebase 服务验证该令牌的步骤。前一步失败，后一步也会失败，所以不要只看服务的错误，先找到令牌交换的错误，再修正各平台的注册值。Android 模拟器、iOS 模拟器和 localhost 本来就无法通过证明，所以要用调试令牌。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>先找出失败的步骤。</strong>令牌交换以 403 结束，是提供方的设置问题；没有交换错误、只有服务拒绝请求，则是令牌缺失或无效。
            <a className="underline underline-offset-2" href="#which-step">根据消息区分</a>
          </li>
          <li>
            <strong>开发环境使用调试令牌。</strong>Android 模拟器、iOS 模拟器、localhost 和调试签名的版本都无法通过真正的证明。
            <a className="underline underline-offset-2" href="#debug-token">注册方法</a>
          </li>
          <li>
            <strong>每个平台都有必须匹配的值。</strong>Android 是签名证书的 SHA-256，Apple 是 Team ID 和 App Attest 的 production 环境，Web 是 reCAPTCHA 密钥的网域。
            <a className="underline underline-offset-2" href="#platforms">各平台的原因</a>
          </li>
          <li>
            <strong>AI Logic 自 2026 年 11 月 2 日起自动强制执行 App Check。</strong>最晚只能推迟到 2027 年 1 月 21 日。
            <a className="underline underline-offset-2" href="#ai-logic">该怎么做</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">根据消息找出失败的步骤</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>消息</th>
              <th>失败的步骤</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android：<code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>获取令牌。App Check 服务器没有接受 Play Integrity 的结果。</td>
            </tr>
            <tr>
              <td>
                Apple：<code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>获取令牌。App Attest 或 DeviceCheck 的结果没有被接受。</td>
            </tr>
            <tr>
              <td>
                Web：<code>HTTP status: 403. (appCheck/fetch-status-error)</code>，随后是 <code>appCheck/throttled</code>
              </td>
              <td>获取令牌。reCAPTCHA 的结果没有被接受，SDK 在 24 小时内不会重试。</td>
            </tr>
            <tr>
              <td>
                Cloud Storage：<code>Firebase App Check token is invalid.</code>（Web SDK 中为 <code>storage/unauthorized-app</code>）
              </td>
              <td>使用令牌。令牌缺失或无效。</td>
            </tr>
            <tr>
              <td>
                Callable 函数：<code>functions/unauthenticated</code>
              </td>
              <td>
                使用令牌。设置了 <code>enforceAppCheck: true</code> 的函数拒绝了请求。Auth 令牌有误时返回的也是这个代码，要靠函数日志中的 <code>AppCheck token was rejected</code> 来区分。
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database：<code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>使用令牌。令牌无效。</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic：<code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                使用令牌。请看 <a href="#ai-logic">AI Logic</a> 一节。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        拿不到令牌时，服务请求中就没有有效的令牌（Web SDK 会附上占位令牌发送）。所以即使看到的是服务端的错误，也请先确认是否同时记录了获取令牌的错误。失败后，SDK 会推迟重试。Web 在 403、404 之后为 24 小时，Android 和 Apple 在 400、404 之后为 24 小时，其他错误最多 4 小时。这个状态只保存在内存中，所以修正设置后，请重启应用或刷新页面再确认。
      </p>

      <h2 id="debug-token">开发时使用调试令牌</h2>

      <p>
        Android 模拟器和 iOS 模拟器不算有效设备，没有在 Google Play 上发布的调试版本也无法通过 Play Integrity。reCAPTCHA 密钥原则上不加入 localhost。在这些环境中，请启用调试提供方，并把日志中输出的令牌注册到控制台。
      </p>

      <ol>
        <li>
          <strong>只在开发版本中启用调试提供方。</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>运行应用，在日志中找到 debug token。</strong>新版 SDK 会以 <code>{'Firebase App Check debug token: <UUID>'}</code> 的格式输出（Android 在 logcat 中，Apple 在 Xcode 控制台中，Web 在浏览器控制台中）。
        </li>
        <li>
          <strong>注册令牌。</strong>在 Firebase 控制台的 App Check 中打开应用（Apps）标签页，从应用的 ⋮ 菜单中选择管理调试令牌（Manage debug tokens）。每个应用最多可注册 20 个。
        </li>
      </ol>

      <ul>
        <li>
          <strong>令牌会变。</strong>Android 清除应用数据或重新安装后、Apple 重新安装后、Web 换用其他浏览器配置文件或清除网站数据后，都会生成新的令牌。新令牌需要重新注册。
        </li>
        <li>
          <strong>在 CI 中传入已注册的令牌。</strong>Web 把令牌字符串赋给 <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code>，Android 使用插桩测试参数 <code>firebaseAppCheckDebugSecret</code>，Apple 使用 scheme 环境变量 <code>AppCheckDebugToken</code>，Flutter 使用 <code>debugToken</code> 参数。
        </li>
        <li>
          <strong>像对待密码一样对待令牌。</strong>不要提交到代码仓库，也不要把调试提供方和令牌放进正式版本。
        </li>
      </ul>

      <h2 id="platforms">各平台的原因</h2>

      <h3 id="android">Android（Play Integrity）</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>症状</th>
              <th>原因</th>
              <th>解决方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">只在模拟器或调试版本上失败</th>
              <td>模拟器不是有效设备，Google Play 也不认识调试签名。</td>
              <td>调试令牌</td>
            </tr>
            <tr>
              <th scope="row">从 Play 安装的应用失败</th>
              <td>注册的是上传密钥的 SHA-256。使用 Play 应用签名时，Google 会用应用签名密钥重新签名。</td>
              <td>
                在 Play Console 中点击前往 Play 应用签名（Manage Play app signing），把该页面上应用签名密钥证书的 SHA-256 注册到 App Check
              </td>
            </tr>
            <tr>
              <th scope="row">在 Play 之外分发的应用失败</th>
              <td>默认设置只放行 Google Play 认识的应用版本（PLAY_RECOGNIZED）。</td>
              <td>
                在 App Check 的 Play Integrity 设置中把 PLAY_RECOGNIZED 改为不需要（Not required），并把最低设备完整性级别提高到设备完整性（Device integrity）
              </td>
            </tr>
            <tr>
              <th scope="row">
                用户增多后失败（<code>TOO_MANY_REQUESTS</code>，-8）
              </th>
              <td>未关联 Play Console 的 Cloud 项目，Play Integrity 请求每天限 1 万次。</td>
              <td>
                在 Play Console 的 Play Integrity API 部分，通过关联云项目（Link Cloud project）关联 Firebase 项目，需要时再申请提高配额。只有 Google Play 上的应用才能关联。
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
              <th>解决方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">在模拟器上失败</th>
              <td>模拟器不是有效设备。</td>
              <td>调试令牌</td>
            </tr>
            <tr>
              <th scope="row">只有从 Xcode 安装的版本失败</th>
              <td>
                添加 App Attest capability 后，环境会设为 development，而 App Check 不接受这个环境的结果。TestFlight 和 App Store 的版本始终是 production。
              </td>
              <td>把 entitlements 文件中的 App Attest Environment 设为 production</td>
            </tr>
            <tr>
              <th scope="row">所有设备上都失败</th>
              <td>在 Firebase 中注册的 Team ID 与应用的不一致。</td>
              <td>在 Firebase 项目设置的 Apple 应用中填写正确的 Team ID</td>
            </tr>
            <tr>
              <th scope="row">在 Mac 或 App 扩展中失败</th>
              <td>这些环境不支持 App Attest。</td>
              <td>
                加上 DeviceCheck 作为回退提供方。DeviceCheck 需要把在 Apple 开发者网站上创建的私钥（.p8）及其密钥 ID 注册到 App Check
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter：所选的提供方在真机上没有被使用</th>
              <td>
                如果先在 AppDelegate 中调用 <code>FirebaseApp.configure()</code>，<code>providerApple</code> 就会被忽略。
              </td>
              <td>
                删除 AppDelegate 中的 <code>configure()</code>，只使用 Dart 中的 <code>Firebase.initializeApp()</code>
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
              <th>症状</th>
              <th>原因</th>
              <th>解决方法</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">只在已部署的网站上失败</th>
              <td>该网域不在 reCAPTCHA 密钥的网域列表中。</td>
              <td>在密钥设置中添加网域。最多需要 30 分钟才会生效</td>
            </tr>
            <tr>
              <th scope="row">在 localhost 上失败</th>
              <td>生产环境用的密钥不加入 localhost。</td>
              <td>调试令牌</td>
            </tr>
            <tr>
              <th scope="row">更换密钥后失败</th>
              <td>提供方类与在 Firebase 中注册的值不匹配。</td>
              <td>
                Enterprise 密钥在代码中用 <code>ReCaptchaEnterpriseProvider</code>，在 Firebase 中填网站密钥。v3 密钥在代码中用 <code>ReCaptchaV3Provider</code>，在 Firebase 中填 Secret 密钥
              </td>
            </tr>
            <tr>
              <th scope="row">修正后仍然失败</th>
              <td>403、404 之后，SDK 在 24 小时内不会重试令牌交换。</td>
              <td>刷新页面。这个状态只保存在内存中。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic：自 2026 年 11 月 2 日起自动强制执行</h2>

      <p>
        自 2026 年 11 月 2 日起，Firebase 会为尚未强制执行 App Check 的项目，自动对 Firebase AI Logic 强制执行 App Check。没有有效令牌的请求会被拦截，未集成 App Check 就已发布的应用版本也是如此。提到 App Check 的 AI Logic 错误有两种。
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>第一种</strong>是在没有有效 App Check 令牌的情况下调用了常被滥用的模型。请设置并强制执行 App Check。开发时使用调试提供方。
        </li>
        <li>
          <strong>第二种</strong>是项目被判定为不活跃，并且没有强制执行 App Check。如果已经在强制执行却仍出现这个错误，请检查重放攻击防范（replay protection）。它开启后（包括 Monitor only 模式），只认可限制使用令牌（limited-use token）。
        </li>
      </ul>

      <p>
        如果没有 App Check 的版本仍在用户手中，可以推迟强制执行。在 App Check 的 API（APIs）标签页中修改 Firebase AI Logic 那一行的 Enforces 日期即可，最晚为 2027 年 1 月 21 日。如果已经处于已强制执行（Enforced）状态，修改日期后，还要在该行的设置（Set up）中把基础保护（Baseline protection）改为 Unenforced (monitoring only)，把重放攻击防范改为 Disabled，才能解除。Google 不推荐这种做法，请在此之前发布集成了 App Check 的版本。
      </p>

      <h2 id="before-enforcing">对其他服务强制执行之前</h2>

      <ul>
        <li>
          <strong>先看指标。</strong>App Check 的 API（APIs）标签页会按服务把请求分为已验证（Verified）、过时的客户端（Outdated client，没有令牌）、未知来源（Unknown origin）和无效（Invalid）。强制执行后只有已验证的请求能通过，所以请在近期请求几乎都已验证时再强制执行。
        </li>
        <li>
          <strong>旧版应用会被拦截。</strong>没有 App Check SDK 的版本，从强制执行的那一刻起，请求就会被拒绝。
        </li>
        <li>
          <strong>最多需要 15 分钟才会生效。</strong>不要刚开启强制执行就判断结果。
        </li>
        <li>
          <strong>Cloud Functions 只能对 Callable 函数强制执行。</strong>加上 <code>enforceAppCheck: true</code> 并重新部署后才会生效。<code>onRequest</code> 函数不在 App Check 强制执行的范围内，需要用 Admin SDK 自行验证令牌。
        </li>
      </ul>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>App Check 概览</Ext>、<Ext href={SRC.enforcement}>启用强制执行</Ext>、
          <Ext href={SRC.metrics}>监控指标</Ext>、<Ext href={SRC.debugTokenLimit}>调试令牌数量上限（REST）</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Play Integrity 提供方</Ext>、<Ext href={SRC.playQuota}>Play Integrity 配额</Ext>、
          <Ext href={SRC.androidDebug}>Android 调试提供方</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>App Attest 提供方</Ext>、<Ext href={SRC.deviceCheck}>DeviceCheck 提供方</Ext>、
          <Ext href={SRC.appleDebug}>Apple 调试提供方</Ext>、<Ext href={SRC.appAttestEnvironment}>App Attest 环境（Apple）</Ext>、
          <Ext href={SRC.appAttestSupport}>可以使用 App Attest 的环境（Apple）</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>reCAPTCHA Enterprise 提供方</Ext>、
          <Ext href={SRC.recaptchaV3}>reCAPTCHA v3 提供方</Ext>、<Ext href={SRC.recaptchaKey}>创建 reCAPTCHA 密钥</Ext>、
          <Ext href={SRC.webDebug}>Web 调试提供方</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Flutter 调试提供方</Ext>、
          <Ext href={SRC.flutterActivate}>
            <code>firebase_app_check</code> 的 <code>activate()</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>AI Logic 的 App Check</Ext>、<Ext href={SRC.aiLogicErrors}>AI Logic 错误代码</Ext>、
          <Ext href={SRC.functions}>Cloud Functions 的 App Check</Ext>、<Ext href={SRC.customBackend}>在自建后端验证令牌</Ext>
        </li>
        <li>
          SDK 源代码：<Ext href={SRC.jsThrottle}>Web 的重试限制</Ext>、<Ext href={SRC.jsPlaceholder}>Web 的占位令牌</Ext>、
          <Ext href={SRC.jsStorage}>Storage 的拒绝方式</Ext>、<Ext href={SRC.androidError}>Android 错误信息</Ext>、
          <Ext href={SRC.androidBackoff}>Android 重试</Ext>、<Ext href={SRC.appleBackoff}>Apple 重试</Ext>、
          <Ext href={SRC.callableServer}>Callable 函数的拒绝方式</Ext>
        </li>
      </ul>
    </>
  );
}
