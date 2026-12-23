import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo exportar las reglas de seguridad y los índices de Firestore</h1>

      <p className="lead">
        Firebase console muestra tus reglas de seguridad de Firestore en un editor y tus índices en una tabla, pero no
        tiene ningún botón para guardar ninguno de los dos como archivo. Los archivos que despliega Firebase CLI son{' '}
        <code>firestore.rules</code> y <code>firestore.indexes.json</code>. Hay tres formas de obtenerlos. Cuál te
        conviene depende de si despliegas desde una carpeta de proyecto y de qué versión de las reglas necesites.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Las reglas o los índices como archivo, desde la consola y sin CLI',
            what: 'expórtalos desde las pestañas Reglas (Rules) e Índices (Indexes) con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Una carpeta de proyecto desde la que despliegas con firebase deploy',
            what: 'firebase init firestore, o firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: 'Método 2',
          },
          {
            when: 'Solo las reglas, una vez',
            what: 'cópialas desde la pestaña Reglas (Rules).',
            anchor: 'copy-rules',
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
              <th>2. Firebase CLI</th>
              <th>3. Copiar desde la consola</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome</td>
              <td>Node.js y Firebase CLI</td>
              <td>Ninguna</td>
            </tr>
            <tr>
              <th scope="row">Reglas</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>Pegadas en un archivo</td>
            </tr>
            <tr>
              <th scope="row">Versiones anteriores y borradores</th>
              <td>Sí, la que muestre el editor</td>
              <td>No, las últimas reglas publicadas</td>
              <td>Sí</td>
            </tr>
            <tr>
              <th scope="row">Índices</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>No</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar desde Firebase console con Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega un botón <strong>Exportar</strong> a las pestañas Reglas (Rules) e Índices (Indexes) de Firestore. No hay
        que iniciar sesión en nada, y no se lee nada de tu base de datos: Firexport guarda lo que la consola ya muestra.
        Es gratis en un proyecto, el proyecto activo, y funciona en todos los proyectos con Pro.
      </p>

      <h3 id="rules">Reglas de seguridad</h3>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Firestore Database</strong> &gt; <strong>Reglas (Rules)</strong>.
        </li>
        <li>
          Para exportar una versión anterior, elígela en la lista de la izquierda. Los cambios sin publicar del editor se
          exportan tal como están.
        </li>
        <li>
          Haz clic en <strong>Exportar</strong>, en el extremo derecho de la barra que hay encima del editor. Firexport
          guarda el texto del editor como <code>firestore.rules</code>.
        </li>
      </ol>

      <p>
        El archivo contiene exactamente lo que contiene el editor, byte por byte, con los comentarios y las líneas en
        blanco.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="La pestaña Reglas de Firestore en Firebase console, con las versiones anteriores a la izquierda y el botón Exportar que Firexport agrega encima del editor de reglas"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Exportar está encima del editor y guarda la versión que elegiste a la izquierda.</figcaption>
      </figure>

      <h3 id="indexes">Índices</h3>

      <ol>
        <li>
          Abre <strong>Firestore Database</strong> &gt; <strong>Índices (Indexes)</strong>.
        </li>
        <li>
          Haz clic en <strong>Exportar</strong>, junto a <strong>Agregar índice (Add index)</strong>.
        </li>
      </ol>

      <ul>
        <li>
          Firexport guarda <code>firestore.indexes.json</code>: los índices compuestos y las anulaciones de
          campo juntos, sea cual sea la tabla que estés viendo, en el formato que imprime{' '}
          <code>firebase firestore:indexes</code>. Para una base de datos con nombre, el archivo es{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code>.
        </li>
        <li>
          Una diferencia con el archivo de la CLI: un campo con una política de TTL y sin exención de índice no aparece
          en él, porque la consola no carga esos campos.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="La pestaña Índices de Firestore en Firebase console, con la lista de índices compuestos y el botón Exportar que Firexport agrega junto a Agregar índice"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Exportar está junto a Agregar índice. Pasar las páginas de la tabla no lee nada de tu base de datos.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exporta las reglas y los índices de Firestore desde la consola, sin instalar Firebase CLI.
      </InstallCta>

      <h2 id="firebase-cli">2. Descargarlos con Firebase CLI</h2>

      <p>
        Firebase CLI escribe los dos archivos cuando configura Firestore en una carpeta:{' '}
        <code>firebase init firestore</code> descarga las reglas y los índices desplegados en el proyecto. Si solo
        quieres los índices, <code>firebase firestore:indexes</code> imprime <code>firestore.indexes.json</code>. Ambos
        son gratis y necesitan Node.js.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> pregunta el proyecto y los nombres de los archivos, y escribe un <code>firebase.json</code>{' '}
          que apunta a ellos. Descarga las últimas reglas publicadas, no una versión anterior ni un borrador sin publicar.
        </li>
        <li>
          Para una base de datos que no sea <code>(default)</code>, agrega <code>--database &lt;id&gt;</code> a{' '}
          <code>firestore:indexes</code>. <code>init</code> pregunta qué base de datos configurar, pero busca las reglas
          sin el nombre de la base de datos, así que comprueba que <code>firestore.rules</code> salió de la que querías.
        </li>
      </ul>

      <h2 id="copy-rules">3. Copiar las reglas desde la consola</h2>

      <p>
        Para las reglas actuales, una sola vez, basta con la consola. Abre <strong>Firestore Database</strong> &gt;{' '}
        <strong>Reglas (Rules)</strong>, haz clic en el editor, selecciona todo con Ctrl+A (⌘A en Mac), cópialo y pégalo
        en un archivo llamado <code>firestore.rules</code>. Para copiar una versión anterior, elígela antes a la
        izquierda.
      </p>

      <p>
        Los índices no tienen un atajo así. La pestaña Índices (Indexes) es una tabla, no texto, así que tenerlos en un
        archivo significa escribir cada índice a mano en <code>firestore.indexes.json</code>.
      </p>

      <h2 id="deploy">Volver a desplegar los archivos</h2>

      <p>
        Los dos archivos van junto a un <code>firebase.json</code> que los nombra, el que escribe{' '}
        <code>firebase init firestore</code>:
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        Luego ejecuta <code>firebase deploy --only firestore</code>, o <code>firestore:rules</code> o{' '}
        <code>firestore:indexes</code> para solo uno de ellos.
      </p>

      <ul>
        <li>
          Si el proyecto tiene índices que el archivo no incluye, la CLI los muestra y pregunta antes de borrarlos.{' '}
          <code>--force</code> los borra sin preguntar. Una política de TTL que falte en el archivo no se borra.
        </li>
        <li>
          Agrega <code>--project</code> para desplegar las mismas reglas e índices en otro proyecto, por ejemplo de
          producción a staging.
        </li>
        <li>
          Las reglas desplegadas entran en vigor de inmediato para todos los clientes, así que prueba los cambios primero
          en el emulador de Firestore.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Se pueden descargar las reglas de seguridad de Firestore desde Firebase console?',
    answer:
      'No con un botón. La pestaña Reglas (Rules) las muestra en un editor desde el que puedes copiarlas, firebase init firestore las descarga en firestore.rules, y una extensión del navegador como Firexport agrega un botón Exportar que las guarda como firestore.rules.',
  },
  {
    question: '¿Cómo exporto los índices de Firestore a firestore.indexes.json?',
    answer:
      'Ejecuta firebase firestore:indexes > firestore.indexes.json con Firebase CLI, o exporta el archivo desde la pestaña Índices (Indexes) con Firexport. Ambos escriben los índices compuestos y las anulaciones de campo en el formato que lee firebase deploy.',
  },
  {
    question: '¿Cómo copio los índices de Firestore a otro proyecto?',
    answer:
      'Exporta firestore.indexes.json del primer proyecto y luego ejecuta firebase deploy --only firestore:indexes --project con el ID del otro proyecto. Los índices nuevos se compilan en segundo plano, y las consultas que necesitan uno fallan hasta que aparece como Habilitado (Enabled).',
  },
  {
    question: '¿Puedo obtener una versión anterior de mis reglas de Firestore?',
    answer:
      'Sí, desde la consola. La pestaña Reglas (Rules) lista las versiones anteriores a la izquierda; elige una para verla y luego cópiala o expórtala con Firexport. firebase init firestore solo descarga las últimas reglas publicadas.',
  },
  {
    question: '¿Exportar las reglas o los índices cuesta lecturas de Firestore?',
    answer:
      'No. Las reglas y las definiciones de los índices no son documentos, así que guardarlas no lee nada de tu base de datos, ya sea desde la consola, la CLI o Firexport.',
  },
];
