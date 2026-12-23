import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Simplified Chinese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). The CLI's columns (Version, Runtime) stay in English. No line breaks
// inside a sentence: JSX turns them into spaces. “可能会被禁用” is the wording of Google's policy (may be disabled), and the
// policy gives no date.

export default function Body() {
  return (
    <>
      <p className="lead">
        Cloud Functions 的 Node.js 20 运行时已于 2026 年 10 月 30 日停用（decommission）。现在不能再用 Node.js 20
        部署新函数或更新现有函数，所以 <code>firebase deploy</code> 会因下面的错误而停止。要改的只是{' '}
        <code>functions/package.json</code> 中的一行。如果只有第 2 代函数，请升级到 Node.js 24；如果有第 1 代函数，请升级到
        Node.js 22。
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">要点</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>问题不只是无法部署。</strong>已部署的函数仍在运行，但不再有安全补丁，还可能被禁用，而且没有确定的日期。
            <a className="underline underline-offset-2" href="#dates">日期和含义</a>
          </li>
          <li>
            <strong>改一行，重新部署。</strong>把 <code>engines.node</code> 改为 <code>{'"24"'}</code> 或{' '}
            <code>{'"22"'}</code>。如果 <code>firebase.json</code> 中有 <code>runtime</code>，则以它为准。
            <a className="underline underline-offset-2" href="#upgrade">修改方法</a>
          </li>
          <li>
            <strong>第 2 代用 24，第 1 代用 22。</strong>第 1 代函数最后能用的是 Node.js 22，所以必须在 22 停用的 2027 年 10 月
            31 日之前迁移到第 2 代。
            <a className="underline underline-offset-2" href="#first-gen">第 1 代函数</a>
          </li>
          <li>
            <strong>如果升级 SDK，要注意两点。</strong>
            <code>firebase-functions</code> 7 移除了 <code>functions.config()</code>，<code>firebase-admin</code> 14 只能在
            Node.js 22 及更高版本上运行。
            <a className="underline underline-offset-2" href="#sdk">SDK 版本</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">日期和含义</h2>

      <p>
        这是 Google Cloud 的<Ext href={SRC.runtimeSupport}>运行时支持时间表</Ext>。弃用（deprecation）期间仍可部署；停用（decommission）之后，既不能新建函数，也不能更新函数。
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>运行时</th>
              <th>可用的函数</th>
              <th>弃用</th>
              <th>停用</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>第 1 代、第 2 代</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>仅第 2 代</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>停用后会有以下变化。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>弃用期间</th>
              <th>停用后</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">新部署或更新</th>
              <td>可以</td>
              <td>不可以</td>
            </tr>
            <tr>
              <th scope="row">已部署的函数</th>
              <td>照常运行</td>
              <td>仍会运行，但可能被禁用</td>
            </tr>
            <tr>
              <th scope="row">Node.js 和操作系统的安全补丁</th>
              <td>有</td>
              <td>无</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        政策中没有给出禁用的日期。即使是现在运行正常的函数，一到要修 bug 的时候也无法部署，而且无法预知它何时会停止运行。也没有绕过的办法。即使关闭
        CLI 的运行时检查，服务器端也会另行拦截（<Ext href={SRC.cliExperiments}>CLI 源代码</Ext>）。
      </p>

      <h2 id="upgrade">升级到 Node.js 24 或 22</h2>

      <ol>
        <li>
          <strong>查看每个函数是第几代、用的什么运行时。</strong>运行 <code>firebase functions:list</code>：Version 列为{' '}
          <code>v1</code> 表示第 1 代，为 <code>v2</code> 表示第 2 代；Runtime 列是当前的运行时。
        </li>
        <li>
          <strong>选择版本。</strong>运行时不是按函数设置的，而是每个代码库（通常是 <code>functions</code>{' '}
          文件夹）一个。只要有一个第 1 代函数就选 22，全部是第 2 代就选 24。24 可以用到 2028 年 10 月 31 日，但不支持第 1
          代。Firebase 文档的版本列表里还没有 24，不过 Google Cloud 的时间表已把它列为第 2 代可用，Firebase CLI 也从 14.26.0
          起支持它。
        </li>
        <li>
          <strong>
            修改 <code>package.json</code> 中的一行。
          </strong>
          值是一个主版本号。如果写成 <code>{'>=22'}</code> 或 <code>22.x</code> 这样的范围，CLI 会报{' '}
          <code>Detected node engine ... which is not a supported version</code> 错误。
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            如果 <code>firebase.json</code> 中有 <code>runtime</code>，CLI 会优先使用它的值。这时请改那里。
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>本地和 CI 的 Node.js 也要统一成同一版本。</strong>模拟器用本机安装的 Node.js 运行函数。版本不一致时，它只会给出{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code>{' '}
          警告，然后照样用 20 运行，于是测试跑在与生产环境不同的版本上。
        </li>
        <li>
          <strong>部署。</strong>运行 <code>firebase deploy --only functions</code>，然后确认{' '}
          <code>firebase functions:list</code> 的 Runtime 列已变为 <code>nodejs24</code>（或 <code>nodejs22</code>）。
        </li>
      </ol>

      <h2 id="sdk">SDK 版本</h2>

      <p>如果在升级 Node.js 的同时也升级 SDK，请确认以下几点。</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>软件包</th>
              <th>要确认的内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code>（CLI）
              </th>
              <td>
                从 13.11.0 起可部署 <code>nodejs22</code>，从 14.26.0 起可部署 <code>nodejs24</code>。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                低于 6.2.0 的版本中，含顶层 <code>await</code> 的 ESM 代码在 Node.js 22.12 及更高版本上会出错。7.0.0 移除了{' '}
                <code>functions.config()</code>，调用它会抛出运行时错误。
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                14 只能在 Node.js 22 及更高版本上运行，并且必须与 <code>firebase-functions</code> 7.3.0
                或更高版本一起使用（peer 依赖项）。13 可在 Node.js 18 及更高版本上运行。
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        如果还在用 <code>functions.config()</code>，请把 <code>firebase-functions</code> 保持在 6.x，只升级 Node.js。2027 年 3
        月之后，使用 <code>functions.config()</code> 的部署也会失败，所以在那之前要迁移到
        <Ext href={SRC.configEnv}>环境变量或 Secret Manager</Ext>。
      </p>

      <h2 id="first-gen">第 1 代函数</h2>

      <p>
        第 1 代函数能用的最后一个运行时是 Node.js 22，而 22 将于 2027 年 10 月 31 日停用。在那之前必须迁移到第 2
        代。Firebase CLI 15.35.0 的警告把 22 的停用日期显示为 2028-10-31，但应以 Google Cloud 运行时支持时间表上的 2027-10-31 为准（<Ext href={SRC.cliRuntimeTable}>CLI 源代码</Ext>）。函数不能在同名的情况下直接切换，所以 Firebase 建议用新名称部署第 2 代函数，把流量迁移过去后，再删除第 1
        代函数（<Ext href={SRC.upgrade}>升级指南</Ext>）。迁移时容易遇到的问题如下。
      </p>

      <ul>
        <li>
          <strong>网址会变。</strong>HTTP、Callable 和任务队列函数的新名称就是新网址。先把应用和 Webhook 改为使用新网址，再用{' '}
          <code>firebase functions:delete</code> 删除旧函数。
        </li>
        <li>
          <strong>事件会处理两次。</strong>在两个函数并存期间，Firestore、Storage 等事件触发器会让两个函数都针对同一个事件执行。请确保执行两次的结果也相同。
        </li>
        <li>
          <strong>有些功能没有。</strong>第 2 代没有 <code>functions.config()</code> 和 Analytics 事件触发器，Authentication
          的用户创建和删除触发器（<code>onUserCreated</code>、<code>onUserDeleted</code>）仍处于预览版阶段（Preview）。
        </li>
        <li>
          <strong>默认值不同。</strong>一个实例默认最多同时处理 80 个请求，默认服务账号也换成了 Compute Engine
          默认服务账号。如果你在全局变量中存放随请求而变的值，或者把 IAM 权限授予了 App Engine 默认服务账号，就需要修改。
        </li>
      </ul>

      <h2 id="extensions">扩展程序（Extensions）</h2>

      <p>
        已安装的扩展程序同样运行在 Cloud Functions 上，其运行时由扩展程序的版本决定。Firebase 建议把扩展程序更新到最新版本。
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        Firebase Extensions 服务将于 2027 年 3 月 31 日关停。已安装的扩展程序在此之后仍会运行，但无法再使用更新等管理功能。大多数扩展程序基于第
        1 代函数构建，运行时停用后可能会停止运行或被禁用。如果是要继续使用的功能，也请规划好改用自己编写的函数。
      </p>

      <h2 id="sources">资料来源</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>运行时支持时间表</Ext>、<Ext href={SRC.releaseNotes}>Cloud Functions 版本说明</Ext>
          ：日期、弃用和停用的含义、第 1 代对 Node.js 22 和第 2 代对 Node.js 24 的支持
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>管理函数（设置 Node.js 版本）</Ext>、
          <Ext href={SRC.faq}>Cloud Functions 常见问题解答</Ext>：<code>engines</code> 和 <code>runtime</code>、扩展程序的运行时
        </li>
        <li>
          Firebase CLI 15.35.0 源代码：<Ext href={SRC.cliRuntimes}>运行时检查和错误消息</Ext>、
          <Ext href={SRC.cliRuntimeTable}>运行时日期</Ext>、
          <Ext href={SRC.cliEngines}>
            读取 <code>engines</code>
          </Ext>
          、<Ext href={SRC.cliEmulator}>模拟器如何选择 Node.js</Ext>、<Ext href={SRC.cliExperiments}>服务器端检查</Ext>
        </li>
        <li>
          <Ext href={SRC.toolsReleases}>firebase-tools</Ext>、<Ext href={SRC.functionsReleases}>firebase-functions</Ext>、
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext> 的版本说明、<Ext href={SRC.configEnv}>环境配置</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>从第 1 代升级到第 2 代</Ext>、<Ext href={SRC.comparison}>版本比较</Ext>、
          <Ext href={SRC.authEvents}>Authentication 触发器</Ext>、<Ext href={SRC.extensionsFaq}>扩展程序常见问题解答</Ext>、
          <Ext href={SRC.extensionYaml}>extension.yaml 参考</Ext>
        </li>
      </ul>
    </>
  );
}
