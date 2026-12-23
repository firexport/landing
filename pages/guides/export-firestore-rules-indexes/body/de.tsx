import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore-Sicherheitsregeln und -Indizes exportieren</h1>

      <p className="lead">
        Die Firebase Console zeigt Ihre Firestore-Sicherheitsregeln in einem Editor und Ihre Indizes in einer Tabelle,
        hat aber für keines von beiden einen Button, der es als Datei speichert. Die Dateien, die die Firebase CLI
        bereitstellt, heißen <code>firestore.rules</code> und <code>firestore.indexes.json</code>. Es gibt drei Wege, sie
        zu bekommen. Welcher passt, hängt davon ab, ob Sie aus einem Projektordner bereitstellen und welche Version der
        Regeln Sie brauchen.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Regeln oder Indizes als Datei, aus der Console, ohne die CLI',
            what: 'in den Tabs Regeln (Rules) und Indexe (Indexes) mit einer Browser-Erweiterung exportieren.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Ein Projektordner, aus dem Sie mit firebase deploy bereitstellen',
            what: 'firebase init firestore oder firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: 'Methode 2',
          },
          {
            when: 'Nur die Regeln, einmalig',
            what: 'sie aus dem Tab Regeln (Rules) kopieren.',
            anchor: 'copy-rules',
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
              <th>2. Firebase CLI</th>
              <th>3. Aus der Console kopieren</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren</td>
              <td>Node.js und die Firebase CLI</td>
              <td>Keine</td>
            </tr>
            <tr>
              <th scope="row">Regeln</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>In eine Datei eingefügt</td>
            </tr>
            <tr>
              <th scope="row">Ältere Versionen und Entwürfe</th>
              <td>Ja, die Version, die der Editor zeigt</td>
              <td>Nein, die zuletzt veröffentlichten Regeln</td>
              <td>Ja</td>
            </tr>
            <tr>
              <th scope="row">Indizes</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>Nein</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport aus der Firebase Console exportieren</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die den Tabs Regeln (Rules) und Indexe (Indexes) von Firestore einen <strong>Exportieren</strong>-Button
        hinzufügt. Sie müssen sich nirgends anmelden, und aus Ihrer Datenbank wird nichts gelesen: Firexport speichert,
        was die Console ohnehin schon anzeigt. Es ist in einem Projekt, dem aktiven Projekt, kostenlos und funktioniert
        mit Pro in allen Projekten.
      </p>

      <h3 id="rules">Sicherheitsregeln</h3>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Firestore Database</strong> &gt; <strong>Regeln (Rules)</strong>.
        </li>
        <li>
          Um eine ältere Version zu exportieren, wählen Sie sie in der Liste links aus. Nicht veröffentlichte Änderungen
          im Editor werden in ihrem aktuellen Stand exportiert.
        </li>
        <li>
          Klicken Sie auf <strong>Exportieren</strong>, ganz rechts in der Leiste über dem Editor. Firexport speichert den
          Text des Editors als <code>firestore.rules</code>.
        </li>
      </ol>

      <p>
        Die Datei enthält genau das, was im Editor steht, Byte für Byte, samt Kommentaren und Leerzeilen.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="Der Tab „Regeln“ von Firestore in der Firebase Console, links die früheren Versionen und über dem Regeleditor der Exportieren-Button, den Firexport hinzufügt"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Der Exportieren-Button sitzt über dem Editor und speichert die Version, die Sie links ausgewählt haben.</figcaption>
      </figure>

      <h3 id="indexes">Indizes</h3>

      <ol>
        <li>
          Öffnen Sie <strong>Firestore Database</strong> &gt; <strong>Indexe (Indexes)</strong>.
        </li>
        <li>
          Klicken Sie auf <strong>Exportieren</strong>, neben <strong>Index hinzufügen (Add index)</strong>.
        </li>
      </ol>

      <ul>
        <li>
          Firexport speichert <code>firestore.indexes.json</code>: zusammengesetzte Indizes und
          Feldüberschreibungen zusammen, egal welche Tabelle gerade angezeigt wird, in dem Format, das{' '}
          <code>firebase firestore:indexes</code> ausgibt. Für eine benannte Datenbank heißt die Datei{' '}
          <code>firestore.&lt;database&gt;.indexes.json</code>.
        </li>
        <li>
          Ein Unterschied zur Datei der CLI: Ein Feld mit einer TTL-Richtlinie, aber ohne Indexausnahme fehlt darin, weil
          die Console solche Felder nicht lädt.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Der Tab „Indexe“ von Firestore in der Firebase Console mit einer Liste zusammengesetzter Indizes und dem Exportieren-Button, den Firexport neben „Index hinzufügen“ einfügt"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Der Exportieren-Button sitzt neben „Index hinzufügen“. Das Umblättern der Tabellenseiten liest nichts aus Ihrer Datenbank.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exportieren Sie Firestore-Regeln und -Indizes direkt aus der Console – ohne die Firebase CLI zu installieren.
      </InstallCta>

      <h2 id="firebase-cli">2. Mit der Firebase CLI herunterladen</h2>

      <p>
        Die Firebase CLI schreibt beide Dateien, wenn sie Firestore in einem Ordner einrichtet:{' '}
        <code>firebase init firestore</code> lädt die Regeln und Indizes herunter, die im Projekt bereitgestellt sind.
        Nur für die Indizes gibt <code>firebase firestore:indexes</code> eine <code>firestore.indexes.json</code> aus.
        Beides ist kostenlos und braucht Node.js.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code> fragt nach dem Projekt und den Dateinamen und schreibt eine <code>firebase.json</code>, die auf
          die Dateien verweist. Es lädt die zuletzt veröffentlichten Regeln herunter, keine ältere Version und keinen nicht
          veröffentlichten Entwurf.
        </li>
        <li>
          Für eine andere Datenbank als <code>(default)</code> hängen Sie <code>--database &lt;id&gt;</code> an{' '}
          <code>firestore:indexes</code> an. <code>init</code> fragt zwar, welche Datenbank eingerichtet werden soll, ruft
          die Regeln aber ohne den Namen der Datenbank ab – prüfen Sie also, ob <code>firestore.rules</code> aus der
          gewünschten Datenbank stammt.
        </li>
      </ul>

      <h2 id="copy-rules">3. Die Regeln aus der Console kopieren</h2>

      <p>
        Brauchen Sie die aktuellen Regeln nur einmal, reicht die Console. Öffnen Sie <strong>Firestore Database</strong>{' '}
        &gt; <strong>Regeln (Rules)</strong>, klicken Sie in den Editor, markieren Sie alles mit Strg+A (⌘A auf dem Mac),
        kopieren Sie es und fügen Sie es in eine Datei namens <code>firestore.rules</code> ein. Um eine ältere Version zu
        kopieren, wählen Sie sie vorher links aus.
      </p>

      <p>
        Für Indizes gibt es keine solche Abkürzung. Der Tab „Indexe“ ist eine Tabelle, kein Text – eine Datei daraus
        heißt also, jeden Index von Hand in <code>firestore.indexes.json</code> zu schreiben.
      </p>

      <h2 id="deploy">Die Dateien wieder bereitstellen</h2>

      <p>
        Beide Dateien gehören neben eine <code>firebase.json</code>, die sie nennt – die, die{' '}
        <code>firebase init firestore</code> schreibt:
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        Führen Sie dann <code>firebase deploy --only firestore</code> aus, oder <code>firestore:rules</code> bzw.{' '}
        <code>firestore:indexes</code> für nur eine der beiden.
      </p>

      <ul>
        <li>
          Hat das Projekt Indizes, die nicht in der Datei stehen, zeigt die CLI sie an und fragt, bevor sie sie löscht.{' '}
          <code>--force</code> löscht sie ohne Rückfrage. Eine TTL-Richtlinie, die in der Datei fehlt, wird nicht gelöscht.
        </li>
        <li>
          Fügen Sie <code>--project</code> hinzu, um dieselben Regeln und Indizes in einem anderen Projekt bereitzustellen,
          zum Beispiel von der Produktion ins Staging.
        </li>
        <li>
          Bereitgestellte Regeln gelten sofort für jeden Client – testen Sie Änderungen daher zuerst im
          Firestore-Emulator.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann man Firestore-Sicherheitsregeln aus der Firebase Console herunterladen?',
    answer:
      'Nicht per Button. Der Tab Regeln (Rules) zeigt sie in einem Editor, aus dem Sie kopieren können, firebase init firestore lädt sie in firestore.rules herunter, und eine Browser-Erweiterung wie Firexport fügt einen Exportieren-Button hinzu, der sie als firestore.rules speichert.',
  },
  {
    question: 'Wie exportiere ich Firestore-Indizes nach firestore.indexes.json?',
    answer:
      'Führen Sie mit der Firebase CLI firebase firestore:indexes > firestore.indexes.json aus, oder exportieren Sie die Datei mit Firexport aus dem Tab Indexe (Indexes). Beide schreiben zusammengesetzte Indizes und Feldüberschreibungen in dem Format, das firebase deploy liest.',
  },
  {
    question: 'Wie kopiere ich Firestore-Indizes in ein anderes Projekt?',
    answer:
      'Exportieren Sie firestore.indexes.json aus dem ersten Projekt und führen Sie dann firebase deploy --only firestore:indexes --project mit der ID des anderen Projekts aus. Neue Indizes werden im Hintergrund erstellt, und Abfragen, die einen davon brauchen, schlagen fehl, bis er als Aktiviert (Enabled) angezeigt wird.',
  },
  {
    question: 'Kann ich eine ältere Version meiner Firestore-Regeln abrufen?',
    answer:
      'Ja, über die Console. Der Tab Regeln (Rules) listet links frühere Versionen auf; wählen Sie eine aus, um sie anzusehen, und kopieren Sie sie dann oder exportieren Sie sie mit Firexport. firebase init firestore lädt nur die zuletzt veröffentlichten Regeln herunter.',
  },
  {
    question: 'Kostet der Export von Regeln oder Indizes Firestore-Lesevorgänge?',
    answer:
      'Nein. Regeln und Indexdefinitionen sind keine Dokumente, ihr Speichern liest also nichts aus Ihrer Datenbank – ob über die Console, die CLI oder Firexport.',
  },
];
