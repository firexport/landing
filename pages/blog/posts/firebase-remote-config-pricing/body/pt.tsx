import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// Brazilian Portuguese. The same article as en.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Portuguese with the English name in
// parentheses (the console's language follows the account and may be English).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('pt');

export default function Body() {
  return (
    <>
      <p className="lead">
        Desde 1º de setembro de 2026, o preço do Firebase Remote Config depende de quantas vezes os apps fazem fetch da
        configuração. Os primeiros 100.000 fetches por dia são gratuitos em todos os planos. Acima disso, os projetos no
        Blaze pagam por fetch e os projetos no Spark acabam limitados. A maioria dos apps fica abaixo do limite. Se o
        seu fica ou não depende menos de quantos usuários você tem do que de uma configuração no seu código: o
        intervalo mínimo de fetch.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Menos de 100.000 fetches por dia</strong> por projeto: nada muda, no Spark ou no Blaze.{' '}
            <a className="underline underline-offset-2" href="#count">Como verificar</a>
          </li>
          <li>
            <strong>Um projeto existente no Spark acima do limite</strong>: fazer upgrade para o Blaze antes de 15 de
            novembro de 2026 muda o início da cobrança de 1º de dezembro de 2026 para 1º de fevereiro de 2027.{' '}
            <a className="underline underline-offset-2" href="#dates">As datas</a>
          </li>
          <li>
            <strong>Acima do limite no Blaze</strong>: US$ 0,06 por 10.000 fetches, e US$ 0,01 por 10.000 acima de 10
            milhões por dia. 1 milhão de fetches por dia dá cerca de US$ 162 por mês.{' '}
            <a className="underline underline-offset-2" href="#estimate">Sua estimativa</a>
          </li>
          <li>
            <strong>O intervalo padrão de 12 horas</strong> segura cada dispositivo em cerca de dois fetches por dia. Um
            intervalo menor, <code>fetch(0)</code>, as atualizações em tempo real e os carregamentos do lado do servidor
            são o que faz os apps passarem do limite.{' '}
            <a className="underline underline-offset-2" href="#reduce">As correções</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">Os preços</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark (sem custo)</th>
              <th>Blaze (pagamento por uso)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Até 100.000 fetches por dia</th>
              <td>Grátis</td>
              <td>Grátis</td>
            </tr>
            <tr>
              <th scope="row">De 100.001 a 10.000.000 por dia</th>
              <td>Limitados, após um período de carência de 30 dias</td>
              <td>US$ 0,06 por 10.000 (US$ 0,000006 cada)</td>
            </tr>
            <tr>
              <th scope="row">Mais de 10.000.000 por dia</th>
              <td>Limitados</td>
              <td>US$ 0,01 por 10.000 (US$ 0,000001 cada)</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing, lançamentos, personalização</th>
              <td>Incluídos</td>
              <td>Incluídos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          Os 100.000 são <strong>por projeto</strong>. Um app Android, um app iOS e um site no mesmo projeto dividem esse
          total.
        </li>
        <li>
          São <strong>por dia</strong>, e um dia tranquilo não compensa um dia movimentado. Um dia de lançamento com um
          milhão de fetches custa US$ 5,40 mesmo que o resto do mês fique abaixo de 100.000.
        </li>
        <li>
          Você não precisa mudar o código nem a versão do SDK. O Firebase mede os fetches do lado dele, nos dois planos.
        </li>
      </ul>

      <h2 id="dates">Quando o novo preço chega ao seu projeto</h2>

      <p>
        Os projetos que ativaram o Remote Config antes de 1º de setembro de 2026 têm primeiro um período de transição.
        Qual deles depende do plano em que o projeto está:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Seu projeto</th>
              <th>As novas regras valem a partir de</th>
              <th>Acima de 100.000 fetches por dia</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Começou a usar o Remote Config em 1º de setembro de 2026 ou depois</td>
              <td>Já valem</td>
              <td>Spark: limitados após 30 dias. Blaze: cobrados.</td>
            </tr>
            <tr>
              <td>Existente, no Blaze</td>
              <td>1º de fevereiro de 2027</td>
              <td>Cobrados. Nada a fazer.</td>
            </tr>
            <tr>
              <td>Existente, no Spark, com upgrade para o Blaze antes de 15 de novembro de 2026</td>
              <td>1º de fevereiro de 2027</td>
              <td>Cobrados</td>
            </tr>
            <tr>
              <td>Existente, continuando no Spark</td>
              <td>1º de dezembro de 2026</td>
              <td>Limitados após 30 dias</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        A página de preços não diz o que acontece com um projeto no Spark que faça upgrade entre 15 de novembro e 1º de
        dezembro. Se esse é o seu plano, conte com a cobrança a partir de 1º de dezembro.
      </p>

      <h3 id="upgrade-before-november-15">Vale a pena fazer upgrade antes de 15 de novembro?</h3>

      <ul>
        <li>
          <strong>Se o seu projeto faz menos de 100.000 fetches por dia</strong>, não. O Spark continua funcionando como
          antes, e o Blaze também.
        </li>
        <li>
          <strong>Se faz mais, ou está perto disso</strong>, fazer upgrade antes de 15 de novembro dá dois meses,
          dezembro e janeiro, para reduzir os fetches antes de qualquer cobrança. A alternativa no Spark é a limitação,
          que para a maioria dos apps é pior do que alguns dólares.
        </li>
        <li>
          O Blaze vincula o projeto a uma conta do Cloud Billing e não tem limite de gastos. Os outros produtos mantêm o
          uso sem custo, e você paga só o que passar dele. Configure um alerta de orçamento ao fazer upgrade (
          <a href="#alerts">abaixo</a>).
        </li>
      </ul>

      <h3 id="throttling">O que significa a limitação no Spark</h3>

      <p>
        O primeiro dia em que um projeto no Spark passa de 100.000 fetches inicia um período de carência de 30 dias,
        durante o qual todo fetch continua sendo atendido. A contagem não pausa nem recomeça se o uso voltar a ficar
        abaixo do limite nesse meio-tempo. A partir do dia 31, os fetches de cada dia que passarem de 100.000 são
        recusados. O app continua funcionando, mas um dispositivo cujo fetch é recusado fica com os valores que já tem,
        ou com os valores padrão do app: um lançamento, um teste A/B ou uma chave de emergência (kill switch) não chega
        até ele. Os administradores do projeto recebem e-mails e veem um banner no console conforme o uso se aproxima do
        limite, então um aviso na sua caixa de entrada é a hora de dar uma olhada.
      </p>

      <h2 id="count">Conte seus fetches</h2>

      <p>Um fetch é uma solicitação que chega ao servidor do Remote Config:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Conta</th>
              <th>Não conta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> e <code>fetchAndActivate()</code> quando vão ao servidor
              </td>
              <td>
                As mesmas chamadas dentro do intervalo mínimo de fetch, que o SDK responde no próprio dispositivo
              </td>
            </tr>
            <tr>
              <td>O download depois de uma atualização em tempo real</td>
              <td>Manter a conexão em tempo real aberta</td>
            </tr>
            <tr>
              <td>Ler o modelo com a API REST ou um Admin SDK, incluindo o Remote Config do lado do servidor</td>
              <td>
                <code>activate()</code>, <code>getString()</code> e qualquer outra leitura de valores no dispositivo
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Chamadas que outros produtos do Firebase fazem internamente também não contam. Para ver quantos fetches seu
        projeto faz:
      </p>

      <ul>
        <li>
          <strong>Console do Firebase</strong>:{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">Uso e faturamento (Usage and billing)</a>, seção Remote
          Config. No Spark, o cartão de progresso da cota mostra os fetches do dia em relação aos 100.000. No Blaze, um
          gráfico de barras divide cada dia entre as faixas de preço.
        </li>
        <li>
          <strong>Console do Google Cloud</strong>: IAM e administrador &gt; Cotas e limites do sistema (IAM &amp; Admin
          &gt; Quotas &amp; System Limits), filtrado por <code>firebaseremoteconfig.googleapis.com</code>, em qualquer um
          dos planos. No Blaze, os relatórios do Cloud Billing mostram as cobranças no SKU{' '}
          <em>Fetch Requests</em>: <code>37B1-4623-6F54</code> para projetos criados em 1º de
          setembro de 2026 ou depois, <code>598C-0184-404A</code> para os mais antigos.
        </li>
      </ul>

      <p>
        Depois divida os fetches de um dia típico pelos usuários ativos desse dia no Analytics. Com o intervalo padrão de
        12 horas e sem listener em tempo real, um dispositivo não consegue fazer mais do que uns dois fetches por dia,
        então o resultado é 2 ou menos, um pouco mais se muitos usuários têm o app em vários dispositivos ou acessam seu
        site de vários navegadores. Bem acima de 2, algo no seu código pula o intervalo, e a{' '}
        <a href="#reduce">seção sobre fetches extras</a> mostra onde procurar.
      </p>

      <h2 id="estimate">Quanto o seu app vai pagar</h2>

      <p>
        Os fetches por dia são os usuários ativos por dia multiplicados pelos fetches por usuário por dia. Coloque seus
        próprios números, ou os que você espera depois de um lançamento:
      </p>

      <FetchCalculator lang="pt" />

      <p>Alguns tamanhos, no Blaze, para um mês de 30 dias iguais:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Usuários ativos por dia</th>
              <th>Fetches por usuário</th>
              <th>Fetches por dia</th>
              <th>Um mês no Blaze</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Com um milhão de usuários por dia, passar de 10 fetches por usuário para 2 economiza cerca de US$ 1.440 por mês.
        Pelo outro lado, veja quantos usuários por dia cabem nos 100.000 gratuitos:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fetches por usuário por dia</th>
              <th>Grátis até cerca de</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} usuários ativos por dia</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">De onde vêm os fetches extras, e como cortá-los</h2>

      <p>
        Todo método de fetch verifica primeiro o intervalo mínimo de fetch. Dentro dele, o SDK retorna os valores que já
        tem e nenhuma solicitação é feita. Então os fetches que um app faz dependem de como esse intervalo está
        configurado, e das poucas coisas que passam por cima dele. Comece encontrando todos os lugares em que seu código
        configura ou pula o intervalo:
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. Um intervalo de fetch curto esquecido em produção</h3>

      <p>
        O padrão é 12 horas no Android, nas plataformas da Apple, na web e no Flutter. Valores menores vêm de
        configurações de desenvolvimento e de exemplos: o próprio código de primeiros passos do Firebase para Flutter
        define uma hora “para permitir atualizações frequentes”, e muitos tutoriais copiam isso. Se for publicado assim,
        um intervalo de uma hora deixa cada dispositivo fazer um fetch por sessão que comece uma hora depois do último
        fetch, até 24 vezes por dia. Deixe os valores curtos só para os builds de depuração:
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        Para valores que mudam pouco, o Firebase sugere ir além, para 24 ou 48 horas. Se você encurtou o intervalo para
        que as mudanças cheguem rápido aos usuários, as atualizações em tempo real (<a href="#real-time">4</a>) fazem
        isso com um fetch por mudança em vez de um por sessão.
      </p>

      <h3 id="fetch-zero">2. Um fetch(0) vindo de uma correção para “Remote Config não atualiza”</h3>

      <p>
        Uma resposta comum para “meus novos valores não aparecem” é passar um intervalo de zero para a chamada de fetch.
        No Android e nas plataformas da Apple, esse argumento tem prioridade sobre as configurações, então a chamada vai
        ao servidor toda vez, seja qual for o intervalo configurado:
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        Remova o argumento e deixe o intervalo configurado valer. Os valores que um usuário vê continuam se atualizando
        em até 12 horas, ou na hora com um listener em tempo real.
      </p>

      <h3 id="every-screen">3. Fazer fetch em cada tela, retomada ou despertar em segundo plano</h3>

      <p>
        Um fetch na inicialização de cada tela, em cada <code>onResume</code>, em cada montagem de componente, ou em{' '}
        <code>Application.onCreate</code>, que também roda quando uma mensagem push ou uma tarefa em segundo plano acorda
        o app, multiplica o que o intervalo permitir. Com 12 horas, isso acrescenta pouco, já que a maioria dessas
        chamadas é respondida no dispositivo. Com um intervalo curto ou <code>fetch(0)</code>, é daí que vêm os números
        grandes. Faça fetch uma vez, quando o app abre em primeiro plano, e leia os valores com os getters no resto do
        app. O Firebase chama os de segundo plano de “fetches fantasmas” (ghost fetches) e os coloca entre as primeiras
        coisas a auditar.
      </p>

      <h3 id="real-time">4. Atualizações em tempo real e publicações frequentes</h3>

      <p>
        Um listener em tempo real mantém uma conexão aberta enquanto o app está em primeiro plano, e a conexão é
        gratuita. Quando você publica uma nova versão do modelo, todo dispositivo que está escutando faz o download dela,
        e cada download é um fetch que ignora o intervalo. Um dispositivo que abre o app mais tarde com uma versão
        anterior a recebe do mesmo jeito. Então cada publicação, mude o que mudar, custa até um fetch por dispositivo
        que rode seu app antes da próxima.
      </p>

      <p>
        200.000 dispositivos em um dia com 10 publicações são até 2 milhões de fetches só do tempo real, cerca de US$ 12
        nesse dia a US$ 0,06 por 10.000. Junte as edições em uma única publicação em vez de várias pequenas, e adicione o
        listener só onde uma mudança instantânea importa, como em uma chave de emergência.
      </p>

      <h3 id="server">5. Carregar o modelo a cada solicitação no servidor</h3>

      <p>
        O Remote Config do lado do servidor, ainda em fase de prévia, baixa o modelo inteiro com um Admin SDK, e cada
        download é um fetch. Chamar <code>getServerTemplate()</code> dentro de uma Cloud Function ou de um handler do
        Cloud Run faz um por solicitação, então um endpoint movimentado sozinho pode passar de 100.000 por dia. Carregue
        o modelo uma vez por instância do servidor e atualize-o com um timer:
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        Atualizar a cada 10 minutos dá 144 fetches por dia para cada instância em execução, seja qual for o tráfego.
        Scripts e jobs de CI que leem o modelo pela API REST também contam, embora raramente o bastante para fazer
        diferença.
      </p>

      <h2 id="alerts">Configure um alerta de orçamento ao fazer upgrade para o Blaze</h2>

      <p>
        O Blaze não tem um teto rígido. No console do Google Cloud, abra <strong>Faturamento (Billing)</strong> &gt;{' '}
        <strong>Orçamentos e alertas (Budgets &amp; alerts)</strong> e crie um orçamento para o projeto, perto do valor
        que a calculadora acima dá. Por padrão, ele envia e-mails aos administradores de faturamento em 50%, 90% e 100%
        do valor. Ele não interrompe os gastos, então trate o primeiro e-mail como o sinal para olhar o gráfico do Remote
        Config na página Uso e faturamento (Usage and billing).
      </p>

      <h2 id="faq">Perguntas frequentes</h2>

      <h3>O Firebase Remote Config ainda é gratuito?</h3>
      <p>
        Até 100.000 fetches por dia por projeto, no Spark e no Blaze. Ler valores no dispositivo, A/B Testing,
        lançamentos e personalização não custam nada a mais. Acima de 100.000 por dia, os projetos no Blaze pagam
        US$ 0,06 por 10.000 fetches e os projetos no Spark são limitados após um período de carência de 30 dias.
      </p>

      <h3>Quando os projetos existentes começam a pagar?</h3>
      <p>
        Os projetos no Blaze, em 1º de fevereiro de 2027. Os projetos no Spark não são cobrados: o limite de 100.000 vale
        para eles a partir de 1º de dezembro de 2026, a menos que façam upgrade para o Blaze antes de 15 de novembro de
        2026, caso em que a cobrança começa em 1º de fevereiro de 2027.
      </p>

      <h3>O limite de 100.000 é por app ou por projeto?</h3>
      <p>Por projeto. Todos os apps registrados em um projeto do Firebase compartilham esse limite.</p>

      <h3>Preciso mudar meu código ou atualizar o SDK?</h3>
      <p>
        Não. A medição acontece nos servidores do Firebase, e trocar entre Spark e Blaze não exige nenhuma mudança no
        app. Mudar o código só importa se você quiser menos fetches.
      </p>

      <h3>O Remote Config em tempo real custa mais?</h3>
      <p>
        A conexão aberta não conta. Cada download de uma nova versão do modelo depois que você publica conta, um por
        dispositivo, e ignora o intervalo mínimo de fetch.
      </p>

      <h3>Por que meus usuários não recebem os novos valores do Remote Config?</h3>
      <p>
        Normalmente é o intervalo mínimo de fetch: por padrão, um dispositivo mantém seus valores por até 12 horas, e os
        valores buscados só valem depois de <code>activate()</code>. Com o novo preço, um projeto no Spark também pode
        ser limitado depois de passar mais de 30 dias acima de 100.000 fetches por dia. Confira a seção Remote Config de
        Uso e faturamento (Usage and billing) antes de encurtar o intervalo, o que pioraria a limitação.
      </p>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Preços do Remote Config</a>: preços, datas de
          transição, o que conta como fetch, onde ver o uso
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Limitação do Remote Config
          </a>{' '}
          e{' '}
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            estratégias de carregamento
          </a>
          : o padrão de 12 horas e o que passa por cima dele
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            Remote Config em tempo real
          </a>
          : como as atualizações são baixadas
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            Remote Config do lado do servidor
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Orçamentos e alertas do Cloud Billing
          </a>
        </li>
      </ul>
    </>
  );
}
