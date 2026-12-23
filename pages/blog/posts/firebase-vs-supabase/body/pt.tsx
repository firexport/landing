import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors and tables. The
// numbers and the arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on
// Seoul's Firestore prices.

export default function Body() {
  return (
    <>
      <p className="lead">
        Em novembro de 2026, às vésperas de 2027, o padrão para novos projetos web e de IA é o Supabase. O ranking de
        bancos de dados da pesquisa com desenvolvedores, os downloads no npm e o backend padrão dos construtores de apps
        com IA apontam todos para o Supabase. Ainda assim, o Firebase é bem bom. SQL e busca, tidos como pontos fracos,
        chegaram entre 2025 e 2026 com o SQL Connect e a edição Enterprise do Firestore, e o Firebase ainda se encaixa
        melhor em apps mobile e em projetos pequenos.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Em projetos novos, o Supabase é o favorito.</strong> No ranking de bancos de dados da pesquisa Stack
            Overflow 2026, ficou com 7,7%, à frente do Firestore (4,8%), e em um ano ultrapassou o Firebase em downloads
            no npm, chegando a 1,8 vez o volume dele.{' '}
            <a className="underline underline-offset-2" href="#popular">Os números</a>
          </li>
          <li>
            <strong>Como plataforma completa, o Firebase ainda é maior.</strong> Na categoria de desenvolvimento em
            nuvem da mesma pesquisa, são 11,1% contra 6,9%, e 77% dos apps Android do Google Play têm algum SDK do
            Firebase.{' '}
            <a className="underline underline-offset-2" href="#installed">Os números</a>
          </li>
          <li>
            <strong>Ainda assim, o Firebase é bem bom.</strong> Ganhou SQL (SQL Connect) e busca e junções (Firestore
            Enterprise), e reúne push, relatórios de falhas, analytics e sincronização off-line num pacote que o
            Supabase não tem. Projetos pequenos vão longe no plano gratuito, que nunca é pausado.{' '}
            <a className="underline underline-offset-2" href="#firebase">Os motivos</a>
          </li>
          <li>
            <strong>O preço depende da escala.</strong> Um app pequeno custa quase US$ 0 no Firebase; quando as leituras
            crescem, o Supabase sai mais barato.{' '}
            <a className="underline underline-offset-2" href="#pricing">As contas</a>
          </li>
          <li>
            <strong>Para dados relacionais, portabilidade e um teto na conta, o Supabase é melhor.</strong>{' '}
            <a className="underline underline-offset-2" href="#choose">Quando usar cada um</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">O Supabase é o favorito</h2>

      <p>A maioria dos indicadores do que se escolhe em projetos novos aponta para o Supabase.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicador</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: bancos de dados mais usados no último ano
              </th>
              <td className="tabular-nums">7,7%</td>
              <td className="tabular-nums">Firestore 4,8%, Realtime Database 4,2%</td>
            </tr>
            <tr>
              <th scope="row">Mesma pergunta, desenvolvedores com 1 a 5 anos de experiência</th>
              <td className="tabular-nums">12,4%</td>
              <td className="tabular-nums">Firestore 6,8%</td>
            </tr>
            <tr>
              <th scope="row">Mesma pergunta, quem já usou e quer continuar usando</th>
              <td className="tabular-nums">41,3%</td>
              <td className="tabular-nums">Firestore 34,0%, Realtime Database 38,7%</td>
            </tr>
            <tr>
              <th scope="row">Mesma pergunta, quem quer usar no próximo ano</th>
              <td className="tabular-nums">5,8%</td>
              <td className="tabular-nums">Firestore 2,8%, Realtime Database 3,0%</td>
            </tr>
            <tr>
              <th scope="row">
                Downloads mensais no npm, SDKs de cliente e de servidor somados (novembro de 2025 → outubro de 2026)
              </th>
              <td className="tabular-nums">25,8 milhões → 162,4 milhões</td>
              <td className="tabular-nums">28,2 milhões → 92,4 milhões</td>
            </tr>
            <tr>
              <th scope="row">Escala divulgada pela empresa</th>
              <td>
                Quase 10 milhões de desenvolvedores, mais de 60% dos novos bancos de dados criados por ferramentas de IA,
                avaliação de US$ 10 bilhões antes do aporte (junho de 2026)
              </td>
              <td>Nenhum número novo desde os “3 milhões de apps por mês” de 2021</td>
            </tr>
            <tr>
              <th scope="row">Construtores de apps com IA</th>
              <td>
                O backend padrão do Lovable e do Bolt é baseado no Supabase, e ele está na lista de integrações do v0
              </td>
              <td>
                O Google AI Studio adiciona Firestore e Auth ao app (março de 2026). Sem integração de banco de dados no
                Lovable, no Bolt nem no v0
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">Como plataforma completa, o Firebase ainda é maior</h3>

      <p>
        Se a pergunta é sobre a plataforma como um todo, com autenticação, push e hospedagem além do banco de dados, mais
        gente usa o Firebase.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicador</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: ferramentas de desenvolvimento em nuvem mais usadas no
                último ano
              </th>
              <td className="tabular-nums">6,9%</td>
              <td className="tabular-nums">11,1%</td>
            </tr>
            <tr>
              <th scope="row">Mesma pergunta, quem já usou e quer continuar usando</th>
              <td className="tabular-nums">45,2%</td>
              <td className="tabular-nums">38,6%</td>
            </tr>
            <tr>
              <th scope="row">Mesma pergunta, quem quer usar no próximo ano</th>
              <td className="tabular-nums">5,4%</td>
              <td className="tabular-nums">6,3%</td>
            </tr>
            <tr>
              <th scope="row">Parcela dos apps Android do Google Play com o SDK (AppBrain)</th>
              <td>Sem dados</td>
              <td className="tabular-nums">76,7%</td>
            </tr>
            <tr>
              <th scope="row">Downloads do pacote Flutter em 30 dias (pub.dev)</th>
              <td className="tabular-nums">1,31 milhão (supabase_flutter)</td>
              <td className="tabular-nums">5,9 milhões (o pacote base firebase_core). Só o Firestore: 1,65 milhão</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Leia esses números com cautela. O npm inteiro inflou, a ponto de o react também crescer cerca de 4 vezes no
        mesmo período (ao que parece, por instalações em CI e por agentes de IA). Boa parte dos bancos de dados do
        Supabase foi criada por construtores como o Lovable em nome dos usuários, e o AppBrain conta apps com qualquer
        SDK do Firebase, então o número não é a parcela que usa o Firestore. Os respondentes da pergunta de bancos de
        dados da pesquisa de 2026 (12.061) não chegam à metade dos de 2025. Ainda assim, a direção é clara: quem começa
        um projeto novo de web ou IA pensa primeiro no Supabase, e há mais apps já em produção, sobretudo mobile,
        rodando no Firebase.
      </p>

      <h2 id="firebase">Por que o Firebase ainda é bem bom</h2>

      <h3 id="caught-up">1. Os pontos fracos mais citados foram resolvidos</h3>

      <p>Muitos dos pontos fracos do Firebase citados em artigos de comparação já não valem em novembro de 2026.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que se costuma dizer</th>
              <th>Hoje</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">O Firebase não tem SQL</th>
              <td>
                O <Ext href={SRC.sqlConnect}>SQL Connect</Ext> (antigo Data Connect) conecta um PostgreSQL gerenciado
                (Cloud SQL). Com a mudança de nome, em abril de 2026, ganhou SQL escrito por você, atualizações em tempo
                real e cache off-line. Dá para testar por 90 dias sem cartão, e depois custa a partir de US$ 9,37 por
                mês.
              </td>
            </tr>
            <tr>
              <th scope="row">O Firestore não faz busca nem junções</th>
              <td>
                Nas <Ext href={SRC.pipelines}>consultas Pipeline</Ext> da edição Enterprise, as junções com subconsultas
                (abril de 2026), a busca de texto e geoespacial e as atualizações e exclusões em massa por condição
                (outubro de 2026) chegaram à disponibilidade geral.
              </td>
            </tr>
            <tr>
              <th scope="row">Não faz agregação</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum e average</Ext> também funcionam no Standard, e a agregação por
                grupo funciona no Pipeline do Enterprise.
              </td>
            </tr>
            <tr>
              <th scope="row">Busca vetorial, só com pgvector</th>
              <td>
                A <Ext href={SRC.vectorSearch}>busca vetorial (KNN)</Ext> do Firestore está em disponibilidade geral
                desde setembro de 2024.
              </td>
            </tr>
            <tr>
              <th scope="row">Você fica preso à API própria do Firestore</th>
              <td>
                Bancos Enterprise criados no <Ext href={SRC.mongoCompat}>modo de compatibilidade com o MongoDB</Ext> (em
                disponibilidade geral desde agosto de 2025) são usados com drivers e ferramentas do MongoDB. Não é um
                recurso que se ativa num app Firestore existente.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Mas as consultas Pipeline não têm listeners em tempo real nem modo off-line, e só existem na edição Enterprise.
        Como a edição não pode ser trocada depois, se o banco de dados for novo, leia antes o artigo{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise vs Standard</PostLink>.
      </p>

      <h3 id="mobile">2. Tudo o que um app mobile precisa, num pacote só</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que você precisa</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Notificações push</th>
              <td>Cloud Messaging (FCM), grátis</td>
              <td>
                Não tem. O próprio <Ext href={SRC.supabasePush}>guia oficial</Ext> envia por FCM ou Expo
              </td>
            </tr>
            <tr>
              <th scope="row">Relatórios de falhas</th>
              <td>Crashlytics, grátis no mobile</td>
              <td>Não tem</td>
            </tr>
            <tr>
              <th scope="row">Analytics de apps, testes A/B</th>
              <td>Analytics e A/B Testing, grátis</td>
              <td>Não tem</td>
            </tr>
            <tr>
              <th scope="row">Configuração remota</th>
              <td>
                Remote Config, grátis até 100.000 fetches por dia (
                <PostLink slug="firebase-remote-config-pricing">preços</PostLink>)
              </td>
              <td>Não tem</td>
            </tr>
            <tr>
              <th scope="row">Distribuição de builds de teste</th>
              <td>App Distribution, grátis</td>
              <td>Não tem</td>
            </tr>
            <tr>
              <th scope="row">Sincronização off-line</th>
              <td>
                <Ext href={SRC.offline}>Integrada</Ext> ao SDK do Firestore (ativada por padrão no Android e nas
                plataformas Apple)
              </td>
              <td>
                Não tem. Usa ferramentas de parceiros, como o <Ext href={SRC.supabaseOffline}>PowerSync</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">SDKs oficiais de cliente</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python (beta), C#. Kotlin é mantido pela comunidade</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Mesmo com o backend no Supabase, o push passa pelo FCM ou pelo Expo, como indica o guia oficial, e relatórios de
        falhas e analytics precisam ser adicionados à parte, seja com o Firebase, seja com outro serviço. O próprio
        Supabase reconhece, na sua <Ext href={SRC.supabaseVsFirebase}>página de comparação</Ext>, o suporte off-line e
        a maturidade dos SDKs do Firebase.
      </p>

      <h3 id="free">3. Projetos pequenos vão longe de graça</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase (Spark)</th>
              <th>Supabase (Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Pausa se ficar parado?</th>
              <td>Não pausa</td>
              <td>
                <Ext href={SRC.supabasePausing}>Pausado</Ext> após 7 dias com pouca atividade
              </td>
            </tr>
            <tr>
              <th scope="row">Projetos gratuitos</th>
              <td>
                <Ext href={SRC.projectQuota}>Em geral 5 a 10</Ext> por conta, cada um com seu próprio uso sem custo
              </td>
              <td>2 ativos</td>
            </tr>
            <tr>
              <th scope="row">Banco de dados</th>
              <td>Firestore (Standard) 1 GiB, 50.000 leituras e 20.000 gravações por dia</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">Autenticação</th>
              <td>
                Quase tudo, exceto a autenticação por telefone, é{' '}
                <Ext href={SRC.noCostProducts}>grátis independentemente do número de usuários</Ext>. MFA e SAML
                exigem o Identity Platform, que no Spark tem limite de{' '}
                <Ext href={SRC.authLimits}>3.000 usuários por dia</Ext>
              </td>
              <td>
                50.000 MAU, com <Ext href={SRC.supabaseTotp}>MFA por TOTP</Ext>. O e-mail padrão só vai para membros da
                equipe, no máximo <Ext href={SRC.supabaseSmtp}>2 por hora</Ext>, então é preciso um SMTP externo
              </td>
            </tr>
            <tr>
              <th scope="row">Armazenamento de arquivos</th>
              <td>
                Não tem (exige o Blaze <Ext href={SRC.storageOnBlaze}>desde fevereiro de 2026</Ext>)
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">Funções no servidor</th>
              <td>Não tem (exige o Blaze)</td>
              <td>500.000 invocações por mês</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Se você precisar de armazenamento de arquivos ou de funções e passar para o Blaze, não há mensalidade fixa e o
        uso sem custo continua o mesmo. Mas é preciso vincular uma conta de faturamento, e o Firestore não tem um limite
        que o interrompa quando é ultrapassado. O plano pago do Supabase (Pro) começa em US$ 25 por mês.
      </p>

      <h2 id="supabase">Onde o Supabase é claramente melhor</h2>

      <ul>
        <li>
          <strong>Dados relacionais.</strong> Como é Postgres de verdade, você usa restrições de chave estrangeira,
          junções SQL e <Ext href={SRC.supabaseExtensions}>mais de 50 extensões</Ext> (pgvector incluído) num único banco
          de dados. No Firebase, é preciso adicionar o SQL Connect à parte, e aí os dados ficam divididos entre o
          Firestore e o Postgres.
        </li>
        <li>
          <strong>É fácil sair.</strong> A plataforma é open source (Apache-2.0), então dá para{' '}
          <Ext href={SRC.selfHosting}>rodá-la você mesmo</Ext> com Docker, e os dados vão com você como Postgres padrão.
          O Firebase não pode ser auto-hospedado (o <Ext href={SRC.emulator}>emulador</Ext> não é para produção), e
          a <Ext href={SRC.firestoreExport}>exportação gerenciada</Ext> do Firestore só funciona no Blaze e sai no
          formato LevelDB, não em JSON.
        </li>
        <li>
          <strong>Dá para pôr um teto na conta.</strong> O plano Pro vem com o{' '}
          <Ext href={SRC.supabaseSpendCap}>limite de gastos (spend cap)</Ext> ativado por padrão, que bloqueia o uso
          acima do que está incluído. Mas, quando o uso de disco passa de cerca de 7 GB (90% de 8 GB), é preciso{' '}
          <Ext href={SRC.supabaseDiskSize}>desativar esse limite</Ext> para o disco crescer. Os alertas de orçamento do
          Firebase não param o Firestore, e os <Ext href={SRC.firebaseSpendCaps}>limites de gastos</Ext> que chegaram em
          2026 só valem para alguns serviços, como Cloud Functions, App Hosting e AI Logic.
        </li>
        <li>
          <strong>Funciona direto com construtores de IA e ferramentas de Postgres.</strong> É o padrão do Lovable e do
          Bolt, e você tem o <Ext href={SRC.branching}>branching</Ext>, que sobe um banco de dados separado para cada PR,
          além de usar ORMs e ferramentas de migração de Postgres sem adaptação.
        </li>
      </ul>

      <h2 id="pricing">Preços: Firebase se for pequeno, Supabase quando as leituras crescem</h2>

      <p>
        A cobrança funciona de outro jeito. No Firebase, você paga a cada leitura e gravação de documento; no Supabase,
        paga US$ 25 por mês (Pro) mais a computação (o tamanho do servidor) que escolhe para cada projeto. Calculando o
        mesmo app dos dois jeitos, fica assim.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>App (por mês)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Projeto pessoal: 1.000 MAU, 20.000 leituras por dia, 0,8 GB de dados</th>
              <td className="tabular-nums">US$ 0</td>
              <td className="tabular-nums">
                US$ 25 (passa de 500 MB, então Pro). Com até 500 MB e uso toda semana, US$ 0
              </td>
            </tr>
            <tr>
              <th scope="row">
                Em crescimento: 50.000 MAU, 2 milhões de leituras e 500.000 gravações por dia, 20 GB de dados, 200 GB de
                transferência
              </th>
              <td className="tabular-nums">Cerca de US$ 56</td>
              <td className="tabular-nums">Cerca de US$ 32 (Small) a US$ 77 (Medium)</td>
            </tr>
            <tr>
              <th scope="row">
                Muitas leituras: igual ao anterior, com 10 milhões de leituras por dia e 1 TB de transferência
              </th>
              <td className="tabular-nums">Cerca de US$ 224</td>
              <td className="tabular-nums">Cerca de US$ 145 (Medium) a US$ 195 (Large)</td>
            </tr>
            <tr>
              <th scope="row">Só autenticação: 500.000 MAU</th>
              <td className="tabular-nums">US$ 0. Se migrar para o Identity Platform por causa de MFA, US$ 2.115</td>
              <td className="tabular-nums">US$ 1.300 (acima dos 100.000 incluídos no Pro; MFA por TOTP incluído)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        O Firebase foi calculado com os preços do <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> em
        us-central1 e do <Ext href={SRC.identityPricing}>Identity Platform</Ext>; o Supabase, com os do{' '}
        <Ext href={SRC.supabasePricing}>plano Pro</Ext> e de <Ext href={SRC.supabaseCompute}>computação</Ext>. Supomos
        que os mesmos dados ocupam o mesmo espaço nos dois e deixamos de fora armazenamento de arquivos e funções. O
        Firestore cobra pelo menos uma leitura por consulta e conta como leitura também os documentos pulados com offset
        e as chamadas <code>get()</code> e <code>exists()</code> das regras de segurança, então as leituras reais tendem
        a subir. A computação necessária depende das consultas, por isso aparece como faixa, e os dois exemplos com 20 GB
        de dados supõem o limite de gastos do Supabase desativado.
      </p>

      <p>
        Num app pequeno, o Firebase sai quase de graça; conforme as leituras crescem, é ele, por cobrar cada documento,
        que encarece primeiro. Com centenas de milhares de usuários, a autenticação sai melhor no Firebase, desde que
        você não precise de MFA nem de SAML. No Supabase, quem define o custo é o tamanho do servidor, então meça a carga
        antes de escolher.
      </p>

      <h2 id="caveats">Pontos fracos para conhecer antes de escolher</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>Produtos são encerrados com frequência.</strong> O{' '}
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> foi desligado em agosto de 2025, e o{' '}
          <Ext href={SRC.studioSunset}>Firebase Studio</Ext> (22 de março de 2027), o{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext> (31 de março de 2027), o{' '}
          <Ext href={SRC.mlSunset}>Firebase ML</Ext> (15 de junho de 2027) e o{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext> (30 de setembro de 2027) têm encerramento marcado.
        </li>
        <li>
          <strong>O que é grátis está encolhendo.</strong> O Cloud Storage só funciona no Blaze desde fevereiro de 2026,
          e, desde setembro de 2026, o <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> cobra acima de 100.000
          fetches por dia no Blaze e limita as requisições no Spark (para projetos existentes, a partir de dezembro de 2026 no Spark e de fevereiro de 2027 no
          Blaze).
        </li>
        <li>
          <strong>Problemas do lado do Google às vezes param o app.</strong> Em 29 de setembro de 2026, por causa de uma
          única resposta enviada pelos servidores do Google, apps iOS que não tinham publicado nada novo tiveram{' '}
          <Ext href={SRC.iosCrash}>crashes</Ext> dentro do SDK do Firebase Analytics.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>No plano pago, cada projeto paga sua computação.</strong> O crédito de US$ 10 do Pro cobre uma
          instância Micro (cerca de US$ 10 por mês), então cada projeto a mais soma esse valor, e o número de conexões
          também depende do tamanho da instância (a Micro tem 60 conexões diretas).
        </li>
        <li>
          <strong>A garantia de disponibilidade é fraca.</strong> Um <Ext href={SRC.supabaseSla}>SLA</Ext> de uptime só
          existe no plano Enterprise (99,9%), e os projetos comuns rodam num único Postgres,{' '}
          <Ext href={SRC.multigres}>sem failover automático</Ext>. Em 12 de fevereiro de 2026, um erro de configuração do
          próprio Supabase derrubou todos os serviços da região us-east-2 por{' '}
          <Ext href={SRC.supabaseIncident}>3 horas e 42 minutos</Ext>. O <Ext href={SRC.firestoreSla}>SLA</Ext> do
          Firestore é de 99,999% (multirregional) e 99,99% (regional).
        </li>
        <li>
          <strong>Errar no RLS é expor dados.</strong> Em outubro de 2026, um{' '}
          <Ext href={SRC.upguard}>relatório da UpGuard</Ext> analisou cerca de 300.000 domínios com sinais de uso do
          Supabase e encontrou 16.326 bancos de dados com tabelas que qualquer pessoa podia ler. Não é falha da
          plataforma, e sim de configuração do app (no Firebase, regras de segurança mal escritas dão no mesmo), e desde
          30 de outubro de 2026 o Supabase <Ext href={SRC.explicitGrants}>não abre mais automaticamente</Ext> as tabelas
          novas para a API.
        </li>
        <li>
          <strong>Muita coisa está mudando.</strong> As chaves anon e service_role antigas devem ser{' '}
          <Ext href={SRC.apiKeys}>descontinuadas (deprecated) até o fim de 2026</Ext>, então o código de tutoriais
          antigos e o gerado por IA precisa migrar para as chaves novas; Queues e Vault estão em alfa, e Cron em beta (
          <Ext href={SRC.supabaseFeatures}>lista de recursos</Ext>).
        </li>
      </ul>

      <h2 id="choose">Qual escolher em cada caso</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Situação</th>
              <th>Escolha</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">App mobile que precisa de push, relatórios de falhas e analytics</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App que precisa funcionar off-line</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Projeto pessoal com pouco tráfego que você quer manter no ar de graça por muito tempo</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App que vai receber centenas de milhares de usuários ou mais, sem MFA</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App com dados relacionais, em que SQL, junções e chaves estrangeiras são essenciais</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App com um volume muito alto de leituras e de transferência</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App feito com construtores de IA, como Lovable e Bolt, ou com ferramentas de Postgres</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App que talvez precise migrar ou ser auto-hospedado no futuro</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App com poucos dados que exige um teto na conta mensal</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Também dá para usar os dois juntos. O Supabase aceita oficialmente o{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth como autenticação de terceiros</Ext>, então você pode
        deixar autenticação, push e relatórios de falhas no Firebase e só os dados no Supabase.
      </p>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026: bancos de dados</Ext>,{' '}
          <Ext href={SRC.soCloud}>desenvolvimento em nuvem</Ext>, <Ext href={SRC.soMethodology}>metodologia</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>,{' '}
          <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>,{' '}
          <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext>: uso
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Série F do Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>, <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>bancos de dados do v0</Ext>,{' '}
          <Ext href={SRC.aiStudio}>integração com o Google AI Studio</Ext>: escala e construtores de IA
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>Anúncio do SQL Connect</Ext>,{' '}
          <Ext href={SRC.sqlConnectPricing}>preços do SQL Connect</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>notas da versão do Firestore</Ext>,{' '}
          <Ext href={SRC.pipelines}>Pipeline</Ext>, <Ext href={SRC.aggregation}>agregação</Ext>,{' '}
          <Ext href={SRC.vectorSearch}>busca vetorial</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>compatibilidade com o MongoDB</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Preços do Firebase</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>produtos sem custo do Firebase</Ext>,{' '}
          <Ext href={SRC.authLimits}>limites do Authentication</Ext>,{' '}
          <Ext href={SRC.offline}>Firestore off-line</Ext>,{' '}
          <Ext href={SRC.projectQuota}>limite de projetos</Ext>,{' '}
          <Ext href={SRC.storageOnBlaze}>mudança de plano do Storage</Ext>,{' '}
          <Ext href={SRC.supabasePush}>push no Supabase</Ext>, <Ext href={SRC.supabaseOffline}>PowerSync</Ext>,{' '}
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>,{' '}
          <Ext href={SRC.supabasePausing}>pausa de projetos</Ext>,{' '}
          <Ext href={SRC.supabaseTotp}>MFA por TOTP do Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseSmtp}>SMTP do Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Preços do Firestore</Ext>,{' '}
          <Ext href={SRC.identityPricing}>preços do Identity Platform</Ext>,{' '}
          <Ext href={SRC.supabasePricing}>preços do Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseCompute}>computação e disco</Ext>,{' '}
          <Ext href={SRC.supabaseDiskSize}>tamanho do banco de dados</Ext>,{' '}
          <Ext href={SRC.supabaseSpendCap}>limite de gastos do Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>limites de gastos do Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Extensões do Postgres</Ext>,{' '}
          <Ext href={SRC.selfHosting}>auto-hospedagem</Ext>, <Ext href={SRC.branching}>branching</Ext>,{' '}
          <Ext href={SRC.emulator}>emulador do Firebase</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>exportação do Firestore</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth no Supabase</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>,{' '}
          <Ext href={SRC.remoteConfigPricing}>preços do Remote Config</Ext>,{' '}
          <Ext href={SRC.iosCrash}>crash do Analytics no iOS</Ext>: mudanças no Firebase
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>SLA do Firestore</Ext>, <Ext href={SRC.supabaseSla}>SLA do Supabase</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>,{' '}
          <Ext href={SRC.supabaseIncident}>incidente de fevereiro de 2026</Ext>,{' '}
          <Ext href={SRC.upguard}>estudo da UpGuard</Ext>,{' '}
          <Ext href={SRC.explicitGrants}>mudança na exposição de tabelas</Ext>,{' '}
          <Ext href={SRC.apiKeys}>mudança nas chaves de API</Ext>,{' '}
          <Ext href={SRC.supabaseFeatures}>lista de recursos do Supabase</Ext>
        </li>
      </ul>
    </>
  );
}
