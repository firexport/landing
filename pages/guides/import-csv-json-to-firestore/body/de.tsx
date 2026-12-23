import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, guide, importFields, importIcon, importRun, importScript } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>CSV und JSON in Firestore importieren</h1>

      <p className="lead">
        Die Firebase Console legt Firestore-Dokumente einzeln über Dokument hinzufügen (Add document) an und hat
        keinen Button, um eine Datei zu laden. Der eigene Import von Google, <code>gcloud firestore import</code>,
        liest nur die eigenen Exportdateien von Firestore, kein CSV oder JSON. Es gibt drei Wege, eine Datei in eine
        Sammlung zu bekommen. Welcher passt, hängt davon ab, wie groß die Datei ist und woher sie kommt.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Eine CSV- oder JSON-Datei in eine Sammlung, jetzt sofort',
            what: 'in der Bereichsansicht (Panel view) der Console mit einer Browser-Erweiterung importieren.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Eine sehr große Datei, ein Job nach Zeitplan oder eigene Umwandlungen',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Eine ganze Datenbank aus einem anderen Projekt oder aus einer Sicherung',
            what: 'verwalteter Export und Import mit gcloud (liest kein CSV oder JSON).',
            anchor: 'gcloud-import',
            method: 'Methode 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Console + Erweiterung</th>
              <th>2. Admin-SDK-Skript</th>
              <th>3. Verwalteter Import mit gcloud</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren, Ihr Google-Konto verbinden</td>
              <td>Node.js und Google-Cloud-Anmeldedaten</td>
              <td>Ein Cloud-Storage-Bucket und gcloud</td>
            </tr>
            <tr>
              <th scope="row">Liest</th>
              <td>CSV, JSON, JSON Lines oder eingefügten Text</td>
              <td>CSV, JSON, JSON Lines (was Ihr Code liest)</td>
              <td>Nur die eigenen Exportdateien von Firestore</td>
            </tr>
            <tr>
              <th scope="row">Feldtypen</th>
              <td>Pro Feld gewählt, mit Vorschau</td>
              <td>Was Ihr Code umwandelt</td>
              <td>Aus dem Export übernommen</td>
            </tr>
            <tr>
              <th scope="row">Vorhandene Dokumente</th>
              <td>Belassen, ersetzen oder zusammenführen</td>
              <td>Erstellen, ersetzen oder zusammenführen</td>
              <td>Überschrieben</td>
            </tr>
            <tr>
              <th scope="row">Abrechnung aktiviert</th>
              <td>Nicht nötig</td>
              <td>Nicht nötig</td>
              <td>Erforderlich (Blaze-Tarif)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport aus der Firebase Console importieren</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die der Bereichsansicht von Firestore ein Importsymbol hinzufügt: rechts am Ende der Zeile{' '}
        <strong>Dokument hinzufügen (Add document)</strong> jeder Sammlung. Es schreibt mit einem Google-Konto, das
        Sie verbinden – kein Dienstkontoschlüssel und kein Code einzurichten.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Firestore Database</strong> &gt; <strong>Daten (Data)</strong> in
          der <strong>Bereichsansicht (Panel view)</strong> und klicken Sie auf die Sammlung, in die Sie importieren
          möchten.
        </li>
        <li>
          Klicken Sie auf das Importsymbol rechts am Ende der Zeile <strong>Dokument hinzufügen (Add document)</strong>.
        </li>
        <li>
          Wählen Sie eine CSV-, JSON- oder JSON-Lines-Datei aus oder ziehen Sie sie hinein – oder wechseln Sie zu{' '}
          <strong>Text einfügen</strong> und klicken Sie auf <strong>Lesen</strong>.
        </li>
        <li>
          Prüfen Sie den Typ jedes Felds und woher die Dokument-IDs kommen, und wählen Sie, was passiert, wenn ein
          Dokument schon existiert.
        </li>
        <li>
          Beim ersten Mal klicken Sie im Fenster auf <strong>Google-Konto verbinden</strong>, wählen das Konto, das in
          das Projekt schreiben darf, und erlauben den Zugriff im Fenster von Google. Klicken Sie dann auf{' '}
          <strong>Importieren</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={importIcon}
          alt="Die Bereichsansicht von Firestore in der Firebase Console mit dem Importsymbol, das Firexport am Ende der Zeile „Dokument hinzufügen“ einfügt"
          width={2100}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Das Importsymbol sitzt rechts am Ende von „Dokument hinzufügen“, in der Sammlung, die Sie füllen möchten.</figcaption>
      </figure>

      <figure>
        <img
          src={importFields}
          alt="Das Importfenster nach dem Lesen einer CSV: drei Dokumente, acht Felder und ein gewählter Typ für jedes Feld"
          width={1920}
          height={2024}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Jede Spalte wird ein Feld mit einem vorgeschlagenen Typ. Aus der Spalte Document ID werden die IDs.</figcaption>
      </figure>

      <h3 id="field-types">Feldtypen und Dokument-IDs</h3>

      <ul>
        <li>
          CSV-Zellen sind Text, und JSON kennt keine Zeitstempel oder Referenzen. Deshalb schlägt Firexport für jedes
          Feld anhand seiner Werte einen Typ vor: String, Ganzzahl, Zahl (double), Boolescher Wert, Zeitstempel,
          Referenz, Geopunkt oder Bytes (base64) – oder Nicht importieren. Es schlägt einen Typ nur vor, wenn jeder
          Wert passt, und Sie können jeden davon ändern.
        </li>
        <li>
          Zeitstempel können ISO 8601 (<code>2026-10-01T09:30:00Z</code>), <code>2026-10-01 09:30:00</code> in der
          Zeitzone Ihres Browsers oder Millisekunden sein. Referenzen können ein Pfad wie <code>users/u1</code> sein.
          Werte in Maps und Arrays behalten ihre JSON-Typen, verschachtelte Daten gehören also in JSON: Eine
          CSV-Spalte ist immer ein Feld der obersten Ebene.
        </li>
        <li>
          Dokument-IDs kommen aus einer Spalte, die Sie wählen, aus den Schlüsseln eines JSON-Objekts, oder es werden
          neue zufällige IDs. Eine Spalte <code>Document ID</code> wird automatisch gewählt, eine von Firexport
          exportierte Datei lässt sich also unverändert importieren. Als Pfad geschriebene IDs wie{' '}
          <code>/users/u1</code> verwenden ihr letztes Segment.
        </li>
        <li>
          Eine Vorschau zeigt das erste Dokument so, wie es geschrieben wird, mit dem Typ jedes Werts. Zeilen, die
          sich nicht schreiben lassen – etwa ein Wert, der nicht zu seinem Typ passt, oder eine doppelte ID –, werden
          aufgelistet und weggelassen, bevor etwas gesendet wird.
        </li>
      </ul>

      <h3 id="existing-documents">Wenn ein Dokument schon existiert</h3>

      <p>
        <strong>Belassen</strong>, die Voreinstellung, erstellt nur neue Dokumente: Zeilen, deren ID schon existiert,
        schlagen fehl und werden aufgelistet. <strong>Ersetzen</strong> gibt dem Dokument genau die Felder aus der
        Datei. <strong>Zusammenführen</strong> schreibt die Felder aus der Datei, auch innerhalb von Maps, und behält
        die anderen Felder des Dokuments. Neue zufällige IDs treffen nie auf ein vorhandenes Dokument.
      </p>

      <figure>
        <img
          src={importRun}
          alt="Die drei Optionen für vorhandene Dokumente, eine Vorschau des ersten Dokuments mit seinen Typen und der Button „3 Dokumente importieren“"
          width={1920}
          height={1120}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Das Fenster zeigt, wohin die Dokumente gehen, bevor Sie starten.</figcaption>
      </figure>

      <p>
        Jedes Dokument ist ein Firestore-Schreibvorgang, der dem Projekt berechnet wird. Firexport sendet bis zu 500
        Schreibvorgänge pro Sekunde und wiederholt die, die aus einem vorübergehenden Grund fehlgeschlagen sind. Ist
        jede Zeile geschrieben, schließt sich das Fenster mit einem kurzen Hinweis; sind einige fehlgeschlagen, listet
        es sie auf, bietet einen CSV-Bericht an und kann fortsetzen. Die Schreibvorgänge nutzen die Berechtigungen des
        verbundenen Kontos, daher gelten die Sicherheitsregeln nicht. Ihre Datei geht von Ihrem Browser direkt zu
        Google und nie zu uns. Dateien und eingefügter Text dürfen bis zu 100 MB groß sein.
      </p>

      <InstallCta slug={guide.slug}>
        Importieren Sie eine CSV- oder JSON-Datei direkt aus der Console in Firestore – ohne Skript und ohne
        Dienstkontoschlüssel.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mit einem Admin-SDK-Skript importieren</h2>

      <p>
        Für eine Datei über 100 MB, einen Import, der nach Zeitplan läuft, oder eigene Umwandlungen schreibt ein
        Node.js-Skript mit dem Firebase Admin SDK die Zeilen selbst. Das Skript unten liest eine CSV mit Kopfzeile,
        ein JSON-Array, ein JSON-Objekt mit Dokument-IDs als Schlüsseln oder JSON Lines und schreibt ein Dokument pro
        Zeile. Es braucht ein Konto, das in Firestore schreiben darf: einen Projekt-Inhaber oder -Bearbeiter oder die
        Rolle Cloud Datastore-Nutzer.
      </p>

      <ol>
        <li>
          SDK und einen CSV-Parser installieren: <code>npm install firebase-admin csv-parse</code>
        </li>
        <li>
          Für lokale Anmeldedaten anmelden: <code>gcloud auth application-default login</code>. Auf einem Server
          lassen Sie stattdessen <code>GOOGLE_APPLICATION_CREDENTIALS</code> auf einen Dienstkontoschlüssel zeigen.
        </li>
        <li>
          Speichern Sie das Skript unten als <code>import-to-firestore.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code>, tragen Sie in <code>TYPES</code> Ihre Felder ein und führen Sie{' '}
          <code>node import-to-firestore.mjs orders.csv orders</code> aus.
        </li>
      </ol>

      <pre><code>{importScript.trimEnd()}</code></pre>

      <ul>
        <li>
          CSV-Zellen sind Text: Das Skript wandelt nur die in <code>TYPES</code> aufgeführten Felder um und behält den
          Rest als Strings. Eine leere Zelle wird zu einem fehlenden Feld. JSON-Werte behalten ihre Typen, und Maps und
          Arrays werden unverändert geschrieben – außer einem Array direkt in einem anderen Array, das Firestore
          ablehnt.
        </li>
        <li>
          Jede Zeile wird umgewandelt, bevor etwas geschrieben wird. Ein ungültiger Wert hält das Skript also mit
          seiner Zeile und seinem Feld an, statt einen halben Import zu hinterlassen.
        </li>
        <li>
          Ist <code>MODE</code> auf <code>&apos;create&apos;</code> gesetzt, bleiben vorhandene Dokumente unberührt,
          und ihre Zeilen werden als fehlgeschlagen aufgelistet. <code>&apos;set&apos;</code> ersetzt sie, und{' '}
          <code>&apos;merge&apos;</code> fügt die Felder der Datei hinzu. Zeilen ohne ID bekommen bei jedem Lauf eine
          neue zufällige ID: Führen Sie das Skript zweimal aus, werden sie also doppelt angelegt.
        </li>
        <li>
          <code>BulkWriter</code> bündelt die Schreibvorgänge, beginnt mit 500 pro Sekunde, steigert sich, so weit die
          500/50/5-Regel von Firestore es erlaubt, und wiederholt Schreibvorgänge, die aus einem vorübergehenden Grund
          fehlgeschlagen sind. Die Sammlung kann ein Untersammlungspfad sein, etwa <code>users/u1/orders</code>. Wie
          Methode 1 umgeht es die Sicherheitsregeln, und jedes Dokument ist ein Schreibvorgang.
        </li>
      </ul>

      <h2 id="gcloud-import">3. Eine ganze Datenbank mit dem verwalteten Import von gcloud kopieren</h2>

      <p>
        <code>gcloud firestore import</code>, auch über die Seite Import/Export von Firestore in der Google Cloud
        Console erreichbar, ist der verwaltete Import von Firestore. Er liest nur, was{' '}
        <code>gcloud firestore export</code> im eigenen Format von Firestore in einen Cloud-Storage-Bucket geschrieben
        hat, kein CSV oder JSON. Nutzen Sie ihn, um eine Sicherung wiederherzustellen oder um Sammlungen samt ihren
        Typen aus einem Projekt oder einer Datenbank in ein anderes Projekt oder eine andere Datenbank zu kopieren.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>Die Abrechnung muss aktiviert sein (Blaze-Tarif). Der Import ist ein Schreibvorgang pro Dokument.</li>
        <li>
          Ein Import überschreibt Dokumente mit derselben ID und lässt die anderen Dokumente stehen. Er löst keine
          Cloud Functions aus.
        </li>
        <li>
          Ihr Konto braucht die Rolle Inhaber, Cloud Datastore-Inhaber oder Cloud Datastore-Import-/Export-Administrator.
          Um aus dem Bucket eines anderen Projekts zu importieren, braucht der Firestore-Dienst-Agent des
          Zielprojekts, <code>service-PROJECT_NUMBER@gcp-sa-firestore.iam.gserviceaccount.com</code>, Zugriff auf
          diesen Bucket.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann die Firebase Console eine CSV- oder JSON-Datei in Firestore importieren?',
    answer:
      'Nein. Der Tab „Daten“ von Firestore legt Dokumente einzeln über Dokument hinzufügen (Add document) an, und gcloud firestore import liest nur die eigenen Exportdateien von Firestore. Um eine CSV- oder JSON-Datei zu laden, braucht es ein Admin-SDK-Skript oder eine Browser-Erweiterung wie Firexport, die der Console einen Import hinzufügt.',
  },
  {
    question: 'Wie importiere ich eine JSON-Datei in Firestore?',
    answer:
      'Nutzen Sie ein JSON-Array von Objekten, eines pro Dokument, oder ein Objekt mit Dokument-IDs als Schlüsseln. In Firexport klicken Sie auf das Importsymbol in der Zeile Dokument hinzufügen (Add document) der Sammlung und wählen die Datei; Maps und Arrays behalten ihre JSON-Typen. Mit dem Admin SDK lesen Sie die Datei und schreiben jedes Objekt mit BulkWriter, wie im Skript oben.',
  },
  {
    question: 'Wie werden Zeitstempel und Referenzen importiert?',
    answer:
      'CSV und JSON können keine Firestore-Typen tragen, ein Zeitstempel in einer Datei ist also nur Text, bis etwas ihn umwandelt. Firexport wandelt ihn um, wenn Sie den Typ des Felds auf Zeitstempel, Referenz oder Geopunkt setzen. In einem Skript wandeln Sie ihn selbst um, zum Beispiel mit Timestamp.fromDate(new Date(value)) oder db.doc(path).',
  },
  {
    question: 'Gelten die Sicherheitsregeln bei einem Import?',
    answer:
      'Nein. Der Import von Firexport, das Admin SDK und gcloud schreiben alle mit den IAM-Berechtigungen eines Kontos, und Sicherheitsregeln gelten nur für die Client-SDKs. Prüfen Sie die Daten und das Konto, bevor Sie importieren.',
  },
  {
    question: 'Was kostet ein Import in Firestore?',
    answer:
      'Jedes importierte Dokument ist ein Schreibvorgang, egal mit welcher Methode. Im kostenlosen Spark-Tarif geht das von den 20.000 Schreibvorgängen pro Tag ab, und Schreibvorgänge darüber hinaus schlagen fehl, bis das Kontingent zurückgesetzt wird. Im Blaze-Tarif werden Schreibvorgänge über das kostenlose Kontingent hinaus zum Preis des Standorts Ihrer Datenbank abgerechnet.',
  },
];
