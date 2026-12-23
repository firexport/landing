import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Spanish. Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console controls are
// named in Spanish with the English name in parentheses, as in the Enterprise vs Standard post.
export default function Body() {
  return (
    <>
      <h1>Gestión de índices en Firestore Enterprise: solo recuerda esto</h1>

      <p className="lead">
        Firestore Enterprise ejecuta una consulta aunque ningún índice coincida con ella. Escanea la colección entera y te
        cobra lo que escaneó. Así que un índice que falta no da error: solo se nota en el costo y la latencia, y mientras
        desarrollas con pocos documentos ni siquiera se nota.{' '}
        <strong>
          Deja que un agente de IA cree los índices para tus consultas; a ti te toca encontrar lo que se le escapó con las
          dos formas de abajo y devolvérselo.
        </strong>
      </p>

      <p>
        Las lecturas se cobran a una unidad por cada 4 KiB leídos, así que sin índice la factura crece con el tamaño de la
        colección. Una consulta que busca un documento de 2 KiB entre 100.000 cuesta 2 unidades con índice y 50.000 sin él
        (<Ext href={SRC.queryPricing}>ejemplos de precios de consultas</Ext>).
      </p>

      <Updated date={guide.updated}>Firexport, la extensión que menciona esta guía, es nuestra. Puedes hacer lo mismo sin ella.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Cuando una consulta es lenta o cara',
            what: 'Pásasela a la IA para que encuentre la causa con Query Explain y la corrija.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: 'Para encontrar a tiempo las consultas problemáticas',
            what: 'Exporta los datos de Query Insights y pásaselos a la IA para que mejore esas consultas.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. Haz que la IA corrija con Query Explain las consultas lentas o caras</h2>

      <p>
        Un agente de IA ejecuta Query Explain por su cuenta con una biblioteca cliente de servidor, así que solo tienes que
        decirle qué consulta es lenta o cara (<Ext href={SRC.explain}>Query Explain</Ext>,{' '}
        <Ext href={SRC.optimize}>Optimiza el rendimiento de las consultas</Ext>).
      </p>

      <p>
        Si quieres verlo tú, ejecuta las mismas condiciones en el editor de consultas (Query Editor) de la pestaña Datos
        (Data) de Firestore en la consola y abre la pestaña Query Explain. Si al fondo del árbol de ejecución aparece{' '}
        <code>TableScan</code>, se escaneó todo sin índice. La consola ejecuta la consulta de verdad, así que pagas lo que
        cuesta la consulta. Con Firexport ves el resultado como una tarjeta con unidades de lectura, latencia y el árbol de
        ejecución.
      </p>

      <h2 id="query-insights">2. Exporta Query Insights para que la IA encuentre a tiempo las consultas problemáticas</h2>

      <p>
        Query Explain solo mira la consulta que eliges, pero la pestaña Query Insights de Firestore en la consola agrupa
        por forma las consultas que realmente se ejecutan y muestra, de hasta 30 días, cuántas veces se ejecutó cada una y
        su media de resultados devueltos, documentos escaneados y entradas de índice escaneadas (
        <Ext href={SRC.insights}>Query Insights</Ext>). La IA elige las consultas que escanean mucho más de lo que
        devuelven y añade los índices que necesitan.
      </p>

      <p>
        Query Insights no tiene una API documentada, así que un agente no puede leerlo por sí mismo: la revisión empieza
        cuando una persona le pasa los datos. También sirve copiar la tabla de la consola.
      </p>

      <p>
        Firexport añade un botón Exportar a la derecha del selector de período de Query Insights que guarda las 100
        consultas principales en CSV o JSON, con los valores sin redondear y una muestra de cada consulta. No lee nada
        de tu base de datos. Úsalo para conservar los datos más allá de 30 días, comparar antes y después de cambiar un
        índice o pasárselos a un agente de IA. Firexport es gratis en un proyecto, el proyecto activo, y funciona en
        todos los proyectos con Pro.
      </p>

      <InstallCta slug={guide.slug}>Exporta Query Insights a CSV o JSON y pásaselo a tu agente de IA.</InstallCta>

      <p>
        Query Insights también muestra recomendaciones de índices. Abre una desde la fila de la consulta y guárdala, y el
        índice se crea en la base de datos al momento. Las recomendaciones se generan periódicamente a partir de consultas
        pasadas y solo proponen índices compuestos nuevos. Nunca sugieren cambiar ni borrar un índice que ya tienes.
      </p>

      <p>
        Query Insights solo te muestra algo cuando alguien lo abre. Crea una política de alertas de Cloud Monitoring para
        que te avise si el escaneo sube de golpe, sobre las unidades de lectura facturadas (
        <code>firestore.googleapis.com/api/billable_read_units</code>) o los documentos escaneados por consulta (
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>) (
        <Ext href={SRC.metrics}>lista de métricas</Ext>). También puedes pedirle a la IA que cree la política de alertas.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">Fuentes</h2>

      <p>Revisado el 2026-11-20. Las páginas de Enterprise se actualizaron por última vez el 2026-11-18.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>Descripción general de los índices</Ext>: sin índices automáticos
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>,{' '}
          <Ext href={SRC.optimize}>Optimiza el rendimiento de las consultas</Ext>: el árbol de ejecución, TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: sus columnas, 30 días de retención, las recomendaciones de índices
          y sus límites
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>Ejemplos de precios</Ext>,{' '}
          <Ext href={SRC.queryPricing}>ejemplos de precios de consultas</Ext>, <Ext href={SRC.quotas}>cuotas</Ext>: unidades
          de lectura, costo de Query Explain, 128 MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Métricas de Cloud Monitoring</Ext>: <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Medición de Firexport (2026-09-24): el editor de consultas de la consola siempre ejecuta en modo analyze</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: '¿Qué pasa si consultas Firestore Enterprise sin índice?',
    answer:
      'La consulta se ejecuta sin error. Escanea la colección entera (un TableScan), se cobran unidades de lectura por los bytes escaneados y la ordenación se hace en memoria, con un límite de 128 MiB por consulta.',
  },
  {
    question: '¿Firestore Enterprise crea índices de un solo campo automáticamente?',
    answer:
      'No. No crea ningún índice. Incluso una consulta con un solo orderBy necesita su propio índice para evitar un escaneo.',
  },
  {
    question: '¿Cómo compruebo si una consulta usa un índice?',
    answer:
      'Mira el nodo inferior del árbol de ejecución en Query Explain. Un TableScan significa que no se usó ningún índice; si se usó uno, el nodo muestra su ID y sus campos.',
  },
  {
    question: '¿Las recomendaciones de índices de Query Insights se aplican solas?',
    answer: 'No. El índice se crea solo cuando abres la recomendación y la guardas.',
  },
];
