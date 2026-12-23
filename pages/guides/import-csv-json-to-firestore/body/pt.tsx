import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como importar CSV e JSON para o Firestore</h1>

      <p className="lead">
        O Console do Firebase adiciona documentos do Firestore um de cada vez, com Adicionar documento (Add document),
        e não tem botão para carregar um arquivo. A importação do próprio Google, <code>gcloud firestore import</code>,
        só lê os arquivos de exportação do próprio Firestore, não CSV nem JSON. Há três formas de colocar um arquivo
        em uma coleção. Qual delas serve depende do tamanho do arquivo e de onde ele vem.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Um arquivo CSV ou JSON em uma coleção, agora',
            what: 'importe-o da visualização em painel (Panel view) do console com uma extensão do navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Um arquivo muito grande, uma tarefa agendada ou conversões do seu jeito',
            what: 'um script curto com o Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Um banco de dados inteiro de outro projeto ou de um backup',
            what: 'exportação e importação gerenciadas com gcloud (não lê CSV nem JSON).',
            anchor: 'gcloud-import',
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
              <th>3. Importação gerenciada com gcloud</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuração</th>
              <td>Instalar uma extensão do Chrome, conectar sua conta do Google</td>
              <td>Node.js e credenciais do Google Cloud</td>
              <td>Um bucket do Cloud Storage e o gcloud</td>
            </tr>
            <tr>
              <th scope="row">Lê</th>
              <td>CSV, JSON, JSON Lines ou texto colado</td>
              <td>CSV, JSON, JSON Lines (o que seu código ler)</td>
              <td>Só os arquivos de exportação do próprio Firestore</td>
            </tr>
            <tr>
              <th scope="row">Tipos de campo</th>
              <td>Escolhidos por campo, com uma prévia</td>
              <td>O que seu código converter</td>
              <td>Mantidos da exportação</td>
            </tr>
            <tr>
              <th scope="row">Documentos existentes</th>
              <td>Manter, substituir ou mesclar</td>
              <td>Criar, substituir ou mesclar</td>
              <td>Sobrescritos</td>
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

      <h2 id="firebase-console">1. Importar do Console do Firebase com o Firexport</h2>

      <p>
        O <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona um ícone de importação à visualização em painel (Panel view) do Firestore, na ponta direita da linha{' '}
        <strong>Adicionar documento (Add document)</strong> de cada coleção. Ele grava com uma conta do Google que
        você conecta, então não há chave de conta de serviço nem código para configurar.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Firestore Database</strong> &gt; <strong>Dados (Data)</strong> na{' '}
          <strong>visualização em painel (Panel view)</strong> e clique na coleção para a qual vai importar.
        </li>
        <li>
          Clique no ícone de importação na ponta direita da linha <strong>Adicionar documento (Add document)</strong>.
        </li>
        <li>
          Escolha ou solte um arquivo CSV, JSON ou JSON Lines, ou mude para <strong>Colar texto</strong> e clique em{' '}
          <strong>Ler</strong>.
        </li>
        <li>
          Confira o tipo de cada campo e de onde vêm os IDs dos documentos, e escolha o que acontece se um documento
          já existir.
        </li>
        <li>
          Na primeira vez, a janela pede que você clique em <strong>Conectar conta do Google</strong>: escolha a conta
          que pode gravar no projeto e permita o acesso na janela do Google. Depois clique em{' '}
          <strong>Importar</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="A visualização em painel do Firestore no Console do Firebase, com o ícone de importação que o Firexport adiciona no fim da linha Adicionar documento"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>O ícone de importação fica na ponta direita de Adicionar documento, na coleção que você quer preencher.</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="A janela de importação depois de ler um CSV: três documentos, oito campos e um tipo escolhido para cada campo"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Cada coluna vira um campo com um tipo sugerido. A coluna Document ID vira os IDs.</figcaption>
      </figure>

      <h3 id="field-types">Tipos de campo e IDs de documentos</h3>

      <ul>
        <li>
          As células de um CSV são texto, e o JSON não tem timestamps nem referências. Por isso o Firexport sugere um
          tipo para cada campo a partir dos valores dele: String, Inteiro, Número (double), Booleano, Carimbo de
          data/hora, Referência, Ponto geográfico ou Bytes (base64), ou Não importar. Ele só sugere um tipo quando
          todos os valores se encaixam nele, e você pode mudar qualquer um.
        </li>
        <li>
          Timestamps podem ser ISO 8601 (<code>2026-10-01T09:30:00Z</code>), <code>2026-10-01 09:30:00</code> no fuso
          horário do seu navegador ou milissegundos. Referências podem ser um caminho como <code>users/u1</code>.
          Valores dentro de mapas e arrays mantêm seus tipos JSON, então dados aninhados vão em JSON: uma coluna de CSV
          é sempre um campo de nível superior.
        </li>
        <li>
          Os IDs dos documentos vêm de uma coluna que você escolhe, das chaves de um objeto JSON, ou são novos IDs
          aleatórios. Uma coluna <code>Document ID</code> é escolhida automaticamente, então um arquivo que o Firexport
          exportou é importado como está. IDs escritos como caminhos, como <code>/users/u1</code>, usam o último
          segmento.
        </li>
        <li>
          Uma prévia mostra o primeiro documento como ele será gravado, com o tipo de cada valor. Linhas que não podem
          ser gravadas, como um valor que não corresponde ao seu tipo ou um ID repetido, são listadas e ficam de fora
          antes que qualquer coisa seja enviada.
        </li>
      </ul>

      <h3 id="existing-documents">Quando um documento já existe</h3>

      <p>
        <strong>Manter</strong>, o padrão, só cria documentos novos: linhas cujo ID já existe falham e são listadas.{' '}
        <strong>Substituir</strong> deixa o documento exatamente com os campos do arquivo.{' '}
        <strong>Mesclar</strong> grava os campos do arquivo, inclusive dentro de mapas, e mantém os outros campos do
        documento. Novos IDs aleatórios nunca coincidem com um documento existente.
      </p>

      <figure>
        <img
          src={importRun}
          alt="As três opções para documentos existentes, uma prévia do primeiro documento com seus tipos e o botão Importar 3 documentos"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>A janela diz para onde vão os documentos antes de você começar.</figcaption>
      </figure>

      <p>
        Cada documento é uma gravação do Firestore, cobrada do projeto. O Firexport envia até 500 gravações por
        segundo e tenta de novo as que falharam por um motivo temporário. Quando todas as linhas são gravadas, a janela
        se fecha com um aviso curto; se algumas falharem, ela as lista, oferece um relatório em CSV e pode retomar. As
        gravações usam as permissões da conta conectada, então as regras de segurança não se aplicam. Seu arquivo vai
        do seu navegador direto para o Google, e nunca para nós. Arquivos e texto colado podem ter até 100 MB.
      </p>

      <InstallCta slug={guide.slug}>
        Importe um arquivo CSV ou JSON para o Firestore direto do console, sem script nem chave de conta de serviço.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Importar com um script do Admin SDK</h2>

      <p>
        Para um arquivo com mais de 100 MB, uma importação que rode de forma agendada ou conversões do seu jeito, um
        script em Node.js com o Firebase Admin SDK grava as linhas por conta própria. O script abaixo lê um CSV com
        linha de cabeçalho, um array JSON, um objeto JSON com o ID do documento como chave ou JSON Lines, e grava um
        documento por linha. Ele precisa de uma conta que possa gravar no Firestore: um Proprietário ou Editor do
        projeto, ou o papel Usuário do Cloud Datastore.
      </p>

      <ol>
        <li>
          Instale o SDK e um parser de CSV: <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          Faça login para obter credenciais locais: <code>gcloud auth application-default login</code>. Em um
          servidor, aponte <code>GOOGLE_APPLICATION_CREDENTIALS</code> para uma chave de conta de serviço.
        </li>
        <li>
          Salve o script abaixo como <code>import-to-firestore.mjs</code>, substitua <code>your-project-id</code>,
          defina <code>TYPES</code> com os seus campos e execute{' '}
          <code>node import-to-firestore.mjs orders.csv orders</code>.
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          As células de um CSV são texto: o script converte só os campos listados em <code>TYPES</code> e mantém o
          resto como strings. Uma célula vazia vira um campo ausente. Valores JSON mantêm seus tipos, e mapas e arrays
          são gravados como estão, exceto um array diretamente dentro de outro array, que o Firestore rejeita.
        </li>
        <li>
          Todas as linhas são convertidas antes de qualquer gravação, então um valor inválido interrompe o script
          indicando a linha e o campo, em vez de deixar uma importação pela metade.
        </li>
        <li>
          Com <code>MODE</code> definido como <code>&apos;create&apos;</code>, os documentos existentes ficam como
          estão e suas linhas são listadas como falhas. <code>&apos;set&apos;</code> os substitui e{' '}
          <code>&apos;merge&apos;</code> adiciona os campos do arquivo. Linhas sem ID recebem um novo ID aleatório a
          cada execução, então executar o script duas vezes as duplica.
        </li>
        <li>
          O <code>BulkWriter</code> agrupa as gravações em lotes, começa com 500 por segundo e acelera conforme a regra
          500/50/5 do Firestore permite, e tenta de novo as gravações que falharam por um motivo temporário. A coleção
          pode ser o caminho de uma subcoleção, como <code>users/u1/orders</code>. Como o método 1, ele ignora as
          regras de segurança, e cada documento é uma gravação.
        </li>
      </ul>

      <h2 id="gcloud-import">3. Copiar um banco de dados inteiro com a importação gerenciada do gcloud</h2>

      <p>
        O <code>gcloud firestore import</code>, também disponível na página Importar/Exportar do Firestore no console
        do Google Cloud, é a importação gerenciada do Firestore. Ele só lê o que o <code>gcloud firestore export</code>{' '}
        gravou em um bucket do Cloud Storage, no formato próprio do Firestore, não CSV nem JSON. Use-o para restaurar
        um backup, ou para copiar coleções de um projeto ou banco de dados para outro com os tipos intactos.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>O faturamento precisa estar ativado (plano Blaze). A importação é uma gravação por documento.</li>
        <li>
          Uma importação sobrescreve os documentos com o mesmo ID e deixa os outros documentos como estão. Ela não
          aciona o Cloud Functions.
        </li>
        <li>
          Sua conta precisa do papel Proprietário, Proprietário do Cloud Datastore ou Administrador de importação e
          exportação do Cloud Datastore. Para importar do bucket de outro projeto, o agente de serviço do Firestore do
          projeto de destino,{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code>, precisa de acesso a esse
          bucket.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'O Console do Firebase consegue importar um arquivo CSV ou JSON para o Firestore?',
    answer:
      'Não. A guia Dados (Data) do Firestore adiciona documentos um de cada vez com Adicionar documento (Add document), e o gcloud firestore import só lê os arquivos de exportação do próprio Firestore. Para carregar um arquivo CSV ou JSON, é preciso um script do Admin SDK ou uma extensão do navegador, como o Firexport, que adicione uma importação ao console.',
  },
  {
    question: 'Como importo um arquivo JSON para o Firestore?',
    answer:
      'Use um array JSON de objetos, um por documento, ou um objeto com o ID do documento como chave. No Firexport, clique no ícone de importação na linha Adicionar documento (Add document) da coleção e escolha o arquivo; mapas e arrays mantêm seus tipos JSON. Com o Admin SDK, leia o arquivo e grave cada objeto com o BulkWriter, como no script acima.',
  },
  {
    question: 'Como timestamps e referências são importados?',
    answer:
      'CSV e JSON não carregam os tipos do Firestore, então um timestamp em um arquivo é só texto até que algo o converta. O Firexport o converte quando você define o tipo do campo como Carimbo de data/hora, Referência ou Ponto geográfico. Em um script, converta você mesmo, por exemplo com Timestamp.fromDate(new Date(value)) ou db.doc(path).',
  },
  {
    question: 'As regras de segurança se aplicam a uma importação?',
    answer:
      'Não. A importação do Firexport, o Admin SDK e o gcloud gravam todos com as permissões do IAM de uma conta, e as regras de segurança só se aplicam aos SDKs de cliente. Confira os dados, e a conta, antes de importar.',
  },
  {
    question: 'Quanto custa importar para o Firestore?',
    answer:
      'Cada documento importado é uma gravação, seja qual for o método. No plano Spark gratuito, isso sai das 20.000 gravações por dia, e as gravações além disso falham até a cota ser renovada. No Blaze, as gravações além do nível gratuito são cobradas pela tarifa do local do seu banco de dados.',
  },
];
