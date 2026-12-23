import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como exportar dados do Firestore para CSV</h1>

      <p className="lead">
        O Console do Firebase mostra seus dados do Firestore, mas não tem botão para baixá-los como CSV. Há três
        formas práticas de tirar um arquivo CSV do Firestore. Qual delas serve depende de quantos dados você tem e
        de quanta configuração quer fazer.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Os resultados de uma consulta, agora',
            what: 'execute-a no criador de consultas (Query builder) do console e exporte com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Uma exportação repetível, ou colunas do seu jeito',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Todos os documentos de uma coleção grande, ou você já usa o BigQuery',
            what: 'exportação gerenciada com gcloud e depois BigQuery para CSV.',
            anchor: 'gcloud-bigquery',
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
              <th>2. Script com Admin SDK</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome</td>
              <td>Node.js e credenciais do Google Cloud</td>
              <td>Bucket do Cloud Storage e conjunto de dados do BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Faturamento ativado</th>
              <td>Não precisa</td>
              <td>Não precisa</td>
              <td>Obrigatório (plano Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Exporta</th>
              <td>Uma consulta do criador de consultas, com filtros, ordenação e limite</td>
              <td>O que seu código consultar</td>
              <td>Coleções inteiras</td>
            </tr>
            <tr>
              <th scope="row">Timestamps</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>TIMESTAMP do BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Mapas e arrays</th>
              <td>JSON em uma célula</td>
              <td>JSON em uma célula</td>
              <td>JSON em uma célula, após uma consulta de achatamento</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar do Console do Firebase com o Firexport</h2>

      <p>
        A página do Firestore no Console do Firebase tem um <strong>criador de consultas (Query builder)</strong> que
        executa uma consulta e mostra os resultados em uma tabela, mas nada para baixá-los. O{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona um botão Exportar ao lado desses resultados.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Firestore Database</strong> e mude de{' '}
          <strong>visualização em painel (Panel view)</strong> para <strong>criador de consultas (Query builder)</strong>{' '}
          (canto superior direito da guia Dados).
        </li>
        <li>
          Escolha a coleção em <strong>Escopo da consulta (Query scope)</strong> e <strong>Caminho (Path)</strong>,
          adicione filtros ou um limite se quiser e clique em <strong>Executar (Run)</strong>.
        </li>
        <li>
          Clique em <strong>Exportar</strong> acima dos resultados. O Firexport percorre todas as páginas dos resultados
          e baixa um único arquivo CSV. Para JSON, abra o menu <strong>⋮</strong> ao lado do botão e escolha{' '}
          <strong>Exportar para JSON</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="O criador de consultas do Firestore no Console do Firebase, com o botão Exportar que o Firexport adiciona acima dos resultados da consulta"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>O botão Exportar fica acima dos resultados do criador de consultas.</figcaption>
      </figure>

      <p>O que vai para o arquivo:</p>
      <ul>
        <li>Uma coluna Document ID e depois uma coluna por campo, como a tabela do console mostra.</li>
        <li>
          Os valores como o Firestore os armazena, e não como o console os exibe: timestamps ISO 8601, caminhos de
          referência completos, geopoints e mapas e arrays sem truncar, restaurados a partir dos dados que o console já
          carregou.
        </li>
      </ul>

      <p>
        Não há chave de conta de serviço nem faturamento para configurar: funciona na sessão do console em que você já
        está conectado, e o arquivo é montado no seu navegador. Ele exporta uma consulta por vez, então uma subcoleção
        só vem junto se você a consultar como grupo de coleções. Funciona no Chrome e em outros navegadores baseados
        no Chromium. O Firexport é gratuito em um projeto, o projeto ativo, e funciona em todos os projetos com o Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporte sua próxima consulta do Firestore direto do console, sem script nem chave de conta de serviço.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exportar com um script do Admin SDK</h2>

      <p>
        Se preferir não usar uma extensão, ou se a exportação precisa rodar de forma agendada, um script curto em
        Node.js com o Firebase Admin SDK dá conta. Ele precisa de uma conta que possa ler o Firestore: um Proprietário
        ou Editor do projeto, ou o papel Leitor do Cloud Datastore.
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
          Salve o script abaixo como <code>export-to-csv.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node export-to-csv.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Para exportar uma subcoleção de todos os documentos pais, troque <code>db.collection</code> por{' '}
          <code>db.collectionGroup</code>.
        </li>
        <li>
          O script mantém todas as linhas na memória antes de gravar o arquivo. Para milhões de documentos, use o
          método 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exportar com gcloud e BigQuery</h2>

      <p>
        A exportação gerenciada do Firestore grava um backup no Cloud Storage no formato próprio do Firestore, não em
        CSV. O BigQuery consegue carregar esse formato e gravar CSV. É o caminho para coleções grandes, mas precisa do
        faturamento ativado (plano Blaze) e de permissão para executar exportações e gravar no bucket. A{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=pt-br" target="_blank" rel="noopener noreferrer">
          documentação de exportação e importação
        </a>{' '}
        do Google lista os papéis.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        O BigQuery não consegue gravar colunas aninhadas em CSV, e toda tabela carregada de uma exportação do Firestore
        tem uma: <code>__key__</code>, que guarda o ID do documento. Então primeiro faça uma cópia plana com uma
        consulta, transformando mapas e arrays em texto JSON, e extraia essa cópia.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          O BigQuery grava no máximo 1 GB por arquivo. Para mais, use um curinga como{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code>.
        </li>
        <li>
          A exportação é cobrada como uma leitura de documento por documento. Apague a pasta de exportação quando
          terminar, para que ela pare de ocupar o Cloud Storage.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'O Console do Firebase consegue exportar dados do Firestore para CSV?',
    answer:
      'Não. A página do Firestore no Console do Firebase não tem botão de download. A exportação gerenciada (a página Importar/Exportar do console do Google Cloud, ou gcloud firestore export) grava um backup no formato próprio do Firestore no Cloud Storage. Ela serve para restaurar dados, não para abrir em uma planilha.',
  },
  {
    question: 'Exportar dados do Firestore custa dinheiro?',
    answer:
      'Todos os métodos leem cada documento exportado pelo menos uma vez, e o Firestore cobra isso como leituras de documento. Dentro da cota gratuita diária, não custa nada. A exportação gerenciada também exige faturamento ativado no projeto, e seus arquivos ocupam o Cloud Storage até você apagá-los.',
  },
  {
    question: 'Como exporto uma subcoleção?',
    answer:
      'Consulte-a como grupo de coleções. No console, escolha Grupo de coleções (Collection group) como Escopo da consulta (Query scope) no criador de consultas. Em um script, use db.collectionGroup() em vez de db.collection(). Com o gcloud, passe o ID da subcoleção em --collection-ids.',
  },
  {
    question: 'Posso exportar para JSON em vez disso?',
    answer:
      'Sim. O menu Exportar do Firexport tem Exportar para JSON. Um script pode gravar JSON.stringify(rows) em vez de CSV. No BigQuery, bq extract --destination_format=NEWLINE_DELIMITED_JSON mantém mapas e arrays aninhados.',
  },
];
