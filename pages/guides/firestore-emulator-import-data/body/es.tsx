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

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo importar datos de producción de Firestore al emulador</h1>

      <p className="lead">
        El emulador de Firestore arranca vacío y lo olvida todo cuando se detiene. La documentación de Firebase explica
        cómo guardar y cargar los datos del propio emulador, no cómo cargar datos de producción. Hay tres formas. Carga
        los datos una vez, guárdalos en una carpeta y el emulador arrancará con ellos cada vez.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Una muestra de una colección, con cualquier plan',
            what: 'expórtala a JSON desde la consola con una extensión del navegador y escríbela en el emulador con un script corto.',
            anchor: 'firexport-json',
            method: 'Método 1',
          },
          {
            when: 'Colecciones con sus subcolecciones, con todos los tipos exactos',
            what: 'un script del Admin SDK que lee producción y escribe en el emulador.',
            anchor: 'admin-sdk-copy',
            method: 'Método 2',
          },
          {
            when: 'La base de datos entera, con el plan Blaze',
            what: 'una exportación administrada, descargada y cargada con --import.',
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
              <th>1. JSON de Firexport + script de carga</th>
              <th>2. Copia con el Admin SDK</th>
              <th>3. Exportación administrada + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Qué obtienes</th>
              <td>Los resultados de una consulta</td>
              <td>Las colecciones que indiques, con subcolecciones</td>
              <td>La base de datos entera</td>
            </tr>
            <tr>
              <th scope="row">Tipos de campo</th>
              <td>Números, mapas y arreglos se conservan; el script convierte marcas de tiempo, geopuntos y referencias</td>
              <td>Se conservan todos</td>
              <td>Se conservan todos</td>
            </tr>
            <tr>
              <th scope="row">Facturación habilitada</th>
              <td>No hace falta</td>
              <td>No hace falta</td>
              <td>Obligatoria (plan Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Lecturas facturadas</th>
              <td>Aproximadamente una por documento de los resultados</td>
              <td>Dos por documento (lo lee y lista sus subcolecciones)</td>
              <td>Una por documento, más el almacenamiento del bucket</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Los tres necesitan Firebase CLI y Java 21 o posterior: firebase-tools 15 se detiene con “firebase-tools no longer
        supports Java version before 21”. Escribir en el emulador no cuesta nada; leer producción, sí.
      </p>

      <h2 id="firexport-json">1. Exportar JSON con Firexport y luego cargarlo en el emulador</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega un botón Exportar al compilador de consultas (Query builder) de Firestore en Firebase console. Exporta una
        muestra de producción como JSON y luego un script corto del Admin SDK la escribe en el emulador. Nada requiere
        facturación ni una clave de cuenta de servicio. Firexport es gratis en un proyecto, el proyecto activo, y
        funciona en todos los proyectos con Pro.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Firestore Database</strong>, cambia a{' '}
          <strong>compilador de consultas (Query builder)</strong>, elige la colección, agrega un límite o filtros para la
          muestra que quieras y haz clic en <strong>Ejecutar (Run)</strong>.
        </li>
        <li>
          Abre el menú <strong>⋮</strong> junto a <strong>Exportar</strong> y elige <strong>Exportar a JSON</strong>.
        </li>
        <li>
          Inicia el emulador: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Ejecuta <code>npm install firebase-admin</code>, guarda el script de abajo como <code>seed-emulator.mjs</code>,
          cambia <code>your-project-id</code> por el ID de proyecto del emulador, ajusta <code>TYPES</code> a tus campos y
          ejecuta <code>node seed-emulator.mjs orders.json orders</code>.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="El compilador de consultas de Firestore en Firebase console, con el botón Exportar que Firexport agrega encima de los resultados"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Exportar a JSON está en el menú ⋮ junto al botón Exportar.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          El script define <code>FIRESTORE_EMULATOR_HOST</code> antes de crear el cliente, así que solo escribe en el
          emulador. Allí las escrituras del Admin SDK tampoco pasan por las reglas de seguridad, y una segunda ejecución
          sobrescribe los mismos ID.
        </li>
        <li>
          JSON conserva números, booleanos, null, mapas y arreglos. Las marcas de tiempo, los geopuntos y las referencias
          llegan como texto: pon esos campos en <code>TYPES</code> (<code>settings.updatedAt</code> entra en un mapa) o se
          quedan como cadenas.
        </li>
        <li>
          Firexport escribe esos valores completos: marcas de tiempo ISO 8601, rutas de referencia completas y
          geopuntos como latitud y longitud.
        </li>
        <li>
          Para una subcolección, consúltala como grupo de colecciones y activa{' '}
          <strong>Incluir la ruta del documento</strong> en la <strong>Configuración</strong> del menú. Así cada fila
          tiene un <code>Document Path</code>, y el script escribe cada documento en esa ruta, por lo que se puede omitir
          el argumento de la colección.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        Exporta una muestra de producción como JSON desde la consola y luego cárgala en el emulador.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Copiar desde producción con un script del Admin SDK</h2>

      <p>
        Este script lee de producción las colecciones que indiques, con tus propias credenciales, y escribe cada
        documento en la misma ruta del emulador, subcolecciones incluidas. Los valores conservan sus tipos de Firestore:
        marcas de tiempo, geopuntos, bytes y referencias. Tu cuenta necesita acceso de lectura: Propietario, Editor o
        Visualizador de Cloud Datastore.
      </p>

      <ol>
        <li>
          Instala el SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Inicia sesión para obtener credenciales locales: <code>gcloud auth application-default login</code>
        </li>
        <li>
          Inicia el emulador con el mismo ID de proyecto: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Guarda el script como <code>copy-to-emulator.mjs</code>, ajusta <code>PROJECT_ID</code> y ejecuta{' '}
          <code>node copy-to-emulator.mjs users orders</code> en una terminal sin <code>FIRESTORE_EMULATOR_HOST</code>.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Necesita dos apps porque <code>FIRESTORE_EMULATOR_HOST</code> manda todos los clientes del Admin SDK al
          emulador, incluido el de producción. Por eso se niega a ejecutarse con la variable definida y apunta solo su
          segundo cliente a <code>127.0.0.1:8080</code>.
        </li>
        <li>
          <code>LIMIT</code> pone un tope a cada colección, en todos los niveles. Cada documento es una lectura
          facturada, y listar sus subcolecciones es una más.
        </li>
        <li>
          Un documento que no existe por sí mismo pero tiene subcolecciones (la consola muestra su ID en cursiva) se
          omite, junto con lo que hay debajo.
        </li>
        <li>
          Para que los nombres y correos de usuarios reales no lleguen a tu equipo, cámbialos antes de escribir, por
          ejemplo <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>.
        </li>
      </ul>

      <h2 id="managed-export">3. Cargar una exportación administrada con --import</h2>

      <p>
        El emulador guarda sus datos en el mismo formato que la exportación administrada de Firestore, y{' '}
        <code>--import</code> también lee una exportación administrada: descárgala y pasa su carpeta. Necesita la
        facturación habilitada (el plan Blaze), un bucket de Cloud Storage y el rol Propietario, o Administrador de
        importación y exportación de Cloud Datastore junto con Administrador de almacenamiento.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Pasa la carpeta que contiene el archivo <code>.overall_export_metadata</code>, y mantén los dos con el mismo
          nombre (<code>prod-export/prod-export.overall_export_metadata</code>). La CLI dice “Detected non-emulator
          Firestore export”. Algunas respuestas antiguas escriben un <code>firebase-export-metadata.json</code> para
          esto; no hace falta.
        </li>
        <li>
          Los documentos importados aparecen bajo el ID de proyecto con el que se ejecute el emulador, así que no tiene
          que coincidir con el de producción.
        </li>
        <li>
          La exportación se factura como una lectura por documento. Bórrala del bucket después para que deje de costar
          almacenamiento.
        </li>
      </ul>

      <h2 id="keep-data">Conservar los datos entre ejecuciones</h2>

      <p>
        Una vez cargados los datos, guárdalos en una carpeta y arranca desde esa carpeta a partir de entonces. Contiene
        la exportación propia del emulador, así que <code>--import</code> la lee directamente.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> solo escribe cuando el emulador se cierra correctamente. Si se mata el proceso,
          se pierden los cambios desde el inicio.
        </li>
        <li>
          Haz commit de la carpeta para dar los mismos datos al equipo y a CI, o agrégala a <code>.gitignore</code> si
          contiene datos de usuarios reales.
        </li>
        <li>
          Si producción usa la edición Enterprise de Firestore, pon{' '}
          <code>&quot;edition&quot;: &quot;enterprise&quot;</code> bajo <code>firestore</code> en{' '}
          <code>firebase.json</code>. El registro del emulador indica con qué edición arrancó; una versión anterior de
          Firebase CLI, como la 15.12, ignora este ajuste.
        </li>
      </ul>

      <h2 id="not-showing">Cuando la UI del emulador no muestra datos</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Lo que ves</th>
              <th>Por qué</th>
              <th>Solución</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>El script dice que escribió los documentos, pero la UI está vacía</td>
              <td>El emulador guarda los datos escritos por ID de proyecto, y el script usó otro</td>
              <td>
                Usa el ID con el que arrancó el emulador (<code>firebase use</code> o <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>Los documentos fueron a producción</td>
              <td>
                <code>FIRESTORE_EMULATOR_HOST</code> no estaba definida cuando se creó el cliente
              </td>
              <td>
                Defínela como <code>127.0.0.1:8080</code> antes de <code>getFirestore()</code>, como hace el script de
                carga
              </td>
            </tr>
            <tr>
              <td>Una base de datos con nombre parece vacía</td>
              <td>La UI abre la base de datos predeterminada</td>
              <td>
                Ve a <code>localhost:4000/firestore/DATABASE_ID/data</code>
              </td>
            </tr>
            <tr>
              <td>Los datos desaparecen después de reiniciar</td>
              <td>El emulador guarda los datos solo en memoria</td>
              <td>
                Inícialo con <code>--import=./seed --export-on-exit</code>
              </td>
            </tr>
            <tr>
              <td>Tu app sigue mostrando datos antiguos</td>
              <td>La caché sin conexión del SDK de cliente</td>
              <td>Desactiva la persistencia mientras uses el emulador</td>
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
    question: '¿Puede firebase emulators:start --import leer una exportación de gcloud firestore export?',
    answer:
      'Sí, una vez que está en tu disco. Descarga la carpeta de la exportación con gcloud storage cp y pásala a --import: Firebase CLI encuentra dentro el archivo .overall_export_metadata y la carga. Mantén la carpeta y ese archivo con el nombre de la exportación.',
  },
  {
    question: '¿Puedo cargar datos de producción en el emulador sin el plan Blaze?',
    answer:
      'Sí. La exportación administrada necesita facturación, pero otras dos formas no: un script del Admin SDK que lee producción y escribe en el emulador, o una exportación JSON desde la consola (con Firexport, por ejemplo) que un script de carga escribe en el emulador. Ambas leen documentos de producción, que se descuentan de las 50.000 lecturas gratuitas diarias.',
  },
  {
    question: '¿Cómo conservo los datos del emulador de Firestore entre reinicios?',
    answer:
      'Inícialo con firebase emulators:start --import=./seed --export-on-exit. Carga la carpeta al arrancar y vuelve a escribir los datos en ella cuando lo detienes con Ctrl+C. firebase emulators:export ./seed guarda un emulador en ejecución en cualquier momento.',
  },
  {
    question: '¿Por qué la UI del emulador no muestra los datos que cargué?',
    answer:
      'Normalmente por el ID de proyecto. El emulador guarda los datos escritos con los SDK por ID de proyecto, y la UI muestra los del proyecto con el que arrancó el emulador. Inicializa el Admin SDK con ese mismo ID. Si, en cambio, los documentos fueron a producción, FIRESTORE_EMULATOR_HOST no estaba definida antes de crear el cliente.',
  },
  {
    question: '¿Se aplican las reglas de seguridad al cargar datos en el emulador?',
    answer:
      'No. El Admin SDK se conecta al emulador como administrador, así que la carga funciona con cualquier regla. Las solicitudes de tu app a través de los SDK de cliente se siguen comprobando contra firestore.rules.',
  },
];
