import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Simplified Chinese. Console controls are named in Chinese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>如何导出 Firebase Authentication 用户</h1>

      <p className="lead">
        Firebase Authentication 的用户（Users）标签页列出了项目中的每个账号，却无法把它们下载下来：它唯一的菜单里只有密码哈希参数。要把用户导出为文件，有三种方法。哪一种合适，取决于文件的用途：是用来查看、分享或发邮件的名单，还是要迁移到另一个项目。
      </p>

      <Updated date={guide.updated}>方法 1 中的扩展程序 Firexport 是我们开发的。方法 2 和 3 不需要它。</Updated>

      <ShortAnswer
        items={[
          {
            when: '现在就要一份能放进电子表格的用户列表',
            what: '用浏览器扩展程序从用户（Users）标签页导出。',
            anchor: 'firebase-console',
            method: '方法 1',
          },
          {
            when: '把用户连同密码迁移到另一个项目',
            what: '先 firebase auth:export，再 firebase auth:import。',
            anchor: 'firebase-cli',
            method: '方法 2',
          },
          {
            when: '需要按计划运行的导出，或按自己的方式组织列',
            what: '一段简短的 Admin SDK 脚本。',
            anchor: 'admin-sdk-script',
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
              <th>3. Admin SDK 脚本</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">准备工作</th>
              <td>安装一个 Chrome 扩展程序</td>
              <td>Node.js 和 Firebase CLI</td>
              <td>Node.js 和 Google Cloud 凭据</td>
            </tr>
            <tr>
              <th scope="row">格式</th>
              <td>带标题行的 CSV，或 JSON</td>
              <td>不带标题行的 CSV，或 JSON</td>
              <td>带标题行的 CSV（或你的代码写出的任何格式）</td>
            </tr>
            <tr>
              <th scope="row">时间</th>
              <td>ISO 8601</td>
              <td>Unix 时间戳（毫秒）</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">自定义声明</th>
              <td>包含</td>
              <td>包含</td>
              <td>包含</td>
            </tr>
            <tr>
              <th scope="row">密码哈希</th>
              <td>从不读取</td>
              <td>包含（需 Editor 或 Owner 角色）</td>
              <td>不包含</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. 用 Firexport 从 Firebase 控制台导出</h2>

      <p>
        在 Firebase 控制台中，<strong>Authentication</strong> &gt; <strong>用户（Users）</strong>
        以表格形式一次一页地显示你的用户，却没有任何下载它们的办法。
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>{' '}
        是一款免费的 Chrome 扩展程序，会在这个表格上添加一个“导出”按钮。
      </p>

      <ol>
        <li>
          从 <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 应用商店安装 Firexport</a>。
        </li>
        <li>
          在 Firebase 控制台中打开 <strong>Authentication</strong>，进入<strong>用户（Users）</strong>标签页。
        </li>
        <li>
          点击<strong>添加用户（Add user）</strong>右侧的<strong>导出</strong>。Firexport 会遍历表格的每一页，下载一个 CSV
          文件。要导出 JSON，打开按钮旁的 <strong>⋮</strong> 菜单并选择<strong>导出为 JSON</strong>。
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="Firebase Authentication 的用户标签页，以及 Firexport 在“添加用户”旁添加的“导出”按钮，其菜单已展开"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>“导出”按钮位于“添加用户”的右侧。它的菜单中有 CSV 和 JSON。</figcaption>
      </figure>

      <p>文件中会包含：</p>
      <ul>
        <li>
          每个用户的完整记录，以 Admin SDK 的字段名写出：
          <code>email</code>、<code>emailVerified</code>、<code>displayName</code>、<code>phoneNumber</code>、
          <code>photoURL</code>、<code>providerData</code>、<code>customClaims</code>、
          <code>multiFactor</code>
          ，以及 ISO 8601（UTC）格式的创建时间、登录时间和令牌时间。
        </li>
        <li>无论控制台使用什么语言，列名都是英文，因此每次导出的列都相同。</li>
      </ul>

      <p>
        Firexport 从不读取密码哈希，你的用户数据也始终留在浏览器中：文件在浏览器内生成，除了你的下载内容之外不会去往任何地方。无需设置服务账号密钥或
        CLI，因为它在你已登录的控制台会话中运行。它可在 Chrome 及其他基于 Chromium 的浏览器中运行。Firexport
        在 1 个已激活的项目中免费，Pro 可用于所有项目。
      </p>

      <h3 id="user-details">一次查看一个用户</h3>

      <p>
        要查看单个用户，把鼠标悬停在该用户所在的行上。行操作最前面的信息图标会打开一张卡片，显示完整记录：显示名称、电子邮件已验证、提供方、登录和令牌时间、自定义声明以及第二重验证。卡片上的复制图标会把该用户以
        JSON 形式复制到剪贴板。
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="用户表格旁某个用户的详情卡片，其中有提供方、登录时间、自定义声明和一项第二重验证"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>卡片显示了用户表格中没有的信息。</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        不用 CLI、不用服务账号密钥，直接从控制台导出你的 Firebase 用户。
      </InstallCta>

      <h2 id="firebase-cli">2. 用 Firebase CLI 导出</h2>

      <p>
        Firebase CLI 的 <code>auth:export</code> 命令会把项目中的所有账号下载到一个文件里。它是为配合{' '}
        <code>auth:import</code> 把用户迁移到另一个项目而设计的，所以包含密码哈希和盐值。这也让这个文件本身成了凭据：不要把它放进共享网盘，也不要通过邮件发送。哈希和盐值字段需要一个在项目中拥有
        Editor 或 Owner 角色的账号。
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          文件名决定格式：<code>users.json</code> 或 <code>users.csv</code>。
        </li>
        <li>
          CSV 没有标题行，各列按固定顺序排列：UID、电子邮件、电子邮件已验证、密码哈希、盐值、名称和照片网址，Google、Facebook、Twitter
          和 GitHub 各四列，然后是创建时间、上次登录时间、电话号码以及另外几列。Google 的{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=zh-cn" target="_blank" rel="noopener noreferrer">
            auth:export 参考文档
          </a>
          列出了全部列。时间是以毫秒为单位的 Unix 时间戳。
        </li>
        <li>
          JSON 保留 API 自己的字段名：<code>localId</code>、<code>createdAt</code>、
          <code>lastSignedInAt</code>、<code>providerUserInfo</code>，以及存放自定义声明的{' '}
          <code>customAttributes</code>（一个 JSON 字符串）。
        </li>
        <li>
          只有用 Firebase 的 scrypt 哈希的密码才会被导出。用其他算法导入、之后再也没有登录过的用户，其哈希和盐值字段为空。
        </li>
      </ul>

      <p>
        要迁移用户，请用旧项目的哈希参数把文件导入另一个项目，这些参数位于 Authentication &gt; 用户（Users） &gt;{' '}
        <strong>⋮</strong> &gt; <strong>密码哈希参数（Password hash parameters）</strong>
        。用户会保留各自的 UID，并且可以用原来的密码登录。
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. 用 Admin SDK 脚本导出</h2>

      <p>
        如果要按自己的方式组织列，或者导出需要按计划运行，一段使用 Firebase Admin SDK 的简短 Node.js
        脚本就能列出所有用户，并写出带标题行的 CSV。它需要一个能读取用户的账号：项目 Owner 或 Editor，或者 Firebase
        Authentication Viewer 角色。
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
          把下面的脚本保存为 <code>export-users.mjs</code>，替换 <code>your-project-id</code>，然后运行{' '}
          <code>node export-users.mjs</code>。
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          如果调用因为 API “requires a quota project”（需要配额项目）而失败，请运行{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> 后重试。
        </li>
        <li>
          <code>listUsers</code> 按 UID 顺序返回用户，而不是按注册日期。如果需要按注册日期排列，请自行对行排序。
        </li>
        <li>
          SDK 只会向拥有 <code>firebaseauth.configs.getHashConfig</code>{' '}
          权限的账号返回密码哈希，而且无论如何脚本都不会写入它们。要连同密码一起迁移用户，请使用方法 2。
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 控制台能导出 Authentication 用户吗？',
    answer:
      '不能。用户（Users）标签页上有一个搜索框、添加用户（Add user）按钮、一个刷新按钮，以及一个只有密码哈希参数（Password hash parameters）一项的菜单。要把用户导出为文件，需要使用 Firebase CLI（firebase auth:export）、Admin SDK，或者一个在该标签页上添加“导出”按钮的浏览器扩展程序。',
  },
  {
    question: '如何从 Firebase 获取所有用户的电子邮件列表？',
    answer:
      '导出用户，然后保留电子邮件那一列。在 Admin SDK 脚本中，从 listUsers 收集 user.email。',
  },
  {
    question: '导出内容包含用户的密码吗？',
    answer:
      '任何方法都拿不到明文密码，因为 Firebase 从不存储明文密码。firebase auth:export 包含密码哈希和盐值，firebase auth:import 会用它们迁移用户，并让密码继续可用。Firexport 从不读取哈希，Admin SDK 也只有在具备额外权限时才会返回它们。',
  },
  {
    question: '如何把用户迁移到另一个 Firebase 项目？',
    answer:
      '在旧项目上运行 firebase auth:export users.json，然后在新项目上运行 firebase auth:import users.json，并带上 --hash-algo=SCRYPT 以及旧项目密码哈希参数（Password hash parameters）中的哈希密钥、盐分隔符、轮数和内存开销。如果文件不含哈希（来自 Firexport 或脚本），每个使用密码登录的用户都得重置密码。',
  },
  {
    question: '可以在 Excel 或 Google 表格中打开导出的文件吗？',
    answer:
      '可以。这里的每种方法都会写出 CSV，两者都能打开。Firexport 的 CSV 和脚本写出的 CSV 都以字节顺序标记（BOM）开头，所以 Excel 能正确读取任何语言的名称。如果没有 BOM 的 CSV 中名称显示为乱码，请通过数据 > 从文本/CSV（Data > From Text/CSV）导入，并把文件原始格式（File Origin）设为 65001: Unicode (UTF-8)。',
  },
];
