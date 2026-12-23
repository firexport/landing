import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何导出 Firestore 安全规则和索引</h1>

      <p className="lead">
        Firebase 控制台会在编辑器中显示 Firestore 安全规则、在表格中显示索引，却没有把其中任何一个保存为文件的按钮。Firebase CLI
        部署的是 <code>firestore.rules</code> 和 <code>firestore.indexes.json</code>{' '}
        这两个文件。要得到它们，有三种方法。哪一种合适，取决于你是否从项目文件夹部署，以及你需要哪个版本的规则。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '不用 CLI，直接从控制台把规则或索引保存为文件',
            what: '用浏览器扩展程序从规则（Rules）和索引（Indexes）标签页导出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '一个用 firebase deploy 进行部署的项目文件夹',
            what: 'firebase init firestore，或 firebase firestore:indexes。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: '只要规则，而且只要一次',
            what: '从规则（Rules）标签页复制。',
            anchor: 'copy-rules',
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
              <th>2. Firebase CLI</th>
              <th>3. 从控制台复制</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">准备工作</th>
              <td>安装一个 Chrome 扩展程序</td>
              <td>Node.js 和 Firebase CLI</td>
              <td>无</td>
            </tr>
            <tr>
              <th scope="row">规则</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>粘贴到文件中</td>
            </tr>
            <tr>
              <th scope="row">旧版本和草稿</th>
              <td>可以，以编辑器显示的为准</td>
              <td>不可以，只有最新发布的规则</td>
              <td>可以</td>
            </tr>
            <tr>
              <th scope="row">索引</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>不可以</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 从 Firebase 控制台导出</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免费的 Chrome
        扩展程序，会在 Firestore 的规则（Rules）和索引（Indexes）标签页上添加一个<strong>导出</strong>
        按钮。无需登录，也不会从你的数据库读取任何内容：Firexport 保存的是控制台已经显示的内容。它在 1
        个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <h3 id="rules">安全规则</h3>

      <ol>
        <li>
          从 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 应用商店安装 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台中，打开 <strong>Firestore Database</strong> &gt; <strong>规则（Rules）</strong>。
        </li>
        <li>要导出旧版本，请在左侧列表中选择它。编辑器中尚未发布的更改会按当前状态导出。</li>
        <li>
          点击编辑器上方那一栏右端的<strong>导出</strong>。Firexport 会把编辑器中的文本保存为{' '}
          <code>firestore.rules</code>。
        </li>
      </ol>

      <p>文件内容与编辑器中的内容逐字节一致，包括注释和空行。</p>

      <figure>
        <img
          src={rulesExport}
          alt="Firebase 控制台中 Firestore 的规则标签页，左侧是以往的版本，规则编辑器上方是 Firexport 添加的“导出”按钮"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>“导出”按钮位于编辑器上方，保存的是你在左侧选择的版本。</figcaption>
      </figure>

      <h3 id="indexes">索引</h3>

      <ol>
        <li>
          打开 <strong>Firestore Database</strong> &gt; <strong>索引（Indexes）</strong>。
        </li>
        <li>
          点击<strong>添加索引（Add index）</strong>旁边的<strong>导出</strong>。
        </li>
      </ol>

      <ul>
        <li>
          Firexport 保存的是 <code>firestore.indexes.json</code>
          ：无论当前显示的是哪张表格，复合索引和字段覆盖（field overrides）都会一起保存，格式与{' '}
          <code>firebase firestore:indexes</code> 输出的相同。对于命名数据库，文件名是{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code>。
        </li>
        <li>
          与 CLI 生成的文件有一处不同：设置了 TTL 政策但没有索引豁免的字段不在其中，因为控制台不会加载这些字段。
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Firebase 控制台中 Firestore 的索引标签页，列出了复合索引，“添加索引”旁边是 Firexport 添加的“导出”按钮"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>“导出”按钮位于“添加索引”旁边。翻动表格的页面不会从你的数据库读取任何内容。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        不用安装 Firebase CLI，直接从控制台导出 Firestore 规则和索引。
      </InstallCta>

      <h2 id="firebase-cli">2. 用 Firebase CLI 下载</h2>

      <p>
        Firebase CLI 在文件夹中设置 Firestore 时会写出这两个文件：<code>firebase init firestore</code>{' '}
        会下载已部署到项目的规则和索引。如果只要索引，<code>firebase firestore:indexes</code> 会输出{' '}
        <code>firestore.indexes.json</code>。两者都免费，都需要 Node.js。
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> 会询问项目和文件名，并写出一个指向这些文件的 <code>firebase.json</code>
          。它下载的是最新发布的规则，而不是旧版本或未发布的草稿。
        </li>
        <li>
          对于 <code>(default)</code> 以外的数据库，请给 <code>firestore:indexes</code> 加上{' '}
          <code>--database &lt;id&gt;</code>。<code>init</code>{' '}
          会询问要设置哪个数据库，但查找规则时不带数据库名称，所以请确认 <code>firestore.rules</code>{' '}
          来自你想要的那个数据库。
        </li>
      </ul>

      <h2 id="copy-rules">3. 从控制台复制规则</h2>

      <p>
        如果只需要一次当前的规则，仅用控制台就够了。打开 <strong>Firestore Database</strong> &gt;{' '}
        <strong>规则（Rules）</strong>，在编辑器中点击一下，按 Ctrl+A（Mac 上为 ⌘A）全选，复制后粘贴到名为{' '}
        <code>firestore.rules</code> 的文件中。要复制旧版本，请先在左侧选择它。
      </p>

      <p>
        索引没有这样的捷径。索引（Indexes）标签页是表格而不是文本，所以要得到索引文件，就得把每个索引手动写进{' '}
        <code>firestore.indexes.json</code>。
      </p>

      <h2 id="deploy">把文件部署回去</h2>

      <p>
        这两个文件要放在一个指明它们的 <code>firebase.json</code> 旁边，也就是{' '}
        <code>firebase init firestore</code> 写出的那个文件：
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        然后运行 <code>firebase deploy --only firestore</code>；只部署其中一个时，改用{' '}
        <code>firestore:rules</code> 或 <code>firestore:indexes</code>。
      </p>

      <ul>
        <li>
          如果项目中有文件未列出的索引，CLI 会把它们列出来，并在删除之前征求你的确认。<code>--force</code>{' '}
          会不经询问直接删除它们。文件中缺少的 TTL 政策不会被删除。
        </li>
        <li>
          加上 <code>--project</code>，就能把同样的规则和索引部署到另一个项目，例如从生产环境部署到预发布环境。
        </li>
        <li>部署的规则会立即对所有客户端生效，所以请先在 Firestore 模拟器中试验更改。</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能下载 Firestore 安全规则吗？',
    answer:
      '没有按钮可以下载。规则（Rules）标签页在编辑器中显示它们，你可以从中复制；firebase init firestore 会把它们下载到 firestore.rules；Firexport 这样的浏览器扩展程序会添加一个“导出”按钮，把它们保存为 firestore.rules。',
  },
  {
    question: '如何把 Firestore 索引导出为 firestore.indexes.json？',
    answer:
      '用 Firebase CLI 运行 firebase firestore:indexes > firestore.indexes.json，或者用 Firexport 从索引（Indexes）标签页导出这个文件。两者都会以 firebase deploy 读取的格式写出复合索引和字段覆盖（field overrides）。',
  },
  {
    question: '如何把 Firestore 索引复制到另一个项目？',
    answer:
      '从第一个项目导出 firestore.indexes.json，然后运行 firebase deploy --only firestore:indexes --project，并带上另一个项目的 ID。新索引会在后台构建，需要该索引的查询在它显示为已启用（Enabled）之前都会失败。',
  },
  {
    question: '可以获取 Firestore 规则的旧版本吗？',
    answer:
      '可以，通过控制台。规则（Rules）标签页在左侧列出以往的版本；选择一个即可查看，然后复制它，或者用 Firexport 导出。firebase init firestore 只会下载最新发布的规则。',
  },
  {
    question: '导出规则或索引会消耗 Firestore 读取次数吗？',
    answer:
      '不会。规则和索引定义不是文档，所以无论通过控制台、CLI 还是 Firexport 保存它们，都不会从你的数据库读取任何内容。',
  },
];
