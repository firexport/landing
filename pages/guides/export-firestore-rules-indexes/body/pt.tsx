import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como exportar as regras de segurança e os índices do Firestore</h1>

      <p className="lead">
        O Console do Firebase mostra as regras de segurança do Firestore em um editor e os índices em uma tabela, mas
        não tem botão para salvar nenhum dos dois como arquivo. Os arquivos que a Firebase CLI implanta são{' '}
        <code>firestore.rules</code> e <code>firestore.indexes.json</code>. Há três formas de obtê-los. Qual delas serve
        depende de você implantar a partir de uma pasta de projeto e de qual versão das regras você precisa.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Regras ou índices em um arquivo, pelo console, sem a CLI',
            what: 'exporte-os das guias Regras (Rules) e Índices (Indexes) com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Uma pasta de projeto de onde você implanta com firebase deploy',
            what: 'firebase init firestore ou firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: 'Método 2',
          },
          {
            when: 'Só as regras, uma vez',
            what: 'copie-as da guia Regras (Rules).',
            anchor: 'copy-rules',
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
              <th>3. Copiar do console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome</td>
              <td>Node.js e a Firebase CLI</td>
              <td>Nenhuma</td>
            </tr>
            <tr>
              <th scope="row">Regras</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>Coladas em um arquivo</td>
            </tr>
            <tr>
              <th scope="row">Versões anteriores e rascunhos</th>
              <td>Sim, a versão que o editor mostrar</td>
              <td>Não, as últimas regras publicadas</td>
              <td>Sim</td>
            </tr>
            <tr>
              <th scope="row">Índices</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>Não</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar do Console do Firebase com o Firexport</h2>

      <p>
        O <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona um botão <strong>Exportar</strong> às guias Regras (Rules) e Índices (Indexes) do Firestore. Não há
        login para fazer, e nada é lido do seu banco de dados: o Firexport salva o que o console já mostra. Ele é
        gratuito em um projeto, o projeto ativo, e funciona em todos os projetos com o Pro.
      </p>

      <h3 id="rules">Regras de segurança</h3>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Firestore Database</strong> &gt; <strong>Regras (Rules)</strong>.
        </li>
        <li>
          Para exportar uma versão anterior, escolha-a na lista à esquerda. Alterações não publicadas no editor são
          exportadas como estão.
        </li>
        <li>
          Clique em <strong>Exportar</strong>, na ponta direita da barra acima do editor. O Firexport salva o texto do
          editor como <code>firestore.rules</code>.
        </li>
      </ol>

      <p>
        O arquivo contém exatamente o que está no editor, byte a byte, incluindo comentários e linhas em branco.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="A guia Regras do Firestore no Console do Firebase, com as versões anteriores à esquerda e o botão Exportar que o Firexport adiciona acima do editor de regras"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>O botão Exportar fica acima do editor e salva a versão que você escolheu à esquerda.</figcaption>
      </figure>

      <h3 id="indexes">Índices</h3>

      <ol>
        <li>
          Abra <strong>Firestore Database</strong> &gt; <strong>Índices (Indexes)</strong>.
        </li>
        <li>
          Clique em <strong>Exportar</strong>, ao lado de <strong>Adicionar índice (Add index)</strong>.
        </li>
      </ol>

      <ul>
        <li>
          O Firexport salva o <code>firestore.indexes.json</code>: os índices compostos e as
          substituições de campo juntos, seja qual for a tabela exibida, no formato que o{' '}
          <code>firebase firestore:indexes</code> imprime. Para um banco de dados nomeado, o arquivo é{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code>.
        </li>
        <li>
          Uma diferença em relação ao arquivo da CLI: um campo com política de TTL e sem isenção de índice não aparece
          nele, porque o console não carrega esses campos.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="A guia Índices do Firestore no Console do Firebase, com a lista de índices compostos e o botão Exportar que o Firexport adiciona ao lado de Adicionar índice"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>
          O botão Exportar fica ao lado de Adicionar índice. Passar as páginas da tabela não lê nada do seu banco de
          dados.
        </figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exporte as regras e os índices do Firestore direto do console, sem instalar a Firebase CLI.
      </InstallCta>

      <h2 id="firebase-cli">2. Baixar os arquivos com a Firebase CLI</h2>

      <p>
        A Firebase CLI grava os dois arquivos quando configura o Firestore em uma pasta: o{' '}
        <code>firebase init firestore</code> baixa as regras e os índices implantados no projeto. Se quiser só os
        índices, o <code>firebase firestore:indexes</code> imprime o <code>firestore.indexes.json</code>. Os dois são
        gratuitos e precisam do Node.js.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          O <code>init</code> pergunta o projeto e os nomes dos arquivos e grava um <code>firebase.json</code> que aponta
          para eles. Ele baixa as últimas regras publicadas, não uma versão anterior nem um rascunho não publicado.
        </li>
        <li>
          Para um banco de dados que não seja o <code>(default)</code>, adicione <code>--database &lt;id&gt;</code> ao{' '}
          <code>firestore:indexes</code>. O <code>init</code> pergunta qual banco de dados configurar, mas busca as
          regras sem o nome do banco de dados, então confira se o <code>firestore.rules</code> veio do banco que você
          queria.
        </li>
      </ul>

      <h2 id="copy-rules">3. Copiar as regras do console</h2>

      <p>
        Para as regras atuais, uma única vez, o console basta. Abra <strong>Firestore Database</strong> &gt;{' '}
        <strong>Regras (Rules)</strong>, clique no editor, selecione tudo com Ctrl+A (⌘A no Mac), copie e cole em um
        arquivo chamado <code>firestore.rules</code>. Para copiar uma versão anterior, escolha-a à esquerda primeiro.
      </p>

      <p>
        Os índices não têm esse atalho. A guia Índices (Indexes) é uma tabela, não texto, então ter um arquivo com eles
        significa escrever cada índice à mão no <code>firestore.indexes.json</code>.
      </p>

      <h2 id="deploy">Implantar os arquivos de volta</h2>

      <p>
        Os dois arquivos ficam ao lado de um <code>firebase.json</code> que aponta para eles, o mesmo que o{' '}
        <code>firebase init firestore</code> grava:
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        Depois execute <code>firebase deploy --only firestore</code>, ou <code>firestore:rules</code> ou{' '}
        <code>firestore:indexes</code> para só um deles.
      </p>

      <ul>
        <li>
          Se o projeto tiver índices que o arquivo não lista, a CLI os mostra e pergunta antes de excluí-los. O{' '}
          <code>--force</code> os exclui sem perguntar. Uma política de TTL que falte no arquivo não é excluída.
        </li>
        <li>
          Adicione <code>--project</code> para implantar as mesmas regras e índices em outro projeto, por exemplo de
          produção para homologação.
        </li>
        <li>
          As regras implantadas passam a valer imediatamente para todos os clientes, então teste as alterações primeiro
          no emulador do Firestore.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'É possível baixar as regras de segurança do Firestore no Console do Firebase?',
    answer:
      'Não com um botão. A guia Regras (Rules) as mostra em um editor do qual você pode copiá-las, o firebase init firestore as baixa para o firestore.rules, e uma extensão do navegador como o Firexport adiciona um botão Exportar que as salva como firestore.rules.',
  },
  {
    question: 'Como exporto os índices do Firestore para firestore.indexes.json?',
    answer:
      'Execute firebase firestore:indexes > firestore.indexes.json com a Firebase CLI, ou exporte o arquivo da guia Índices (Indexes) com o Firexport. Os dois gravam os índices compostos e as substituições de campo no formato que o firebase deploy lê.',
  },
  {
    question: 'Como copio os índices do Firestore para outro projeto?',
    answer:
      'Exporte o firestore.indexes.json do primeiro projeto e depois execute firebase deploy --only firestore:indexes --project com o ID do outro projeto. Os novos índices são criados em segundo plano, e as consultas que precisam de um deles falham até que ele apareça como Ativado (Enabled).',
  },
  {
    question: 'Posso recuperar uma versão anterior das minhas regras do Firestore?',
    answer:
      'Sim, pelo console. A guia Regras (Rules) lista as versões anteriores à esquerda; escolha uma para vê-la e depois copie-a ou exporte-a com o Firexport. O firebase init firestore só baixa as últimas regras publicadas.',
  },
  {
    question: 'Exportar regras ou índices consome leituras do Firestore?',
    answer:
      'Não. As regras e as definições de índice não são documentos, então salvá-las não lê nada do seu banco de dados, seja pelo console, pela CLI ou pelo Firexport.',
  },
];
