import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Simplified Chinese. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and
// anchors. Console control names are in Chinese with the English name in full-width parentheses (the console's language
// follows the account settings and may be English). Written to keep readers from getting confused rather than to tell
// them more. Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>比官方方法简单得多的 Firestore 导出</h1>

      <p className="lead">
        要备份和恢复，请使用官方方法（托管导出）。如果需要 CSV 或 JSON 文件，Firexport 要简单得多。5 万个文档以内用
        Firexport 就够了，超过的话官方方法更合适。
      </p>

      <Updated date={guide.updated}>Firexport 是我们开发的 Chrome 扩展程序。</Updated>

      <h2 id="choose">按用途选择</h2>

      <ChooseMethod
        labels={{
          question: '你需要什么？',
          file: 'CSV、JSON 文件',
          backup: '备份与恢复',
          analysis: 'BigQuery 分析',
          small: '5 万个以内',
          large: '超过 5 万个',
          firexport: 'Firexport',
          firexportLines: ['直接在控制台中', 'CSV、JSON、YAML 文件'],
          official: '官方方法',
          officialLines: ['托管导出、定期备份', '加载到 BigQuery'],
        }}
      />

      <p>
        5 万个文档以内的文件用 Firexport 获取，备份、分析和超过 5 万个文档的文件用官方方法。实际上，一年中用 Firexport
        完成的导出里，有 97.6% 不超过 1 万个文档。
      </p>

      <h2 id="compare">官方方法与 Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th />
              <th>官方方法（托管导出）</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">需要准备</th>
              <td>Blaze 方案、IAM 权限、Cloud Storage 存储桶、gcloud CLI</td>
              <td>Chrome、登录控制台</td>
            </tr>
            <tr>
              <th scope="row">导出结果</th>
              <td>无法直接打开的格式（LevelDB）</td>
              <td>CSV、JSON、JSON Lines、YAML</td>
            </tr>
            <tr>
              <th scope="row">范围</th>
              <td>整个数据库或集合组。导出整个数据库时包括子集合</td>
              <td>一个查询的结果。不包括子集合</td>
            </tr>
            <tr>
              <th scope="row">值</th>
              <td>保持原始类型</td>
              <td>原始值</td>
            </tr>
            <tr>
              <th scope="row">费用</th>
              <td>每个文档读取 1 次 + Cloud Storage 费用</td>
              <td>
                每个文档读取 1 次（控制台运行查询时）。Firexport 不会额外增加读取；只有当你选择把 Enterprise 数据库的查询编辑器截断的较长的值补全为原始值时，才会对含有这些值的文档各多读取 1 次
              </td>
            </tr>
            <tr>
              <th scope="row">恢复</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>不用于备份</td>
            </tr>
            <tr>
              <th scope="row">运行位置</th>
              <td>服务器</td>
              <td>浏览器标签页。已测试到 5 万个文档</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        官方方法用一条命令 <code>gcloud firestore export gs://BUCKET_NAME</code> 导出，再用{' '}
        <code>gcloud firestore import</code> 恢复。导入时，ID 相同的文档会被覆盖。
      </p>

      <h2 id="firexport">用 Firexport 获取文件</h2>

      <ol>
        <li>
          在 <strong>Firestore Database</strong> 中，从<strong>面板视图（Panel view）</strong>切换到
          <strong>查询构建器（Query builder）</strong>。
        </li>
        <li>选好集合后运行查询。如果需要整个集合，就不设 limit 运行。</li>
        <li>
          <strong>点击“导出”，然后选择格式。</strong>
        </li>
      </ol>

      <p>
        <strong>需要子集合时，请运行集合组查询</strong>，并在设置中开启“包含文档路径”。
      </p>

      <InstallCta slug={guide.slug}>直接在 Firebase 控制台中把 Firestore 查询结果下载为文件。</InstallCta>

      <h2 id="size">最多能导出多少</h2>

      <p>
        文件在约 25 MB 以内时，Firexport 就够用。文档大小普通的话，大约是 5 万个；文档较大时，不到这个数量文件就会达到 25
        MB。
      </p>

      <div className="overflow-x-auto">
        <table className="[&_tbody_th]:whitespace-nowrap">
          <thead>
            <tr>
              <th>文件大小</th>
              <th>Firexport 的处理方式</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25 MB 以内</td>
              <td>点击后立即下载</td>
            </tr>
            <tr>
              <td>超过 25 MB</td>
              <td>先询问保存位置，再逐页写入文件。导出的内容不会全部放进标签页的内存</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        逐页写入根据估算的文件大小开启，而不是根据文档数量。所以文档很大的集合也能完整导出，不必担心内存。不过所需时间与文档数量成正比（5
        万个需要 156 秒），因此如果数据经常超过 25 MB，在服务器上运行的官方方法更合适。
      </p>

      <p>查询构建器的 limit 最大为 1 万，要获取更多，请不设 limit 运行查询。</p>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>：Blaze 方案、权限、LevelDB 格式、每个文档的读取费用、导入时覆盖
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>：定期备份、恢复到新数据库
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>：要加载到 BigQuery，导出时需要{' '}
          <code>--collection-ids</code>
        </li>
      </ul>
    </>
  );
}
