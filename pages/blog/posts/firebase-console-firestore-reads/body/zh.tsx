import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console
// controls are named in Chinese with the English name in parentheses (the console's language follows the account and
// may be English). How the numbers were measured is in ko.tsx's header comment. No line breaks inside a sentence: JSX
// turns them into spaces.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        在 Firebase 控制台中查看数据，也会产生 Firestore 读取。计费方式与应用的读取完全相同，账单也无法区分两者。以下是直接统计控制台收发的请求，并与
        Cloud Monitoring 指标核对的结果。
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>面板视图对每个文档读取两次。</strong>大集合点击一次就是 608。
            <a className="underline underline-offset-2" href="#panel">
              面板视图
            </a>
          </li>
          <li>
            <strong>查询构建器对每条结果读取两次。</strong>打开时再加 52，66 条结果就是 184。
            <a className="underline underline-offset-2" href="#query-builder">
              查询构建器
            </a>
          </li>
          <li>
            <strong>打开的标签页会持续读取。</strong>面板视图中的文档每变一次计 1。
            <a className="underline underline-offset-2" href="#open-tabs">
              打开的标签页
            </a>
          </li>
          <li>
            <strong>用量标签页的计数方式与计费不同。</strong>以账单为准。
            <a className="underline underline-offset-2" href="#dashboard">
              差异
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">各操作的读取次数</h2>

      <p>Standard 版，按计费规则计算。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>操作</th>
              <th>读取</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">打开数据（Data）标签页</th>
              <td>1（顶级集合列表）</td>
            </tr>
            <tr>
              <th scope="row">在面板视图中打开集合</th>
              <td>文档数 × 2 + 8（300 个以内）</td>
            </tr>
            <tr>
              <th scope="row">向下滚动文档列表，加载接下来的 300 个</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">打开一个文档</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">打开查询构建器</th>
              <td>最多 52 + 首次运行</td>
            </tr>
            <tr>
              <th scope="row">运行查询构建器</th>
              <td>每条结果 2</td>
            </tr>
            <tr>
              <th scope="row">结果为 0 条的查询</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">COUNT 等聚合</th>
              <td>每 1,000 个索引条目计 1</td>
            </tr>
            <tr>
              <th scope="row">保持面板视图打开</th>
              <td>屏幕上的文档每新增或更改一次计 1</td>
            </tr>
            <tr>
              <th scope="row">刷新</th>
              <td>当前屏幕的内容从头重新读取</td>
            </tr>
            <tr>
              <th scope="row">规则、索引、用量标签页</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">面板视图：每个文档两次</h2>

      <p>在面板视图（Panel view）中打开集合时，控制台会把同一批文档接收两次。</p>

      <ol>
        <li>
          <strong>文档 ID 列表。</strong>只接收 ID，不含字段，但每个文档仍计 1。每次 300 个。
        </li>
        <li>
          <strong>同一范围的实时查询。</strong>把列表中的文档连同字段再接收一次，并持续监听。每个文档再计 1。
        </li>
      </ol>

      <p>再加上自动打开的第一个文档（2）和控制台短暂打开又关闭的查询（6），就是 +8。</p>

      <ul>
        <li>
          <strong>23 个文档的集合</strong>：54。
        </li>
        <li>
          <strong>超过 300 个文档的集合</strong>：点击一次就是 608。每次向下滚动列表、加载接下来的 300 个，就是 600。
        </li>
        <li>
          <strong>1 万个文档一直滚动到底</strong>：约 2 万，是每日免费用量（5 万）的 40%。
        </li>
        <li>
          <strong>每打开一个文档计 2</strong>：该文档 1，检查是否有子集合 1。
        </li>
      </ul>

      <h2 id="query-builder">查询构建器：每条结果两次</h2>

      <p>在查询构建器（Query builder）中每次运行查询，都会产生两种读取。</p>

      <ul>
        <li>
          <strong>全部结果</strong>：每条结果 1。
        </li>
        <li>
          <strong>每行结果检查子集合</strong>：每行 1。120 条结果就检查 120 次。
        </li>
      </ul>

      <p>打开时再加 52。</p>

      <ul>
        <li>
          <strong>该集合的前 50 个文档</strong>：无论查询是什么，都按文档 ID 顺序接收 50 个，随即关闭。50。
        </li>
        <li>
          <strong>两个集合列表</strong>：顶级集合列表和集合选择器。2。
        </li>
      </ul>

      <p>而且 URL 中的查询或上次使用的查询会立即运行。只要从面板视图切换到查询构建器，就会这样。</p>

      <p>
        在新标签页中，打开结果为 66 条的查询是 52 + 66 × 2 = 184，再次运行是 132。结果只有 3 条的查询，打开时也要
        58。查询说明（Query Explain）标签页显示的读取次数，只有 184 次中的全部结果（66）。
      </p>

      <p>只需要数量时，COUNT 便宜得多。每 1,000 个索引条目计 1，数 1 万条也只要 10。</p>

      <h2 id="open-tabs">打开的标签页会持续读取</h2>

      <ul>
        <li>Firestore 页面打开期间，控制台会实时监听面板视图中的文档。查询构建器的结果则不监听。</li>
        <li>监听中的文档新增或更改计 1，因更改而移出结果也计 1。删除计 0。</li>
        <li>只要屏幕上开着一个每秒更改一次的文档，一天就有 86,400 以上。单它一个就超出免费用量。</li>
        <li>刷新会把当前屏幕上的查询从头重新接收一遍。</li>
        <li>断线后重新连接时（合上笔记本、切换网络），也可能按新查询计费。</li>
      </ul>

      <h2 id="dashboard">用量标签页的计数方式与计费不同</h2>

      <p>Firestore 的用量（Usage）标签页和 Cloud Monitoring 的读取次数，计数方式与计费不同。两者不一致时，以账单为准。</p>

      <ul>
        <li>
          <strong>集合 ID 列表</strong>：信息中心按返回的每个 ID 计 1，计费按每次请求计 1。所以检查没有子集合的文档，信息中心是
          0，计费是 1。
        </li>
        <li>
          <strong>结果为 0 条的查询</strong>：信息中心 0，计费 1。
        </li>
        <li>
          <strong>示例</strong>：上面结果为 66 条的查询，信息中心是 170（实测），按计费规则是 184。
        </li>
      </ul>

      <h2 id="enterprise">Enterprise 版</h2>

      <ul>
        <li>不按文档数，而按读取的数据大小计算（以 4 KiB 为单位的读取单位）。</li>
        <li>
          查询编辑器（Query Editor）每次运行都会在查询说明标签页中写出确切的读取单位。读取 100 个文档（11.63
          KiB）的一次运行是 3 个读取单位。
        </li>
      </ul>

      <h2 id="reduce">如何减少读取</h2>

      <ol>
        <li>
          <strong>看完就关闭标签页。</strong>集合变化越频繁，这一点越重要。
        </li>
        <li>
          <strong>大集合用查询构建器加小的 LIMIT 来看。</strong>面板视图点击一次是 608，LIMIT 10 的查询打开时是 72，再次运行是
          20，开着也不会再读取。
        </li>
        <li>
          <strong>数量用 COUNT 来数。</strong>只有把列表滚动到底的几千分之一。
        </li>
        <li>
          <strong>在查询说明标签页查看查询费用。</strong>每次运行都会显示结果部分的读取次数。
        </li>
      </ol>

      <h2 id="method">测量方法</h2>

      <p>
        在测试项目（Standard、Chrome）中拦截并统计了控制台收发的请求。2026 年 9 月 26 日和 10 月 20 日与同一分钟的 Cloud
        Monitoring <code>document/read_ops_count</code> 核对，12 月 11 日和 12 日又在当前的控制台上再次确认。计数用的是{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        。它按本文的规则，分别统计每个控制台标签页（免费）。
      </p>

      <ul>
        <li>
          浏览器网络标签页中的文档数不是读取次数。服务器重新同步结果（RESET）时再次发送的同一批文档没有计费。
        </li>
        <li>控制台会在没有预告的情况下改变。9 月到 10 月之间，查询构建器的请求也变了。</li>
      </ul>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>使用控制台管理数据</Ext>、<Ext href={SRC.billingFaq}>计费常见问题中的控制台使用</Ext>
          ：控制台的读取也计费，账单无法区分控制台和应用，页面打开期间会使用实时查询。
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore 价格</Ext>：实时更新、断开连接的监听器、最少计 1、聚合、免费用量。
          <Ext href={SRC.otherQueries}>文档读取以外的查询</Ext>：集合 ID 列表每次请求计 1。
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>监控用量</Ext>：用量信息中心与计费的差异。
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>、<Ext href={SRC.enterprisePricing}>Enterprise 价格</Ext>。
        </li>
      </ul>
    </>
  );
}
