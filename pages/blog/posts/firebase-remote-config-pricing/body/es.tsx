import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// Spanish. The same article as en.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in Spanish with the English name in parentheses (the console's
// language follows the account and may be English).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('es');

export default function Body() {
  return (
    <>
      <p className="lead">
        Desde el 1 de septiembre de 2026, el precio de Firebase Remote Config depende de cuántas veces las apps hacen
        fetch de su configuración. Los primeros 100.000 fetches al día son gratis en todos los planes. Por encima de
        eso, los proyectos en Blaze pagan por fetch y los proyectos en Spark terminan limitados. La mayoría de las apps
        se quedan por debajo del límite. Que la tuya lo haga depende menos de cuántos usuarios tengas que de un ajuste
        en tu código: el intervalo mínimo de fetch.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Menos de 100.000 fetches al día</strong> por proyecto: no cambia nada, ni en Spark ni en Blaze.{' '}
            <a className="underline underline-offset-2" href="#count">Cómo comprobarlo</a>
          </li>
          <li>
            <strong>Un proyecto existente en Spark por encima del límite</strong>: pasarse a Blaze antes del 15 de
            noviembre de 2026 mueve el inicio de la facturación del 1 de diciembre de 2026 al 1 de febrero de 2027.{' '}
            <a className="underline underline-offset-2" href="#dates">Las fechas</a>
          </li>
          <li>
            <strong>Por encima del límite en Blaze</strong>: 0,06 US$ por cada 10.000 fetches, y 0,01 US$ por cada
            10.000 por encima de 10 millones al día. 1 millón de fetches al día son unos 162 US$ al mes.{' '}
            <a className="underline underline-offset-2" href="#estimate">Tu estimación</a>
          </li>
          <li>
            <strong>El intervalo predeterminado de 12 horas</strong> deja cada dispositivo en unos dos fetches al día.
            Un intervalo más corto, <code>fetch(0)</code>, las actualizaciones en tiempo real y las cargas del lado del
            servidor son lo que hace que las apps se pasen.{' '}
            <a className="underline underline-offset-2" href="#reduce">Las soluciones</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">Los precios</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark (sin costo)</th>
              <th>Blaze (pago por uso)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Hasta 100.000 fetches al día</th>
              <td>Gratis</td>
              <td>Gratis</td>
            </tr>
            <tr>
              <th scope="row">De 100.001 a 10.000.000 al día</th>
              <td>Limitados, tras un periodo de gracia de 30 días</td>
              <td>0,06 US$ por cada 10.000 (0,000006 US$ cada uno)</td>
            </tr>
            <tr>
              <th scope="row">Más de 10.000.000 al día</th>
              <td>Limitados</td>
              <td>0,01 US$ por cada 10.000 (0,000001 US$ cada uno)</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing, lanzamientos, personalización</th>
              <td>Incluidos</td>
              <td>Incluidos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          Los 100.000 son <strong>por proyecto</strong>. Una app de Android, una app de iOS y un sitio web del mismo
          proyecto los comparten.
        </li>
        <li>
          Son <strong>por día</strong>, y un día tranquilo no compensa uno con mucha actividad. Un día de lanzamiento con
          un millón de fetches cuesta 5,40 US$ aunque el resto del mes se quede por debajo de 100.000.
        </li>
        <li>
          No tienes que cambiar tu código ni tu versión del SDK. Firebase mide los fetches de su lado, en los dos planes.
        </li>
      </ul>

      <h2 id="dates">Cuándo llega el nuevo precio a tu proyecto</h2>

      <p>
        Los proyectos que activaron Remote Config antes del 1 de septiembre de 2026 tienen primero un periodo de
        transición. Cuál les toca depende del plan en el que esté el proyecto:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Tu proyecto</th>
              <th>Las nuevas reglas se aplican desde</th>
              <th>Más de 100.000 fetches al día</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empezó a usar Remote Config el 1 de septiembre de 2026 o después</td>
              <td>Ya se aplican</td>
              <td>Spark: se limitan tras 30 días. Blaze: se facturan.</td>
            </tr>
            <tr>
              <td>Existente, en Blaze</td>
              <td>1 de febrero de 2027</td>
              <td>Se facturan. No hay que hacer nada.</td>
            </tr>
            <tr>
              <td>Existente, en Spark, pasado a Blaze antes del 15 de noviembre de 2026</td>
              <td>1 de febrero de 2027</td>
              <td>Se facturan</td>
            </tr>
            <tr>
              <td>Existente, que se queda en Spark</td>
              <td>1 de diciembre de 2026</td>
              <td>Se limitan tras 30 días</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La página de precios no dice qué pasa con un proyecto de Spark que se pase a Blaze entre el 15 de noviembre y el
        1 de diciembre. Si es lo que piensas hacer, cuenta con que la facturación empiece el 1 de diciembre.
      </p>

      <h3 id="upgrade-before-november-15">¿Deberías pasarte a Blaze antes del 15 de noviembre?</h3>

      <ul>
        <li>
          <strong>Si tu proyecto hace menos de 100.000 fetches al día</strong>, no. Spark sigue funcionando como antes, y
          Blaze también.
        </li>
        <li>
          <strong>Si hace más, o está cerca</strong>, pasarte antes del 15 de noviembre te da dos meses, diciembre y
          enero, para reducir los fetches antes de que se facture nada. La alternativa en Spark es la limitación, que
          para la mayoría de las apps es peor que unos pocos dólares.
        </li>
        <li>
          Blaze vincula el proyecto a una cuenta de Cloud Billing y no tiene límite de gasto. Los demás productos
          conservan su uso sin costo, y solo pagas lo que lo supere. Configura una alerta de presupuesto al pasarte (
          <a href="#alerts">más abajo</a>).
        </li>
      </ul>

      <h3 id="throttling">Qué significa la limitación en Spark</h3>

      <p>
        El primer día en que un proyecto de Spark supera los 100.000 fetches empieza un periodo de gracia de 30 días,
        durante el cual se sigue atendiendo cada fetch. La cuenta regresiva no se pausa ni se reinicia si mientras tanto
        el uso vuelve a bajar del límite. Desde el día 31, se rechazan los fetches de cada día que pasen de los 100.000.
        La app sigue funcionando, pero un dispositivo cuyo fetch se rechaza se queda con los valores que ya tiene, o con
        los valores predeterminados de la app: no le llega un lanzamiento, una prueba A/B ni un interruptor de
        emergencia (kill switch). Los administradores del proyecto reciben correos y ven un banner en la consola a
        medida que el uso se acerca al límite, así que un aviso en tu bandeja de entrada es el momento de revisar.
      </p>

      <h2 id="count">Cuenta tus fetches</h2>

      <p>Un fetch es una solicitud que llega al servidor de Remote Config:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Cuenta</th>
              <th>No cuenta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> y <code>fetchAndActivate()</code> cuando van al servidor
              </td>
              <td>
                Las mismas llamadas dentro del intervalo mínimo de fetch, que el SDK responde desde el dispositivo
              </td>
            </tr>
            <tr>
              <td>La descarga después de una actualización en tiempo real</td>
              <td>Mantener abierta la conexión en tiempo real</td>
            </tr>
            <tr>
              <td>Leer la plantilla con la API REST o un Admin SDK, Remote Config del lado del servidor incluido</td>
              <td>
                <code>activate()</code>, <code>getString()</code> y cualquier otra lectura de valores en el dispositivo
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Las llamadas que otros productos de Firebase hacen internamente tampoco cuentan. Para ver cuántos fetches hace tu
        proyecto:
      </p>

      <ul>
        <li>
          <strong>Firebase console</strong>:{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">Uso y facturación (Usage and billing)</a>, sección Remote
          Config. En Spark, la tarjeta de progreso de la cuota muestra los fetches del día frente a los 100.000. En Blaze,
          un gráfico de barras reparte cada día entre los niveles de precio.
        </li>
        <li>
          <strong>Consola de Google Cloud</strong>: IAM y administración &gt; Cuotas y límites del sistema (IAM &amp;
          Admin &gt; Quotas &amp; System Limits), filtrado por <code>firebaseremoteconfig.googleapis.com</code>, en
          cualquiera de los dos planes. En Blaze, los informes de Cloud Billing muestran los cargos con el SKU{' '}
          <em>Fetch Requests</em>: <code>37B1-4623-6F54</code> para los proyectos creados el 1 de
          septiembre de 2026 o después, y <code>598C-0184-404A</code> para los anteriores.
        </li>
      </ul>

      <p>
        Luego divide los fetches de un día típico entre los usuarios activos de ese día en Analytics. Con el intervalo
        predeterminado de 12 horas y sin listener en tiempo real, un dispositivo no puede hacer más de unos dos fetches
        al día, así que el resultado es 2 o menos, algo más si muchos usuarios tienen la app en varios dispositivos o
        entran a tu sitio web desde varios navegadores. Si da bastante más de 2, algo en tu código se salta el
        intervalo, y la <a href="#reduce">sección sobre fetches de más</a> muestra dónde buscar.
      </p>

      <h2 id="estimate">Cuánto pagará tu app</h2>

      <p>
        Los fetches diarios son los usuarios activos diarios multiplicados por los fetches por usuario al día. Ingresa
        tus propias cifras, o las que esperas después de un lanzamiento:
      </p>

      <FetchCalculator lang="es" />

      <p>Algunos tamaños, en Blaze, para un mes de 30 días idénticos:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Usuarios activos diarios</th>
              <th>Fetches por usuario</th>
              <th>Fetches al día</th>
              <th>Un mes en Blaze</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Con un millón de usuarios diarios, pasar de 10 fetches por usuario a 2 ahorra unos 1.440 US$ al mes. Visto al
        revés, estos son los usuarios diarios que caben en los 100.000 gratis:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fetches por usuario al día</th>
              <th>Gratis hasta unos</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} usuarios activos diarios</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">De dónde salen los fetches de más y cómo reducirlos</h2>

      <p>
        Todos los métodos de fetch comprueban primero el intervalo mínimo de fetch. Dentro de él, el SDK devuelve los
        valores que ya tiene y no se hace ninguna solicitud. Así que los fetches que hace una app dependen de cómo esté
        configurado ese intervalo, y de las pocas cosas que se lo saltan. Empieza por encontrar cada lugar donde tu
        código lo configura o se lo salta:
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. Un intervalo de fetch corto que se quedó en producción</h3>

      <p>
        El valor predeterminado es de 12 horas en Android, en las plataformas de Apple, en la web y en Flutter. Los
        valores más cortos vienen de configuraciones de desarrollo y de ejemplos: el propio código de primeros pasos de
        Firebase para Flutter usa una hora “para permitir actualizaciones frecuentes”, y muchos tutoriales lo copian. Si
        se publica tal cual, una hora permite que cada dispositivo haga un fetch por cada sesión que empiece una hora
        después del último fetch, hasta 24 veces al día. Deja los valores cortos para las compilaciones de depuración:
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        Para valores que cambian poco, Firebase sugiere ir más allá, a 24 o 48 horas. Si acortaste el intervalo para que
        los cambios lleguen rápido a los usuarios, las actualizaciones en tiempo real (<a href="#real-time">4</a>) lo
        consiguen con un fetch por cambio en lugar de uno por sesión.
      </p>

      <h3 id="fetch-zero">2. Un fetch(0) que vino de una solución para “Remote Config no se actualiza”</h3>

      <p>
        Una respuesta habitual a “mis nuevos valores no aparecen” es pasar un intervalo de cero a la llamada de fetch. En
        Android y en las plataformas de Apple, ese argumento se impone a la configuración, así que la llamada va al
        servidor cada vez, sin importar cómo esté configurado el intervalo:
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        Quita el argumento y deja que se aplique el intervalo configurado. Los valores que ve un usuario se siguen
        actualizando en 12 horas como mucho, o al instante con un listener en tiempo real.
      </p>

      <h3 id="every-screen">3. Hacer fetch en cada pantalla, al reanudar o al despertar en segundo plano</h3>

      <p>
        Un fetch en la inicialización de cada pantalla, en cada <code>onResume</code>, en cada montaje de componente o
        en <code>Application.onCreate</code>, que también se ejecuta cuando un mensaje push o una tarea en segundo plano
        despierta la app, multiplica lo que permita el intervalo. Con 12 horas suma poco, porque la mayoría de esas
        llamadas se responden en el dispositivo. Con un intervalo corto o <code>fetch(0)</code>, es de ahí de donde
        salen las cifras grandes. Haz fetch una sola vez, cuando la app se inicia en primer plano, y lee los valores con
        los getters en el resto de la app. Firebase llama a los de segundo plano “fetches fantasma” (ghost fetches) y los
        pone entre lo primero que hay que revisar.
      </p>

      <h3 id="real-time">4. Actualizaciones en tiempo real y publicaciones frecuentes</h3>

      <p>
        Un listener en tiempo real mantiene una conexión abierta mientras la app está en primer plano, y la conexión es
        gratis. Cuando publicas una nueva versión de la plantilla, cada dispositivo que escucha la descarga, y cada
        descarga es un fetch que ignora el intervalo. Un dispositivo que abre la app más tarde con una versión anterior
        la recibe de la misma forma. Así que cada publicación, cambie lo que cambie, cuesta hasta un fetch por cada
        dispositivo que ejecute tu app antes de la siguiente.
      </p>

      <p>
        200.000 dispositivos en un día con 10 publicaciones son hasta 2 millones de fetches solo por el tiempo real, unos
        12 US$ ese día a 0,06 US$ por cada 10.000. Agrupa los cambios en una sola publicación en lugar de varias
        pequeñas, y agrega el listener solo donde importe un cambio instantáneo, como un interruptor de emergencia.
      </p>

      <h3 id="server">5. Cargar la plantilla en cada solicitud al servidor</h3>

      <p>
        Remote Config del lado del servidor, todavía en versión preliminar, descarga la plantilla completa con un Admin
        SDK, y cada descarga es un fetch. Llamar a <code>getServerTemplate()</code> dentro de una Cloud Function o de un
        controlador de Cloud Run hace uno por solicitud, así que un endpoint con mucho tráfico puede pasar por sí solo de
        100.000 al día. Cárgala una vez por instancia del servidor y actualízala con un temporizador:
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        Actualizarla cada 10 minutos son 144 fetches al día por cada instancia en ejecución, sea cual sea el tráfico.
        Los scripts y los trabajos de CI que leen la plantilla con la API REST también cuentan, aunque rara vez lo
        suficiente como para importar.
      </p>

      <h2 id="alerts">Configura una alerta de presupuesto al pasarte a Blaze</h2>

      <p>
        Blaze no tiene un tope fijo. En la consola de Google Cloud, abre <strong>Facturación (Billing)</strong> &gt;{' '}
        <strong>Presupuestos y alertas (Budgets &amp; alerts)</strong> y crea un presupuesto para el proyecto, cerca de lo
        que te da la calculadora de arriba. De forma predeterminada, envía un correo a los administradores de facturación
        al 50%, 90% y 100% del monto. No detiene el gasto, así que toma el primer correo como la señal para mirar el
        gráfico de Remote Config en la página Uso y facturación (Usage and billing).
      </p>

      <h2 id="faq">Preguntas frecuentes</h2>

      <h3>¿Firebase Remote Config sigue siendo gratis?</h3>
      <p>
        Hasta 100.000 fetches al día por proyecto, en Spark y en Blaze. Leer valores en el dispositivo, A/B Testing, los
        lanzamientos y la personalización no cuestan nada extra. Por encima de 100.000 al día, los proyectos en Blaze
        pagan 0,06 US$ por cada 10.000 fetches y los proyectos en Spark se limitan tras un periodo de gracia de 30 días.
      </p>

      <h3>¿Cuándo empiezan a pagar los proyectos existentes?</h3>
      <p>
        Los proyectos en Blaze, el 1 de febrero de 2027. Los proyectos en Spark no se facturan: el límite de 100.000 se
        les aplica desde el 1 de diciembre de 2026, salvo que se pasen a Blaze antes del 15 de noviembre de 2026, en cuyo
        caso la facturación empieza el 1 de febrero de 2027.
      </p>

      <h3>¿El límite de 100.000 es por app o por proyecto?</h3>
      <p>Por proyecto. Todas las apps registradas en un proyecto de Firebase lo comparten.</p>

      <h3>¿Tengo que cambiar mi código o actualizar el SDK?</h3>
      <p>
        No. La medición se hace en los servidores de Firebase, y cambiar entre Spark y Blaze no requiere ningún cambio en
        la app. Cambiar el código solo importa si quieres menos fetches.
      </p>

      <h3>¿Remote Config en tiempo real cuesta más?</h3>
      <p>
        La conexión abierta no cuenta. Cada descarga de una nueva versión de la plantilla después de publicar sí cuenta,
        una por dispositivo, e ignora el intervalo mínimo de fetch.
      </p>

      <h3>¿Por qué mis usuarios no reciben los nuevos valores de Remote Config?</h3>
      <p>
        Normalmente es por el intervalo mínimo de fetch: de forma predeterminada, un dispositivo conserva sus valores
        hasta 12 horas, y los valores obtenidos solo se aplican después de <code>activate()</code>. Desde el nuevo
        precio, un proyecto de Spark también puede estar limitado cuando lleva más de 30 días por encima de 100.000
        fetches al día. Revisa la sección Remote Config de Uso y facturación (Usage and billing) antes de acortar el
        intervalo, lo que empeoraría la limitación.
      </p>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Precios de Remote Config</a>: precios, fechas de
          transición, qué cuenta como fetch, dónde ver el uso
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Limitación de Remote Config
          </a>{' '}
          y{' '}
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            estrategias de carga
          </a>
          : el valor predeterminado de 12 horas y lo que lo anula
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            Remote Config en tiempo real
          </a>
          : cómo se descargan las actualizaciones
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            Remote Config del lado del servidor
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Presupuestos y alertas de Cloud Billing
          </a>
        </li>
      </ul>
    </>
  );
}
