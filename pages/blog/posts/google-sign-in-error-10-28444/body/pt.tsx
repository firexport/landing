import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Brazilian Portuguese. The same article as ko.tsx (the original), with the same sections, anchors, tables and code
// blocks (the code is the one in ../code.ts). Console controls are named in Portuguese with the English name in
// parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        O erro <code>ApiException: 10</code> do antigo SDK do Google Sign-In e o{' '}
        <code>[28444] Developer console is not set up correctly</code> do Credential Manager são o mesmo problema de
        configuração. Eles indicam que o app que pede o login (o nome do pacote e o SHA-1 do certificado que assinou
        este build) ou o ID do cliente da Web que ele passou não corresponde ao que está registrado no projeto. O que se
        corrige é o registro, não o código. Comece verificando se o SHA-1 da chave que assinou o build que você está
        executando está no Firebase.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Em resumo</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>É o mesmo erro com outro nome.</strong> 10 é o <code>DEVELOPER_ERROR</code> do SDK antigo, e 28444
            é a mensagem de mesmo significado que o Credential Manager retorna. A causa está no nome do pacote, no SHA-1
            de assinatura ou no ID do cliente da Web.{' '}
            <a className="underline underline-offset-2" href="#same-error">Diferenciar os erros</a>
          </li>
          <li>
            <strong>Registre o SHA-1 da chave que assinou o build em execução.</strong> A chave de depuração, a chave de
            upload e a chave de assinatura do app do Google Play são todas diferentes.{' '}
            <a className="underline underline-offset-2" href="#sha1">SHA-1 por build</a>
          </li>
          <li>
            <strong>
              No <code>serverClientId</code> vai o ID do cliente da Web.
            </strong>{' '}
            Não o ID do cliente Android. <a className="underline underline-offset-2" href="#client-id">O que colocar</a>
          </li>
          <li>
            <strong>O SDK antigo foi removido em agosto de 2026.</strong> No Credential Manager, o mesmo erro de
            configuração também pode parecer um cancelamento feito pelo usuário.{' '}
            <a className="underline underline-offset-2" href="#credential-manager">Ao migrar</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">Como diferenciar os erros</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Erro</th>
              <th>Onde aparece</th>
              <th>O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>O antigo Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. O app está configurado incorretamente.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. No <code>google_sign_in</code> 7 do Flutter,{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>Código não documentado. Como diz a mensagem, a configuração do OAuth não corresponde ao app.</td>
            </tr>
            <tr>
              <td>Cancelado sem o usuário cancelar</td>
              <td>
                Credential Manager (<code>GetCredentialCancellationException</code>, <code>canceled</code> no Flutter)
              </td>
              <td>Às vezes, erros de configuração são informados como cancelamento.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>O antigo Google Sign-In for Android</td>
              <td>
                Segundo a documentação do Firebase, o e-mail de suporte não foi informado ou está faltando uma chave
                SHA.
              </td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                Não é um problema de configuração. O dispositivo não tem uma Conta do Google, ou a solicitação está
                configurada para mostrar só as contas que já fizeram login neste app (
                <a href="#credential-manager">veja abaixo</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Os três primeiros têm as mesmas causas. A documentação do plug-in do Flutter (
        <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>) aponta como causas comuns de erros de configuração
        um SHA de assinatura ausente ou incorreto em algum build, um nome de pacote incorreto no lado do servidor e
        um <code>serverClientId</code> ausente ou incorreto. Verifique nessa ordem.
      </p>

      <h2 id="sha1">O SHA-1 da chave que assinou este build</h2>

      <p>
        O Google reconhece o app que pede o login pelo nome do pacote e pelo SHA-1 do certificado que assinou o APK. O
        nome do pacote é o <code>applicationId</code> do <code>build.gradle</code> (incluindo o sufixo que o tipo de
        build acrescenta), e ele precisa ser igual ao do app Android registrado no Firebase. A assinatura depende de
        como o app foi instalado.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Build instalado</th>
              <th>Assinado com</th>
              <th>Onde ver o SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Build de depuração executado pelo Android Studio</th>
              <td>O keystore de depuração deste computador (muda de um computador para outro)</td>
              <td>
                A entrada debug do <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Build de lançamento que você mesmo assinou e instalou</th>
              <td>Sua chave de upload (de lançamento)</td>
              <td>
                A entrada release do <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">App instalado pelo Google Play (qualquer faixa)</th>
              <td>A chave de assinatura do app mantida pelo Google</td>
              <td>
                A página Gerenciar a Assinatura de apps do Google Play (Manage Play app signing) do Play Console
              </td>
            </tr>
            <tr>
              <th scope="row">App instalado pelo Compartilhamento interno de apps (Internal app sharing)</th>
              <td>O certificado de teste interno do Google Play</td>
              <td>
                Certificado de teste interno (Internal test certificate), na página Compartilhamento interno de apps do
                Play Console
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        Adicione o SHA-1 encontrado às impressões digitais do certificado SHA (SHA certificate fingerprints) do app
        Android em Configurações do projeto (Project settings) &gt; Geral (General) &gt; Seus apps (Your apps), no
        console do Firebase, e baixe o <code>google-services.json</code> de novo para substituir o seu. O Firebase cria
        o cliente OAuth do Android para essa impressão digital. Se você registrar todas as chaves que usa, o login
        funciona seja qual for a forma de instalação do app.
      </p>

      <ul>
        <li>
          <strong>Se funciona quando você instala direto, mas falha quando o app vem do Google Play,</strong> falta a
          chave de assinatura do app. O Google Play assina o app de novo com a chave de assinatura do app mantida pelo
          Google, não com a sua chave de upload.
        </li>
        <li>
          <strong>Apps novos</strong> são assinados por padrão pelo Google Play com três chaves (assinatura protegida
          contra ataques quânticos). Nesse caso, a Ajuda do Play Console orienta a registrar as três impressões digitais nos
          provedores de API.
        </li>
        <li>
          <strong>Um par de nome do pacote e SHA-1</strong> só pode ser registrado em um projeto, considerando todos os
          projetos do Firebase e do Google Cloud. Se você usa projetos separados para desenvolvimento e produção, dê a
          cada build um nome de pacote próprio.
        </li>
      </ul>

      <h2 id="client-id">No serverClientId vai o ID do cliente da Web</h2>

      <p>
        O <code>serverClientId</code> recebe o ID do cliente OAuth do aplicativo da Web no seu projeto do Google Cloud.
        É o valor usado como público-alvo (audience) dos tokens de ID do Google, por isso o ID do cliente Android não
        serve. Num projeto do Firebase, é a entrada com <code>client_type</code> 3 no <code>google-services.json</code>,
        que o plug-in google-services transforma em <code>R.string.default_web_client_id</code>.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            O <code>google_sign_in</code> 7 do Flutter
          </strong>{' '}
          lê esse valor mesmo sem <code>serverClientId</code> quando o <code>google-services.json</code> tem uma entrada
          de cliente da Web. Se não tiver, adicione um app da Web ao projeto do Firebase e baixe o arquivo de novo. No
          Android, o <code>clientId</code> não é usado.
        </li>
        <li>
          <strong>Se o 28444 apareceu pela primeira vez depois de atualizar do 6.x para o 7,</strong> desconfie do{' '}
          <code>serverClientId</code>. A equipe do Flutter explica que o SDK antigo usado pelo 6.x nem sempre validava
          esse valor, então um valor errado pode ter funcionado (
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">Ao migrar do SDK antigo para o Credential Manager</h2>

      <p>
        As APIs do antigo Google Sign-In for Android foram removidas no <code>play-services-auth</code> 22.0.0 (26 de
        agosto de 2026). Nessa versão ou em uma posterior, o código de login feito com{' '}
        <code>GoogleSignInClient</code> não compila, então migre para o Credential Manager.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>SDK antigo</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                A tela de login do <code>GoogleSignInClient</code>
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code> (botão) ou <code>GetGoogleIdOption</code> (página inferior)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> com <code>setFilterByAuthorizedAccounts(true)</code> e{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                O mesmo ID do cliente da Web no <code>serverClientId</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> ou um cancelamento
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            O valor padrão de <code>setFilterByAuthorizedAccounts</code> é <code>true</code>.
          </strong>{' '}
          Usuários que nunca fizeram login neste app recebem <code>NoCredentialException</code>, então, no cadastro e no
          primeiro login, use <code>false</code> ou o fluxo do botão.
        </li>
        <li>
          <strong>No emulador, faça login numa Conta do Google.</strong> Use uma imagem do sistema com Google APIs. Sem
          nenhuma conta no dispositivo, ocorre <code>NoCredentialException</code>.
        </li>
      </ul>

      <h2 id="sources">Fontes</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>notas da versão do Google Play Services</Ext>: o significado do 10 e a remoção das
          APIs do Google Sign-In
        </li>
        <li>
          <Ext href={SRC.migration}>Migrar do antigo Google Sign-In</Ext>,{' '}
          <Ext href={SRC.implementation}>implementar o Sign in with Google com o Credential Manager</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>solução de problemas do Credential Manager</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Autenticar com o Google no Android (Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>perguntas frequentes sobre problemas do Firebase no Android</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>o plug-in google-services</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>impressões digitais SHA e clientes OAuth (Ajuda do Firebase)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>Clientes OAuth (Ajuda do Google Cloud)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>obter o SHA-1</Ext>,{' '}
          <Ext href={SRC.playSigning}>Assinatura de apps do Google Play</Ext>,{' '}
          <Ext href={SRC.internalSharing}>Compartilhamento interno de apps</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext> (relato do 28444),{' '}
          <Ext href={SRC.codelab}>codelab do Sign in with Google</Ext>
        </li>
      </ul>
    </>
  );
}
