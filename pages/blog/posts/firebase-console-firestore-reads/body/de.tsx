import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors and tables. Console controls are
// named in German with the English name in parentheses (the console's language follows the account and may be English).
// How the numbers were measured is in ko.tsx's header comment.

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Auch wenn Sie sich Daten in der Firebase Console ansehen, sind das Firestore-Lesevorgänge. Sie werden genau wie
        die Lesevorgänge Ihrer App abgerechnet, und auf der Rechnung lassen sich beide nicht unterscheiden. Wir haben
        die Netzwerkanfragen der Console selbst gezählt und mit den Messwerten von Cloud Monitoring abgeglichen.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Die Bereichsansicht liest jedes Dokument zweimal.</strong> Ein Klick auf eine große Sammlung kostet
            608 Lesevorgänge.{' '}
            <a className="underline underline-offset-2" href="#panel">
              Bereichsansicht
            </a>
          </li>
          <li>
            <strong>Der Abfrage-Builder liest zweimal pro Ergebnis.</strong> Beim Öffnen kommen 52 dazu, 66 Ergebnisse
            kosten also 184 Lesevorgänge.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              Abfrage-Builder
            </a>
          </li>
          <li>
            <strong>Offene Tabs lesen weiter.</strong> Jede Änderung an einem Dokument in der Bereichsansicht kostet 1
            Lesevorgang.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              Offene Tabs
            </a>
          </li>
          <li>
            <strong>Der Tab „Nutzung“ zählt anders als die Abrechnung.</strong> Maßgeblich ist die Rechnung.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              Unterschiede
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">Lesevorgänge je Aktion</h2>

      <p>Standard-Edition, gezählt nach den Abrechnungsregeln.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was Sie tun</th>
              <th>Lesevorgänge</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Tab „Daten“ (Data) öffnen</th>
              <td>1 (Liste der Sammlungen auf oberster Ebene)</td>
            </tr>
            <tr>
              <th scope="row">Sammlung in der Bereichsansicht öffnen</th>
              <td>Anzahl der Dokumente × 2 + 8 (bis 300)</td>
            </tr>
            <tr>
              <th scope="row">In der Liste zu den nächsten 300 scrollen</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">Ein Dokument öffnen</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">Abfrage-Builder öffnen</th>
              <td>Bis zu 52 plus die erste Ausführung</td>
            </tr>
            <tr>
              <th scope="row">Abfrage-Builder ausführen</th>
              <td>2 pro Ergebnis</td>
            </tr>
            <tr>
              <th scope="row">Abfrage ohne Ergebnis</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">Aggregation wie COUNT</th>
              <td>1 je 1.000 Indexeinträge</td>
            </tr>
            <tr>
              <th scope="row">Bereichsansicht offen lassen</th>
              <td>1 pro Dokument, das auf dem Bildschirm hinzukommt oder sich ändert</td>
            </tr>
            <tr>
              <th scope="row">Neu laden</th>
              <td>Die aktuelle Ansicht noch einmal von vorn</td>
            </tr>
            <tr>
              <th scope="row">Tabs „Regeln“, „Indexe“ und „Nutzung“</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">Bereichsansicht: zweimal pro Dokument</h2>

      <p>Öffnen Sie eine Sammlung in der Bereichsansicht (Panel view), lädt die Console dieselben Dokumente zweimal.</p>

      <ol>
        <li>
          <strong>Die Liste der Dokument-IDs.</strong> Nur IDs ohne Felder, aber trotzdem 1 pro Dokument. 300 auf
          einmal.
        </li>
        <li>
          <strong>Eine Echtzeitabfrage über denselben Bereich.</strong> Sie lädt die Dokumente der Liste noch einmal
          mit ihren Feldern und beobachtet sie weiter. Wieder 1 pro Dokument.
        </li>
      </ol>

      <p>
        Dazu kommen das automatisch geöffnete erste Dokument (2) und Abfragen, die die Console kurz startet und gleich
        wieder schließt (6): +8.
      </p>

      <ul>
        <li>
          <strong>Sammlung mit 23 Dokumenten</strong>: 54.
        </li>
        <li>
          <strong>Sammlung mit mehr als 300 Dokumenten</strong>: 608 mit einem Klick. Jedes Weiterscrollen zu den
          nächsten 300 kostet 600.
        </li>
        <li>
          <strong>10.000 Dokumente bis zum Ende scrollen</strong>: etwa 20.000, also 40 % des kostenlosen
          Tageskontingents (50.000).
        </li>
        <li>
          <strong>Jedes geöffnete Dokument kostet 2</strong>: 1 für das Dokument, 1 für die Prüfung, ob es
          Untersammlungen hat.
        </li>
      </ul>

      <h2 id="query-builder">Abfrage-Builder: zweimal pro Ergebnis</h2>

      <p>Jedes Mal, wenn der Abfrage-Builder (Query builder) eine Abfrage ausführt, liest er zwei Dinge.</p>

      <ul>
        <li>
          <strong>Alle Ergebnisse</strong>: 1 pro Ergebnis.
        </li>
        <li>
          <strong>Eine Untersammlungsprüfung pro Ergebniszeile</strong>: 1 pro Zeile. Bei 120 Ergebnissen 120 Prüfungen.
        </li>
      </ul>

      <p>Beim Öffnen kommen 52 dazu.</p>

      <ul>
        <li>
          <strong>Die ersten 50 Dokumente der Sammlung</strong>: Unabhängig von der Abfrage lädt die Console 50
          Dokumente in der Reihenfolge der Dokument-IDs und hört gleich danach auf, sie zu beobachten. 50.
        </li>
        <li>
          <strong>Zwei Sammlungslisten</strong>: die Sammlungen auf oberster Ebene und die Sammlungsauswahl. 2.
        </li>
      </ul>

      <p>
        Dann läuft sofort die Abfrage aus der URL oder die zuletzt verwendete. Dafür genügt schon der Wechsel von der
        Bereichsansicht zum Abfrage-Builder.
      </p>

      <p>
        In einem neuen Tab kostet eine Abfrage mit 66 Ergebnissen beim Öffnen 52 + 66 × 2 = 184, jede weitere Ausführung
        132. Selbst eine Abfrage mit nur 3 Ergebnissen kostet beim Öffnen 58. Der Tab „Abfrageerklärung“ (Query Explain)
        zeigt von den 184 nur die Lesevorgänge der Ergebnisse (66).
      </p>

      <p>
        Brauchen Sie nur die Anzahl, ist COUNT viel günstiger: 1 je 1.000 Indexeinträge, selbst 10.000 Dokumente zu
        zählen kostet also nur 10.
      </p>

      <h2 id="open-tabs">Offene Tabs lesen weiter</h2>

      <ul>
        <li>
          Solange die Firestore-Seite geöffnet ist, beobachtet die Console die Dokumente der Bereichsansicht in
          Echtzeit. Die Ergebnisse des Abfrage-Builders beobachtet sie nicht.
        </li>
        <li>
          Kommt ein beobachtetes Dokument hinzu oder ändert es sich: 1. Fällt es durch eine Änderung aus den
          Ergebnissen: ebenfalls 1. Wird es gelöscht: 0.
        </li>
        <li>
          Schon ein einziges angezeigtes Dokument, das sich jede Sekunde ändert, kostet mindestens 86.400 Lesevorgänge
          pro Tag und überschreitet damit allein das kostenlose Kontingent.
        </li>
        <li>Beim Neuladen holt die Console die Abfragen der aktuellen Ansicht noch einmal von vorn.</li>
        <li>
          Auch ein Verbindungsabbruch mit Wiederverbindung (Laptop zugeklappt, Netzwerkwechsel) kann als neue Abfrage
          abgerechnet werden.
        </li>
      </ul>

      <h2 id="dashboard">Der Tab „Nutzung“ zählt anders als die Abrechnung</h2>

      <p>
        Der Tab „Nutzung“ (Usage) von Firestore und Cloud Monitoring zählen Lesevorgänge anders als die Abrechnung.
        Weichen die Zahlen ab, gilt die Rechnung.
      </p>

      <ul>
        <li>
          <strong>Sammlungs-ID-Listen</strong>: Das Dashboard zählt 1 je zurückgegebene ID, die Abrechnung 1 je
          Anfrage. Die Prüfung eines Dokuments ohne Untersammlungen ergibt deshalb im Dashboard 0, auf der Rechnung 1.
        </li>
        <li>
          <strong>Abfragen ohne Ergebnis</strong>: im Dashboard 0, auf der Rechnung 1.
        </li>
        <li>
          <strong>Beispiel</strong>: Die Abfrage mit 66 Ergebnissen von oben ergibt im Dashboard 170 (gemessen), nach
          den Abrechnungsregeln 184.
        </li>
      </ul>

      <h2 id="enterprise">Enterprise-Edition</h2>

      <ul>
        <li>Gezählt wird nach der Größe der gelesenen Daten, nicht nach Dokumenten (Leseeinheiten zu je 4 KiB).</li>
        <li>
          Der Abfrageeditor (Query Editor) zeigt bei jeder Ausführung auf dem Tab „Abfrageerklärung“ die genauen
          Leseeinheiten. Eine Ausführung, die 100 Dokumente (11,63 KiB) gelesen hat, kostete 3 Leseeinheiten.
        </li>
      </ul>

      <h2 id="reduce">So lesen Sie weniger</h2>

      <ol>
        <li>
          <strong>Schließen Sie den Tab, wenn Sie fertig sind.</strong> Je öfter sich die Sammlung ändert, desto
          wichtiger ist das.
        </li>
        <li>
          <strong>Sehen Sie sich große Sammlungen im Abfrage-Builder mit kleinem LIMIT an.</strong> Die Bereichsansicht
          kostet 608 mit einem Klick, eine Abfrage mit LIMIT 10 beim Öffnen 72, bei jeder weiteren Ausführung 20 und
          nichts weiter, solange sie offen bleibt.
        </li>
        <li>
          <strong>Zählen Sie mit COUNT.</strong> Das ist mehrere tausend Mal günstiger, als die Liste bis zum Ende zu
          scrollen.
        </li>
        <li>
          <strong>Prüfen Sie die Kosten einer Abfrage auf dem Tab „Abfrageerklärung“.</strong> Dort stehen bei jeder
          Ausführung die Lesevorgänge für die Ergebnisse.
        </li>
      </ol>

      <h2 id="method">So haben wir gemessen</h2>

      <p>
        In einem Testprojekt (Standard, Chrome) haben wir die Netzwerkanfragen der Console abgefangen und gezählt. Am
        26. September und 20. Oktober 2026 haben wir die Zahlen mit <code>document/read_ops_count</code> von Cloud
        Monitoring aus derselben Minute abgeglichen und am 11. und 12. Dezember in der aktuellen Console noch einmal
        geprüft. Gezählt haben wir mit{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        , das pro Console-Tab nach den Regeln dieses Artikels zählt (kostenlos).
      </p>

      <ul>
        <li>
          Die Zahl der Dokumente im Netzwerk-Tab des Browsers ist nicht die Zahl der Lesevorgänge. Dokumente, die der
          Server beim erneuten Abgleich seiner Ergebnisse (RESET) noch einmal schickte, wurden nicht abgerechnet.
        </li>
        <li>
          Die Console ändert sich ohne Ankündigung. Schon zwischen September und Oktober haben sich die Anfragen des
          Abfrage-Builders geändert.
        </li>
      </ul>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>Daten in der Console verwalten</Ext>,{' '}
          <Ext href={SRC.billingFaq}>die Console in den Abrechnungs-FAQ</Ext>: Lesevorgänge der Console werden
          abgerechnet, die Rechnung trennt nicht zwischen Console und App, und solange die Seite geöffnet ist, nutzt die
          Console Echtzeitabfragen.
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore-Preise</Ext>: Echtzeit-Updates, getrennte Listener, Minimum von 1,
          Aggregationen, kostenloses Kontingent.{' '}
          <Ext href={SRC.otherQueries}>Andere Abfragen als Dokumentlesevorgänge</Ext>: Eine Sammlungs-ID-Liste kostet 1
          pro Anfrage.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>Nutzung überwachen</Ext>: Unterschiede zwischen Nutzungs-Dashboard und
          Abrechnung.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>, <Ext href={SRC.enterprisePricing}>Enterprise-Preise</Ext>.
        </li>
      </ul>
    </>
  );
}
