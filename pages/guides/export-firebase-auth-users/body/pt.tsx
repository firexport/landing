import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como exportar os usuários do Firebase Authentication</h1>

      <p className="lead">
        A guia Usuários (Users) do Firebase Authentication lista todas as contas do seu projeto, mas não consegue
        baixá-las: o único menu dela guarda os parâmetros de hash de senha. Há três formas de tirar seus usuários
        como arquivo. Qual delas serve depende de para que é o arquivo: uma lista para ler, compartilhar ou enviar
        e-mails, ou uma mudança para outro projeto.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Uma lista de usuários para uma planilha, agora',
            what: 'exporte-a da guia Usuários (Users) com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Levar usuários para outro projeto, com as senhas',
            what: 'firebase auth:export e depois firebase auth:import.',
            anchor: 'firebase-cli',
            method: 'Método 2',
          },
          {
            when: 'Uma exportação agendada, ou colunas do seu jeito',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Console + extensão</th>
              <th>2. Firebase CLI</th>
              <th>3. Script com Admin SDK</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome</td>
              <td>Node.js e a Firebase CLI</td>
              <td>Node.js e credenciais do Google Cloud</td>
            </tr>
            <tr>
              <th scope="row">Formatos</th>
              <td>CSV com linha de cabeçalho, ou JSON</td>
              <td>CSV sem linha de cabeçalho, ou JSON</td>
              <td>CSV com linha de cabeçalho (ou o que seu código gravar)</td>
            </tr>
            <tr>
              <th scope="row">Datas e horas</th>
              <td>ISO 8601</td>
              <td>Epoch em milissegundos</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">Declarações personalizadas</th>
              <td>Incluídas</td>
              <td>Incluídas</td>
              <td>Incluídas</td>
            </tr>
            <tr>
              <th scope="row">Hashes de senha</th>
              <td>Nunca lidos</td>
              <td>Incluídos (papel de Editor ou Proprietário)</td>
              <td>Ficam de fora</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar do Console do Firebase com o Firexport</h2>

      <p>
        No Console do Firebase, <strong>Authentication</strong> &gt; <strong>Usuários (Users)</strong> mostra seus
        usuários em uma tabela, uma página por vez, sem nada para baixá-los. O{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona um botão Exportar a essa tabela.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Authentication</strong> e a guia <strong>Usuários (Users)</strong>.
        </li>
        <li>
          Clique em <strong>Exportar</strong>, à direita de <strong>Adicionar usuário (Add user)</strong>. O Firexport
          percorre todas as páginas da tabela e baixa um único arquivo CSV. Para JSON, abra o menu{' '}
          <strong>⋮</strong> ao lado do botão e escolha <strong>Exportar para JSON</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="A guia Usuários do Firebase Authentication, com o botão Exportar que o Firexport adiciona ao lado de Adicionar usuário e o menu dele aberto"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>O botão Exportar fica à direita de Adicionar usuário. O menu dele tem CSV e JSON.</figcaption>
      </figure>

      <p>O que vai para o arquivo:</p>
      <ul>
        <li>
          O registro completo de cada usuário, com os nomes do Admin SDK:{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>, <code>phoneNumber</code>,{' '}
          <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code> e os horários de criação, de login e do token em ISO 8601 (UTC).
        </li>
        <li>Os nomes das colunas ficam em inglês, seja qual for o idioma do console, então toda exportação tem as mesmas colunas.</li>
      </ul>

      <p>
        Os hashes de senha nunca são lidos, e os dados dos seus usuários ficam no seu navegador: o arquivo é montado
        ali e não vai para lugar nenhum além dos seus downloads. Não há chave de conta de serviço nem CLI para
        configurar, porque ele roda na sessão do console em que você já está conectado. Funciona no Chrome e em
        outros navegadores baseados no Chromium. O Firexport é gratuito em um projeto, o projeto ativo, e funciona
        em todos os projetos com o Pro.
      </p>

      <h3 id="user-details">Um usuário por vez</h3>

      <p>
        Para conferir um único usuário, passe o mouse sobre a linha dele. Um ícone de informações no início das
        ações da linha abre um cartão com o registro completo: nome de exibição, e-mail verificado, provedores,
        horários de login e do token, declarações personalizadas e segundos fatores. O ícone de copiar no cartão
        coloca o usuário na área de transferência como JSON.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="O cartão de detalhes de um usuário ao lado da tabela Usuários, com provedores, horários de login, declarações personalizadas e um segundo fator"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>O cartão mostra o que a tabela Usuários deixa de fora.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exporte seus usuários do Firebase direto do console, sem a CLI nem chave de conta de serviço.
      </InstallCta>

      <h2 id="firebase-cli">2. Exportar com a Firebase CLI</h2>

      <p>
        O comando <code>auth:export</code> da Firebase CLI baixa todas as contas de um projeto para um único
        arquivo. Ele foi feito para levar usuários a outro projeto com <code>auth:import</code>, então inclui os
        hashes e salts das senhas. Isso também torna o arquivo uma credencial: mantenha-o longe de drives
        compartilhados e de e-mail. Os campos de hash e salt exigem uma conta com o papel de Editor ou Proprietário
        no projeto.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          O nome do arquivo define o formato: <code>users.json</code> ou <code>users.csv</code>.
        </li>
        <li>
          O CSV não tem linha de cabeçalho. As colunas vêm em uma ordem fixa: UID, e-mail, e-mail verificado, hash
          da senha, salt, nome e URL da foto, quatro colunas cada para Google, Facebook, Twitter e GitHub, depois
          horário de criação, horário do último login, telefone e mais algumas. A{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=pt-br" target="_blank" rel="noopener noreferrer">
            referência do auth:export
          </a>{' '}
          do Google lista todas. Os horários vêm como epoch em milissegundos.
        </li>
        <li>
          O JSON mantém os nomes da própria API: <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code> e <code>customAttributes</code> para as
          declarações personalizadas (uma string JSON).
        </li>
        <li>
          Só são exportadas as senhas com hash pelo scrypt do Firebase. Usuários importados com outro algoritmo que
          não fizeram login desde então saem com os campos de hash e salt vazios.
        </li>
      </ul>

      <p>
        Para levar os usuários, importe o arquivo no outro projeto com os parâmetros de hash do projeto antigo, que
        ficam em Authentication &gt; Usuários (Users) &gt; <strong>⋮</strong> &gt;{' '}
        <strong>Parâmetros de hash de senha (Password hash parameters)</strong>. Os usuários mantêm seus UIDs e
        podem fazer login com a mesma senha.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Exportar com um script do Admin SDK</h2>

      <p>
        Para colunas do seu jeito, ou uma exportação que rode de forma agendada, um script curto em Node.js com o
        Firebase Admin SDK lista todos os usuários e grava um CSV com linha de cabeçalho. Ele precisa de uma conta
        que possa ler usuários: um Proprietário ou Editor do projeto, ou o papel Leitor do Firebase Authentication.
      </p>

      <ol>
        <li>
          Instale o SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Faça login para obter credenciais locais: <code>gcloud auth application-default login</code>. Em um
          servidor, aponte <code>GOOGLE_APPLICATION_CREDENTIALS</code> para uma chave de conta de serviço.
        </li>
        <li>
          Salve o script abaixo como <code>export-users.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node export-users.mjs</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Se uma chamada falhar porque a API “requires a quota project” (exige um projeto de cota), execute{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> e tente de novo.
        </li>
        <li>
          <code>listUsers</code> retorna os usuários em ordem de UID, não por data de cadastro. Ordene as linhas se
          precisar dessa ordem.
        </li>
        <li>
          O SDK só retorna os hashes de senha para uma conta com a permissão{' '}
          <code>firebaseauth.configs.getHashConfig</code>, e o script os deixa de fora de qualquer forma. Para levar
          usuários com as senhas, use o método 2.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'O Console do Firebase consegue exportar os usuários do Authentication?',
    answer:
      'Não. A guia Usuários (Users) tem uma caixa de pesquisa, Adicionar usuário (Add user), um botão de atualizar e um menu cujo único item é Parâmetros de hash de senha (Password hash parameters). Para colocar os usuários em um arquivo, é preciso a Firebase CLI (firebase auth:export), o Admin SDK ou uma extensão do navegador que adicione um botão Exportar a essa guia.',
  },
  {
    question: 'Como obtenho uma lista com os e-mails de todos os usuários do Firebase?',
    answer:
      'Exporte os usuários e fique com a coluna de e-mail. Em um script do Admin SDK, colete user.email de listUsers.',
  },
  {
    question: 'A exportação inclui as senhas dos usuários?',
    answer:
      'Nenhum método fornece senhas em texto simples, porque o Firebase nunca as armazena. O firebase auth:export inclui os hashes e salts das senhas, que o firebase auth:import usa para levar os usuários com senhas que continuam funcionando. O Firexport nunca lê hashes, e o Admin SDK só os retorna com uma permissão extra.',
  },
  {
    question: 'Como levo os usuários para outro projeto do Firebase?',
    answer:
      'Execute firebase auth:export users.json no projeto antigo e depois firebase auth:import users.json no novo, com --hash-algo=SCRYPT e a chave de hash, o separador de salt, as rodadas e o custo de memória dos Parâmetros de hash de senha (Password hash parameters) do projeto antigo. Um arquivo sem hashes, do Firexport ou de um script, obrigaria todo usuário que entra com senha a redefini-la.',
  },
  {
    question: 'Posso abrir a exportação no Excel ou no Google Sheets?',
    answer:
      'Sim. Todos os métodos aqui gravam CSV, que os dois abrem. O CSV do Firexport e o do script começam com uma marca de ordem de bytes (BOM), então o Excel lê nomes em qualquer idioma. Se os nomes aparecerem com caracteres estranhos em um CSV sem ela, importe com Dados > De Texto/CSV (Data > From Text/CSV) e defina Origem do Arquivo (File Origin) como 65001: Unicode (UTF-8).',
  },
];
