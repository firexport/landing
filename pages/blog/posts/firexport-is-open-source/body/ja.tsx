import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        2026 年 12 月 23 日、Firexport のコードを GitHub に公開しました。拡張機能の使い方はこれまでと同じで、Free と Pro も変わりません。新しくなったのは 2
        つです。誰でもコードを読めるようになり、バグ・アイデア・質問を書き込める公開の場所ができました。
      </p>

      <RepositoryButton />

      <h2 id="public">公開したもの</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: 拡張機能です。Pro を含むすべての機能のコードを{' '}
          <Ext href={SRC.license}>GPL-3.0</Ext>（またはそれ以降のバージョン）で公開しています。
        </li>
        <li><Ext href={SRC.landing}>firexport/landing</Ext>: ご覧いただいているこのサイトです。コードは GPL ですが、文章と画像は対象外です。</li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: Firebase コンソールが変わって Firexport
          が読み取れない箇所が出たときに、その報告を受け取るサーバー側の関数です。
        </li>
      </ul>

      <h2 id="check">自分で確かめられること</h2>

      <p>Firexport は Firebase コンソールの中、データのすぐそばで動きます。そこで何をしているのかを、コードで確かめられるようになりました。</p>

      <ul>
        <li><Ext href={SRC.analytics}>何を送信するか</Ext>: 利用状況の分析で送信するすべての項目と、それを送信するコードの場所です。</li>
        <li><Ext href={SRC.architecture}>どう動くか</Ext>: 各部分の役割と、互いにやり取りする内容です。</li>
        <li><Ext href={SRC.security}>脆弱性を見つけた場合</Ext>: 公開の Issue ではなく、非公開でお知らせください。</li>
      </ul>

      <h2 id="plans">Free と Pro はそのままです</h2>

      <p>
        どちらのプランも機能は同じです。Free は有効なプロジェクト 1 つで、買い切りの Pro はすべてのプロジェクトで使えます。Pro を確認するコードもリポジトリにあります。Pro の購入が Firexport
        の開発を支えています。
      </p>

      <p>
        <Ext href={SRC.build}>自分でビルド</Ext>することもできます。自分でビルドしたものは名前が「Firexport (unofficial
        build)」になり、分析データを送信せず、Firexport のサーバーにも接続しません。Google ログインもないため、インポートやドキュメントの履歴などログインが必要な機能は、自分で OAuth
        クライアントを作成すると使えます。
      </p>

      <h2 id="feedback">フィードバックは GitHub の Issue へ</h2>

      <p>フィードバック フォームに代わり、GitHub の Issue で受け付けます。報告がどうなったかを誰でも確認でき、同じ問題に気づいた人が書き足せます。日本語で構いません。</p>

      <ul>
        <li><Ext href={SRC.bug}>バグを報告</Ext></li>
        <li><Ext href={SRC.idea}>アイデアを提案</Ext></li>
        <li><Ext href={SRC.question}>質問する</Ext></li>
      </ul>

      <p>同じ内容が<Ext href={SRC.issues}>すでに投稿されていたら</Ext>、👍 を付けてください。</p>

      <p>Issue は公開されます。ご購入やライセンスキーについては <SupportEmail /> までメールでご連絡ください。</p>

      <h2 id="contribute">開発に参加する</h2>

      <p>
        プル リクエストを歓迎します。不自然な翻訳を 1 か所直すだけでも構いません。始め方は <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext>{' '}
        にあります。リポジトリにスターを付けていただくと、ほかの Firebase 開発者が Firexport を見つけやすくなります。
      </p>
    </>
  );
}
