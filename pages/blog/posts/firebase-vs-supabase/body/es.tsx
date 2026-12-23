import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors and tables. The numbers and the
// arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on Seoul's Firestore
// prices.

export default function Body() {
  return (
    <>
      <p className="lead">
        En noviembre de 2026, a las puertas de 2027, la opción por defecto para un proyecto web o de IA nuevo es
        Supabase. El ranking de bases de datos de la encuesta a desarrolladores, las descargas de npm y el backend por
        defecto de los generadores de apps con IA apuntan todos a Supabase. Aun así, Firebase sigue estando bastante
        bien. El SQL y la búsqueda, sus puntos débiles de siempre, llegaron entre 2025 y 2026 con SQL Connect y la
        edición Enterprise de Firestore, y Firebase aún encaja mejor en apps móviles y proyectos pequeños.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>En los proyectos nuevos, Supabase es la opción popular.</strong> En el ranking de bases de datos de
            la encuesta de Stack Overflow 2026 saca un 7,7% frente al 4,8% de Firestore, y en un año sus descargas de
            npm han superado a las de Firebase hasta ser 1,8 veces mayores.{' '}
            <a className="underline underline-offset-2" href="#popular">Los datos</a>
          </li>
          <li>
            <strong>Como plataforma completa, Firebase sigue siendo más grande.</strong> En la pregunta de desarrollo en
            la nube de la misma encuesta gana por 11,1% a 6,9%, y el 77% de las apps Android de Google Play incluyen un
            SDK de Firebase.{' '}
            <a className="underline underline-offset-2" href="#installed">Los datos</a>
          </li>
          <li>
            <strong>Aun así, Firebase está bastante bien.</strong> Ya tiene SQL (SQL Connect) y búsqueda y uniones
            (Firestore Enterprise), y reúne push, informes de fallos, analítica y sincronización sin conexión, un
            paquete que Supabase no tiene. Los proyectos pequeños aguantan mucho tiempo en un plan gratuito que no se
            pausa.{' '}
            <a className="underline underline-offset-2" href="#firebase">Por qué</a>
          </li>
          <li>
            <strong>El precio depende de la escala.</strong> Una app pequeña cuesta casi 0 US$ en Firebase; cuando
            crecen las lecturas, Supabase sale más barato.{' '}
            <a className="underline underline-offset-2" href="#pricing">Las cuentas</a>
          </li>
          <li>
            <strong>En datos relacionales, portabilidad y tope de gasto, gana Supabase.</strong>{' '}
            <a className="underline underline-offset-2" href="#choose">Cuál elegir</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">Supabase es la opción popular</h2>

      <p>La mayoría de los indicadores de lo que se elige en los proyectos nuevos favorecen a Supabase.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicador</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: bases de datos más usadas en el último año
              </th>
              <td className="tabular-nums">7,7%</td>
              <td className="tabular-nums">Firestore 4,8%, Realtime Database 4,2%</td>
            </tr>
            <tr>
              <th scope="row">La misma pregunta, desarrolladores con 1 a 5 años de experiencia</th>
              <td className="tabular-nums">12,4%</td>
              <td className="tabular-nums">Firestore 6,8%</td>
            </tr>
            <tr>
              <th scope="row">La misma pregunta, quienes la han usado y quieren seguir usándola</th>
              <td className="tabular-nums">41,3%</td>
              <td className="tabular-nums">Firestore 34,0%, Realtime Database 38,7%</td>
            </tr>
            <tr>
              <th scope="row">La misma pregunta, quienes quieren usarla el año que viene</th>
              <td className="tabular-nums">5,8%</td>
              <td className="tabular-nums">Firestore 2,8%, Realtime Database 3,0%</td>
            </tr>
            <tr>
              <th scope="row">
                Descargas mensuales en npm, SDK de cliente y de servidor sumados (noviembre de 2025 → octubre de 2026)
              </th>
              <td className="tabular-nums">25,8 millones → 162,4 millones</td>
              <td className="tabular-nums">28,2 millones → 92,4 millones</td>
            </tr>
            <tr>
              <th scope="row">Escala según la propia empresa</th>
              <td>
                Casi 10 millones de desarrolladores, más del 60% de las bases de datos nuevas las crean herramientas de
                IA, valoración de 10.000 millones de US$ antes de la ronda (junio de 2026)
              </td>
              <td>Ninguna cifra nueva desde los “3 millones de apps al mes” de 2021</td>
            </tr>
            <tr>
              <th scope="row">Generadores de apps con IA</th>
              <td>
                El backend por defecto de Lovable y Bolt se basa en Supabase, y v0 lo incluye en sus integraciones
              </td>
              <td>
                Google AI Studio añade Firestore y Auth (marzo de 2026). Lovable, Bolt y v0 no lo integran como base de
                datos
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">Como plataforma completa, Firebase sigue siendo más grande</h3>

      <p>
        Si la pregunta es por la plataforma entera, con autenticación, push y hosting además de la base de datos, más
        gente usa Firebase.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Indicador</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: herramientas de desarrollo en la nube más usadas en
                el último año
              </th>
              <td className="tabular-nums">6,9%</td>
              <td className="tabular-nums">11,1%</td>
            </tr>
            <tr>
              <th scope="row">La misma pregunta, quienes la han usado y quieren seguir usándola</th>
              <td className="tabular-nums">45,2%</td>
              <td className="tabular-nums">38,6%</td>
            </tr>
            <tr>
              <th scope="row">La misma pregunta, quienes quieren usarla el año que viene</th>
              <td className="tabular-nums">5,4%</td>
              <td className="tabular-nums">6,3%</td>
            </tr>
            <tr>
              <th scope="row">Porcentaje de apps Android de Google Play con el SDK (AppBrain)</th>
              <td>Sin datos</td>
              <td className="tabular-nums">76,7%</td>
            </tr>
            <tr>
              <th scope="row">Descargas del paquete de Flutter en 30 días (pub.dev)</th>
              <td className="tabular-nums">1,31 millones (supabase_flutter)</td>
              <td className="tabular-nums">
                5,9 millones (el paquete común firebase_core). Solo Firestore: 1,65 millones
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Toma estas cifras con cautela. En npm todo se ha inflado: en el mismo periodo, react también se multiplicó por
        cerca de 4 (al parecer, por las instalaciones que hacen la CI y los agentes de IA). Buena parte de las bases de
        datos de Supabase las crean generadores como Lovable en nombre del usuario, y AppBrain cuenta las apps que
        incluyen al menos un SDK de Firebase, así que no es el porcentaje que usa Firestore. La pregunta de bases de
        datos de la encuesta de 2026 tuvo 12.061 respuestas, menos de la mitad que en 2025. Aun así, la tendencia está
        clara: en los proyectos web y de IA nuevos se piensa primero en Supabase, y entre las apps que ya están en
        producción, sobre todo las móviles, son más las que corren sobre Firebase.
      </p>

      <h2 id="firebase">Por qué Firebase sigue estando bastante bien</h2>

      <h3 id="caught-up">1. Sus puntos débiles de siempre ya están cubiertos</h3>

      <p>
        Muchos de los puntos débiles de Firebase que repiten los artículos comparativos ya no son ciertos en noviembre
        de 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Lo que se suele decir</th>
              <th>Hoy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase no tiene SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext> (antes Data Connect) añade un PostgreSQL gestionado (Cloud
                SQL). Con el cambio de nombre de abril de 2026 llegaron el SQL escrito a mano, las actualizaciones en
                tiempo real y la caché sin conexión. Se puede probar 90 días sin tarjeta y después cuesta desde 9,37 US$
                al mes.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore no permite búsquedas ni uniones</th>
              <td>
                Con las <Ext href={SRC.pipelines}>consultas Pipeline</Ext> de la edición Enterprise, las uniones con
                subconsultas (abril de 2026), la búsqueda de texto y geoespacial y las actualizaciones y borrados en
                bloque con condición (octubre de 2026) pasaron a disponibilidad general.
              </td>
            </tr>
            <tr>
              <th scope="row">No hay agregaciones</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum y average</Ext> funcionan también en Standard, y la agregación
                por grupos, en Pipeline de Enterprise.
              </td>
            </tr>
            <tr>
              <th scope="row">Para búsqueda vectorial solo está pgvector</th>
              <td>
                La <Ext href={SRC.vectorSearch}>búsqueda vectorial (KNN)</Ext> de Firestore está disponible de forma
                general desde septiembre de 2024.
              </td>
            </tr>
            <tr>
              <th scope="row">Te ata a la API propia de Firestore</th>
              <td>
                Una base de datos Enterprise creada en{' '}
                <Ext href={SRC.mongoCompat}>modo de compatibilidad con MongoDB</Ext> (disponible de forma general
                desde agosto de 2025) se maneja con los drivers y las herramientas de MongoDB. No es algo que se añada a
                una app de Firestore existente.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Eso sí, las consultas Pipeline no admiten listeners en tiempo real ni modo sin conexión, y solo funcionan en la
        edición Enterprise. Como la edición no se puede cambiar después, si vas a crear una base de datos nueva, lee
        primero <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise vs Standard</PostLink>.
      </p>

      <h3 id="mobile">2. Todo lo que necesita una app móvil, en un solo paquete</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Lo que necesitas</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Notificaciones push</th>
              <td>Cloud Messaging (FCM), gratis</td>
              <td>
                No. Incluso la <Ext href={SRC.supabasePush}>guía oficial</Ext> recurre a FCM o Expo
              </td>
            </tr>
            <tr>
              <th scope="row">Informes de fallos</th>
              <td>Crashlytics, gratis en móvil</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Analítica de apps, pruebas A/B</th>
              <td>Analytics, A/B Testing, gratis</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Configuración remota</th>
              <td>
                Remote Config, gratis hasta 100.000 fetches al día (
                <PostLink slug="firebase-remote-config-pricing">precios</PostLink>)
              </td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Distribución de builds de prueba</th>
              <td>App Distribution, gratis</td>
              <td>No</td>
            </tr>
            <tr>
              <th scope="row">Sincronización sin conexión</th>
              <td>
                Viene <Ext href={SRC.offline}>integrada</Ext> en el SDK de Firestore (activada por defecto en Android y
                Apple)
              </td>
              <td>
                No. Hay que añadir una herramienta de un partner, como <Ext href={SRC.supabaseOffline}>PowerSync</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">SDK oficiales de cliente</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python (beta), C#. Kotlin lo mantiene la comunidad</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Aunque montes el backend en Supabase, las notificaciones push pasan por FCM o Expo, como indica la guía oficial,
        y los informes de fallos y la analítica hay que añadirlos aparte, con Firebase o con otro servicio. La propia
        Supabase reconoce en su <Ext href={SRC.supabaseVsFirebase}>página comparativa</Ext> el soporte sin conexión y la
        madurez de los SDK de Firebase.
      </p>

      <h3 id="free">3. Los proyectos pequeños aguantan mucho tiempo gratis</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase (Spark)</th>
              <th>Supabase (Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">¿Se pausa si no se usa?</th>
              <td>No se pausa</td>
              <td>
                <Ext href={SRC.supabasePausing}>Se pausa</Ext> tras 7 días con poca actividad
              </td>
            </tr>
            <tr>
              <th scope="row">Proyectos gratuitos</th>
              <td>
                <Ext href={SRC.projectQuota}>Normalmente de 5 a 10</Ext> por cuenta, cada uno con su propio uso gratuito
              </td>
              <td>2 activos</td>
            </tr>
            <tr>
              <th scope="row">Base de datos</th>
              <td>Firestore (Standard) 1 GiB, 50.000 lecturas y 20.000 escrituras al día</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">Autenticación</th>
              <td>
                Casi todo, salvo la autenticación por teléfono, es{' '}
                <Ext href={SRC.noCostProducts}>gratis sin importar el número de usuarios</Ext>. MFA y SAML requieren
                Identity Platform, con un límite de <Ext href={SRC.authLimits}>3.000 usuarios al día</Ext> en Spark
              </td>
              <td>
                50.000 MAU, <Ext href={SRC.supabaseTotp}>MFA con TOTP</Ext> incluida. El correo integrado solo llega a
                miembros del equipo, con un máximo de <Ext href={SRC.supabaseSmtp}>2 mensajes por hora</Ext>, así que
                necesitas un SMTP externo
              </td>
            </tr>
            <tr>
              <th scope="row">Almacenamiento de archivos</th>
              <td>
                No (requiere Blaze <Ext href={SRC.storageOnBlaze}>desde febrero de 2026</Ext>)
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">Funciones de servidor</th>
              <td>No (requiere Blaze)</td>
              <td>500.000 invocaciones al mes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Si necesitas almacenamiento de archivos o funciones y pasas a Blaze, no hay cuota mensual fija y el uso gratuito
        se mantiene. Eso sí, tienes que vincular una cuenta de facturación, y Firestore no tiene un tope que lo detenga
        si te pasas. El plan de pago de Supabase (Pro) empieza en 25 US$ al mes.
      </p>

      <h2 id="supabase">Dónde Supabase gana claramente</h2>

      <ul>
        <li>
          <strong>Datos relacionales.</strong> Es Postgres de verdad: restricciones de clave foránea, uniones SQL y{' '}
          <Ext href={SRC.supabaseExtensions}>más de 50 extensiones</Ext> (pgvector incluida) en una sola base de datos.
          En Firebase hay que añadir SQL Connect aparte, y entonces los datos quedan repartidos entre Firestore y
          Postgres.
        </li>
        <li>
          <strong>Es fácil irse.</strong> La plataforma es de código abierto (Apache-2.0), así que{' '}
          <Ext href={SRC.selfHosting}>puedes alojarla tú mismo</Ext> con Docker, y te llevas los datos tal cual en
          Postgres estándar. Firebase no se puede alojar por cuenta propia (el{' '}
          <Ext href={SRC.emulator}>emulador</Ext> no es para producción), y la{' '}
          <Ext href={SRC.firestoreExport}>exportación gestionada</Ext> de Firestore solo funciona en Blaze y sale en
          formato LevelDB, no en JSON.
        </li>
        <li>
          <strong>Puedes poner un tope al gasto.</strong> El plan Pro trae activado por defecto un{' '}
          <Ext href={SRC.supabaseSpendCap}>límite de gasto (spend cap)</Ext> que bloquea el uso por encima de lo
          incluido. Eso sí, cuando el uso de disco pasa de unos 7 GB (el 90% de 8 GB), tienes que{' '}
          <Ext href={SRC.supabaseDiskSize}>desactivar ese límite</Ext> para que el disco crezca. Las alertas de
          presupuesto de Firebase no detienen Firestore, y los{' '}
          <Ext href={SRC.firebaseSpendCaps}>límites de gasto</Ext> que llegaron en 2026 solo cubren algunos servicios,
          como Cloud Functions, App Hosting y AI Logic.
        </li>
        <li>
          <strong>Los generadores con IA y las herramientas de Postgres funcionan sin más.</strong> Es la opción por
          defecto de Lovable y Bolt, y puedes usar tal cual el <Ext href={SRC.branching}>branching</Ext>, que levanta
          una base de datos aparte para cada PR, y los ORM y herramientas de migración de Postgres.
        </li>
      </ul>

      <h2 id="pricing">Precios: Firebase si la app es pequeña, Supabase cuando crecen las lecturas</h2>

      <p>
        Cobran de forma distinta. En Firebase pagas cada vez que lees o escribes un documento; en Supabase pagas 25 US$
        al mes (Pro) más el cómputo (tamaño del servidor) que eliges para cada proyecto. Así sale la misma app con cada
        modelo.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>App (al mes)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Proyecto personal: 1.000 MAU, 20.000 lecturas al día, 0,8 GB de datos</th>
              <td className="tabular-nums">0 US$</td>
              <td className="tabular-nums">
                25 US$ (pasa de 500 MB, así que Pro). Con 500 MB o menos y uso semanal, 0 US$
              </td>
            </tr>
            <tr>
              <th scope="row">
                En crecimiento: 50.000 MAU, 2 millones de lecturas y 500.000 escrituras al día, 20 GB de datos, 200 GB
                de transferencia
              </th>
              <td className="tabular-nums">Unos 56 US$</td>
              <td className="tabular-nums">De unos 32 US$ (Small) a 77 US$ (Medium)</td>
            </tr>
            <tr>
              <th scope="row">
                Muchas lecturas: igual que el anterior, pero con 10 millones de lecturas al día y 1 TB de transferencia
              </th>
              <td className="tabular-nums">Unos 224 US$</td>
              <td className="tabular-nums">De unos 145 US$ (Medium) a 195 US$ (Large)</td>
            </tr>
            <tr>
              <th scope="row">Solo autenticación: 500.000 MAU</th>
              <td className="tabular-nums">0 US$. Si pasas a Identity Platform por la MFA, 2.115 US$</td>
              <td className="tabular-nums">
                1.300 US$ (por encima de los 100.000 incluidos en Pro, MFA con TOTP incluida)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Para Firebase, los cálculos usan los precios de <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> en
        us-central1 y los de <Ext href={SRC.identityPricing}>Identity Platform</Ext>; para Supabase, los del{' '}
        <Ext href={SRC.supabasePricing}>plan Pro</Ext> y los de <Ext href={SRC.supabaseCompute}>cómputo</Ext>. Se
        supone que los mismos datos ocupan lo mismo en los dos, y se dejan fuera el almacenamiento de archivos y las
        funciones. Firestore cobra al menos una lectura por consulta y cuenta también como lecturas los documentos que
        se saltan con offset y las llamadas a <code>get()</code> y <code>exists()</code> de las reglas de seguridad, así
        que las lecturas reales suelen ser más. El cómputo necesario depende de tus consultas, por eso va como rango, y
        los dos ejemplos con 20 GB de datos suponen el límite de gasto de Supabase desactivado.
      </p>

      <p>
        Una app pequeña sale casi gratis en Firebase, y a medida que crecen las lecturas, Firebase, que cobra por
        documento, es el primero en encarecerse. Con cientos de miles de usuarios, la autenticación sale mejor en
        Firebase mientras no necesites MFA ni SAML. En Supabase el tamaño del cómputo decide el coste, así que mide tu
        carga antes de elegirlo.
      </p>

      <h2 id="caveats">Puntos débiles que conviene conocer antes de elegir</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>Retira productos a menudo.</strong> <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> se apagó en
          agosto de 2025, y <Ext href={SRC.studioSunset}>Firebase Studio</Ext> (22 de marzo de 2027),{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext> (31 de marzo de 2027),{' '}
          <Ext href={SRC.mlSunset}>Firebase ML</Ext> (15 de junio de 2027) y{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext> (30 de septiembre de 2027) tienen fecha de cierre.
        </li>
        <li>
          <strong>Lo gratuito se está reduciendo.</strong> Cloud Storage solo funciona en Blaze desde febrero de
          2026, y desde septiembre de 2026 <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> cobra por encima de
          100.000 fetches al día en Blaze y limita las solicitudes en Spark (en los proyectos existentes, desde diciembre de 2026 en Spark y desde
          febrero de 2027 en Blaze).
        </li>
        <li>
          <strong>Un problema del lado de Google puede tumbar tu app.</strong> El 29 de septiembre de 2026, una sola
          respuesta de los servidores de Google hizo que apps de iOS que no habían publicado nada nuevo sufrieran{' '}
          <Ext href={SRC.iosCrash}>cierres inesperados</Ext> dentro del SDK de Firebase Analytics.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>En los planes de pago, cada proyecto paga su cómputo.</strong> El crédito de 10 US$ de Pro cubre una
          instancia Micro (unos 10 US$ al mes), así que cada proyecto nuevo suma esa cantidad, y el número de conexiones
          también depende del tamaño del cómputo (Micro admite 60 conexiones directas).
        </li>
        <li>
          <strong>Las garantías de disponibilidad son débiles.</strong> El <Ext href={SRC.supabaseSla}>SLA</Ext> de
          disponibilidad solo existe en el plan Enterprise (99,9%), y un proyecto normal corre en un único servidor
          Postgres <Ext href={SRC.multigres}>sin conmutación por error automática</Ext>. El 12 de febrero de 2026, un
          error de configuración de la propia Supabase dejó caídos todos los servicios de la región us-east-2
          durante <Ext href={SRC.supabaseIncident}>3 horas y 42 minutos</Ext>. El{' '}
          <Ext href={SRC.firestoreSla}>SLA</Ext> de Firestore es del 99,999% (multirregión) y del 99,99% (regional).
        </li>
        <li>
          <strong>Un error en RLS es una fuga de datos.</strong> Un <Ext href={SRC.upguard}>informe de UpGuard</Ext> de
          octubre de 2026 revisó unos 300.000 dominios con indicios de usar Supabase y encontró 16.326 bases de datos
          con tablas que cualquiera podía leer. No es un fallo de la plataforma sino de configuración de la app (en
          Firebase pasa lo mismo con reglas de seguridad mal escritas), y desde el 30 de octubre de 2026 Supabase{' '}
          <Ext href={SRC.explicitGrants}>ya no expone automáticamente</Ext> las tablas nuevas en la API.
        </li>
        <li>
          <strong>Cambia mucho.</strong> Está previsto que las claves anon y service_role antiguas queden{' '}
          <Ext href={SRC.apiKeys}>obsoletas (deprecated) para finales de 2026</Ext>, así que el código de tutoriales
          antiguos y el generado por IA tiene que pasar a las claves nuevas. Además, Queues y Vault están en alfa y Cron
          en beta (<Ext href={SRC.supabaseFeatures}>lista de funciones</Ext>).
        </li>
      </ul>

      <h2 id="choose">Cuál elegir en cada caso</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Situación</th>
              <th>Elige</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">App móvil que necesita push, informes de fallos y analítica</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App que tiene que funcionar sin conexión</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Proyecto personal con poco tráfico que quieres mantener gratis mucho tiempo</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App que tendrá cientos de miles de usuarios o más, sin MFA</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App con datos relacionales donde lo esencial son SQL, uniones y claves foráneas</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App con muchísimas lecturas y transferencia</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App hecha con generadores con IA como Lovable o Bolt, o con herramientas de Postgres</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App que quizá tengas que migrar o alojar por tu cuenta más adelante</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App con pocos datos que necesita sí o sí un tope de gasto mensual</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        También puedes combinarlos. Supabase admite oficialmente{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth como autenticación externa</Ext>, así que puedes dejar la
        autenticación, el push y los informes de fallos en Firebase y poner solo los datos en Supabase.
      </p>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026, bases de datos</Ext>,{' '}
          <Ext href={SRC.soCloud}>desarrollo en la nube</Ext>, <Ext href={SRC.soMethodology}>metodología</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>, <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>
          , <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext>: cifras de uso
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Serie F de Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>, <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>bases de datos en v0</Ext>,{' '}
          <Ext href={SRC.aiStudio}>integración de Google AI Studio</Ext>: escala y generadores con IA
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>Anuncio de SQL Connect</Ext>,{' '}
          <Ext href={SRC.sqlConnectPricing}>precios de SQL Connect</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>notas de la versión de Firestore</Ext>,{' '}
          <Ext href={SRC.pipelines}>Pipeline</Ext>, <Ext href={SRC.aggregation}>agregación</Ext>,{' '}
          <Ext href={SRC.vectorSearch}>búsqueda vectorial</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>compatibilidad con MongoDB</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Precios de Firebase</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>productos gratuitos de Firebase</Ext>,{' '}
          <Ext href={SRC.authLimits}>límites de Authentication</Ext>,{' '}
          <Ext href={SRC.offline}>Firestore sin conexión</Ext>, <Ext href={SRC.projectQuota}>límite de proyectos</Ext>
          , <Ext href={SRC.storageOnBlaze}>cambio de plan de Storage</Ext>,{' '}
          <Ext href={SRC.supabasePush}>push en Supabase</Ext>, <Ext href={SRC.supabaseOffline}>PowerSync</Ext>,{' '}
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>,{' '}
          <Ext href={SRC.supabasePausing}>pausa de proyectos</Ext>,{' '}
          <Ext href={SRC.supabaseTotp}>MFA con TOTP de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseSmtp}>SMTP de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Precios de Firestore</Ext>,{' '}
          <Ext href={SRC.identityPricing}>precios de Identity Platform</Ext>,{' '}
          <Ext href={SRC.supabasePricing}>precios de Supabase</Ext>,{' '}
          <Ext href={SRC.supabaseCompute}>cómputo y disco</Ext>,{' '}
          <Ext href={SRC.supabaseDiskSize}>tamaño de la base de datos</Ext>,{' '}
          <Ext href={SRC.supabaseSpendCap}>límite de gasto de Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>límites de gasto de Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Extensiones de Postgres</Ext>,{' '}
          <Ext href={SRC.selfHosting}>autoalojamiento</Ext>, <Ext href={SRC.branching}>branching</Ext>,{' '}
          <Ext href={SRC.emulator}>emulador de Firebase</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>exportación de Firestore</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth en Supabase</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>,{' '}
          <Ext href={SRC.remoteConfigPricing}>precios de Remote Config</Ext>,{' '}
          <Ext href={SRC.iosCrash}>fallo de Analytics en iOS</Ext>: cambios en Firebase
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>SLA de Firestore</Ext>, <Ext href={SRC.supabaseSla}>SLA de Supabase</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>,{' '}
          <Ext href={SRC.supabaseIncident}>caída de febrero de 2026</Ext>,{' '}
          <Ext href={SRC.upguard}>investigación de UpGuard</Ext>,{' '}
          <Ext href={SRC.explicitGrants}>cambio en la exposición de tablas</Ext>,{' '}
          <Ext href={SRC.apiKeys}>cambio de claves de API</Ext>,{' '}
          <Ext href={SRC.supabaseFeatures}>lista de funciones de Supabase</Ext>
        </li>
      </ul>
    </>
  );
}
