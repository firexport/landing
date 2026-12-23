import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Commands, error messages and the CLI's columns (Version, Runtime) stay in English.
// Deprecation and decommission are “obsolescencia” and “retirada”, from “obsoleto” and “retirado” in Google's docs.

export default function Body() {
  return (
    <>
      <p className="lead">
        El 30 de octubre de 2026 se retiró (decommission) Node.js 20 como entorno de ejecución de Cloud Functions. Ya no
        puedes desplegar ni actualizar funciones en Node.js 20, así que <code>firebase deploy</code> se detiene con el
        error de abajo. Lo que hay que cambiar es una línea de <code>functions/package.json</code>. Si solo tienes
        funciones de 2.ª gen., pasa a Node.js 24; si tienes funciones de 1.ª gen., a Node.js 22.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>No solo se bloquean los despliegues.</strong> Las funciones ya desplegadas todavía se ejecutan, pero
            dejaron de recibir parches de seguridad y pueden inhabilitarse sin una fecha fijada.{' '}
            <a className="underline underline-offset-2" href="#dates">Fechas y qué significan</a>
          </li>
          <li>
            <strong>Cambia una línea y vuelve a desplegar.</strong> Configura <code>engines.node</code> como{' '}
            <code>{'"24"'}</code> o <code>{'"22"'}</code>. Si <code>firebase.json</code> tiene <code>runtime</code>, ese
            valor tiene prioridad. <a className="underline underline-offset-2" href="#upgrade">Cómo hacerlo</a>
          </li>
          <li>
            <strong>24 para la 2.ª gen. y 22 para la 1.ª gen.</strong> Node.js 22 es el último entorno de ejecución de
            las funciones de 1.ª gen., así que tienen que pasar a la 2.ª gen. antes de que Node.js 22 termine, el 31 de
            octubre de 2027. <a className="underline underline-offset-2" href="#first-gen">Funciones de 1.ª gen.</a>
          </li>
          <li>
            <strong>Si actualizas los SDK, revisa dos cosas.</strong> <code>firebase-functions</code> 7 eliminó{' '}
            <code>functions.config()</code>, y <code>firebase-admin</code> 14 solo funciona en Node.js 22 o
            posterior. <a className="underline underline-offset-2" href="#sdk">Versiones de los SDK</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">Fechas y qué significan</h2>

      <p>
        Este es el <Ext href={SRC.runtimeSupport}>calendario de compatibilidad de entornos de ejecución</Ext> de
        Google Cloud. En la fase de obsolescencia (deprecation) todavía puedes desplegar; tras la retirada
        (decommission), ya no puedes crear funciones nuevas ni actualizar las existentes con ese entorno de ejecución.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Entorno de ejecución</th>
              <th>Funciones que pueden usarlo</th>
              <th>Obsolescencia</th>
              <th>Retirada</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1.ª gen., 2.ª gen.</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1.ª gen., 2.ª gen.</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1.ª gen., 2.ª gen.</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>Solo 2.ª gen.</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Esto es lo que cambia con la retirada.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>En la fase de obsolescencia</th>
              <th>Tras la retirada</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Desplegar o actualizar</th>
              <td>Sí</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Funciones ya desplegadas</th>
              <td>Se ejecutan</td>
              <td>Se ejecutan, pero pueden inhabilitarse</td>
            </tr>
            <tr>
              <th scope="row">Parches de seguridad de Node.js y del SO</th>
              <td>Sí</td>
              <td>Ninguno</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La política no fija ninguna fecha de inhabilitación. Incluso una función que hoy va bien no se puede volver a
        desplegar en cuanto necesites corregir un error, y no sabes cuándo se detendrá. Tampoco hay forma de
        esquivarlo: aunque desactives la comprobación del entorno de ejecución en la CLI, el servidor lo bloquea por su
        cuenta (<Ext href={SRC.cliExperiments}>código de la CLI</Ext>).
      </p>

      <h2 id="upgrade">Pasar a Node.js 24 o 22</h2>

      <ol>
        <li>
          <strong>Comprueba la generación y el entorno de ejecución de cada función.</strong> Ejecuta{' '}
          <code>firebase functions:list</code>. En la columna Version, <code>v1</code> es 1.ª gen. y <code>v2</code> es
          2.ª gen.; la columna Runtime muestra el entorno de ejecución actual.
        </li>
        <li>
          <strong>Elige una versión.</strong> Hay un entorno de ejecución por base de código (normalmente la
          carpeta <code>functions</code>), no uno por función. Si hay al menos una función de 1.ª gen., elige 22; si
          todas son de 2.ª gen., elige 24. Node.js 24 se puede usar hasta el 31 de octubre de 2028, pero no admite la
          1.ª gen. La lista de versiones de la documentación de Firebase todavía no incluye 24, pero el calendario de
          Cloud lo recoge para la 2.ª gen. y Firebase CLI lo admite desde la versión 14.26.0.
        </li>
        <li>
          <strong>
            Cambia una línea de <code>package.json</code>.
          </strong>{' '}
          El valor es un único número de versión principal. Con un rango como <code>{'>=22'}</code> o <code>22.x</code>,
          la CLI falla con el error <code>Detected node engine ... which is not a supported version</code>.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            Si <code>firebase.json</code> tiene <code>runtime</code>, la CLI usa primero ese valor. En ese caso,
            cámbialo ahí.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Usa la misma versión de Node.js en local y en CI.</strong> El emulador ejecuta tus funciones con el
          Node.js que tengas instalado. Si las versiones no coinciden, solo muestra la advertencia{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code> y las sigue
          ejecutando en 20, así que tus pruebas corren en una versión distinta de la de producción.
        </li>
        <li>
          <strong>Despliega.</strong> Ejecuta <code>firebase deploy --only functions</code> y comprueba que la columna
          Runtime de <code>firebase functions:list</code> haya cambiado a <code>nodejs24</code> (o{' '}
          <code>nodejs22</code>).
        </li>
      </ol>

      <h2 id="sdk">Versiones de los SDK</h2>

      <p>Si actualizas los SDK a la vez que Node.js, revisa lo siguiente.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paquete</th>
              <th>Qué revisar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                Puede desplegar <code>nodejs22</code> desde la 13.11.0 y <code>nodejs24</code> desde la 14.26.0.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                Por debajo de la 6.2.0, el código ESM con un <code>await</code> de nivel superior falla en Node.js 22.12
                y posteriores. La 7.0.0 eliminó <code>functions.config()</code>, y cada llamada da un error en tiempo de
                ejecución.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                La 14 solo funciona en Node.js 22 o posterior y hay que usarla con <code>firebase-functions</code> 7.3.0
                o posterior (dependencia peer). La 13 funciona en Node.js 18 o posterior.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Si todavía usas <code>functions.config()</code>, deja <code>firebase-functions</code> en 6.x y cambia solo
        Node.js. Desplegar con <code>functions.config()</code> también fallará después de marzo de 2027, así que antes
        tienes que pasar a <Ext href={SRC.configEnv}>variables de entorno o Secret Manager</Ext>.
      </p>

      <h2 id="first-gen">Funciones de 1.ª gen.</h2>

      <p>
        El último entorno de ejecución que pueden usar las funciones de 1.ª gen. es Node.js 22, que se retira el 31 de
        octubre de 2027. Antes de esa fecha tienen que pasar a la 2.ª gen. Firebase CLI 15.35.0 muestra en sus
        advertencias 2028-10-31 como fecha de retirada de Node.js 22, pero la que cuenta es la del calendario de Google
        Cloud, 2027-10-31 (<Ext href={SRC.cliRuntimeTable}>código de la CLI</Ext>). Como no se puede cambiar una función
        directamente con el mismo nombre, Firebase recomienda desplegar la función de 2.ª gen. con un nombre nuevo,
        migrar el tráfico y luego borrar la de 1.ª gen. (<Ext href={SRC.upgrade}>guía de actualización</Ext>). Estos son
        los puntos que pueden complicar el cambio.
      </p>

      <ul>
        <li>
          <strong>Las URL cambian.</strong> En las funciones de HTTP, las que admiten llamadas y las de listas de tareas
          en cola, un nombre nuevo es una URL nueva. Pasa tus apps y webhooks a la URL nueva y luego borra la función
          antigua con <code>firebase functions:delete</code>.
        </li>
        <li>
          <strong>Los eventos se procesan dos veces.</strong> Mientras existan las dos funciones, los activadores de
          eventos, como los de Firestore o Storage, ejecutan las dos con el mismo evento. Haz que el resultado sea el
          mismo aunque se ejecuten dos veces.
        </li>
        <li>
          <strong>Faltan cosas.</strong> La 2.ª gen. no tiene <code>functions.config()</code> ni activadores de eventos
          de Analytics, y los activadores de Authentication de creación y eliminación de usuarios (
          <code>onUserCreated</code>, <code>onUserDeleted</code>) todavía están en versión preliminar.
        </li>
        <li>
          <strong>Los valores predeterminados son otros.</strong> Una instancia atiende de forma predeterminada hasta 80
          solicitudes a la vez, y la cuenta de servicio predeterminada pasa a ser la cuenta de servicio predeterminada
          de Compute Engine. Si guardas en variables globales valores distintos en cada solicitud o diste permisos de
          IAM a la cuenta de servicio predeterminada de App Engine, tienes que corregirlo.
        </li>
      </ul>

      <h2 id="extensions">Extensiones</h2>

      <p>
        Las extensiones instaladas también se ejecutan en Cloud Functions, y su entorno de ejecución lo determina la
        versión de la extensión. Firebase recomienda actualizar las extensiones a su versión más reciente.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        El servicio de Extensiones de Firebase se cerrará el 31 de marzo de 2027. Las extensiones instaladas seguirán
        ejecutándose después, pero las tareas de administración, como actualizarlas, ya no estarán disponibles. La
        mayoría están hechas con funciones de 1.ª gen., así que pueden detenerse o inhabilitarse cuando se retire su
        entorno de ejecución. Si vas a seguir usando lo que hace una extensión, planea también pasarlo a una función
        propia.
      </p>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>Calendario de compatibilidad de entornos de ejecución</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notas de la versión de Cloud Functions</Ext>: fechas, qué significan la
          obsolescencia y la retirada, compatibilidad de Node.js 22 con la 1.ª gen. y de Node.js 24 con la 2.ª gen.
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>Administrar funciones (configurar la versión de Node.js)</Ext>,{' '}
          <Ext href={SRC.faq}>preguntas frecuentes de Cloud Functions</Ext>: <code>engines</code> y{' '}
          <code>runtime</code>, entorno de ejecución de las extensiones
        </li>
        <li>
          Código de Firebase CLI 15.35.0:{' '}
          <Ext href={SRC.cliRuntimes}>comprobación del entorno de ejecución y mensaje de error</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>fechas de los entornos de ejecución</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            lectura de <code>engines</code>
          </Ext>
          , <Ext href={SRC.cliEmulator}>cómo elige Node.js el emulador</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>comprobaciones del lado del servidor</Ext>
        </li>
        <li>
          Notas de la versión de <Ext href={SRC.toolsReleases}>firebase-tools</Ext>,{' '}
          <Ext href={SRC.functionsReleases}>firebase-functions</Ext> y{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext>,{' '}
          <Ext href={SRC.configEnv}>configuración del entorno</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>Actualizar de 1.ª gen. a 2.ª gen.</Ext>,{' '}
          <Ext href={SRC.comparison}>comparación de generaciones</Ext>,{' '}
          <Ext href={SRC.authEvents}>activadores de Authentication</Ext>,{' '}
          <Ext href={SRC.extensionsFaq}>preguntas frecuentes sobre las extensiones</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>referencia de extension.yaml</Ext>
        </li>
      </ul>
    </>
  );
}
