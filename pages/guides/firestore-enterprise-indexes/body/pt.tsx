import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Portuguese (Brazil). Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console
// controls are named in Portuguese with the English name in parentheses, as in the Enterprise vs Standard post.
export default function Body() {
  return (
    <>
      <h1>Gerenciamento de índices no Firestore Enterprise: só lembre disto</h1>

      <p className="lead">
        O Firestore Enterprise executa uma consulta mesmo quando nenhum índice corresponde a ela. Ele escaneia a coleção
        inteira e cobra pelo que escaneou. Por isso, um índice que falta não dá erro: aparece só como custo e latência, e
        enquanto você desenvolve com poucos documentos nem dá para notar.{' '}
        <strong>
          Deixe a criação dos índices das suas consultas com um agente de IA; a sua parte é encontrar o que ele deixou
          passar das duas formas abaixo e devolver para ele.
        </strong>
      </p>

      <p>
        As leituras custam uma unidade a cada 4 KiB lidos, então, sem índice, a conta acompanha o tamanho da coleção. Uma
        consulta que busca um documento de 2 KiB entre 100.000 custa 2 unidades com índice e 50.000 sem ele (
        <Ext href={SRC.queryPricing}>exemplos de preços de consultas</Ext>).
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão citada neste guia, é nosso. Dá para fazer o mesmo sem ele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Quando uma consulta está lenta ou cara',
            what: 'Passe a consulta para a IA encontrar a causa com o Query Explain e corrigir.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: 'Para achar antes as consultas problemáticas',
            what: 'Exporte os dados do Query Insights e passe para a IA melhorar essas consultas.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. Peça à IA para corrigir consultas lentas ou caras com o Query Explain</h2>

      <p>
        Um agente de IA executa o Query Explain sozinho com uma biblioteca de cliente de servidor, então basta dizer qual
        consulta está lenta ou cara (<Ext href={SRC.explain}>Query Explain</Ext>,{' '}
        <Ext href={SRC.optimize}>Otimizar o desempenho das consultas</Ext>).
      </p>

      <p>
        Se quiser ver você mesmo, rode as mesmas condições no editor de consultas (Query Editor) da guia Dados (Data) do
        Firestore no console e abra a guia Query Explain. Se a base da árvore de execução for um <code>TableScan</code>,
        tudo foi escaneado sem índice. O console executa a consulta de verdade, então você paga o custo dela. Com o
        Firexport, você vê o resultado como um cartão com unidades de leitura, latência e a árvore de execução.
      </p>

      <h2 id="query-insights">2. Exporte o Query Insights para a IA achar antes as consultas problemáticas</h2>

      <p>
        O Query Explain olha só a consulta que você escolhe, mas a guia Query Insights do Firestore no console agrupa por
        formato as consultas que de fato rodam e mostra, por até 30 dias, quantas vezes cada uma rodou e sua média de
        resultados retornados, documentos escaneados e entradas de índice escaneadas (
        <Ext href={SRC.insights}>Query Insights</Ext>). A IA escolhe as consultas que escaneiam muito mais do que retornam
        e adiciona os índices de que elas precisam.
      </p>

      <p>
        O Query Insights não tem API documentada, então um agente não consegue lê-lo sozinho: a verificação começa quando
        uma pessoa entrega os dados. Copiar a tabela do console também funciona.
      </p>

      <p>
        O Firexport adiciona um botão Exportar à direita do seletor de período do Query Insights que salva as 100
        principais consultas em CSV ou JSON, com os valores sem arredondamento e uma amostra de cada consulta. Ele não
        lê nada do seu banco de dados. Use para guardar os dados além dos 30 dias, comparar antes e depois de mudar um
        índice ou entregar a um agente de IA. O Firexport é gratuito em um projeto, o projeto ativo, e funciona em todos
        os projetos com o Pro.
      </p>

      <InstallCta slug={guide.slug}>Exporte o Query Insights em CSV ou JSON e entregue ao seu agente de IA.</InstallCta>

      <p>
        O Query Insights também mostra recomendações de índice. Abra uma na linha da consulta e salve, e o índice é criado
        no banco de dados na hora. As recomendações são geradas periodicamente a partir de consultas passadas e só propõem
        novos índices compostos. Elas nunca sugerem mudar ou excluir um índice que você já tem.
      </p>

      <p>
        O Query Insights só mostra algo quando alguém o abre. Crie uma política de alertas do Cloud Monitoring para ser
        avisado quando o escaneamento subir de repente, nas unidades de leitura cobradas (
        <code>firestore.googleapis.com/api/billable_read_units</code>) ou nos documentos escaneados por consulta (
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>) (
        <Ext href={SRC.metrics}>lista de métricas</Ext>). Você também pode pedir à IA para criar a política de alertas.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">Fontes</h2>

      <p>Verificado em 2026-11-20. As páginas do Enterprise foram atualizadas pela última vez em 2026-11-18.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>Visão geral dos índices</Ext>: sem índices automáticos
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>Otimizar o desempenho das consultas</Ext>: a
          árvore de execução, TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: as colunas, retenção de 30 dias, recomendações de índice e seus
          limites
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>Exemplos de preços</Ext>,{' '}
          <Ext href={SRC.queryPricing}>exemplos de preços de consultas</Ext>, <Ext href={SRC.quotas}>cotas</Ext>: unidades
          de leitura, custo do Query Explain, 128 MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Métricas do Cloud Monitoring</Ext>: <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Medição do Firexport (2026-09-24): o editor de consultas do console sempre executa no modo analyze</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'O que acontece ao consultar o Firestore Enterprise sem índice?',
    answer:
      'A consulta roda sem erro. Ela escaneia a coleção inteira (um TableScan), você paga unidades de leitura pelos bytes escaneados e a ordenação acontece na memória, com limite de 128 MiB por consulta.',
  },
  {
    question: 'O Firestore Enterprise cria índices de campo único automaticamente?',
    answer:
      'Não. Ele não cria nenhum índice. Até uma consulta com um único orderBy precisa de um índice próprio para evitar um escaneamento.',
  },
  {
    question: 'Como verifico se uma consulta usa um índice?',
    answer:
      'Veja o nó da base da árvore de execução no Query Explain. Um TableScan significa que nenhum índice foi usado; quando um índice é usado, o nó mostra o ID e os campos dele.',
  },
  {
    question: 'As recomendações de índice do Query Insights são aplicadas automaticamente?',
    answer: 'Não. O índice só é criado quando você abre a recomendação e salva.',
  },
];
