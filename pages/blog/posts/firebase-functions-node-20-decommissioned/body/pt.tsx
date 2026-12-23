import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Commands, error messages and the CLI's columns (Version, Runtime) stay in
// English. Deprecation and decommission are “descontinuação” and “desativação”, as in Google Cloud's Portuguese docs.

export default function Body() {
  return (
    <>
      <p className="lead">
        Em 30 de outubro de 2026, o ambiente de execução do Node.js 20 no Cloud Functions foi desativado (decommission).
        Não é mais possível implantar nem atualizar funções no Node.js 20, então o <code>firebase deploy</code> falha
        com o erro abaixo. O que precisa mudar é uma linha do <code>functions/package.json</code>. Se você só tem
        funções de 2ª geração, passe para o Node.js 24; se tem funções de 1ª geração, para o Node.js 22.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Não é só a implantação.</strong> As funções já implantadas ainda rodam, mas não recebem mais
            patches de segurança e podem ser desabilitadas sem data definida.{' '}
            <a className="underline underline-offset-2" href="#dates">Datas e o que significam</a>
          </li>
          <li>
            <strong>Mude uma linha e implante de novo.</strong> Defina <code>engines.node</code> como{' '}
            <code>{'"24"'}</code> ou <code>{'"22"'}</code>. Se o <code>firebase.json</code> tiver <code>runtime</code>,
            esse valor tem prioridade. <a className="underline underline-offset-2" href="#upgrade">Como fazer</a>
          </li>
          <li>
            <strong>24 para a 2ª geração, 22 para a 1ª geração.</strong> O Node.js 22 é o último ambiente de execução
            das funções de 1ª geração, então elas precisam migrar para a 2ª geração antes do fim do Node.js 22, em 31
            de outubro de 2027.{' '}
            <a className="underline underline-offset-2" href="#first-gen">Funções de 1ª geração</a>
          </li>
          <li>
            <strong>Se for atualizar os SDKs, confira duas coisas.</strong> O <code>firebase-functions</code> 7 removeu
            o <code>functions.config()</code>, e o <code>firebase-admin</code> 14 só funciona no Node.js 22 ou mais
            recente. <a className="underline underline-offset-2" href="#sdk">Versões dos SDKs</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">Datas e o que significam</h2>

      <p>
        Este é o <Ext href={SRC.runtimeSupport}>cronograma de suporte dos ambientes de execução</Ext> do Google Cloud.
        Durante a descontinuação (deprecation), ainda é possível implantar; depois da desativação (decommission),
        não dá mais para criar nem atualizar funções nesse ambiente de execução.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ambiente de execução</th>
              <th>Funções que podem usá-lo</th>
              <th>Descontinuação</th>
              <th>Desativação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1ª geração, 2ª geração</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1ª geração, 2ª geração</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1ª geração, 2ª geração</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>Apenas 2ª geração</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Veja o que muda com a desativação.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Durante a descontinuação</th>
              <th>Depois da desativação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Implantar ou atualizar</th>
              <td>Sim</td>
              <td>Não</td>
            </tr>
            <tr>
              <th scope="row">Funções já implantadas</th>
              <td>Rodam</td>
              <td>Rodam, mas podem ser desabilitadas</td>
            </tr>
            <tr>
              <th scope="row">Patches de segurança do Node.js e do SO</th>
              <td>Sim</td>
              <td>Nenhum</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        A política não define uma data para a desabilitação. Mesmo uma função que roda bem hoje não pode ser
        reimplantada quando você precisar corrigir um bug, e não dá para saber quando ela vai parar. Também não há como
        contornar: mesmo desligando a verificação de ambiente de execução da CLI, o servidor bloqueia por conta
        própria (<Ext href={SRC.cliExperiments}>código da CLI</Ext>).
      </p>

      <h2 id="upgrade">Passar para o Node.js 24 ou 22</h2>

      <ol>
        <li>
          <strong>Confira a geração e o ambiente de execução de cada função.</strong> Rode{' '}
          <code>firebase functions:list</code>. Na coluna Version, <code>v1</code> é 1ª geração e <code>v2</code> é 2ª
          geração; a coluna Runtime mostra o ambiente de execução atual.
        </li>
        <li>
          <strong>Escolha uma versão.</strong> Há um ambiente de execução por base de código (normalmente a pasta{' '}
          <code>functions</code>), não um por função. Se houver ao menos uma função de 1ª geração, escolha 22; se todas
          forem de 2ª geração, escolha 24. O Node.js 24 pode ser usado até 31 de outubro de 2028, mas não oferece
          suporte à 1ª geração. A lista de versões da documentação do Firebase ainda não inclui o 24, mas o cronograma
          do Cloud já o traz para a 2ª geração, e a Firebase CLI oferece suporte a ele desde a versão 14.26.0.
        </li>
        <li>
          <strong>
            Mude uma linha no <code>package.json</code>.
          </strong>{' '}
          O valor é um único número de versão principal. Com um intervalo como <code>{'>=22'}</code> ou{' '}
          <code>22.x</code>, a CLI falha com o erro{' '}
          <code>Detected node engine ... which is not a supported version</code>.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            Se o <code>firebase.json</code> tiver <code>runtime</code>, a CLI usa esse valor primeiro. Nesse caso,
            mude-o lá.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Use a mesma versão do Node.js na máquina local e na CI.</strong> O emulador roda as funções no Node.js
          instalado. Se as versões forem diferentes, ele só mostra o aviso{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code> e as executa no
          20 mesmo assim, então seus testes rodam em uma versão diferente da de produção.
        </li>
        <li>
          <strong>Implante.</strong> Rode <code>firebase deploy --only functions</code> e confira se a coluna Runtime
          de <code>firebase functions:list</code> mudou para <code>nodejs24</code> (ou <code>nodejs22</code>).
        </li>
      </ol>

      <h2 id="sdk">Versões dos SDKs</h2>

      <p>Se for atualizar os SDKs junto com o Node.js, confira o seguinte.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Pacote</th>
              <th>O que conferir</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                Implanta <code>nodejs22</code> a partir da 13.11.0 e <code>nodejs24</code> a partir da 14.26.0.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                Abaixo da 6.2.0, código ESM com <code>await</code> de nível superior quebra no Node.js 22.12 ou mais
                recente. A 7.0.0 removeu o <code>functions.config()</code>, e chamá-lo gera um erro em tempo de
                execução.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                A 14 só roda no Node.js 22 ou mais recente e precisa ser usada com o{' '}
                <code>firebase-functions</code> 7.3.0 ou mais recente (dependência peer). A 13 roda no Node.js 18 ou
                mais recente.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Se você ainda usa o <code>functions.config()</code>, mantenha o <code>firebase-functions</code> na 6.x e mude só
        o Node.js. Implantar com <code>functions.config()</code> também vai falhar depois de março de 2027, então antes
        disso migre para <Ext href={SRC.configEnv}>variáveis de ambiente ou o Secret Manager</Ext>.
      </p>

      <h2 id="first-gen">Funções de 1ª geração</h2>

      <p>
        O último ambiente de execução que as funções de 1ª geração podem usar é o Node.js 22, que será desativado em 31
        de outubro de 2027. Antes disso, elas precisam migrar para a 2ª geração. A Firebase CLI 15.35.0 mostra nos
        avisos 2028-10-31 como data de desativação do Node.js 22, mas a data que vale é a do cronograma do Google Cloud,
        2027-10-31 (<Ext href={SRC.cliRuntimeTable}>código da CLI</Ext>). Como não é possível trocar uma função
        diretamente mantendo o mesmo nome, o Firebase recomenda implantar a função de 2ª geração com um nome novo,
        migrar o tráfego e depois excluir a de 1ª geração (<Ext href={SRC.upgrade}>guia de upgrade</Ext>). Estes são os
        pontos que podem complicar a migração.
      </p>

      <ul>
        <li>
          <strong>Os URLs mudam.</strong> Nas funções HTTP, chamáveis e de fila de tarefas, um nome novo é um URL novo.
          Aponte seus apps e webhooks para o novo URL e depois exclua a função antiga com{' '}
          <code>firebase functions:delete</code>.
        </li>
        <li>
          <strong>Os eventos são processados duas vezes.</strong> Enquanto as duas funções existirem, gatilhos de
          eventos como os do Firestore e do Storage executam as duas para o mesmo evento. Faça com que duas execuções
          deem o mesmo resultado.
        </li>
        <li>
          <strong>Algumas coisas não existem.</strong> A 2ª geração não tem <code>functions.config()</code> nem gatilhos
          de eventos do Analytics, e os gatilhos do Authentication para criação e exclusão de usuários (
          <code>onUserCreated</code>, <code>onUserDeleted</code>) ainda estão em fase de prévia.
        </li>
        <li>
          <strong>Os valores padrão são outros.</strong> Por padrão, uma instância atende até 80 solicitações ao mesmo
          tempo, e a conta de serviço padrão passa a ser a conta de serviço padrão do Compute Engine. Se você guarda em
          variáveis globais valores que mudam a cada solicitação ou concedeu permissões do IAM à conta de serviço padrão
          do App Engine, precisa corrigir isso.
        </li>
      </ul>

      <h2 id="extensions">Extensões</h2>

      <p>
        As extensões instaladas também rodam no Cloud Functions, e o ambiente de execução delas é definido pela versão
        da extensão. O Firebase recomenda atualizar as extensões para a versão mais recente.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        O serviço Extensões do Firebase será desativado em 31 de março de 2027. As extensões instaladas continuam
        rodando depois disso, mas os recursos de gerenciamento, como as atualizações, deixam de estar disponíveis. A
        maioria é feita com funções de 1ª geração, então elas podem parar ou ser desabilitadas quando o ambiente de
        execução delas for desativado. Se você vai continuar usando o que uma extensão faz, planeje também passar isso
        para uma função sua.
      </p>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>Cronograma de suporte dos ambientes de execução</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notas da versão do Cloud Functions</Ext>: datas, o que significam a
          descontinuação e a desativação, suporte ao Node.js 22 na 1ª geração e ao Node.js 24 na 2ª geração
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>Gerenciar funções (definir a versão do Node.js)</Ext>,{' '}
          <Ext href={SRC.faq}>perguntas frequentes do Cloud Functions</Ext>: <code>engines</code> e{' '}
          <code>runtime</code>, ambiente de execução das extensões
        </li>
        <li>
          Código da Firebase CLI 15.35.0:{' '}
          <Ext href={SRC.cliRuntimes}>verificação do ambiente de execução e mensagem de erro</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>datas dos ambientes de execução</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            leitura de <code>engines</code>
          </Ext>
          , <Ext href={SRC.cliEmulator}>escolha do Node.js pelo emulador</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>verificações no servidor</Ext>
        </li>
        <li>
          Notas da versão do <Ext href={SRC.toolsReleases}>firebase-tools</Ext>, do{' '}
          <Ext href={SRC.functionsReleases}>firebase-functions</Ext> e do{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext>,{' '}
          <Ext href={SRC.configEnv}>configuração do ambiente</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>Fazer upgrade da 1ª para a 2ª geração</Ext>,{' '}
          <Ext href={SRC.comparison}>comparação entre gerações</Ext>,{' '}
          <Ext href={SRC.authEvents}>gatilhos do Authentication</Ext>,{' '}
          <Ext href={SRC.extensionsFaq}>perguntas frequentes sobre as extensões</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>referência do extension.yaml</Ext>
        </li>
      </ul>
    </>
  );
}
