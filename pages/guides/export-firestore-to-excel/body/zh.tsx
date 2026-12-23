import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Simplified Chinese. The console's and Excel's controls are named in Chinese with the English name in parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>带重音的文字或非拉丁文字乱码：“José Müller”显示为“JosÃ© MÃ¼ller”</>,
    cause: <>CSV 是不带字节顺序标记（BOM）的 UTF-8，所以 Excel 用系统的旧版编码来读取</>,
    fix: <>使用以 BOM 开头的 CSV（Firexport 的就是），或把<strong>文件原始格式（File Origin）</strong>设为 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>每一行都挤在 A 列里</>,
    cause: <>你所在地区的列表分隔符是分号（欧洲常见），而文件用的是逗号</>,
    fix: <>把<strong>分隔符（Delimiter）</strong>设为逗号</>,
  },
  {
    symptom: <>“00123”变成 123，20 位的 ID 变成 1.23457E+19</>,
    cause: <>Excel 会把任何看起来像数字的内容转成数字，而数字只保留 15 位</>,
    fix: <>把数据类型检测设为<strong>不检测数据类型（Do not detect data types）</strong>，让每一列都以文本导入</>,
  },
  {
    symptom: <>时间戳按文本而不是按日期排序</>,
    cause: <>直接打开时，Excel 会把 2026-08-24T04:16:09Z 这样的 ISO 8601 文本留作文本。关闭类型检测后，每一列都是文本</>,
    fix: <>在<strong>转换数据（Transform Data）</strong>中把该列的类型改为日期/时间/时区</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>如何将 Firestore 数据导出到 Excel</h1>

      <p className="lead">
        Excel 无法直接读取 Firestore，所以每条路线都要经过一个文件：在 Excel 中打开的 CSV，或由脚本替你写出的 .xlsx。
        拿到文件是容易的部分。打开它时不让 Excel 弄乱文字、丢掉前导零或把所有内容塞进一列，才是大多数人卡住的地方，
        本指南也会讲到这些。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '现在就要某一个查询的结果',
            what: '在控制台的查询构建器（Query builder）中用浏览器扩展程序导出 CSV，然后通过数据 > 从文本/CSV（Data > From Text/CSV）导入。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '整个集合，且数字和日期已经带有正确类型',
            what: '一段写出 .xlsx 文件的 Admin SDK 脚本。',
            anchor: 'admin-sdk-script',
            method: '方法 2',
          },
          {
            when: '用 Google 表格而不是 Excel',
            what: '通过文件 > 导入（File > Import）导入任一文件。',
            anchor: 'google-sheets',
            method: 'Google 表格',
          },
        ]}
      />

      <h2 id="firebase-console">1. 从 Firebase 控制台导出 CSV，然后在 Excel 中打开</h2>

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
          点击结果上方的<strong>导出</strong>。Firexport 会遍历结果的每一页，下载一个 CSV 文件。
        </li>
        <li>
          在 Excel 中，转到<strong>数据 &gt; 从文本/CSV（Data &gt; From Text/CSV）</strong>（“获取和转换数据”组），选择文件，
          检查预览，然后点击<strong>加载（Load）</strong>。如果预览看起来不对，下面的表格会告诉你该改哪个设置。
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

      <p>
        Firexport 的 CSV 以 UTF-8 字节顺序标记开头，所以即使你只是双击文件，Excel 也能正确读取非英文文字。不过双击仍会让
        Excel 猜测分隔符和类型，这就是为什么导入对话框是更稳妥的路线。Firexport 会写出 Excel
        能转换成日期的 ISO 8601 时间戳，并还原被控制台用“…”截断的长映射和数组。它在 1 个已激活的项目中免费，Pro
        可用于所有项目。
      </p>

      <InstallCta slug={guide.slug}>
        直接从控制台把你的下一个 Firestore 查询导出为能在 Excel 中干净打开的 CSV。
      </InstallCta>

      <h3 id="csv-problems">当 Excel 把 CSV 弄坏时</h3>

      <p>
        无论你用哪种方式导出，任何 CSV 都可能出现这些问题。所有修复都在<strong>从文本/CSV（From Text/CSV）</strong>预览的设置里。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>你看到的现象</th>
              <th>原因</th>
              <th>修复</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        映射和数组会以文本形式放在一个单元格里，因为一个单元格只能放一个值。如果你需要把它们的字段拆成列，在
        <strong>转换数据（Transform Data）</strong>中选中该列，使用<strong>解析 &gt; JSON（Parse &gt; JSON）</strong>，然后展开。
        这要求每个单元格都是有效的 JSON，Firexport 和下面的脚本总会这样写。
      </p>

      <h2 id="admin-sdk-script">2. 用 Admin SDK 脚本写出 .xlsx 文件</h2>

      <p>
        脚本可以跳过 CSV 这一步，直接写出 Excel 工作簿，每个单元格一开始就是正确的类型：数字是数字，时间戳是日期，ID
        是文本，所以不会丢掉前导零。它需要 Node.js 和一个能读取 Firestore 的账号：项目 Owner 或 Editor，或者 Cloud
        Datastore Viewer 角色。
      </p>

      <ol>
        <li>
          安装 Admin SDK 和 ExcelJS：<code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          登录以获取本地凭据：<code>gcloud auth application-default login</code>。在服务器上，改为让{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code> 指向服务账号密钥。
        </li>
        <li>
          把下面的脚本保存为 <code>export-to-excel.mjs</code>，替换 <code>your-project-id</code>，然后运行{' '}
          <code>node export-to-excel.mjs users</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          工作簿有一个以集合命名的工作表，带有加粗且冻结的标题行：一个 <code>documentId</code> 列，然后是每个字段一列。
        </li>
        <li>
          时间戳是显示为 <code>yyyy-mm-dd hh:mm:ss</code> 的 Excel 日期，采用 UTC。映射、数组和地理位置点是 JSON 文本，
          引用是文档路径。
        </li>
        <li>
          一个 Excel 工作表可容纳 1,048,576 行，脚本在写入文件之前会把每一行都放在内存中。对于更大的集合，请使用
          <Link href={guidePath('export-firestore-to-csv')}>CSV 指南</Link>中的 gcloud 和 BigQuery 路线。
        </li>
      </ul>

      <h2 id="google-sheets">Google 表格</h2>

      <p>
        Google 表格可以打开这两种文件。转到<strong>文件 &gt; 导入（File &gt; Import）</strong>，上传 CSV 或 .xlsx，
        然后选择放到哪里（新建电子表格、新建工作表或当前工作表）。
      </p>

      <ul>
        <li>对于 CSV，把分隔符设为<strong>逗号</strong>（或保留“自动检测”）。</li>
        <li>
          如果你的数据里有带前导零的 ID、电话号码或代码，请取消勾选
          <strong>将文本转换为数字、日期和公式（Convert text to numbers, dates, and formulas）</strong>。否则表格会把
          “00123”变成 123。
        </li>
        <li>一个电子表格所有工作表加起来最多可容纳 1000 万个单元格。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Excel 能直接连接 Firestore 吗？',
    answer:
      '没有内置连接器：Excel 的“获取数据”里没有 Firestore 数据源。你需要先导出一个文件，要么是 Excel 导入的 CSV，要么是脚本写出的 .xlsx，如本指南所示。',
  },
  {
    question: '为什么 Excel 在我的 CSV 里显示“JosÃ©”这样的乱码？',
    answer:
      '文件是 UTF-8 但没有字节顺序标记，所以 Excel 用系统的旧版编码来读取。请使用以 BOM 开头的 CSV（Firexport 的就是），或通过数据 > 从文本/CSV（Data > From Text/CSV）导入并把文件原始格式（File Origin）设为 65001: Unicode (UTF-8)。',
  },
  {
    question: 'Excel 或 Google 表格能容纳多少行？',
    answer:
      '一个 Excel 工作表可容纳 1,048,576 行，一个单元格最多 32,767 个字符。一个 Google 表格电子表格总共可容纳 1000 万个单元格。对于更大的集合，请用 gcloud 和 BigQuery 导出为 CSV，并在那里处理数据。',
  },
  {
    question: '导出 Firestore 数据要花钱吗？',
    answer:
      '每种方法都会至少读取一次每个导出的文档，Firestore 会把这些计为文档读取。在每日免费配额内不花钱。',
  },
];
