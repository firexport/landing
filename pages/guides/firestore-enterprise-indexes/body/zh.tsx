import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Simplified Chinese. Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console
// controls are named in Chinese with the English name in parentheses, as in the Enterprise vs Standard post.
export default function Body() {
  return (
    <>
      <h1>Firestore Enterprise 索引管理，记住这些就够了</h1>

      <p className="lead">
        Firestore Enterprise 即使没有匹配的索引也会执行查询。它会扫描整个集合，并按扫描量计费。所以缺少的索引不会报错，只会体现在费用和延迟上，在文档很少的开发阶段甚至察觉不到。{' '}
        <strong>按查询创建索引的事交给 AI 代理，人只需用下面两种方法找出 AI 漏掉的部分，再交给它处理。</strong>
      </p>

      <p>
        读取按读取的数据每 4KiB 计 1 个单位，所以没有索引时，费用会随集合大小增长。从 10 万个 2KiB 文档中查找一条的查询，有索引时是 2 个单位，没有索引时是 5 万个单位（
        <Ext href={SRC.queryPricing}>查询计费示例</Ext>）。
      </p>

      <Updated date={guide.updated}>本指南提到的扩展程序 Firexport 是我们开发的。不用它也能做到同样的事。</Updated>

      <ShortAnswer
        items={[
          {
            when: '发现慢或贵的查询时',
            what: '把这个查询交给 AI，让它用 Query Explain 找出原因并修复。',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: '想提前找出可能出问题的查询时',
            what: '导出 Query Insights 数据交给 AI，让它改进。',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. 慢或贵的查询，交给 AI 用 Query Explain 修复</h2>

      <p>
        AI 代理可以用服务器客户端库自己运行 Query Explain，所以只要告诉它哪个查询慢或贵就行（
        <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>优化查询性能</Ext>）。
      </p>

      <p>
        如果想自己看，在控制台 Firestore 的数据（Data）标签页中，用查询编辑器（Query Editor）以相同条件执行查询，然后打开 Query Explain 标签页。如果执行树最底层是 <code>TableScan</code>
        ，说明没有使用索引、扫描了全部数据。控制台会实际执行查询，所以会照常产生查询费用。用 Firexport 可以把这个结果显示成读取单位、延迟和执行树的卡片。
      </p>

      <h2 id="query-insights">2. 可能出问题的查询，导出 Query Insights 让 AI 提前找出来</h2>

      <p>
        Query Explain 只看你挑出的查询，而控制台 Firestore 的 Query Insights 标签页会把实际运行的查询按形状归类，显示最多 30 天的执行次数、平均返回数、平均扫描文档数和平均扫描索引条目数（
        <Ext href={SRC.insights}>Query Insights</Ext>）。AI 会挑出扫描量远大于返回量的查询，并添加需要的索引。
      </p>

      <p>
        Query Insights 没有文档化的 API，代理无法自己读取，所以要由人把数据拿出来，这项检查才会开始。复制控制台里的表格交给它也可以。
      </p>

      <p>
        Firexport 会在 Query Insights 标签页的时间范围选择器右侧添加导出按钮，把排名前 100 的查询保存为 CSV 或 JSON，其中包含未四舍五入的数值和查询样本。它不读取数据库。可以在 30 天到期前保存下来、比较修改索引前后的情况，或交给 AI 代理。Firexport 在 1 个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <InstallCta slug={guide.slug}>把 Query Insights 导出为 CSV 或 JSON，交给你的 AI 代理试试。</InstallCta>

      <p>
        Query Insights 还会显示索引推荐。在查询所在行打开推荐并保存，索引会立即在数据库中创建。推荐根据过去的记录定期生成，只建议新的复合索引，不会建议修改或删除现有索引。
      </p>

      <p>
        Query Insights 要打开才看得到。设置一个 Cloud Monitoring 提醒政策，让扫描量突然增加时通知你：针对计费的读取单位（
        <code>firestore.googleapis.com/api/billable_read_units</code>）或每个查询扫描的文档数（
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>）设置（
        <Ext href={SRC.metrics}>指标列表</Ext>）。提醒政策也可以让 AI 帮你创建。
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">来源</h2>

      <p>2026-11-20 核对。Enterprise 文档均为 2026-11-18 更新的版本。</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>索引概览</Ext>：没有自动索引
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>、<Ext href={SRC.optimize}>优化查询性能</Ext>：执行树、TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>：各项指标、30 天保留期、索引推荐及其限制
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>计费示例</Ext>、<Ext href={SRC.queryPricing}>查询计费示例</Ext>、
          <Ext href={SRC.quotas}>限额</Ext>：读取单位、Query Explain 的费用、128MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring 指标</Ext>：<code>billable_read_units</code>、
          <code>scanned_documents_counts</code>
        </li>
        <li>Firexport 实测（2026-09-24）：控制台的查询编辑器总是以 analyze 模式执行</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: '在 Firestore Enterprise 中不用索引查询会怎样？',
    answer:
      '会正常执行，不会报错。它会扫描整个集合（TableScan），按扫描的字节数计收读取单位，并在内存中排序。每个查询的内存上限是 128MiB。',
  },
  {
    question: 'Firestore Enterprise 会自动创建单字段索引吗？',
    answer: '不会。它不会自动创建任何索引。即使只有一个 orderBy 的查询，要避免扫描也需要单独的索引。',
  },
  {
    question: '怎么确认查询是否使用了索引？',
    answer:
      '在 Query Explain 中查看执行树最底层的节点。是 TableScan 就表示没有使用索引；使用了索引时会显示该索引的 ID 和字段。',
  },
  {
    question: 'Query Insights 的索引推荐会自动应用吗？',
    answer: '不会。只有打开推荐并自己保存后才会创建。',
  },
];
