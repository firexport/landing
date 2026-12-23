import React from 'react';

import { AI_LOGIC_ERRORS, DEBUG_PROVIDER } from '../code';
import { Ext, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Firebase and Play Console controls are named in German with the English name in
// parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        Jeder App Check-Fehler entsteht in einem von zwei Schritten: wenn Ihre App bei ihrem Attestierungsanbieter
        (Play Integrity, App Attest, reCAPTCHA) ein Token abruft oder wenn ein Firebase-Dienst dieses Token prüft.
        Scheitert der erste Schritt, scheitert auch der zweite. Bleiben Sie deshalb nicht beim Fehler des Dienstes
        stehen: Suchen Sie zuerst den Fehler beim Token-Austausch und korrigieren Sie die registrierten Werte Ihrer
        Plattform. Emulatoren, Simulatoren und localhost können die Attestierung grundsätzlich nicht bestehen und
        verwenden deshalb ein Debug-Token.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Finden Sie zuerst den fehlgeschlagenen Schritt.</strong> Endet der Token-Austausch mit einem 403,
            liegt es an der Einrichtung des Anbieters; lehnt nur der Dienst ab, ohne Fehler beim Austausch, fehlt das
            Token oder ist ungültig.{' '}
            <a className="underline underline-offset-2" href="#which-step">An der Meldung unterscheiden</a>
          </li>
          <li>
            <strong>Verwenden Sie in der Entwicklung ein Debug-Token.</strong> Emulatoren, Simulatoren, localhost und
            Builds mit Debug-Signatur bestehen keine echte Attestierung.{' '}
            <a className="underline underline-offset-2" href="#debug-token">So registrieren Sie es</a>
          </li>
          <li>
            <strong>Jede Plattform hat Werte, die übereinstimmen müssen.</strong> Unter Android der
            SHA-256-Fingerabdruck des Signaturzertifikats, bei Apple die Team-ID und die production-Umgebung von App
            Attest, im Web die Domains des reCAPTCHA-Schlüssels.{' '}
            <a className="underline underline-offset-2" href="#platforms">Ursachen nach Plattform</a>
          </li>
          <li>
            <strong>Für AI Logic wird App Check seit dem 2. November 2026 automatisch erzwungen.</strong> Aufschieben
            lässt sich das nur bis zum 21. Januar 2027.{' '}
            <a className="underline underline-offset-2" href="#ai-logic">Was zu tun ist</a>
          </li>
        </ul>
      </div>

      <h2 id="which-step">Den fehlgeschlagenen Schritt an der Meldung erkennen</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Meldung</th>
              <th>Fehlgeschlagener Schritt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Android: <code>Error returned from API. code: 403 body: App attestation failed.</code>
              </td>
              <td>Token abrufen. Der App Check-Server hat das Play Integrity-Ergebnis nicht akzeptiert.</td>
            </tr>
            <tr>
              <td>
                Apple: <code>The server responded with an error</code> … <code>HTTP status code: 403</code>
              </td>
              <td>Token abrufen. Das Ergebnis von App Attest oder DeviceCheck wurde nicht akzeptiert.</td>
            </tr>
            <tr>
              <td>
                Web: <code>HTTP status: 403. (appCheck/fetch-status-error)</code>, danach{' '}
                <code>appCheck/throttled</code>
              </td>
              <td>
                Token abrufen. Das reCAPTCHA-Ergebnis wurde nicht akzeptiert, und das SDK versucht es 24 Stunden lang
                nicht erneut.
              </td>
            </tr>
            <tr>
              <td>
                Cloud Storage: <code>Firebase App Check token is invalid.</code> (im Web-SDK{' '}
                <code>storage/unauthorized-app</code>)
              </td>
              <td>Token verwenden. Das Token fehlt oder ist ungültig.</td>
            </tr>
            <tr>
              <td>
                Aufrufbare Funktionen (callable): <code>functions/unauthenticated</code>
              </td>
              <td>
                Token verwenden. Eine Funktion mit <code>enforceAppCheck: true</code> hat es abgelehnt. Ein ungültiges
                Auth-Token liefert denselben Code; unterscheiden lassen sich die beiden an der Zeile{' '}
                <code>AppCheck token was rejected</code> im Log der Funktion.
              </td>
            </tr>
            <tr>
              <td>
                Realtime Database: <code>Provided AppCheck credentials for the app named ... are invalid</code>
              </td>
              <td>Token verwenden. Das Token ist ungültig.</td>
            </tr>
            <tr>
              <td>
                Firebase AI Logic: <code>403 PERMISSION_DENIED: ... you must enforce Firebase App Check.</code>
              </td>
              <td>
                Token verwenden. Siehe Abschnitt <a href="#ai-logic">AI Logic</a>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Wird kein Token abgerufen, tragen die Anfragen an den Dienst kein gültiges Token (das Web-SDK hängt stattdessen
        ein Platzhalter-Token an). Prüfen Sie deshalb auch bei einem Fehler auf der Seite des Dienstes zuerst, ob im Log
        zusätzlich ein Fehler beim Abrufen des Tokens steht. Nach einem Fehler schiebt das SDK neue Versuche auf: im
        Web 24 Stunden nach einem 403 oder 404, unter Android und Apple 24 Stunden nach einem 400 oder 404, bei anderen
        Fehlern bis zu 4 Stunden. Dieser Zustand liegt nur im Speicher. Starten Sie die App nach dem Korrigieren der
        Einrichtung deshalb neu oder laden Sie die Seite neu, bevor Sie prüfen.
      </p>

      <h2 id="debug-token">Debug-Token während der Entwicklung</h2>

      <p>
        Emulatoren und Simulatoren gelten nicht als gültige Geräte, und Debug-Builds, die nicht zu Google Play
        hochgeladen wurden, bestehen Play Integrity nicht. Grundsätzlich gehört localhost nicht in einen
        reCAPTCHA-Schlüssel. In diesen Umgebungen schalten Sie den Debug-Anbieter ein und registrieren das Token, das im
        Log erscheint, in der Console.
      </p>

      <ol>
        <li>
          <strong>Schalten Sie den Debug-Anbieter nur in Entwicklungs-Builds ein.</strong>
          <pre>
            <code>{DEBUG_PROVIDER}</code>
          </pre>
        </li>
        <li>
          <strong>Starten Sie die App und suchen Sie das Debug-Token im Log.</strong> Aktuelle SDKs geben es im
          Format <code>{'Firebase App Check debug token: <UUID>'}</code> aus (unter Android in logcat, bei Apple in der
          Xcode-Konsole, im Web in der Browserkonsole).
        </li>
        <li>
          <strong>Registrieren Sie das Token.</strong> Öffnen Sie in der Firebase Console App Check, wechseln Sie zum
          Tab „Apps“ und wählen Sie im ⋮-Menü der App „Debug-Tokens verwalten“ (Manage debug tokens). Pro App lassen
          sich bis zu 20 registrieren.
        </li>
      </ol>

      <ul>
        <li>
          <strong>Tokens ändern sich.</strong> Ein neues entsteht, wenn Sie unter Android die App-Daten löschen oder die
          App neu installieren, bei Apple die App neu installieren und im Web ein anderes Browserprofil verwenden oder
          die Websitedaten löschen. Das neue Token müssen Sie erneut registrieren.
        </li>
        <li>
          <strong>Übergeben Sie in CI ein bereits registriertes Token.</strong> Im Web ist das der Token-String in{' '}
          <code>self.FIREBASE_APPCHECK_DEBUG_TOKEN</code>, unter Android das Instrumentierungsargument{' '}
          <code>firebaseAppCheckDebugSecret</code>, bei Apple die Umgebungsvariable <code>AppCheckDebugToken</code> im
          Schema und in Flutter der Parameter <code>debugToken</code>.
        </li>
        <li>
          <strong>Behandeln Sie das Token wie ein Passwort.</strong> Übertragen Sie es nicht ins Repository, und halten
          Sie den Debug-Anbieter und das Token aus Produktions-Builds heraus.
        </li>
      </ul>

      <h2 id="platforms">Ursachen nach Plattform</h2>

      <h3 id="android">Android (Play Integrity)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Ursache</th>
              <th>Lösung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Scheitert nur auf Emulatoren oder bei Debug-Builds</th>
              <td>Emulatoren sind keine gültigen Geräte, und Google Play kennt die Debug-Signatur nicht.</td>
              <td>Debug-Token</td>
            </tr>
            <tr>
              <th scope="row">Die aus Play installierte App scheitert</th>
              <td>
                Sie haben den SHA-256-Fingerabdruck des Uploadschlüssels registriert. Mit der Play App-Signatur signiert
                Google die App mit dem App-Signaturschlüssel neu.
              </td>
              <td>
                Den SHA-256-Fingerabdruck des Zertifikats des App-Signaturschlüssels von der Seite „Play App-Signatur
                verwalten“ (Manage Play app signing) der Play Console in App Check registrieren
              </td>
            </tr>
            <tr>
              <th scope="row">Eine außerhalb von Play vertriebene App scheitert</th>
              <td>Standardmäßig kommen nur App-Versionen durch, die Google Play kennt (PLAY_RECOGNIZED).</td>
              <td>
                In den Play Integrity-Einstellungen von App Check PLAY_RECOGNIZED auf „Nicht erforderlich“ (Not
                required) setzen und die Mindest-Geräteintegrität auf „Geräteintegrität“ (Device integrity) anheben
              </td>
            </tr>
            <tr>
              <th scope="row">
                Scheitert mit wachsender Nutzerzahl (<code>TOO_MANY_REQUESTS</code>, -8)
              </th>
              <td>
                Cloud-Projekte, die nicht in der Play Console verknüpft sind, sind auf 10.000 Play Integrity-Anfragen
                pro Tag begrenzt.
              </td>
              <td>
                In der Play Console im Abschnitt Play Integrity API das Firebase-Projekt über „Cloud-Projekt verknüpfen“
                (Link Cloud project) verknüpfen und bei Bedarf eine Kontingenterhöhung beantragen. Nur Apps bei Google
                Play lassen sich verknüpfen.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="apple">Apple (App Attest, DeviceCheck)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Ursache</th>
              <th>Lösung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Scheitert im Simulator</th>
              <td>Der Simulator ist kein gültiges Gerät.</td>
              <td>Debug-Token</td>
            </tr>
            <tr>
              <th scope="row">Nur aus Xcode installierte Builds scheitern</th>
              <td>
                Mit der Capability App Attest wird die Umgebung auf development gesetzt, und App Check akzeptiert keine
                Ergebnisse aus dieser Umgebung. TestFlight- und App Store-Builds verwenden immer production.
              </td>
              <td>In der Entitlements-Datei App Attest Environment auf production setzen</td>
            </tr>
            <tr>
              <th scope="row">Scheitert auf allen Geräten</th>
              <td>Die in Firebase registrierte Team-ID ist nicht die der App.</td>
              <td>In den Firebase-Projekteinstellungen bei der Apple-App die richtige Team-ID eintragen</td>
            </tr>
            <tr>
              <th scope="row">Scheitert auf Macs oder in App-Erweiterungen</th>
              <td>Dort wird App Attest nicht unterstützt.</td>
              <td>
                DeviceCheck als Fallback-Anbieter hinzufügen. Für DeviceCheck den auf der Apple-Entwicklerwebsite
                erstellten Schlüssel (.p8) und seine Schlüssel-ID in App Check registrieren
              </td>
            </tr>
            <tr>
              <th scope="row">Flutter: Der gewählte Anbieter wird auf echten Geräten nicht verwendet</th>
              <td>
                Wird in AppDelegate zuerst <code>FirebaseApp.configure()</code> aufgerufen, wird{' '}
                <code>providerApple</code> ignoriert.
              </td>
              <td>
                <code>configure()</code> aus AppDelegate entfernen und nur <code>Firebase.initializeApp()</code> in Dart
                verwenden
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="web">Web (reCAPTCHA)</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Ursache</th>
              <th>Lösung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Scheitert nur auf der bereitgestellten Website</th>
              <td>Die Domain steht nicht in der Domainliste des reCAPTCHA-Schlüssels.</td>
              <td>
                Domain in den Schlüsseleinstellungen hinzufügen. Bis die Änderung greift, können bis zu 30 Minuten
                vergehen
              </td>
            </tr>
            <tr>
              <th scope="row">Scheitert auf localhost</th>
              <td>Produktionsschlüssel enthalten kein localhost.</td>
              <td>Debug-Token</td>
            </tr>
            <tr>
              <th scope="row">Scheitert nach einem Schlüsselwechsel</th>
              <td>Anbieterklasse und der in Firebase registrierte Wert passen nicht zusammen.</td>
              <td>
                Enterprise-Schlüssel: <code>ReCaptchaEnterpriseProvider</code> im Code und der Websiteschlüssel in
                Firebase. v3-Schlüssel: <code>ReCaptchaV3Provider</code> im Code und der Secret-Schlüssel in Firebase
              </td>
            </tr>
            <tr>
              <th scope="row">Scheitert auch nach der Korrektur</th>
              <td>Nach einem 403 oder 404 versucht das SDK den Token-Austausch 24 Stunden lang nicht erneut.</td>
              <td>Seite neu laden. Dieser Zustand liegt nur im Speicher.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ai-logic">AI Logic: automatische Erzwingung seit dem 2. November 2026</h2>

      <p>
        Seit dem 2. November 2026 erzwingt Firebase App Check für Firebase AI Logic automatisch in den Projekten, die es
        bisher nicht erzwungen haben. Anfragen ohne gültiges Token werden blockiert, ebenso die von App-Versionen, die
        ohne App Check veröffentlicht wurden. Zwei Fehler von AI Logic nennen App Check.
      </p>

      <pre>
        <code>{AI_LOGIC_ERRORS}</code>
      </pre>

      <ul>
        <li>
          <strong>Der erste</strong> bedeutet, dass ohne gültiges App Check-Token ein häufig missbrauchtes Modell
          aufgerufen wurde. Richten Sie App Check ein und erzwingen Sie es. In der Entwicklung verwenden Sie den
          Debug-Anbieter.
        </li>
        <li>
          <strong>Der zweite</strong> bedeutet, dass das Projekt als inaktiv eingestuft wurde und App Check nicht
          erzwingt. Erzwingen Sie es bereits und erscheint der Fehler trotzdem, prüfen Sie den Replay-Schutz (replay
          protection): Ist er eingeschaltet, auch im Modus „Monitor only“, werden nur Tokens mit eingeschränkter
          Nutzung (limited-use tokens) anerkannt.
        </li>
      </ul>

      <p>
        Sind Versionen ohne App Check noch bei Nutzern im Einsatz, können Sie die Erzwingung aufschieben. Dazu ändern
        Sie auf dem Tab „APIs“ von App Check in der Zeile von Firebase AI Logic das Datum bei „Erzwingt“ (Enforces);
        der 21. Januar 2027 ist der letztmögliche Termin. Steht in der Zeile bereits „Erzwungen“ (Enforced), ändern Sie
        das Datum und setzen danach unter „Einrichten“ (Set up) in dieser Zeile den „Basisschutz“ (Baseline protection)
        auf „Unenforced (monitoring only)“ und den Replay-Schutz auf „Disabled“; erst dann ist die Erzwingung
        aufgehoben. Google rät davon ab. Veröffentlichen Sie deshalb vor diesem
        Termin eine Version mit App Check.
      </p>

      <h2 id="before-enforcing">Bevor Sie es für andere Dienste erzwingen</h2>

      <ul>
        <li>
          <strong>Sehen Sie sich zuerst die Messwerte an.</strong> Der Tab „APIs“ von App Check teilt die Anfragen jedes
          Dienstes in bestätigte Anfragen (Verified), veraltete Clientanfragen (Outdated client, ohne Token), Anfragen
          unbekannten Ursprungs (Unknown origin) und ungültige Anfragen (Invalid) auf. Ist App Check erzwungen, kommen
          nur bestätigte Anfragen durch. Erzwingen Sie es also, wenn fast alle aktuellen Anfragen bestätigt sind.
        </li>
        <li>
          <strong>Alte App-Versionen werden blockiert.</strong> Bei Versionen ohne das App Check SDK werden die Anfragen
          abgewiesen, sobald Sie die Erzwingung einschalten.
        </li>
        <li>
          <strong>Bis zur Wirkung vergehen bis zu 15 Minuten.</strong> Beurteilen Sie das Ergebnis nicht direkt nach dem
          Einschalten.
        </li>
        <li>
          <strong>In Cloud Functions lässt sich App Check nur für aufrufbare Funktionen erzwingen.</strong> Wirksam wird
          es erst, wenn Sie <code>enforceAppCheck: true</code> ergänzen und die Funktion neu bereitstellen.{' '}
          <code>onRequest</code>-Funktionen fallen nicht unter die Erzwingung von App Check, deshalb müssen Sie das
          Token dort selbst mit dem Admin SDK prüfen.
        </li>
      </ul>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.overview}>Überblick über App Check</Ext>,{' '}
          <Ext href={SRC.enforcement}>Erzwingung aktivieren</Ext>,{' '}
          <Ext href={SRC.metrics}>Messwerte überwachen</Ext>,{' '}
          <Ext href={SRC.debugTokenLimit}>Limit für Debug-Tokens (REST)</Ext>
        </li>
        <li>
          <Ext href={SRC.playIntegrity}>Play Integrity-Anbieter</Ext>,{' '}
          <Ext href={SRC.playQuota}>Play Integrity-Kontingent</Ext>,{' '}
          <Ext href={SRC.androidDebug}>Debug-Anbieter für Android</Ext>
        </li>
        <li>
          <Ext href={SRC.appAttest}>App Attest-Anbieter</Ext>,{' '}
          <Ext href={SRC.deviceCheck}>DeviceCheck-Anbieter</Ext>,{' '}
          <Ext href={SRC.appleDebug}>Debug-Anbieter für Apple</Ext>,{' '}
          <Ext href={SRC.appAttestEnvironment}>App Attest-Umgebung (Apple)</Ext>,{' '}
          <Ext href={SRC.appAttestSupport}>wo App Attest verfügbar ist (Apple)</Ext>
        </li>
        <li>
          <Ext href={SRC.recaptchaEnterprise}>reCAPTCHA Enterprise-Anbieter</Ext>,{' '}
          <Ext href={SRC.recaptchaV3}>reCAPTCHA v3-Anbieter</Ext>,{' '}
          <Ext href={SRC.recaptchaKey}>reCAPTCHA-Schlüssel erstellen</Ext>,{' '}
          <Ext href={SRC.webDebug}>Debug-Anbieter für das Web</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterDebug}>Debug-Anbieter für Flutter</Ext>,{' '}
          <Ext href={SRC.flutterActivate}>
            <code>activate()</code> in <code>firebase_app_check</code>
          </Ext>
        </li>
        <li>
          <Ext href={SRC.aiLogic}>App Check für AI Logic</Ext>,{' '}
          <Ext href={SRC.aiLogicErrors}>Fehlercodes von AI Logic</Ext>,{' '}
          <Ext href={SRC.functions}>App Check für Cloud Functions</Ext>,{' '}
          <Ext href={SRC.customBackend}>Tokens im eigenen Backend prüfen</Ext>
        </li>
        <li>
          SDK-Quellcode: <Ext href={SRC.jsThrottle}>Drosselung im Web</Ext>,{' '}
          <Ext href={SRC.jsPlaceholder}>Platzhalter-Token im Web</Ext>,{' '}
          <Ext href={SRC.jsStorage}>Ablehnung durch Storage</Ext>,{' '}
          <Ext href={SRC.androidError}>Android-Fehlermeldung</Ext>,{' '}
          <Ext href={SRC.androidBackoff}>Wiederholungen unter Android</Ext>,{' '}
          <Ext href={SRC.appleBackoff}>Wiederholungen bei Apple</Ext>,{' '}
          <Ext href={SRC.callableServer}>Ablehnung durch aufrufbare Funktionen</Ext>
        </li>
      </ul>
    </>
  );
}
