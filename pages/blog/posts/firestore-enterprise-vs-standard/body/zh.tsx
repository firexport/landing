import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Chinese with the English name in
// parentheses (the console's language follows the account and may be English). No line breaks inside a sentence: JSX
// turns them into spaces.

export default function Body() {
  return (
    <>
      <p className="lead">
        创建 Firestore 数据库时选择的版本（Standard 或 Enterprise）之后无法更改。Enterprise 版的 Native 模式已于 2026 年 4
        月正式发布（GA），现在新应用从 Enterprise 开始更划算。前提是你自己负责索引和客户端访问。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>选以后不容易卡住的那个。</strong>Standard 的限制只能靠迁移数据解决，Enterprise 的问题大多部署一个索引就能解决。
            <a className="underline underline-offset-2" href="#one-way">原因</a>
          </li>
          <li>
            <strong>代码不变，查询更多。</strong>实时监听器、离线和安全规则与 Standard 相同，还多了能做搜索、聚合和联接的 Pipeline 查询。
            <a className="underline underline-offset-2" href="#more-queries">多了什么</a>
          </li>
          <li>
            <strong>有索引的读取更便宜。</strong>按 ID 读取 4 KiB 以内的文档，费用是 Standard 的六分之一。写入的索引越多越贵，删除则总是更贵。
            <a className="underline underline-offset-2" href="#pricing">价格对比</a>
          </li>
          <li>
            <strong>索引和访问要自己负责。</strong>没有索引的查询不会报错，而是读取整个集合，别人也可以故意这样做。
            <a className="underline underline-offset-2" href="#indexes">要做的事</a>
          </li>
        </ul>
      </div>

      <h2 id="why">为什么默认选 Enterprise</h2>

      <h3 id="one-way">1. 无法更换，所以选不容易卡住的那个</h3>

      <p>
        版本在创建数据库时确定，之后不会改变。要更换，就得把数据迁移到新数据库，重新创建索引、TTL 和备份设置，并发布新版应用，让它连接新数据库（
        <Ext href={SRC.migrate}>迁移指南</Ext>）。
      </p>

      <p>
        所以应该从以后不容易卡住的一边开始。在 Standard 上卡住的是搜索、聚合、联接这类功能，只能靠迁移或改结构来绕过。在 Enterprise
        上卡住的大多是缺少索引，代码和数据都不用动，部署索引就行。
      </p>

      <h3 id="more-queries">2. 同样的代码，更多的查询</h3>

      <p>
        Enterprise 的 Native 模式使用与 Standard 相同的 Firebase SDK 和相同的查询（Core 操作）。
        <code>where()</code>、<code>orderBy()</code>、<code>onSnapshot()</code>{' '}
        监听器、离线缓存和安全规则照常工作，也支持本地模拟器、Cloud Functions（第 2 代）触发器、与 Standard 相同的区域，以及 Spark
        方案的免费用量。不同的是排序：排序值相同的文档之间不会按文档 ID 排序，所以如果用游标分页，请在 <code>orderBy</code>{' '}
        中加上文档 ID。
      </p>

      <p>在此之上还有 Pipeline 查询。在 Standard 上需要变通的事，变成一条查询。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>想做的事</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">全文搜索</th>
              <td>同步到外部搜索服务（Algolia 等）</td>
              <td>文本搜索</td>
            </tr>
            <tr>
              <th scope="row">查找半径内的地点</th>
              <td>建 geohash 字段做范围查询</td>
              <td>地理空间搜索</td>
            </tr>
            <tr>
              <th scope="row">按部分字符串或正则匹配</th>
              <td>只能前缀匹配</td>
              <td>
                <code>str_contains</code>、<code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">分组合计、不同值的个数</th>
              <td>逐组聚合，或维护计数器文档</td>
              <td>
                一个 <code>aggregate</code> 阶段
              </td>
            </tr>
            <tr>
              <th scope="row">合并读取其他集合</th>
              <td>反规范化，或多次读取</td>
              <td>子查询联接</td>
            </tr>
            <tr>
              <th scope="row">批量更新、删除符合条件的文档</th>
              <td>先读取再分批写入的脚本</td>
              <td>
                <code>update</code>、<code>delete</code> 阶段
              </td>
            </tr>
            <tr>
              <th scope="row">防止重复值</th>
              <td>以该值为 ID 的文档加事务</td>
              <td>唯一索引</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        文本搜索、地理空间搜索和批量更新删除（DML）已于 2026 年 10 月正式发布。不过 Pipeline 是执行一次就结束的读取，没有实时监听和离线支持，安全规则在 Pipeline
        中也只认得与常量比较的简单过滤条件。界面上的列表和实时更新用 Core 查询，搜索、聚合和报表用 Pipeline，复杂的 Pipeline
        放在服务器上（Admin SDK、Cloud Functions）运行。
      </p>

      <h3 id="pricing">3. 有索引的读取更便宜</h3>

      <p>
        Standard 按文档数量计费，Enterprise 按读写的字节计费。以下是 us-central1 在 2026 年 11 月的
        <Ext href={SRC.pricing}>价格</Ext>。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">读取</th>
              <td>每百万个文档 US$0.30</td>
              <td>每 4 KiB 1 个单位，每百万单位 US$0.05</td>
            </tr>
            <tr>
              <th scope="row">写入</th>
              <td>每百万个文档 US$0.90，索引更新免费</td>
              <td>每 1 KiB 1 个单位，每百万单位 US$0.26；每个索引条目另加 1 个单位</td>
            </tr>
            <tr>
              <th scope="row">删除</th>
              <td>每百万个文档 US$0.10</td>
              <td>按写入单位计（文档 + 索引条目）</td>
            </tr>
            <tr>
              <th scope="row">实时更新</th>
              <td>按读取计，每百万次 US$0.30</td>
              <td>每 4 KiB 1 个单位，每百万单位 US$0.30；4 KiB 以内的文档价格相同</td>
            </tr>
            <tr>
              <th scope="row">存储</th>
              <td>每 GiB 每月约 US$0.15，所有字段的自动索引也计入</td>
              <td>每 GiB 每月约 US$0.23，只计入你建的索引</td>
            </tr>
            <tr>
              <th scope="row">每日免费用量</th>
              <td>读取 5 万、写入 2 万、删除 2 万</td>
              <td>读取 5 万、写入 4 万、实时更新 5 万单位</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>读取</strong>：按 ID 读取 4 KiB 以内的文档，Enterprise 只要六分之一，24 KiB 以内也相同或更便宜。查询还要加上读取索引的费用，结果只有
          1 条时是三分之一，结果越多越接近六分之一。
        </li>
        <li>
          <strong>写入</strong>：新写入 1 KiB 的文档时，索引条目不超过 2 个则 Enterprise 更便宜（每百万次 US$0.78），3
          个起就更贵（US$1.04）。修改有索引字段的更新，每个变化的条目要 2 个单位，所以更快变贵。
        </li>
        <li>
          <strong>删除</strong>：最小的文档也要 1 个单位（US$0.26），所以总比 Standard（US$0.10）贵。
        </li>
      </ul>

      <p>读取远多于写入的应用，用 Enterprise 更便宜。写入和删除多的应用，请先用自己的文档大小和索引数量算一算。</p>

      <h2 id="indexes">代价：索引和访问要自己负责</h2>

      <p>
        Standard 只执行能用索引的查询。每个字段都会自动建索引，需要复合索引的查询会报错，并附上创建该索引的链接。所以查询费用只跟结果数量有关。
      </p>

      <p>
        Enterprise 不会自动建索引，没有索引也会执行查询。代价是读取整个集合并按读取的字节计费；排序也在内存中进行，可能碰到每个查询的内存上限（128
        MiB）。因为不报错，开发时只有几十个文档看不出来，数据多了才会暴露。
      </p>

      <p>
        下面是按用户名查找 1 位用户的查询执行一百万次的费用。文档大小 2 KiB，第一行是 Google 的
        <Ext href={SRC.queryPricing}>定价示例</Ext>，第二行把同样的计算扩大到 10 万个文档。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>集合</th>
              <th>Standard（自动索引）</th>
              <th>Enterprise（有索引）</th>
              <th>Enterprise（无索引）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 个文档</th>
              <td className="tabular-nums">US$0.30</td>
              <td className="tabular-nums">US$0.10</td>
              <td className="tabular-nums">US$2.50</td>
            </tr>
            <tr>
              <th scope="row">10 万个文档</th>
              <td className="tabular-nums">US$0.30</td>
              <td className="tabular-nums">US$0.10</td>
              <td className="tabular-nums">US$2,500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>一个索引让同一条查询的费用相差 2.5 万倍（100,000 × 2 KiB ÷ 4 KiB = 每次查询 50,000 个单位）。</p>

      <p>
        别人也能利用这个差距。只要客户端能列出某个集合，任何人都可以加上一个针对无索引字段的过滤条件，让 Firestore
        扫描他能读取的全部范围。没有匹配的文档，所以 <code>limit</code>{' '}
        也没用；安全规则也拦不住在查询上额外添加的过滤条件。在 Standard 上，这样的查询只会报错。
      </p>

      <h3 id="habits">四件要做的事</h3>

      <ol>
        <li>
          <strong>写查询时，顺手写索引。</strong>对持续增长的集合，每种 <code>where</code>、<code>orderBy</code>{' '}
          组合都在 <code>firestore.indexes.json</code> 中写好索引，再用{' '}
          <code>firebase deploy --only firestore:indexes</code> 部署。Standard 以前自动建的单字段索引也要自己写。按文档 ID
          读取不需要索引。下面是 <code>{INDEXED_QUERY}</code> 对应的索引。
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>上线前用 Query Explain 检查。</strong>在 Firebase 控制台 Firestore 的数据（Data）标签页中，用查询编辑器（Query
          Editor）以相同条件执行查询，然后打开 Query Explain 标签页。如果执行树最底层是 <code>TableScan</code>
          ，就是没用索引、读取了整个集合。
        </li>
        <li>
          <strong>收紧客户端访问。</strong>强制启用 <Ext href={SRC.appCheck}>App Check</Ext>
          ，拒绝不是来自你应用的请求；用安全规则把列表读取限定在有索引字段的相等条件上，例如{' '}
          <code>resource.data.ownerId == request.auth.uid</code>。这样即使有人触发扫描，也只会在该用户的文档范围内结束。
        </li>
        <li>
          <strong>打开 Query Insights 和预算提醒。</strong>Query Insights 会显示常用查询及其性能，帮你找出需要索引的地方。如果用的是
          Blaze 方案，也请设置 Cloud Billing 预算提醒。
        </li>
      </ol>

      <p>
        在实际运营中找出缺少的索引并交给 AI 代理的方法，整理在 <Link href={guidePath('firestore-enterprise-indexes')}>Firestore Enterprise 索引管理指南</Link>中。
      </p>

      <h2 id="setup">从 Enterprise 开始</h2>

      <p>
        在 Firebase 控制台的 Firestore 中点击创建数据库（Create database），选择 Enterprise 和 Native 模式，再设定 ID
        和位置。实时更新（Realtime Updates）请保持开启（默认值）。创建后也可以用{' '}
        <Ext href={SRC.gcloudUpdate}>gcloud</Ext> 更改，但关闭期间数据库不能使用监听器。之后有三点与 Standard 不同。
      </p>

      <ol>
        <li>
          <strong>在代码中传入数据库 ID。</strong>Enterprise 数据库是你自己命名的数据库，<code>(default)</code> 只有 Standard
          才有。SDK 默认连接 <code>(default)</code>，除非另行指定。
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>在 firebase.json 中写明数据库和版本。</strong>这样规则和索引会部署到该数据库，模拟器也会以 Enterprise
          启动。请先在控制台创建数据库。如果写明的数据库不存在，<code>firebase deploy</code> 会代为创建，而 Firebase CLI 15.12
          此时会创建成 Firebase SDK 无法使用的 MongoDB 兼容模式。
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>免费用量只给第一个创建的数据库。</strong>如果项目里有不用的 Standard 数据库，请先删除它，再创建 Enterprise
          数据库，这样免费用量才会归 Enterprise。
        </li>
      </ol>

      <h2 id="standard">Standard 仍然更合适的情况</h2>

      <ul>
        <li>
          <strong>已经在 Standard 上运行的应用。</strong>在真正需要 Pipeline 之前不要迁移。
        </li>
        <li>
          <strong>没有人负责查询和索引的项目。</strong>不执行无索引查询的 Standard 就是安全网。
        </li>
        <li>
          <strong>客户端直接读取大型公开集合的应用。</strong>无法用规则缩小范围的公开列表，任何人都能触发全集合扫描。
        </li>
        <li>
          <strong>写入和删除很多，或主要读取大文档的应用。</strong>超过上面的平衡点，Standard 更便宜。
        </li>
        <li>
          <strong>
            需要使用以 <code>(default)</code> 数据库或 Cloud Functions 第 1 代为前提的工具时。
          </strong>
          Enterprise 是命名数据库，也不支持第 1 代触发器。
        </li>
      </ul>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Firestore 版本</Ext>、<Ext href={SRC.compare}>Native 模式的版本比较</Ext>、
          <Ext href={SRC.overview}>Enterprise Native 模式概览</Ext>：功能、索引、排序和扫描的差异
        </li>
        <li>
          <Ext href={SRC.pricing}>Enterprise 价格</Ext>、<Ext href={SRC.queryPricing}>查询价格示例</Ext>、
          <Ext href={SRC.writePricing}>写入和删除价格示例</Ext>、<Ext href={SRC.firebasePricing}>Firebase 价格方案</Ext>
          ：单价和免费用量
        </li>
        <li>
          <Ext href={SRC.migrate}>从 Standard 迁移到 Enterprise</Ext>、<Ext href={SRC.releaseNotes}>Firestore 版本说明</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Enterprise 入门</Ext>、<Ext href={SRC.databases}>管理数据库</Ext>、
          <Ext href={SRC.restDatabases}>数据库设置（REST）</Ext>、
          <Ext href={SRC.gcloudUpdate}>更改数据库设置（gcloud）</Ext>、<Ext href={SRC.locations}>位置</Ext>、
          <Ext href={SRC.quotas}>配额和免费用量</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Enterprise 索引</Ext>、<Ext href={SRC.indexesJson}>索引 JSON 格式</Ext>、
          <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Pipeline 安全规则</Ext>、<Ext href={SRC.appCheck}>App Check</Ext>、
          <Ext href={SRC.functions}>Cloud Functions 触发器</Ext>、<Ext href={SRC.emulator}>模拟器</Ext>
        </li>
      </ul>
    </>
  );
}
