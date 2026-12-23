import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// German. Console controls are named in German with the English name in parentheses.
export default function Body() {
  return (
    <>
      <h1>Firestore-Daten als JSON exportieren</h1>

      <p className="lead">
        Realtime Database hat in der Firebase Console einen Button „JSON exportieren“. Firestore nicht. Es gibt drei
        praktikable Wege, Firestore-Dokumente als JSON herauszubekommen – von den Ergebnissen einer Abfrage bis zur
        ganzen Sammlung mit ihren Untersammlungen.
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
            when: 'Eine Sammlung mit ihren Untersammlungen oder ein wiederholbarer Export',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Jedes Dokument einer großen Sammlung, oder Sie nutzen bereits BigQuery',
            what: 'verwalteter Export mit gcloud, dann BigQuery nach JSON.',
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
              <th scope="row">Datei</th>
              <td>Ein JSON-Array</td>
              <td>Ein JSON-Array</td>
              <td>Zeilengetrenntes JSON, ein Dokument pro Zeile</td>
            </tr>
            <tr>
              <th scope="row">Untersammlungen</th>
              <td>Getrennt, als Sammlungsgruppen-Abfrage</td>
              <td>Unter jedem Dokument verschachtelt (optional)</td>
              <td>Getrennt, eine Tabelle pro Sammlungs-ID</td>
            </tr>
            <tr>
              <th scope="row">Zeitstempel</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery-Zeitstempeltext</td>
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
          Öffnen Sie das Menü <strong>⋮</strong> neben dem Button <strong>Exportieren</strong> und wählen Sie{' '}
          <strong>Als JSON exportieren</strong>. Firexport geht alle Ergebnisseiten durch und lädt eine JSON-Datei
          herunter. (Der Exportieren-Button selbst speichert CSV.)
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
        <figcaption>Der Exportieren-Button und sein Menü ⋮ sitzen über den Ergebnissen des Abfrage-Builders.</figcaption>
      </figure>

      <p>
        Die Datei ist ein JSON-Array mit einem Objekt pro Dokument: ein Schlüssel <code>Document ID</code>, dann die
        Felder des Dokuments. Zahlen, Booleans und null behalten ihre JSON-Typen, Maps und Arrays kommen verschachtelt
        heraus, vollständig auch dort, wo die Console sie mit „…“ abschneidet. Zeitstempel, Geopunkte und Referenzen,
        die die Console nur als Text anzeigt, werden aus den Daten wiederhergestellt, die die Console bereits geladen
        hat:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        Es gibt keinen Dienstkontoschlüssel und keine Abrechnung einzurichten: Es läuft in der Console-Sitzung, in der
        Sie schon angemeldet sind, und die Datei entsteht in Ihrem Browser. Es läuft in Chrome und anderen
        Chromium-basierten Browsern. Firexport ist in einem Projekt, dem aktiven Projekt, kostenlos und funktioniert
        mit Pro in allen Projekten.
      </p>

      <InstallCta slug={guide.slug}>
        Exportieren Sie Ihre nächste Firestore-Abfrage als JSON direkt aus der Console – ohne Skript und ohne
        Dienstkontoschlüssel.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mit einem Admin-SDK-Skript exportieren</h2>

      <p>
        Ein kurzes Node.js-Skript mit dem Firebase Admin SDK kann eine ganze Sammlung exportieren und in
        Untersammlungen hinabsteigen – das kann keine der beiden anderen Methoden. Es braucht ein Konto, das Firestore
        lesen darf: einen Projekt-Inhaber oder -Bearbeiter oder die Rolle Cloud Datastore-Betrachter.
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
          Speichern Sie das Skript unten als <code>export-to-json.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code> und führen Sie <code>node export-to-json.mjs users</code> aus. Mit{' '}
          <code>--subcollections</code> kommen die Untersammlungen jedes Dokuments mit.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Mit <code>--subcollections</code> bekommt jedes Dokument, das Untersammlungen hat, einen Schlüssel{' '}
          <code>__collections__</code>, der sie enthält – so tief verschachtelt, wie sie reichen. Sie zu finden kostet
          eine zusätzliche Anfrage pro Dokument, große Sammlungen dauern also länger.
        </li>
        <li>
          Untersammlungen unter einem Dokument, das selbst nicht existiert (die Console zeigt seine ID kursiv), sind
          von der übergeordneten Sammlung aus nicht erreichbar. Exportieren Sie diese als Sammlungsgruppe.
        </li>
        <li>
          Das Skript hält alles im Speicher, bevor es die Datei schreibt. Bei Millionen von Dokumenten nehmen Sie
          Methode 3.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. Mit gcloud und BigQuery exportieren</h2>

      <p>
        Der verwaltete Export von Firestore schreibt eine Sicherung in Cloud Storage – im eigenen Format von
        Firestore, nicht als JSON. BigQuery kann dieses Format laden und wieder als JSON ausgeben. Das ist der Weg für
        große Sammlungen, braucht aber aktivierte Abrechnung (Blaze-Tarif) und die Berechtigung, Exporte auszuführen
        und in den Bucket zu schreiben. Die{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=de" target="_blank" rel="noopener noreferrer">
          Export- und Import-Dokumentation
        </a>{' '}
        von Google nennt die Rollen.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          Die Datei ist zeilengetrenntes JSON: ein Dokument pro Zeile, kein Array. Um ein Array daraus zu machen, führen
          Sie <code>jq -s . users.json &gt; users-array.json</code> aus.
        </li>
        <li>
          Maps und Arrays bleiben verschachtelt. Jede Zeile hat außerdem ein Objekt <code>__key__</code> aus dem
          Export, das die Dokument-ID enthält.
        </li>
        <li>
          BigQuery schreibt höchstens 1 GB pro Datei. Für mehr nutzen Sie einen Platzhalter wie{' '}
          <code>gs://YOUR_BUCKET/users-*.json</code>.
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
    question: 'Kann die Firebase Console Firestore-Daten als JSON exportieren?',
    answer:
      'Nein. Realtime Database hat „JSON exportieren“ im Menü seiner Datenansicht, aber der Tab „Daten“ von Firestore hat keinen Download. Der verwaltete Export (die Seite Import/Export in der Google Cloud Console oder gcloud firestore export) schreibt eine Sicherung im eigenen Format von Firestore nach Cloud Storage, kein JSON.',
  },
  {
    question: 'Warum liefert die Firestore-REST-API Werte wie {"stringValue": "..."}?',
    answer:
      'Die REST-API verpackt jedes Feld in seinen Typ: stringValue, integerValue, timestampValue, mapValue und so weiter. Das ist JSON, aber nicht die Form Ihrer Dokumente. Das Admin SDK (Methode 2) packt diese Typen für Sie aus.',
  },
  {
    question: 'Kann ich das JSON wieder in Firestore importieren?',
    answer:
      'Nicht direkt. gcloud firestore import liest nur verwaltete Exporte, und keine dieser JSON-Dateien ist einer. Um eine JSON-Datei zu laden, schreiben Sie sie mit einem Skript zurück (der BulkWriter des Admin SDK bewältigt große Stapel). Wenn es ums Wiederherstellen von Daten geht, nehmen Sie den verwalteten Export und Import statt JSON.',
  },
  {
    question: 'Kostet der Export von Firestore-Daten Geld?',
    answer:
      'Jede Methode liest jedes exportierte Dokument mindestens einmal, und Firestore rechnet das als Dokumentlesevorgänge ab. Innerhalb des täglichen kostenlosen Kontingents kostet das nichts. Der verwaltete Export braucht zusätzlich aktivierte Abrechnung im Projekt, und seine Dateien belegen Cloud Storage, bis Sie sie löschen.',
  },
];
