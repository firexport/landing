import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何将 CSV 和 JSON 导入 Firestore</h1>

      <p className="lead">
        Firebase 控制台只能用添加文档（Add document）一次添加一个 Firestore 文档，没有加载文件的按钮。Google 自己的导入工具{' '}
        <code>gcloud firestore import</code> 只读取 Firestore 自己的导出文件，不读取 CSV 或 JSON。要把文件导入集合，有三种方法。哪一种合适，取决于文件的大小和来源。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '现在就要把一个 CSV 或 JSON 文件导入一个集合',
            what: '用浏览器扩展程序从控制台的面板视图（Panel view）导入。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '非常大的文件、按计划运行的任务，或需要按自己的方式转换',
            what: '一段简短的 Admin SDK 脚本。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '来自另一个项目或备份的整个数据库',
            what: '用 gcloud 托管导出和导入（它不读取 CSV 或 JSON）。',
            anchor: 'gcloud-import',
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
              <th>3. gcloud 托管导入</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">准备工作</th>
              <td>安装一个 Chrome 扩展程序，连接你的 Google 账号</td>
              <td>Node.js 和 Google Cloud 凭据</td>
              <td>Cloud Storage 存储桶和 gcloud</td>
            </tr>
            <tr>
              <th scope="row">可读取</th>
              <td>CSV、JSON、JSON Lines 或粘贴的文本</td>
              <td>CSV、JSON、JSON Lines（取决于你的代码读取什么）</td>
              <td>只有 Firestore 自己的导出文件</td>
            </tr>
            <tr>
              <th scope="row">字段类型</th>
              <td>按字段选择，附预览</td>
              <td>由你的代码转换</td>
              <td>沿用导出中的类型</td>
            </tr>
            <tr>
              <th scope="row">已有文档</th>
              <td>保留、替换或合并</td>
              <td>创建、覆盖或合并</td>
              <td>被覆盖</td>
            </tr>
            <tr>
              <th scope="row">需要启用结算</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 从 Firebase 控制台导入</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免费的 Chrome
        扩展程序，会在 Firestore 的面板视图中每个集合的<strong>添加文档（Add document）</strong>
        行右端添加一个导入图标。它使用你连接的 Google 账号写入，因此无需设置服务账号密钥，也无需编写代码。
      </p>

      <ol>
        <li>
          从 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 应用商店安装 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台中，以<strong>面板视图（Panel view）</strong>打开 <strong>Firestore Database</strong> &gt;{' '}
          <strong>数据（Data）</strong>，然后点击要导入的集合。
        </li>
        <li>
          点击<strong>添加文档（Add document）</strong>行右端的导入图标。
        </li>
        <li>
          选择或拖放一个 CSV、JSON 或 JSON Lines 文件，或者切换到<strong>粘贴文本</strong>并点击
          <strong>读取</strong>。
        </li>
        <li>检查每个字段的类型以及文档 ID 的来源，并选择文档已存在时如何处理。</li>
        <li>
          第一次使用时，窗口会要求你<strong>连接 Google 账号</strong>
          ：选择能写入该项目的账号，并在 Google 的窗口中允许访问。然后点击<strong>导入</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="Firebase 控制台中 Firestore 的面板视图，以及 Firexport 在“添加文档”行末端添加的导入图标"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>导入图标位于你要填充的集合中“添加文档”的右端。</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="读取 CSV 后的导入窗口：三个文档、八个字段，每个字段都选好了类型"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>每一列都会成为一个字段，并带有建议的类型。Document ID 列会成为文档的 ID。</figcaption>
      </figure>

      <h3 id="field-types">字段类型和文档 ID</h3>

      <ul>
        <li>
          CSV 的单元格是文本，JSON 也没有时间戳或引用。所以 Firexport 会根据每个字段的值为它建议一个类型：字符串、整数、数字
          (double)、布尔值、时间戳、引用、地理位置或字节 (base64)，或者不导入。只有当所有值都符合某个类型时，它才会建议该类型，而且每一个你都可以更改。
        </li>
        <li>
          时间戳可以是 ISO 8601（<code>2026-10-01T09:30:00Z</code>）、按浏览器时区解读的{' '}
          <code>2026-10-01 09:30:00</code>，或毫秒数。引用可以是 <code>users/u1</code>{' '}
          这样的路径。映射和数组中的值保持各自的 JSON 类型，所以嵌套数据应放在 JSON 中：CSV 的一列始终是一个顶级字段。
        </li>
        <li>
          文档 ID 可以来自你选择的一列、JSON 对象的键，也可以是新的随机 ID。名为 <code>Document ID</code>{' '}
          的列会被自动选中，所以 Firexport 导出的文件可以原样导入。以路径形式写的 ID（如 <code>/users/u1</code>
          ）使用最后一段。
        </li>
        <li>
          预览会按写入时的样子显示第一个文档，以及每个值的类型。无法写入的行，例如值不符合其类型或 ID
          重复，会在发送任何内容之前被列出并排除。
        </li>
      </ul>

      <h3 id="existing-documents">文档已存在时</h3>

      <p>
        <strong>保留原文档</strong>是默认选项，只创建新文档：ID 已存在的行会失败并被列出。<strong>替换</strong>
        让文档只包含文件中的字段。<strong>合并</strong>
        写入文件中的字段（包括映射内部），并保留文档的其他字段。新的随机 ID 永远不会与现有文档重复。
      </p>

      <figure>
        <img
          src={importRun}
          alt="针对已有文档的三个选项、第一个文档及其类型的预览，以及“导入 3 个文档”按钮"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>开始之前，窗口会告诉你文档将写入哪里。</figcaption>
      </figure>

      <p>
        每个文档计为一次 Firestore 写入，费用计入该项目。Firexport 每秒最多发送 500
        次写入，并会重试因临时原因失败的写入。所有行都写入后，窗口会关闭并显示一条简短的通知；如果有失败的行，它会列出这些行，提供
        CSV 报告，并且可以继续导入。写入使用所连接账号的权限，因此不受安全规则约束。你的文件从浏览器直接发送到
        Google，从不发送给我们。文件和粘贴的文本最大可达 100 MB。
      </p>

      <InstallCta slug={guide.slug}>
        不用脚本、不用服务账号密钥，直接从控制台把 CSV 或 JSON 文件导入 Firestore。
      </InstallCta>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 脚本导入</h2>

      <p>
        如果文件超过 100 MB、导入需要按计划运行，或者需要按自己的方式转换，一段使用 Firebase Admin SDK 的 Node.js
        脚本可以自行写入这些行。下面的脚本可读取带标题行的 CSV、JSON 数组、以文档 ID 为键的 JSON 对象或 JSON
        Lines，并为每一行写入一个文档。它需要一个能写入 Firestore 的账号：项目 Owner 或 Editor，或者 Cloud Datastore User
        角色。
      </p>

      <ol>
        <li>
          安装 SDK 和一个 CSV 解析器：<code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          登录以获取本地凭据：<code>gcloud auth application-default login</code>。在服务器上，改为让{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服务账号密钥。
        </li>
        <li>
          把下面的脚本保存为 <code>import-to-firestore.mjs</code>，替换 <code>your-project-id</code>，把{' '}
          <code>TYPES</code> 设为你的字段，然后运行 <code>node import-to-firestore.mjs orders.csv orders</code>。
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          CSV 的单元格是文本：脚本只转换 <code>TYPES</code>{' '}
          中列出的字段，其余的保留为字符串。空单元格会让文档中缺少该字段。JSON
          的值保持各自的类型，映射和数组按原样写入，但直接位于另一个数组中的数组除外，因为 Firestore 不接受这种数组。
        </li>
        <li>
          写入任何内容之前，每一行都会先完成转换，所以遇到错误的值时，脚本会停下并指出它所在的行和字段，而不是留下只导入了一半的数据。
        </li>
        <li>
          当 <code>MODE</code> 设为 <code>&apos;create&apos;</code> 时，已有文档保持不变，它们所在的行会被列为失败。
          <code>&apos;set&apos;</code> 会替换这些文档，<code>&apos;merge&apos;</code>{' '}
          会添加文件中的字段。没有 ID 的行每次运行都会得到新的随机 ID，所以把脚本运行两次会让这些行重复。
        </li>
        <li>
          <code>BulkWriter</code> 会批量写入，从每秒 500 次开始，按 Firestore 的 500/50/5
          规则允许的速度逐步提高，并重试因临时原因失败的写入。集合可以是子集合路径，例如 <code>users/u1/orders</code>
          。与方法 1 一样，它会绕过安全规则，每个文档计为一次写入。
        </li>
      </ul>

      <h2 id="gcloud-import">3. 用 gcloud 托管导入复制整个数据库</h2>

      <p>
        <code>gcloud firestore import</code> 是 Firestore 的托管导入，在 Google Cloud 控制台中 Firestore
        的导入/导出页面上也能使用。它只读取 <code>gcloud firestore export</code> 以 Firestore 自己的格式写入 Cloud Storage
        存储桶的内容，不读取 CSV 或 JSON。用它来恢复备份，或者把集合连同其类型一起从一个项目或数据库复制到另一个。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>必须启用结算（Blaze 方案）。导入按每个文档一次写入计费。</li>
        <li>导入会覆盖 ID 相同的文档，其他文档保持不变。它不会触发 Cloud Functions。</li>
        <li>
          你的账号需要 Owner、Cloud Datastore Owner 或 Cloud Datastore Import Export Admin
          角色。要从另一个项目的存储桶导入，目标项目的 Firestore 服务代理{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code> 需要拥有该存储桶的访问权限。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能把 CSV 或 JSON 文件导入 Firestore 吗？',
    answer:
      '不能。Firestore 的“数据”标签页只能用添加文档（Add document）一次添加一个文档，而 gcloud firestore import 只读取 Firestore 自己的导出文件。要加载 CSV 或 JSON 文件，需要使用 Admin SDK 脚本，或者像 Firexport 这样在控制台中添加导入功能的浏览器扩展程序。',
  },
  {
    question: '如何把 JSON 文件导入 Firestore？',
    answer:
      '使用由对象组成的 JSON 数组（每个对象一个文档），或以文档 ID 为键的对象。在 Firexport 中，点击集合的添加文档（Add document）行上的导入图标并选择文件；映射和数组保持各自的 JSON 类型。使用 Admin SDK 时，读取文件并用 BulkWriter 写入每个对象，如上面的脚本所示。',
  },
  {
    question: '时间戳和引用如何导入？',
    answer:
      'CSV 和 JSON 无法携带 Firestore 类型，所以文件中的时间戳在被转换之前只是文本。在 Firexport 中，把字段的类型设为时间戳、引用或地理位置时就会转换。在脚本中，请自行转换，例如使用 Timestamp.fromDate(new Date(value)) 或 db.doc(path)。',
  },
  {
    question: '导入时安全规则会生效吗？',
    answer:
      '不会。Firexport 的导入、Admin SDK 和 gcloud 都使用某个账号的 IAM 权限写入，而安全规则只对客户端 SDK 生效。导入之前请检查数据和账号。',
  },
  {
    question: '导入 Firestore 要花多少钱？',
    answer:
      '无论用哪种方法，每个导入的文档都计为一次写入。在免费的 Spark 方案中，这会占用每天 20,000 次写入的配额，超出后写入会失败，直到配额重置。在 Blaze 方案中，超出免费额度的写入按数据库所在位置的费率计费。',
  },
];
