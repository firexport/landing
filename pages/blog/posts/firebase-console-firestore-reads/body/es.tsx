import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Spanish. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console controls are
// named in Spanish with the English name in parentheses (the console's language follows the account and may be
// English). How the numbers were measured is in ko.tsx's header comment.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Ver datos en la consola de Firebase también genera lecturas de Firestore. Se cobran igual que las lecturas de tu
        app, y la factura no puede distinguir unas de otras. Contamos las solicitudes que la consola envía y recibe, y
        las cotejamos con las métricas de Cloud Monitoring.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">En resumen</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>La vista de panel lee cada documento dos veces.</strong> En una colección grande, un clic cuesta
            608.{' '}
            <a className="underline underline-offset-2" href="#panel">
              Vista de panel
            </a>
          </li>
          <li>
            <strong>El compilador de consultas lee dos veces cada resultado.</strong> Al abrirlo se suman 52, así que
            con 66 resultados son 184.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              Compilador de consultas
            </a>
          </li>
          <li>
            <strong>Las pestañas abiertas siguen leyendo.</strong> Cada cambio de un documento en la vista de panel
            cuesta 1.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              Pestañas abiertas
            </a>
          </li>
          <li>
            <strong>La pestaña Uso no cuenta igual que la facturación.</strong> Lo que vale es la factura.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              Diferencias
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">Lecturas por acción</h2>

      <p>Edición Standard, según las reglas de facturación.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Lo que haces</th>
              <th>Lecturas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Abrir la pestaña Datos (Data)</th>
              <td>1 (lista de colecciones de nivel superior)</td>
            </tr>
            <tr>
              <th scope="row">Abrir una colección en la vista de panel</th>
              <td>Documentos × 2 + 8 (hasta 300)</td>
            </tr>
            <tr>
              <th scope="row">Desplazarse por la lista de documentos hasta los 300 siguientes</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">Abrir un documento</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">Abrir el compilador de consultas</th>
              <td>Hasta 52 + la primera ejecución</td>
            </tr>
            <tr>
              <th scope="row">Ejecutar el compilador de consultas</th>
              <td>2 por resultado</td>
            </tr>
            <tr>
              <th scope="row">Una consulta sin resultados</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">Una agregación como COUNT</th>
              <td>1 por cada 1.000 entradas de índice</td>
            </tr>
            <tr>
              <th scope="row">Dejar la vista de panel abierta</th>
              <td>1 cada vez que se agrega o cambia un documento en pantalla</td>
            </tr>
            <tr>
              <th scope="row">Volver a cargar la página</th>
              <td>La pantalla actual, otra vez desde cero</td>
            </tr>
            <tr>
              <th scope="row">Pestañas Reglas, Índices y Uso</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">Vista de panel: dos veces por documento</h2>

      <p>
        Al abrir una colección en la vista de panel (Panel view), la consola recibe los mismos documentos dos veces.
      </p>

      <ol>
        <li>
          <strong>La lista de IDs de documentos.</strong> Solo trae los IDs, sin campos, pero cuesta 1 por documento. De
          300 en 300.
        </li>
        <li>
          <strong>Una consulta en tiempo real sobre el mismo rango.</strong> Vuelve a traer los documentos de la lista,
          ahora con sus campos, y los sigue observando. Otra vez 1 por documento.
        </li>
      </ol>

      <p>
        A eso se suman el primer documento, que se abre solo (2), y las consultas que la consola abre y cierra enseguida
        (6): +8.
      </p>

      <ul>
        <li>
          <strong>Una colección de 23 documentos</strong>: 54.
        </li>
        <li>
          <strong>Una colección de más de 300 documentos</strong>: 608 con un clic. 600 cada vez que te desplazas por la
          lista y se cargan los 300 siguientes.
        </li>
        <li>
          <strong>Recorrer 10.000 documentos hasta el final</strong> cuesta unas 20.000. Es el 40% del uso gratuito
          diario (50.000).
        </li>
        <li>
          <strong>Cada documento que abres cuesta 2</strong>: el documento, 1, y comprobar si tiene subcolecciones, 1.
        </li>
      </ul>

      <h2 id="query-builder">Compilador de consultas: dos veces por resultado</h2>

      <p>El compilador de consultas (Query builder) lee dos cosas cada vez que ejecuta una consulta.</p>

      <ul>
        <li>
          <strong>Todos los resultados</strong>: 1 por resultado.
        </li>
        <li>
          <strong>Una comprobación de subcolecciones por cada fila del resultado</strong>: 1 por fila. Con 120
          resultados, son 120 comprobaciones.
        </li>
      </ul>

      <p>Al abrirlo se suman 52.</p>

      <ul>
        <li>
          <strong>Los primeros 50 documentos de la colección</strong>: sea cual sea la consulta, trae 50 en orden de ID
          de documento y los cierra enseguida. 50.
        </li>
        <li>
          <strong>Dos listas de colecciones</strong>: la lista de colecciones de nivel superior y el selector de
          colecciones. 2.
        </li>
      </ul>

      <p>
        Y la consulta de la URL, o la última que usaste, se ejecuta enseguida. Pasa incluso si solo cambias de la vista
        de panel al compilador de consultas.
      </p>

      <p>
        En una pestaña nueva, abrir una consulta con 66 resultados cuesta 52 + 66 × 2 = 184; volver a ejecutarla, 132.
        Incluso una consulta con solo 3 resultados cuesta 58 al abrirla. De esos 184, la pestaña Explicación de la
        consulta (Query Explain) solo muestra las lecturas de todos los resultados (66).
      </p>

      <p>
        Si solo necesitas la cantidad, COUNT sale mucho más barato. Cuesta 1 por cada 1.000 entradas de índice, así que
        contar 10.000 cuesta 10.
      </p>

      <h2 id="open-tabs">Las pestañas abiertas siguen leyendo</h2>

      <ul>
        <li>
          Mientras una página de Firestore está abierta, la consola observa en tiempo real los documentos de la vista de
          panel. No observa los resultados del compilador de consultas.
        </li>
        <li>
          Si se agrega o cambia un documento observado, 1; si cambia y sale de los resultados, también 1. Si se elimina,
          0.
        </li>
        <li>
          Con dejar en pantalla un solo documento que cambia una vez por segundo, ya son 86.400 o más al día. Supera por
          sí solo el uso gratuito.
        </li>
        <li>Al volver a cargar, la consola trae otra vez desde cero las consultas de la pantalla.</li>
        <li>
          Cuando la conexión se corta y vuelve (al cerrar la laptop, al cambiar de red), las consultas también pueden
          cobrarse como nuevas.
        </li>
      </ul>

      <h2 id="dashboard">La pestaña Uso no cuenta igual que la facturación</h2>

      <p>
        La pestaña Uso (Usage) de Firestore y Cloud Monitoring no cuentan las lecturas igual que la facturación. Si no
        coinciden, lo que vale es la factura.
      </p>

      <ul>
        <li>
          <strong>Listas de IDs de colección</strong>: el panel de uso cuenta 1 por cada ID devuelto; la facturación, 1
          por solicitud. Por eso, comprobar un documento sin subcolecciones da 0 en el panel de uso y 1 en la factura.
        </li>
        <li>
          <strong>Consultas sin resultados</strong>: 0 en el panel de uso, 1 en la factura.
        </li>
        <li>
          <strong>Ejemplo</strong>: la consulta de 66 resultados de arriba da 170 en el panel de uso (medido) y 184
          según las reglas de facturación.
        </li>
      </ul>

      <h2 id="enterprise">Edición Enterprise</h2>

      <ul>
        <li>
          Las lecturas se cuentan por el tamaño de los datos leídos, no por documentos (unidades de lectura de 4 KiB).
        </li>
        <li>
          El editor de consultas (Query Editor) muestra en cada ejecución las unidades de lectura exactas en la pestaña
          Explicación de la consulta. Una ejecución que leyó 100 documentos (11,63 KiB) costó 3 unidades de lectura.
        </li>
      </ul>

      <h2 id="reduce">Cómo reducir las lecturas</h2>

      <ol>
        <li>
          <strong>Cierra la pestaña cuando termines de mirar.</strong> Cuanto más cambia la colección, más importa.
        </li>
        <li>
          <strong>Mira las colecciones grandes en el compilador de consultas, con un LIMIT pequeño.</strong> En la vista
          de panel, un clic cuesta 608; una consulta con LIMIT 10 cuesta 72 al abrirla y 20 al volver a ejecutarla, y no
          lee más aunque la dejes abierta.
        </li>
        <li>
          <strong>Para contar, usa COUNT.</strong> Cuesta miles de veces menos que desplazarse por la lista hasta el
          final.
        </li>
        <li>
          <strong>Revisa lo que cuesta una consulta en la pestaña Explicación de la consulta.</strong> En cada ejecución
          muestra las lecturas que corresponden a los resultados.
        </li>
      </ol>

      <h2 id="method">Cómo lo medimos</h2>

      <p>
        En un proyecto de prueba (Standard, Chrome), interceptamos y contamos las solicitudes que la consola envía y
        recibe. El 26 de septiembre y el 20 de octubre de 2026 cotejamos el conteo con
        el <code>document/read_ops_count</code> de Cloud Monitoring del mismo minuto, y el 11 y el 12 de diciembre lo
        volvimos a comprobar en la consola actual. Para contar usamos{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        , que cuenta las lecturas de cada pestaña de la consola con las reglas de este artículo (gratis).
      </p>

      <ul>
        <li>
          La cantidad de documentos en la pestaña Red del navegador no es la cantidad de lecturas. Los mismos documentos
          que el servidor reenvió al volver a sincronizar los resultados (RESET) no se cobraron.
        </li>
        <li>
          La consola cambia sin previo aviso. Entre septiembre y octubre, por ejemplo, cambiaron las solicitudes del
          compilador de consultas.
        </li>
      </ul>

      <h2 id="sources">Fuentes</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>Administrar datos con la consola</Ext>,{' '}
          <Ext href={SRC.billingFaq}>uso de la consola en las preguntas frecuentes de facturación</Ext>: las lecturas de
          la consola también se cobran, la factura no distingue la consola de la app y la consola usa consultas en
          tiempo real mientras la página está abierta.
        </li>
        <li>
          <Ext href={SRC.pricing}>Precios de Firestore</Ext>: actualizaciones en tiempo real, listeners desconectados,
          mínimo de 1 lectura, agregaciones, uso gratuito.{' '}
          <Ext href={SRC.otherQueries}>Consultas que no son lecturas de documentos</Ext>: las listas de IDs de colección
          cuestan 1 por solicitud.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>Supervisar el uso</Ext>: diferencias entre el panel de uso y la facturación.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>,{' '}
          <Ext href={SRC.enterprisePricing}>precios de Enterprise</Ext>.
        </li>
      </ul>
    </>
  );
}
