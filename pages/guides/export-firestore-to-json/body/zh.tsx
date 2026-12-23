import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>如何将 Firestore 数据导出为 JSON</h1>

      <p className="lead">
        Realtime Database 在 Firebase 控制台里有“导出 JSON”按钮，Firestore 没有。要把 Firestore 文档以 JSON
        形式导出，有三种实用的方法，从一个查询的结果到包含子集合的整个集合都能覆盖。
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
            when: '带子集合的集合，或需要可重复的导出',
            what: '一段简短的 Admin SDK 脚本。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '大型集合中的每个文档，或者你已经在用 BigQuery',
            what: '用 gcloud 托管导出，再通过 BigQuery 生成 JSON。',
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
              <th scope="row">文件</th>
              <td>一个 JSON 数组</td>
              <td>一个 JSON 数组</td>
              <td>换行分隔的 JSON，每行一个文档</td>
            </tr>
            <tr>
              <th scope="row">子集合</th>
              <td>单独导出，作为集合组查询</td>
              <td>嵌套在每个文档下（可选）</td>
              <td>单独导出，每个集合 ID 一张表</td>
            </tr>
            <tr>
              <th scope="row">时间戳</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery 时间戳文本</td>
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
          打开<strong>导出</strong>按钮旁的 <strong>⋮</strong> 菜单并选择<strong>导出为 JSON</strong>。Firexport
          会遍历结果的每一页，下载一个 JSON 文件。（“导出”按钮本身保存的是 CSV。）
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
        <figcaption>“导出”按钮及其 ⋮ 菜单位于查询构建器结果的上方。</figcaption>
      </figure>

      <p>
        文件是一个 JSON 数组，每个文档一个对象：先是 <code>Document ID</code> 键，然后是文档的字段。数字、布尔值和
        null 保持它们的 JSON 类型，映射和数组以嵌套形式输出，即使被控制台用“…”截断，也会完整写出。
        控制台只以文本显示的时间戳、地理位置点和引用，会从控制台已加载的数据中还原：
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        无需服务账号密钥，也无需设置结算：它在你已登录的控制台会话中运行，文件在浏览器内生成。
        它可在 Chrome 及其他基于 Chromium 的浏览器中运行。Firexport 在 1 个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <InstallCta slug={guide.slug}>
        不用脚本、不用服务账号密钥，直接从控制台把你的下一个 Firestore 查询导出为 JSON。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 脚本导出</h2>

      <p>
        一段使用 Firebase Admin SDK 的简短 Node.js 脚本可以导出整个集合，还能深入子集合，这是另外两种方法都做不到的。
        它需要一个能读取 Firestore 的账号：项目 Owner 或 Editor，或者 Cloud Datastore Viewer 角色。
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
          把下面的脚本保存为 <code>export-to-json.mjs</code>，替换 <code>your-project-id</code>，然后运行{' '}
          <code>node export-to-json.mjs users</code>。加上 <code>--subcollections</code> 可以包含每个文档的子集合。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          使用 <code>--subcollections</code> 时，每个拥有子集合的文档都会得到一个存放它们的 <code>__collections__</code>{' '}
          键，并按实际深度嵌套。查找子集合每个文档要多发一次请求，所以大型集合会更慢。
        </li>
        <li>
          本身不存在的文档（控制台把它的 ID 显示为斜体）下的子集合，从父集合是够不到的。这类子集合请按集合组导出。
        </li>
        <li>脚本在写入文件之前会把所有内容放在内存中。如果有数百万个文档，请使用方法 3。</li>
      </ul>

      <h2 id="gcloud-bigquery">3. 用 gcloud 和 BigQuery 导出</h2>

      <p>
        Firestore 的托管导出会把备份以 Firestore 自己的格式写入 Cloud Storage，而不是 JSON。BigQuery 可以加载这种格式并
        以 JSON 重新写出。这是大型集合的路线，但需要启用结算（Blaze 方案），以及运行导出和写入存储桶的权限。Google 的
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=zh-cn" target="_blank" rel="noopener noreferrer">
          导出和导入文档
        </a>
        列出了所需角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          文件是换行分隔的 JSON：每行一个文档，而不是一个数组。要把它变成数组，运行{' '}
          <code>jq -s . users.json &gt; users-array.json</code>。
        </li>
        <li>
          映射和数组保持嵌套。每一行还有一个来自导出的 <code>__key__</code> 对象，里面存放着文档 ID。
        </li>
        <li>
          BigQuery 每个文件最多写入 1 GB。更多数据请使用通配符，例如 <code>gs://YOUR_BUCKET/users-*.json</code>。
        </li>
        <li>导出按每个文档一次文档读取计费。完成后删除导出文件夹，以免继续占用 Cloud Storage。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 Firestore 数据导出为 JSON 吗？',
    answer:
      '不能。Realtime Database 的数据查看器菜单里有“导出 JSON”，但 Firestore 的“数据”标签页没有下载功能。托管导出（Google Cloud 控制台的导入/导出页面，或 gcloud firestore export）会把 Firestore 自有格式的备份写入 Cloud Storage，而不是 JSON。',
  },
  {
    question: '为什么 Firestore REST API 返回 {"stringValue": "..."} 这样的值？',
    answer:
      'REST API 会把每个字段包在它的类型里：stringValue、integerValue、timestampValue、mapValue 等等。它是 JSON，但不是你文档本来的形状。Admin SDK（方法 2）会替你解开这些类型。',
  },
  {
    question: '可以把 JSON 导回 Firestore 吗？',
    answer:
      '不能直接导回。gcloud firestore import 只读取托管导出，而这些 JSON 文件都不是托管导出。要加载 JSON 文件，请用脚本写回去（Admin SDK 的 BulkWriter 能处理大批量写入）。如果目标是恢复数据，请使用托管导出和导入，而不是 JSON。',
  },
  {
    question: '导出 Firestore 数据要花钱吗？',
    answer:
      '每种方法都会至少读取一次每个导出的文档，Firestore 会把这些计为文档读取。在每日免费配额内不花钱。托管导出还需要项目启用结算，其文件在删除之前会一直占用 Cloud Storage。',
  },
];
