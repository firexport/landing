import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console
// controls are named in Portuguese with the English name in parentheses (the console's language follows the account and
// may be English). How the numbers were measured is in ko.tsx's header comment.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Ver dados no console do Firebase também gera leituras do Firestore. Elas são cobradas como as leituras do seu
        app, e a fatura não consegue separar umas das outras. Contamos as solicitações que o console envia e recebe e
        comparamos com as métricas do Cloud Monitoring.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>A visualização em painel lê cada documento duas vezes.</strong> Numa coleção grande, um clique custa
            608.{' '}
            <a className="underline underline-offset-2" href="#panel">
              Visualização em painel
            </a>
          </li>
          <li>
            <strong>O criador de consultas lê duas vezes cada resultado.</strong> Ao abri-lo, somam-se 52, então com 66
            resultados são 184.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              Criador de consultas
            </a>
          </li>
          <li>
            <strong>Guias abertas continuam lendo.</strong> Cada mudança num documento na visualização em painel custa
            1.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              Guias abertas
            </a>
          </li>
          <li>
            <strong>A guia Uso conta diferente do faturamento.</strong> O que vale é a fatura.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              Diferenças
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">Leituras por ação</h2>

      <p>Edição Standard, pelas regras de faturamento.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que você faz</th>
              <th>Leituras</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Abrir a guia Dados (Data)</th>
              <td>1 (lista de coleções de nível superior)</td>
            </tr>
            <tr>
              <th scope="row">Abrir uma coleção na visualização em painel</th>
              <td>Documentos × 2 + 8 (até 300)</td>
            </tr>
            <tr>
              <th scope="row">Rolar a lista de documentos até os próximos 300</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">Abrir um documento</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">Abrir o criador de consultas</th>
              <td>Até 52 + a primeira execução</td>
            </tr>
            <tr>
              <th scope="row">Executar o criador de consultas</th>
              <td>2 por resultado</td>
            </tr>
            <tr>
              <th scope="row">Uma consulta sem resultados</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">Uma agregação como COUNT</th>
              <td>1 a cada 1.000 entradas de índice</td>
            </tr>
            <tr>
              <th scope="row">Deixar a visualização em painel aberta</th>
              <td>1 a cada vez que um documento na tela é adicionado ou alterado</td>
            </tr>
            <tr>
              <th scope="row">Recarregar a página</th>
              <td>A tela atual, de novo do zero</td>
            </tr>
            <tr>
              <th scope="row">Guias Regras, Índices e Uso</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">Visualização em painel: duas vezes por documento</h2>

      <p>
        Ao abrir uma coleção na visualização em painel (Panel view), o console recebe os mesmos documentos duas vezes.
      </p>

      <ol>
        <li>
          <strong>A lista de IDs de documentos.</strong> Só traz os IDs, sem campos, mas custa 1 por documento. 300 por
          vez.
        </li>
        <li>
          <strong>Uma consulta em tempo real sobre o mesmo intervalo.</strong> Traz de novo os documentos da lista,
          agora com os campos, e continua observando. De novo, 1 por documento.
        </li>
      </ol>

      <p>
        Somam-se a isso o primeiro documento, que abre sozinho (2), e as consultas que o console abre e fecha logo em
        seguida (6): +8.
      </p>

      <ul>
        <li>
          <strong>Uma coleção de 23 documentos</strong>: 54.
        </li>
        <li>
          <strong>Uma coleção com mais de 300 documentos</strong>: 608 com um clique. 600 a cada vez que você rola a
          lista e carrega os próximos 300.
        </li>
        <li>
          <strong>Rolar 10.000 documentos até o fim</strong> custa cerca de 20.000. É 40% do uso sem custo diário
          (50.000).
        </li>
        <li>
          <strong>Cada documento que você abre custa 2</strong>: o documento, 1, e verificar se ele tem subcoleções, 1.
        </li>
      </ul>

      <h2 id="query-builder">Criador de consultas: duas vezes por resultado</h2>

      <p>O criador de consultas (Query builder) lê duas coisas a cada vez que executa uma consulta.</p>

      <ul>
        <li>
          <strong>Todos os resultados</strong>: 1 por resultado.
        </li>
        <li>
          <strong>Uma verificação de subcoleções para cada linha do resultado</strong>: 1 por linha. Com 120 resultados,
          são 120 verificações.
        </li>
      </ul>

      <p>Ao abri-lo, somam-se 52.</p>

      <ul>
        <li>
          <strong>Os primeiros 50 documentos da coleção</strong>: seja qual for a consulta, traz 50 em ordem de ID de
          documento e os fecha logo em seguida. 50.
        </li>
        <li>
          <strong>Duas listas de coleções</strong>: a lista de coleções de nível superior e o seletor de coleções. 2.
        </li>
      </ul>

      <p>
        E a consulta da URL, ou a última que você usou, é executada imediatamente. Isso acontece mesmo quando você só
        troca da visualização em painel para o criador de consultas.
      </p>

      <p>
        Numa guia nova, abrir uma consulta com 66 resultados custa 52 + 66 × 2 = 184; executá-la de novo, 132. Mesmo uma
        consulta com apenas 3 resultados custa 58 ao abrir. Desses 184, a guia Explicação da consulta (Query Explain) só
        mostra as leituras de todos os resultados (66).
      </p>

      <p>
        Se você só precisa da contagem, o COUNT sai muito mais barato. Custa 1 a cada 1.000 entradas de índice, então
        contar 10.000 custa 10.
      </p>

      <h2 id="open-tabs">Guias abertas continuam lendo</h2>

      <ul>
        <li>
          Enquanto uma página do Firestore está aberta, o console observa em tempo real os documentos da visualização em
          painel. Não observa os resultados do criador de consultas.
        </li>
        <li>
          Se um documento observado é adicionado ou alterado, 1; se muda e sai dos resultados, também 1. Se é excluído,
          0.
        </li>
        <li>
          Basta deixar na tela um único documento que muda uma vez por segundo para chegar a 86.400 ou mais por dia.
          Sozinho, ele passa do uso sem custo.
        </li>
        <li>Ao recarregar, o console busca de novo, do zero, as consultas da tela.</li>
        <li>
          Quando a conexão cai e volta (ao fechar o notebook, ao trocar de rede), as consultas também podem ser cobradas
          como novas.
        </li>
      </ul>

      <h2 id="dashboard">A guia Uso conta diferente do faturamento</h2>

      <p>
        A guia Uso (Usage) do Firestore e o Cloud Monitoring não contam as leituras do mesmo jeito que o faturamento. Se
        os números não batem, vale a fatura.
      </p>

      <ul>
        <li>
          <strong>Listas de IDs de coleção</strong>: o painel de uso conta 1 por ID retornado; o faturamento, 1 por
          solicitação. Por isso, verificar um documento sem subcoleções dá 0 no painel de uso e 1 na fatura.
        </li>
        <li>
          <strong>Consultas sem resultados</strong>: 0 no painel de uso, 1 na fatura.
        </li>
        <li>
          <strong>Exemplo</strong>: a consulta de 66 resultados acima dá 170 no painel de uso (medido) e 184 pelas
          regras de faturamento.
        </li>
      </ul>

      <h2 id="enterprise">Edição Enterprise</h2>

      <ul>
        <li>
          As leituras são contadas pelo tamanho dos dados lidos, não por documento (unidades de leitura de 4 KiB).
        </li>
        <li>
          O editor de consultas (Query Editor) mostra a cada execução as unidades de leitura exatas na guia Explicação
          da consulta. Uma execução que leu 100 documentos (11,63 KiB) deu 3 unidades de leitura.
        </li>
      </ul>

      <h2 id="reduce">Como reduzir as leituras</h2>

      <ol>
        <li>
          <strong>Feche a guia quando terminar.</strong> Quanto mais a coleção muda, mais isso importa.
        </li>
        <li>
          <strong>Veja coleções grandes no criador de consultas, com um LIMIT pequeno.</strong> Na visualização em
          painel, um clique custa 608; uma consulta com LIMIT 10 custa 72 ao abrir e 20 ao executar de novo, e não lê
          mais, mesmo que você a deixe aberta.
        </li>
        <li>
          <strong>Para contar, use COUNT.</strong> Custa milhares de vezes menos que rolar a lista até o fim.
        </li>
        <li>
          <strong>Confira o custo da consulta na guia Explicação da consulta.</strong> A cada execução, ela mostra as
          leituras correspondentes aos resultados.
        </li>
      </ol>

      <h2 id="method">Como medimos</h2>

      <p>
        Num projeto de teste (Standard, Chrome), interceptamos e contamos as solicitações que o console envia e recebe.
        Em 26 de setembro e 20 de outubro de 2026, comparamos a contagem com o <code>document/read_ops_count</code> do
        Cloud Monitoring do mesmo minuto, e em 11 e 12 de dezembro verificamos de novo no console atual. Para contar,
        usamos o{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        , que conta as leituras de cada guia do console com as regras deste artigo (grátis).
      </p>

      <ul>
        <li>
          O número de documentos na guia Rede do navegador não é o número de leituras. Os mesmos documentos que o
          servidor reenviou ao ressincronizar os resultados (RESET) não foram cobrados.
        </li>
        <li>
          O console muda sem aviso. Entre setembro e outubro, por exemplo, as solicitações do criador de consultas
          mudaram.
        </li>
      </ul>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>Gerenciar dados com o console</Ext>,{' '}
          <Ext href={SRC.billingFaq}>uso do console nas perguntas frequentes sobre faturamento</Ext>: leituras no
          console também são cobradas, a fatura não separa o console do app e o console usa consultas em tempo real
          enquanto a página está aberta.
        </li>
        <li>
          <Ext href={SRC.pricing}>Preços do Firestore</Ext>: atualizações em tempo real, listeners desconectados, mínimo
          de 1 leitura, agregações, uso sem custo.{' '}
          <Ext href={SRC.otherQueries}>Consultas que não são leituras de documentos</Ext>: listas de IDs de coleção
          custam 1 por solicitação.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>Monitorar o uso</Ext>: diferenças entre o painel de uso e o faturamento.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>,{' '}
          <Ext href={SRC.enterprisePricing}>preços do Enterprise</Ext>.
        </li>
      </ul>
    </>
  );
}
