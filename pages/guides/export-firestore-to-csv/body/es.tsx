import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo exportar datos de Firestore a CSV</h1>

      <p className="lead">
        Firebase console muestra tus datos de Firestore, pero no tiene ningún botón para descargarlos como CSV.
        Hay tres formas prácticas de sacar un archivo CSV de Firestore. Cuál te conviene depende de cuántos
        datos tengas y de cuánta configuración quieras hacer.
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
            when: 'Una exportación repetible, o columnas a tu manera',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Todos los documentos de una colección grande, o ya usas BigQuery',
            what: 'exportación administrada con gcloud y luego BigQuery a CSV.',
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
              <th scope="row">Exporta</th>
              <td>Una consulta del compilador de consultas, con sus filtros, orden y límite</td>
              <td>Lo que consulte tu código</td>
              <td>Colecciones completas</td>
            </tr>
            <tr>
              <th scope="row">Marcas de tiempo</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>TIMESTAMP de BigQuery</td>
            </tr>
            <tr>
              <th scope="row">Mapas y arreglos</th>
              <td>JSON en una celda</td>
              <td>JSON en una celda</td>
              <td>JSON en una celda, tras una consulta de aplanado</td>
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
          Haz clic en <strong>Exportar</strong> encima de los resultados. Firexport recorre todas las páginas de
          resultados y descarga un solo archivo CSV. Para JSON, abre el menú <strong>⋮</strong> junto al botón y elige{' '}
          <strong>Exportar a JSON</strong>.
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
        <figcaption>El botón Exportar está encima de los resultados del compilador de consultas.</figcaption>
      </figure>

      <p>Lo que acaba en el archivo:</p>
      <ul>
        <li>Una columna Document ID y luego una columna por campo, tal como las muestra la tabla de la consola.</li>
        <li>
          Los valores tal como los guarda Firestore, no como los muestra la consola: marcas de tiempo ISO 8601, rutas de
          referencia completas, geopuntos y mapas y arreglos sin truncar, restaurados a partir de los datos que la
          consola ya cargó.
        </li>
      </ul>

      <p>
        No hay que configurar ninguna clave de cuenta de servicio ni facturación: funciona en la sesión de la consola
        en la que ya iniciaste sesión, y el archivo se crea en tu navegador. Exporta una consulta a la vez, así que
        una subcolección solo se incluye si la consultas como grupo de colecciones. Funciona en Chrome y otros
        navegadores basados en Chromium. Firexport es gratis en un proyecto, el proyecto activo, y funciona en todos
        los proyectos con Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporta tu próxima consulta de Firestore desde la consola, sin scripts ni claves de cuenta de servicio.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Exportar con un script del Admin SDK</h2>

      <p>
        Si prefieres no usar una extensión, o la exportación tiene que ejecutarse de forma programada, un script
        corto de Node.js con el Firebase Admin SDK hace el trabajo. Necesita una cuenta que pueda leer Firestore: un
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
          Guarda el script de abajo como <code>export-to-csv.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node export-to-csv.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Para exportar una subcolección de todos los documentos padre, cambia <code>db.collection</code> por{' '}
          <code>db.collectionGroup</code>.
        </li>
        <li>
          El script guarda todas las filas en memoria antes de escribir el archivo. Para millones de documentos, usa
          el método 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Exportar con gcloud y BigQuery</h2>

      <p>
        La exportación administrada de Firestore escribe una copia de seguridad en Cloud Storage en el formato propio
        de Firestore, no en CSV. BigQuery puede cargar ese formato y escribir CSV. Es la vía para colecciones grandes,
        pero necesita la facturación habilitada (el plan Blaze) y permiso para ejecutar exportaciones y escribir en
        el bucket. La{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=es-419" target="_blank" rel="noopener noreferrer">
          documentación de exportación e importación
        </a>{' '}
        de Google lista los roles.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery no puede escribir columnas anidadas en CSV, y toda tabla cargada desde una exportación de Firestore
        tiene una: <code>__key__</code>, que contiene el ID del documento. Así que primero haz una copia plana con una
        consulta, convirtiendo mapas y arreglos en texto JSON, y extrae esa.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery escribe como máximo 1 GB por archivo. Para más, usa un comodín como{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code>.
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
    question: '¿Puede Firebase console exportar datos de Firestore a CSV?',
    answer:
      'No. La página de Firestore en Firebase console no tiene botón de descarga. La exportación administrada (la página Importar/Exportar de la consola de Google Cloud, o gcloud firestore export) escribe una copia de seguridad en el formato propio de Firestore en Cloud Storage. Sirve para restaurar datos, no para abrirlos en una hoja de cálculo.',
  },
  {
    question: '¿Exportar datos de Firestore cuesta dinero?',
    answer:
      'Todos los métodos leen cada documento exportado al menos una vez, y Firestore los factura como lecturas de documentos. Dentro de la cuota gratuita diaria no cuesta nada. La exportación administrada además necesita la facturación habilitada en el proyecto, y sus archivos ocupan Cloud Storage hasta que los borres.',
  },
  {
    question: '¿Cómo exporto una subcolección?',
    answer:
      'Consúltala como grupo de colecciones. En la consola, elige Grupo de colecciones (Collection group) como Alcance de la consulta (Query scope) en el compilador de consultas. En un script, usa db.collectionGroup() en lugar de db.collection(). Con gcloud, pasa el ID de la subcolección a --collection-ids.',
  },
  {
    question: '¿Puedo exportar a JSON en su lugar?',
    answer:
      'Sí. El menú Exportar de Firexport tiene Exportar a JSON. Un script puede escribir JSON.stringify(rows) en lugar de CSV. Desde BigQuery, bq extract --destination_format=NEWLINE_DELIMITED_JSON mantiene los mapas y arreglos anidados.',
  },
];
