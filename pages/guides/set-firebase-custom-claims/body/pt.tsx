import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como definir declarações personalizadas no Firebase Authentication</h1>

      <p className="lead">
        Declarações personalizadas (custom claims) são valores que você associa a um usuário do Firebase, como{' '}
        <code>admin: true</code>, e que viajam no token de ID dele. É com elas que a maioria dos apps dá a um usuário um
        papel que as regras de segurança e um back-end podem verificar. O Console do Firebase não consegue defini-las, e
        nem sequer as mostra: Authentication &gt; Usuários (Users) não tem nenhum campo para declarações. Elas são
        definidas com o Admin SDK, e há três formas de fazer isso, dependendo de quem dá o papel e com que frequência.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Um papel para um usuário ou alguns, agora',
            what: 'defina-o na guia Usuários (Users) com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'A mesma declaração para muitos usuários, pelo terminal',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Papéis que os próprios administradores do seu app distribuem',
            what: 'uma Cloud Function chamável.',
            anchor: 'cloud-function',
            method: 'Método 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Console + extensão</th>
              <th>2. Script com Admin SDK</th>
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome, conectar sua conta do Google</td>
              <td>Node.js e credenciais do Google Cloud</td>
              <td>Uma função implantada e código no seu app</td>
            </tr>
            <tr>
              <th scope="row">Quem define as declarações</th>
              <td>Você, no console</td>
              <td>Você, em um terminal</td>
              <td>Os administradores do seu app</td>
            </tr>
            <tr>
              <th scope="row">Declarações existentes</th>
              <td>Mostradas, e mantidas a menos que você as exclua</td>
              <td>Mantidas, com as novas mescladas</td>
              <td>Mantidas, com as novas mescladas</td>
            </tr>
            <tr>
              <th scope="row">Faturamento ativado</th>
              <td>Não precisa</td>
              <td>Não precisa</td>
              <td>Obrigatório (plano Blaze)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Definir declarações no Console do Firebase com o Firexport</h2>

      <p>
        O <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona <strong>Editar usuário</strong> ao menu ⋮ de cada usuário em Authentication &gt; Usuários (Users). A
        janela dele mostra as declarações personalizadas do usuário como linhas que você pode adicionar, alterar e
        excluir, ao lado do e-mail, da senha, do perfil e dos provedores de login dele. Ele salva com uma conta do
        Google que você conecta, então não há chave de conta de serviço nem código para configurar.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Authentication</strong> &gt; <strong>Usuários (Users)</strong>.
        </li>
        <li>
          Passe o mouse sobre a linha do usuário, clique no ⋮ na ponta direita dela e depois em{' '}
          <strong>Editar usuário</strong>.
        </li>
        <li>
          Na primeira vez, a janela pede que você clique em <strong>Conectar conta do Google</strong>: escolha a conta
          com que você entrou no console e, na janela do Google, permita o acesso para gerenciar os usuários do Firebase
          Authentication.
        </li>
        <li>
          Em <strong>Declarações personalizadas</strong>, clique em <strong>Adicionar declaração</strong>, digite o nome
          dela, como <code>admin</code>, e escolha um tipo: string, number, boolean, object, array ou null. Os tipos
          object e array guardam mais linhas dentro deles.
        </li>
        <li>
          Clique em <strong>Salvar</strong>. Só o que você alterou é salvo, e as outras declarações do usuário ficam
          como estavam.
        </li>
      </ol>

      <h3 id="what-firexport-checks">O que a janela verifica</h3>

      <ul>
        <li>
          Tamanho. O Firebase aceita no máximo 1.000 bytes de declarações por usuário. A janela conta os bytes enquanto
          você digita e não salva além do limite.
        </li>
        <li>
          Nomes reservados. Uma declaração de nível superior não pode usar um nome que o Firebase reserva para os
          próprios campos do token, como <code>sub</code>, <code>aud</code>, <code>exp</code> ou{' '}
          <code>firebase</code>. A janela sinaliza um nome assim antes de você salvar.
        </li>
        <li>
          Alterações feitas por outra pessoa. Se o usuário mudou depois que você abriu a janela, nada é salvo, e você
          pode ler os valores mais recentes e tentar de novo.
        </li>
      </ul>

      <p>
        Para ver as declarações de um usuário sem alterar nada, clique no ícone de informações no início das ações da
        linha: o cartão que ele abre lista o registro completo do usuário, incluindo as declarações personalizadas. Para
        dar um papel a um usuário que ainda não existe, o menu ⋮ do botão <strong>Adicionar usuário</strong> tem{' '}
        <strong>Avançado</strong>, que aceita as declarações junto com o resto. Os salvamentos usam as permissões da
        conta conectada, que precisam incluir o gerenciamento de usuários do Firebase Authentication. Os dados dos seus
        usuários vão do seu navegador direto para o Google, e nunca para nós. A função Editar usuário é gratuita em
        um projeto, o projeto ativo, e em todos com o Pro.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="O cartão de detalhes do usuário que o Firexport adiciona a Authentication > Usuários, com as declarações personalizadas do usuário, role admin e team support, perto do fim"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>
          O cartão do ícone de informações mostra as declarações que o console não mostra, aqui um papel e uma equipe.
        </figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Defina e confira as declarações personalizadas do Firebase no console, sem script nem chave de conta de serviço.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Definir declarações com um script do Admin SDK</h2>

      <p>
        Para dar a mesma declaração a muitos usuários, ou para mantê-la em um script que você pode executar de novo,
        use o Firebase Admin SDK no Node.js. O script abaixo recebe as declarações em JSON e qualquer número de UIDs ou
        e-mails, e mescla as declarações com as que cada usuário já tem. Ele precisa de uma conta que possa gerenciar
        usuários: um Proprietário ou Editor do projeto, ou o papel Administrador do Firebase Authentication.
      </p>

      <ol>
        <li>
          Instale o SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Faça login para obter credenciais locais: <code>gcloud auth application-default login</code>. Em um
          servidor, aponte <code>GOOGLE_APPLICATION_CREDENTIALS</code> para uma chave de conta de serviço.
        </li>
        <li>
          Salve o script abaixo como <code>set-claims.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code>.
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> substitui todas as declarações de um usuário pelo que você passar. Por isso
          o script lê primeiro as declarações atuais: chamá-lo só com <code>{'{"admin":true}'}</code> excluiria as
          outras.
        </li>
        <li>
          Um valor <code>null</code> remove aquela declaração, então <code>{'{"admin":null}'}</code> retira o papel.
        </li>
        <li>
          Declarações com mais de 1.000 bytes, ou com um nome reservado, fazem o Admin SDK lançar um erro, e aquele
          usuário mantém as declarações que tinha.
        </li>
      </ul>

      <h2 id="cloud-function">3. Deixar os administradores do seu app definirem declarações com uma Cloud Function</h2>

      <p>
        Quando os papéis fazem parte do seu app, por exemplo em uma tela de administração em que se nomeiam
        moderadores, o Admin SDK precisa rodar em um servidor que você controla. Uma Cloud Function chamável é o lugar
        mais comum para isso. A função abaixo permite que um usuário cujo token já diz <code>admin: true</code> defina
        declarações em outro usuário. Implantar funções exige o plano Blaze.
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>Implante-a com <code>firebase deploy --only functions</code> e depois chame-a pelo app:</p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        Alguém precisa ser o primeiro administrador. Dê a essa única conta a declaração <code>admin</code> com o método
        1 ou 2.
      </p>

      <h2 id="use-claims">Quando as novas declarações passam a valer, e como usá-las</h2>

      <p>
        As declarações ficam no token de ID, que o Firebase atualiza mais ou menos uma vez por hora. Um usuário vê as
        novas declarações na próxima atualização ou no próximo login. Para obtê-las na hora, o app pode chamar{' '}
        <code>getIdToken(true)</code> no usuário conectado e depois lê-las com <code>getIdTokenResult()</code>. As
        regras de segurança as leem em <code>request.auth.token</code>:
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          As declarações servem para controlar o acesso, não para guardar dados de perfil. Elas vão junto em cada
          solicitação, e o Firebase as limita a 1.000 bytes.
        </li>
        <li>
          O usuário pode ler as próprias declarações decodificando o token dele, então não coloque segredos nelas.
        </li>
        <li>
          Para ter as declarações de todos os usuários em um único arquivo, exporte os usuários. O{' '}
          <Link href={guidePath('export-firebase-auth-users')}>guia para exportar usuários do Firebase Auth</Link>{' '}
          mostra três formas.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'É possível definir declarações personalizadas no Console do Firebase?',
    answer:
      'Não só com o console. Authentication > Usuários (Users) não tem campo para declarações personalizadas e não as mostra. Elas são definidas com o Admin SDK, a partir de um script, de um servidor ou de uma Cloud Function, ou com uma extensão do navegador como o Firexport, que adiciona Editar usuário à guia Usuários (Users).',
  },
  {
    question: 'Como vejo as declarações personalizadas de um usuário?',
    answer:
      'O console não as mostra. Com o Admin SDK, getUser(uid) as retorna como customClaims. No app, getIdTokenResult() as retorna como claims para o usuário conectado. O Firexport as mostra no cartão de informações de cada linha em Authentication > Usuários (Users).',
  },
  {
    question: 'Por que meu app não vê as novas declarações personalizadas?',
    answer:
      'As declarações são lidas do token de ID, e o token atual do usuário foi emitido antes de você defini-las. O Firebase o atualiza em até uma hora, e um novo login gera um token novo. Para obtê-las na hora, chame getIdToken(true) no usuário conectado.',
  },
  {
    question: 'O setCustomUserClaims substitui as declarações existentes?',
    answer:
      'Sim. Ele define as declarações do usuário exatamente como o objeto que você passa, então qualquer declaração que não esteja nele é removida. Leia as declarações atuais com getUser() e mescle sua alteração nelas, como faz o script acima. Passar null remove todas elas.',
  },
  {
    question: 'Qual pode ser o tamanho das declarações personalizadas do Firebase?',
    answer:
      'No máximo 1.000 bytes para todas as declarações de um usuário juntas, em JSON. Os nomes de nível superior que o Firebase usa para os próprios campos do token são reservados: acr, amr, at_hash, aud, auth_time, azp, cnf, c_hash, exp, firebase, iat, iss, jti, nbf, nonce e sub.',
  },
];
