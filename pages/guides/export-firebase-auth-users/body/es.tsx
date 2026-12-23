import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo exportar los usuarios de Firebase Authentication</h1>

      <p className="lead">
        La pestaña Usuarios (Users) de Firebase Authentication lista todas las cuentas de tu proyecto, pero no puede
        descargarlas: su único menú contiene los parámetros de hash de contraseña. Hay tres formas de sacar tus
        usuarios en un archivo. Cuál te conviene depende de para qué sea el archivo: una lista para leer, compartir o
        para enviar correos, o una mudanza a otro proyecto.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Una lista de usuarios para una hoja de cálculo, ahora mismo',
            what: 'expórtala desde la pestaña Usuarios (Users) con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'Mover usuarios a otro proyecto, con sus contraseñas',
            what: 'firebase auth:export y luego firebase auth:import.',
            anchor: 'firebase-cli',
            method: 'Método 2',
          },
          {
            when: 'Una exportación programada, o columnas a tu manera',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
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
              <th>3. Script con Admin SDK</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome</td>
              <td>Node.js y Firebase CLI</td>
              <td>Node.js y credenciales de Google Cloud</td>
            </tr>
            <tr>
              <th scope="row">Formatos</th>
              <td>CSV con fila de encabezado, o JSON</td>
              <td>CSV sin fila de encabezado, o JSON</td>
              <td>CSV con fila de encabezado (o lo que escriba tu código)</td>
            </tr>
            <tr>
              <th scope="row">Fechas y horas</th>
              <td>ISO 8601</td>
              <td>Milisegundos desde la época Unix</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">Reclamaciones personalizadas</th>
              <td>Incluidas</td>
              <td>Incluidas</td>
              <td>Incluidas</td>
            </tr>
            <tr>
              <th scope="row">Hashes de contraseñas</th>
              <td>Nunca se leen</td>
              <td>Incluidos (rol Editor o Propietario)</td>
              <td>Se omiten</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Exportar desde Firebase console con Firexport</h2>

      <p>
        En Firebase console, <strong>Authentication</strong> &gt; <strong>Usuarios (Users)</strong> muestra tus
        usuarios en una tabla, una página a la vez, sin nada con qué descargarlos.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega un botón Exportar a esa tabla.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Authentication</strong> y la pestaña <strong>Usuarios (Users)</strong>.
        </li>
        <li>
          Haz clic en <strong>Exportar</strong>, a la derecha de <strong>Agregar usuario (Add user)</strong>. Firexport
          recorre todas las páginas de la tabla y descarga un solo archivo CSV. Para JSON, abre el menú{' '}
          <strong>⋮</strong> junto al botón y elige <strong>Exportar a JSON</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="La pestaña Usuarios de Firebase Authentication, con el botón Exportar que Firexport agrega junto a Agregar usuario y su menú abierto"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Exportar está a la derecha de Agregar usuario. Su menú tiene CSV y JSON.</figcaption>
      </figure>

      <p>Lo que acaba en el archivo:</p>
      <ul>
        <li>
          El registro completo de cada usuario, con los nombres del Admin SDK:{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>, <code>phoneNumber</code>,{' '}
          <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code>, y las fechas de creación, de acceso y del token en ISO 8601 (UTC).
        </li>
        <li>
          Los nombres de las columnas están en inglés sea cual sea el idioma de la consola, así que todas las
          exportaciones tienen las mismas columnas.
        </li>
      </ul>

      <p>
        Los hashes de contraseñas nunca se leen, y los datos de tus usuarios se quedan en tu navegador: el archivo se
        crea ahí y no va a ningún lado más que a tus descargas. No hay que configurar ninguna clave de cuenta de
        servicio ni ninguna CLI, porque funciona en la sesión de la consola en la que ya iniciaste sesión. Se ejecuta en
        Chrome y otros navegadores basados en Chromium. Firexport es gratis en un proyecto, el proyecto activo, y
        funciona en todos los proyectos con Pro.
      </p>

      <h3 id="user-details">Un usuario a la vez</h3>

      <p>
        Para revisar un solo usuario, pasa el cursor sobre su fila. Un ícono de información al inicio de las acciones
        de la fila abre una tarjeta con el registro completo: nombre visible, correo verificado, proveedores, fechas de
        acceso y del token, reclamaciones personalizadas y segundos factores. El ícono de copiar de la tarjeta copia el
        usuario al portapapeles como JSON.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="La tarjeta de detalles de un usuario junto a la tabla Usuarios, con proveedores, fechas de acceso, reclamaciones personalizadas y un segundo factor"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>La tarjeta muestra lo que la tabla Usuarios deja fuera.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exporta tus usuarios de Firebase desde la consola, sin CLI ni claves de cuenta de servicio.
      </InstallCta>

      <h2 id="firebase-cli">2. Exportar con Firebase CLI</h2>

      <p>
        El comando <code>auth:export</code> de Firebase CLI descarga todas las cuentas de un proyecto en un solo
        archivo. Está pensado para mover usuarios a otro proyecto con <code>auth:import</code>, así que incluye los
        hashes y la sal de las contraseñas. Eso también convierte el archivo en una credencial: no lo dejes en unidades
        compartidas ni lo envíes por correo. Los campos de hash y sal requieren una cuenta con el rol Editor o
        Propietario en el proyecto.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          El nombre del archivo determina el formato: <code>users.json</code> o <code>users.csv</code>.
        </li>
        <li>
          El CSV no tiene fila de encabezado. Sus columnas van en un orden fijo: UID, correo, correo verificado, hash
          de contraseña, sal, nombre y URL de la foto, cuatro columnas para cada uno de Google, Facebook, Twitter y
          GitHub, y luego fecha de creación, fecha del último acceso, número de teléfono y algunas más. La{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=es-419" target="_blank" rel="noopener noreferrer">
            referencia de auth:export
          </a>{' '}
          de Google las enumera. Las fechas van en milisegundos desde la época Unix.
        </li>
        <li>
          El JSON conserva los nombres propios de la API: <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code> y <code>customAttributes</code> para las
          reclamaciones personalizadas (una cadena JSON).
        </li>
        <li>
          Solo se exportan las contraseñas con hash scrypt de Firebase. Los usuarios importados con otro algoritmo que
          no hayan iniciado sesión desde entonces salen con los campos de hash y sal vacíos.
        </li>
      </ul>

      <p>
        Para mover los usuarios, importa el archivo en el otro proyecto con los parámetros de hash del proyecto
        anterior, que están en Authentication &gt; Usuarios (Users) &gt; <strong>⋮</strong> &gt;{' '}
        <strong>Parámetros de hash de contraseña (Password hash parameters)</strong>. Los usuarios conservan sus UID y
        pueden iniciar sesión con la misma contraseña.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Exportar con un script del Admin SDK</h2>

      <p>
        Para columnas a tu manera, o una exportación que se ejecute de forma programada, un script corto de Node.js con
        el Firebase Admin SDK lista todos los usuarios y escribe un CSV con fila de encabezado. Necesita una cuenta que
        pueda leer usuarios: un Propietario o Editor del proyecto, o el rol Visualizador de Firebase Authentication.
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
          Guarda el script de abajo como <code>export-users.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node export-users.mjs</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Si una llamada falla porque la API “requires a quota project” (requiere un proyecto de cuota), ejecuta{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code> y vuelve a intentarlo.
        </li>
        <li>
          <code>listUsers</code> devuelve los usuarios en orden de UID, no por fecha de registro. Ordena las filas si
          necesitas ese orden.
        </li>
        <li>
          El SDK devuelve los hashes de contraseñas solo a una cuenta con el permiso{' '}
          <code>firebaseauth.configs.getHashConfig</code>, y el script los omite de todos modos. Para mover usuarios
          con sus contraseñas, usa el método 2.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Puede Firebase console exportar los usuarios de Authentication?',
    answer:
      'No. La pestaña Usuarios (Users) tiene un cuadro de búsqueda, Agregar usuario (Add user), un botón de actualizar y un menú cuyo único elemento es Parámetros de hash de contraseña (Password hash parameters). Para sacar los usuarios a un archivo hace falta Firebase CLI (firebase auth:export), el Admin SDK o una extensión del navegador que agregue un botón Exportar a esa pestaña.',
  },
  {
    question: '¿Cómo obtengo una lista de todos los correos de los usuarios de Firebase?',
    answer:
      'Exporta los usuarios y quédate con la columna del correo. En un script del Admin SDK, toma user.email de listUsers.',
  },
  {
    question: '¿La exportación incluye las contraseñas de los usuarios?',
    answer:
      'Ningún método da contraseñas en texto plano, porque Firebase nunca las guarda. firebase auth:export incluye los hashes y la sal de las contraseñas, que firebase auth:import usa para mover usuarios con contraseñas que siguen funcionando. Firexport nunca lee los hashes, y el Admin SDK solo los devuelve con un permiso adicional.',
  },
  {
    question: '¿Cómo muevo los usuarios a otro proyecto de Firebase?',
    answer:
      'Ejecuta firebase auth:export users.json en el proyecto anterior y luego firebase auth:import users.json en el nuevo, con --hash-algo=SCRYPT y la clave de hash, el separador de sal, las rondas y el costo de memoria de los Parámetros de hash de contraseña (Password hash parameters) del proyecto anterior. Con un archivo sin hashes, de Firexport o de un script, cada usuario con contraseña tendría que restablecerla.',
  },
  {
    question: '¿Puedo abrir la exportación en Excel o Google Sheets?',
    answer:
      'Sí. Todos los métodos de esta guía escriben CSV, que ambos abren. El CSV de Firexport y el del script empiezan con una marca de orden de bytes, así que Excel lee bien los nombres en cualquier idioma. Si en un CSV sin ella los nombres salen corruptos, impórtalo con Datos > Desde el texto/CSV (Data > From Text/CSV) y pon Origen de archivo (File Origin) en 65001: Unicode (UTF-8).',
  },
];
