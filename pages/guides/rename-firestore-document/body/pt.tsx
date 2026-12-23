import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como renomear um documento do Firestore (alterar o ID)</h1>

      <p className="lead">
        O Firestore não consegue renomear um documento. O ID de um documento faz parte do caminho dele, e nem o Console
        do Firebase nem os SDKs têm como alterá-lo. Renomear significa recriar o documento com o novo ID e excluir o
        antigo, junto com tudo o que há nas subcoleções dele, que a exclusão de um documento não alcança. Há três formas
        de fazer isso. Qual delas serve depende de quanta coisa há abaixo do documento.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Um documento, com as subcoleções dele, agora',
            what: 'altere o ID na visualização em painel (Panel view) do console com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Mais de 250 documentos abaixo dele, ou muitos documentos para renomear',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Um documento pequeno, sem subcoleções, e nada para instalar',
            what: 'copie-o à mão no console.',
            anchor: 'by-hand',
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
              <th>3. À mão no console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome, conectar sua conta do Google</td>
              <td>Node.js e credenciais do Google Cloud</td>
              <td>Nenhuma</td>
            </tr>
            <tr>
              <th scope="row">Subcoleções</th>
              <td>Movidas, em todos os níveis</td>
              <td>Movidas, em todos os níveis</td>
              <td>Ficam para trás</td>
            </tr>
            <tr>
              <th scope="row">Valores dos campos</th>
              <td>Mantidos exatamente</td>
              <td>Mantidos, exceto um double como 2.0, que vira inteiro</td>
              <td>Digitados de novo</td>
            </tr>
            <tr>
              <th scope="row">Tudo ou nada</th>
              <td>Sim, uma gravação</td>
              <td>Sim, em um lote (até 10 MiB)</td>
              <td>Não</td>
            </tr>
            <tr>
              <th scope="row">Tamanho</th>
              <td>Até 250 documentos</td>
              <td>Sem limite</td>
              <td>Poucos campos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Alterar o ID no Console do Firebase com o Firexport</h2>

      <p>
        O <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona <strong>Alterar ID do documento</strong> ao menu ⋮ de cada documento na visualização em painel (Panel
        view) do Firestore. Ele move o documento e tudo o que há nas subcoleções dele para o novo ID em uma única
        gravação, então ou tudo acontece, ou nada. Ele grava com uma conta do Google que você conecta, então não há
        chave de conta de serviço nem código para configurar.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Firestore Database</strong> &gt; <strong>Dados (Data)</strong> na{' '}
          <strong>visualização em painel (Panel view)</strong> e clique na coleção que contém o documento.
        </li>
        <li>
          Passe o mouse sobre o documento na lista e clique no ⋮ que aparece à esquerda do ID dele, depois em{' '}
          <strong>Alterar ID do documento</strong>.
        </li>
        <li>
          Na primeira vez, a janela pede que você clique em <strong>Conectar conta do Google</strong>: escolha a conta
          com que você entrou no console e permita o acesso na janela do Google.
        </li>
        <li>
          Digite o <strong>Novo ID do documento</strong> e clique em <strong>Alterar ID</strong>. Um documento sem
          subcoleções é movido na hora.
        </li>
        <li>
          Se ele tiver subcoleções, o Firexport as lê primeiro e mostra quantos documentos serão movidos, quantas
          gravações isso exige e quantas leituras foram feitas para verificar. Clique em <strong>Mover</strong>. Depois,
          o console abre o documento no novo ID.
        </li>
      </ol>

      <h3 id="what-firexport-checks">O que impede a movimentação</h3>

      <ul>
        <li>
          Um documento que já existe no novo ID, ou abaixo dele. O Firexport nunca sobrescreve: a gravação é recusada e
          nada muda.
        </li>
        <li>
          Uma alteração em qualquer um dos documentos depois que o Firexport os leu. Do contrário, o conteúdo antigo
          iria parar no novo ID enquanto o conteúdo novo seria excluído; por isso nada é gravado e você pode tentar de
          novo.
        </li>
        <li>
          Mais de 250 documentos, ou mais do que cabe em uma gravação (10 MiB). O Firexport para antes de gravar
          qualquer coisa; use o método 2.
        </li>
        <li>
          Um ID que o Firestore não permite: um que contenha <code>/</code>, que seja apenas <code>.</code> ou{' '}
          <code>..</code>, que comece e termine com <code>__</code>, ou que tenha mais de 1.500 bytes. Espaços no
          início ou no fim fazem parte do ID, então a caixa os mantém.
        </li>
      </ul>

      <p>
        Cada campo mantém exatamente o valor e o tipo, porque o Firexport grava o que leu do Firestore, e não o que o
        console mostra. As gravações usam as permissões da conta conectada, então as regras de segurança não se
        aplicam. Os documentos vão do seu navegador direto para o Google, e nunca para nós. A função Alterar ID do
        documento é gratuita em um projeto, o projeto ativo, e em todos com o Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Altere o ID de um documento do Firestore no console, com as subcoleções, em uma única gravação.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mover o documento com um script do Admin SDK</h2>

      <p>
        Para um documento com mais de 250 documentos abaixo dele, ou para renomear muitos documentos, um script em
        Node.js com o Firebase Admin SDK faz a mesma movimentação. O script abaixo lê o documento e todas as
        subcoleções abaixo dele, depois cria cada documento no novo caminho e exclui os antigos. O novo caminho também
        pode ficar em outra coleção, então o mesmo script serve para mover um documento. Ele precisa de uma conta que
        possa gravar no Firestore: um Proprietário ou Editor do projeto, ou o papel Usuário do Cloud Datastore.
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
          Salve o script abaixo como <code>rename-document.mjs</code>, substitua <code>your-project-id</code> e execute{' '}
          <code>node rename-document.mjs users/alice users/alice-smith</code>.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> também retorna um lugar que tem subcoleções mas nenhum campo próprio (os IDs em
          itálico no console), então o script chega aos documentos abaixo dele. O lugar em si não é copiado: ele aparece
          no novo caminho assim que as subcoleções dele aparecem lá.
        </li>
        <li>
          Com <code>ONE_BATCH</code> ativado, todas as criações e exclusões vão em um único lote. Se já existir um
          documento no novo caminho, ou se algum mudou depois que o script o leu, o Firestore rejeita o lote e nada é
          gravado.
        </li>
        <li>
          Um lote comporta até 10 MiB. Para uma árvore maior, defina <code>ONE_BATCH</code> como <code>false</code>: o
          script copia tudo com o <code>BulkWriter</code> e só exclui os documentos antigos se todas as cópias forem
          gravadas. Isso não é tudo ou nada, então não grave nesses documentos enquanto ele roda.
        </li>
        <li>
          Como o método 1, ele ignora as regras de segurança. Timestamps, referências, geopoints e bytes mantêm seus
          tipos, e <code>useBigInt</code> mantém exatos os inteiros além de 2<sup>53</sup>. Uma coisa o Admin SDK não
          consegue manter: um double sem parte fracionária, como <code>2.0</code>, é lido como um número simples e
          gravado de volta como o inteiro <code>2</code>.
        </li>
      </ul>

      <h2 id="by-hand">3. Copiar o documento à mão no console</h2>

      <p>
        Para um documento com poucos campos e sem subcoleções, o console basta. São duas gravações que não estão ligadas
        entre si, e você digita cada valor de novo.
      </p>

      <ol>
        <li>Abra o documento e anote o nome, o tipo e o valor de cada campo.</li>
        <li>
          Na mesma coleção, clique em <strong>Adicionar documento (Add document)</strong>, digite o novo ID em{' '}
          <strong>ID do documento (Document ID)</strong> e adicione os mesmos campos com os mesmos tipos. Clique em{' '}
          <strong>Salvar (Save)</strong>.
        </li>
        <li>
          Confira o novo documento, depois abra o menu ⋮ do antigo e clique em{' '}
          <strong>Excluir documento (Delete document)</strong>.
        </li>
      </ol>

      <p>
        Preste atenção aos tipos: um número digitado em um campo do tipo string continua sendo string, e um timestamp
        precisa ser inserido de novo com o tipo timestamp. As subcoleções não vêm junto. Cada uma teria de ser copiada
        do mesmo jeito, um documento por vez.
      </p>

      <h2 id="what-changes">O que um novo ID muda</h2>

      <p>Seja qual for a forma de mover, o documento no novo ID é um documento novo. Algumas coisas decorrem disso.</p>

      <ul>
        <li>
          <strong>Data de criação.</strong> Cada documento movido ganha novas datas de criação e de atualização.
        </li>
        <li>
          <strong>Referências.</strong> Campos de referência em outros documentos continuam apontando para o caminho
          antigo, assim como IDs guardados como strings, por exemplo um <code>ownerId</code>. Atualize-os você mesmo.
        </li>
        <li>
          <strong>Cloud Functions e listeners.</strong> Cada documento movido dispara os gatilhos de criação e de
          exclusão, e os apps que escutam a coleção veem um documento removido e outro adicionado.
        </li>
        <li>
          <strong>Custo.</strong> Cada documento movido conta na fatura como uma gravação e uma exclusão, mais as
          leituras para encontrá-lo e lê-lo.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'É possível renomear um documento no Firestore?',
    answer:
      'Não diretamente. O Firestore não tem uma operação de renomear, e o ID de um documento não pode mudar depois que ele é criado. Para renomear um documento, crie outro com o novo ID e os mesmos dados e depois exclua o antigo. A função Alterar ID do documento do Firexport e o script do Admin SDK acima fazem as duas coisas em uma única gravação.',
  },
  {
    question: 'Renomear um documento move as subcoleções dele?',
    answer:
      'Só se você as mover também. As subcoleções pertencem ao caminho do documento, não aos dados dele, então copiar os campos as deixa para trás, e excluir o documento antigo também não as exclui. O Firexport e o script acima movem todas as subcoleções, em todos os níveis, junto com o documento.',
  },
  {
    question: 'Posso renomear uma coleção no Firestore?',
    answer:
      'Não. Uma coleção só existe por meio dos documentos que ela contém, então renomear uma coleção significa mover cada documento para o novo nome de coleção. Nem o console nem o Firexport fazem isso em uma só etapa; um script que execute a movimentação acima para cada documento, sim.',
  },
  {
    question: 'O que acontece com as referências ao documento antigo?',
    answer:
      'Elas continuam apontando para o caminho antigo, que deixa de existir depois da movimentação. O Firestore não atualiza campos de referência nem IDs guardados em outros documentos, então encontre-os e atualize-os depois de renomear.',
  },
  {
    question: 'Quanto custa renomear um documento do Firestore?',
    answer:
      'Cada documento movido é uma gravação e uma exclusão, mais as leituras para encontrar o documento e as subcoleções dele. O Firexport mostra o número antes de você clicar em Mover. No plano Spark gratuito, isso sai das 20.000 gravações e 20.000 exclusões por dia.',
  },
];
