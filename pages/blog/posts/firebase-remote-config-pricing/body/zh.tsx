import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// Simplified Chinese. The same article as en.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Chinese with the English name in
// parentheses (the console's language follows the account and may be English).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('zh');

export default function Body() {
  return (
    <>
      <p className="lead">
        自 2026 年 9 月 1 日起，Firebase Remote Config 按应用 fetch 配置的频率计费。每天前 100,000 次 fetch
        在所有方案中都免费。超出的部分，Blaze 项目按 fetch 次数付费，Spark 项目最终会被限流。大多数应用都不会超过这条线。你的应用会不会超过，与其说取决于用户有多少，不如说取决于代码中的一项设置：最短获取间隔（minimum
        fetch interval）。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            每个项目<strong>每天少于 100,000 次 fetch</strong>：无论 Spark 还是 Blaze，都没有任何变化。
            <a className="underline underline-offset-2" href="#count">如何查看</a>
          </li>
          <li>
            <strong>超过这条线的现有 Spark 项目</strong>：在 2026 年 11 月 15 日之前升级到 Blaze，可以把开始计费的时间从
            2026 年 12 月 1 日推迟到 2027 年 2 月 1 日。
            <a className="underline underline-offset-2" href="#dates">具体日期</a>
          </li>
          <li>
            <strong>在 Blaze 上超过这条线</strong>：每 10,000 次 fetch US$0.06，每天超过 10,000,000 次的部分每 10,000 次
            US$0.01。每天 1,000,000 次 fetch，一个月约 US$162。
            <a className="underline underline-offset-2" href="#estimate">估算你的费用</a>
          </li>
          <li>
            <strong>默认的 12 小时间隔</strong>把一台设备限制在每天约 2 次 fetch。让应用超出这条线的，是更短的间隔、
            <code>fetch(0)</code>、实时更新和服务器端加载。
            <a className="underline underline-offset-2" href="#reduce">解决办法</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">价格</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark（无需付费）</th>
              <th>Blaze（随用随付）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">每天最多 100,000 次 fetch</th>
              <td>免费</td>
              <td>免费</td>
            </tr>
            <tr>
              <th scope="row">每天 100,001 至 10,000,000 次</th>
              <td>30 天宽限期后限流</td>
              <td>每 10,000 次 US$0.06（每次 US$0.000006）</td>
            </tr>
            <tr>
              <th scope="row">每天超过 10,000,000 次</th>
              <td>限流</td>
              <td>每 10,000 次 US$0.01（每次 US$0.000001）</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing、逐步发布、个性化</th>
              <td>包含</td>
              <td>包含</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          这 100,000 次是<strong>按项目</strong>计算的。同一项目中的 Android 应用、iOS 应用和网站共用这一额度。
        </li>
        <li>
          它是<strong>按天</strong>计算的，清闲的日子抵消不了繁忙的日子。上线当天如果有 1,000,000 次 fetch，即使当月其余日子都在
          100,000 次以内，这一天也要花 US$5.40。
        </li>
        <li>
          你的代码和 SDK 版本都不需要更改。Firebase 在自己那一端统计 fetch 次数，两种方案都是如此。
        </li>
      </ul>

      <h2 id="dates">新价格何时适用于你的项目</h2>

      <p>
        在 2026 年 9 月 1 日之前启用 Remote Config 的项目会先有一段过渡期。具体是哪一段，取决于项目所用的方案：
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>你的项目</th>
              <th>新规则生效日期</th>
              <th>每天超过 100,000 次 fetch 时</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>在 2026 年 9 月 1 日当天或之后开始使用 Remote Config</td>
              <td>已经生效</td>
              <td>Spark：30 天后限流。Blaze：计费。</td>
            </tr>
            <tr>
              <td>现有项目，使用 Blaze</td>
              <td>2027 年 2 月 1 日</td>
              <td>计费。无需任何操作。</td>
            </tr>
            <tr>
              <td>现有项目，使用 Spark，在 2026 年 11 月 15 日之前升级到 Blaze</td>
              <td>2027 年 2 月 1 日</td>
              <td>计费</td>
            </tr>
            <tr>
              <td>现有项目，继续使用 Spark</td>
              <td>2026 年 12 月 1 日</td>
              <td>30 天后限流</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        价格页面没有说明在 11 月 15 日到 12 月 1 日之间升级的 Spark 项目会怎样。如果你打算这样做，请按从 12 月 1
        日开始计费来准备。
      </p>

      <h3 id="upgrade-before-november-15">要不要在 11 月 15 日之前升级？</h3>

      <ul>
        <li>
          <strong>如果你的项目每天的 fetch 少于 100,000 次</strong>，不需要。Spark 照常可用，Blaze 也一样。
        </li>
        <li>
          <strong>如果超过或接近这个数</strong>，在 11 月 15 日之前升级可以多出两个月，也就是 12 月和 1 月，在产生任何费用之前把
          fetch 次数降下来。留在 Spark 上的另一种结果是限流，对大多数应用来说，这比付几美元更糟。
        </li>
        <li>
          Blaze 会把项目关联到一个 Cloud Billing 账号，并且没有支出上限。其他产品仍保留各自的免费用量，你只需为超出的部分付费。升级时请设置预算提醒（见
          <a href="#alerts">下文</a>）。
        </li>
      </ul>

      <h3 id="throttling">Spark 上的限流意味着什么</h3>

      <p>
        Spark 项目第一次在一天内超过 100,000 次 fetch 时，30 天的宽限期就开始了，在此期间每次 fetch
        仍会得到响应。即使用量在此期间回落到线下，倒计时也不会暂停或重置。从第 31 天起，每天第 100,000 次之后的 fetch
        都会被拒绝。应用照常运行，但 fetch 被拒绝的设备会停留在已有的值上，或者使用应用内的默认值：逐步发布、A/B
        测试或紧急关闭开关（kill switch）都到达不了它。用量接近上限时，项目管理员会收到电子邮件，控制台中也会出现横幅，所以收件箱里出现警告时，就该去看看了。
      </p>

      <h2 id="count">统计你的 fetch 次数</h2>

      <p>一次 fetch 是指到达 Remote Config 服务器的一个请求：</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>计入</th>
              <th>不计入</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> 和 <code>fetchAndActivate()</code> 实际发往服务器时
              </td>
              <td>
                在最短获取间隔内的同样调用，由 SDK 在设备上直接返回
              </td>
            </tr>
            <tr>
              <td>实时更新之后的下载</td>
              <td>保持实时连接</td>
            </tr>
            <tr>
              <td>通过 REST API 或 Admin SDK 读取模板，包括服务器端 Remote Config</td>
              <td>
                <code>activate()</code>、<code>getString()</code> 以及在设备上读取值的其他所有操作
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        其他 Firebase 产品在内部发出的调用也不计入。要查看你的项目发出了多少次 fetch：
      </p>

      <ul>
        <li>
          <strong>Firebase 控制台</strong>：
          <a href={USAGE_URL} target="_blank" rel="noreferrer">使用情况和结算（Usage and billing）</a>中的 Remote Config
          部分。在 Spark 上，配额进度卡片会显示当天的 fetch 次数与 100,000 的对比。在 Blaze 上，柱状图会按价格档位拆分每一天的用量。
        </li>
        <li>
          <strong>Google Cloud 控制台</strong>：IAM 和管理 &gt; 配额和系统限制（IAM &amp; Admin &gt; Quotas &amp; System
          Limits），筛选 <code>firebaseremoteconfig.googleapis.com</code>，两种方案都适用。在 Blaze 上，Cloud Billing
          报告会把费用列在 SKU <em>Fetch Requests</em> 下：2026 年 9 月 1 日当天或之后创建的项目是{' '}
          <code>37B1-4623-6F54</code>，更早的项目是 <code>598C-0184-404A</code>。
        </li>
      </ul>

      <p>
        然后用典型一天的 fetch 次数除以 Analytics 中当天的活跃用户数。在默认的 12 小时间隔下，如果没有实时监听器，一台设备每天最多
        fetch 约 2 次，所以结果是 2 或更少；如果许多用户在多台设备上使用应用，或者用多个浏览器访问你的网站，会稍高一些。如果远高于
        2，说明你的代码中有某处绕过了间隔，<a href="#reduce">关于额外 fetch 的部分</a>会告诉你该去哪里找。
      </p>

      <h2 id="estimate">你的应用要付多少钱</h2>

      <p>
        每天的 fetch 次数等于日活跃用户数乘以每位用户每天的 fetch 次数。填入你自己的数字，或者你预计上线后会达到的数字：
      </p>

      <FetchCalculator lang="zh" />

      <p>几种规模在 Blaze 上的费用，按每天都相同的 30 天月份计算：</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>日活跃用户数</th>
              <th>每位用户的 fetch 次数</th>
              <th>每天 fetch 次数</th>
              <th>Blaze 上一个月的费用</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        日活跃用户为 1,000,000 时，把每位用户的 fetch 次数从 10 次降到 2 次，每月可省下约 US$1,440。反过来看，免费的
        100,000 次能容纳多少日活跃用户：
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>每位用户每天的 fetch 次数</th>
              <th>免费上限约为</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} 名日活跃用户</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">额外的 fetch 从何而来，以及如何减少</h2>

      <p>
        每个 fetch 方法都会先检查最短获取间隔。在间隔之内，SDK 会返回已有的值，不会发出请求。所以应用发出多少次
        fetch，取决于这个间隔怎么设置，以及少数几种绕过它的做法。先找出代码中设置或跳过它的每一处：
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. 留在生产环境中的短获取间隔</h3>

      <p>
        在 Android、Apple 平台、Web 和 Flutter 上，默认值都是 12 小时。更短的值来自开发时的设置和示例代码：Firebase 自己的
        Flutter 入门代码设置了 1 小时，“以便频繁刷新”，许多教程也照搬了它。如果原样发布，1 小时的间隔会让每台设备在距上次
        fetch 满 1 小时后开始的每个会话中 fetch 一次，每天最多 24 次。请只在调试版本中使用短间隔：
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        对于很少变化的值，Firebase 建议更进一步，设为 24 或 48 小时。如果你缩短间隔是为了让更改尽快到达用户，实时更新（
        <a href="#real-time">4</a>）可以做到这一点，而且每次更改只需一次 fetch，而不是每个会话一次。
      </p>

      <h3 id="fetch-zero">2. 为解决“Remote Config 不更新”而加的 fetch(0)</h3>

      <p>
        对于“我的新值没有显示出来”，一个常见的答案是给 fetch 调用传入为零的间隔。在 Android 和 Apple
        平台上，这个参数优先于设置，所以无论间隔如何配置，每次调用都会发往服务器：
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        删掉这个参数，让配置的间隔生效。用户看到的值仍会在 12 小时内更新，有实时监听器时则会立即更新。
      </p>

      <h3 id="every-screen">3. 在每个页面、每次回到前台或后台唤醒时都 fetch</h3>

      <p>
        在每个页面的初始化、每次 <code>onResume</code>、每次组件挂载中 fetch，或者在{' '}
        <code>Application.onCreate</code>{' '}
        中 fetch（推送消息或后台任务唤醒应用时它也会运行），都会让间隔所允许的次数成倍增加。间隔为 12
        小时时影响不大，因为这些调用大多在设备上就得到了响应。间隔很短或使用 <code>fetch(0)</code> 时，大量的 fetch
        正是从这里来的。只在应用于前台启动时 fetch 一次，其他地方都用 getter 读取值。Firebase
        把后台发生的这些称为“幽灵 fetch”（ghost fetches），并把它们列为最先要排查的项目之一。
      </p>

      <h3 id="real-time">4. 实时更新和频繁发布</h3>

      <p>
        应用在前台时，实时监听器会保持一个连接，这个连接是免费的。你发布新的模板版本时，每台正在监听的设备都会下载它，每次下载都是一次
        fetch，而且不受间隔限制。之后才打开应用、手上还是旧版本的设备，也会以同样的方式拿到新版本。所以每次发布，无论改了什么，在下一次发布之前，每台运行你应用的设备最多都会产生一次
        fetch。
      </p>

      <p>
        200,000 台设备，一天发布 10 次，仅实时更新就最多会产生 2,000,000 次 fetch，按每 10,000 次 US$0.06 计算，当天约
        US$12。把多处修改合并成一次发布，而不是分成几次小的发布；只在需要即时生效的地方添加监听器，比如紧急关闭开关。
      </p>

      <h3 id="server">5. 每个服务器请求都加载一次模板</h3>

      <p>
        服务器端 Remote Config 仍处于预览阶段（Preview），它通过 Admin SDK 下载整个模板，每次下载都是一次 fetch。在 Cloud
        Function 或 Cloud Run 的处理程序中调用 <code>getServerTemplate()</code>，每个请求都会产生一次
        fetch，所以单是一个繁忙的端点就可能每天超过 100,000 次。请在每个服务器实例中只加载一次，并用定时器刷新：
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        每 10 分钟刷新一次，每个运行中的实例每天就是 144 次 fetch，与流量无关。通过 REST API 读取模板的脚本和 CI
        作业也会计入，不过次数很少，一般无关紧要。
      </p>

      <h2 id="alerts">转到 Blaze 时设置预算提醒</h2>

      <p>
        Blaze 没有硬性上限。在 Google Cloud 控制台中，打开<strong>结算（Billing）</strong> &gt;{' '}
        <strong>预算和提醒（Budgets &amp; alerts）</strong>，为项目创建一个预算，金额接近上面计算器给出的数字。默认情况下，它会在达到该金额的
        50%、90% 和 100% 时向结算管理员发送电子邮件。它不会阻止继续支出，所以收到第一封邮件时，就该去看看使用情况和结算（Usage and
        billing）页面上的 Remote Config 图表了。
      </p>

      <h2 id="faq">常见问题</h2>

      <h3>Firebase Remote Config 还免费吗？</h3>
      <p>
        每个项目每天 100,000 次 fetch 以内免费，Spark 和 Blaze 都一样。在设备上读取值、A/B Testing、逐步发布和个性化都不额外收费。每天超过
        100,000 次后，Blaze 项目每 10,000 次 fetch 支付 US$0.06，Spark 项目会在 30 天宽限期后被限流。
      </p>

      <h3>现有项目从什么时候开始收费？</h3>
      <p>
        Blaze 上的项目从 2027 年 2 月 1 日开始。Spark 上的项目不会被收费：100,000 次的上限从 2026 年 12 月 1
        日起对它们生效；如果在 2026 年 11 月 15 日之前升级到 Blaze，则从 2027 年 2 月 1 日开始计费。
      </p>

      <h3>每天 100,000 次的上限是按应用算还是按项目算？</h3>
      <p>按项目。在同一个 Firebase 项目中注册的所有应用共用这一额度。</p>

      <h3>需要改代码或升级 SDK 吗？</h3>
      <p>
        不需要。计量在 Firebase 的服务器上进行，在 Spark 和 Blaze 之间切换也不需要改动应用。只有想减少 fetch 次数时，才需要改代码。
      </p>

      <h3>实时 Remote Config 会多收费吗？</h3>
      <p>
        保持连接本身不计入。你发布之后，每次下载新的模板版本都会计入，每台设备一次，而且不受最短获取间隔限制。
      </p>

      <h3>Remote Config 改了值，为什么用户那里没有更新？</h3>
      <p>
        通常是最短获取间隔的原因：默认情况下，设备会把值保留最多 12 小时，而且 fetch 到的值只有在 <code>activate()</code>{' '}
        之后才会生效。新价格实施以来，Spark 项目在每天 fetch 超过 100,000 次满 30 天之后，也可能被限流。在缩短间隔之前，先查看使用情况和结算（Usage and billing）中的 Remote Config
        部分，因为缩短间隔会让限流更严重。
      </p>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Remote Config 价格</a>：价格、过渡日期、哪些算作 fetch、在哪里查看用量
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Remote Config 限流
          </a>
          和
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            加载策略
          </a>
          ：12 小时的默认值，以及哪些做法会覆盖它
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            实时 Remote Config
          </a>
          ：更新是如何下载的
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            服务器端 Remote Config
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Cloud Billing 预算和提醒
          </a>
        </li>
      </ul>
    </>
  );
}
