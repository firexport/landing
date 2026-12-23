import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>Cómo exportar datos de Firestore a JSON</h1>

      <p className="lead">
        Realtime Database tiene un botón Exportar JSON en Firebase console. Firestore no. Hay tres formas prácticas de
        sacar documentos de Firestore como JSON, desde los resultados de una consulta hasta una colección entera con
        sus subcolecciones.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Los resultados de una consulta, ahora mismo',
            what: 'ejecútala en el compilador de consultas (Query builder) de la consola y expórtala con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Una colección con sus subcolecciones, o una exportación repetible',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Todos los documentos de una colección grande, o ya usas BigQuery',
            what: 'exportación administrada con gcloud y luego BigQuery a JSON.',
            anchor: 'gcloud-bigquery',
            method: 'Método 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Consola + extensión</th>
              <th>2. Script con Admin SDK</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome</td>
              <td>Node.js y credenciales de Google Cloud</td>
              <td>Bucket de Cloud Storage y conjunto de datos de BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Facturación habilitada</th>
              <td>No hace falta</td>
              <td>No hace falta</td>
              <td>Obligatoria (plan Blaze)</td>
            </tr>
            <tr>
              <th scope="row">Archivo</th>
              <td>Un arreglo JSON</td>
              <td>Un arreglo JSON</td>
              <td>JSON delimitado por saltos de línea, un documento por línea</td>
            </tr>
            <tr>
              <th scope="row">Subcolecciones</th>
              <td>Por separado, como consulta de grupo de colecciones</td>
              <td>Anidadas bajo cada documento (opcional)</td>
              <td>Por separado, una tabla por ID de colección</td>
            </tr>
            <tr>
              <th scope="row">Marcas de tiempo</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>Texto de marca de tiempo de BigQuery</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar desde Firebase console con Firexport</h2>

      <p>
        La página de Firestore en Firebase console tiene un <strong>compilador de consultas (Query builder)</strong>{' '}
        que ejecuta una consulta y muestra los resultados en una tabla, pero nada con qué descargarlos.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega un botón Exportar junto a esos resultados.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Firestore Database</strong> y cambia de{' '}
          <strong>vista de panel (Panel view)</strong> a <strong>compilador de consultas (Query builder)</strong>{' '}
          (arriba a la derecha de la pestaña Datos).
        </li>
        <li>
          Elige la colección en <strong>Alcance de la consulta (Query scope)</strong> y <strong>Ruta (Path)</strong>,
          agrega filtros o un límite si quieres, y haz clic en <strong>Ejecutar (Run)</strong>.
        </li>
        <li>
          Abre el menú <strong>⋮</strong> junto al botón <strong>Exportar</strong> y elige{' '}
          <strong>Exportar a JSON</strong>. Firexport recorre todas las páginas de resultados y descarga un solo
          archivo JSON. (El botón Exportar en sí guarda CSV.)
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
        <figcaption>El botón Exportar y su menú ⋮ están encima de los resultados del compilador de consultas.</figcaption>
      </figure>

      <p>
        El archivo es un arreglo JSON con un objeto por documento: una clave <code>Document ID</code> y luego los campos
        del documento. Los números, booleanos y null conservan sus tipos JSON, y los mapas y arreglos salen anidados,
        completos incluso donde la consola los corta con “…”. Las marcas de tiempo, los geopuntos y las referencias, que
        la consola solo muestra como texto, se restauran a partir de los datos que la consola ya cargó:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        No hay que configurar ninguna clave de cuenta de servicio ni facturación: funciona en la sesión de la consola
        en la que ya iniciaste sesión, y el archivo se crea en tu navegador. Funciona en Chrome y otros navegadores
        basados en Chromium. Firexport es gratis en un proyecto, el proyecto activo, y funciona en todos los proyectos
        con Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporta tu próxima consulta de Firestore como JSON desde la consola, sin scripts ni claves de cuenta de servicio.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exportar con un script del Admin SDK</h2>

      <p>
        Un script corto de Node.js con el Firebase Admin SDK puede exportar una colección entera, y puede entrar en las
        subcolecciones, cosa que ninguno de los otros métodos hace. Necesita una cuenta que pueda leer Firestore: un
        Propietario o Editor del proyecto, o el rol Visualizador de Cloud Datastore.
      </p>

      <ol>
        <li>
          Instala el SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Inicia sesión para obtener credenciales locales: <code>gcloud auth application-default login</code>. En un
          servidor, apunta <code>GOOGLE_APPLICATION_CREDENTIALS</code> a una clave de cuenta de servicio.
        </li>
        <li>
          Guarda el script de abajo como <code>export-to-json.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node export-to-json.mjs users</code>. Agrega <code>--subcollections</code> para incluir las
          subcolecciones de cada documento.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Con <code>--subcollections</code>, cada documento que tenga subcolecciones recibe una clave{' '}
          <code>__collections__</code> que las contiene, anidadas hasta donde lleguen. Encontrarlas cuesta una petición
          extra por documento, así que las colecciones grandes tardan más.
        </li>
        <li>
          Las subcolecciones bajo un documento que no existe por sí mismo (la consola muestra su ID en cursiva) no se
          alcanzan desde la colección padre. Expórtalas por grupo de colecciones.
        </li>
        <li>
          El script guarda todo en memoria antes de escribir el archivo. Para millones de documentos, usa el método 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exportar con gcloud y BigQuery</h2>

      <p>
        La exportación administrada de Firestore escribe una copia de seguridad en Cloud Storage en el formato propio
        de Firestore, no en JSON. BigQuery puede cargar ese formato y volver a escribirlo como JSON. Es la vía para
        colecciones grandes, pero necesita la facturación habilitada (el plan Blaze) y permiso para ejecutar
        exportaciones y escribir en el bucket. La{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=es-419" target="_blank" rel="noopener noreferrer">
          documentación de exportación e importación
        </a>{' '}
        de Google lista los roles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          El archivo es JSON delimitado por saltos de línea: un documento por línea, no un arreglo. Para convertirlo en
          un arreglo, ejecuta <code>jq -s . users.json &gt; users-array.json</code>.
        </li>
        <li>
          Los mapas y arreglos se mantienen anidados. Cada línea también tiene un objeto <code>__key__</code> de la
          exportación, que contiene el ID del documento.
        </li>
        <li>
          BigQuery escribe como máximo 1 GB por archivo. Para más, usa un comodín como{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code>.
        </li>
        <li>
          La exportación se factura como una lectura de documento por documento. Borra la carpeta de exportación
          cuando termines para que deje de ocupar Cloud Storage.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Puede Firebase console exportar datos de Firestore a JSON?',
    answer:
      'No. Realtime Database tiene Exportar JSON en el menú de su visor de datos, pero la pestaña Datos de Firestore no tiene descarga. La exportación administrada (la página Importar/Exportar de la consola de Google Cloud, o gcloud firestore export) escribe una copia de seguridad en el formato propio de Firestore en Cloud Storage, no JSON.',
  },
  {
    question: '¿Por qué la API REST de Firestore devuelve valores como {"stringValue": "..."}?',
    answer:
      'La API REST envuelve cada campo en su tipo: stringValue, integerValue, timestampValue, mapValue y demás. Es JSON, pero no con la forma de tus documentos. El Admin SDK (método 2) desenvuelve esos tipos por ti.',
  },
  {
    question: '¿Puedo importar el JSON de vuelta a Firestore?',
    answer:
      'No directamente. gcloud firestore import solo lee exportaciones administradas, y ninguno de estos archivos JSON lo es. Para cargar un archivo JSON, escríbelo de vuelta con un script (el BulkWriter del Admin SDK maneja lotes grandes). Si el objetivo es restaurar datos, usa la exportación e importación administradas en lugar de JSON.',
  },
  {
    question: '¿Exportar datos de Firestore cuesta dinero?',
    answer:
      'Todos los métodos leen cada documento exportado al menos una vez, y Firestore los factura como lecturas de documentos. Dentro de la cuota gratuita diaria no cuesta nada. La exportación administrada además necesita la facturación habilitada en el proyecto, y sus archivos ocupan Cloud Storage hasta que los borres.',
  },
];
