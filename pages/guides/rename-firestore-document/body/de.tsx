import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Ein Firestore-Dokument umbenennen (seine ID ändern)</h1>

      <p className="lead">
        Firestore kann ein Dokument nicht umbenennen. Die ID eines Dokuments ist Teil seines Pfads, und weder die
        Firebase Console noch die SDKs bieten eine Möglichkeit, sie zu ändern. Umbenennen heißt, das Dokument unter der
        neuen ID neu anzulegen und das alte zu löschen – zusammen mit allem in seinen Untersammlungen, die beim Löschen
        eines Dokuments unberührt bleiben. Es gibt drei Wege dafür. Welcher passt, hängt davon ab, wie viel unter dem
        Dokument liegt.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Ein Dokument samt Untersammlungen, jetzt sofort',
            what: 'die ID in der Bereichsansicht (Panel view) der Console mit einer Browser-Erweiterung ändern.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Mehr als 250 Dokumente darunter oder viele Dokumente umzubenennen',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Ein kleines Dokument ohne Untersammlungen, und nichts soll installiert werden',
            what: 'es von Hand in der Console kopieren.',
            anchor: 'by-hand',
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
              <th>3. Von Hand in der Console</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren, Ihr Google-Konto verbinden</td>
              <td>Node.js und Google-Cloud-Anmeldedaten</td>
              <td>Keine</td>
            </tr>
            <tr>
              <th scope="row">Untersammlungen</th>
              <td>Verschoben, in jeder Tiefe</td>
              <td>Verschoben, in jeder Tiefe</td>
              <td>Bleiben zurück</td>
            </tr>
            <tr>
              <th scope="row">Feldwerte</th>
              <td>Exakt erhalten</td>
              <td>Erhalten, außer einem Double-Wert wie 2.0, der zur Ganzzahl wird</td>
              <td>Neu eingetippt</td>
            </tr>
            <tr>
              <th scope="row">Alles oder nichts</th>
              <td>Ja, ein Schreibvorgang</td>
              <td>Ja, in einem Batch (bis zu 10 MiB)</td>
              <td>Nein</td>
            </tr>
            <tr>
              <th scope="row">Umfang</th>
              <td>Bis zu 250 Dokumente</td>
              <td>Keine Grenze</td>
              <td>Ein paar Felder</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport die ID in der Firebase Console ändern</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die dem ⋮-Menü jedes Dokuments in der Bereichsansicht von Firestore den Eintrag{' '}
        <strong>Dokument-ID ändern</strong> hinzufügt. Sie verschiebt das Dokument und alles in seinen Untersammlungen
        in einem einzigen Schreibvorgang zur neuen ID – es passiert also alles oder nichts. Es schreibt mit einem
        Google-Konto, das Sie verbinden – kein Dienstkontoschlüssel und kein Code einzurichten.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Firestore Database</strong> &gt; <strong>Daten (Data)</strong> in
          der <strong>Bereichsansicht (Panel view)</strong> und klicken Sie auf die Sammlung, die das Dokument enthält.
        </li>
        <li>
          Fahren Sie in der Liste mit der Maus über das Dokument, klicken Sie auf das ⋮, das links neben seiner ID
          erscheint, und dann auf <strong>Dokument-ID ändern</strong>.
        </li>
        <li>
          Beim ersten Mal verlangt das Fenster, dass Sie Ihr Google-Konto verbinden: Klicken Sie auf{' '}
          <strong>Google-Konto verbinden</strong>, wählen Sie das Konto, das in der Console angemeldet ist, und
          erlauben Sie den Zugriff im Fenster von Google.
        </li>
        <li>
          Tragen Sie die ID unter <strong>Neue Dokument-ID</strong> ein und klicken Sie auf <strong>ID ändern</strong>.
          Ein Dokument ohne Untersammlungen wird sofort verschoben.
        </li>
        <li>
          Hat es Untersammlungen, liest Firexport sie zuerst und zeigt, wie viele Dokumente verschoben werden, wie viele
          Schreibvorgänge das braucht und wie viele Lesevorgänge die Prüfung gekostet hat. Klicken Sie auf{' '}
          <strong>Verschieben</strong>. Die Console öffnet dann das Dokument unter seiner neuen ID.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Was ein Verschieben verhindert</h3>

      <ul>
        <li>
          Ein Dokument, das es unter der neuen ID oder darunter schon gibt. Firexport überschreibt nie: Der
          Schreibvorgang wird abgelehnt, und nichts ändert sich.
        </li>
        <li>
          Eine Änderung an einem der Dokumente, nachdem Firexport sie gelesen hat. Sonst landete der alte Inhalt unter
          der neuen ID, während der neue Inhalt gelöscht würde. Deshalb wird nichts geschrieben, und Sie können es
          erneut versuchen.
        </li>
        <li>
          Mehr als 250 Dokumente oder mehr, als ein Schreibvorgang tragen kann (10 MiB). Firexport hält an, bevor etwas
          geschrieben wird; nutzen Sie Methode 2.
        </li>
        <li>
          Eine ID, die Firestore nicht erlaubt: eine, die <code>/</code> enthält, nur aus <code>.</code> oder{' '}
          <code>..</code> besteht, mit <code>__</code> beginnt und endet oder mehr als 1.500 Byte lang ist. Leerzeichen
          am Anfang oder Ende gehören zur ID, deshalb behält das Feld sie.
        </li>
      </ul>

      <p>
        Jedes Feld behält genau seinen Wert und Typ, denn Firexport schreibt, was es aus Firestore gelesen hat, und
        nicht, was die Console anzeigt. Die Schreibvorgänge nutzen die Berechtigungen des verbundenen Kontos, daher
        gelten die Sicherheitsregeln nicht. Die Dokumente gehen von Ihrem Browser direkt zu Google und nie zu uns.
        „Dokument-ID ändern“ ist in einem Projekt, dem aktiven Projekt, kostenlos, mit Pro in allen Projekten.
      </p>

      <InstallCta slug={guide.slug}>
        Ändern Sie die ID eines Firestore-Dokuments direkt in der Console – samt Untersammlungen, in einem
        Schreibvorgang.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mit einem Admin-SDK-Skript verschieben</h2>

      <p>
        Für ein Dokument mit mehr als 250 Dokumenten darunter oder um viele Dokumente umzubenennen, erledigt ein
        Node.js-Skript mit dem Firebase Admin SDK dasselbe Verschieben. Das Skript unten liest das Dokument und jede
        Untersammlung darunter, legt dann jedes davon unter dem neuen Pfad an und löscht die alten. Der neue Pfad kann
        auch in einer anderen Sammlung liegen, dasselbe Skript verschiebt also auch Dokumente. Es braucht ein Konto,
        das in Firestore schreiben darf: einen Projekt-Inhaber oder -Bearbeiter oder die Rolle Cloud Datastore-Nutzer.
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
          Speichern Sie das Skript unten als <code>rename-document.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code> und führen Sie <code>node rename-document.mjs users/alice users/alice-smith</code>{' '}
          aus.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code> liefert auch eine Stelle, die Untersammlungen, aber keine eigenen Felder hat –
          die kursiven IDs in der Console –, sodass das Skript die Dokumente darunter erreicht. Die Stelle selbst wird
          nicht kopiert: Sie erscheint unter dem neuen Pfad, sobald ihre Untersammlungen dort sind.
        </li>
        <li>
          Ist <code>ONE_BATCH</code> eingeschaltet, landen alle Anlege- und Löschvorgänge in einem Batch. Existiert
          unter dem neuen Pfad schon ein Dokument oder hat sich eines geändert, nachdem das Skript es gelesen hat,
          lehnt Firestore den Batch ab, und nichts wird geschrieben.
        </li>
        <li>
          Ein Batch kann bis zu 10 MiB tragen. Für einen größeren Baum setzen Sie <code>ONE_BATCH</code> auf{' '}
          <code>false</code>: Das Skript kopiert dann alles mit <code>BulkWriter</code> und löscht die alten Dokumente
          nur, wenn jede Kopie geschrieben wurde. Das ist nicht alles oder nichts, schreiben Sie also nicht in diese
          Dokumente, solange es läuft.
        </li>
        <li>
          Wie Methode 1 umgeht es die Sicherheitsregeln. Zeitstempel, Referenzen, Geopunkte und Bytes behalten ihre
          Typen, und <code>useBigInt</code> sorgt dafür, dass Ganzzahlen über 2<sup>53</sup> exakt bleiben. Eines kann
          das Admin SDK nicht bewahren: Ein Double-Wert ohne Nachkommastellen wie <code>2.0</code> wird als gewöhnliche
          Zahl gelesen und als Ganzzahl <code>2</code> zurückgeschrieben.
        </li>
      </ul>

      <h2 id="by-hand">3. Von Hand in der Console kopieren</h2>

      <p>
        Für ein Dokument mit wenigen Feldern und ohne Untersammlungen reicht die Console allein. Das sind zwei
        Schreibvorgänge, die nicht miteinander verknüpft sind, und Sie tippen jeden Wert neu ein.
      </p>

      <ol>
        <li>Öffnen Sie das Dokument und notieren Sie Name, Typ und Wert jedes Felds.</li>
        <li>
          Klicken Sie in derselben Sammlung auf <strong>Dokument hinzufügen (Add document)</strong>, geben Sie die neue
          ID unter <strong>Dokument-ID (Document ID)</strong> ein und fügen Sie dieselben Felder mit denselben Typen
          hinzu. Klicken Sie auf <strong>Speichern (Save)</strong>.
        </li>
        <li>
          Prüfen Sie das neue Dokument, öffnen Sie dann das ⋮-Menü des alten und klicken Sie auf{' '}
          <strong>Dokument löschen (Delete document)</strong>.
        </li>
      </ol>

      <p>
        Achten Sie dabei auf die Typen: Eine Zahl, die in ein String-Feld getippt wird, bleibt ein String, und ein
        Zeitstempel muss mit dem Typ Zeitstempel neu eingegeben werden. Untersammlungen kommen nicht mit. Jede müsste
        auf dieselbe Weise kopiert werden, ein Dokument nach dem anderen.
      </p>

      <h2 id="what-changes">Was eine neue ID ändert</h2>

      <p>
        Egal, auf welchem Weg Sie es verschieben: Das Dokument unter der neuen ID ist ein neues Dokument. Daraus folgt
        einiges.
      </p>

      <ul>
        <li>
          <strong>Erstellungszeit.</strong> Jedes verschobene Dokument erhält eine neue Erstellungs- und
          Aktualisierungszeit.
        </li>
        <li>
          <strong>Referenzen.</strong> Referenzfelder in anderen Dokumenten zeigen weiter auf den alten Pfad, ebenso
          als String gespeicherte IDs wie eine <code>ownerId</code>. Aktualisieren Sie sie selbst.
        </li>
        <li>
          <strong>Cloud Functions und Listener.</strong> Jedes verschobene Dokument löst die Trigger für Erstellen und
          Löschen aus, und Apps mit einem Listener auf der Sammlung sehen, wie ein Dokument entfernt und ein anderes
          hinzugefügt wird.
        </li>
        <li>
          <strong>Kosten.</strong> Jedes verschobene Dokument steht als ein Schreib- und ein Löschvorgang auf der
          Rechnung, dazu die Lesevorgänge, um es zu finden und zu lesen.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann man ein Dokument in Firestore umbenennen?',
    answer:
      'Nicht direkt. Firestore hat keine Operation zum Umbenennen, und die ID eines Dokuments lässt sich nach dem Anlegen nicht mehr ändern. Um eines umzubenennen, legen Sie ein Dokument mit der neuen ID und denselben Daten an und löschen dann das alte. „Dokument-ID ändern“ von Firexport und das Admin-SDK-Skript oben erledigen beides in einem Schreibvorgang.',
  },
  {
    question: 'Werden beim Umbenennen eines Dokuments seine Untersammlungen mit verschoben?',
    answer:
      'Nur wenn Sie sie ebenfalls verschieben. Untersammlungen gehören zum Pfad des Dokuments, nicht zu seinen Daten: Beim Kopieren der Felder bleiben sie zurück, und beim Löschen des alten Dokuments werden sie auch nicht gelöscht. Firexport und das Skript oben verschieben jede Untersammlung in jeder Tiefe mit dem Dokument.',
  },
  {
    question: 'Kann ich eine Sammlung in Firestore umbenennen?',
    answer:
      'Nein. Eine Sammlung existiert nur durch die Dokumente darin. Sie umzubenennen heißt also, jedes Dokument unter den neuen Sammlungsnamen zu verschieben. Weder die Console noch Firexport erledigt das in einem Schritt; ein Skript, das das Verschieben von oben für jedes Dokument ausführt, schon.',
  },
  {
    question: 'Was passiert mit Referenzen auf das alte Dokument?',
    answer:
      'Sie zeigen weiter auf den alten Pfad, den es nach dem Verschieben nicht mehr gibt. Firestore aktualisiert weder Referenzfelder noch IDs, die in anderen Dokumenten gespeichert sind. Suchen und aktualisieren Sie sie daher nach dem Umbenennen.',
  },
  {
    question: 'Was kostet das Umbenennen eines Firestore-Dokuments?',
    answer:
      'Jedes verschobene Dokument ist ein Schreib- und ein Löschvorgang, dazu kommen die Lesevorgänge, um es und seine Untersammlungen zu finden. Firexport zeigt die Anzahl, bevor Sie auf Verschieben klicken. Im kostenlosen Spark-Tarif geht das von den 20.000 Schreib- und 20.000 Löschvorgängen pro Tag ab.',
  },
];
