import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Produktionsdaten in den Firestore-Emulator importieren</h1>

      <p className="lead">
        Der Firestore-Emulator startet leer und vergisst alles, wenn er stoppt. Die Firebase-Dokumentation erklärt,
        wie der Emulator seine eigenen Daten speichert und lädt, aber nicht, wie Produktionsdaten hineinkommen. Es gibt
        drei Wege. Laden Sie die Daten einmal, speichern Sie sie in einem Ordner, und der Emulator startet jedes Mal
        damit.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Eine Stichprobe einer Sammlung, in jedem Tarif',
            what: 'mit einer Browser-Erweiterung aus der Console als JSON exportieren und mit einem kurzen Skript in den Emulator schreiben.',
            anchor: 'firexport-json',
            method: 'Methode 1',
          },
          {
            when: 'Sammlungen mit ihren Untersammlungen, alle Typen exakt',
            what: 'ein Admin-SDK-Skript, das die Produktion liest und in den Emulator schreibt.',
            anchor: 'admin-sdk-copy',
            method: 'Methode 2',
          },
          {
            when: 'Die ganze Datenbank, im Blaze-Tarif',
            what: 'ein verwalteter Export, heruntergeladen und mit --import gestartet.',
            anchor: 'managed-export',
            method: 'Methode 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport-JSON + Seed-Skript</th>
              <th>2. Kopie mit dem Admin SDK</th>
              <th>3. Verwalteter Export + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Was Sie bekommen</th>
              <td>Die Ergebnisse einer Abfrage</td>
              <td>Die Sammlungen, die Sie nennen, mit Untersammlungen</td>
              <td>Die ganze Datenbank</td>
            </tr>
            <tr>
              <th scope="row">Feldtypen</th>
              <td>
                Zahlen, Maps und Arrays bleiben erhalten; Zeitstempel, Geopunkte und Referenzen wandelt das Skript um
              </td>
              <td>Alle erhalten</td>
              <td>Alle erhalten</td>
            </tr>
            <tr>
              <th scope="row">Abrechnung aktiviert</th>
              <td>Nicht nötig</td>
              <td>Nicht nötig</td>
              <td>Erforderlich (Blaze-Tarif)</td>
            </tr>
            <tr>
              <th scope="row">Berechnete Lesevorgänge</th>
              <td>Etwa einer pro Dokument in den Ergebnissen</td>
              <td>Zwei pro Dokument (es liest das Dokument und listet seine Untersammlungen auf)</td>
              <td>Einer pro Dokument, dazu der Speicher des Buckets</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Alle drei brauchen die Firebase CLI und Java 21 oder neuer: firebase-tools 15 bricht mit „firebase-tools no
        longer supports Java version before 21“ ab. Schreibvorgänge in den Emulator kosten nichts, Lesevorgänge in der
        Produktion schon.
      </p>

      <h2 id="firexport-json">1. JSON mit Firexport exportieren, dann den Emulator befüllen</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die dem Abfrage-Builder (Query builder) von Firestore in der Firebase Console einen Exportieren-Button
        hinzufügt. Exportieren Sie eine Stichprobe der Produktion als JSON, dann schreibt ein kurzes Admin-SDK-Skript
        sie in den Emulator. Weder Abrechnung noch ein Dienstkontoschlüssel sind nötig. Firexport ist in einem Projekt,
        dem aktiven Projekt, kostenlos und funktioniert mit Pro in allen Projekten.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Firestore Database</strong>, wechseln Sie zum{' '}
          <strong>Abfrage-Builder (Query builder)</strong>, wählen Sie die Sammlung, fügen Sie ein Limit oder Filter für
          die gewünschte Stichprobe hinzu und klicken Sie auf <strong>Ausführen (Run)</strong>.
        </li>
        <li>
          Öffnen Sie das Menü <strong>⋮</strong> neben dem Button <strong>Exportieren</strong> und wählen Sie{' '}
          <strong>Als JSON exportieren</strong>.
        </li>
        <li>
          Starten Sie den Emulator: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Führen Sie <code>npm install firebase-admin</code> aus, speichern Sie das Skript unten als{' '}
          <code>seed-emulator.mjs</code>, ersetzen Sie <code>your-project-id</code> durch die Projekt-ID des Emulators,
          tragen Sie in <code>TYPES</code> Ihre Felder ein und führen Sie{' '}
          <code>node seed-emulator.mjs orders.json orders</code> aus.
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
        <figcaption>„Als JSON exportieren“ steht im Menü ⋮ neben dem Exportieren-Button.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Das Skript setzt <code>FIRESTORE_EMULATOR_HOST</code>, bevor es den Client erstellt, und schreibt daher nur
          in den Emulator. Schreibvorgänge des Admin SDK umgehen dort ebenfalls die Sicherheitsregeln, und ein zweiter
          Lauf überschreibt dieselben IDs.
        </li>
        <li>
          JSON behält Zahlen, Booleans, null, Maps und Arrays. Zeitstempel, Geopunkte und Referenzen kommen als Text an:
          Tragen Sie diese Felder in <code>TYPES</code> ein (<code>settings.updatedAt</code> greift in eine Map), sonst
          bleiben sie Strings.
        </li>
        <li>
          Firexport schreibt diese Werte komplett: Zeitstempel in ISO 8601, vollständige Referenzpfade und Geopunkte
          als Breiten- und Längengrad.
        </li>
        <li>
          Für eine Untersammlung führen Sie die Abfrage als Sammlungsgruppe (Collection group) aus und aktivieren{' '}
          <strong>Dokumentpfad einschließen</strong> in den <strong>Einstellungen</strong> des Menüs. Jede Zeile hat
          dann einen <code>Document Path</code>, und das Skript schreibt jedes Dokument unter diesen Pfad, sodass Sie
          das Argument für die Sammlung weglassen können.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        Exportieren Sie eine Stichprobe der Produktion als JSON aus der Console und befüllen Sie damit den Emulator.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Mit einem Admin-SDK-Skript aus der Produktion kopieren</h2>

      <p>
        Dieses Skript liest die Sammlungen, die Sie nennen, mit Ihren eigenen Anmeldedaten aus der Produktion und
        schreibt jedes Dokument unter denselben Pfad im Emulator, Untersammlungen eingeschlossen. Werte behalten ihre
        Firestore-Typen: Zeitstempel, Geopunkte, Bytes und Referenzen. Ihr Konto braucht Lesezugriff: Inhaber,
        Bearbeiter oder Cloud Datastore-Betrachter.
      </p>

      <ol>
        <li>
          SDK installieren: <code>npm install firebase-admin</code>
        </li>
        <li>
          Für lokale Anmeldedaten anmelden: <code>gcloud auth application-default login</code>
        </li>
        <li>
          Emulator mit derselben Projekt-ID starten: <code>{START_EMULATOR}</code>
        </li>
        <li>
          Speichern Sie das Skript als <code>copy-to-emulator.mjs</code>, setzen Sie <code>PROJECT_ID</code> und führen
          Sie <code>node copy-to-emulator.mjs users orders</code> in einer Shell ohne{' '}
          <code>FIRESTORE_EMULATOR_HOST</code> aus.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Es braucht zwei Apps, weil <code>FIRESTORE_EMULATOR_HOST</code> jeden Admin-SDK-Client zum Emulator schickt,
          auch den für die Produktion. Deshalb verweigert es den Start, wenn die Variable gesetzt ist, und lässt nur
          seinen zweiten Client auf <code>127.0.0.1:8080</code> zeigen.
        </li>
        <li>
          <code>LIMIT</code> begrenzt jede Sammlung, auf jeder Ebene. Jedes Dokument ist ein berechneter Lesevorgang,
          und das Auflisten seiner Untersammlungen ist ein weiterer.
        </li>
        <li>
          Ein Dokument, das selbst nicht existiert, aber Untersammlungen hat (die Console zeigt seine ID kursiv), wird
          übersprungen, samt allem, was darunter liegt.
        </li>
        <li>
          Damit Namen und E-Mail-Adressen echter Nutzer nicht auf Ihrem Laptop landen, ändern Sie sie vor dem
          Schreiben, zum Beispiel <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>.
        </li>
      </ul>

      <h2 id="managed-export">3. Einen verwalteten Export mit --import laden</h2>

      <p>
        Der Emulator speichert seine Daten im selben Format wie der verwaltete Export von Firestore, und{' '}
        <code>--import</code> liest auch einen verwalteten Export: Laden Sie ihn herunter und übergeben Sie seinen
        Ordner. Er braucht aktivierte Abrechnung (Blaze-Tarif), einen Cloud-Storage-Bucket und die Rolle Inhaber oder
        Cloud Datastore-Import-/Export-Administrator zusammen mit Storage-Administrator.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Übergeben Sie den Ordner, der die Datei <code>.overall_export_metadata</code> enthält, und behalten Sie für
          beide denselben Namen bei (<code>prod-export/prod-export.overall_export_metadata</code>). Die CLI meldet
          „Detected non-emulator Firestore export“. Ältere Antworten legen dafür eine{' '}
          <code>firebase-export-metadata.json</code> an; die ist nicht nötig.
        </li>
        <li>
          Importierte Dokumente erscheinen unter der Projekt-ID, mit der der Emulator läuft, sie muss also nicht mit der
          der Produktion übereinstimmen.
        </li>
        <li>
          Der Export wird mit einem Lesevorgang pro Dokument berechnet. Löschen Sie ihn danach aus dem Bucket, damit er
          keinen Speicher mehr kostet.
        </li>
      </ul>

      <h2 id="keep-data">Die Daten zwischen Läufen behalten</h2>

      <p>
        Sind die Daten einmal drin, speichern Sie sie in einem Ordner und starten von da an aus diesem Ordner. Er
        enthält den eigenen Export des Emulators, daher liest <code>--import</code> ihn direkt.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code> schreibt nur, wenn der Emulator sauber beendet wird. Wird der Prozess hart
          beendet, gehen die Änderungen seit dem Start verloren.
        </li>
        <li>
          Committen Sie den Ordner, damit Team und CI dieselben Daten haben, oder tragen Sie ihn in{' '}
          <code>.gitignore</code> ein, wenn er Daten echter Nutzer enthält.
        </li>
        <li>
          Nutzt die Produktion die Enterprise-Edition von Firestore, setzen Sie{' '}
          <code>&quot;edition&quot;: &quot;enterprise&quot;</code> unter <code>firestore</code> in{' '}
          <code>firebase.json</code>. Das Emulator-Log zeigt, in welcher Edition er gestartet ist; eine ältere Firebase
          CLI wie 15.12 ignoriert die Einstellung.
        </li>
      </ul>

      <h2 id="not-showing">Wenn die Emulator UI keine Daten zeigt</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was Sie sehen</th>
              <th>Warum</th>
              <th>Lösung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Das Skript meldet die Dokumente als geschrieben, aber die UI ist leer</td>
              <td>Der Emulator hält geschriebene Daten pro Projekt-ID, und das Skript hat eine andere verwendet</td>
              <td>
                Verwenden Sie die ID, mit der der Emulator gestartet wurde (<code>firebase use</code> oder{' '}
                <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>Die Dokumente sind in der Produktion gelandet</td>
              <td>
                <code>FIRESTORE_EMULATOR_HOST</code> war beim Erstellen des Clients nicht gesetzt
              </td>
              <td>
                Setzen Sie die Variable vor <code>getFirestore()</code> auf <code>127.0.0.1:8080</code>, wie es das
                Seed-Skript tut
              </td>
            </tr>
            <tr>
              <td>Eine benannte Datenbank wirkt leer</td>
              <td>Die UI öffnet die Standarddatenbank</td>
              <td>
                Rufen Sie <code>localhost:4000/firestore/DATABASE_ID/data</code> auf
              </td>
            </tr>
            <tr>
              <td>Die Daten sind nach einem Neustart weg</td>
              <td>Der Emulator hält Daten nur im Arbeitsspeicher</td>
              <td>
                Starten Sie ihn mit <code>--import=./seed --export-on-exit</code>
              </td>
            </tr>
            <tr>
              <td>Ihre App zeigt noch alte Daten</td>
              <td>Der Offline-Cache des Client-SDK</td>
              <td>Schalten Sie die Persistenz ab, solange Sie den Emulator nutzen</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann firebase emulators:start --import einen Export von gcloud firestore lesen?',
    answer:
      'Ja, sobald er auf Ihrem Rechner liegt. Laden Sie den Exportordner mit gcloud storage cp herunter und übergeben Sie ihn an --import: Die Firebase CLI findet die Datei .overall_export_metadata darin und lädt sie. Behalten Sie für den Ordner und diese Datei den Namen des Exports bei.',
  },
  {
    question: 'Kann ich Produktionsdaten ohne Blaze-Tarif in den Emulator laden?',
    answer:
      'Ja. Der verwaltete Export braucht die Abrechnung, zwei andere Wege nicht: ein Admin-SDK-Skript, das die Produktion liest und in den Emulator schreibt, oder ein JSON-Export aus der Console (zum Beispiel mit Firexport), den ein Seed-Skript in den Emulator schreibt. Beide lesen Produktionsdokumente, die von den kostenlosen 50.000 Lesevorgängen pro Tag abgehen.',
  },
  {
    question: 'Wie behalte ich die Daten des Firestore-Emulators über Neustarts hinweg?',
    answer:
      'Starten Sie ihn mit firebase emulators:start --import=./seed --export-on-exit. Er lädt den Ordner beim Start und schreibt die Daten dorthin zurück, wenn Sie ihn mit Strg+C beenden. firebase emulators:export ./seed speichert einen laufenden Emulator jederzeit.',
  },
  {
    question: 'Warum zeigt die Emulator UI meine Seed-Daten nicht?',
    answer:
      'Meist liegt es an der Projekt-ID. Der Emulator hält über die SDKs geschriebene Daten pro Projekt-ID, und die UI zeigt die der ID, mit der der Emulator gestartet wurde. Initialisieren Sie das Admin SDK mit derselben ID. Sind die Dokumente stattdessen in der Produktion gelandet, war FIRESTORE_EMULATOR_HOST nicht gesetzt, bevor der Client erstellt wurde.',
  },
  {
    question: 'Gelten die Sicherheitsregeln, wenn ich den Emulator befülle?',
    answer:
      'Nein. Das Admin SDK verbindet sich als Administrator mit dem Emulator, daher funktioniert das Befüllen mit beliebigen Regeln. Die Anfragen Ihrer App über die Client-SDKs werden weiterhin gegen firestore.rules geprüft.',
  },
];
