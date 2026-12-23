import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore-Daten als CSV exportieren</h1>

      <p className="lead">
        Die Firebase Console zeigt Ihre Firestore-Daten, hat aber keinen Button, um sie als CSV herunterzuladen. Es
        gibt drei praktikable Wege, eine CSV-Datei aus Firestore zu bekommen. Welcher passt, hängt davon ab, wie
        viele Daten Sie haben und wie viel Einrichtung Sie in Kauf nehmen.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Die Ergebnisse einer Abfrage, jetzt sofort',
            what: 'in der Console im Abfrage-Builder (Query builder) ausführen und mit einer Browser-Erweiterung exportieren.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Ein wiederholbarer Export oder Spalten nach Ihren Vorstellungen',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Jedes Dokument einer großen Sammlung, oder Sie nutzen bereits BigQuery',
            what: 'verwalteter Export mit gcloud, dann BigQuery nach CSV.',
            anchor: 'gcloud-bigquery',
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
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren</td>
              <td>Node.js und Google-Cloud-Anmeldedaten</td>
              <td>Cloud-Storage-Bucket und BigQuery-Dataset</td>
            </tr>
            <tr>
              <th scope="row">Abrechnung aktiviert</th>
              <td>Nicht nötig</td>
              <td>Nicht nötig</td>
              <td>Erforderlich (Blaze-Tarif)</td>
            </tr>
            <tr>
              <th scope="row">Exportiert</th>
              <td>Eine Abfrage aus dem Abfrage-Builder, mit Filtern, Sortierung und Limit</td>
              <td>Was Ihr Code abfragt</td>
              <td>Ganze Sammlungen</td>
            </tr>
            <tr>
              <th scope="row">Zeitstempel</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">Maps und Arrays</th>
              <td>JSON in einer Zelle</td>
              <td>JSON in einer Zelle</td>
              <td>JSON in einer Zelle, nach einer Abfrage zum Abflachen</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport aus der Firebase Console exportieren</h2>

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
          und lädt eine CSV-Datei herunter. Für JSON öffnen Sie das Menü <strong>⋮</strong> neben dem Button und wählen{' '}
          <strong>Als JSON exportieren</strong>.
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

      <p>Was in der Datei landet:</p>
      <ul>
        <li>Eine Spalte Document ID, dann eine Spalte pro Feld, so wie die Tabelle der Console sie zeigt.</li>
        <li>
          Werte so, wie Firestore sie speichert, nicht so, wie die Console sie anzeigt: ISO-8601-Zeitstempel,
          vollständige Referenzpfade, Geopunkte sowie ungekürzte Maps und Arrays, wiederhergestellt aus den Daten, die
          die Console bereits geladen hat.
        </li>
      </ul>

      <p>
        Kein Dienstkontoschlüssel und keine Abrechnung einzurichten: Es läuft in der Console-Sitzung, in der Sie schon
        angemeldet sind, und die Datei entsteht in Ihrem Browser. Es exportiert eine Abfrage auf einmal, eine
        Untersammlung kommt also nur mit, wenn Sie sie als Sammlungsgruppe abfragen. Es läuft in Chrome und anderen
        Chromium-basierten Browsern. Firexport ist in einem Projekt, dem aktiven Projekt, kostenlos und funktioniert
        mit Pro in allen Projekten.
      </p>

      <InstallCta slug={guide.slug}>
        Exportieren Sie Ihre nächste Firestore-Abfrage direkt aus der Console – ohne Skript und ohne
        Dienstkontoschlüssel.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mit einem Admin-SDK-Skript exportieren</h2>

      <p>
        Wenn Sie lieber keine Erweiterung nutzen oder der Export nach Zeitplan laufen muss, erledigt das ein kurzes
        Node.js-Skript mit dem Firebase Admin SDK. Es braucht ein Konto, das Firestore lesen darf: einen
        Projekt-Inhaber oder -Bearbeiter oder die Rolle Cloud Datastore-Betrachter.
      </p>

      <ol>
        <li>
          SDK installieren: <code>npm install firebase-admin</code>
        </li>
        <li>
          Für lokale Anmeldedaten anmelden: <code>gcloud auth application-default login</code>. Auf einem Server
          lassen Sie stattdessen <code>GOOGLE_APPLICATION_CREDENTIALS</code> auf einen Dienstkontoschlüssel zeigen.
        </li>
        <li>
          Speichern Sie das Skript unten als <code>export-to-csv.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code> und führen Sie <code>node export-to-csv.mjs users</code> aus.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Um eine Untersammlung über alle übergeordneten Dokumente hinweg zu exportieren, ändern Sie{' '}
          <code>db.collection</code> in <code>db.collectionGroup</code>.
        </li>
        <li>
          Das Skript hält alle Zeilen im Speicher, bevor es die Datei schreibt. Bei Millionen von Dokumenten nehmen Sie
          Methode 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Mit gcloud und BigQuery exportieren</h2>

      <p>
        Der verwaltete Export von Firestore schreibt eine Sicherung in Cloud Storage – im eigenen Format von
        Firestore, nicht als CSV. BigQuery kann dieses Format laden und CSV schreiben. Das ist der Weg für große
        Sammlungen, braucht aber aktivierte Abrechnung (Blaze-Tarif) und die Berechtigung, Exporte auszuführen und in
        den Bucket zu schreiben. Die{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=de" target="_blank" rel="noopener noreferrer">
          Export- und Import-Dokumentation
        </a>{' '}
        von Google nennt die Rollen.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery kann verschachtelte Spalten nicht als CSV schreiben, und jede aus einem Firestore-Export geladene
        Tabelle hat eine: <code>__key__</code> mit der Dokument-ID. Erstellen Sie deshalb zuerst per Abfrage eine
        flache Kopie, in der Maps und Arrays zu JSON-Text werden, und extrahieren Sie diese.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery schreibt höchstens 1 GB pro Datei. Für mehr nutzen Sie einen Platzhalter wie{' '}
          <code>gs://YOUR_BUCKET/users-*.csv</code>.
        </li>
        <li>
          Der Export wird pro Dokument als ein Dokumentlesevorgang abgerechnet. Löschen Sie den Exportordner danach,
          damit er keinen Cloud-Storage-Speicher mehr belegt.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann die Firebase Console Firestore-Daten als CSV exportieren?',
    answer:
      'Nein. Die Firestore-Seite der Firebase Console hat keinen Download-Button. Der verwaltete Export (die Seite Import/Export in der Google Cloud Console oder gcloud firestore export) schreibt eine Sicherung im eigenen Format von Firestore nach Cloud Storage. Er dient zum Wiederherstellen von Daten, nicht zum Öffnen in einer Tabellenkalkulation.',
  },
  {
    question: 'Kostet der Export von Firestore-Daten Geld?',
    answer:
      'Jede Methode liest jedes exportierte Dokument mindestens einmal, und Firestore rechnet das als Dokumentlesevorgänge ab. Innerhalb des täglichen kostenlosen Kontingents kostet das nichts. Der verwaltete Export braucht zusätzlich aktivierte Abrechnung im Projekt, und seine Dateien belegen Cloud Storage, bis Sie sie löschen.',
  },
  {
    question: 'Wie exportiere ich eine Untersammlung?',
    answer:
      'Fragen Sie sie als Sammlungsgruppe ab. In der Console wählen Sie im Abfrage-Builder Sammlungsgruppe (Collection group) als Abfragebereich (Query scope). In einem Skript nutzen Sie db.collectionGroup() statt db.collection(). Bei gcloud übergeben Sie die ID der Untersammlung an --collection-ids.',
  },
  {
    question: 'Kann ich stattdessen nach JSON exportieren?',
    answer:
      'Ja. Das Exportieren-Menü von Firexport hat Als JSON exportieren. Ein Skript kann JSON.stringify(rows) statt CSV schreiben. Aus BigQuery behält bq extract --destination_format=NEWLINE_DELIMITED_JSON Maps und Arrays verschachtelt.',
  },
];
