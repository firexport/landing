import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Commands, error messages and the CLI's columns (Version, Runtime) stay in English.
// Deprecation and decommission are “Einstellung” and “Außerbetriebnahme”, as in Google Cloud's German docs.

export default function Body() {
  return (
    <>
      <p className="lead">
        Am 30. Oktober 2026 wurde die Laufzeit Node.js 20 für Cloud Functions außer Betrieb genommen (decommission).
        Funktionen lassen sich mit Node.js 20 weder neu bereitstellen noch aktualisieren, deshalb bricht{' '}
        <code>firebase deploy</code> mit dem Fehler unten ab. Zu ändern ist eine einzige Zeile in{' '}
        <code>functions/package.json</code>. Haben Sie nur Funktionen der 2. Generation, wechseln Sie zu Node.js 24;
        haben Sie Funktionen der 1. Generation, zu Node.js 22.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Es geht nicht nur um Bereitstellungen.</strong> Schon bereitgestellte Funktionen laufen noch,
            bekommen aber keine Sicherheitspatches mehr und können ohne festes Datum deaktiviert werden.{' '}
            <a className="underline underline-offset-2" href="#dates">Termine und ihre Bedeutung</a>
          </li>
          <li>
            <strong>Ändern Sie eine Zeile und stellen Sie neu bereit.</strong> Setzen Sie{' '}
            <code>engines.node</code> auf <code>{'"24"'}</code> oder <code>{'"22"'}</code>. Enthält{' '}
            <code>firebase.json</code> den Eintrag <code>runtime</code>, hat dieser Wert Vorrang.{' '}
            <a className="underline underline-offset-2" href="#upgrade">So gehen Sie vor</a>
          </li>
          <li>
            <strong>24 für die 2. Generation, 22 für die 1. Generation.</strong> Node.js 22 ist die letzte Laufzeit für
            Funktionen der 1. Generation, also müssen sie vor dem Ende von Node.js 22 am 31. Oktober 2027 auf die
            2. Generation umgestellt werden.{' '}
            <a className="underline underline-offset-2" href="#first-gen">Funktionen der 1. Generation</a>
          </li>
          <li>
            <strong>Wenn Sie die SDKs aktualisieren, prüfen Sie zwei Dinge.</strong> <code>firebase-functions</code> 7
            hat <code>functions.config()</code> entfernt, und <code>firebase-admin</code> 14 läuft nur auf Node.js 22
            oder höher. <a className="underline underline-offset-2" href="#sdk">SDK-Versionen</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">Termine und ihre Bedeutung</h2>

      <p>
        Das ist der <Ext href={SRC.runtimeSupport}>Zeitplan für die Laufzeitunterstützung</Ext> von Google Cloud. Im
        Einstellungszeitraum (deprecation) können Sie noch bereitstellen; nach der Außerbetriebnahme (decommission)
        können Sie mit dieser Laufzeit weder neue Funktionen erstellen noch bestehende aktualisieren.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Laufzeit</th>
              <th>Nutzbar für</th>
              <th>Einstellung</th>
              <th>Außerbetriebnahme</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1. Generation, 2. Generation</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1. Generation, 2. Generation</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1. Generation, 2. Generation</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>Nur 2. Generation</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Das ändert sich mit der Außerbetriebnahme.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Im Einstellungszeitraum</th>
              <th>Nach der Außerbetriebnahme</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Neu bereitstellen oder aktualisieren</th>
              <td>Ja</td>
              <td>Nein</td>
            </tr>
            <tr>
              <th scope="row">Bereits bereitgestellte Funktionen</th>
              <td>Laufen</td>
              <td>Laufen, können aber deaktiviert werden</td>
            </tr>
            <tr>
              <th scope="row">Sicherheitspatches für Node.js und Betriebssystem</th>
              <td>Ja</td>
              <td>Keine</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Ein Datum für die Deaktivierung nennt die Richtlinie nicht. Selbst eine Funktion, die heute einwandfrei läuft,
        lässt sich nicht mehr bereitstellen, sobald Sie einen Fehler beheben müssen, und wann sie stoppt, wissen Sie
        nicht. Einen Ausweg gibt es auch nicht: Schalten Sie die Laufzeitprüfung der CLI ab, blockiert der Server die
        Bereitstellung trotzdem von sich aus (<Ext href={SRC.cliExperiments}>CLI-Quellcode</Ext>).
      </p>

      <h2 id="upgrade">Auf Node.js 24 oder 22 umstellen</h2>

      <ol>
        <li>
          <strong>Prüfen Sie Generation und Laufzeit jeder Funktion.</strong> Führen Sie{' '}
          <code>firebase functions:list</code> aus. In der Spalte Version steht <code>v1</code> für die 1. Generation
          und <code>v2</code> für die 2. Generation; die Spalte Runtime zeigt die aktuelle Laufzeit.
        </li>
        <li>
          <strong>Wählen Sie eine Version.</strong> Die Laufzeit gilt pro Codebasis (meist der Ordner{' '}
          <code>functions</code>), nicht pro Funktion. Ist auch nur eine Funktion der 1. Generation dabei, wählen Sie
          22; sind alle der 2. Generation, wählen Sie 24. Node.js 24 ist bis zum 31. Oktober 2028 nutzbar, unterstützt
          aber die 1. Generation nicht. In der Versionsliste der Firebase-Dokumentation fehlt 24 noch, doch der Zeitplan
          von Cloud führt es für die 2. Generation, und die Firebase CLI unterstützt es ab Version 14.26.0.
        </li>
        <li>
          <strong>
            Ändern Sie eine Zeile in <code>package.json</code>.
          </strong>{' '}
          Der Wert ist eine einzelne Hauptversionsnummer. Bei einem Bereich wie <code>{'>=22'}</code> oder{' '}
          <code>22.x</code> bricht die CLI mit dem Fehler{' '}
          <code>Detected node engine ... which is not a supported version</code> ab.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            Enthält <code>firebase.json</code> den Eintrag <code>runtime</code>, verwendet die CLI zuerst diesen Wert.
            Ändern Sie ihn dann dort.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Verwenden Sie lokal und in der CI dieselbe Node.js-Version.</strong> Der Emulator führt Ihre
          Funktionen mit dem installierten Node.js aus. Weichen die Versionen ab, gibt er nur die Warnung{' '}
          <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code> aus und führt sie
          trotzdem mit 20 aus, sodass Ihre Tests auf einer anderen Version laufen als die Produktion.
        </li>
        <li>
          <strong>Stellen Sie bereit.</strong> Führen Sie <code>firebase deploy --only functions</code> aus und prüfen
          Sie, ob die Spalte Runtime von <code>firebase functions:list</code> jetzt <code>nodejs24</code> (oder{' '}
          <code>nodejs22</code>) zeigt.
        </li>
      </ol>

      <h2 id="sdk">SDK-Versionen</h2>

      <p>Wenn Sie mit Node.js auch die SDKs aktualisieren, prüfen Sie Folgendes.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Paket</th>
              <th>Was zu prüfen ist</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                Kann <code>nodejs22</code> ab 13.11.0 und <code>nodejs24</code> ab 14.26.0 bereitstellen.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                Unter 6.2.0 funktioniert ESM-Code mit <code>await</code> auf oberster Ebene ab Node.js 22.12 nicht mehr.
                Version 7.0.0 hat <code>functions.config()</code> entfernt; ein Aufruf führt zu einem Laufzeitfehler.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                Version 14 läuft nur auf Node.js 22 oder höher und muss zusammen mit{' '}
                <code>firebase-functions</code> 7.3.0 oder höher verwendet werden (Peer-Abhängigkeit). Version 13 läuft
                auf Node.js 18 oder höher.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Wenn Sie noch <code>functions.config()</code> verwenden, lassen Sie <code>firebase-functions</code> auf 6.x und
        ändern Sie nur Node.js. Bereitstellungen mit <code>functions.config()</code> schlagen nach März 2027 ebenfalls
        fehl, wechseln Sie also vorher zu <Ext href={SRC.configEnv}>Umgebungsvariablen oder Secret Manager</Ext>.
      </p>

      <h2 id="first-gen">Funktionen der 1. Generation</h2>

      <p>
        Die letzte Laufzeit, die Funktionen der 1. Generation nutzen können, ist Node.js 22, und sie wird am
        31. Oktober 2027 außer Betrieb genommen. Bis dahin müssen diese Funktionen auf die 2. Generation umgestellt
        sein. Die Warnungen der Firebase CLI 15.35.0 nennen 2028-10-31 als Datum der Außerbetriebnahme von Node.js 22,
        maßgeblich ist aber das Datum im Zeitplan von Google Cloud, 2027-10-31 (
        <Ext href={SRC.cliRuntimeTable}>CLI-Quellcode</Ext>). Unter demselben Namen lässt sich eine Funktion nicht
        direkt umstellen, deshalb empfiehlt Firebase, die Funktion der 2. Generation unter einem neuen Namen
        bereitzustellen, den Traffic dorthin zu migrieren und dann die Funktion der 1. Generation zu löschen (
        <Ext href={SRC.upgrade}>Upgrade-Anleitung</Ext>). Darauf sollten Sie beim Umstellen achten.
      </p>

      <ul>
        <li>
          <strong>URLs ändern sich.</strong> Bei HTTP-, aufrufbaren und Aufgabenwarteschlangen-Funktionen ist ein neuer
          Name eine neue URL. Stellen Sie Ihre Apps und Webhooks auf die neue URL um und löschen Sie dann die alte
          Funktion mit <code>firebase functions:delete</code>.
        </li>
        <li>
          <strong>Ereignisse werden doppelt verarbeitet.</strong> Solange beide Funktionen existieren, lösen
          Ereignistrigger wie die von Firestore oder Storage für dasselbe Ereignis beide aus. Sorgen Sie dafür, dass
          zwei Durchläufe dasselbe Ergebnis liefern.
        </li>
        <li>
          <strong>Manches fehlt.</strong> Die 2. Generation hat kein <code>functions.config()</code> und keine
          Analytics-Ereignistrigger, und die Authentication-Trigger für das Anlegen und Löschen von Nutzern (
          <code>onUserCreated</code>, <code>onUserDeleted</code>) sind noch in der Preview-Phase.
        </li>
        <li>
          <strong>Die Standardwerte sind anders.</strong> Eine Instanz verarbeitet standardmäßig bis zu 80 Anfragen
          gleichzeitig, und das Standarddienstkonto wird zum Compute Engine-Standarddienstkonto. Wenn Sie
          anfragespezifische Werte in globalen Variablen speichern oder dem App Engine-Standarddienstkonto
          IAM-Berechtigungen erteilt haben, müssen Sie das korrigieren.
        </li>
      </ul>

      <h2 id="extensions">Erweiterungen (Extensions)</h2>

      <p>
        Installierte Erweiterungen laufen ebenfalls auf Cloud Functions, und welche Laufzeit sie nutzen, hängt von der
        Version der Erweiterung ab. Firebase empfiehlt, Erweiterungen auf die neueste Version zu aktualisieren.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        Der Firebase Extensions-Dienst wird am 31. März 2027 eingestellt. Installierte Erweiterungen laufen danach
        weiter, lassen sich dann aber nicht mehr verwalten, also zum Beispiel nicht mehr aktualisieren. Die meisten
        basieren auf Funktionen der 1. Generation und können daher stoppen oder deaktiviert werden, sobald ihre Laufzeit
        außer Betrieb genommen wird. Wenn Sie weiter brauchen, was eine Erweiterung tut, planen Sie auch ein, es in eine
        eigene Funktion zu übernehmen.
      </p>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>Zeitplan für die Laufzeitunterstützung</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>Versionshinweise zu Cloud Functions</Ext>: Termine, Bedeutung von Einstellung und
          Außerbetriebnahme, Unterstützung von Node.js 22 in der 1. Generation und von Node.js 24 in der 2. Generation
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>Funktionen verwalten (Node.js-Version festlegen)</Ext>,{' '}
          <Ext href={SRC.faq}>FAQ zu Cloud Functions</Ext>: <code>engines</code> und <code>runtime</code>, Laufzeit von
          Erweiterungen
        </li>
        <li>
          Quellcode der Firebase CLI 15.35.0: <Ext href={SRC.cliRuntimes}>Laufzeitprüfung und Fehlermeldung</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>Termine der Laufzeiten</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            Lesen von <code>engines</code>
          </Ext>
          , <Ext href={SRC.cliEmulator}>Node.js-Auswahl des Emulators</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>serverseitige Prüfungen</Ext>
        </li>
        <li>
          Versionshinweise zu <Ext href={SRC.toolsReleases}>firebase-tools</Ext>,{' '}
          <Ext href={SRC.functionsReleases}>firebase-functions</Ext> und{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext>,{' '}
          <Ext href={SRC.configEnv}>Umgebungskonfiguration</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>Upgrade von der 1. auf die 2. Generation</Ext>,{' '}
          <Ext href={SRC.comparison}>Vergleich der Generationen</Ext>,{' '}
          <Ext href={SRC.authEvents}>Authentication-Trigger</Ext>,{' '}
          <Ext href={SRC.extensionsFaq}>FAQ zu Erweiterungen</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>Referenz zu extension.yaml</Ext>
        </li>
      </ul>
    </>
  );
}
