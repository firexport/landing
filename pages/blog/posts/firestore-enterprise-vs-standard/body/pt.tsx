import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Portuguese with the English name in
// parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        A edição que você escolhe ao criar um banco de dados do Firestore, Standard ou Enterprise, não pode ser trocada
        depois. Agora que o modo nativo da edição Enterprise está em disponibilidade geral (GA) desde abril de 2026, vale
        mais a pena começar apps novos no Enterprise. Com uma condição: você mesmo cuida dos índices e do acesso dos
        clientes.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Escolha a que menos vai te travar.</strong> Os limites do Standard só somem migrando os dados; os
            problemas do Enterprise quase sempre se resolvem implantando um índice.{' '}
            <a className="underline underline-offset-2" href="#one-way">Por quê</a>
          </li>
          <li>
            <strong>O mesmo código, mais consultas.</strong> Listeners em tempo real, modo off-line e regras de segurança
            funcionam como no Standard, e entram as consultas Pipeline para busca, agregação e junção.{' '}
            <a className="underline underline-offset-2" href="#more-queries">O que você ganha</a>
          </li>
          <li>
            <strong>Leituras com índice custam menos.</strong> Ler por ID um documento de até 4 KiB custa um sexto do
            Standard. Gravações ficam mais caras quanto mais índices houver, e exclusões sempre custam mais.{' '}
            <a className="underline underline-offset-2" href="#pricing">Preços</a>
          </li>
          <li>
            <strong>Índices e acesso ficam por sua conta.</strong> Uma consulta sem índice lê a coleção inteira sem dar
            erro, e outra pessoa pode provocar isso de propósito.{' '}
            <a className="underline underline-offset-2" href="#indexes">O que fazer</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Por que o Enterprise é o melhor ponto de partida</h2>

      <h3 id="one-way">1. Não dá para trocar, então comece pela que menos trava</h3>

      <p>
        A edição é definida quando o banco de dados é criado e não muda. Trocar significa mover os dados para um banco
        novo, recriar os índices e as configurações de TTL e backup, e publicar uma versão do app que aponte para o banco
        novo (<Ext href={SRC.migrate}>guia de migração</Ext>).
      </p>

      <p>
        Por isso, comece pelo lado em que é menos provável ficar travado. O que trava no Standard são recursos como
        busca, agregação e junções, contornados com migração ou mudança de estrutura. O que trava no Enterprise costuma
        ser um índice que falta: você implanta o índice sem mexer no código nem nos dados.
      </p>

      <h3 id="more-queries">2. O mesmo código, mais consultas</h3>

      <p>
        O modo nativo do Enterprise usa os mesmos SDKs do Firebase e as mesmas consultas (operações Core) do Standard.{' '}
        <code>where()</code>, <code>orderBy()</code>, listeners <code>onSnapshot()</code>, o cache off-line e as regras
        de segurança funcionam igual, e ele oferece o emulador local, gatilhos do Cloud Functions (2ª geração), as
        mesmas regiões do Standard e o uso sem custo do plano Spark. A diferença está na ordenação: documentos com o
        mesmo valor de ordenação não são desempatados pelo ID, então, se você pagina com cursores, inclua o ID do
        documento no <code>orderBy</code>.
      </p>

      <p>Além disso, vêm as consultas Pipeline. O que no Standard exigia contornos vira uma consulta só.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que você quer</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Busca em texto completo</th>
              <td>Sincronizar com um serviço de busca externo (Algolia etc.)</td>
              <td>Busca de texto</td>
            </tr>
            <tr>
              <th scope="row">Lugares dentro de um raio</th>
              <td>Criar um campo geohash e consultar por intervalos</td>
              <td>Busca geoespacial</td>
            </tr>
            <tr>
              <th scope="row">Buscar por parte do texto ou regex</th>
              <td>Só correspondência de prefixo</td>
              <td>
                <code>str_contains</code>, <code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Totais por grupo, contagem de valores distintos</th>
              <td>Agregar cada grupo separadamente ou manter documentos contadores</td>
              <td>
                Uma etapa <code>aggregate</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Ler combinando outra coleção</th>
              <td>Desnormalizar ou ler várias vezes</td>
              <td>Junções com subconsultas</td>
            </tr>
            <tr>
              <th scope="row">Atualizar ou excluir em massa o que atende a uma condição</th>
              <td>Um script que lê e grava em lotes</td>
              <td>
                Etapas <code>update</code> e <code>delete</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Impedir valores duplicados</th>
              <td>Um documento com o valor como ID mais uma transação</td>
              <td>Índice único</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        A busca de texto, a geoespacial e as atualizações e exclusões em massa (DML) chegaram à disponibilidade geral em
        outubro de 2026. Mas o Pipeline faz leituras pontuais: não tem listeners em tempo real nem modo off-line, e, no
        Pipeline, as regras de segurança só entendem filtros simples que comparam um campo com uma constante. Deixe as
        listas na tela e as atualizações ao vivo em consultas Core, use Pipeline para busca, agregação e relatórios, e
        rode Pipelines complexos no servidor (Admin SDK, Cloud Functions).
      </p>

      <h3 id="pricing">3. Leituras com índice custam menos</h3>

      <p>
        O Standard cobra pelo número de documentos; o Enterprise, pelos bytes lidos e gravados. São os{' '}
        <Ext href={SRC.pricing}>preços</Ext> de us-central1 em novembro de 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Leituras</th>
              <td>US$ 0,30 por milhão de documentos</td>
              <td>1 unidade a cada 4 KiB, US$ 0,05 por milhão de unidades</td>
            </tr>
            <tr>
              <th scope="row">Gravações</th>
              <td>US$ 0,90 por milhão de documentos; atualizar índices é grátis</td>
              <td>1 unidade a cada 1 KiB, US$ 0,26 por milhão de unidades, mais 1 unidade por entrada de índice</td>
            </tr>
            <tr>
              <th scope="row">Exclusões</th>
              <td>US$ 0,10 por milhão de documentos</td>
              <td>Unidades de gravação (documento + entradas de índice)</td>
            </tr>
            <tr>
              <th scope="row">Atualizações em tempo real</th>
              <td>Contam como leituras, US$ 0,30 por milhão</td>
              <td>
                1 unidade a cada 4 KiB, US$ 0,30 por milhão de unidades; mesmo preço para documentos de até 4 KiB
              </td>
            </tr>
            <tr>
              <th scope="row">Armazenamento</th>
              <td>Cerca de US$ 0,15 por GiB ao mês, incluindo os índices automáticos de todos os campos</td>
              <td>Cerca de US$ 0,23 por GiB ao mês, só os índices que você cria</td>
            </tr>
            <tr>
              <th scope="row">Grátis por dia</th>
              <td>50.000 leituras, 20.000 gravações, 20.000 exclusões</td>
              <td>50.000 unidades de leitura, 40.000 de gravação e 50.000 de tempo real</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>Leituras</strong>: ler por ID um documento de até 4 KiB custa um sexto no Enterprise, e até 24 KiB
          custa o mesmo ou menos. Consultas pagam também a leitura do índice: com um resultado custam um terço, e quanto
          mais resultados, mais se aproximam de um sexto.
        </li>
        <li>
          <strong>Gravações</strong>: criar um documento de 1 KiB sai mais barato no Enterprise com até 2 entradas de
          índice (US$ 0,78 por milhão) e mais caro a partir de 3 (US$ 1,04). Atualizações que mudam um campo indexado
          custam 2 unidades por entrada alterada, então encarecem antes.
        </li>
        <li>
          <strong>Exclusões</strong>: até o menor documento custa 1 unidade (US$ 0,26), então sempre sai mais caro que
          no Standard (US$ 0,10).
        </li>
      </ul>

      <p>
        Se o seu app lê muito mais do que grava, o Enterprise sai mais barato. Se grava e exclui muito, faça antes essas
        contas com o tamanho dos seus documentos e o número de índices.
      </p>

      <h2 id="indexes">O preço: índices e acesso ficam por sua conta</h2>

      <p>
        O Standard só executa consultas que um índice consegue atender. Cada campo ganha um índice automático, e uma
        consulta que precisa de índice composto falha com um erro que traz o link para criá-lo. Assim, o custo de uma
        consulta depende só do número de resultados.
      </p>

      <p>
        O Enterprise não cria índices e executa as consultas mesmo sem eles. Em troca, lê a coleção inteira e cobra
        pelos bytes lidos, e ordena na memória, o que pode esbarrar no limite de memória por consulta (128 MiB). Como
        não há erro, nada aparece enquanto você desenvolve com algumas dezenas de documentos; aparece quando os dados
        crescem.
      </p>

      <p>
        Este é o custo de executar um milhão de vezes uma consulta que busca um usuário pelo nome de usuário. Os
        documentos têm 2 KiB; a primeira linha é o <Ext href={SRC.queryPricing}>exemplo de preços</Ext> do Google e a
        segunda, o mesmo cálculo com 100.000 documentos.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Coleção</th>
              <th>Standard (índice automático)</th>
              <th>Enterprise (com índice)</th>
              <th>Enterprise (sem índice)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 documentos</th>
              <td className="tabular-nums">US$ 0,30</td>
              <td className="tabular-nums">US$ 0,10</td>
              <td className="tabular-nums">US$ 2,50</td>
            </tr>
            <tr>
              <th scope="row">100.000 documentos</th>
              <td className="tabular-nums">US$ 0,30</td>
              <td className="tabular-nums">US$ 0,10</td>
              <td className="tabular-nums">US$ 2.500</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Um único índice faz uma diferença de 25.000 vezes no custo da mesma consulta (100.000 × 2 KiB ÷ 4 KiB = 50.000
        unidades por consulta).
      </p>

      <p>
        Outra pessoa também pode usar essa diferença. Se os clientes podem listar uma coleção, qualquer um pode adicionar
        um filtro num campo sem índice e fazer o Firestore varrer tudo o que tem permissão para ler. Como nada
        corresponde, o <code>limit</code> não ajuda, e as regras de segurança não conseguem bloquear um filtro
        acrescentado à consulta. No Standard, essa consulta simplesmente falha.
      </p>

      <h3 id="habits">Quatro hábitos</h3>

      <ol>
        <li>
          <strong>Escreva o índice junto com a consulta.</strong> Para cada combinação de <code>where</code> e{' '}
          <code>orderBy</code> numa coleção que continua crescendo, adicione um índice ao{' '}
          <code>firestore.indexes.json</code> e implante com <code>firebase deploy --only firestore:indexes</code>. Isso
          inclui os índices de campo único que o Standard criava para você. Leituras por ID de documento não precisam de
          índice. Este é o índice para <code>{INDEXED_QUERY}</code>:
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Confira com o Query Explain antes de publicar.</strong> No console do Firebase, rode a mesma consulta
          no editor de consultas (Query Editor) da guia Dados (Data) do Firestore e abra a guia Query Explain. Se a base
          da árvore de execução for <code>TableScan</code>, a coleção inteira foi lida sem índice.
        </li>
        <li>
          <strong>Restrinja o acesso dos clientes.</strong> Aplique o <Ext href={SRC.appCheck}>App Check</Ext> para
          recusar solicitações que não venham do seu app e use regras de segurança para prender as leituras de lista a
          uma igualdade num campo indexado, como <code>resource.data.ownerId == request.auth.uid</code>. Assim, se
          alguém provocar uma varredura, ela fica dentro dos documentos daquele usuário.
        </li>
        <li>
          <strong>Ative o Query Insights e alertas de orçamento.</strong> O Query Insights mostra suas consultas
          frequentes e o desempenho delas, o que indica onde falta um índice. No plano Blaze, configure também um alerta
          de orçamento do Cloud Billing.
        </li>
      </ol>

      <p>
        Como encontrar em produção os índices que faltam e entregá-los a um agente de IA está no <Link href={guidePath('firestore-enterprise-indexes')}>guia de gerenciamento de índices do Firestore Enterprise</Link>.
      </p>

      <h2 id="setup">Começando no Enterprise</h2>

      <p>
        No console do Firebase, abra o Firestore, clique em Criar banco de dados (Create database), escolha Enterprise e
        o modo nativo (Native mode), e defina um ID e um local. Deixe as atualizações em tempo real (Realtime Updates)
        ativadas, que é o padrão. Elas podem ser alteradas depois com o <Ext href={SRC.gcloudUpdate}>gcloud</Ext>, mas,
        enquanto estiverem desativadas, o banco não aceita listeners. Depois disso, três coisas mudam em relação ao
        Standard.
      </p>

      <ol>
        <li>
          <strong>Passe o ID do banco de dados no código.</strong> Um banco Enterprise é um banco que você nomeia; o{' '}
          <code>(default)</code> só existe no Standard. Os SDKs se conectam ao <code>(default)</code>, a menos que você
          indique outro.
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>Informe o banco de dados e a edição no firebase.json.</strong> Assim as regras e os índices são
          implantados nesse banco, e o emulador inicia como Enterprise. Crie o banco de dados primeiro no console. Se o
          banco informado não existir, o <code>firebase deploy</code> o cria por você, e o Firebase CLI 15.12 o cria
          nesse caso no modo de compatibilidade com o MongoDB, que os SDKs do Firebase não conseguem usar.
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>O uso sem custo vai para o primeiro banco de dados criado, e só para ele.</strong> Se o projeto tem um
          banco Standard que você não usa, exclua-o antes de criar o Enterprise, para que o uso sem custo vá para o
          Enterprise.
        </li>
      </ol>

      <h2 id="standard">Quando o Standard ainda é melhor</h2>

      <ul>
        <li>
          <strong>Apps que já rodam no Standard.</strong> Não migre até realmente precisar do Pipeline.
        </li>
        <li>
          <strong>Projetos sem ninguém para cuidar de consultas e índices.</strong> O Standard se recusar a executar
          consultas sem índice é a sua rede de proteção.
        </li>
        <li>
          <strong>Apps cujos clientes leem diretamente coleções públicas grandes.</strong> Em listas públicas que as
          regras não conseguem restringir, qualquer um pode provocar uma varredura completa.
        </li>
        <li>
          <strong>Apps que gravam e excluem muito, ou que leem sobretudo documentos grandes.</strong> Passados os pontos
          de equilíbrio acima, o Standard sai mais barato.
        </li>
        <li>
          <strong>
            Quando você precisa de ferramentas que pressupõem o banco <code>(default)</code> ou o Cloud Functions de 1ª
            geração.
          </strong>{' '}
          Bancos Enterprise têm nome próprio, e os gatilhos de 1ª geração não os aceitam.
        </li>
      </ul>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Edições do Firestore</Ext>,{' '}
          <Ext href={SRC.compare}>comparação de edições no modo nativo</Ext>,{' '}
          <Ext href={SRC.overview}>visão geral do modo nativo do Enterprise</Ext>: diferenças de recursos, índices,
          ordenação e varreduras
        </li>
        <li>
          <Ext href={SRC.pricing}>Preços do Enterprise</Ext>,{' '}
          <Ext href={SRC.queryPricing}>exemplos de preços de consultas</Ext>,{' '}
          <Ext href={SRC.writePricing}>exemplos de preços de gravações e exclusões</Ext>,{' '}
          <Ext href={SRC.firebasePricing}>preços do Firebase</Ext>: preços e uso sem custo
        </li>
        <li>
          <Ext href={SRC.migrate}>Migrar do Standard para o Enterprise</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notas da versão do Firestore</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Primeiros passos com o Enterprise</Ext>,{' '}
          <Ext href={SRC.databases}>gerenciar bancos de dados</Ext>,{' '}
          <Ext href={SRC.restDatabases}>configurações do banco de dados (REST)</Ext>,{' '}
          <Ext href={SRC.gcloudUpdate}>alterar as configurações do banco de dados (gcloud)</Ext>,{' '}
          <Ext href={SRC.locations}>locais</Ext>, <Ext href={SRC.quotas}>cotas e uso sem custo</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Índices do Enterprise</Ext>, <Ext href={SRC.indexesJson}>formato JSON dos índices</Ext>
          , <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Regras de segurança para Pipeline</Ext>, <Ext href={SRC.appCheck}>App Check</Ext>
          , <Ext href={SRC.functions}>gatilhos do Cloud Functions</Ext>, <Ext href={SRC.emulator}>emulador</Ext>
        </li>
      </ul>
    </>
  );
}
