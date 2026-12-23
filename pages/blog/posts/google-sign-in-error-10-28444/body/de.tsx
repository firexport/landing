import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Firebase and Play Console controls are named in German with the English name in
// parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        <code>ApiException: 10</code> aus dem alten SDK für Google Sign-In und{' '}
        <code>[28444] Developer console is not set up correctly</code> aus dem Credential Manager sind dasselbe
        Konfigurationsproblem. Die App, die die Anmeldung anfordert (ihr Paketname und der SHA-1-Fingerabdruck des
        Zertifikats, mit dem dieser Build signiert wurde), oder die Webclient-ID, die sie übergeben hat, stimmt nicht
        mit dem überein, was im Projekt registriert ist. Zu korrigieren ist die Registrierung, nicht der Code. Prüfen
        Sie zuerst, ob der SHA-1-Fingerabdruck des Schlüssels, mit dem der laufende Build signiert wurde, in Firebase
        eingetragen ist.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Derselbe Fehler unter anderem Namen.</strong> 10 ist der <code>DEVELOPER_ERROR</code> des alten SDK,
            28444 die gleichbedeutende Meldung, die der Credential Manager zurückgibt. Ursache ist der Paketname, der
            SHA-1-Fingerabdruck der Signatur oder die Webclient-ID.{' '}
            <a className="underline underline-offset-2" href="#same-error">Fehler unterscheiden</a>
          </li>
          <li>
            <strong>
              Registrieren Sie den SHA-1-Fingerabdruck des Schlüssels, der den laufenden Build signiert hat.
            </strong>{' '}
            Debug-Schlüssel, Uploadschlüssel und der App-Signaturschlüssel von Google Play sind alle verschieden.{' '}
            <a className="underline underline-offset-2" href="#sha1">SHA-1 je Build</a>
          </li>
          <li>
            <strong>
              In <code>serverClientId</code> gehört die Webclient-ID.
            </strong>{' '}
            Nicht die Android-Client-ID.{' '}
            <a className="underline underline-offset-2" href="#client-id">Was hineingehört</a>
          </li>
          <li>
            <strong>Das alte SDK wurde im August 2026 entfernt.</strong> Beim Credential Manager kann derselbe
            Konfigurationsfehler auch wie ein Abbruch durch den Nutzer aussehen.{' '}
            <a className="underline underline-offset-2" href="#credential-manager">Umstieg</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">Die Fehler unterscheiden</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fehler</th>
              <th>Wo</th>
              <th>Bedeutung</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>Das alte Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. Die App ist falsch konfiguriert.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. In Flutters <code>google_sign_in</code> 7:{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>
                Der Code ist nicht dokumentiert. Wie die Meldung sagt, passt die OAuth-Konfiguration nicht zur App.
              </td>
            </tr>
            <tr>
              <td>Abgebrochen, ohne dass der Nutzer abgebrochen hat</td>
              <td>
                Credential Manager (<code>GetCredentialCancellationException</code>, in Flutter <code>canceled</code>)
              </td>
              <td>Konfigurationsfehler werden manchmal als Abbruch gemeldet.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>Das alte Google Sign-In for Android</td>
              <td>Laut Firebase-Dokumentation fehlt die Support-E-Mail-Adresse oder ein SHA-Schlüssel.</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                Kein Konfigurationsproblem. Auf dem Gerät ist kein Google-Konto vorhanden, oder die Anfrage ist so
                eingestellt, dass sie nur Konten anbietet, die sich schon einmal in dieser App angemeldet haben (
                <a href="#credential-manager">siehe unten</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Die ersten drei haben dieselben Ursachen. Die Dokumentation des Flutter-Plug-ins (
        <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>) nennt als häufige Ursachen von
        Konfigurationsfehlern einen fehlenden oder falschen SHA-Fingerabdruck der Signatur eines Builds, einen falschen
        Paketnamen auf der Serverseite und eine fehlende oder falsche <code>serverClientId</code>. Prüfen Sie sie in
        dieser Reihenfolge.
      </p>

      <h2 id="sha1">Der SHA-1-Fingerabdruck des Schlüssels, der diesen Build signiert hat</h2>

      <p>
        Google erkennt die App, die die Anmeldung anfordert, an ihrem Paketnamen und am SHA-1-Fingerabdruck des
        Zertifikats, mit dem das APK signiert wurde. Der Paketname ist die <code>applicationId</code> in{' '}
        <code>build.gradle</code> (samt dem Suffix, das ein Build-Typ anhängt) und muss mit dem der in Firebase
        registrierten Android-App übereinstimmen. Die Signatur hängt davon ab, wie die App installiert wurde.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Installierter Build</th>
              <th>Signiert mit</th>
              <th>SHA-1 ermitteln</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Debug-Build, aus Android Studio gestartet</th>
              <td>Der Debug-Keystore dieses Computers (auf jedem Computer anders)</td>
              <td>
                Der Eintrag „debug“ in <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Release-Build, selbst signiert und installiert</th>
              <td>Ihr Uploadschlüssel (Release-Schlüssel)</td>
              <td>
                Der Eintrag „release“ in <code>signingReport</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Aus Google Play installierte App (jeder Track)</th>
              <td>Der App-Signaturschlüssel, den Google verwaltet</td>
              <td>Die Seite „Play App-Signatur verwalten“ (Manage Play app signing) in der Play Console</td>
            </tr>
            <tr>
              <th scope="row">Über die interne App-Freigabe (Internal app sharing) installierte App</th>
              <td>Das interne Testzertifikat von Play</td>
              <td>
                „Internes Testzertifikat“ (Internal test certificate) auf der Seite „Interne App-Freigabe“ der Play
                Console
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        Fügen Sie den gefundenen SHA-1-Fingerabdruck in der Firebase Console unter
        Projekteinstellungen (Project settings) &gt; Allgemein (General) &gt; Meine Apps (Your apps) bei der Android-App
        unter SHA-Zertifikat-Fingerabdrücke (SHA certificate fingerprints) hinzu, laden Sie{' '}
        <code>google-services.json</code> neu herunter und ersetzen Sie damit Ihre Datei. Firebase legt für diesen
        Fingerabdruck den Android-OAuth-Client an. Registrieren Sie alle Schlüssel, die Sie verwenden, dann funktioniert
        die Anmeldung, egal wie die App installiert wurde.
      </p>

      <ul>
        <li>
          <strong>Funktioniert die Anmeldung, wenn Sie selbst installieren, aber nicht über Play,</strong> fehlt der
          App-Signaturschlüssel. Play signiert die App neu, und zwar mit dem App-Signaturschlüssel, den Google
          verwaltet, nicht mit Ihrem Uploadschlüssel.
        </li>
        <li>
          <strong>Neue Apps</strong> signiert Play standardmäßig mit drei Schlüsseln (quantenresistente Signatur). Die
          Play Console-Hilfe fordert Sie dann auf, alle drei Fingerabdrücke bei Ihren API-Anbietern zu registrieren.
        </li>
        <li>
          <strong>Ein Paar aus Paketname und SHA-1</strong> lässt sich über alle Firebase- und Google Cloud-Projekte
          hinweg nur in einem einzigen Projekt registrieren. Wenn Sie getrennte Projekte für Entwicklung und Produktion
          nutzen, geben Sie jedem Build einen eigenen Paketnamen.
        </li>
      </ul>

      <h2 id="client-id">In serverClientId gehört die Webclient-ID</h2>

      <p>
        In <code>serverClientId</code> gehört die OAuth-Client-ID der Webanwendung aus Ihrem Google Cloud-Projekt. Sie
        dient als Zielgruppe (Audience) der Google-ID-Tokens, deshalb hat die Android-Client-ID dort nichts zu suchen.
        In einem Firebase-Projekt ist das der Eintrag mit <code>client_type</code> 3 in{' '}
        <code>google-services.json</code>, aus dem das google-services-Plug-in{' '}
        <code>R.string.default_web_client_id</code> erzeugt.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            Flutters <code>google_sign_in</code> 7
          </strong>{' '}
          liest diesen Wert auch ohne <code>serverClientId</code>, wenn <code>google-services.json</code> einen
          Webclient-Eintrag enthält. Fehlt er, fügen Sie dem Firebase-Projekt eine Web-App hinzu und laden Sie die Datei
          neu herunter. Unter Android wird <code>clientId</code> nicht verwendet.
        </li>
        <li>
          <strong>Ist 28444 erst nach dem Update von 6.x auf 7 aufgetreten,</strong> steht{' '}
          <code>serverClientId</code> unter Verdacht. Das Flutter-Team erklärt, dass das alte SDK, das 6.x nutzte,
          diesen Wert nicht immer geprüft hat; ein falscher Wert kann deshalb funktioniert haben (
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">Vom alten SDK zum Credential Manager wechseln</h2>

      <p>
        Die APIs des alten Google Sign-In for Android wurden mit <code>play-services-auth</code> 22.0.0 (26. August
        2026) entfernt. Ab dieser Version lässt sich Anmeldecode, der auf <code>GoogleSignInClient</code> aufbaut, nicht
        mehr kompilieren. Wechseln Sie deshalb zum Credential Manager.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Altes SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Der Anmeldebildschirm von <code>GoogleSignInClient</code>
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code> (Schaltfläche) oder <code>GetGoogleIdOption</code> (Ansicht am
                unteren Rand)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code> mit <code>setFilterByAuthorizedAccounts(true)</code> und{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                Dieselbe Webclient-ID in <code>serverClientId</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> oder ein Abbruch
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code> ist standardmäßig <code>true</code>.
          </strong>{' '}
          Nutzer, die sich noch nie in dieser App angemeldet haben, erhalten eine <code>NoCredentialException</code>.
          Setzen Sie den Wert für Registrierung und erste Anmeldung deshalb auf <code>false</code> oder verwenden Sie
          den Ablauf mit der Schaltfläche.
        </li>
        <li>
          <strong>Melden Sie sich im Emulator bei einem Google-Konto an.</strong> Verwenden Sie ein System-Image mit
          Google APIs. Ohne Konto auf dem Gerät erhalten Sie eine <code>NoCredentialException</code>.
        </li>
      </ul>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>Versionshinweise zu den Google Play-Diensten</Ext>: Bedeutung von 10, Entfernung der
          Google Sign-In-APIs
        </li>
        <li>
          <Ext href={SRC.migration}>Vom alten Google Sign-In migrieren</Ext>,{' '}
          <Ext href={SRC.implementation}>Sign in with Google mit Credential Manager implementieren</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>Fehlerbehebung für Credential Manager</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Mit Google auf Android authentifizieren (Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>FAQ zur Fehlerbehebung für Firebase unter Android</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>das google-services-Plug-in</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>SHA-Fingerabdrücke und OAuth-Clients (Firebase-Hilfe)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth-Clients (Google Cloud-Hilfe)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>SHA-1 ermitteln</Ext>, <Ext href={SRC.playSigning}>Play App-Signatur</Ext>,{' '}
          <Ext href={SRC.internalSharing}>interne App-Freigabe</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext> (Meldung zu 28444),{' '}
          <Ext href={SRC.codelab}>Codelab zu Sign in with Google</Ext>
        </li>
      </ul>
    </>
  );
}
