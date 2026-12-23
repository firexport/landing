import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// Brazilian Portuguese. Console controls are named in Portuguese with the English name in parentheses (the console's
// language follows the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Como importar dados de produção do Firestore para o emulador</h1>

      <p className="lead">
        O emulador do Firestore começa vazio e esquece tudo quando é encerrado. A documentação do Firebase explica como
        salvar e carregar os dados do próprio emulador, não como colocar dados de produção nele. Há três formas.
        Carregue os dados uma vez, salve-os em uma pasta, e o emulador começa com eles toda vez.
      </p>

      <Updated date={guide.updated}>O Firexport, a extensão do método 1, é nosso. Os métodos 2 e 3 não precisam dele.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Uma amostra de uma coleção, em qualquer plano',
            what: 'exporte-a para JSON pelo console com uma extensão do navegador e grave-a no emulador com um script curto.',
            anchor: 'firexport-json',
            method: 'Método 1',
          },
          {
            when: 'Coleções com suas subcoleções, com todos os tipos exatos',
            what: 'um script do Admin SDK que lê a produção e grava no emulador.',
            anchor: 'admin-sdk-copy',
            method: 'Método 2',
          },
          {
            when: 'O banco de dados inteiro, no plano Blaze',
            what: 'uma exportação gerenciada, baixada e carregada com --import.',
            anchor: 'managed-export',
            method: 'Método 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. JSON do Firexport + script de carga</th>
              <th>2. Cópia com o Admin SDK</th>
              <th>3. Exportação gerenciada + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">O que você obtém</th>
              <td>Os resultados de uma consulta</td>
              <td>As coleções que você indicar, com subcoleções</td>
              <td>O banco de dados inteiro</td>
            </tr>
            <tr>
              <th scope="row">Tipos de campo</th>
              <td>Números, mapas e arrays mantidos; timestamps, geopoints e referências convertidos pelo script</td>
              <td>Todos mantidos</td>
              <td>Todos mantidos</td>
            </tr>
            <tr>
              <th scope="row">Faturamento ativado</th>
              <td>Não precisa</td>
              <td>Não precisa</td>
              <td>Obrigatório (plano Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Leituras cobradas</th>
              <td>Cerca de uma por documento dos resultados</td>
              <td>Duas por documento (lê o documento e lista as subcoleções dele)</td>
              <td>Uma por documento, mais o armazenamento do bucket</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Os três precisam da Firebase CLI e do Java 21 ou posterior: o firebase-tools 15 falha com “firebase-tools no
        longer supports Java version before 21”. Gravar no emulador não custa nada; ler a produção, sim.
      </p>

      <h2 id="firexport-json">1. Exportar JSON com o Firexport e depois carregar no emulador</h2>

      <p>
        O <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> é uma extensão gratuita do Chrome que
        adiciona um botão Exportar ao criador de consultas (Query builder) do Firestore no Console do Firebase. Exporte
        uma amostra da produção como JSON, e um script curto do Admin SDK a grava no emulador. Nada precisa de
        faturamento nem de chave de conta de serviço. O Firexport é gratuito em um projeto, o projeto ativo, e funciona
        em todos os projetos com o Pro.
      </p>

      <ol>
        <li>
          Instale o <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport pela Chrome Web Store</a>.
        </li>
        <li>
          No Console do Firebase, abra <strong>Firestore Database</strong>, mude para{' '}
          <strong>criador de consultas (Query builder)</strong>, escolha a coleção, adicione um limite ou filtros para a
          amostra que quiser e clique em <strong>Executar (Run)</strong>.
        </li>
        <li>
          Abra o menu <strong>⋮</strong> ao lado de <strong>Exportar</strong> e escolha{' '}
          <strong>Exportar para JSON</strong>.
        </li>
        <li>
          Inicie o emulador: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Execute <code>npm install firebase-admin</code>, salve o script abaixo como <code>seed-emulator.mjs</code>,
          troque <code>your-project-id</code> pelo ID do projeto do emulador, defina <code>TYPES</code> com os seus
          campos e execute <code>node seed-emulator.mjs orders.json orders</code>.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="O criador de consultas do Firestore no Console do Firebase, com o botão Exportar que o Firexport adiciona acima dos resultados da consulta"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Exportar para JSON fica no menu ⋮ ao lado do botão Exportar.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          O script define <code>FIRESTORE_EMULATOR_HOST</code> antes de criar o cliente, então só grava no emulador. Lá
          as gravações do Admin SDK também ignoram as regras de segurança, e uma segunda execução sobrescreve os mesmos
          IDs.
        </li>
        <li>
          O JSON mantém números, booleanos, null, mapas e arrays. Timestamps, geopoints e referências chegam como texto:
          liste esses campos em <code>TYPES</code> (<code>settings.updatedAt</code> entra em um mapa), ou eles continuam
          como strings.
        </li>
        <li>
          O Firexport grava esses valores por completo: timestamps ISO 8601, caminhos de referência completos e
          geopoints como latitude e longitude.
        </li>
        <li>
          Para uma subcoleção, consulte-a como grupo de coleções e ative <strong>Incluir caminho do documento</strong>{' '}
          nas <strong>Configurações</strong> do menu. Cada linha passa a ter um <code>Document Path</code>, e o script
          grava cada documento nesse caminho, então o argumento da coleção pode ficar de fora.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        Exporte uma amostra da produção como JSON direto do console e depois carregue-a no emulador.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Copiar da produção com um script do Admin SDK</h2>

      <p>
        Este script lê da produção as coleções que você indicar, com as suas próprias credenciais, e grava cada
        documento no mesmo caminho no emulador, subcoleções incluídas. Os valores mantêm seus tipos do Firestore:
        timestamps, geopoints, bytes e referências. Sua conta precisa de acesso de leitura: Proprietário, Editor ou
        Leitor do Cloud Datastore.
      </p>

      <ol>
        <li>
          Instale o SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Faça login para obter credenciais locais: <code>gcloud auth application-default login</code>
        </li>
        <li>
          Inicie o emulador com o mesmo ID de projeto: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Salve o script como <code>copy-to-emulator.mjs</code>, defina <code>PROJECT_ID</code> e execute{' '}
          <code>node copy-to-emulator.mjs users orders</code> em um terminal sem <code>FIRESTORE_EMULATOR_HOST</code>.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Ele precisa de dois apps porque <code>FIRESTORE_EMULATOR_HOST</code> manda todo cliente do Admin SDK para o
          emulador, inclusive o de produção. Por isso ele se recusa a rodar com a variável definida e aponta só o
          segundo cliente para <code>127.0.0.1:8080</code>.
        </li>
        <li>
          O <code>LIMIT</code> põe um teto em cada coleção, em todos os níveis. Cada documento é uma leitura cobrada, e
          listar as subcoleções dele é mais uma.
        </li>
        <li>
          Um documento que não existe por si só, mas tem subcoleções (o console mostra o ID dele em itálico), é
          ignorado, junto com o que está abaixo dele.
        </li>
        <li>
          Para que nomes e e-mails de usuários reais não cheguem ao seu notebook, altere-os antes de gravar, por
          exemplo <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>.
        </li>
      </ul>

      <h2 id="managed-export">3. Carregar uma exportação gerenciada com --import</h2>

      <p>
        O emulador salva seus dados no mesmo formato da exportação gerenciada do Firestore, e o <code>--import</code>{' '}
        também lê uma exportação gerenciada: baixe-a e passe a pasta dela. Ela precisa do faturamento ativado (plano
        Blaze), de um bucket do Cloud Storage e do papel Proprietário, ou Administrador de importação e exportação do
        Cloud Datastore junto com Administrador do Storage.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Passe a pasta que contém o arquivo <code>.overall_export_metadata</code> e mantenha os dois com o mesmo nome
          (<code>prod-export/prod-export.overall_export_metadata</code>). A CLI diz “Detected non-emulator Firestore
          export”. Respostas mais antigas gravam um <code>firebase-export-metadata.json</code> para isso; não é
          necessário.
        </li>
        <li>
          Os documentos importados aparecem sob o ID de projeto com que o emulador estiver rodando, então ele não precisa
          ser igual ao da produção.
        </li>
        <li>
          A exportação é cobrada como uma leitura por documento. Apague-a do bucket depois, para que ela pare de custar
          armazenamento.
        </li>
      </ul>

      <h2 id="keep-data">Manter os dados entre execuções</h2>

      <p>
        Depois que os dados estiverem lá, salve-os em uma pasta e, daí em diante, inicie a partir dela. Ela guarda a
        exportação do próprio emulador, então o <code>--import</code> a lê diretamente.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          O <code>--export-on-exit</code> só grava quando o emulador é encerrado corretamente. Se o processo for morto,
          as alterações desde o início se perdem.
        </li>
        <li>
          Faça commit da pasta para dar os mesmos dados à equipe e à CI, ou adicione-a ao <code>.gitignore</code> se ela
          tiver dados de usuários reais.
        </li>
        <li>
          Se a produção usa a edição Enterprise do Firestore, defina{' '}
          <code>&quot;edition&quot;: &quot;enterprise&quot;</code> em <code>firestore</code> no{' '}
          <code>firebase.json</code>. O log do emulador informa em qual edição ele iniciou; uma Firebase CLI mais
          antiga, como a 15.12, ignora essa configuração.
        </li>
      </ul>

      <h2 id="not-showing">Quando a UI do emulador não mostra dados</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>O que você vê</th>
              <th>Por quê</th>
              <th>Correção</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>O script diz que gravou os documentos, mas a UI está vazia</td>
              <td>O emulador guarda os dados gravados por ID de projeto, e o script usou outro</td>
              <td>
                Use o ID com que o emulador foi iniciado (<code>firebase use</code> ou <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>Os documentos foram para a produção</td>
              <td>
                <code>FIRESTORE_EMULATOR_HOST</code> não estava definida quando o cliente foi criado
              </td>
              <td>
                Defina-a como <code>127.0.0.1:8080</code> antes de <code>getFirestore()</code>, como o script de carga
                faz
              </td>
            </tr>
            <tr>
              <td>Um banco de dados nomeado parece vazio</td>
              <td>A UI abre o banco de dados padrão</td>
              <td>
                Acesse <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>Os dados somem depois de reiniciar</td>
              <td>O emulador guarda os dados só na memória</td>
              <td>
                Inicie-o com <code>--import=./seed --export-on-exit</code>
              </td>
            </tr>
            <tr>
              <td>Seu app ainda mostra dados antigos</td>
              <td>O cache off-line do SDK de cliente</td>
              <td>Desative a persistência enquanto usa o emulador</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'O firebase emulators:start --import consegue ler uma exportação do gcloud firestore export?',
    answer:
      'Sim, depois que ela está no seu disco. Baixe a pasta da exportação com gcloud storage cp e passe-a para o --import: a Firebase CLI encontra o arquivo .overall_export_metadata dentro dela e a carrega. Mantenha a pasta e esse arquivo com o nome da exportação.',
  },
  {
    question: 'Posso carregar dados de produção no emulador sem o plano Blaze?',
    answer:
      'Sim. A exportação gerenciada precisa de faturamento, mas outras duas formas não: um script do Admin SDK que lê a produção e grava no emulador, ou uma exportação JSON pelo console (com o Firexport, por exemplo) que um script de carga grava no emulador. As duas leem documentos de produção, que saem das 50.000 leituras gratuitas por dia.',
  },
  {
    question: 'Como mantenho os dados do emulador do Firestore entre reinicializações?',
    answer:
      'Inicie-o com firebase emulators:start --import=./seed --export-on-exit. Ele carrega a pasta ao iniciar e grava os dados de volta nela quando você o interrompe com Ctrl+C. O firebase emulators:export ./seed salva um emulador em execução a qualquer momento.',
  },
  {
    question: 'Por que a UI do emulador não mostra os dados que eu carreguei?',
    answer:
      'Geralmente é o ID do projeto. O emulador guarda os dados gravados pelos SDKs por ID de projeto, e a UI mostra os do projeto com que o emulador foi iniciado. Inicialize o Admin SDK com esse mesmo ID. Se, em vez disso, os documentos foram para a produção, FIRESTORE_EMULATOR_HOST não estava definida antes de o cliente ser criado.',
  },
  {
    question: 'As regras de segurança se aplicam quando carrego dados no emulador?',
    answer:
      'Não. O Admin SDK se conecta ao emulador como administrador, então a carga funciona com quaisquer regras. As solicitações do seu app pelos SDKs de cliente continuam sendo verificadas pelo firestore.rules.',
  },
];
