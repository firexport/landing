import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in Spanish with the English name in parentheses (the console's
// language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        <code>ApiException: 10</code> del antiguo SDK de Google Sign-In y{' '}
        <code>[28444] Developer console is not set up correctly</code> de Credential Manager son el mismo problema de
        configuración. Significan que la app que pide iniciar sesión (su nombre de paquete y el SHA-1 del certificado
        que firmó esta compilación), o el ID de cliente web que pasó, no coincide con lo registrado en el proyecto. Lo
        que hay que corregir es el registro, no el código. Primero, comprueba que el SHA-1 de la clave que firmó la
        compilación que estás ejecutando esté en Firebase.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Es el mismo error con otro nombre.</strong> 10 es el <code>DEVELOPER_ERROR</code> del SDK antiguo,
            y 28444, el mensaje con el mismo significado que devuelve Credential Manager. La causa es el nombre de
            paquete, el SHA-1 de firma o el ID de cliente web.{' '}
            <a className="underline underline-offset-2" href="#same-error">Distinguir los errores</a>
          </li>
          <li>
            <strong>Registra el SHA-1 de la clave que firmó la compilación en ejecución.</strong> La clave de
            depuración, la clave de carga y la clave de firma de la app de Google Play son todas distintas.{' '}
            <a className="underline underline-offset-2" href="#sha1">SHA-1 por compilación</a>
          </li>
          <li>
            <strong>
              En <code>serverClientId</code> va el ID de cliente web.
            </strong>{' '}
            No el ID de cliente de Android. <a className="underline underline-offset-2" href="#client-id">Qué poner</a>
          </li>
          <li>
            <strong>El SDK antiguo se eliminó en agosto de 2026.</strong> En Credential Manager, el mismo error de
            configuración también puede parecer una cancelación del usuario.{' '}
            <a className="underline underline-offset-2" href="#credential-manager">Al migrar</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">Cómo distinguir los errores</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Error</th>
              <th>Dónde aparece</th>
              <th>Qué significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>El antiguo Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. La app está mal configurada.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. En <code>google_sign_in</code> 7 de Flutter,{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>
                Es un código no documentado. Como dice el mensaje, la configuración de OAuth no coincide con la app.
              </td>
            </tr>
            <tr>
              <td>Se cancela sin que el usuario cancele</td>
              <td>
                Credential Manager (<code>GetCredentialCancellationException</code>, <code>canceled</code> en Flutter)
              </td>
              <td>A veces, los errores de configuración se notifican como una cancelación.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>El antiguo Google Sign-In for Android</td>
              <td>
                Según la documentación de Firebase, no se configuró el correo electrónico de asistencia o falta una
                clave SHA.
              </td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                No es un problema de configuración. El dispositivo no tiene una Cuenta de Google, o la solicitud está
                configurada para mostrar solo las cuentas que ya iniciaron sesión en esta app (
                <a href="#credential-manager">más abajo</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Los tres primeros tienen las mismas causas. La documentación del plugin de Flutter (
        <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>) señala como causas habituales de los errores de
        configuración un SHA de firma ausente o incorrecto en una compilación, un nombre de paquete incorrecto del lado
        del servidor y un <code>serverClientId</code> ausente o incorrecto. Revísalas en ese orden.
      </p>

      <h2 id="sha1">El SHA-1 de la clave que firmó esta compilación</h2>

      <p>
        Google reconoce a la app que pide iniciar sesión por su nombre de paquete y por el SHA-1 del certificado que
        firmó el APK. El nombre de paquete es el <code>applicationId</code> de <code>build.gradle</code> (incluido el
        sufijo que le agregue el tipo de compilación), y debe coincidir con el de la app para Android registrada en
        Firebase. La firma depende de cómo se instaló la app.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Compilación instalada</th>
              <th>Firmada con</th>
              <th>Dónde ver el SHA-1</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Compilación de depuración ejecutada desde Android Studio</th>
              <td>El almacén de claves de depuración de este equipo (cambia de un equipo a otro)</td>
              <td>
                La entrada debug de <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Compilación de lanzamiento que firmaste e instalaste tú</th>
              <td>Tu clave de carga (de lanzamiento)</td>
              <td>
                La entrada release de <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">App instalada desde Google Play (cualquier segmento)</th>
              <td>La clave de firma de la app que posee Google</td>
              <td>La página Administrar la firma de apps de Play (Manage Play app signing) de Play Console</td>
            </tr>
            <tr>
              <th scope="row">App instalada con Uso compartido interno de apps (Internal app sharing)</th>
              <td>El certificado de prueba interna de Play</td>
              <td>
                Certificado de prueba interna (Internal test certificate), en la página Uso compartido interno de apps
                de Play Console
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        Agrega el SHA-1 que encontraste a las huellas digitales del certificado SHA (SHA certificate fingerprints) de la
        app para Android, en Configuración del proyecto (Project settings) &gt; General &gt; Tus apps (Your apps) de la
        consola de Firebase, y vuelve a descargar <code>google-services.json</code> para reemplazar el tuyo. Firebase
        crea el cliente de OAuth para Android de esa huella digital. Si registras todas las claves que usas, el inicio
        de sesión funciona sin importar cómo se haya instalado la app.
      </p>

      <ul>
        <li>
          <strong>Si funciona cuando la instalas tú, pero falla cuando viene de Play,</strong> falta la clave de firma
          de la app. Play vuelve a firmar la app con la clave de firma de la app que posee Google, no con tu clave de
          carga.
        </li>
        <li>
          <strong>Las apps nuevas</strong> quedan firmadas por Play con tres claves de forma predeterminada (firma
          lista para criptografía cuántica). En ese caso, la Ayuda de Play Console te indica que registres las tres huellas
          digitales con tus proveedores de API.
        </li>
        <li>
          <strong>Un mismo par de nombre de paquete y SHA-1</strong> solo se puede registrar en un proyecto, contando
          todos los proyectos de Firebase y Google Cloud. Si separas los proyectos de desarrollo y de producción, dale a
          cada compilación su propio nombre de paquete.
        </li>
      </ul>

      <h2 id="client-id">En serverClientId va el ID de cliente web</h2>

      <p>
        En <code>serverClientId</code> va el ID de cliente de OAuth de la aplicación web de tu proyecto de Google Cloud.
        Es el valor que se usa como público (audience) de los tokens de ID de Google, así que no debe ir ahí el ID de
        cliente de Android. En un proyecto de Firebase, es la entrada de <code>google-services.json</code> con{' '}
        <code>client_type</code> 3, que el complemento google-services convierte en{' '}
        <code>R.string.default_web_client_id</code>.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            <code>google_sign_in</code> 7 de Flutter
          </strong>{' '}
          lee ese valor aunque no le pases <code>serverClientId</code> si <code>google-services.json</code> tiene una
          entrada de cliente web. Si no la tiene, agrega una app web al proyecto de Firebase y vuelve a descargar el
          archivo. En Android, <code>clientId</code> no se usa.
        </li>
        <li>
          <strong>Si 28444 apareció por primera vez al actualizar de 6.x a 7,</strong> sospecha de{' '}
          <code>serverClientId</code>. El equipo de Flutter explica que el SDK antiguo que usaba 6.x no siempre validaba
          este valor, así que un valor incorrecto pudo haber funcionado (
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">Al pasar del SDK antiguo a Credential Manager</h2>

      <p>
        Las API del antiguo Google Sign-In for Android se eliminaron en <code>play-services-auth</code> 22.0.0 (26 de
        agosto de 2026). Si usas esa versión o una posterior, el código de inicio de sesión hecho con{' '}
        <code>GoogleSignInClient</code> no compila, así que migra a Credential Manager.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>SDK antiguo</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                La pantalla de inicio de sesión de <code>GoogleSignInClient</code>
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code> (botón) o <code>GetGoogleIdOption</code> (hoja inferior)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> con <code>setFilterByAuthorizedAccounts(true)</code> y{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                El mismo ID de cliente web en <code>serverClientId</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> o una cancelación
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            El valor predeterminado de <code>setFilterByAuthorizedAccounts</code> es <code>true</code>.
          </strong>{' '}
          Los usuarios que nunca iniciaron sesión en esta app reciben <code>NoCredentialException</code>, así que, para
          el registro y el primer inicio de sesión, ponlo en <code>false</code> o usa el flujo del botón.
        </li>
        <li>
          <strong>En el emulador, inicia sesión con una Cuenta de Google.</strong> Usa una imagen del sistema con Google
          APIs. Si el dispositivo no tiene ninguna cuenta, aparece <code>NoCredentialException</code>.
        </li>
      </ul>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>notas de la versión de los Servicios de Play</Ext>: qué significa 10 y la eliminación
          de las API de Google Sign-In
        </li>
        <li>
          <Ext href={SRC.migration}>Migrar desde el antiguo Google Sign-In</Ext>,{' '}
          <Ext href={SRC.implementation}>implementar Sign in with Google con Credential Manager</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>solución de problemas de Credential Manager</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Autenticar con Google en Android (Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>preguntas frecuentes sobre problemas de Firebase en Android</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>el complemento google-services</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>huellas digitales SHA y clientes de OAuth (Ayuda de Firebase)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>Clientes de OAuth (Ayuda de Google Cloud)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>obtener el SHA-1</Ext>,{' '}
          <Ext href={SRC.playSigning}>firma de apps de Play</Ext>,{' '}
          <Ext href={SRC.internalSharing}>uso compartido interno de apps</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext> (donde se reporta 28444),{' '}
          <Ext href={SRC.codelab}>codelab de Sign in with Google</Ext>
        </li>
      </ul>
    </>
  );
}
