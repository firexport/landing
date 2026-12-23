import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Spanish. The console's and Excel's controls are named in Spanish with the English name in parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>El texto con acentos o no latino sale corrupto: “José Müller” aparece como “JosÃ© MÃ¼ller”</>,
    cause: <>El CSV es UTF-8 sin marca de orden de bytes (BOM), así que Excel lo lee con la codificación heredada de tu sistema</>,
    fix: <>Usa un CSV que empiece con BOM (el de Firexport lo hace), o pon <strong>Origen de archivo (File Origin)</strong> en 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>Todas las filas caen en la columna A</>,
    cause: <>Tu región usa punto y coma como separador de listas (habitual en Europa) y el archivo usa comas</>,
    fix: <>Pon <strong>Delimitador (Delimiter)</strong> en Coma</>,
  },
  {
    symptom: <>“00123” se convierte en 123, y un ID de 20 dígitos en 1.23457E+19</>,
    cause: <>Excel convierte en número todo lo que parece un número, y los números conservan solo 15 dígitos</>,
    fix: <>Pon la detección de tipos de datos en <strong>No detectar tipos de datos (Do not detect data types)</strong>, para que cada columna llegue como texto</>,
  },
  {
    symptom: <>Las marcas de tiempo se ordenan como texto, no como fechas</>,
    cause: <>Abierto directamente, Excel deja texto ISO 8601 como 2026-08-24T04:16:09Z como texto. Con la detección de tipos desactivada, todas las columnas son texto</>,
    fix: <>En <strong>Transformar datos (Transform Data)</strong>, cambia el tipo de la columna a Fecha/Hora/Zona horaria</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Cómo exportar datos de Firestore a Excel</h1>

      <p className="lead">
        Excel no puede leer Firestore directamente, así que toda ruta pasa por un archivo: un CSV que abres en Excel, o
        un .xlsx que un script escribe por ti. Conseguir el archivo es la parte fácil. Abrirlo sin que Excel corrompa
        el texto, quite los ceros iniciales o meta todo en una columna es donde la mayoría se atasca, y esta guía
        también cubre eso.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. El método 2 no la necesita.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Los resultados de una consulta, ahora mismo',
            what: 'exporta un CSV desde el compilador de consultas (Query builder) de la consola con una extensión del navegador y luego impórtalo con Datos > Desde el texto/CSV (Data > From Text/CSV).',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Una colección entera, con números y fechas ya tipados',
            what: 'un script del Admin SDK que escribe un archivo .xlsx.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Google Sheets en lugar de Excel',
            what: 'importa cualquiera de los dos archivos con Archivo > Importar (File > Import).',
            anchor: 'google-sheets',
            method: 'Google Sheets',
          },
        ]}
      />

      <h2 id="firebase-console">1. Exportar un CSV desde Firebase console y abrirlo en Excel</h2>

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
          resultados y descarga un solo archivo CSV.
        </li>
        <li>
          En Excel, ve a <strong>Datos &gt; Desde el texto/CSV (Data &gt; From Text/CSV)</strong> (en el grupo Obtener y
          transformar datos), elige el archivo, revisa la vista previa y haz clic en <strong>Cargar (Load)</strong>. La
          tabla de abajo dice qué ajuste cambiar si la vista previa se ve mal.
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

      <p>
        El CSV de Firexport empieza con una marca de orden de bytes UTF-8, así que Excel lee bien el texto que no es
        inglés aunque solo hagas doble clic en el archivo. Aun así, con doble clic Excel adivina el separador y los
        tipos, y por eso el diálogo de importación es la ruta más segura. Firexport escribe marcas de tiempo ISO 8601
        que Excel puede convertir en fechas, y restaura los mapas y arreglos largos que la consola corta con “…”. Es
        gratis en un proyecto, el proyecto activo, y funciona en todos los proyectos con Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Exporta tu próxima consulta de Firestore a un CSV que se abre limpio en Excel, directamente desde la consola.
      </InstallCta>

      <h3 id="csv-problems">Cuando Excel estropea un CSV</h3>

      <p>
        Esto pasa con cualquier CSV, lo hayas exportado como lo hayas exportado. Todas las soluciones son ajustes en la
        vista previa de <strong>Desde el texto/CSV (From Text/CSV)</strong>.
      </p>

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
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Los mapas y arreglos llegan como texto en una celda, porque una celda contiene un solo valor. Si necesitas sus
        campos como columnas, selecciona la columna en <strong>Transformar datos (Transform Data)</strong> y usa{' '}
        <strong>Analizar &gt; JSON (Parse &gt; JSON)</strong>, luego expándela. Eso requiere JSON válido en cada celda,
        que Firexport y el script de abajo siempre escriben.
      </p>

      <h2 id="admin-sdk-script">2. Escribir un archivo .xlsx con un script del Admin SDK</h2>

      <p>
        Un script puede saltarse el paso del CSV y escribir directamente un libro de Excel, con cada celda ya del tipo
        correcto: los números como números, las marcas de tiempo como fechas y los ID como texto, así nada pierde un
        cero inicial. Necesita Node.js y una cuenta que pueda leer Firestore: un Propietario o Editor del proyecto, o
        el rol Visualizador de Cloud Datastore.
      </p>

      <ol>
        <li>
          Instala el Admin SDK y ExcelJS: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          Inicia sesión para obtener credenciales locales: <code>gcloud auth application-default login</code>. En un
          servidor, apunta <code>GOOGLE_APPLICATION_CREDENTIALS</code> a una clave de cuenta de servicio.
        </li>
        <li>
          Guarda el script de abajo como <code>export-to-excel.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node export-to-excel.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          El libro tiene una hoja con el nombre de la colección y una fila de encabezado en negrita e inmovilizada: una
          columna <code>documentId</code> y luego una columna por campo.
        </li>
        <li>
          Las marcas de tiempo son fechas de Excel mostradas como <code>yyyy-mm-dd hh:mm:ss</code>, en UTC. Los mapas,
          arreglos y geopuntos son texto JSON, y las referencias son rutas de documento.
        </li>
        <li>
          Una hoja de Excel admite 1.048.576 filas, y el script mantiene todas las filas en memoria hasta que escribe
          el archivo. Para colecciones más grandes, usa la ruta de gcloud y BigQuery de la{' '}
          <Link href={guidePath('export-firestore-to-csv')}>guía de CSV</Link>.
        </li>
      </ul>

      <h2 id="google-sheets">Google Sheets</h2>

      <p>
        Google Sheets abre ambos archivos. Ve a <strong>Archivo &gt; Importar (File &gt; Import)</strong>, sube el CSV o
        el .xlsx y elige dónde va (una hoja de cálculo nueva, una hoja nueva o la actual).
      </p>

      <ul>
        <li>Para un CSV, pon el separador en <strong>Coma</strong> (o déjalo en Detectar automáticamente).</li>
        <li>
          Desmarca <strong>Convertir texto en números, fechas y fórmulas (Convert text to numbers, dates, and
          formulas)</strong> si tus datos tienen ID, teléfonos o códigos con ceros iniciales. Si no, Sheets convierte
          “00123” en 123.
        </li>
        <li>Una hoja de cálculo admite 10 millones de celdas en total, entre todas sus hojas.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Puede Excel conectarse a Firestore directamente?',
    answer:
      'No con un conector integrado: Obtener datos de Excel no tiene una fuente de Firestore. Primero exportas un archivo, ya sea un CSV que Excel importa o un .xlsx que escribe un script, como muestra esta guía.',
  },
  {
    question: '¿Por qué Excel muestra caracteres corruptos como “JosÃ©” en mi CSV?',
    answer:
      'El archivo es UTF-8 pero no tiene marca de orden de bytes, así que Excel lo lee con la codificación heredada de tu sistema. Usa un CSV que empiece con BOM (el de Firexport lo hace), o impórtalo con Datos > Desde el texto/CSV (Data > From Text/CSV) y pon Origen de archivo (File Origin) en 65001: Unicode (UTF-8).',
  },
  {
    question: '¿Cuántas filas admiten Excel o Google Sheets?',
    answer:
      'Una hoja de Excel admite 1.048.576 filas, y una celda como máximo 32.767 caracteres. Una hoja de cálculo de Google Sheets admite 10 millones de celdas en total. Para colecciones más grandes, exporta a CSV con gcloud y BigQuery y trabaja con los datos allí.',
  },
  {
    question: '¿Exportar datos de Firestore cuesta dinero?',
    answer:
      'Todos los métodos leen cada documento exportado al menos una vez, y Firestore los factura como lecturas de documentos. Dentro de la cuota gratuita diaria no cuesta nada.',
  },
];
