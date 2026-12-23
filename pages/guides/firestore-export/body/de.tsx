import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// German. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English). Written to keep readers from getting confused rather than to tell them more. Sources:
// the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>Firestore exportieren – viel einfacher als mit der offiziellen Methode</h1>

      <p className="lead">
        Zum Sichern und Wiederherstellen nutzen Sie die offizielle Methode (verwalteter Export). Wenn Sie eine CSV- oder
        JSON-Datei brauchen, ist Firexport viel einfacher. Bis 50.000 Dokumente reicht Firexport; bei mehr ist die
        offizielle Methode besser.
      </p>

      <Updated date={guide.updated}>Firexport ist eine Chrome-Erweiterung von uns.</Updated>

      <h2 id="choose">Nach Zweck wählen</h2>

      <ChooseMethod
        labels={{
          question: 'Was brauchen Sie?',
          file: 'CSV- oder JSON-Dateien',
          backup: 'Sichern & Wieder\u00ADherstellen',
          analysis: 'BigQuery-Analyse',
          small: 'Bis 50.000',
          large: 'Über 50.000',
          firexport: 'Firexport',
          firexportLines: ['Direkt in der Console', 'CSV-, JSON-, YAML-Dateien'],
          official: 'Offizielle Methode',
          officialLines: ['Verwalteter Export, geplante Backups', 'In BigQuery laden'],
        }}
      />

      <p>
        Dateien bis 50.000 Dokumente holen Sie mit Firexport; für Backups, Analysen und Dateien über 50.000 nutzen Sie die
        offizielle Methode. Tatsächlich hatten 97,6 % der Exporte eines Jahres mit Firexport 10.000 Dokumente oder weniger.
      </p>

      <h2 id="compare">Die offizielle Methode und Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>Offizielle Methode (verwalteter Export)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Was Sie brauchen</th>
              <td>Blaze-Tarif, IAM-Rollen, einen Cloud-Storage-Bucket, die gcloud CLI</td>
              <td>Chrome, in der Console angemeldet</td>
            </tr>
            <tr>
              <th scope="row">Was Sie bekommen</th>
              <td>Ein Format, das sich nicht direkt öffnen lässt (LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">Umfang</th>
              <td>Die ganze Datenbank oder Sammlungsgruppen. Ein vollständiger Export enthält Untersammlungen</td>
              <td>Die Ergebnisse einer Abfrage. Untersammlungen sind nicht dabei</td>
            </tr>
            <tr>
              <th scope="row">Werte</th>
              <td>Die Originaltypen</td>
              <td>Die Originalwerte</td>
            </tr>
            <tr>
              <th scope="row">Kosten</th>
              <td>Ein Lesevorgang pro Dokument, plus Cloud Storage</td>
              <td>
                Ein Lesevorgang pro Dokument (wenn die Console die Abfrage ausführt). Firexport verursacht keine
                zusätzlichen Lesevorgänge, es sei denn, Sie lassen die langen Werte ergänzen, die der Abfrageeditor von
                Enterprise-Datenbanken gekürzt sendet (ein weiterer für jedes betroffene Dokument)
              </td>
            </tr>
            <tr>
              <th scope="row">Wiederherstellen</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>Nicht für Backups gedacht</td>
            </tr>
            <tr>
              <th scope="row">Wo es läuft</th>
              <td>Auf dem Server</td>
              <td>In Ihrem Browser-Tab. Getestet bis 50.000 Dokumente</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Die offizielle Methode exportiert mit einem Befehl, <code>gcloud firestore export gs://BUCKET_NAME</code>, und
        stellt mit <code>gcloud firestore import</code> wieder her. Ein Import überschreibt Dokumente mit derselben ID.
      </p>

      <h2 id="firexport">Mit Firexport eine Datei erhalten</h2>

      <ol>
        <li>
          Wechseln Sie in <strong>Firestore Database</strong> von der <strong>Bereichsansicht (Panel view)</strong> zum{' '}
          <strong>Abfrage-Builder (Query builder)</strong>.
        </li>
        <li>
          Wählen Sie die Sammlung und führen Sie die Abfrage aus. Für die ganze Sammlung führen Sie sie ohne Limit aus.
        </li>
        <li>
          <strong>Klicken Sie auf Exportieren und wählen Sie ein Format.</strong>
        </li>
      </ol>

      <p>
        <strong>Für Untersammlungen führen Sie eine Sammlungsgruppen-Abfrage aus</strong> und aktivieren in den
        Einstellungen „Dokumentpfad einschließen“.
      </p>

      <InstallCta slug={guide.slug}>
        Laden Sie die Ergebnisse Ihrer Firestore-Abfrage direkt aus der Firebase Console als Datei herunter.
      </InstallCta>

      <h2 id="size">Wie viel Firexport schafft</h2>

      <p>
        Firexport reicht bis zu einer Dateigröße von etwa 25 MB. Bei Dokumenten normaler Größe sind das etwa 50.000; bei
        großen Dokumenten erreicht die Datei 25 MB schon mit weniger.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>Dateigröße</th>
              <th>Was Firexport macht</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bis 25 MB</td>
              <td>Lädt sofort nach dem Klick herunter</td>
            </tr>
            <tr>
              <td>Über 25 MB</td>
              <td>
                Fragt zuerst nach dem Speicherort und schreibt dann Seite für Seite in die Datei. Der Export muss nie in
                den Speicher des Tabs passen
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Das seitenweise Schreiben schaltet sich nach der geschätzten Dateigröße ein, nicht nach der Zahl der Dokumente.
        Deshalb wird auch eine Sammlung großer Dokumente ohne Speicherprobleme bis zum Ende exportiert. Da die Dauer mit
        der Zahl der Dokumente wächst (156 Sekunden für 50.000), ist für Daten, die oft über 25 MB liegen, die offizielle
        Methode besser, die auf dem Server läuft.
      </p>

      <p>Das Limit im Abfrage-Builder geht höchstens bis 10.000; für mehr führen Sie die Abfrage ohne Limit aus.</p>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: der Blaze-Tarif, Berechtigungen, das LevelDB-Format,
          ein Lesevorgang pro Dokument, Überschreiben beim Import
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: geplante Backups, Wiederherstellen in eine neue
          Datenbank
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: für das Laden in BigQuery braucht der Export{' '}
          <code>--collection-ids</code>
        </li>
      </ul>
    </>
  );
}
