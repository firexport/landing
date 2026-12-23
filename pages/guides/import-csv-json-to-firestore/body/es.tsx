import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo importar CSV y JSON a Firestore</h1>

      <p className="lead">
        Firebase console agrega documentos de Firestore de uno en uno, con Agregar documento (Add document), y no tiene
        ningún botón para cargar un archivo. La importación propia de Google, <code>gcloud firestore import</code>, solo
        lee los archivos de exportación propios de Firestore, no CSV ni JSON. Hay tres formas de cargar un archivo en
        una colección. Cuál te conviene depende del tamaño del archivo y de dónde venga.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un archivo CSV o JSON en una colección, ahora mismo',
            what: 'impórtalo desde la vista de panel (Panel view) de la consola con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Un archivo muy grande, una tarea programada o conversiones a tu manera',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Una base de datos entera desde otro proyecto o una copia de seguridad',
            what: 'exportación e importación administradas con gcloud (no lee CSV ni JSON).',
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
              <th>1. Consola + extensión</th>
              <th>2. Script con Admin SDK</th>
              <th>3. Importación administrada con gcloud</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome, conectar tu cuenta de Google</td>
              <td>Node.js y credenciales de Google Cloud</td>
              <td>Un bucket de Cloud Storage y gcloud</td>
            </tr>
            <tr>
              <th scope="row">Lee</th>
              <td>CSV, JSON, JSON Lines o texto pegado</td>
              <td>CSV, JSON, JSON Lines (lo que lea tu código)</td>
              <td>Solo los archivos de exportación propios de Firestore</td>
            </tr>
            <tr>
              <th scope="row">Tipos de campo</th>
              <td>Elegidos por campo, con vista previa</td>
              <td>Lo que convierta tu código</td>
              <td>Se conservan de la exportación</td>
            </tr>
            <tr>
              <th scope="row">Documentos existentes</th>
              <td>Dejar, reemplazar o combinar</td>
              <td>Crear, reemplazar o combinar</td>
              <td>Se sobrescriben</td>
            </tr>
            <tr>
              <th scope="row">Facturación habilitada</th>
              <td>No hace falta</td>
              <td>No hace falta</td>
              <td>Obligatoria (plan Blaze)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Importar desde Firebase console con Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega un ícono de importar a la vista de panel (Panel view) de Firestore, en el extremo derecho de la fila{' '}
        <strong>Agregar documento (Add document)</strong> de cada colección. Escribe con una cuenta de Google que tú
        conectas, así que no hay que configurar ninguna clave de cuenta de servicio ni código.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Firestore Database</strong> &gt; <strong>Datos (Data)</strong> en{' '}
          <strong>vista de panel (Panel view)</strong> y haz clic en la colección a la que quieres importar.
        </li>
        <li>
          Haz clic en el ícono de importar, en el extremo derecho de la fila{' '}
          <strong>Agregar documento (Add document)</strong>.
        </li>
        <li>
          Elige o suelta un archivo CSV, JSON o JSON Lines, o cambia a <strong>Pegar texto</strong> y haz clic en{' '}
          <strong>Leer</strong>.
        </li>
        <li>
          Revisa el tipo de cada campo y de dónde salen los ID de los documentos, y elige qué pasa si un documento ya
          existe.
        </li>
        <li>
          La primera vez, la ventana te pide <strong>Conectar cuenta de Google</strong>: elige la cuenta que puede
          escribir en el proyecto y permite el acceso en la ventana de Google. Luego haz clic en{' '}
          <strong>Importar</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="La vista de panel de Firestore en Firebase console, con el ícono de importar que Firexport agrega al final de la fila Agregar documento"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>El ícono de importar está en el extremo derecho de Agregar documento, en la colección que quieres llenar.</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="La ventana de importación después de leer un CSV: tres documentos, ocho campos y un tipo elegido para cada campo"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Cada columna se convierte en un campo con un tipo sugerido. La columna Document ID se convierte en los ID.</figcaption>
      </figure>

      <h3 id="field-types">Tipos de campo e ID de los documentos</h3>

      <ul>
        <li>
          Las celdas de un CSV son texto, y JSON no tiene marcas de tiempo ni referencias. Por eso Firexport sugiere un
          tipo para cada campo a partir de sus valores: Cadena, Entero, Número (double), Booleano, Marca de tiempo,
          Referencia, Punto geográfico o Bytes (base64), o No importar. Solo sugiere uno cuando todos los valores
          encajan, y puedes cambiar cualquiera.
        </li>
        <li>
          Las marcas de tiempo pueden ser ISO 8601 (<code>2026-10-01T09:30:00Z</code>), <code>2026-10-01 09:30:00</code>{' '}
          en la zona horaria de tu navegador, o milisegundos. Las referencias pueden ser una ruta como{' '}
          <code>users/u1</code>. Los valores dentro de mapas y arreglos conservan sus tipos JSON, así que los datos
          anidados van en JSON: una columna de CSV siempre es un campo de nivel superior.
        </li>
        <li>
          Los ID de los documentos salen de una columna que eliges, de las claves de un objeto JSON, o son ID
          aleatorios nuevos. Una columna <code>Document ID</code> se elige automáticamente, así que un archivo que
          exportó Firexport se importa tal cual. Los ID escritos como rutas, como <code>/users/u1</code>, usan su
          último segmento.
        </li>
        <li>
          Una vista previa muestra el primer documento tal como se escribirá, con el tipo de cada valor. Las filas que
          no se pueden escribir, como un valor que no corresponde a su tipo o un ID repetido, se muestran en una lista y
          se dejan fuera antes de enviar nada.
        </li>
      </ul>

      <h3 id="existing-documents">Cuando un documento ya existe</h3>

      <p>
        <strong>Dejarlo</strong>, la opción predeterminada, solo crea documentos nuevos: las filas cuyo ID ya existe
        fallan y se muestran en la lista. <strong>Reemplazarlo</strong> deja el documento exactamente con los campos del
        archivo. <strong>Combinarlo</strong> escribe los campos del archivo, incluso dentro de mapas, y conserva los
        otros campos del documento. Los ID aleatorios nuevos nunca coinciden con un documento existente.
      </p>

      <figure>
        <img
          src={importRun}
          alt="Las tres opciones para documentos existentes, una vista previa del primer documento con sus tipos y el botón Importar 3 documentos"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>La ventana indica adónde van los documentos antes de empezar.</figcaption>
      </figure>

      <p>
        Cada documento es una escritura de Firestore que se factura al proyecto. Firexport envía hasta 500 escrituras
        por segundo y reintenta las que fallaron por un motivo temporal. Cuando se escriben todas las filas, la ventana
        se cierra con un aviso breve; si algunas fallaron, las muestra en una lista, ofrece un informe CSV y puede
        reanudar. Las escrituras usan los permisos de la cuenta conectada, así que las reglas de seguridad no se
        aplican. Tu archivo va de tu navegador directamente a Google, y nunca a nosotros. Los archivos y el texto
        pegado pueden tener hasta 100 MB.
      </p>

      <InstallCta slug={guide.slug}>
        Importa un archivo CSV o JSON a Firestore desde la consola, sin scripts ni claves de cuenta de servicio.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Importar con un script del Admin SDK</h2>

      <p>
        Para un archivo de más de 100 MB, una importación que se ejecute de forma programada o conversiones a tu
        manera, un script de Node.js con el Firebase Admin SDK escribe las filas por sí mismo. El de abajo lee un CSV
        con fila de encabezado, un arreglo JSON, un objeto JSON con el ID del documento como clave, o JSON Lines, y
        escribe un documento por fila. Necesita una cuenta que pueda escribir en Firestore: un Propietario o Editor del
        proyecto, o el rol Usuario de Cloud Datastore.
      </p>

      <ol>
        <li>
          Instala el SDK y un analizador de CSV: <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          Inicia sesión para obtener credenciales locales: <code>gcloud auth application-default login</code>. En un
          servidor, apunta <code>GOOGLE_APPLICATION_CREDENTIALS</code> a una clave de cuenta de servicio.
        </li>
        <li>
          Guarda el script de abajo como <code>import-to-firestore.mjs</code>, reemplaza <code>your-project-id</code>,
          ajusta <code>TYPES</code> a tus campos y ejecuta <code>node import-to-firestore.mjs orders.csv orders</code>.
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Las celdas de un CSV son texto: el script convierte solo los campos que aparecen en <code>TYPES</code> y deja
          el resto como cadenas. Una celda vacía se convierte en un campo ausente. Los valores JSON conservan sus tipos,
          y los mapas y arreglos se escriben tal cual, salvo un arreglo directamente dentro de otro arreglo, que
          Firestore rechaza.
        </li>
        <li>
          Todas las filas se convierten antes de escribir nada, así que un valor incorrecto detiene el script con su
          fila y su campo en lugar de dejar media importación.
        </li>
        <li>
          Con <code>MODE</code> en <code>&apos;create&apos;</code>, los documentos existentes no se tocan y sus filas
          aparecen como fallidas. <code>&apos;set&apos;</code> los reemplaza y <code>&apos;merge&apos;</code> agrega los
          campos del archivo. Las filas sin ID reciben un ID aleatorio nuevo en cada ejecución, así que ejecutar el
          script dos veces las duplica.
        </li>
        <li>
          <code>BulkWriter</code> agrupa las escrituras en lotes, empieza con 500 por segundo y va subiendo según lo
          permite la regla 500/50/5 de Firestore, y reintenta las escrituras que fallaron por un motivo temporal. La
          colección puede ser la ruta de una subcolección, como <code>users/u1/orders</code>. Igual que el método 1, no
          pasa por las reglas de seguridad, y cada documento es una escritura.
        </li>
      </ul>

      <h2 id="gcloud-import">3. Copiar una base de datos entera con la importación administrada de gcloud</h2>

      <p>
        <code>gcloud firestore import</code>, también disponible en la página Importar/Exportar de Firestore en la
        consola de Google Cloud, es la importación administrada de Firestore. Solo lee lo que{' '}
        <code>gcloud firestore export</code> escribió en un bucket de Cloud Storage, en el formato propio de Firestore,
        no CSV ni JSON. Úsala para restaurar una copia de seguridad, o para copiar colecciones de un proyecto o base de
        datos a otro con sus tipos intactos.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>La facturación debe estar habilitada (el plan Blaze). La importación es una escritura por documento.</li>
        <li>
          Una importación sobrescribe los documentos con el mismo ID y deja los demás documentos como están. No activa
          Cloud Functions.
        </li>
        <li>
          Tu cuenta necesita el rol Propietario, Propietario de Cloud Datastore o Administrador de importación y
          exportación de Cloud Datastore. Para importar desde el bucket de otro proyecto, el agente de servicio de
          Firestore del proyecto de destino,{' '}
          <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code>, necesita acceso a ese bucket.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Puede Firebase console importar un archivo CSV o JSON a Firestore?',
    answer:
      'No. La pestaña Datos de Firestore agrega documentos de uno en uno con Agregar documento (Add document), y gcloud firestore import solo lee los archivos de exportación propios de Firestore. Para cargar un archivo CSV o JSON hace falta un script del Admin SDK, o una extensión del navegador como Firexport que agregue una importación a la consola.',
  },
  {
    question: '¿Cómo importo un archivo JSON a Firestore?',
    answer:
      'Usa un arreglo JSON de objetos, uno por documento, o un objeto con el ID del documento como clave. En Firexport, haz clic en el ícono de importar de la fila Agregar documento (Add document) de la colección y elige el archivo; los mapas y arreglos conservan sus tipos JSON. Con el Admin SDK, lee el archivo y escribe cada objeto con BulkWriter, como en el script de arriba.',
  },
  {
    question: '¿Cómo se importan las marcas de tiempo y las referencias?',
    answer:
      'CSV y JSON no pueden llevar tipos de Firestore, así que una marca de tiempo en un archivo es solo texto hasta que algo la convierta. Firexport la convierte cuando pones el tipo del campo en Marca de tiempo, Referencia o Punto geográfico. En un script, conviértela tú, por ejemplo con Timestamp.fromDate(new Date(value)) o db.doc(path).',
  },
  {
    question: '¿Se aplican las reglas de seguridad a una importación?',
    answer:
      'No. La importación de Firexport, el Admin SDK y gcloud escriben con los permisos de IAM de una cuenta, y las reglas de seguridad solo se aplican a los SDK de cliente. Revisa los datos, y la cuenta, antes de importar.',
  },
  {
    question: '¿Cuánto cuesta importar a Firestore?',
    answer:
      'Cada documento importado es una escritura, uses el método que uses. En el plan gratuito Spark eso sale de las 20.000 escrituras diarias, y las escrituras que pasen de ahí fallan hasta que se restablezca la cuota. En Blaze, las escrituras por encima del nivel gratuito se facturan a la tarifa de la ubicación de tu base de datos.',
  },
];
