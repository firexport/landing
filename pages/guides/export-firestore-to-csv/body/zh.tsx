import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何将 Firestore 数据导出为 CSV</h1>

      <p className="lead">
        Firebase 控制台可以显示 Firestore 数据，却没有把它下载为 CSV 的按钮。要从 Firestore 得到 CSV
        文件，有三种实用的方法。哪一种合适，取决于数据量和你愿意做多少准备工作。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '现在就要某一个查询的结果',
            what: '在控制台的查询构建器（Query builder）中运行它，然后用浏览器扩展程序导出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '需要可重复的导出，或按自己的方式组织列',
            what: '一段简短的 Admin SDK 脚本。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大型集合中的每个文档，或者你已经在用 BigQuery',
            what: '用 gcloud 托管导出，再通过 BigQuery 生成 CSV。',
            anchor: 'gcloud-bigquery',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. 控制台 + 扩展程序</th>
              <th>2. Admin SDK 脚本</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">准备工作</th>
              <td>安装一个 Chrome 扩展程序</td>
              <td>Node.js 和 Google Cloud 凭据</td>
              <td>Cloud Storage 存储桶和 BigQuery 数据集</td>
            </tr>
            <tr>
              <th scope="row">需要启用结算</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
            <tr>
              <th scope="row">导出范围</th>
              <td>查询构建器中的一个查询，含其过滤、排序和限制</td>
              <td>代码查询到的任何内容</td>
              <td>整个集合</td>
            </tr>
            <tr>
              <th scope="row">时间戳</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">映射和数组</th>
              <td>一个单元格内的 JSON</td>
              <td>一个单元格内的 JSON</td>
              <td>经扁平化查询后，一个单元格内的 JSON</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 从 Firebase 控制台导出</h2>

      <p>
        Firebase 控制台的 Firestore 页面有一个<strong>查询构建器（Query builder）</strong>，可以运行查询并把结果显示在
        表格中，但没有任何下载它们的办法。<a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>{' '}
        是一款免费的 Chrome 扩展程序，会在这些结果旁边添加一个“导出”按钮。
      </p>

      <ol>
        <li>
          从 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 应用商店安装 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台中打开 <strong>Firestore Database</strong>，从<strong>面板视图（Panel view）</strong>切换到
          <strong>查询构建器（Query builder）</strong>（“数据”标签页的右上角）。
        </li>
        <li>
          在<strong>查询范围（Query scope）</strong>和<strong>路径（Path）</strong>下选择集合，需要的话添加过滤条件或限制，
          然后点击<strong>运行（Run）</strong>。
        </li>
        <li>
          点击结果上方的<strong>导出</strong>。Firexport 会遍历结果的每一页，下载一个 CSV 文件。要导出 JSON，打开按钮旁的{' '}
          <strong>⋮</strong> 菜单并选择<strong>导出为 JSON</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Firebase 控制台中的 Firestore 查询构建器，以及 Firexport 在查询结果上方添加的“导出”按钮"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>“导出”按钮位于查询构建器结果的上方。</figcaption>
      </figure>

      <p>文件中会包含：</p>
      <ul>
        <li>一个文档 ID（Document ID）列，然后是每个字段一列，顺序与控制台表格一致。</li>
        <li>
          值与 Firestore 中存储的一致，而不是控制台显示的样子：ISO 8601
          时间戳、完整的引用路径、地理位置点以及未截断的映射和数组，都从控制台已加载的数据中还原。
        </li>
      </ul>

      <p>
        无需服务账号密钥，也无需设置结算：它在你已登录的控制台会话中运行，文件在浏览器内生成。它一次导出一个查询，
        所以子集合只有在作为集合组查询时才会一起导出。它可在 Chrome 及其他基于 Chromium 的浏览器中运行。Firexport
        在 1 个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <InstallCta slug={guide.slug}>
        不用脚本、不用服务账号密钥，直接从控制台导出你的下一个 Firestore 查询。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 脚本导出</h2>

      <p>
        如果你不想用扩展程序，或者导出需要按计划运行，一段使用 Firebase Admin SDK 的简短 Node.js 脚本就能搞定。它需要一个
        能读取 Firestore 的账号：项目 Owner 或 Editor，或者 Cloud Datastore Viewer 角色。
      </p>

      <ol>
        <li>
          安装 SDK：<code>npm install firebase-admin</code>
        </li>
        <li>
          登录以获取本地凭据：<code>gcloud auth application-default login</code>。在服务器上，改为让{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服务账号密钥。
        </li>
        <li>
          把下面的脚本保存为 <code>export-to-csv.mjs</code>，替换 <code>your-project-id</code>，然后运行{' '}
          <code>node export-to-csv.mjs users</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          要导出所有父文档下的某个子集合，把 <code>db.collection</code> 改为 <code>db.collectionGroup</code>。
        </li>
        <li>脚本在写入文件之前会把所有行放在内存中。如果有数百万个文档，请使用方法 3。</li>
      </ul>

      <h2 id="gcloud-bigquery">3. 用 gcloud 和 BigQuery 导出</h2>

      <p>
        Firestore 的托管导出会把备份以 Firestore 自己的格式写入 Cloud Storage，而不是 CSV。BigQuery 可以加载这种格式并
        写出 CSV。这是大型集合的路线，但需要启用结算（Blaze 方案），以及运行导出和写入存储桶的权限。Google 的
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=zh-cn" target="_blank" rel="noopener noreferrer">
          导出和导入文档
        </a>
        列出了所需角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery 无法把嵌套列写入 CSV，而从 Firestore 导出加载的每个表都有一个：保存文档 ID 的 <code>__key__</code>。
        所以先用查询做一份扁平副本，把映射和数组变成 JSON 文本，再提取它。
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery 每个文件最多写入 1 GB。更多数据请使用通配符，例如 <code>gs://YOUR_BUCKET/users-*.csv</code>。
        </li>
        <li>导出按每个文档一次文档读取计费。完成后删除导出文件夹，以免继续占用 Cloud Storage。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 Firestore 数据导出为 CSV 吗？',
    answer:
      '不能。Firebase 控制台的 Firestore 页面没有下载按钮。托管导出（Google Cloud 控制台的导入/导出页面，或 gcloud firestore export）会把 Firestore 自有格式的备份写入 Cloud Storage。它用于恢复数据，而不是在电子表格中打开。',
  },
  {
    question: '导出 Firestore 数据要花钱吗？',
    answer:
      '每种方法都会至少读取一次每个导出的文档，Firestore 会把这些计为文档读取。在每日免费配额内不花钱。托管导出还需要项目启用结算，其文件在删除之前会一直占用 Cloud Storage。',
  },
  {
    question: '如何导出子集合？',
    answer:
      '把它作为集合组来查询。在控制台中，在查询构建器的查询范围（Query scope）里选择集合组（Collection group）。在脚本中，用 db.collectionGroup() 代替 db.collection()。使用 gcloud 时，把子集合的 ID 传给 --collection-ids。',
  },
  {
    question: '可以改为导出 JSON 吗？',
    answer:
      '可以。Firexport 的导出菜单中有“导出为 JSON”。脚本可以用 JSON.stringify(rows) 代替 CSV。在 BigQuery 中，bq extract --destination_format=NEWLINE_DELIMITED_JSON 会保持映射和数组的嵌套结构。',
  },
];
