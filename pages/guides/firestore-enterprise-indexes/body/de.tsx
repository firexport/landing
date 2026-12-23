import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// German. Says what the Korean original (body/ko.tsx) says, in the same sections and anchors. Console controls are
// named in German with the English name in parentheses, as in the Enterprise vs Standard post.
export default function Body() {
  return (
    <>
      <h1>Firestore-Enterprise-Indizes verwalten: Merken Sie sich nur das</h1>

      <p className="lead">
        Firestore Enterprise führt eine Abfrage auch dann aus, wenn kein Index zu ihr passt. Es scannt die ganze Sammlung
        und berechnet Ihnen, was es gescannt hat. Ein fehlender Index löst also keinen Fehler aus, sondern zeigt sich nur in
        Kosten und Latenz – und während Sie mit wenigen Dokumenten entwickeln, gar nicht.{' '}
        <strong>
          Überlassen Sie das Anlegen der Indizes für Ihre Abfragen einem KI-Agenten. Ihre Aufgabe ist, auf die zwei Arten
          unten zu finden, was er übersehen hat, und es ihm wieder zu übergeben.
        </strong>
      </p>

      <p>
        Lesevorgänge kosten eine Einheit je 4 KiB gelesener Daten. Ohne Index wächst die Rechnung also mit der Größe der
        Sammlung. Eine Abfrage, die ein 2-KiB-Dokument unter 100.000 findet, kostet mit Index 2 Einheiten und ohne 50.000 (
        <Ext href={SRC.queryPricing}>Preisbeispiele für Abfragen</Ext>).
      </p>

      <Updated date={guide.updated}>Firexport, die in dieser Anleitung erwähnte Erweiterung, ist von uns. Es geht auch ohne sie.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Wenn eine Abfrage langsam oder teuer ist',
            what: 'Übergeben Sie sie der KI, damit sie die Ursache mit Query Explain findet und behebt.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: 'Um Problemabfragen früh zu finden',
            what: 'Exportieren Sie die Daten aus Query Insights und übergeben Sie sie der KI, damit sie diese Abfragen verbessert.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. Lassen Sie die KI langsame oder teure Abfragen mit Query Explain beheben</h2>

      <p>
        Ein KI-Agent führt Query Explain mit einer Server-Clientbibliothek selbst aus. Sie müssen ihm nur sagen, welche
        Abfrage langsam oder teuer ist (<Ext href={SRC.explain}>Query Explain</Ext>,{' '}
        <Ext href={SRC.optimize}>Abfrageleistung optimieren</Ext>).
      </p>

      <p>
        Wenn Sie selbst nachsehen möchten, führen Sie dieselben Bedingungen im Abfrageeditor (Query Editor) auf dem Tab
        „Daten“ (Data) von Firestore in der Console aus und öffnen den Tab Query Explain. Steht ganz unten im
        Ausführungsbaum <code>TableScan</code>, wurde alles ohne Index gescannt. Die Console führt die Abfrage tatsächlich
        aus, Sie zahlen also deren Kosten. Mit Firexport sehen Sie das Ergebnis als Karte mit Leseeinheiten, Latenz und
        Ausführungsbaum.
      </p>

      <h2 id="query-insights">2. Exportieren Sie Query Insights, damit die KI Problemabfragen früh findet</h2>

      <p>
        Query Explain betrachtet nur die Abfrage, die Sie auswählen. Der Tab Query Insights von Firestore in der Console
        fasst dagegen die tatsächlich laufenden Abfragen nach Form zusammen und zeigt für bis zu 30 Tage, wie oft jede lief
        und wie viele Ergebnisse, gescannte Dokumente und gescannte Indexeinträge sie im Schnitt hatte (
        <Ext href={SRC.insights}>Query Insights</Ext>). Die KI wählt die Abfragen aus, die weit mehr scannen, als sie
        zurückgeben, und legt die nötigen Indizes an.
      </p>

      <p>
        Für Query Insights gibt es keine dokumentierte API, ein Agent kann es also nicht selbst lesen: Die Prüfung beginnt,
        wenn ein Mensch die Daten übergibt. Die Tabelle aus der Console zu kopieren, geht auch.
      </p>

      <p>
        Firexport fügt rechts neben der Zeitraumauswahl von Query Insights eine Schaltfläche „Exportieren“ hinzu, die die
        Top-100-Abfragen als CSV oder JSON speichert, mit den ungerundeten Werten und einem Beispiel jeder Abfrage. Sie
        liest nichts aus Ihrer Datenbank. Nutzen Sie sie, um die Daten über 30 Tage hinaus aufzubewahren, um vor und nach
        einer Indexänderung zu vergleichen oder um sie einem KI-Agenten zu übergeben. Firexport ist in einem Projekt, dem
        aktiven Projekt, kostenlos und funktioniert mit Pro in allen Projekten.
      </p>

      <InstallCta slug={guide.slug}>Exportieren Sie Query Insights als CSV oder JSON und übergeben Sie es Ihrem KI-Agenten.</InstallCta>

      <p>
        Query Insights zeigt auch Indexempfehlungen. Öffnen Sie eine in der Zeile der Abfrage und speichern Sie sie, dann
        wird der Index sofort in der Datenbank angelegt. Die Empfehlungen entstehen regelmäßig aus vergangenen Abfragen und
        schlagen nur neue zusammengesetzte Indizes vor. Bestehende Indizes zu ändern oder zu löschen, schlagen sie nie vor.
      </p>

      <p>
        Query Insights zeigt nur etwas, wenn jemand es öffnet. Richten Sie eine Benachrichtigungsrichtlinie in Cloud
        Monitoring ein, damit Sie erfahren, wenn das Scannen plötzlich zunimmt – für abgerechnete Leseeinheiten (
        <code>firestore.googleapis.com/api/billable_read_units</code>) oder gescannte Dokumente pro Abfrage (
        <code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>) (
        <Ext href={SRC.metrics}>Liste der Messwerte</Ext>). Auch die Benachrichtigungsrichtlinie kann die KI für Sie
        anlegen.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">Quellen</h2>

      <p>Geprüft am 2026-11-20. Die Enterprise-Seiten wurden alle zuletzt am 2026-11-18 aktualisiert.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>Indexübersicht</Ext>: keine automatischen Indizes
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>Abfrageleistung optimieren</Ext>: der
          Ausführungsbaum, TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: die Spalten, 30 Tage Aufbewahrung, Indexempfehlungen und ihre
          Grenzen
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>Preisbeispiele</Ext>, <Ext href={SRC.queryPricing}>Preisbeispiele für Abfragen</Ext>
          , <Ext href={SRC.quotas}>Kontingente</Ext>: Leseeinheiten, Kosten von Query Explain, 128 MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring-Messwerte</Ext>: <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Messung von Firexport (2026-09-24): Der Abfrageeditor der Console läuft immer im analyze-Modus</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'Was passiert, wenn Sie Firestore Enterprise ohne Index abfragen?',
    answer:
      'Die Abfrage läuft ohne Fehler. Sie scannt die ganze Sammlung (ein TableScan), Leseeinheiten werden nach den gescannten Bytes berechnet, und sortiert wird im Arbeitsspeicher, mit einem Limit von 128 MiB pro Abfrage.',
  },
  {
    question: 'Legt Firestore Enterprise Einzelfeldindizes automatisch an?',
    answer:
      'Nein. Es legt gar keine Indizes an. Auch eine Abfrage mit nur einem orderBy braucht einen eigenen Index, um einen Scan zu vermeiden.',
  },
  {
    question: 'Wie prüfe ich, ob eine Abfrage einen Index verwendet?',
    answer:
      'Sehen Sie sich in Query Explain den untersten Knoten des Ausführungsbaums an. TableScan bedeutet, dass kein Index verwendet wurde; wird ein Index verwendet, zeigt der Knoten dessen ID und Felder.',
  },
  {
    question: 'Werden Indexempfehlungen aus Query Insights automatisch übernommen?',
    answer: 'Nein. Der Index wird nur angelegt, wenn Sie die Empfehlung öffnen und speichern.',
  },
];
