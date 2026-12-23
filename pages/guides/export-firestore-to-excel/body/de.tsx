import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// German. The console's and Excel's controls are named in German with the English name in parentheses.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>Text mit Akzenten oder nicht-lateinischer Text ist verstümmelt: „José Müller“ erscheint als „JosÃ© MÃ¼ller“</>,
    cause: <>Die CSV ist UTF-8 ohne Byte-Order-Mark (BOM), also liest Excel sie in der Legacy-Codierung Ihres Systems</>,
    fix: <>Verwenden Sie eine CSV, die mit einem BOM beginnt (die von Firexport tut das), oder stellen Sie <strong>Dateiursprung (File Origin)</strong> auf 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>Jede Zeile landet in Spalte A</>,
    cause: <>Ihre Region nutzt das Semikolon als Listentrennzeichen (in Europa üblich), die Datei aber Kommas</>,
    fix: <>Stellen Sie <strong>Trennzeichen (Delimiter)</strong> auf Komma</>,
  },
  {
    symptom: <>„00123“ wird zu 123, und eine 20-stellige ID zu 1,23457E+19</>,
    cause: <>Excel macht aus allem, was wie eine Zahl aussieht, eine Zahl, und Zahlen behalten nur 15 Stellen</>,
    fix: <>Stellen Sie die Datentyperkennung auf <strong>Datentypen nicht erkennen (Do not detect data types)</strong>, damit jede Spalte als Text ankommt</>,
  },
  {
    symptom: <>Zeitstempel sortieren sich als Text, nicht als Datum</>,
    cause: <>Direkt geöffnet lässt Excel ISO-8601-Text wie 2026-08-24T04:16:09Z als Text. Mit ausgeschalteter Typerkennung ist jede Spalte Text</>,
    fix: <>Ändern Sie in <strong>Daten transformieren (Transform Data)</strong> den Typ der Spalte auf Datum/Uhrzeit/Zeitzone</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Firestore-Daten nach Excel exportieren</h1>

      <p className="lead">
        Excel kann Firestore nicht direkt lesen, also führt jeder Weg über eine Datei: eine CSV, die Sie in Excel
        öffnen, oder eine .xlsx, die ein Skript für Sie schreibt. Die Datei zu bekommen ist der leichte Teil. Sie zu
        öffnen, ohne dass Excel Text verstümmelt, führende Nullen verwirft oder alles in eine Spalte quetscht – daran
        scheitern die meisten, und auch das behandelt diese Anleitung.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Methode 2 braucht sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Die Ergebnisse einer Abfrage, jetzt sofort',
            what: 'eine CSV aus dem Abfrage-Builder (Query builder) der Console mit einer Browser-Erweiterung exportieren und dann über Daten > Aus Text/CSV (Data > From Text/CSV) importieren.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Eine ganze Sammlung, mit bereits typisierten Zahlen und Datumsangaben',
            what: 'ein Admin-SDK-Skript, das eine .xlsx-Datei schreibt.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Google Tabellen statt Excel',
            what: 'eine der beiden Dateien über Datei > Importieren (File > Import) importieren.',
            anchor: 'google-sheets',
            method: 'Google Tabellen',
          },
        ]}
      />

      <h2 id="firebase-console">1. Eine CSV aus der Firebase Console exportieren und in Excel öffnen</h2>

      <p>
        Die Firestore-Seite der Firebase Console hat einen <strong>Abfrage-Builder (Query builder)</strong>, der eine
        Abfrage ausführt und die Ergebnisse in einer Tabelle zeigt – aber nichts, womit man sie herunterladen könnte.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die neben diesen Ergebnissen einen Exportieren-Button hinzufügt.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Firestore Database</strong> und wechseln Sie von der{' '}
          <strong>Bereichsansicht (Panel view)</strong> zum <strong>Abfrage-Builder (Query builder)</strong> (oben rechts
          im Tab „Daten“).
        </li>
        <li>
          Wählen Sie die Sammlung unter <strong>Abfragebereich (Query scope)</strong> und <strong>Pfad (Path)</strong>,
          fügen Sie bei Bedarf Filter oder ein Limit hinzu und klicken Sie auf <strong>Ausführen (Run)</strong>.
        </li>
        <li>
          Klicken Sie über den Ergebnissen auf <strong>Exportieren</strong>. Firexport geht alle Ergebnisseiten durch
          und lädt eine CSV-Datei herunter.
        </li>
        <li>
          Gehen Sie in Excel auf <strong>Daten &gt; Aus Text/CSV (Data &gt; From Text/CSV)</strong> (Gruppe „Daten
          abrufen und transformieren“), wählen Sie die Datei, prüfen Sie die Vorschau und klicken Sie auf{' '}
          <strong>Laden (Load)</strong>. Die Tabelle unten sagt, welche Einstellung Sie ändern, wenn die Vorschau falsch
          aussieht.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Der Firestore-Abfrage-Builder in der Firebase Console mit dem Exportieren-Button, den Firexport über den Abfrageergebnissen hinzufügt"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Der Exportieren-Button sitzt über den Ergebnissen des Abfrage-Builders.</figcaption>
      </figure>

      <p>
        Die CSV von Firexport beginnt mit einem UTF-8-Byte-Order-Mark, daher liest Excel nicht-englischen Text auch
        dann richtig, wenn Sie die Datei nur doppelklicken. Beim Doppelklick rät Excel aber weiterhin Trennzeichen und
        Typen, weshalb der Importdialog der sicherere Weg ist. Firexport schreibt ISO-8601-Zeitstempel, die Excel in
        Datumswerte umwandeln kann, und stellt lange Maps und Arrays wieder her, die die Console mit „…“ abschneidet. Es
        ist in einem Projekt, dem aktiven Projekt, kostenlos und funktioniert mit Pro in allen Projekten.
      </p>

      <InstallCta slug={guide.slug}>
        Exportieren Sie Ihre nächste Firestore-Abfrage direkt aus der Console in eine CSV, die sich in Excel sauber
        öffnet.
      </InstallCta>

      <h3 id="csv-problems">Wenn Excel eine CSV verhunzt</h3>

      <p>
        Das passiert mit jeder CSV, egal wie Sie sie exportiert haben. Alle Abhilfen sind Einstellungen in der
        Vorschau von <strong>Aus Text/CSV (From Text/CSV)</strong>.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was Sie sehen</th>
              <th>Warum</th>
              <th>Abhilfe</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Maps und Arrays kommen als Text in einer Zelle an, weil eine Zelle einen Wert enthält. Wenn Sie ihre Felder
        als Spalten brauchen, wählen Sie die Spalte in <strong>Daten transformieren (Transform Data)</strong> aus und
        nutzen <strong>Analysieren &gt; JSON (Parse &gt; JSON)</strong>, dann erweitern Sie sie. Das braucht gültiges
        JSON in jeder Zelle, was Firexport und das Skript unten immer schreiben.
      </p>

      <h2 id="admin-sdk-script">2. Eine .xlsx-Datei mit einem Admin-SDK-Skript schreiben</h2>

      <p>
        Ein Skript kann den CSV-Schritt überspringen und direkt eine Excel-Arbeitsmappe schreiben, in der jede Zelle
        schon den richtigen Typ hat: Zahlen als Zahlen, Zeitstempel als Datum und IDs als Text, sodass nichts eine
        führende Null verliert. Es braucht Node.js und ein Konto, das Firestore lesen darf: einen Projekt-Inhaber oder
        -Bearbeiter oder die Rolle Cloud Datastore-Betrachter.
      </p>

      <ol>
        <li>
          Admin SDK und ExcelJS installieren: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          Für lokale Anmeldedaten anmelden: <code>gcloud auth application-default login</code>. Auf einem Server
          lassen Sie stattdessen <code>GOOGLE_APPLICATION_CREDENTIALS</code> auf einen Dienstkontoschlüssel zeigen.
        </li>
        <li>
          Speichern Sie das Skript unten als <code>export-to-excel.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code> und führen Sie <code>node export-to-excel.mjs users</code> aus.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Die Arbeitsmappe hat ein Blatt mit dem Namen der Sammlung und einer fetten, fixierten Kopfzeile: eine Spalte{' '}
          <code>documentId</code>, dann eine Spalte pro Feld.
        </li>
        <li>
          Zeitstempel sind Excel-Datumswerte, angezeigt als <code>yyyy-mm-dd hh:mm:ss</code>, in UTC. Maps, Arrays und
          Geopunkte sind JSON-Text, Referenzen sind Dokumentpfade.
        </li>
        <li>
          Ein Excel-Blatt fasst 1.048.576 Zeilen, und das Skript hält jede Zeile im Speicher, bis es die Datei
          schreibt. Für größere Sammlungen nehmen Sie den gcloud-und-BigQuery-Weg aus der{' '}
          <Link href={guidePath('export-firestore-to-csv')}>CSV-Anleitung</Link>.
        </li>
      </ul>

      <h2 id="google-sheets">Google Tabellen</h2>

      <p>
        Google Tabellen öffnet beide Dateien. Gehen Sie auf <strong>Datei &gt; Importieren (File &gt; Import)</strong>,
        laden Sie die CSV oder die .xlsx hoch und wählen Sie, wohin sie soll (eine neue Tabelle, ein neues Blatt oder
        das aktuelle).
      </p>

      <ul>
        <li>Bei einer CSV stellen Sie das Trennzeichen auf <strong>Komma</strong> (oder lassen es auf Automatisch erkennen).</li>
        <li>
          Deaktivieren Sie <strong>Text in Zahlen, Datumsangaben und Formeln umwandeln (Convert text to numbers, dates,
          and formulas)</strong>, wenn Ihre Daten IDs, Telefonnummern oder Codes mit führenden Nullen enthalten. Sonst
          macht Tabellen aus „00123“ eine 123.
        </li>
        <li>Eine Tabelle fasst insgesamt 10 Millionen Zellen, über alle Blätter hinweg.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann Excel sich direkt mit Firestore verbinden?',
    answer:
      'Nicht mit einem eingebauten Connector: „Daten abrufen“ in Excel hat keine Firestore-Quelle. Sie exportieren zuerst eine Datei, entweder eine CSV, die Excel importiert, oder eine .xlsx, die ein Skript schreibt – wie in dieser Anleitung.',
  },
  {
    question: 'Warum zeigt Excel in meiner CSV verstümmelte Zeichen wie „JosÃ©“?',
    answer:
      'Die Datei ist UTF-8, hat aber kein Byte-Order-Mark, also liest Excel sie in der Legacy-Codierung Ihres Systems. Verwenden Sie eine CSV, die mit einem BOM beginnt (die von Firexport tut das), oder importieren Sie sie über Daten > Aus Text/CSV (Data > From Text/CSV) und stellen Sie Dateiursprung (File Origin) auf 65001: Unicode (UTF-8).',
  },
  {
    question: 'Wie viele Zeilen fassen Excel oder Google Tabellen?',
    answer:
      'Ein Excel-Arbeitsblatt fasst 1.048.576 Zeilen, eine Zelle höchstens 32.767 Zeichen. Eine Google-Tabellen-Datei fasst insgesamt 10 Millionen Zellen. Für größere Sammlungen exportieren Sie mit gcloud und BigQuery als CSV und arbeiten dort mit den Daten.',
  },
  {
    question: 'Kostet der Export von Firestore-Daten Geld?',
    answer:
      'Jede Methode liest jedes exportierte Dokument mindestens einmal, und Firestore rechnet das als Dokumentlesevorgänge ab. Innerhalb des täglichen kostenlosen Kontingents kostet das nichts.',
  },
];
