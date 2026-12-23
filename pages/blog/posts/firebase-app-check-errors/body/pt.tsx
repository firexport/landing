import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Portuguese with the English name in
// parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        Os erros do App Check acontecem em uma de duas etapas: quando o app recebe um token do provedor de atestado
        (Play Integrity, App Attest, reCAPTCHA) ou quando um serviço do Firebase confere esse token. Se a primeira etapa
        falha, a segunda também falha. Por isso, não pare no erro do serviço: procure primeiro o erro da troca de tokens
        e corrija os valores registrados da sua plataforma. Emuladores, simuladores e localhost, por natureza, não
        passam no atestado e usam um token de depuração.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Primeiro, encontre a etapa que falhou.</strong> Se a troca de tokens terminou em 403, o problema
            está na configuração do provedor; se só o serviço recusa as solicitações, sem erro na troca, o token está
            ausente ou é inválido.{' '}
            <a className="underline underline-offset-2" href="#which-step">Diferenciar pela mensagem</a>
          </li>
          <li>
            <strong>No desenvolvimento, use um token de depuração.</strong> Emuladores, simuladores, localhost e builds
            com assinatura de depuração não passam no atestado real.{' '}
            <a className="underline underline-offset-2" href="#debug-token">Como registrar</a>
          </li>
          <li>
            <strong>Cada plataforma tem valores que precisam coincidir.</strong> No Android, o SHA-256 do certificado
            de assinatura; na Apple, o Team ID e o ambiente production do App Attest; na web, os domínios da chave do
            reCAPTCHA. <a className="underline underline-offset-2" href="#platforms">Causas por plataforma</a>
          </li>
          <li>
            <strong>Desde 2 de novembro de 2026, o App Check é aplicado automaticamente ao AI Logic.</strong> Só dá
            para adiar até 21 de janeiro de 2027.{' '}
            <a className="underline underline-offset-2" href="#ai-logic">O que fazer</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">Encontrar pela mensagem a etapa que falhou</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Mensagem</th>
              <th>Etapa que falhou</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android: <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>Obtenção do token. O servidor do App Check não aceitou o resultado da Play Integrity.</td>
            </tr>
            <tr>
              <td>
                Apple: <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>Obtenção do token. O resultado do App Attest ou do DeviceCheck não foi aceito.</td>
            </tr>
            <tr>
              <td>
                Web: <code>HTTP status: 403. (appCheck/fetch-status-error)</code>, seguido de{' '}
                <code>appCheck/throttled</code>
              </td>
              <td>
                Obtenção do token. O resultado do reCAPTCHA não foi aceito, e o SDK não tenta de novo por 24 horas.
              </td>
            </tr>
            <tr>
              <td>
                Cloud Storage: <code>Firebase App Check token is invalid.</code> (no SDK da web,{' '}
                <code>storage/unauthorized-app</code>)
              </td>
              <td>Uso do token. O token está ausente ou é inválido.</td>
            </tr>
            <tr>
              <td>
                Funções chamáveis (callable): <code>functions/unauthenticated</code>
              </td>
              <td>
                Uso do token. Uma função com <code>enforceAppCheck: true</code> o recusou. Um token do Auth inválido dá
                o mesmo código, então a diferença está na linha <code>AppCheck token was rejected</code> no log da
                função.
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database: <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>Uso do token. O token é inválido.</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic: <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                Uso do token. Veja a seção <a href="#ai-logic">AI Logic</a>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Se o app não consegue o token, as solicitações ao serviço não levam um token válido (o SDK da web envia um token
        fictício no lugar). Por isso, mesmo que o erro apareça do lado do serviço, confira primeiro se o log também
        mostra um erro ao obter o token. Depois de uma falha, o SDK adia as novas tentativas: na web, 24 horas depois de
        um 403 ou 404; no Android e na Apple, 24 horas depois de um 400 ou 404; e, nos outros erros, até 4 horas. Esse
        estado fica só na memória, então, depois de corrigir a configuração, reinicie o app ou recarregue a página antes
        de conferir.
      </p>

      <h2 id="debug-token">Token de depuração durante o desenvolvimento</h2>

      <p>
        Emuladores e simuladores não são reconhecidos como dispositivos válidos, e builds de depuração que não estão no
        Google Play não passam na Play Integrity. Por regra, chaves do reCAPTCHA não incluem localhost. Nesses
        ambientes, ative o provedor de depuração e registre no console o token que aparece no log.
      </p>

      <ol>
        <li>
          <strong>Ative o provedor de depuração só nos builds de desenvolvimento.</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>Execute o app e procure o token de depuração no log.</strong> Os SDKs atuais o imprimem no
          formato <code>{'Firebase App Check debug token: <UUID>'}</code> (no Android, no logcat; na Apple, no console
          do Xcode; na web, no console do navegador).
        </li>
        <li>
          <strong>Registre o token.</strong> No console do Firebase, abra a guia Apps do App Check e, no menu ⋮ do app,
          escolha Gerenciar tokens de depuração (Manage debug tokens). É possível registrar até 20 por app.
        </li>
      </ol>

      <ul>
        <li>
          <strong>Os tokens mudam.</strong> Um token novo é gerado no Android quando você limpa os dados do app ou o
          reinstala; na Apple, quando o reinstala; e na web, quando usa outro perfil do navegador ou limpa os dados do
          site. O token novo precisa ser registrado de novo.
        </li>
        <li>
          <strong>Em CI, passe um token já registrado.</strong> Na web, use a string do token em{' '}
          <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code>; no Android, o argumento de instrumentação{' '}
          <code>firebaseAppCheckDebugSecret</code>; na Apple, a variável de ambiente do esquema{' '}
          <code>AppCheckDebugToken</code>; e no Flutter, o parâmetro <code>debugToken</code>.
        </li>
        <li>
          <strong>Trate o token como uma senha.</strong> Não o envie para o repositório e mantenha o provedor de
          depuração e o token fora dos builds de produção.
        </li>
      </ul>

      <h2 id="platforms">Causas por plataforma</h2>

      <h3 id="android">Android (Play Integrity)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Sintoma</th>
              <th>Causa</th>
              <th>Solução</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Só falha em emuladores ou builds de depuração</th>
              <td>Emuladores não são dispositivos válidos, e o Google Play não conhece a assinatura de depuração.</td>
              <td>Token de depuração</td>
            </tr>
            <tr>
              <th scope="row">O app baixado do Play falha</th>
              <td>
                Você registrou o SHA-256 da chave de upload. Com a Assinatura de apps do Google Play, o Google assina o
                app de novo com a chave de assinatura do app.
              </td>
              <td>
                Registrar no App Check o SHA-256 do certificado da chave de assinatura do app que aparece na página
                Gerenciar a Assinatura de apps do Google Play (Manage Play app signing) do Play Console
              </td>
            </tr>
            <tr>
              <th scope="row">Um app distribuído fora do Play falha</th>
              <td>Por padrão, só passam as versões do app que o Google Play reconhece (PLAY_RECOGNIZED).</td>
              <td>
                Nas configurações da Play Integrity do App Check, mudar PLAY_RECOGNIZED para Não obrigatório (Not
                required) e subir a integridade mínima do dispositivo para Integridade do dispositivo (Device integrity)
              </td>
            </tr>
            <tr>
              <th scope="row">
                Falha conforme os usuários aumentam (<code>TOO_MANY_REQUESTS</code>, -8)
              </th>
              <td>
                Projetos do Cloud não vinculados no Play Console ficam limitados a 10.000 solicitações da Play Integrity
                por dia.
              </td>
              <td>
                Na seção API Play Integrity do Play Console, vincular o projeto do Firebase com Vincular projeto do
                Cloud (Link Cloud project) e, se precisar, pedir um aumento de cota. Só é possível vincular apps que
                estão no Google Play.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple (App Attest, DeviceCheck)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Sintoma</th>
              <th>Causa</th>
              <th>Solução</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Falha no simulador</th>
              <td>O simulador não é um dispositivo válido.</td>
              <td>Token de depuração</td>
            </tr>
            <tr>
              <th scope="row">Só falham os builds instalados pelo Xcode</th>
              <td>
                Adicionar a capability App Attest define o ambiente como development, e o App Check não aceita os
                resultados desse ambiente. Builds do TestFlight e da App Store sempre usam production.
              </td>
              <td>Definir App Attest Environment como production no arquivo de entitlements</td>
            </tr>
            <tr>
              <th scope="row">Falha em todos os dispositivos</th>
              <td>O Team ID registrado no Firebase não é o do app.</td>
              <td>Informar o Team ID correto do app Apple nas configurações do projeto do Firebase</td>
            </tr>
            <tr>
              <th scope="row">Falha no Mac ou em extensões de app</th>
              <td>O App Attest não é compatível com esses ambientes.</td>
              <td>
                Adicionar o DeviceCheck como provedor alternativo. Para o DeviceCheck, registrar no App Check a chave
                (.p8) criada no site para desenvolvedores da Apple e o ID dela
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter: o provedor escolhido não é usado em dispositivos reais</th>
              <td>
                Chamar <code>FirebaseApp.configure()</code> antes no AppDelegate faz o <code>providerApple</code> ser
                ignorado.
              </td>
              <td>
                Remover o <code>configure()</code> do AppDelegate e usar só o <code>Firebase.initializeApp()</code> no
                Dart
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web (reCAPTCHA)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Sintoma</th>
              <th>Causa</th>
              <th>Solução</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Só falha no site implantado</th>
              <td>O domínio não está na lista de domínios da chave do reCAPTCHA.</td>
              <td>Adicionar o domínio nas configurações da chave. Pode levar até 30 minutos para entrar em vigor</td>
            </tr>
            <tr>
              <th scope="row">Falha no localhost</th>
              <td>Chaves de produção não incluem localhost.</td>
              <td>Token de depuração</td>
            </tr>
            <tr>
              <th scope="row">Falha depois de trocar de chave</th>
              <td>A classe do provedor e o valor registrado no Firebase não combinam.</td>
              <td>
                Chave Enterprise: <code>ReCaptchaEnterpriseProvider</code> no código e a chave do site no Firebase.
                Chave v3: <code>ReCaptchaV3Provider</code> no código e a chave secreta no Firebase
              </td>
            </tr>
            <tr>
              <th scope="row">Continua falhando depois da correção</th>
              <td>Depois de um 403 ou 404, o SDK não tenta a troca de tokens de novo por 24 horas.</td>
              <td>Recarregar a página. Esse estado fica só na memória.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic: aplicação automática desde 2 de novembro de 2026</h2>

      <p>
        Desde 2 de novembro de 2026, o Firebase aplica automaticamente o App Check ao Firebase AI Logic nos projetos que
        não o aplicavam. Solicitações sem um token válido são bloqueadas, e o mesmo vale para versões do app publicadas
        sem App Check. Dois erros do AI Logic mencionam o App Check.
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>O primeiro</strong> aparece quando um modelo que costuma sofrer abuso é chamado sem um token válido do
          App Check. Configure e aplique o App Check. Durante o desenvolvimento, use o provedor de depuração.
        </li>
        <li>
          <strong>O segundo</strong> aparece quando o projeto foi considerado inativo e não aplica o App Check. Se você
          já aplica e o erro aparece mesmo assim, confira a proteção contra repetição (replay protection): quando ela
          está ativada, inclusive no modo Monitor only, só valem tokens de uso limitado (limited-use tokens).
        </li>
      </ul>

      <p>
        Se versões sem App Check ainda estão nas mãos dos usuários, é possível adiar a aplicação. Basta mudar a data do
        seletor Aplicar (Enforces) na linha do Firebase AI Logic da guia APIs do App Check; 21 de janeiro de 2027 é a
        última data possível. Se a linha já mostra Aplicado (Enforced), para suspender a aplicação é preciso mudar a
        data e, depois, em Configurar (Set up) dessa linha, passar a Proteção de referência (Baseline protection) para
        Unenforced (monitoring only) e a proteção contra repetição para Disabled. O Google não recomenda isso, então publique antes dessa data uma versão com App Check.
      </p>

      <h2 id="before-enforcing">Antes de aplicar a outros serviços</h2>

      <ul>
        <li>
          <strong>Veja as métricas primeiro.</strong> A guia APIs do App Check divide as solicitações de cada serviço em
          verificadas (Verified), de cliente desatualizado (Outdated client, sem token), de origem desconhecida
          (Unknown origin) e inválidas (Invalid). Com a aplicação ativada, só passam as solicitações verificadas, então
          aplique quando quase todas as solicitações recentes forem verificadas.
        </li>
        <li>
          <strong>Versões antigas do app são bloqueadas.</strong> As versões sem o SDK do App Check têm as solicitações
          recusadas assim que você aplica o App Check.
        </li>
        <li>
          <strong>Pode levar até 15 minutos para entrar em vigor.</strong> Não tire conclusões logo depois de ativar a
          aplicação.
        </li>
        <li>
          <strong>No Cloud Functions, só as funções chamáveis podem ter o App Check aplicado.</strong> É preciso
          adicionar <code>enforceAppCheck: true</code> e implantar de novo para valer. Funções{' '}
          <code>onRequest</code> ficam fora da aplicação do App Check, então verifique o token você mesmo com o Admin
          SDK.
        </li>
      </ul>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>Visão geral do App Check</Ext>,{' '}
          <Ext href={SRC.enforcement}>ativar a aplicação</Ext>, <Ext href={SRC.metrics}>monitorar métricas</Ext>,{' '}
          <Ext href={SRC.debugTokenLimit}>limite de tokens de depuração (REST)</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Provedor da Play Integrity</Ext>,{' '}
          <Ext href={SRC.playQuota}>cota da Play Integrity</Ext>,{' '}
          <Ext href={SRC.androidDebug}>provedor de depuração para Android</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>Provedor do App Attest</Ext>,{' '}
          <Ext href={SRC.deviceCheck}>provedor do DeviceCheck</Ext>,{' '}
          <Ext href={SRC.appleDebug}>provedor de depuração para Apple</Ext>,{' '}
          <Ext href={SRC.appAttestEnvironment}>ambiente do App Attest (Apple)</Ext>,{' '}
          <Ext href={SRC.appAttestSupport}>onde o App Attest pode ser usado (Apple)</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>Provedor do reCAPTCHA Enterprise</Ext>,{' '}
          <Ext href={SRC.recaptchaV3}>provedor do reCAPTCHA v3</Ext>,{' '}
          <Ext href={SRC.recaptchaKey}>criar uma chave do reCAPTCHA</Ext>,{' '}
          <Ext href={SRC.webDebug}>provedor de depuração para a web</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Provedor de depuração para Flutter</Ext>,{' '}
          <Ext href={SRC.flutterActivate}>
            <code>activate()</code> do <code>firebase_app_check</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>App Check para o AI Logic</Ext>,{' '}
          <Ext href={SRC.aiLogicErrors}>códigos de erro do AI Logic</Ext>,{' '}
          <Ext href={SRC.functions}>App Check para o Cloud Functions</Ext>,{' '}
          <Ext href={SRC.customBackend}>verificar tokens no seu próprio back-end</Ext>
        </li>
        <li>
          Código-fonte dos SDKs: <Ext href={SRC.jsThrottle}>limite de novas tentativas na web</Ext>,{' '}
          <Ext href={SRC.jsPlaceholder}>token fictício na web</Ext>,{' '}
          <Ext href={SRC.jsStorage}>recusa no Storage</Ext>,{' '}
          <Ext href={SRC.androidError}>mensagem de erro no Android</Ext>,{' '}
          <Ext href={SRC.androidBackoff}>novas tentativas no Android</Ext>,{' '}
          <Ext href={SRC.appleBackoff}>novas tentativas na Apple</Ext>,{' '}
          <Ext href={SRC.callableServer}>recusa nas funções chamáveis</Ext>
        </li>
      </ul>
    </>
  );
}
