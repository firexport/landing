import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in Spanish with the English name in parentheses (the console's
// language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        Los errores de App Check se producen en uno de dos pasos: cuando la app obtiene un token de su proveedor de
        certificación (Play Integrity, App Attest, reCAPTCHA) o cuando un servicio de Firebase verifica ese token. Si
        falla el primero, también falla el segundo, así que no te quedes en el error del servicio: busca primero el
        error del intercambio de tokens y corrige los valores registrados de tu plataforma. Los emuladores, los
        simuladores y localhost no pueden superar la certificación de por sí, así que usan un token de depuración.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Primero, encuentra el paso que falló.</strong> Si el intercambio de tokens terminó en un 403, el
            problema está en la configuración del proveedor; si solo el servicio rechaza las solicitudes, sin error de
            intercambio, el token falta o no es válido.{' '}
            <a className="underline underline-offset-2" href="#which-step">Distinguirlos por el mensaje</a>
          </li>
          <li>
            <strong>En desarrollo, usa un token de depuración.</strong> Los emuladores, los simuladores, localhost y las
            compilaciones con firma de depuración no superan la certificación real.{' '}
            <a className="underline underline-offset-2" href="#debug-token">Cómo registrarlo</a>
          </li>
          <li>
            <strong>Cada plataforma tiene valores que deben coincidir.</strong> En Android, el SHA-256 del certificado
            de firma; en Apple, el Team ID y el entorno production de App Attest; en la web, los dominios de la clave de
            reCAPTCHA. <a className="underline underline-offset-2" href="#platforms">Causas por plataforma</a>
          </li>
          <li>
            <strong>Desde el 2 de noviembre de 2026, App Check se aplica automáticamente a AI Logic.</strong> Solo
            puedes posponerlo hasta el 21 de enero de 2027.{' '}
            <a className="underline underline-offset-2" href="#ai-logic">Qué hacer</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">Encontrar por el mensaje el paso que falló</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Mensaje</th>
              <th>Paso que falló</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android: <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>Obtención del token. El servidor de App Check no aceptó el resultado de Play Integrity.</td>
            </tr>
            <tr>
              <td>
                Apple: <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>Obtención del token. No se aceptó el resultado de App Attest o DeviceCheck.</td>
            </tr>
            <tr>
              <td>
                Web: <code>HTTP status: 403. (appCheck/fetch-status-error)</code>, seguido de{' '}
                <code>appCheck/throttled</code>
              </td>
              <td>
                Obtención del token. No se aceptó el resultado de reCAPTCHA, y el SDK no vuelve a intentarlo durante 24
                horas.
              </td>
            </tr>
            <tr>
              <td>
                Cloud Storage: <code>Firebase App Check token is invalid.</code> (en el SDK web,{' '}
                <code>storage/unauthorized-app</code>)
              </td>
              <td>Uso del token. El token falta o no es válido.</td>
            </tr>
            <tr>
              <td>
                Funciones que admiten llamadas (callable): <code>functions/unauthenticated</code>
              </td>
              <td>
                Uso del token. Lo rechazó una función con <code>enforceAppCheck: true</code>. Un token de Auth
                incorrecto da el mismo código, así que se distinguen por la línea{' '}
                <code>AppCheck token was rejected</code> en el log de la función.
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database: <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>Uso del token. El token no es válido.</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic: <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                Uso del token. Consulta la sección <a href="#ai-logic">AI Logic</a>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Si no se obtiene el token, las solicitudes al servicio no llevan ningún token válido (el SDK web adjunta en su
        lugar un token ficticio). Por eso, aunque veas un error del lado del servicio, comprueba primero si en los logs
        aparece también un error al obtener el token. Tras un fallo, el SDK pospone los reintentos: en la web, 24 horas
        después de un 403 o un 404; en Android y Apple, 24 horas después de un 400 o un 404, y con los demás errores,
        hasta 4 horas. Ese estado solo se guarda en memoria, así que, después de corregir la configuración, reinicia la
        app o vuelve a cargar la página antes de comprobarlo.
      </p>

      <h2 id="debug-token">Token de depuración durante el desarrollo</h2>

      <p>
        Los emuladores y los simuladores no cuentan como dispositivos válidos, y las compilaciones de depuración que no
        están en Google Play no superan Play Integrity. Por norma, las claves de reCAPTCHA no incluyen localhost. En
        estos entornos, activa el proveedor de depuración y registra en la consola el token que aparece en los logs.
      </p>

      <ol>
        <li>
          <strong>Activa el proveedor de depuración solo en las compilaciones de desarrollo.</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>Ejecuta la app y busca el token de depuración en los logs.</strong> Los SDK actuales lo imprimen con
          el formato <code>{'Firebase App Check debug token: <UUID>'}</code> (en Android, en logcat; en Apple, en la
          consola de Xcode; en la web, en la consola del navegador).
        </li>
        <li>
          <strong>Registra el token.</strong> En la consola de Firebase, abre la pestaña Apps de App Check y, en el menú
          ⋮ de la app, elige Administrar tokens de depuración (Manage debug tokens). Puedes registrar hasta 20 por app.
        </li>
      </ol>

      <ul>
        <li>
          <strong>Los tokens cambian.</strong> Se crea uno nuevo en Android si borras los datos de la app o la
          reinstalas; en Apple, si la reinstalas, y en la web, si usas otro perfil del navegador o borras los datos del
          sitio. El token nuevo hay que volver a registrarlo.
        </li>
        <li>
          <strong>En CI, pasa un token que ya hayas registrado.</strong> En la web se usa la cadena del token en{' '}
          <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code>; en Android, el argumento de instrumentación{' '}
          <code>firebaseAppCheckDebugSecret</code>; en Apple, la variable de entorno del esquema{' '}
          <code>AppCheckDebugToken</code>, y en Flutter, el parámetro <code>debugToken</code>.
        </li>
        <li>
          <strong>Trata el token como una contraseña.</strong> No lo subas al repositorio, y deja el proveedor de
          depuración y el token fuera de las compilaciones de producción.
        </li>
      </ul>

      <h2 id="platforms">Causas por plataforma</h2>

      <h3 id="android">Android (Play Integrity)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Síntoma</th>
              <th>Causa</th>
              <th>Solución</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Solo falla en emuladores o compilaciones de depuración</th>
              <td>Los emuladores no son dispositivos válidos, y Google Play no conoce la firma de depuración.</td>
              <td>Token de depuración</td>
            </tr>
            <tr>
              <th scope="row">Falla la app descargada de Play</th>
              <td>
                Registraste el SHA-256 de la clave de carga. Con la firma de apps de Play, Google vuelve a firmar la
                app con la clave de firma de la app.
              </td>
              <td>
                Registrar en App Check el SHA-256 del certificado de la clave de firma de la app que aparece en la
                página Administrar la firma de apps de Play (Manage Play app signing) de Play Console
              </td>
            </tr>
            <tr>
              <th scope="row">Falla una app distribuida fuera de Play</th>
              <td>Por defecto, solo pasan las versiones de la app que Google Play reconoce (PLAY_RECOGNIZED).</td>
              <td>
                En la configuración de Play Integrity de App Check, cambiar PLAY_RECOGNIZED a No obligatorio (Not
                required) y subir la integridad mínima del dispositivo a Integridad del dispositivo (Device integrity)
              </td>
            </tr>
            <tr>
              <th scope="row">
                Falla a medida que crecen los usuarios (<code>TOO_MANY_REQUESTS</code>, -8)
              </th>
              <td>
                Los proyectos de Cloud que no están vinculados en Play Console tienen un límite de 10.000 solicitudes de
                Play Integrity al día.
              </td>
              <td>
                En la sección API de Play Integrity de Play Console, vincular el proyecto de Firebase con Vincular
                proyecto de Cloud (Link Cloud project) y, si hace falta, pedir un aumento de cuota. Solo se pueden
                vincular apps que estén en Google Play.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple (App Attest, DeviceCheck)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Síntoma</th>
              <th>Causa</th>
              <th>Solución</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Falla en el simulador</th>
              <td>El simulador no es un dispositivo válido.</td>
              <td>Token de depuración</td>
            </tr>
            <tr>
              <th scope="row">Solo fallan las compilaciones instaladas desde Xcode</th>
              <td>
                Al agregar la capability App Attest, el entorno queda en development, y App Check no acepta los
                resultados de ese entorno. Las compilaciones de TestFlight y de App Store siempre usan production.
              </td>
              <td>Poner App Attest Environment en production en el archivo de entitlements</td>
            </tr>
            <tr>
              <th scope="row">Falla en todos los dispositivos</th>
              <td>El Team ID registrado en Firebase no es el de la app.</td>
              <td>Ingresar el Team ID correcto de la app de Apple en la configuración del proyecto de Firebase</td>
            </tr>
            <tr>
              <th scope="row">Falla en Mac o en extensiones de app</th>
              <td>Son entornos que no admiten App Attest.</td>
              <td>
                Agregar DeviceCheck como proveedor de respaldo. Para DeviceCheck, registrar en App Check la clave (.p8)
                creada en el sitio para desarrolladores de Apple y su ID de clave
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter: el proveedor elegido no se usa en dispositivos reales</th>
              <td>
                Si se llama primero a <code>FirebaseApp.configure()</code> en AppDelegate, se ignora{' '}
                <code>providerApple</code>.
              </td>
              <td>
                Quitar <code>configure()</code> de AppDelegate y usar solo <code>Firebase.initializeApp()</code> en
                Dart
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web (reCAPTCHA)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Síntoma</th>
              <th>Causa</th>
              <th>Solución</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Solo falla en el sitio desplegado</th>
              <td>El dominio no está en la lista de dominios de la clave de reCAPTCHA.</td>
              <td>
                Agregar el dominio en la configuración de la clave. Puede tardar hasta 30 minutos en surtir efecto
              </td>
            </tr>
            <tr>
              <th scope="row">Falla en localhost</th>
              <td>Las claves de producción no incluyen localhost.</td>
              <td>Token de depuración</td>
            </tr>
            <tr>
              <th scope="row">Falla después de cambiar de clave</th>
              <td>La clase del proveedor y el valor registrado en Firebase no se corresponden.</td>
              <td>
                Clave Enterprise: <code>ReCaptchaEnterpriseProvider</code> en el código y la clave del sitio en
                Firebase. Clave v3: <code>ReCaptchaV3Provider</code> en el código y la clave secreta en Firebase
              </td>
            </tr>
            <tr>
              <th scope="row">Sigue fallando después de corregirlo</th>
              <td>Tras un 403 o un 404, el SDK no vuelve a intentar el intercambio de tokens durante 24 horas.</td>
              <td>Volver a cargar la página. Ese estado solo se guarda en memoria.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic: aplicación automática desde el 2 de noviembre de 2026</h2>

      <p>
        Desde el 2 de noviembre de 2026, Firebase aplica App Check automáticamente a Firebase AI Logic en los proyectos
        que no lo aplicaban. Las solicitudes sin un token válido se bloquean, y lo mismo pasa con las versiones de la
        app publicadas sin App Check. Hay dos errores de AI Logic que mencionan App Check.
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>El primero</strong> aparece cuando se llama sin un token de App Check válido a un modelo del que se
          abusa a menudo. Configura App Check y aplícalo. Durante el desarrollo, usa el proveedor de depuración.
        </li>
        <li>
          <strong>El segundo</strong> aparece cuando el proyecto se consideró inactivo y no aplica App Check. Si ya lo
          aplicas y aun así aparece, revisa la protección contra repeticiones (replay protection): si está activada,
          también en el modo Monitor only, solo se aceptan los tokens de uso limitado (limited-use tokens).
        </li>
      </ul>

      <p>
        Si todavía hay usuarios con versiones sin App Check, puedes posponer la aplicación forzosa. Basta con cambiar la
        fecha del selector Aplicación (Enforces) en la fila de Firebase AI Logic de la pestaña APIs de App Check; el 21
        de enero de 2027 es la última fecha posible. Si la fila ya dice Aplicada (Enforced), para levantarla tienes que
        cambiar la fecha y, después, en Configurar (Set up) de esa fila, poner la Protección de referencia (Baseline
        protection) en Unenforced (monitoring only) y la protección contra repeticiones en Disabled. Google no lo recomienda, así que publica antes de esa fecha una versión
        con App Check.
      </p>

      <h2 id="before-enforcing">Antes de aplicarlo a otros servicios</h2>

      <ul>
        <li>
          <strong>Mira primero las métricas.</strong> La pestaña APIs de App Check divide las solicitudes de cada
          servicio en verificadas (Verified), de cliente desactualizado (Outdated client, sin token), de origen
          desconocido (Unknown origin) y no válidas (Invalid). Con App Check aplicado, solo pasan las solicitudes
          verificadas, así que aplícalo cuando casi todas las solicitudes recientes estén verificadas.
        </li>
        <li>
          <strong>Las versiones antiguas de la app quedan bloqueadas.</strong> Las versiones sin el SDK de App Check ven
          rechazadas sus solicitudes en cuanto lo aplicas.
        </li>
        <li>
          <strong>Tarda hasta 15 minutos en surtir efecto.</strong> No juzgues el resultado justo después de activar la
          aplicación forzosa.
        </li>
        <li>
          <strong>
            En Cloud Functions, App Check solo se puede aplicar a las funciones que admiten llamadas.
          </strong>{' '}
          Hay que agregar <code>enforceAppCheck: true</code> y volver a desplegar para que surta efecto. Las
          funciones <code>onRequest</code> quedan fuera de la aplicación forzosa de App Check, así que verifica el
          token tú mismo con el Admin SDK.
        </li>
      </ul>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>Descripción general de App Check</Ext>,{' '}
          <Ext href={SRC.enforcement}>habilitar la aplicación forzosa</Ext>,{' '}
          <Ext href={SRC.metrics}>supervisar las métricas</Ext>,{' '}
          <Ext href={SRC.debugTokenLimit}>límite de tokens de depuración (REST)</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Proveedor de Play Integrity</Ext>,{' '}
          <Ext href={SRC.playQuota}>cuota de Play Integrity</Ext>,{' '}
          <Ext href={SRC.androidDebug}>proveedor de depuración para Android</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>Proveedor de App Attest</Ext>,{' '}
          <Ext href={SRC.deviceCheck}>proveedor de DeviceCheck</Ext>,{' '}
          <Ext href={SRC.appleDebug}>proveedor de depuración para Apple</Ext>,{' '}
          <Ext href={SRC.appAttestEnvironment}>entorno de App Attest (Apple)</Ext>,{' '}
          <Ext href={SRC.appAttestSupport}>dónde se puede usar App Attest (Apple)</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>Proveedor de reCAPTCHA Enterprise</Ext>,{' '}
          <Ext href={SRC.recaptchaV3}>proveedor de reCAPTCHA v3</Ext>,{' '}
          <Ext href={SRC.recaptchaKey}>crear una clave de reCAPTCHA</Ext>,{' '}
          <Ext href={SRC.webDebug}>proveedor de depuración para la web</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Proveedor de depuración para Flutter</Ext>,{' '}
          <Ext href={SRC.flutterActivate}>
            <code>activate()</code> de <code>firebase_app_check</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>App Check para AI Logic</Ext>,{' '}
          <Ext href={SRC.aiLogicErrors}>códigos de error de AI Logic</Ext>,{' '}
          <Ext href={SRC.functions}>App Check para Cloud Functions</Ext>,{' '}
          <Ext href={SRC.customBackend}>verificar tokens en tu propio backend</Ext>
        </li>
        <li>
          Código fuente de los SDK: <Ext href={SRC.jsThrottle}>límite de reintentos en la web</Ext>,{' '}
          <Ext href={SRC.jsPlaceholder}>token ficticio en la web</Ext>,{' '}
          <Ext href={SRC.jsStorage}>rechazo de Storage</Ext>,{' '}
          <Ext href={SRC.androidError}>mensaje de error de Android</Ext>,{' '}
          <Ext href={SRC.androidBackoff}>reintentos en Android</Ext>,{' '}
          <Ext href={SRC.appleBackoff}>reintentos en Apple</Ext>,{' '}
          <Ext href={SRC.callableServer}>rechazo de las funciones que admiten llamadas</Ext>
        </li>
      </ul>
    </>
  );
}
