import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors and tables. The
// numbers and the arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on
// Seoul's Firestore prices. No line breaks inside a sentence: JSX turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        2027 年将至。截至 2026 年 11 月，新启动的 Web 和 AI 项目默认选的是 Supabase。开发者调查的数据库排名、npm
        下载量、AI 应用构建器的默认后端，都指向 Supabase。不过 Firebase 也相当不错。一向被视为短板的 SQL 和搜索，也在 2025
        至 2026 年随 SQL Connect 和 Firestore Enterprise 版补上了，而且对移动应用和小项目来说，它仍然更合适。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>新项目的主流是 Supabase。</strong>在 Stack Overflow 2026 调查的数据库排名中，它以 7.7% 领先 Firestore（4.8%），npm
            下载量一年内反超 Firebase，达到它的 1.8 倍。
            <a className="underline underline-offset-2" href="#popular">依据</a>
          </li>
          <li>
            <strong>就整个平台而言，Firebase 仍然更大。</strong>同一调查的云开发一项是 11.1% 对 6.9%，Google Play 上 77% 的 Android
            应用含有 Firebase SDK。
            <a className="underline underline-offset-2" href="#installed">依据</a>
          </li>
          <li>
            <strong>不过 Firebase 也相当不错。</strong>它有了 SQL（SQL Connect）以及搜索和联接（Firestore Enterprise），推送、崩溃报告、分析和离线同步则是
            Supabase 没有的一整套。小项目靠不会暂停的免费方案就能长期运行。
            <a className="underline underline-offset-2" href="#firebase">为什么不错</a>
          </li>
          <li>
            <strong>谁更便宜要看规模。</strong>小应用用 Firebase 几乎是 US$0，读取一多，Supabase 就更便宜。
            <a className="underline underline-offset-2" href="#pricing">计算</a>
          </li>
          <li>
            <strong>关系型数据、可移植性和费用上限，Supabase 更好。</strong>
            <a className="underline underline-offset-2" href="#choose">什么时候选哪个</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">主流是 Supabase</h2>

      <p>反映新项目选择的指标，大多偏向 Supabase。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>指标</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>：过去一年大量使用的数据库
              </th>
              <td className="tabular-nums">7.7%</td>
              <td className="tabular-nums">Firestore 4.8%，Realtime Database 4.2%</td>
            </tr>
            <tr>
              <th scope="row">同一问题，从业 1 至 5 年的开发者</th>
              <td className="tabular-nums">12.4%</td>
              <td className="tabular-nums">Firestore 6.8%</td>
            </tr>
            <tr>
              <th scope="row">同一问题，用过的人中想继续使用的比例</th>
              <td className="tabular-nums">41.3%</td>
              <td className="tabular-nums">Firestore 34.0%，Realtime Database 38.7%</td>
            </tr>
            <tr>
              <th scope="row">同一问题，明年想使用的比例</th>
              <td className="tabular-nums">5.8%</td>
              <td className="tabular-nums">Firestore 2.8%，Realtime Database 3.0%</td>
            </tr>
            <tr>
              <th scope="row">npm 月下载量，客户端和服务器 SDK 合计（2025 年 11 月 → 2026 年 10 月）</th>
              <td className="tabular-nums">2,579 万 → 1 亿 6,242 万</td>
              <td className="tabular-nums">2,824 万 → 9,240 万</td>
            </tr>
            <tr>
              <th scope="row">公司公布的规模</th>
              <td>近 1,000 万名开发者，60% 以上的新数据库由 AI 工具创建，投前估值 100 亿美元（2026 年 6 月）</td>
              <td>2021 年的“每月 300 万个应用”之后再未公布</td>
            </tr>
            <tr>
              <th scope="row">AI 应用构建器</th>
              <td>Lovable 和 Bolt 的默认后端基于 Supabase，v0 的集成列表里也有它</td>
              <td>Google AI Studio 会帮你接入 Firestore 和 Auth（2026 年 3 月）。Lovable、Bolt、v0 都没有它的数据库集成</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">就整个平台而言，Firebase 仍然更大</h3>

      <p>如果问的不只是数据库，而是连同认证、推送、托管在内的整个平台，用 Firebase 的人更多。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>指标</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>：过去一年大量使用的云开发工具
              </th>
              <td className="tabular-nums">6.9%</td>
              <td className="tabular-nums">11.1%</td>
            </tr>
            <tr>
              <th scope="row">同一问题，用过的人中想继续使用的比例</th>
              <td className="tabular-nums">45.2%</td>
              <td className="tabular-nums">38.6%</td>
            </tr>
            <tr>
              <th scope="row">同一问题，明年想使用的比例</th>
              <td className="tabular-nums">5.4%</td>
              <td className="tabular-nums">6.3%</td>
            </tr>
            <tr>
              <th scope="row">Google Play 上的 Android 应用中含有其 SDK 的比例（AppBrain）</th>
              <td>无统计</td>
              <td className="tabular-nums">76.7%</td>
            </tr>
            <tr>
              <th scope="row">Flutter 包 30 天下载量（pub.dev）</th>
              <td className="tabular-nums">131 万（supabase_flutter）</td>
              <td className="tabular-nums">590 万（公共包 firebase_core）。仅 Firestore 为 165 万</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        这些数字要打点折扣来看。npm 整体都在膨胀，同期连 react 也涨到了约 4 倍（看来是 CI 和 AI 智能体的安装所致）。Supabase
        的数据库有相当一部分是 Lovable 这类构建器替用户创建的；AppBrain 统计的是含有任意一个 Firebase SDK 的应用，并不是使用
        Firestore 的比例。2026 年调查中数据库问题的答题人数（12,061 人）不到 2025 年的一半。尽管如此，方向很明确。新的 Web 和 AI
        项目首先想到的是 Supabase，而已经在运行的应用，尤其是移动应用，更多建在 Firebase 上。
      </p>

      <h2 id="firebase">为什么 Firebase 也相当不错</h2>

      <h3 id="caught-up">1. 曾被视为短板的地方已经补上</h3>

      <p>对比文章里常提到的 Firebase 短板，很多到 2026 年 11 月已经不成立。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>常见说法</th>
              <th>现在</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase 没有 SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext>（原 Data Connect）可接入托管的 PostgreSQL（Cloud SQL）。2026 年 4
                月更名时，新增了直接编写 SQL、实时更新和离线缓存。无需信用卡即可试用 90 天，之后每月 US$9.37 起。
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore 不能做搜索和联接</th>
              <td>
                Enterprise 版的 <Ext href={SRC.pipelines}>Pipeline 查询</Ext>已正式支持子查询联接（2026 年 4
                月），以及文本和地理空间搜索、按条件批量更新和删除（2026 年 10 月）。
              </td>
            </tr>
            <tr>
              <th scope="row">不能做聚合</th>
              <td>
                <Ext href={SRC.aggregation}>count、sum、average</Ext> 在 Standard 上也能用，按组聚合可以用 Enterprise
                Pipeline。
              </td>
            </tr>
            <tr>
              <th scope="row">向量搜索只能用 pgvector</th>
              <td>
                Firestore 的<Ext href={SRC.vectorSearch}>向量（KNN）搜索</Ext>自 2024 年 9 月起就是正式功能。
              </td>
            </tr>
            <tr>
              <th scope="row">会被锁定在 Firestore 专用 API 上</th>
              <td>
                用 <Ext href={SRC.mongoCompat}>MongoDB 兼容模式</Ext>（2025 年 8 月正式发布）创建的 Enterprise 数据库，可以用 MongoDB
                驱动和工具操作。现有的 Firestore 应用用不了这个功能。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        不过 Pipeline 查询不支持实时监听器和离线，而且只能在 Enterprise 版中使用。版本之后无法更改，所以如果是新数据库，请先看{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise 与 Standard</PostLink> 这篇文章。
      </p>

      <h3 id="mobile">2. 移动应用需要的功能一应俱全</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>需要的功能</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">推送通知</th>
              <td>Cloud Messaging（FCM），免费</td>
              <td>
                无。<Ext href={SRC.supabasePush}>官方指南</Ext>也是通过 FCM 或 Expo 发送
              </td>
            </tr>
            <tr>
              <th scope="row">崩溃报告</th>
              <td>Crashlytics，移动端免费</td>
              <td>无</td>
            </tr>
            <tr>
              <th scope="row">应用分析、A/B 测试</th>
              <td>Analytics、A/B Testing，免费</td>
              <td>无</td>
            </tr>
            <tr>
              <th scope="row">远程配置</th>
              <td>
                Remote Config，每天 10 万次 fetch 以内免费（
                <PostLink slug="firebase-remote-config-pricing">价格</PostLink>）
              </td>
              <td>无</td>
            </tr>
            <tr>
              <th scope="row">分发测试版本</th>
              <td>App Distribution，免费</td>
              <td>无</td>
            </tr>
            <tr>
              <th scope="row">离线同步</th>
              <td>
                Firestore SDK <Ext href={SRC.offline}>内置</Ext>（Android 和 Apple 默认开启）
              </td>
              <td>
                无。需接入 <Ext href={SRC.supabaseOffline}>PowerSync</Ext> 等合作伙伴工具
              </td>
            </tr>
            <tr>
              <th scope="row">官方客户端 SDK</th>
              <td>Web、Android、Apple、Flutter、Unity、C++</td>
              <td>JavaScript、Flutter、Swift、Python（Beta 版）、C#。Kotlin 由社区维护</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        即使用 Supabase 搭后端，推送也要按官方指南经由 FCM 或 Expo，崩溃报告和应用分析也得另外接入 Firebase 或其他服务。Supabase
        在<Ext href={SRC.supabaseVsFirebase}>自家的对比页面</Ext>上也承认 Firebase 的离线支持和 SDK 成熟度。
      </p>

      <h3 id="free">3. 小项目可以长期免费运行</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase（Spark）</th>
              <th>Supabase（Free）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">闲置会暂停吗</th>
              <td>不会暂停</td>
              <td>
                7 天内活动很少就会<Ext href={SRC.supabasePausing}>暂停</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">免费项目</th>
              <td>
                每个账号<Ext href={SRC.projectQuota}>通常 5 至 10 个</Ext>，各有免费用量
              </td>
              <td>活跃项目 2 个</td>
            </tr>
            <tr>
              <th scope="row">数据库</th>
              <td>Firestore（Standard）1 GiB，每天读取 5 万、写入 2 万</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">认证</th>
              <td>
                除电话认证外，大部分<Ext href={SRC.noCostProducts}>不论用户多少都免费</Ext>。MFA 和 SAML 需要 Identity
                Platform，Spark 方案上限为<Ext href={SRC.authLimits}>每天 3,000 人</Ext>
              </td>
              <td>
                5 万 MAU，含 <Ext href={SRC.supabaseTotp}>TOTP MFA</Ext>。默认邮件只能发给团队成员，且
                <Ext href={SRC.supabaseSmtp}>每小时 2 封</Ext>，所以需要外部 SMTP
              </td>
            </tr>
            <tr>
              <th scope="row">文件存储</th>
              <td>
                无（<Ext href={SRC.storageOnBlaze}>2026 年 2 月起</Ext>需要 Blaze）
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">服务器函数</th>
              <td>无（需要 Blaze）</td>
              <td>每月 50 万次</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        即使为了文件存储或函数升级到 Blaze，也没有每月基本费，免费用量也照旧。只是必须关联结算账号，而且 Firestore
        没有超出就停止的上限。Supabase 的付费方案（Pro）每月 US$25 起。
      </p>

      <h2 id="supabase">Supabase 明显更好的地方</h2>

      <ul>
        <li>
          <strong>关系型数据。</strong>它是真正的 Postgres，外键约束、SQL 联接和{' '}
          <Ext href={SRC.supabaseExtensions}>50 多个扩展</Ext>（含 pgvector）都能在同一个数据库里使用。在 Firebase
          上则要另外接入 SQL Connect，这样数据就分散在 Firestore 和 Postgres 两处。
        </li>
        <li>
          <strong>容易迁出。</strong>平台是开源的（Apache-2.0），可以用 Docker{' '}
          <Ext href={SRC.selfHosting}>自行部署</Ext>，数据也能以标准 Postgres 的形式原样带走。Firebase 无法自行托管（
          <Ext href={SRC.emulator}>模拟器</Ext>不能用于生产），Firestore 的<Ext href={SRC.firestoreExport}>托管导出</Ext>只能在
          Blaze 上使用，而且导出的是 LevelDB 格式，不是 JSON。
        </li>
        <li>
          <strong>可以给费用设上限。</strong>Pro 方案默认开启
          <Ext href={SRC.supabaseSpendCap}>支出上限（spend cap）</Ext>，阻止超出所含额度的用量。不过磁盘用量超过约 7 GB（8 GB 的
          90%）后，必须<Ext href={SRC.supabaseDiskSize}>关闭这个上限</Ext>，磁盘才会扩容。Firebase 的预算提醒不会让 Firestore
          停下来，2026 年推出的<Ext href={SRC.firebaseSpendCaps}>支出上限</Ext>也只作用于 Cloud Functions、App Hosting、AI Logic
          等部分服务。
        </li>
        <li>
          <strong>AI 构建器和 Postgres 工具直接就能接上。</strong>它是 Lovable 和 Bolt 的默认选择，为每个 PR 单独启动数据库的
          <Ext href={SRC.branching}>分支</Ext>功能，以及面向 Postgres 的 ORM 和迁移工具都能直接使用。
        </li>
      </ul>

      <h2 id="pricing">费用：规模小用 Firebase，读取多了用 Supabase</h2>

      <p>
        两者的计费方式不同。Firebase 每读写一次文档就要付费，Supabase 则是每月 US$25（Pro）加上每个项目所选计算实例（服务器规格）的费用。同一个应用按两种方式计算，结果如下。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>应用（一个月）</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">业余项目：1,000 MAU，每天读取 2 万，数据 0.8 GB</th>
              <td className="tabular-nums">US$0</td>
              <td className="tabular-nums">US$25（超过 500 MB，需要 Pro）。不超过 500 MB 且每周都在用则为 US$0</td>
            </tr>
            <tr>
              <th scope="row">成长期：5 万 MAU，每天读取 200 万、写入 50 万，数据 20 GB，传输 200 GB</th>
              <td className="tabular-nums">约 US$56</td>
              <td className="tabular-nums">约 US$32（Small）至 US$77（Medium）</td>
            </tr>
            <tr>
              <th scope="row">读取密集型应用：其余同上，每天读取 1,000 万，传输 1 TB</th>
              <td className="tabular-nums">约 US$224</td>
              <td className="tabular-nums">约 US$145（Medium）至 US$195（Large）</td>
            </tr>
            <tr>
              <th scope="row">仅认证：50 万 MAU</th>
              <td className="tabular-nums">US$0。如因 MFA 升级到 Identity Platform，则为 US$2,115</td>
              <td className="tabular-nums">US$1,300（超出 Pro 所含 10 万人的部分，含 TOTP MFA）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Firebase 按 <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> 的 us-central1 单价和{' '}
        <Ext href={SRC.identityPricing}>Identity Platform</Ext> 价格计算，Supabase 按{' '}
        <Ext href={SRC.supabasePricing}>Pro 方案</Ext>和<Ext href={SRC.supabaseCompute}>计算实例</Ext>价格计算。假设同样的数据在两边占用相同的空间，并且不计文件存储和函数。Firestore
        每次查询至少计 1 次读取，用 offset 跳过的文档和安全规则中的 <code>get()</code>、<code>exists()</code>{' '}
        调用也都算作读取，所以实际读取量往往更多。所需的计算实例取决于查询，因此写成范围；数据为 20 GB 的两个例子都是关闭了
        Supabase 支出上限的情况。
      </p>

      <p>
        小应用用 Firebase 几乎免费；读取一多，按文档计费的 Firebase 会先贵起来。用户达到几十万时，只要不需要 MFA 或
        SAML，认证用 Firebase 更划算。Supabase 的费用由计算实例规格决定，请先测一测负载再选。
      </p>

      <h2 id="caveats">选择前要了解的短板</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>常有产品下线。</strong>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> 已于 2025 年 8 月关停，
          <Ext href={SRC.studioSunset}>Firebase Studio</Ext>（2027 年 3 月 22 日）、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>（2027 年 3 月 31 日）、<Ext href={SRC.mlSunset}>Firebase ML</Ext>
          （2027 年 6 月 15 日）、<Ext href={SRC.testLabSunset}>Test Lab</Ext>（2027 年 9 月 30 日）也即将停止服务。
        </li>
        <li>
          <strong>免费范围在缩小。</strong>Cloud Storage 自 2026 年 2 月起只能在 Blaze 上使用；
          <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> 自 2026 年 9 月起，每天超过 10 万次 fetch 后，Blaze 方案开始收费，Spark 方案会被限流（现有项目：Spark
          方案自 2026 年 12 月起，Blaze 方案自 2027 年 2 月起）。
        </li>
        <li>
          <strong>Google 方面的问题也可能让应用停摆。</strong>2026 年 9 月 29 日，由于 Google 服务器返回的一个响应，没有发布任何新版本的
          iOS 应用纷纷在 Firebase Analytics SDK 中<Ext href={SRC.iosCrash}>崩溃</Ext>。
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>付费方案每个项目都要付计算实例费。</strong>Pro 附带的 US$10 额度只够 1 个 Micro（每月约
          US$10），每多一个项目就多一笔这样的费用；连接数也受计算实例规格限制（Micro 为 60 个直接连接）。
        </li>
        <li>
          <strong>可用性保障较弱。</strong>正常运行时间 <Ext href={SRC.supabaseSla}>SLA</Ext> 只有 Enterprise
          方案才有（99.9%），普通项目只靠一台 Postgres 运行，<Ext href={SRC.multigres}>没有自动故障转移</Ext>。2026 年 2 月 12
          日，因自身配置失误，us-east-2 区域的所有服务中断了 <Ext href={SRC.supabaseIncident}>3 小时 42 分钟</Ext>。Firestore 的{' '}
          <Ext href={SRC.firestoreSla}>SLA</Ext> 为 99.999%（多区域）和 99.99%（区域）。
        </li>
        <li>
          <strong>RLS 出错就等于数据暴露。</strong>2026 年 10 月的 <Ext href={SRC.upguard}>UpGuard 报告</Ext>调查了约 30
          万个有使用 Supabase 迹象的域名，发现 16,326 个数据库中有任何人都能读取的表。这不是平台缺陷，而是应用配置问题（Firebase
          的安全规则写错了也一样）；Supabase 自 2026 年 10 月 30 日起，不再把新表<Ext href={SRC.explicitGrants}>自动开放给 API</Ext>。
        </li>
        <li>
          <strong>变动很多。</strong>旧的 anon、service_role 密钥预计
          <Ext href={SRC.apiKeys}>在 2026 年底前弃用（deprecated）</Ext>，所以旧教程和 AI 写的代码都要换成新密钥；Queues 和 Vault
          还是 Alpha 版，Cron 是 Beta 版（<Ext href={SRC.supabaseFeatures}>功能列表</Ext>）。
        </li>
      </ul>

      <h2 id="choose">什么情况选哪个</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>场景</th>
              <th>选择</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">需要推送、崩溃报告和分析的移动应用</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">离线也要能运行的应用</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">流量不大、想长期免费挂着的业余项目</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">不需要 MFA、要承载几十万以上用户的应用</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">数据是关系型的，SQL、联接和外键是核心的应用</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">读取和传输量非常大的应用</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">用 Lovable、Bolt 等 AI 构建器或 Postgres 工具开发的应用</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">以后可能要迁移或自行托管的应用</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">数据量小、必须给月费设上限的应用</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        也可以混合使用。Supabase 官方支持<Ext href={SRC.firebaseAuthOnSupabase}>把 Firebase Auth 作为第三方认证</Ext>
        ，所以可以把认证、推送和崩溃报告留在 Firebase，只把数据放在 Supabase。
      </p>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 数据库</Ext>、<Ext href={SRC.soCloud}>云开发</Ext>、
          <Ext href={SRC.soMethodology}>调查方法</Ext>、<Ext href={SRC.npmSupabase}>npm supabase-js</Ext>、
          <Ext href={SRC.npmFirebase}>firebase</Ext>、<Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>、
          <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>、<Ext href={SRC.pubFirebase}>firebase_core</Ext>、
          <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>、<Ext href={SRC.appBrain}>AppBrain</Ext>：使用量
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase F 轮融资</Ext>、<Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>、
          <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>、<Ext href={SRC.boltCloud}>Bolt Cloud</Ext>、
          <Ext href={SRC.v0Databases}>v0 数据库</Ext>、<Ext href={SRC.aiStudio}>Google AI Studio 集成</Ext>：规模和 AI 构建器
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>SQL Connect 发布公告</Ext>、<Ext href={SRC.sqlConnectPricing}>SQL Connect 价格</Ext>、
          <Ext href={SRC.firestoreReleaseNotes}>Firestore 版本说明</Ext>、<Ext href={SRC.pipelines}>Pipeline</Ext>、
          <Ext href={SRC.aggregation}>聚合</Ext>、<Ext href={SRC.vectorSearch}>向量搜索</Ext>、
          <Ext href={SRC.mongoCompat}>MongoDB 兼容</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase 价格</Ext>、<Ext href={SRC.noCostProducts}>Firebase 免费产品</Ext>、
          <Ext href={SRC.authLimits}>Authentication 限制</Ext>、<Ext href={SRC.offline}>Firestore 离线</Ext>、
          <Ext href={SRC.projectQuota}>项目数量限制</Ext>、<Ext href={SRC.storageOnBlaze}>Storage 方案变更</Ext>、
          <Ext href={SRC.supabasePush}>Supabase 推送</Ext>、<Ext href={SRC.supabaseOffline}>PowerSync</Ext>、
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>、<Ext href={SRC.supabasePausing}>项目暂停</Ext>、
          <Ext href={SRC.supabaseTotp}>Supabase TOTP MFA</Ext>、<Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>、
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore 价格</Ext>、<Ext href={SRC.identityPricing}>Identity Platform 价格</Ext>、
          <Ext href={SRC.supabasePricing}>Supabase 价格</Ext>、<Ext href={SRC.supabaseCompute}>计算实例和磁盘</Ext>、
          <Ext href={SRC.supabaseDiskSize}>数据库大小</Ext>、<Ext href={SRC.supabaseSpendCap}>Supabase 支出上限</Ext>、
          <Ext href={SRC.firebaseSpendCaps}>Firebase 支出上限</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres 扩展</Ext>、<Ext href={SRC.selfHosting}>自行托管</Ext>、
          <Ext href={SRC.branching}>分支</Ext>、<Ext href={SRC.emulator}>Firebase 模拟器</Ext>、
          <Ext href={SRC.firestoreExport}>Firestore 导出</Ext>、
          <Ext href={SRC.firebaseAuthOnSupabase}>Supabase 对 Firebase Auth 的支持</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>、<Ext href={SRC.studioSunset}>Firebase Studio</Ext>、
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>、<Ext href={SRC.mlSunset}>Firebase ML</Ext>、
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>、<Ext href={SRC.remoteConfigPricing}>Remote Config 价格</Ext>、
          <Ext href={SRC.iosCrash}>iOS Analytics 崩溃</Ext>：Firebase 的变化
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>、<Ext href={SRC.supabaseSla}>Supabase SLA</Ext>、
          <Ext href={SRC.multigres}>Multigres</Ext>、<Ext href={SRC.supabaseIncident}>2026 年 2 月故障</Ext>、
          <Ext href={SRC.upguard}>UpGuard 调查</Ext>、<Ext href={SRC.explicitGrants}>表公开方式变更</Ext>、
          <Ext href={SRC.apiKeys}>API 密钥变更</Ext>、<Ext href={SRC.supabaseFeatures}>Supabase 功能列表</Ext>
        </li>
      </ul>
    </>
  );
}
