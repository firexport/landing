import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo renombrar un documento de Firestore (cambiar su ID)</h1>

      <p className="lead">
        Firestore no puede renombrar un documento. El ID de un documento forma parte de su ruta, y ni Firebase console
        ni los SDK tienen forma de cambiarlo. Renombrarlo significa crear el documento de nuevo con el nuevo ID y borrar
        el anterior, junto con todo lo que hay en sus subcolecciones, que borrar un documento no toca. Hay tres formas
        de hacerlo, según cuánto haya debajo del documento.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un documento, con sus subcolecciones, ahora mismo',
            what: 'cambia el ID desde la vista de panel (Panel view) de la consola con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Más de 250 documentos debajo, o muchos documentos que renombrar',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Un documento pequeño sin subcolecciones, y sin instalar nada',
            what: 'cópialo a mano en la consola.',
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
              <th>1. Consola + extensión</th>
              <th>2. Script con Admin SDK</th>
              <th>3. A mano en la consola</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome, conectar tu cuenta de Google</td>
              <td>Node.js y credenciales de Google Cloud</td>
              <td>Ninguna</td>
            </tr>
            <tr>
              <th scope="row">Subcolecciones</th>
              <td>Se mueven, a cualquier profundidad</td>
              <td>Se mueven, a cualquier profundidad</td>
              <td>Se quedan atrás</td>
            </tr>
            <tr>
              <th scope="row">Valores de los campos</th>
              <td>Se conservan exactos</td>
              <td>Se conservan, salvo un double como 2.0, que se convierte en entero</td>
              <td>Se vuelven a ingresar</td>
            </tr>
            <tr>
              <th scope="row">Todo o nada</th>
              <td>Sí, una escritura</td>
              <td>Sí, en un lote (hasta 10 MiB)</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Tamaño</th>
              <td>Hasta 250 documentos</td>
              <td>Sin límite</td>
              <td>Unos pocos campos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Cambiar el ID desde Firebase console con Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega <strong>Cambiar ID del documento</strong> al menú ⋮ de cada documento en la vista de panel (Panel view)
        de Firestore. Mueve el documento y todo lo que hay en sus subcolecciones al nuevo ID en una sola escritura: se
        hace todo o nada. Escribe con una cuenta de Google que tú conectas, así que no hay que configurar ninguna clave
        de cuenta de servicio ni código.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Firestore Database</strong> &gt; <strong>Datos (Data)</strong> en{' '}
          <strong>vista de panel (Panel view)</strong> y haz clic en la colección que contiene el documento.
        </li>
        <li>
          Pasa el cursor sobre el documento en la lista, haz clic en el ⋮ que aparece a la izquierda de su ID y luego
          en <strong>Cambiar ID del documento</strong>.
        </li>
        <li>
          La primera vez, la ventana te pide <strong>Conectar cuenta de Google</strong>: elige la cuenta con la que
          accediste a la consola y permite el acceso en la ventana de Google.
        </li>
        <li>
          Escribe el nuevo ID en <strong>Nuevo ID del documento</strong> y haz clic en <strong>Cambiar ID</strong>. Un
          documento sin subcolecciones se mueve de inmediato.
        </li>
        <li>
          Si tiene subcolecciones, Firexport las lee primero y muestra cuántos documentos se moverán, cuántas escrituras
          hacen falta y cuántas lecturas se usaron para revisarlo. Haz clic en <strong>Mover</strong>. Luego la consola
          abre el documento con su nuevo ID.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Qué impide el movimiento</h3>

      <ul>
        <li>
          Un documento que ya está en el nuevo ID, o debajo de él. Firexport nunca sobrescribe: la escritura se rechaza
          y no cambia nada.
        </li>
        <li>
          Un cambio en cualquiera de los documentos después de que Firexport los leyera. Si no, el contenido anterior
          acabaría en el nuevo ID mientras se borraba el contenido nuevo, así que no se escribe nada y puedes volver a
          intentarlo.
        </li>
        <li>
          Más de 250 documentos, o más de lo que cabe en una escritura (10 MiB). Firexport se detiene antes de escribir
          nada; usa el método 2.
        </li>
        <li>
          Un ID que Firestore no permite: uno que contiene <code>/</code>, que es solo <code>.</code> o{' '}
          <code>..</code>, que empieza y termina con <code>__</code>, o que supera los 1.500 bytes. Los espacios al
          principio o al final forman parte del ID, así que el cuadro los conserva.
        </li>
      </ul>

      <p>
        Cada campo conserva su valor y su tipo exactos, porque Firexport escribe lo que leyó de Firestore y no lo que
        muestra la consola. Las escrituras usan los permisos de la cuenta conectada, así que las reglas de seguridad no
        se aplican. Los documentos van de tu navegador directamente a Google, y nunca a nosotros. Cambiar ID del
        documento es gratis en un proyecto, el proyecto activo, y en todos con Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Cambia el ID de un documento de Firestore desde la consola, con sus subcolecciones, en una sola escritura.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Moverlo con un script del Admin SDK</h2>

      <p>
        Para un documento con más de 250 documentos debajo, o para renombrar muchos documentos, un script de Node.js
        con el Firebase Admin SDK hace el mismo movimiento. El de abajo lee el documento y todas las subcolecciones que
        tiene debajo, luego crea cada documento en la nueva ruta y borra los antiguos. La nueva ruta también puede estar
        en otra colección, así que el mismo script sirve para mover un documento. Necesita una cuenta que pueda escribir
        en Firestore: un Propietario o Editor del proyecto, o el rol Usuario de Cloud Datastore.
      </p>

      <ol>
        <li>
          Instala el SDK: <code>npm install firebase-admin</code>
        </li>
        <li>
          Inicia sesión para obtener credenciales locales: <code>gcloud auth application-default login</code>. En un
          servidor, apunta <code>GOOGLE_APPLICATION_CREDENTIALS</code> a una clave de cuenta de servicio en su lugar.
        </li>
        <li>
          Guarda el script de abajo como <code>rename-document.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node rename-document.mjs users/alice users/alice-smith</code>.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> también devuelve un lugar que tiene subcolecciones pero ningún campo propio (los
          ID en cursiva de la consola), así que el script llega a los documentos que hay debajo. Ese lugar en sí no se
          copia: aparece en la nueva ruta en cuanto aparecen sus subcolecciones.
        </li>
        <li>
          Con <code>ONE_BATCH</code> activado, cada creación y cada borrado van en un solo lote. Si ya existe un
          documento en la nueva ruta, o alguno cambió después de que el script lo leyera, Firestore rechaza el lote y no
          se escribe nada.
        </li>
        <li>
          Un lote puede llevar hasta 10 MiB. Para un árbol más grande, pon <code>ONE_BATCH</code> en{' '}
          <code>false</code>: el script copia todo con <code>BulkWriter</code> y borra los documentos antiguos solo si
          se escribieron todas las copias. Eso no es todo o nada, así que no escribas en esos documentos mientras se
          ejecuta.
        </li>
        <li>
          Igual que el método 1, no pasa por las reglas de seguridad. Las marcas de tiempo, las referencias, los puntos
          geográficos y los bytes conservan sus tipos, y <code>useBigInt</code> mantiene exactos los enteros que superan
          2<sup>53</sup>. Hay una cosa que el Admin SDK no puede conservar: un double sin parte decimal, como{' '}
          <code>2.0</code>, se lee como un número normal y se vuelve a escribir como el entero <code>2</code>.
        </li>
      </ul>

      <h2 id="by-hand">3. Copiarlo a mano en la consola</h2>

      <p>
        Para un documento con pocos campos y sin subcolecciones, basta con la consola. Hacen falta dos escrituras que no
        van ligadas entre sí, y tienes que volver a ingresar cada valor.
      </p>

      <ol>
        <li>Abre el documento y anota el nombre, el tipo y el valor de cada campo.</li>
        <li>
          En la misma colección, haz clic en <strong>Agregar documento (Add document)</strong>, ingresa el nuevo ID en{' '}
          <strong>ID del documento (Document ID)</strong> y agrega los mismos campos con los mismos tipos. Haz clic en{' '}
          <strong>Guardar (Save)</strong>.
        </li>
        <li>
          Revisa el documento nuevo, luego abre el menú ⋮ del antiguo y haz clic en{' '}
          <strong>Borrar documento (Delete document)</strong>.
        </li>
      </ol>

      <p>
        Cuida los tipos sobre la marcha: un número escrito en un campo de tipo cadena sigue siendo una cadena, y una
        marca de tiempo hay que volver a ingresarla con el tipo marca de tiempo. Las subcolecciones no lo acompañan.
        Habría que copiar cada una de la misma forma, un documento a la vez.
      </p>

      <h2 id="what-changes">Qué cambia con un nuevo ID</h2>

      <p>Lo muevas como lo muevas, el documento con el nuevo ID es un documento nuevo. Eso tiene algunas consecuencias.</p>

      <ul>
        <li>
          <strong>Fecha de creación.</strong> Cada documento movido recibe una nueva fecha de creación y de
          actualización.
        </li>
        <li>
          <strong>Referencias.</strong> Los campos de referencia de otros documentos siguen apuntando a la ruta antigua,
          igual que los ID guardados como cadenas, como un <code>ownerId</code>. Actualízalos tú.
        </li>
        <li>
          <strong>Cloud Functions y listeners.</strong> Cada documento movido dispara los activadores de creación y de
          eliminación, y las apps que escuchan la colección ven que se quita un documento y se agrega otro.
        </li>
        <li>
          <strong>Costo.</strong> Cada documento movido es una escritura y una eliminación en la factura, más las lecturas
          para encontrarlo y leerlo.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Se puede renombrar un documento en Firestore?',
    answer:
      'No directamente. Firestore no tiene una operación para renombrar, y el ID de un documento no puede cambiar una vez creado. Para renombrarlo, crea un documento con el nuevo ID y los mismos datos, y luego borra el anterior. Cambiar ID del documento, de Firexport, y el script del Admin SDK de arriba hacen las dos cosas en una sola escritura.',
  },
  {
    question: '¿Renombrar un documento mueve sus subcolecciones?',
    answer:
      'Solo si también las mueves. Las subcolecciones pertenecen a la ruta del documento, no a sus datos, así que copiar los campos las deja atrás, y borrar el documento anterior tampoco las borra. Firexport y el script de arriba mueven todas las subcolecciones, a cualquier profundidad, junto con el documento.',
  },
  {
    question: '¿Puedo renombrar una colección en Firestore?',
    answer:
      'No. Una colección solo existe a través de los documentos que contiene, así que renombrarla significa mover cada documento al nuevo nombre de colección. Ni la consola ni Firexport lo hacen en un solo paso; un script que haga el movimiento de arriba con cada documento, sí.',
  },
  {
    question: '¿Qué pasa con las referencias al documento anterior?',
    answer:
      'Siguen apuntando a la ruta antigua, que deja de existir después del movimiento. Firestore no actualiza los campos de referencia ni los ID guardados en otros documentos, así que búscalos y actualízalos después de renombrar.',
  },
  {
    question: '¿Cuánto cuesta renombrar un documento de Firestore?',
    answer:
      'Cada documento movido es una escritura y una eliminación, más las lecturas para encontrarlo a él y a sus subcolecciones. Firexport muestra la cifra antes de que hagas clic en Mover. En el plan gratuito Spark eso sale de las 20.000 escrituras y 20.000 eliminaciones diarias.',
  },
];
