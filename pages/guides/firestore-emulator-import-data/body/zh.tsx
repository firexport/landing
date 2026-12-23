import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何将生产环境 Firestore 数据导入模拟器</h1>

      <p className="lead">
        Firestore 模拟器启动时是空的，停止后会忘掉所有数据。Firebase
        的文档讲了如何保存和加载模拟器自己的数据，却没有讲如何把生产环境数据放进去。有三种方法。把数据加载一次并保存到文件夹，之后模拟器每次启动都会带着这些数据。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '一个集合的样本，任何方案都适用',
            what: '用浏览器扩展程序从控制台导出为 JSON，再用一段简短的脚本写入模拟器。',
            anchor: 'firexport-json',
            method: '方法 1',
          },
          {
            when: '带子集合的集合，每种类型都完整保留',
            what: '一段从生产环境读取、写入模拟器的 Admin SDK 脚本。',
            anchor: 'admin-sdk-copy',
            method: '方法 2',
          },
          {
            when: '整个数据库，使用 Blaze 方案',
            what: '托管导出，下载后用 --import 启动。',
            anchor: 'managed-export',
            method: '方法 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport JSON + 填充脚本</th>
              <th>2. Admin SDK 复制</th>
              <th>3. 托管导出 + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">得到的数据</th>
              <td>一个查询的结果</td>
              <td>你指定的集合，连同子集合</td>
              <td>整个数据库</td>
            </tr>
            <tr>
              <th scope="row">字段类型</th>
              <td>保留数字、映射和数组；时间戳、地理位置点和引用由脚本转换</td>
              <td>全部保留</td>
              <td>全部保留</td>
            </tr>
            <tr>
              <th scope="row">需要启用结算</th>
              <td>不需要</td>
              <td>不需要</td>
              <td>需要（Blaze 方案）</td>
            </tr>
            <tr>
              <th scope="row">计费的读取次数</th>
              <td>结果中每个文档约一次</td>
              <td>每个文档两次（读取文档本身，并列出它的子集合）</td>
              <td>每个文档一次，另加存储桶的存储费用</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        三种方法都需要 Firebase CLI 和 Java 21 或更高版本：firebase-tools 15 会提示“firebase-tools no longer supports Java
        version before 21”并停止。写入模拟器不花钱，读取生产环境则要花钱。
      </p>

      <h2 id="firexport-json">1. 用 Firexport 导出 JSON，再向模拟器填充数据</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> 是一款免费的 Chrome
        扩展程序，会在 Firebase 控制台中 Firestore 的查询构建器（Query builder）里添加一个“导出”按钮。把生产环境的样本导出为
        JSON，再由一段简短的 Admin SDK 脚本把它写入模拟器。全程不需要结算，也不需要服务账号密钥。Firexport
        在 1 个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <ol>
        <li>
          从 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 应用商店安装 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台中打开 <strong>Firestore Database</strong>，切换到<strong>查询构建器（Query builder）</strong>
          ，选择集合，为想要的样本添加限制或过滤条件，然后点击<strong>运行（Run）</strong>。
        </li>
        <li>
          打开<strong>导出</strong>旁的 <strong>⋮</strong> 菜单并选择<strong>导出为 JSON</strong>。
        </li>
        <li>
          启动模拟器：<code>{START_EMULATOR}</code>
        </li>
        <li>
          运行 <code>npm install firebase-admin</code>，把下面的脚本保存为 <code>seed-emulator.mjs</code>，把{' '}
          <code>your-project-id</code> 设为模拟器的项目 ID，把 <code>TYPES</code> 设为你的字段，然后运行{' '}
          <code>node seed-emulator.mjs orders.json orders</code>。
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
        <figcaption>“导出为 JSON”位于“导出”按钮旁的 ⋮ 菜单中。</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          脚本在创建客户端之前设置 <code>FIRESTORE_EMULATOR_HOST</code>，所以只会写入模拟器。在模拟器中，Admin SDK
          的写入同样绕过安全规则，再次运行会覆盖 ID 相同的文档。
        </li>
        <li>
          JSON 会保留数字、布尔值、null、映射和数组。时间戳、地理位置点和引用会变成文本：把这些字段列在{' '}
          <code>TYPES</code> 中（<code>settings.updatedAt</code> 可以深入映射内部），否则它们会保留为字符串。
        </li>
        <li>
          Firexport 会完整写出这些值：ISO 8601 时间戳、完整的引用路径，以及以纬度和经度表示的地理位置点。
        </li>
        <li>
          对于子集合，请以集合组的形式运行查询，并在菜单的<strong>设置</strong>中开启<strong>包含文档路径</strong>
          。这样每一行都会有 <code>Document Path</code>，脚本会把每个文档写到该路径，因此可以省略集合参数。
        </li>
      </ul>

      <InstallCta slug={guide.slug}>从控制台把生产环境的样本导出为 JSON，再用它向模拟器填充数据。</InstallCta>

      <h2 id="admin-sdk-copy">2. 用 Admin SDK 脚本从生产环境复制</h2>

      <p>
        这个脚本用你自己的凭据从生产环境读取你指定的集合，并把每个文档写到模拟器中的相同路径，子集合也包括在内。值保持各自的
        Firestore 类型：时间戳、地理位置点、字节和引用。你的账号需要读取权限：Owner、Editor 或 Cloud Datastore Viewer。
      </p>

      <ol>
        <li>
          安装 SDK：<code>npm install firebase-admin</code>
        </li>
        <li>
          登录以获取本地凭据：<code>gcloud auth application-default login</code>
        </li>
        <li>
          用相同的项目 ID 启动模拟器：<code>{START_EMULATOR}</code>
        </li>
        <li>
          把脚本保存为 <code>copy-to-emulator.mjs</code>，设置 <code>PROJECT_ID</code>，然后在没有设置{' '}
          <code>FIRESTORE_EMULATOR_HOST</code> 的 shell 中运行 <code>node copy-to-emulator.mjs users orders</code>。
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          它需要两个应用，因为 <code>FIRESTORE_EMULATOR_HOST</code> 会把每个 Admin SDK
          客户端都指向模拟器，连生产环境的也不例外。所以设置了该变量时它会拒绝运行，并且只把第二个客户端指向{' '}
          <code>127.0.0.1:8080</code>。
        </li>
        <li>
          <code>LIMIT</code> 限制每个集合的文档数，每一层都适用。每个文档计为一次计费读取，列出它的子集合再计一次。
        </li>
        <li>本身不存在但有子集合的文档（控制台把它的 ID 显示为斜体）会被跳过，它下面的内容也一样。</li>
        <li>
          为了不让真实用户的姓名和电子邮件留在你的笔记本电脑上，请在写入之前修改它们，例如{' '}
          <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>。
        </li>
      </ul>

      <h2 id="managed-export">3. 用 --import 加载托管导出</h2>

      <p>
        模拟器保存数据的格式与 Firestore 的托管导出相同，<code>--import</code>{' '}
        也能读取托管导出：下载下来，传入它的文件夹即可。它需要启用结算（Blaze 方案）、一个 Cloud Storage 存储桶，以及 Owner
        角色，或者 Cloud Datastore Import Export Admin 加 Storage Admin 角色。
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          传入存放 <code>.overall_export_metadata</code>{' '}
          文件的文件夹，并让两者保持同名（<code>prod-export/prod-export.overall_export_metadata</code>）。CLI
          会提示“Detected non-emulator Firestore export”。较早的答案会为此写一个{' '}
          <code>firebase-export-metadata.json</code>，其实不需要。
        </li>
        <li>导入的文档会显示在模拟器运行时所用的项目 ID 下，所以它不必与生产环境的项目 ID 一致。</li>
        <li>导出按每个文档一次读取计费。完成后把它从存储桶中删除，以免继续产生存储费用。</li>
      </ul>

      <h2 id="keep-data">在多次运行之间保留数据</h2>

      <p>
        数据加载进去之后，把它保存到一个文件夹，之后都从这个文件夹启动。文件夹里存放的是模拟器自己的导出，所以{' '}
        <code>--import</code> 可以直接读取。
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> 只在模拟器正常关闭时写入。如果进程被强制终止，自启动以来的更改都会丢失。
        </li>
        <li>
          提交这个文件夹，让团队和 CI 使用相同的数据；如果其中有真实用户的数据，就把它加入 <code>.gitignore</code>。
        </li>
        <li>
          如果生产环境使用 Firestore Enterprise 版，请在 <code>firebase.json</code> 的 <code>firestore</code>{' '}
          下设置 <code>&quot;edition&quot;: &quot;enterprise&quot;</code>。模拟器的日志会显示它以哪个版本启动；较旧的
          Firebase CLI（例如 15.12）会忽略这项设置。
        </li>
      </ul>

      <h2 id="not-showing">Emulator UI 不显示数据时</h2>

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
            <tr>
              <td>脚本说已写入文档，但 UI 中是空的</td>
              <td>模拟器按项目 ID 分别保存写入的数据，而脚本用了另一个 ID</td>
              <td>
                使用模拟器启动时的 ID（<code>firebase use</code> 或 <code>--project</code>）
              </td>
            </tr>
            <tr>
              <td>文档写到了生产环境</td>
              <td>
                创建客户端时没有设置 <code>FIRESTORE_EMULATOR_HOST</code>
              </td>
              <td>
                像填充脚本那样，在 <code>getFirestore()</code> 之前把它设为 <code>127.0.0.1:8080</code>
              </td>
            </tr>
            <tr>
              <td>命名数据库看起来是空的</td>
              <td>UI 打开的是默认数据库</td>
              <td>
                前往 <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>重启后数据不见了</td>
              <td>模拟器只在内存中保存数据</td>
              <td>
                用 <code>--import=./seed --export-on-exit</code> 启动它
              </td>
            </tr>
            <tr>
              <td>你的应用仍显示旧数据</td>
              <td>客户端 SDK 的离线缓存</td>
              <td>使用模拟器时关闭持久化</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'firebase emulators:start --import 能读取 gcloud firestore export 的导出吗？',
    answer:
      '可以，只要它在你的磁盘上。用 gcloud storage cp 下载导出文件夹并把它传给 --import：Firebase CLI 会找到其中的 .overall_export_metadata 文件并加载它。文件夹和该文件都要保持导出的名称。',
  },
  {
    question: '没有 Blaze 方案，能把生产环境数据加载到模拟器吗？',
    answer:
      '可以。托管导出需要结算，但另外两种方法不需要：从生产环境读取并写入模拟器的 Admin SDK 脚本，或者从控制台导出的 JSON（例如用 Firexport），再由填充脚本写入模拟器。两者都会读取生产环境的文档，计入每天 50,000 次免费读取的配额。',
  },
  {
    question: '如何在重启之间保留 Firestore 模拟器的数据？',
    answer:
      '用 firebase emulators:start --import=./seed --export-on-exit 启动它。它会在启动时加载该文件夹，并在你用 Ctrl+C 停止时把数据写回去。firebase emulators:export ./seed 可以随时保存正在运行的模拟器的数据。',
  },
  {
    question: '为什么 Emulator UI 不显示我填充的数据？',
    answer:
      '通常是项目 ID 的问题。模拟器按项目 ID 分别保存通过 SDK 写入的数据，而 UI 显示的是模拟器启动时所用的那个。请用同一个 ID 初始化 Admin SDK。如果文档反而写到了生产环境，说明创建客户端之前没有设置 FIRESTORE_EMULATOR_HOST。',
  },
  {
    question: '向模拟器填充数据时，安全规则会生效吗？',
    answer:
      '不会。Admin SDK 以管理员身份连接模拟器，所以无论规则如何，都能填充数据。你的应用通过客户端 SDK 发出的请求仍会按 firestore.rules 检查。',
  },
];
