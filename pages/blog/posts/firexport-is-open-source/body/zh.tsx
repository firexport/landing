import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        2026 年 12 月 23 日，Firexport 的代码在 GitHub 上公开。扩展程序的用法和以前一样，Free 和 Pro 也没有变化。新增的有两点：任何人都可以阅读代码；错误、建议和问题也有了公开的提交地点。
      </p>

      <RepositoryButton />

      <h2 id="public">公开了哪些内容</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>：扩展程序本身。所有功能（包括 Pro）的代码均以{' '}
          <Ext href={SRC.license}>GPL-3.0</Ext> 或更高版本公开。
        </li>
        <li><Ext href={SRC.landing}>firexport/landing</Ext>：您正在浏览的网站。代码采用 GPL，文字和图片除外。</li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>：当 Firebase 控制台发生变化、Firexport 无法读取某个部分时，接收相应报告的服务器函数。
        </li>
      </ul>

      <h2 id="check">您可以自行核实的内容</h2>

      <p>Firexport 在 Firebase 控制台内运行，紧挨着您的数据。现在您可以通过代码核实它在那里做了什么。</p>

      <ul>
        <li><Ext href={SRC.analytics}>发送哪些信息</Ext>：使用统计中的每一项，以及发送它的代码位置。</li>
        <li><Ext href={SRC.architecture}>如何运作</Ext>：各部分的作用以及彼此传递的内容。</li>
        <li><Ext href={SRC.security}>发现安全漏洞？</Ext>请私下报告，不要提交公开的 issue。</li>
      </ul>

      <h2 id="plans">Free 和 Pro 保持不变</h2>

      <p>两个方案的功能相同。Free 可在 1 个已激活的项目中使用，一次性付费的 Pro 可在所有项目中使用。检查 Pro 的代码也在仓库里。购买 Pro 的收入用于支持 Firexport 的开发。</p>

      <p>
        您也可以<Ext href={SRC.build}>自行构建</Ext>。自行构建的版本名为“Firexport (unofficial build)”，不发送使用统计，也不连接 Firexport 的服务器。它也没有
        Google 登录，因此导入、文档历史等需要登录的功能，要在您创建自己的 OAuth 客户端后才能使用。
      </p>

      <h2 id="feedback">反馈改为 GitHub Issues</h2>

      <p>GitHub Issues 取代了原来的反馈表单。每个人都能看到一条报告的后续，遇到同样问题的人也可以补充。可以用中文写。</p>

      <ul>
        <li><Ext href={SRC.bug}>报告错误</Ext></li>
        <li><Ext href={SRC.idea}>提出建议</Ext></li>
        <li><Ext href={SRC.question}>提问</Ext></li>
      </ul>

      <p>如果<Ext href={SRC.issues}>已经有人提过</Ext>，请点一个 👍。</p>

      <p>issue 是公开的。购买或许可证密钥相关问题，请发邮件至 <SupportEmail />。</p>

      <h2 id="contribute">参与开发</h2>

      <p>
        欢迎提交 pull request，哪怕只是修正一处不自然的翻译。<Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> 介绍了如何开始。为仓库点一颗星，可以帮助其他
        Firebase 开发者找到 Firexport。
      </p>
    </>
  );
}
