import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Spanish. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// Console control names give the Spanish name with the English one in parentheses (the console language follows the
// account and may be English), as in ../../export-firestore-to-csv/body/es.tsx. Written to keep readers from getting
// confused rather than to tell them more. Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>Exportación de Firestore mucho más fácil que el método oficial</h1>

      <p className="lead">
        Para hacer copias de seguridad y restaurarlas, usa el método oficial (exportación administrada). Si necesitas un
        archivo CSV o JSON, Firexport es mucho más sencillo. Sirve hasta 50.000 documentos; si son más, es mejor el método
        oficial.
      </p>

      <Updated date={guide.updated}>Firexport es una extensión de Chrome que hacemos nosotros.</Updated>

      <h2 id="choose">Elige según lo que necesites</h2>

      <ChooseMethod
        labels={{
          question: '¿Qué necesitas?',
          file: 'Archivos CSV o JSON',
          backup: 'Respaldar y restaurar',
          analysis: 'Análisis en BigQuery',
          small: 'Hasta 50.000',
          large: 'Más de 50.000',
          firexport: 'Firexport',
          firexportLines: ['Directo en la consola', 'Archivos CSV, JSON, YAML'],
          official: 'Método oficial',
          officialLines: ['Exportación administrada, respaldos programados', 'Carga en BigQuery'],
        }}
      />

      <p>
        Usa Firexport para archivos de hasta 50.000 documentos, y el método oficial para copias de seguridad, análisis y
        archivos de más de 50.000. De hecho, el 97,6 % de las exportaciones de un año con Firexport fueron de 10.000
        documentos o menos.
      </p>

      <h2 id="compare">El método oficial y Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>Método oficial (exportación administrada)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lo que necesitas</th>
              <td>El plan Blaze, roles de IAM, un bucket de Cloud Storage, la CLI de gcloud</td>
              <td>Chrome, con la sesión iniciada en la consola</td>
            </tr>
            <tr>
              <th scope="row">Lo que obtienes</th>
              <td>Un formato que no se puede abrir directamente (LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">Alcance</th>
              <td>Toda la base de datos o grupos de colecciones. Una exportación completa incluye las subcolecciones</td>
              <td>Los resultados de una consulta. Las subcolecciones quedan fuera</td>
            </tr>
            <tr>
              <th scope="row">Valores</th>
              <td>Los tipos originales</td>
              <td>Los valores originales</td>
            </tr>
            <tr>
              <th scope="row">Costo</th>
              <td>Una lectura por documento, más Cloud Storage</td>
              <td>
                Una lectura por documento (cuando la consola ejecuta la consulta). Firexport no agrega lecturas, salvo
                que le pidas completar los valores largos que recorta el editor de consultas de las bases de datos
                Enterprise (una más por cada documento que los tenga)
              </td>
            </tr>
            <tr>
              <th scope="row">Restauración</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>No sirve para copias de seguridad</td>
            </tr>
            <tr>
              <th scope="row">Dónde se ejecuta</th>
              <td>En el servidor</td>
              <td>En la pestaña de tu navegador. Probado con hasta 50.000 documentos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        El método oficial exporta con un solo comando, <code>gcloud firestore export gs://NOMBRE_DEL_BUCKET</code>, y
        restaura con <code>gcloud firestore import</code>. La importación sobrescribe los documentos con el mismo ID.
      </p>

      <h2 id="firexport">Obtener un archivo con Firexport</h2>

      <ol>
        <li>
          En <strong>Firestore Database</strong>, cambia de <strong>vista de panel (Panel view)</strong> a{' '}
          <strong>compilador de consultas (Query builder)</strong>.
        </li>
        <li>Elige la colección y ejecuta la consulta. Para toda la colección, ejecútala sin límite.</li>
        <li>
          <strong>Haz clic en Exportar y elige un formato.</strong>
        </li>
      </ol>

      <p>
        <strong>Para las subcolecciones, ejecuta una consulta de grupo de colecciones</strong> y activa “Incluir la ruta
        del documento” en la configuración.
      </p>

      <InstallCta slug={guide.slug}>
        Obtén los resultados de tus consultas de Firestore en un archivo, directamente desde Firebase console.
      </InstallCta>

      <h2 id="size">Cuánto admite</h2>

      <p>
        Firexport basta para archivos de hasta unos 25 MB. Con documentos de tamaño normal son unos 50.000; con documentos
        grandes, el archivo llega a 25 MB con menos.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>Tamaño del archivo</th>
              <th>Lo que hace Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hasta 25 MB</td>
              <td>Se descarga en cuanto haces clic</td>
            </tr>
            <tr>
              <td>Más de 25 MB</td>
              <td>
                Primero pregunta dónde guardar y luego escribe en el archivo página por página. La exportación nunca tiene
                que caber en la memoria de la pestaña
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La escritura página por página se activa según el tamaño estimado del archivo, no según el número de documentos,
        así que una colección de documentos grandes también se exporta hasta el final sin problemas de memoria. Tarda en
        proporción al número de documentos (156 segundos para 50.000), así que para datos que a menudo pasan de 25 MB es
        mejor el método oficial, que se ejecuta en el servidor.
      </p>

      <p>El límite del compilador de consultas llega hasta 10.000, así que para obtener más, ejecuta la consulta sin límite.</p>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: el plan Blaze, los permisos, el formato LevelDB, una
          lectura por documento, la sobrescritura al importar
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: copias de seguridad programadas, restauración en una base
          de datos nueva
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: para cargar en BigQuery hace falta{' '}
          <code>--collection-ids</code> al exportar
        </li>
      </ul>
    </>
  );
}
