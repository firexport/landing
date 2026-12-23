import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>Como exportar dados do Firestore para JSON</h1>

      <p className="lead">
        O Realtime Database tem um botão Exportar JSON no Console do Firebase. O Firestore, não. Há três formas
        práticas de tirar documentos do Firestore como JSON, desde os resultados de uma consulta até uma coleção
        inteira com suas subcoleções.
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
            when: 'Uma coleção com suas subcoleções, ou uma exportação repetível',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Todos os documentos de uma coleção grande, ou você já usa o BigQuery',
            what: 'exportação gerenciada com gcloud e depois BigQuery para JSON.',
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
              <th scope="row">Arquivo</th>
              <td>Um array JSON</td>
              <td>Um array JSON</td>
              <td>JSON delimitado por linha, um documento por linha</td>
            </tr>
            <tr>
              <th scope="row">Subcoleções</th>
              <td>Separadamente, como consulta de grupo de coleções</td>
              <td>Aninhadas em cada documento (opcional)</td>
              <td>Separadamente, uma tabela por ID de coleção</td>
            </tr>
            <tr>
              <th scope="row">Timestamps</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>Texto de timestamp do BigQuery</td>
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
          Abra o menu <strong>⋮</strong> ao lado do botão <strong>Exportar</strong> e escolha{' '}
          <strong>Exportar para JSON</strong>. O Firexport percorre todas as páginas dos resultados e baixa um único
          arquivo JSON. (O botão Exportar em si salva CSV.)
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
        <figcaption>O botão Exportar e seu menu ⋮ ficam acima dos resultados do criador de consultas.</figcaption>
      </figure>

      <p>
        O arquivo é um array JSON com um objeto por documento: uma chave <code>Document ID</code> e depois os campos
        do documento. Números, booleanos e null mantêm seus tipos JSON, e mapas e arrays saem aninhados e completos,
        mesmo quando o console os corta com “…”. Timestamps, geopoints e referências, que o console só mostra como
        texto, são restaurados a partir dos dados que o console já carregou:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        Não há chave de conta de serviço nem faturamento para configurar: funciona na sessão do console em que você já
        está conectado, e o arquivo é montado no seu navegador. Funciona no Chrome e em outros navegadores baseados no
        Chromium. O Firexport é gratuito em um projeto, o projeto ativo, e funciona em todos os projetos com o Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporte sua próxima consulta do Firestore como JSON direto do console, sem script nem chave de conta de serviço.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exportar com um script do Admin SDK</h2>

      <p>
        Um script curto em Node.js com o Firebase Admin SDK consegue exportar uma coleção inteira e pode descer às
        subcoleções, o que nenhum dos outros métodos faz. Ele precisa de uma conta que possa ler o Firestore: um
        Proprietário ou Editor do projeto, ou o papel Leitor do Cloud Datastore.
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
          Salve o script abaixo como <code>export-to-json.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node export-to-json.mjs users</code>. Adicione <code>--subcollections</code> para incluir as
          subcoleções de cada documento.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Com <code>--subcollections</code>, cada documento que tem subcoleções recebe uma chave{' '}
          <code>__collections__</code> com elas, aninhadas até onde forem. Encontrá-las custa uma requisição a mais
          por documento, então coleções grandes demoram mais.
        </li>
        <li>
          Subcoleções sob um documento que não existe por si só (o console mostra o ID dele em itálico) não são
          alcançadas a partir da coleção pai. Exporte essas por grupo de coleções.
        </li>
        <li>
          O script mantém tudo na memória antes de gravar o arquivo. Para milhões de documentos, use o método 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exportar com gcloud e BigQuery</h2>

      <p>
        A exportação gerenciada do Firestore grava um backup no Cloud Storage no formato próprio do Firestore, não em
        JSON. O BigQuery consegue carregar esse formato e gravá-lo de volta como JSON. É o caminho para coleções
        grandes, mas precisa do faturamento ativado (plano Blaze) e de permissão para executar exportações e gravar
        no bucket. A{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=pt-br" target="_blank" rel="noopener noreferrer">
          documentação de exportação e importação
        </a>{' '}
        do Google lista os papéis.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          O arquivo é JSON delimitado por linha: um documento por linha, não um array. Para transformá-lo em um array,
          execute <code>jq -s . users.json &gt; users-array.json</code>.
        </li>
        <li>
          Mapas e arrays continuam aninhados. Cada linha também tem um objeto <code>__key__</code> da exportação, que
          guarda o ID do documento.
        </li>
        <li>
          O BigQuery grava no máximo 1 GB por arquivo. Para mais, use um curinga como{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code>.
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
    question: 'O Console do Firebase consegue exportar dados do Firestore para JSON?',
    answer:
      'Não. O Realtime Database tem Exportar JSON no menu do visualizador de dados, mas a guia Dados do Firestore não tem download. A exportação gerenciada (a página Importar/Exportar do console do Google Cloud, ou gcloud firestore export) grava um backup no formato próprio do Firestore no Cloud Storage, não em JSON.',
  },
  {
    question: 'Por que a API REST do Firestore retorna valores como {"stringValue": "..."}?',
    answer:
      'A API REST embrulha cada campo no seu tipo: stringValue, integerValue, timestampValue, mapValue e assim por diante. É JSON, mas não no formato dos seus documentos. O Admin SDK (método 2) desembrulha esses tipos para você.',
  },
  {
    question: 'Posso importar o JSON de volta para o Firestore?',
    answer:
      'Não diretamente. O gcloud firestore import só lê exportações gerenciadas, e nenhum desses arquivos JSON é uma. Para carregar um arquivo JSON, grave-o de volta com um script (o BulkWriter do Admin SDK lida com lotes grandes). Se o objetivo é restaurar dados, use a exportação e a importação gerenciadas em vez de JSON.',
  },
  {
    question: 'Exportar dados do Firestore custa dinheiro?',
    answer:
      'Todos os métodos leem cada documento exportado pelo menos uma vez, e o Firestore cobra isso como leituras de documento. Dentro da cota gratuita diária, não custa nada. A exportação gerenciada também exige faturamento ativado no projeto, e seus arquivos ocupam o Cloud Storage até você apagá-los.',
  },
];
