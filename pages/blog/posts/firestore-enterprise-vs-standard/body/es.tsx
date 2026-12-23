import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in Spanish with the English name in parentheses (the console's
// language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        La edición que eliges al crear una base de datos de Firestore, Standard o Enterprise, no se puede cambiar
        después. Ahora que el modo nativo de la edición Enterprise está disponible de forma general (GA) desde abril de
        2026, conviene empezar las apps nuevas en Enterprise. Con una condición: tú te encargas de los índices y del
        acceso de los clientes.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Elige la que menos te va a frenar.</strong> Los límites de Standard solo se superan migrando los
            datos; los problemas de Enterprise casi siempre se resuelven desplegando un índice.{' '}
            <a className="underline underline-offset-2" href="#one-way">Por qué</a>
          </li>
          <li>
            <strong>El mismo código, más consultas.</strong> Los listeners en tiempo real, el modo sin conexión y las
            reglas de seguridad funcionan como en Standard, y se suman las consultas Pipeline para buscar, agregar y
            combinar colecciones. <a className="underline underline-offset-2" href="#more-queries">Qué ganas</a>
          </li>
          <li>
            <strong>Las lecturas con índice cuestan menos.</strong> Leer por ID un documento de hasta 4 KiB cuesta la
            sexta parte que en Standard. Las escrituras se encarecen cuantos más índices haya, y los borrados siempre
            cuestan más. <a className="underline underline-offset-2" href="#pricing">Precios</a>
          </li>
          <li>
            <strong>Los índices y el acceso son cosa tuya.</strong> Una consulta sin índice lee toda la colección sin dar
            error, y otra persona puede provocarlo a propósito.{' '}
            <a className="underline underline-offset-2" href="#indexes">Qué hacer</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Por qué Enterprise es mejor opción por defecto</h2>

      <h3 id="one-way">1. No se puede cambiar, así que empieza por la que menos te frena</h3>

      <p>
        La edición se fija al crear la base de datos y no cambia. Cambiarla supone mover los datos a una base nueva,
        volver a crear los índices y la configuración de TTL y de copias de seguridad, y publicar una versión de la app
        que apunte a la base nueva (<Ext href={SRC.migrate}>guía de migración</Ext>).
      </p>

      <p>
        Por eso conviene empezar por el lado en el que es menos probable quedarse atascado. Lo que te frena en Standard
        son funciones como la búsqueda, la agregación o las uniones, que se esquivan migrando o reestructurando. Lo que
        te frena en Enterprise suele ser un índice que falta: lo despliegas sin tocar ni el código ni los datos.
      </p>

      <h3 id="more-queries">2. El mismo código, más consultas</h3>

      <p>
        El modo nativo de Enterprise usa los mismos SDK de Firebase y las mismas consultas (operaciones Core) que
        Standard. <code>where()</code>, <code>orderBy()</code>, los listeners <code>onSnapshot()</code>, la caché sin
        conexión y las reglas de seguridad funcionan igual, y admite el emulador local, los activadores de Cloud
        Functions (2.ª gen.), las mismas regiones que Standard y el uso gratuito del plan Spark. La diferencia está en
        el orden: los documentos con el mismo valor de orden no se ordenan por ID, así que, si paginas con cursores,
        añade el ID del documento a tu <code>orderBy</code>.
      </p>

      <p>Encima de eso están las consultas Pipeline. Lo que en Standard había que rodear pasa a ser una sola consulta.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Lo que quieres</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Búsqueda de texto completo</th>
              <td>Sincronizar con un servicio de búsqueda externo (Algolia, etc.)</td>
              <td>Búsqueda de texto</td>
            </tr>
            <tr>
              <th scope="row">Lugares dentro de un radio</th>
              <td>Crear un campo geohash y consultar por rangos</td>
              <td>Búsqueda geoespacial</td>
            </tr>
            <tr>
              <th scope="row">Buscar por parte del texto o por regex</th>
              <td>Solo coincidencia por prefijo</td>
              <td>
                <code>str_contains</code>, <code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Totales por grupo, conteo de valores distintos</th>
              <td>Agregar cada grupo por separado o mantener documentos contador</td>
              <td>
                Una sola etapa <code>aggregate</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Leer combinando otra colección</th>
              <td>Desnormalizar o leer varias veces</td>
              <td>Uniones con subconsultas</td>
            </tr>
            <tr>
              <th scope="row">Actualizar o borrar en bloque lo que cumple una condición</th>
              <td>Un script que lee y escribe por lotes</td>
              <td>
                Etapas <code>update</code> y <code>delete</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Evitar valores duplicados</th>
              <td>Un documento con el valor como ID y una transacción</td>
              <td>Índice único</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        La búsqueda de texto, la geoespacial y las actualizaciones y borrados en bloque (DML) pasaron a disponibilidad
        general en octubre de 2026. Eso sí, Pipeline hace lecturas puntuales: no tiene listeners en tiempo real ni modo
        sin conexión, y en Pipeline las reglas de seguridad solo entienden filtros simples que comparan un campo con una
        constante. Deja las listas de pantalla y las actualizaciones en vivo en consultas Core, usa Pipeline para
        búsquedas, agregaciones e informes, y ejecuta los Pipeline complejos en el servidor (Admin SDK, Cloud
        Functions).
      </p>

      <h3 id="pricing">3. Las lecturas con índice cuestan menos</h3>

      <p>
        Standard cobra por número de documentos; Enterprise, por los bytes leídos y escritos. Son los{' '}
        <Ext href={SRC.pricing}>precios</Ext> de us-central1 en noviembre de 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lecturas</th>
              <td>0,30 US$ por millón de documentos</td>
              <td>1 unidad por cada 4 KiB, 0,05 US$ por millón de unidades</td>
            </tr>
            <tr>
              <th scope="row">Escrituras</th>
              <td>0,90 US$ por millón de documentos; actualizar índices es gratis</td>
              <td>1 unidad por cada 1 KiB, 0,26 US$ por millón de unidades, más 1 unidad por entrada de índice</td>
            </tr>
            <tr>
              <th scope="row">Borrados</th>
              <td>0,10 US$ por millón de documentos</td>
              <td>Unidades de escritura (documento + entradas de índice)</td>
            </tr>
            <tr>
              <th scope="row">Actualizaciones en tiempo real</th>
              <td>Cuentan como lecturas, 0,30 US$ por millón</td>
              <td>1 unidad por cada 4 KiB, 0,30 US$ por millón de unidades; mismo precio para documentos de hasta 4 KiB</td>
            </tr>
            <tr>
              <th scope="row">Almacenamiento</th>
              <td>Unos 0,15 US$ por GiB al mes, incluidos los índices automáticos de cada campo</td>
              <td>Unos 0,23 US$ por GiB al mes, solo los índices que creas</td>
            </tr>
            <tr>
              <th scope="row">Gratis al día</th>
              <td>50.000 lecturas, 20.000 escrituras, 20.000 borrados</td>
              <td>50.000 unidades de lectura, 40.000 de escritura y 50.000 de tiempo real</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>Lecturas</strong>: leer por ID un documento de hasta 4 KiB cuesta la sexta parte en Enterprise, y
          hasta 24 KiB cuesta lo mismo o menos. Las consultas pagan además la lectura del índice: con un resultado
          cuestan un tercio, y cuantos más resultados, más se acercan a un sexto.
        </li>
        <li>
          <strong>Escrituras</strong>: crear un documento de 1 KiB sale más barato en Enterprise con hasta 2 entradas de
          índice (0,78 US$ por millón) y más caro desde 3 (1,04 US$). Las actualizaciones que cambian un campo indexado
          cuestan 2 unidades por entrada modificada, así que se encarecen antes.
        </li>
        <li>
          <strong>Borrados</strong>: hasta el documento más pequeño cuesta 1 unidad (0,26 US$), así que siempre sale más
          caro que en Standard (0,10 US$).
        </li>
      </ul>

      <p>
        Si tu app lee mucho más de lo que escribe, Enterprise sale más barato. Si escribe y borra mucho, haz primero
        estas cuentas con el tamaño de tus documentos y tu número de índices.
      </p>

      <h2 id="indexes">El precio: los índices y el acceso corren por tu cuenta</h2>

      <p>
        Standard solo ejecuta consultas que un índice puede servir. Cada campo recibe un índice automático, y una
        consulta que necesita un índice compuesto falla con un error que enlaza a su creación. Así, el coste de una
        consulta depende solo del número de resultados.
      </p>

      <p>
        Enterprise no crea índices y ejecuta las consultas aunque no los haya. A cambio, lee la colección entera y cobra
        por los bytes leídos, y ordena en memoria, con lo que puede chocar con el límite de memoria por consulta (128
        MiB). Como no hay error, no se nota mientras desarrollas con unas decenas de documentos; aparece cuando crecen
        los datos.
      </p>

      <p>
        Esto cuesta ejecutar un millón de veces una consulta que busca a un usuario por su nombre de usuario. Los
        documentos pesan 2 KiB; la primera fila es el <Ext href={SRC.queryPricing}>ejemplo de precios</Ext> de Google
        y la segunda, el mismo cálculo con 100.000 documentos.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Colección</th>
              <th>Standard (índice automático)</th>
              <th>Enterprise (con índice)</th>
              <th>Enterprise (sin índice)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 documentos</th>
              <td className="tabular-nums">0,30 US$</td>
              <td className="tabular-nums">0,10 US$</td>
              <td className="tabular-nums">2,50 US$</td>
            </tr>
            <tr>
              <th scope="row">100.000 documentos</th>
              <td className="tabular-nums">0,30 US$</td>
              <td className="tabular-nums">0,10 US$</td>
              <td className="tabular-nums">2.500 US$</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Un solo índice marca una diferencia de 25.000 veces en lo que cuesta la misma consulta (100.000 × 2 KiB ÷ 4 KiB
        = 50.000 unidades por consulta).
      </p>

      <p>
        Esa diferencia también la puede usar otra persona. Si los clientes pueden listar una colección, cualquiera puede
        añadir un filtro sobre un campo sin índice y hacer que Firestore recorra todo lo que tiene permiso para leer.
        Como nada coincide, <code>limit</code> no sirve, y las reglas de seguridad no pueden bloquear un filtro añadido
        a una consulta. En Standard, esa consulta simplemente falla.
      </p>

      <h3 id="habits">Cuatro hábitos</h3>

      <ol>
        <li>
          <strong>Escribe el índice cuando escribas la consulta.</strong> Por cada combinación de <code>where</code> y{' '}
          <code>orderBy</code> sobre una colección que sigue creciendo, añade un índice a{' '}
          <code>firestore.indexes.json</code> y despliégalo con <code>firebase deploy --only firestore:indexes</code>.
          Eso incluye los índices de un solo campo que Standard creaba por ti. Las lecturas por ID de documento no
          necesitan índice. Este es el índice para <code>{INDEXED_QUERY}</code>:
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Compruébalo con Query Explain antes de publicar.</strong> En la consola de Firebase, ejecuta la misma
          consulta en el editor de consultas (Query Editor) de la pestaña Datos (Data) de Firestore y abre la pestaña
          Query Explain. Si al fondo del árbol de ejecución aparece <code>TableScan</code>, se leyó la colección entera
          sin índice.
        </li>
        <li>
          <strong>Acota el acceso de los clientes.</strong> Exige <Ext href={SRC.appCheck}>App Check</Ext> para rechazar
          las solicitudes que no vengan de tu app, y usa reglas de seguridad para atar las lecturas de listas a una
          igualdad sobre un campo indexado, como <code>resource.data.ownerId == request.auth.uid</code>. Así, si alguien
          provoca un recorrido, se queda dentro de los documentos de ese usuario.
        </li>
        <li>
          <strong>Activa Query Insights y las alertas de presupuesto.</strong> Query Insights muestra tus consultas
          frecuentes y su rendimiento, lo que te dice dónde falta un índice. En el plan Blaze, configura también una
          alerta de presupuesto de Cloud Billing.
        </li>
      </ol>

      <p>
        Cómo encontrar en producción los índices que faltan y pasárselos a un agente de IA está en la <Link href={guidePath('firestore-enterprise-indexes')}>guía de gestión de índices de Firestore Enterprise</Link>.
      </p>

      <h2 id="setup">Empezar en Enterprise</h2>

      <p>
        En la consola de Firebase, abre Firestore, haz clic en Crear base de datos (Create database), elige Enterprise y
        el modo nativo (Native mode), y define un ID y una ubicación. Deja activadas las actualizaciones en tiempo real
        (Realtime Updates), que vienen así por defecto. Se pueden cambiar después con{' '}
        <Ext href={SRC.gcloudUpdate}>gcloud</Ext>, pero mientras estén desactivadas, la base no admite listeners. A
        partir de ahí, tres cosas son distintas de Standard.
      </p>

      <ol>
        <li>
          <strong>Pasa el ID de la base de datos en tu código.</strong> Una base de datos Enterprise es una a la que tú
          le pones nombre; <code>(default)</code> solo existe en Standard. Los SDK se conectan a <code>(default)</code>{' '}
          salvo que les indiques otra.
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>Indica la base de datos y la edición en firebase.json.</strong> Así las reglas y los índices se
          despliegan en esa base y el emulador arranca como Enterprise. Crea antes la base de datos en la consola. Si la
          base indicada no existe, <code>firebase deploy</code> la crea por ti, y Firebase CLI 15.12 la crea entonces en
          modo de compatibilidad con MongoDB, que los SDK de Firebase no pueden usar.
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>El uso gratuito va a la primera base de datos que crees, y solo a esa.</strong> Si el proyecto tiene
          una base Standard que no usas, bórrala antes de crear la Enterprise, para que el uso gratuito pase a
          Enterprise.
        </li>
      </ol>

      <h2 id="standard">Cuándo Standard sigue siendo mejor</h2>

      <ul>
        <li>
          <strong>Apps que ya funcionan en Standard.</strong> No migres hasta que de verdad necesites Pipeline.
        </li>
        <li>
          <strong>Proyectos sin nadie que cuide las consultas y los índices.</strong> Que Standard se niegue a ejecutar
          consultas sin índice es tu red de seguridad.
        </li>
        <li>
          <strong>Apps cuyos clientes leen directamente colecciones públicas grandes.</strong> En las listas públicas que
          las reglas no pueden acotar, cualquiera puede provocar un recorrido completo.
        </li>
        <li>
          <strong>Apps que escriben y borran mucho, o que leen sobre todo documentos grandes.</strong> Pasados los puntos
          de equilibrio de arriba, Standard sale más barato.
        </li>
        <li>
          <strong>
            Cuando necesitas herramientas que dan por hecha la base <code>(default)</code> o Cloud Functions de 1.ª
            gen.
          </strong>{' '}
          Las bases Enterprise tienen nombre propio y los activadores de 1.ª gen. no las admiten.
        </li>
      </ul>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Ediciones de Firestore</Ext>,{' '}
          <Ext href={SRC.compare}>comparación de ediciones en modo nativo</Ext>,{' '}
          <Ext href={SRC.overview}>descripción general del modo nativo de Enterprise</Ext>: diferencias de funciones,
          índices, orden y recorridos
        </li>
        <li>
          <Ext href={SRC.pricing}>Precios de Enterprise</Ext>,{' '}
          <Ext href={SRC.queryPricing}>ejemplos de precios de consultas</Ext>,{' '}
          <Ext href={SRC.writePricing}>ejemplos de precios de escrituras y borrados</Ext>,{' '}
          <Ext href={SRC.firebasePricing}>precios de Firebase</Ext>: precios y uso gratuito
        </li>
        <li>
          <Ext href={SRC.migrate}>Migrar de Standard a Enterprise</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>notas de la versión de Firestore</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Primeros pasos con Enterprise</Ext>,{' '}
          <Ext href={SRC.databases}>administrar bases de datos</Ext>,{' '}
          <Ext href={SRC.restDatabases}>configuración de la base de datos (REST)</Ext>,{' '}
          <Ext href={SRC.gcloudUpdate}>cambiar la configuración de la base de datos (gcloud)</Ext>,{' '}
          <Ext href={SRC.locations}>ubicaciones</Ext>, <Ext href={SRC.quotas}>cuotas y uso gratuito</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Índices de Enterprise</Ext>, <Ext href={SRC.indexesJson}>formato JSON de índices</Ext>
          , <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Reglas de seguridad para Pipeline</Ext>, <Ext href={SRC.appCheck}>App Check</Ext>
          , <Ext href={SRC.functions}>activadores de Cloud Functions</Ext>, <Ext href={SRC.emulator}>emulador</Ext>
        </li>
      </ul>
    </>
  );
}
