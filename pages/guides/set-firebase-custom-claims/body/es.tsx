import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// Spanish. Console controls are named in Spanish with the English name in parentheses (the console's language follows
// the account and may be English).
export default function Body() {
  return (
    <>
      <h1>Cómo asignar reclamaciones personalizadas en Firebase Authentication</h1>

      <p className="lead">
        Las reclamaciones personalizadas (custom claims) son valores que adjuntas a un usuario de Firebase, como{' '}
        <code>admin: true</code>, y que viajan en su token de ID. Es así como la mayoría de las apps le dan a un usuario
        un rol que las reglas de seguridad y un backend pueden comprobar. Firebase console no puede asignarlas, y ni
        siquiera las muestra: Authentication &gt; Usuarios (Users) no tiene ningún campo para reclamaciones. Se asignan
        con el Admin SDK, y hay tres formas de hacerlo, según quién otorgue el rol y con qué frecuencia.
      </p>

      <Updated date={guide.updated}>Firexport, la extensión del método 1, es nuestra. Los métodos 2 y 3 no la necesitan.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Un rol para uno o unos pocos usuarios, ahora mismo',
            what: 'asígnalo desde la pestaña Usuarios (Users) con una extensión del navegador.',
            anchor: 'firebase-console',
            method: 'Método 1',
          },
          {
            when: 'La misma reclamación para muchos usuarios, desde una terminal',
            what: 'un script corto con el Admin SDK.',
            anchor: 'admin-sdk-script',
            method: 'Método 2',
          },
          {
            when: 'Roles que otorgan los propios administradores de tu app',
            what: 'una Cloud Function invocable.',
            anchor: 'cloud-function',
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
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Configuración</th>
              <td>Instalar una extensión de Chrome, conectar tu cuenta de Google</td>
              <td>Node.js y credenciales de Google Cloud</td>
              <td>Una función desplegada y código en tu app</td>
            </tr>
            <tr>
              <th scope="row">Quién asigna las reclamaciones</th>
              <td>Tú, en la consola</td>
              <td>Tú, en una terminal</td>
              <td>Los administradores de tu app</td>
            </tr>
            <tr>
              <th scope="row">Reclamaciones existentes</th>
              <td>Se muestran, y se conservan salvo que las borres</td>
              <td>Se conservan, y las nuevas se combinan con ellas</td>
              <td>Se conservan, y las nuevas se combinan con ellas</td>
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

      <h2 id="firebase-console">1. Asignar reclamaciones en Firebase console con Firexport</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> es una extensión gratuita de Chrome que
        agrega <strong>Editar usuario</strong> al menú ⋮ de cada usuario en Authentication &gt; Usuarios (Users). Su
        ventana muestra las reclamaciones personalizadas del usuario como filas que puedes agregar, cambiar y borrar,
        junto a su correo, contraseña, perfil y proveedores de acceso. Guarda con una cuenta de Google que tú conectas,
        así que no hay que configurar ninguna clave de cuenta de servicio ni código.
      </p>

      <ol>
        <li>
          Instala <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport desde Chrome Web Store</a>.
        </li>
        <li>
          En Firebase console, abre <strong>Authentication</strong> &gt; <strong>Usuarios (Users)</strong>.
        </li>
        <li>
          Pasa el cursor sobre la fila del usuario, haz clic en el ⋮ que hay en su extremo derecho y luego en{' '}
          <strong>Editar usuario</strong>.
        </li>
        <li>
          La primera vez, la ventana te pide <strong>Conectar cuenta de Google</strong>: elige la cuenta con la que
          accediste a la consola y, en la ventana de Google, permite que administre los usuarios de Firebase
          Authentication.
        </li>
        <li>
          En <strong>Reclamaciones personalizadas</strong>, haz clic en <strong>Agregar reclamación</strong>, escribe su
          nombre, como <code>admin</code>, y elige un tipo: string, number, boolean, object, array o null. Los tipos
          object y array llevan más filas dentro.
        </li>
        <li>
          Haz clic en <strong>Guardar</strong>. Solo se guarda lo que cambiaste, y las demás reclamaciones del usuario se
          quedan como estaban.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Qué comprueba la ventana</h3>

      <ul>
        <li>
          Tamaño. Firebase admite como máximo 1.000 bytes de reclamaciones por usuario. La ventana cuenta los bytes
          mientras escribes y no guarda si se pasa del límite.
        </li>
        <li>
          Nombres reservados. Una reclamación de primer nivel no puede usar un nombre que Firebase reserva para sus
          propios campos del token, como <code>sub</code>, <code>aud</code>, <code>exp</code> o{' '}
          <code>firebase</code>. La ventana la marca antes de que guardes.
        </li>
        <li>
          Cambios de otra persona. Si el usuario cambió después de que abriste la ventana, no se guarda nada, y puedes
          leer los valores más recientes y volver a intentarlo.
        </li>
      </ul>

      <p>
        Para ver las reclamaciones de un usuario sin cambiar nada, haz clic en el ícono de información al inicio de las
        acciones de la fila: su tarjeta muestra el registro completo del usuario, reclamaciones personalizadas incluidas.
        Para dar un rol a un usuario que todavía no existe, el menú ⋮ del botón <strong>Agregar usuario</strong> tiene{' '}
        <strong>Avanzado</strong>, que acepta reclamaciones junto con lo demás. Al guardar se usan los permisos de la
        cuenta conectada, que deben incluir la administración de usuarios de Firebase Authentication. Los datos de tus
        usuarios van de tu navegador directamente a Google, y nunca a nosotros. Editar usuario es gratis en un
        proyecto, el proyecto activo, y en todos con Pro.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="La tarjeta de detalles del usuario que Firexport agrega a Authentication > Usuarios, con las reclamaciones personalizadas del usuario, role admin y team support, cerca del final"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>
          La tarjeta del ícono de información enseña las reclamaciones que la consola no muestra: aquí, un rol y un
          equipo.
        </figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Asigna y revisa reclamaciones personalizadas de Firebase desde la consola, sin scripts ni claves de cuenta de
        servicio.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Asignar reclamaciones con un script del Admin SDK</h2>

      <p>
        Para dar la misma reclamación a muchos usuarios, o para tenerla en un script que puedas volver a ejecutar, usa
        el Firebase Admin SDK desde Node.js. El script de abajo recibe las reclamaciones en JSON y cualquier cantidad de
        UID o correos, y combina las reclamaciones con las que ya tiene cada usuario. Necesita una cuenta que pueda
        administrar usuarios: un Propietario o Editor del proyecto, o el rol Administrador de Firebase Authentication.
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
          Guarda el script de abajo como <code>set-claims.mjs</code>, reemplaza <code>your-project-id</code> y
          ejecuta <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code>.
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> reemplaza todas las reclamaciones de un usuario por lo que le pases. Por eso
          el script lee primero las reclamaciones actuales: llamarlo solo con <code>{'{"admin":true}'}</code> borraría
          las demás.
        </li>
        <li>
          Un valor <code>null</code> quita esa reclamación, así que <code>{'{"admin":null}'}</code> retira el rol.
        </li>
        <li>
          Con reclamaciones de más de 1.000 bytes, o con un nombre reservado, el Admin SDK lanza un error, y ese usuario
          conserva las reclamaciones que tenía.
        </li>
      </ul>

      <h2 id="cloud-function">3. Dejar que los administradores de tu app asignen reclamaciones con una Cloud Function</h2>

      <p>
        Cuando los roles forman parte de tu app, por ejemplo una pantalla de administración donde se nombran
        moderadores, el Admin SDK tiene que ejecutarse en un servidor que tú controlas. Lo habitual es una Cloud
        Function invocable. La de abajo permite que un usuario cuyo token ya dice <code>admin: true</code> asigne
        reclamaciones a otro usuario. Desplegar funciones requiere el plan Blaze.
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>Despliégala con <code>firebase deploy --only functions</code> y luego llámala desde la app:</p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        Alguien tiene que ser el primer administrador. Dale a esa cuenta su reclamación <code>admin</code> con el
        método 1 o el 2.
      </p>

      <h2 id="use-claims">Cuándo surten efecto las nuevas reclamaciones y cómo usarlas</h2>

      <p>
        Las reclamaciones viven en el token de ID, que Firebase actualiza más o menos una vez por hora. Un usuario ve las
        nuevas reclamaciones en la siguiente actualización o en su siguiente inicio de sesión. Para obtenerlas de
        inmediato, la app puede llamar a <code>getIdToken(true)</code> en el usuario que inició sesión y luego leerlas
        con <code>getIdTokenResult()</code>. Las reglas de seguridad las leen de{' '}
        <code>request.auth.token</code>:
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          Las reclamaciones son para el acceso, no para datos de perfil. Van en cada solicitud, y Firebase las limita a
          1.000 bytes.
        </li>
        <li>
          El usuario puede leer sus propias reclamaciones decodificando su token, así que no guardes secretos en ellas.
        </li>
        <li>
          Para tener las reclamaciones de todos los usuarios en un solo archivo, exporta los usuarios. La{' '}
          <Link href={guidePath('export-firebase-auth-users')}>guía para exportar usuarios de Firebase Auth</Link>{' '}
          muestra tres formas.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: '¿Se pueden asignar reclamaciones personalizadas en Firebase console?',
    answer:
      'No solo con la consola. Authentication > Usuarios (Users) no tiene ningún campo para reclamaciones personalizadas y no las muestra. Se asignan con el Admin SDK, desde un script, un servidor o una Cloud Function, o con una extensión del navegador como Firexport, que agrega Editar usuario a la pestaña Usuarios (Users).',
  },
  {
    question: '¿Cómo veo las reclamaciones personalizadas de un usuario?',
    answer:
      'La consola no las muestra. Con el Admin SDK, getUser(uid) las devuelve como customClaims. En la app, getIdTokenResult() las devuelve como claims para el usuario que inició sesión. Firexport las muestra en la tarjeta de información de cada fila en Authentication > Usuarios (Users).',
  },
  {
    question: '¿Por qué mi app no ve las nuevas reclamaciones personalizadas?',
    answer:
      'Las reclamaciones se leen del token de ID, y el token actual del usuario se emitió antes de que las asignaras. Firebase lo actualiza en menos de una hora, y un nuevo inicio de sesión obtiene uno nuevo. Para recogerlas de inmediato, llama a getIdToken(true) en el usuario que inició sesión.',
  },
  {
    question: '¿setCustomUserClaims reemplaza las reclamaciones existentes?',
    answer:
      'Sí. Establece como reclamaciones del usuario exactamente el objeto que le pases, así que se elimina cualquier reclamación que no esté en él. Lee las reclamaciones actuales con getUser() y combina tu cambio con ellas, como hace el script de arriba. Pasar null las elimina todas.',
  },
  {
    question: '¿Qué tamaño pueden tener las reclamaciones personalizadas de Firebase?',
    answer:
      'Como máximo 1.000 bytes para todas las reclamaciones de un usuario juntas, en JSON. Los nombres de primer nivel que Firebase usa para sus propios campos del token están reservados: acr, amr, at_hash, aud, auth_time, azp, cnf, c_hash, exp, firebase, iat, iss, jti, nbf, nonce y sub.',
  },
];
