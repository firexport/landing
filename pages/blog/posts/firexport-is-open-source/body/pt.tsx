import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        Em 23 de dezembro de 2026, o código do Firexport foi publicado no GitHub. A extensão funciona como antes, e o
        Free e o Pro não mudam. São duas novidades: qualquer pessoa pode ler o código, e bugs, ideias e dúvidas têm um
        lugar público.
      </p>

      <RepositoryButton />

      <h2 id="public">O que é público</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: a extensão. O código de todos os recursos, incluindo o
          Pro, está sob a <Ext href={SRC.license}>GPL-3.0</Ext> ou posterior.
        </li>
        <li>
          <Ext href={SRC.landing}>firexport/landing</Ext>: o site que você está lendo. O código está sob a GPL; os
          textos e as imagens, não.
        </li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: a função de servidor que recebe um aviso quando o
          console do Firebase muda e o Firexport não consegue mais ler alguma parte.
        </li>
      </ul>

      <h2 id="check">O que você pode conferir</h2>

      <p>
        O Firexport funciona dentro do console do Firebase, bem ao lado dos seus dados. Agora você pode conferir no
        código o que ele faz ali.
      </p>

      <ul>
        <li><Ext href={SRC.analytics}>O que ele envia</Ext>: todos os dados de uso, com o código que os envia.</li>
        <li>
          <Ext href={SRC.architecture}>Como ele funciona</Ext>: o que cada parte faz e o que elas passam umas às
          outras.
        </li>
        <li>
          <Ext href={SRC.security}>Encontrou uma vulnerabilidade?</Ext> Avise em particular, não em uma issue pública.
        </li>
      </ul>

      <h2 id="plans">Free e Pro continuam iguais</h2>

      <p>
        Os dois planos têm os mesmos recursos. O Free funciona em um projeto ativo, e o Pro, com pagamento único, em
        todos. O código que verifica o Pro também está no repositório. A compra do Pro é o que paga o trabalho no
        Firexport.
      </p>

      <p>
        Você também pode <Ext href={SRC.build}>compilar por conta própria</Ext>. A sua versão se chama “Firexport
        (unofficial build)”, não envia dados de uso e não se conecta aos servidores do Firexport. Ela também não tem
        login do Google, então os recursos que dependem dele, como importações e histórico de documentos, só funcionam
        depois que você cria seu próprio cliente OAuth.
      </p>

      <h2 id="feedback">O feedback agora fica no GitHub Issues</h2>

      <p>
        O GitHub Issues substitui o formulário de feedback. Todos podem ver o que aconteceu com cada relato, e quem
        tem o mesmo problema pode participar. Pode escrever em português.
      </p>

      <ul>
        <li><Ext href={SRC.bug}>Relatar um bug</Ext></li>
        <li><Ext href={SRC.idea}>Sugerir uma ideia</Ext></li>
        <li><Ext href={SRC.question}>Tirar uma dúvida</Ext></li>
      </ul>

      <p>Se <Ext href={SRC.issues}>alguém já publicou</Ext>, deixe um 👍.</p>

      <p>As issues são públicas. Para compra ou chave de licença, escreva para <SupportEmail />.</p>

      <h2 id="contribute">Participe</h2>

      <p>
        Pull requests são bem-vindos, mesmo que corrijam só uma tradução estranha. O{' '}
        <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> explica como começar. Uma estrela no repositório ajuda
        outros desenvolvedores do Firebase a encontrar o Firexport.
      </p>
    </>
  );
}
