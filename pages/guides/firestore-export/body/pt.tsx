import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Brazilian Portuguese. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and
// anchors. Console controls carry the English name in parentheses (the console's language follows the account and may be
// English). The soft hyphen in the backup label lets "restauração" break in its narrow box on a phone. Written to keep
// readers from getting confused rather than to tell them more. Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>Exportação do Firestore muito mais fácil que o método oficial</h1>

      <p className="lead">
        Para fazer backup e restaurar, use o método oficial (exportação gerenciada). Se você precisa de um arquivo CSV ou
        JSON, o Firexport é muito mais simples. Ele dá conta de até 50.000 documentos; acima disso, o método oficial é
        melhor.
      </p>

      <Updated date={guide.updated}>O Firexport é uma extensão do Chrome feita por nós.</Updated>

      <h2 id="choose">Escolha pelo que você precisa</h2>

      <ChooseMethod
        labels={{
          question: 'Do que você precisa?',
          file: 'Arquivos CSV ou JSON',
          backup: 'Backup e restau\u00ADração',
          analysis: 'Análise no BigQuery',
          small: 'Até 50.000',
          large: 'Mais de 50.000',
          firexport: 'Firexport',
          firexportLines: ['Direto no console', 'Arquivos CSV, JSON, YAML'],
          official: 'Método oficial',
          officialLines: ['Exportação gerenciada, backups agendados', 'Carregar no BigQuery'],
        }}
      />

      <p>
        Baixe arquivos de até 50.000 documentos com o Firexport e use o método oficial para backups, análises e arquivos
        com mais de 50.000. De fato, 97,6% das exportações feitas com o Firexport em um ano tinham 10.000 documentos ou
        menos.
      </p>

      <h2 id="compare">O método oficial e o Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>Método oficial (exportação gerenciada)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">O que é preciso</th>
              <td>O plano Blaze, papéis do IAM, um bucket do Cloud Storage, a CLI gcloud</td>
              <td>Chrome, com login no console</td>
            </tr>
            <tr>
              <th scope="row">O que você recebe</th>
              <td>Um formato que não dá para abrir direto (LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">Escopo</th>
              <td>O banco de dados inteiro ou grupos de coleções. A exportação completa inclui as subcoleções</td>
              <td>Os resultados de uma consulta. As subcoleções ficam de fora</td>
            </tr>
            <tr>
              <th scope="row">Valores</th>
              <td>Os tipos originais</td>
              <td>Os valores originais</td>
            </tr>
            <tr>
              <th scope="row">Custo</th>
              <td>Uma leitura por documento, mais o Cloud Storage</td>
              <td>
                Uma leitura por documento (quando o console executa a consulta). O Firexport não adiciona leituras, a
                não ser que você peça para preencher os valores longos que o editor de consultas dos bancos Enterprise
                corta (uma a mais por documento que os tenha)
              </td>
            </tr>
            <tr>
              <th scope="row">Restauração</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>Não serve para backups</td>
            </tr>
            <tr>
              <th scope="row">Onde roda</th>
              <td>No servidor</td>
              <td>Na aba do seu navegador. Testado com até 50.000 documentos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        O método oficial exporta com um único comando, <code>gcloud firestore export gs://NOME_DO_BUCKET</code>, e
        restaura com <code>gcloud firestore import</code>. A importação sobrescreve documentos com o mesmo ID.
      </p>

      <h2 id="firexport">Baixe um arquivo com o Firexport</h2>

      <ol>
        <li>
          Em <strong>Firestore Database</strong>, mude de <strong>visualização em painel (Panel view)</strong> para{' '}
          <strong>criador de consultas (Query builder)</strong>.
        </li>
        <li>Escolha a coleção e execute a consulta. Para a coleção inteira, execute-a sem limite.</li>
        <li>
          <strong>Clique em Exportar e escolha um formato.</strong>
        </li>
      </ol>

      <p>
        <strong>Para subcoleções, execute uma consulta de grupo de coleções</strong> e ative “Incluir caminho do documento”
        nas configurações.
      </p>

      <InstallCta slug={guide.slug}>
        Baixe os resultados da sua consulta do Firestore como arquivo, direto do Console do Firebase.
      </InstallCta>

      <h2 id="size">Quanto ele suporta</h2>

      <p>
        O Firexport dá conta de arquivos de até cerca de 25 MB. Com documentos de tamanho comum, são cerca de 50.000; com
        documentos grandes, o arquivo chega a 25 MB com menos.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>Tamanho do arquivo</th>
              <th>O que o Firexport faz</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Até 25 MB</td>
              <td>Baixa assim que você clica</td>
            </tr>
            <tr>
              <td>Mais de 25 MB</td>
              <td>
                Primeiro pergunta onde salvar e depois grava no arquivo página por página. A exportação nunca precisa caber
                na memória da aba
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        A gravação página por página é ativada pelo tamanho estimado do arquivo, não pelo número de documentos, então uma
        coleção de documentos grandes também é exportada até o fim sem problemas de memória. Leva um tempo proporcional ao
        número de documentos (156 segundos para 50.000), então, para dados que muitas vezes passam de 25 MB, o método
        oficial, que roda no servidor, é melhor.
      </p>

      <p>O limite do criador de consultas vai até 10.000, então, para obter mais, execute a consulta sem limite.</p>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: o plano Blaze, as permissões, o formato LevelDB, uma
          leitura por documento, a sobrescrita na importação
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: backups agendados, restauração em um novo banco de dados
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: carregar no BigQuery exige{' '}
          <code>--collection-ids</code> na exportação
        </li>
      </ul>
    </>
  );
}
