import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firebase-Authentication-Nutzer exportieren</h1>

      <p className="lead">
        Der Tab „Nutzer“ von Firebase Authentication listet jedes Konto in Ihrem Projekt auf, kann die Konten aber
        nicht herunterladen: Sein einziges Menü enthält die Passwort-Hash-Parameter. Es gibt drei Wege, Ihre Nutzer
        als Datei herauszubekommen. Welcher passt, hängt davon ab, wofür die Datei gedacht ist: eine Liste zum Lesen,
        Teilen oder für ein Mailing – oder ein Umzug in ein anderes Projekt.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Eine Nutzerliste für eine Tabellenkalkulation, jetzt sofort',
            what: 'im Tab Nutzer (Users) mit einer Browser-Erweiterung exportieren.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Nutzer in ein anderes Projekt umziehen, samt Passwörtern',
            what: 'firebase auth:export, dann firebase auth:import.',
            anchor: 'firebase-cli',
            method: 'Methode 2',
          },
          {
            when: 'Ein Export nach Zeitplan oder Spalten nach Ihren Vorstellungen',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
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
              <th>3. Admin-SDK-Skript</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren</td>
              <td>Node.js und die Firebase CLI</td>
              <td>Node.js und Google-Cloud-Anmeldedaten</td>
            </tr>
            <tr>
              <th scope="row">Formate</th>
              <td>CSV mit Kopfzeile oder JSON</td>
              <td>CSV ohne Kopfzeile oder JSON</td>
              <td>CSV mit Kopfzeile (oder was Ihr Code schreibt)</td>
            </tr>
            <tr>
              <th scope="row">Zeiten</th>
              <td>ISO 8601</td>
              <td>Epoch-Millisekunden</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">Benutzerdefinierte Claims</th>
              <td>Enthalten</td>
              <td>Enthalten</td>
              <td>Enthalten</td>
            </tr>
            <tr>
              <th scope="row">Passwort-Hashes</th>
              <td>Nie gelesen</td>
              <td>Enthalten (Rolle Bearbeiter oder Inhaber)</td>
              <td>Weggelassen</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport aus der Firebase Console exportieren</h2>

      <p>
        In der Firebase Console zeigt <strong>Authentication</strong> &gt; <strong>Nutzer (Users)</strong> Ihre Nutzer
        Seite für Seite in einer Tabelle – aber nichts, womit man sie herunterladen könnte.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die dieser Tabelle einen Exportieren-Button hinzufügt.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Authentication</strong> und den Tab <strong>Nutzer (Users)</strong>.
        </li>
        <li>
          Klicken Sie auf <strong>Exportieren</strong>, rechts neben <strong>Nutzer hinzufügen (Add user)</strong>.
          Firexport geht alle Seiten der Tabelle durch und lädt eine CSV-Datei herunter. Für JSON öffnen Sie das Menü{' '}
          <strong>⋮</strong> neben dem Button und wählen <strong>Als JSON exportieren</strong>.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="Der Tab „Nutzer“ von Firebase Authentication mit dem Exportieren-Button, den Firexport neben „Nutzer hinzufügen“ einfügt, und dessen geöffnetem Menü"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Der Exportieren-Button sitzt rechts neben „Nutzer hinzufügen“. Sein Menü bietet CSV und JSON.</figcaption>
      </figure>

      <p>Was in der Datei landet:</p>
      <ul>
        <li>
          Der vollständige Datensatz jedes Nutzers, unter den Namen des Admin SDK:{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>, <code>phoneNumber</code>,{' '}
          <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code> sowie die Erstellungs-, Anmelde- und Token-Zeiten in ISO 8601 (UTC).
        </li>
        <li>Die Spaltennamen sind englisch, egal in welcher Sprache die Console ist – jeder Export hat also dieselben Spalten.</li>
      </ul>

      <p>
        Passwort-Hashes werden nie gelesen, und die Daten Ihrer Nutzer bleiben in Ihrem Browser: Die Datei entsteht
        dort und geht nirgendwohin außer in Ihre Downloads. Kein Dienstkontoschlüssel und keine CLI einzurichten, denn
        es arbeitet in der Console-Sitzung, in der Sie schon angemeldet sind. Es läuft in Chrome und anderen
        Chromium-basierten Browsern. Firexport ist in einem Projekt, dem aktiven Projekt, kostenlos und funktioniert
        mit Pro in allen Projekten.
      </p>

      <h3 id="user-details">Einzelne Nutzer</h3>

      <p>
        Um einen einzelnen Nutzer zu prüfen, fahren Sie mit der Maus über seine Zeile. Ein Info-Symbol am Anfang der
        Zeilenaktionen öffnet eine Karte mit dem ganzen Datensatz: Anzeigename, E-Mail bestätigt, Anbieter, Anmelde-
        und Token-Zeiten, benutzerdefinierte Claims und zweite Faktoren. Das Kopiersymbol auf der Karte legt den Nutzer
        als JSON in die Zwischenablage.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="Die Detailkarte eines Nutzers neben der Nutzertabelle, mit Anbietern, Anmeldezeiten, benutzerdefinierten Claims und einem zweiten Faktor"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Die Karte zeigt, was die Nutzertabelle weglässt.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Exportieren Sie Ihre Firebase-Nutzer direkt aus der Console – ohne CLI und ohne Dienstkontoschlüssel.
      </InstallCta>

      <h2 id="firebase-cli">2. Mit der Firebase CLI exportieren</h2>

      <p>
        Der Befehl <code>auth:export</code> der Firebase CLI lädt jedes Konto eines Projekts in eine Datei herunter. Er
        ist dafür gemacht, Nutzer mit <code>auth:import</code> in ein anderes Projekt umzuziehen, und enthält deshalb
        Passwort-Hashes und Salts. Damit zählt die Datei aber auch zu den Zugangsdaten: Legen Sie sie nicht auf geteilten
        Laufwerken ab und verschicken Sie sie nicht per E-Mail. Für die Hash- und Salt-Felder braucht es ein Konto mit
        der Rolle Bearbeiter oder Inhaber im Projekt.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          Der Dateiname bestimmt das Format: <code>users.json</code> oder <code>users.csv</code>.
        </li>
        <li>
          Die CSV hat keine Kopfzeile. Ihre Spalten kommen in fester Reihenfolge: UID, E-Mail, E-Mail bestätigt,
          Passwort-Hash, Salt, Name und Foto-URL, je vier Spalten für Google, Facebook, Twitter und GitHub, dann
          Erstellungszeit, letzte Anmeldung, Telefonnummer und ein paar weitere. Die{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=de" target="_blank" rel="noopener noreferrer">
            auth:export-Referenz
          </a>{' '}
          von Google listet sie auf. Zeiten sind Epoch-Millisekunden.
        </li>
        <li>
          Das JSON behält die eigenen Namen der API: <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code> und <code>customAttributes</code> für
          benutzerdefinierte Claims (ein JSON-String).
        </li>
        <li>
          Exportiert werden nur Passwörter, die mit dem scrypt von Firebase gehasht sind. Nutzer, die mit einem anderen
          Algorithmus importiert wurden und sich seitdem nicht angemeldet haben, kommen mit leeren Hash- und
          Salt-Feldern heraus.
        </li>
      </ul>

      <p>
        Um die Nutzer umzuziehen, importieren Sie die Datei mit den Hash-Parametern des alten Projekts in das andere
        Projekt. Sie finden sie unter Authentication &gt; Nutzer (Users) &gt; <strong>⋮</strong> &gt;{' '}
        <strong>Passwort-Hash-Parameter (Password hash parameters)</strong>. Die Nutzer behalten ihre UIDs und können
        sich mit demselben Passwort anmelden.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Mit einem Admin-SDK-Skript exportieren</h2>

      <p>
        Für Spalten nach Ihren Vorstellungen oder einen Export nach Zeitplan listet ein kurzes Node.js-Skript mit dem
        Firebase Admin SDK alle Nutzer auf und schreibt eine CSV mit Kopfzeile. Es braucht ein Konto, das Nutzer lesen
        darf: einen Projekt-Inhaber oder -Bearbeiter oder die Rolle Firebase Authentication-Betrachter.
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
          Speichern Sie das Skript unten als <code>export-users.mjs</code>, ersetzen Sie{' '}
          <code>your-project-id</code> und führen Sie <code>node export-users.mjs</code> aus.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          Wenn ein Aufruf fehlschlägt, weil die API ein Kontingentprojekt verlangt („requires a quota project“), führen
          Sie <code>gcloud auth application-default set-quota-project your-project-id</code> aus und versuchen es
          erneut.
        </li>
        <li>
          <code>listUsers</code> liefert die Nutzer in UID-Reihenfolge, nicht nach Registrierungsdatum. Sortieren Sie
          die Zeilen, wenn Sie diese Reihenfolge brauchen.
        </li>
        <li>
          Das SDK liefert Passwort-Hashes nur an ein Konto mit der Berechtigung{' '}
          <code>firebaseauth.configs.getHashConfig</code>, und das Skript lässt sie so oder so weg. Um Nutzer mit ihren
          Passwörtern umzuziehen, nehmen Sie Methode 2.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann die Firebase Console Authentication-Nutzer exportieren?',
    answer:
      'Nein. Der Tab Nutzer (Users) hat ein Suchfeld, einen Button Nutzer hinzufügen (Add user), einen Aktualisieren-Button und ein Menü, dessen einziger Eintrag Passwort-Hash-Parameter (Password hash parameters) ist. Um Nutzer in eine Datei zu bekommen, braucht es die Firebase CLI (firebase auth:export), das Admin SDK oder eine Browser-Erweiterung, die diesem Tab einen Exportieren-Button hinzufügt.',
  },
  {
    question: 'Wie bekomme ich eine Liste aller Nutzer-E-Mails aus Firebase?',
    answer:
      'Exportieren Sie die Nutzer und behalten Sie die E-Mail-Spalte. In einem Admin-SDK-Skript sammeln Sie user.email aus listUsers.',
  },
  {
    question: 'Enthält der Export die Passwörter der Nutzer?',
    answer:
      'Keine Methode liefert Passwörter im Klartext, weil Firebase sie nie speichert. firebase auth:export enthält die Passwort-Hashes und Salts, mit denen firebase auth:import Nutzer samt funktionierenden Passwörtern umzieht. Firexport liest nie Hashes, und das Admin SDK liefert sie nur mit einer zusätzlichen Berechtigung.',
  },
  {
    question: 'Wie ziehe ich Nutzer in ein anderes Firebase-Projekt um?',
    answer:
      'Führen Sie firebase auth:export users.json im alten Projekt aus, dann firebase auth:import users.json im neuen – mit --hash-algo=SCRYPT sowie Hash-Schlüssel, Salt-Trennzeichen, Runden und Speicherkosten aus den Passwort-Hash-Parametern (Password hash parameters) des alten Projekts. Mit einer Datei ohne Hashes, aus Firexport oder einem Skript, müssten alle Nutzer mit Passwort-Anmeldung ihr Passwort zurücksetzen.',
  },
  {
    question: 'Kann ich den Export in Excel oder Google Tabellen öffnen?',
    answer:
      'Ja. Jede Methode hier schreibt CSV, und beide öffnen das. Die CSV von Firexport und die des Skripts beginnen mit einem Byte-Order-Mark, sodass Excel Namen in jeder Sprache richtig liest. Wenn Namen in einer CSV ohne BOM verstümmelt erscheinen, importieren Sie sie über Daten > Aus Text/CSV (Data > From Text/CSV) und stellen Sie Dateiursprung (File Origin) auf 65001: Unicode (UTF-8).',
  },
];
