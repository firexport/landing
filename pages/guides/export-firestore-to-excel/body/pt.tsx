import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Brazilian Portuguese. The console's and Excel's controls are named in Portuguese with the English name in
// parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>Texto acentuado ou não latino sai embaralhado: “José Müller” aparece como “JosÃ© MÃ¼ller”</>,
    cause: <>O CSV é UTF-8 sem marca de ordem de bytes (BOM), então o Excel o lê na codificação legada do seu sistema</>,
    fix: <>Use um CSV que comece com BOM (o do Firexport começa), ou defina <strong>Origem do Arquivo (File Origin)</strong> como 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>Todas as linhas caem na coluna A</>,
    cause: <>Sua região usa ponto e vírgula como separador de lista (comum na Europa), e o arquivo usa vírgulas</>,
    fix: <>Defina <strong>Delimitador (Delimiter)</strong> como Vírgula</>,
  },
  {
    symptom: <>“00123” vira 123, e um ID de 20 dígitos vira 1.23457E+19</>,
    cause: <>O Excel transforma em número tudo o que parece número, e números guardam só 15 dígitos</>,
    fix: <>Defina a detecção de tipo de dados como <strong>Não detectar tipos de dados (Do not detect data types)</strong>, para que toda coluna chegue como texto</>,
  },
  {
    symptom: <>Timestamps são ordenados como texto, não como datas</>,
    cause: <>Aberto diretamente, o Excel deixa texto ISO 8601 como 2026-08-24T04:16:09Z como texto. Com a detecção de tipo desligada, toda coluna é texto</>,
    fix: <>Em <strong>Transformar Dados (Transform Data)</strong>, mude o tipo da coluna para Data/Hora/Fuso Horário</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Como exportar dados do Firestore para o Excel</h1>

      <p className="lead">
        O Excel não consegue ler o Firestore diretamente, então todo caminho passa por um arquivo: um CSV que você abre
        no Excel, ou um .xlsx que um script grava para você. Conseguir o arquivo é a parte fácil. Abri-lo sem que o
        Excel embaralhe o texto, derrube os zeros à esquerda ou enfie tudo em uma coluna é onde a maioria trava, e este
        guia cobre isso também.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. O método 2 não precisa dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Os resultados de uma consulta, agora',
            what: 'exporte um CSV do criador de consultas (Query builder) do console com uma extensão do navegador e importe com Dados > De Texto/CSV (Data > From Text/CSV).',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Uma coleção inteira, com números e datas já tipados',
            what: 'um script do Admin SDK que grava um arquivo .xlsx.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Google Sheets em vez do Excel',
            what: 'importe qualquer um dos arquivos com Arquivo > Importar (File > Import).',
            anchor: 'google-sheets',
            method: 'Google Sheets',
          },
        ]}
      />

      <h2 id="firebase-console">1. Exportar um CSV do Console do Firebase e abri-lo no Excel</h2>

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
          Clique em <strong>Exportar</strong> acima dos resultados. O Firexport percorre todas as páginas dos
          resultados e baixa um único arquivo CSV.
        </li>
        <li>
          No Excel, vá em <strong>Dados &gt; De Texto/CSV (Data &gt; From Text/CSV)</strong> (no grupo Obter e Transformar
          Dados), escolha o arquivo, confira a visualização e clique em <strong>Carregar (Load)</strong>. A tabela
          abaixo diz qual configuração mudar se a visualização parecer errada.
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

      <p>
        O CSV do Firexport começa com uma marca de ordem de bytes UTF-8, então o Excel lê texto não inglês
        corretamente mesmo se você só der dois cliques no arquivo. Ainda assim, com dois cliques o Excel adivinha o
        separador e os tipos, e por isso a caixa de diálogo de importação é o caminho mais seguro. O Firexport grava
        timestamps ISO 8601 que o Excel consegue transformar em datas, e restaura mapas e arrays longos que o console
        corta com “…”. Ele é gratuito em um projeto, o projeto ativo, e funciona em todos os projetos com o Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporte sua próxima consulta do Firestore para um CSV que abre limpo no Excel, direto do console.
      </InstallCta>

      <h3 id="csv-problems">Quando o Excel estraga um CSV</h3>

      <p>
        Isso acontece com qualquer CSV, seja qual for o jeito que você exportou. Todas as correções são configurações
        na visualização de <strong>De Texto/CSV (From Text/CSV)</strong>.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que você vê</th>
              <th>Por quê</th>
              <th>Correção</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Mapas e arrays chegam como texto em uma célula, porque uma célula guarda um valor. Se precisar dos campos deles
        como colunas, selecione a coluna em <strong>Transformar Dados (Transform Data)</strong> e use{' '}
        <strong>Analisar &gt; JSON (Parse &gt; JSON)</strong>, depois expanda. Isso exige JSON válido em toda célula, o
        que o Firexport e o script abaixo sempre gravam.
      </p>

      <h2 id="admin-sdk-script">2. Gravar um arquivo .xlsx com um script do Admin SDK</h2>

      <p>
        Um script pode pular a etapa do CSV e gravar uma pasta de trabalho do Excel diretamente, com cada célula já no
        tipo certo: números como números, timestamps como datas e IDs como texto, então nada perde um zero à esquerda.
        Ele precisa do Node.js e de uma conta que possa ler o Firestore: um Proprietário ou Editor do projeto, ou o
        papel Leitor do Cloud Datastore.
      </p>

      <ol>
        <li>
          Instale o Admin SDK e o ExcelJS: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          Faça login para obter credenciais locais: <code>gcloud auth application-default login</code>. Em um
          servidor, aponte <code>GOOGLE_APPLICATION_CREDENTIALS</code> para uma chave de conta de serviço.
        </li>
        <li>
          Salve o script abaixo como <code>export-to-excel.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node export-to-excel.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          A pasta de trabalho tem uma planilha com o nome da coleção e uma linha de cabeçalho em negrito e congelada:
          uma coluna <code>documentId</code> e depois uma coluna por campo.
        </li>
        <li>
          Timestamps são datas do Excel mostradas como <code>yyyy-mm-dd hh:mm:ss</code>, em UTC. Mapas, arrays e
          geopoints são texto JSON, e referências são caminhos de documento.
        </li>
        <li>
          Uma planilha do Excel comporta 1.048.576 linhas, e o script mantém todas as linhas na memória até gravar o
          arquivo. Para coleções maiores, use o caminho do gcloud e BigQuery no{' '}
          <Link href={guidePath('export-firestore-to-csv')}>guia de CSV</Link>.
        </li>
      </ul>

      <h2 id="google-sheets">Google Sheets</h2>

      <p>
        O Google Sheets abre os dois arquivos. Vá em <strong>Arquivo &gt; Importar (File &gt; Import)</strong>, envie o
        CSV ou o .xlsx e escolha para onde ele vai (uma nova planilha, uma nova página ou a atual).
      </p>

      <ul>
        <li>Para um CSV, defina o separador como <strong>Vírgula</strong> (ou deixe em Detectar automaticamente).</li>
        <li>
          Desmarque <strong>Converter texto em números, datas e fórmulas (Convert text to numbers, dates, and
          formulas)</strong> se seus dados tiverem IDs, telefones ou códigos com zeros à esquerda. Senão o Sheets
          transforma “00123” em 123.
        </li>
        <li>Uma planilha comporta 10 milhões de células no total, somando todas as páginas.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'O Excel consegue se conectar ao Firestore diretamente?',
    answer:
      'Não com um conector integrado: o Obter Dados do Excel não tem uma fonte Firestore. Você exporta um arquivo primeiro, um CSV que o Excel importa ou um .xlsx que um script grava, como mostra este guia.',
  },
  {
    question: 'Por que o Excel mostra caracteres embaralhados como “JosÃ©” no meu CSV?',
    answer:
      'O arquivo é UTF-8, mas não tem marca de ordem de bytes, então o Excel o lê na codificação legada do seu sistema. Use um CSV que comece com BOM (o do Firexport começa), ou importe com Dados > De Texto/CSV (Data > From Text/CSV) e defina Origem do Arquivo (File Origin) como 65001: Unicode (UTF-8).',
  },
  {
    question: 'Quantas linhas o Excel ou o Google Sheets comportam?',
    answer:
      'Uma planilha do Excel comporta 1.048.576 linhas, e uma célula, no máximo 32.767 caracteres. Uma planilha do Google Sheets comporta 10 milhões de células no total. Para coleções maiores, exporte para CSV com gcloud e BigQuery e trabalhe com os dados lá.',
  },
  {
    question: 'Exportar dados do Firestore custa dinheiro?',
    answer:
      'Todos os métodos leem cada documento exportado pelo menos uma vez, e o Firestore cobra isso como leituras de documento. Dentro da cota gratuita diária, não custa nada.',
  },
];
