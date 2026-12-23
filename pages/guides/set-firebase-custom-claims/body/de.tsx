import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { CLIENT_CALL, INSTALL_URL, RULES, authUserDetails, claimsScript, functionScript, guide } from '../shared';

// German. Console controls are named in German with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Benutzerdefinierte Claims in Firebase Authentication festlegen</h1>

      <p className="lead">
        Benutzerdefinierte Claims (Custom Claims) sind Werte wie <code>admin: true</code>, die Sie einem Firebase-Nutzer zuordnen und
        die im ID-Token des Nutzers mitgeschickt werden. Über sie geben die meisten Apps einem Nutzer eine Rolle, die
        Sicherheitsregeln und ein Backend prüfen können. Die Firebase Console kann sie nicht festlegen und zeigt sie
        nicht einmal an: Authentication &gt; Nutzer (Users) hat kein Feld für Claims. Festgelegt werden sie mit dem
        Admin SDK, und dafür gibt es drei Wege – je nachdem, wer die Rolle vergibt und wie oft.
      </p>

      <Updated date={guide.updated}>Firexport, die Erweiterung in Methode 1, ist von uns. Die Methoden 2 und 3 brauchen sie nicht.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'Eine Rolle für einen oder ein paar Nutzer, jetzt sofort',
            what: 'im Tab Nutzer (Users) mit einer Browser-Erweiterung festlegen.',
            anchor: 'firebase-console',
            method: 'Methode 1',
          },
          {
            when: 'Derselbe Claim für viele Nutzer, aus einem Terminal',
            what: 'ein kurzes Admin-SDK-Skript.',
            anchor: 'admin-sdk-script',
            method: 'Methode 2',
          },
          {
            when: 'Rollen, die die Admins Ihrer App selbst vergeben',
            what: 'eine aufrufbare Cloud Function.',
            anchor: 'cloud-function',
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
              <th>3. Cloud Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Einrichtung</th>
              <td>Eine Chrome-Erweiterung installieren, Ihr Google-Konto verbinden</td>
              <td>Node.js und Google-Cloud-Anmeldedaten</td>
              <td>Eine bereitgestellte Funktion und Code in Ihrer App</td>
            </tr>
            <tr>
              <th scope="row">Wer die Claims festlegt</th>
              <td>Sie, in der Console</td>
              <td>Sie, in einem Terminal</td>
              <td>Admins Ihrer App</td>
            </tr>
            <tr>
              <th scope="row">Vorhandene Claims</th>
              <td>Angezeigt und erhalten, solange Sie sie nicht löschen</td>
              <td>Bleiben erhalten, die neuen werden mit ihnen zusammengeführt</td>
              <td>Bleiben erhalten, die neuen werden mit ihnen zusammengeführt</td>
            </tr>
            <tr>
              <th scope="row">Abrechnung aktiviert</th>
              <td>Nicht nötig</td>
              <td>Nicht nötig</td>
              <td>Erforderlich (Blaze-Tarif)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Mit Firexport Claims in der Firebase Console festlegen</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> ist eine kostenlose Chrome-Erweiterung,
        die dem ⋮-Menü jedes Nutzers unter Authentication &gt; Nutzer (Users) den Eintrag{' '}
        <strong>Nutzer bearbeiten</strong> hinzufügt. Das Fenster zeigt die benutzerdefinierten Claims des Nutzers als
        Zeilen, die Sie hinzufügen, ändern und löschen können – neben seiner E-Mail, seinem Passwort, seinem Profil und
        seinen Anmeldeanbietern. Firexport speichert mit einem Google-Konto, das Sie verbinden – kein
        Dienstkontoschlüssel und kein Code einzurichten.
      </p>

      <ol>
        <li>
          Installieren Sie <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport aus dem Chrome Web Store</a>.
        </li>
        <li>
          Öffnen Sie in der Firebase Console <strong>Authentication</strong> &gt; <strong>Nutzer (Users)</strong>.
        </li>
        <li>
          Fahren Sie mit der Maus über die Zeile des Nutzers, klicken Sie auf das ⋮ an ihrem rechten Ende und dann auf{' '}
          <strong>Nutzer bearbeiten</strong>.
        </li>
        <li>
          Beim ersten Mal verlangt das Fenster, dass Sie Ihr Google-Konto verbinden: Klicken Sie auf{' '}
          <strong>Google-Konto verbinden</strong>, wählen Sie das Konto, das in der Console angemeldet ist, und
          erlauben Sie ihm im Fenster von Google, Nutzer in Firebase Authentication zu verwalten.
        </li>
        <li>
          Klicken Sie unter <strong>Benutzerdefinierte Claims</strong> auf <strong>Claim hinzufügen</strong>, geben Sie
          seinen Namen ein, etwa <code>admin</code>, und wählen Sie einen Typ: string, number, boolean, object, array
          oder null. Objekte und Arrays enthalten ihrerseits weitere Zeilen.
        </li>
        <li>
          Klicken Sie auf <strong>Speichern</strong>. Gespeichert wird nur, was Sie geändert haben; die übrigen Claims
          des Nutzers bleiben, wie sie waren.
        </li>
      </ol>

      <h3 id="what-firexport-checks">Was das Fenster prüft</h3>

      <ul>
        <li>
          Größe. Firebase nimmt höchstens 1.000 Byte an Claims pro Nutzer an. Das Fenster zählt die Bytes, während Sie
          tippen, und speichert nicht über die Grenze hinaus.
        </li>
        <li>
          Reservierte Namen. Ein Claim auf oberster Ebene darf keinen Namen tragen, den Firebase für seine eigenen
          Token-Felder reserviert, etwa <code>sub</code>, <code>aud</code>, <code>exp</code> oder{' '}
          <code>firebase</code>. Das Fenster markiert einen solchen Namen, bevor Sie speichern.
        </li>
        <li>
          Änderungen durch andere. Hat sich der Nutzer geändert, nachdem Sie das Fenster geöffnet haben, wird nichts
          gespeichert, und Sie können die aktuellen Werte lesen und es erneut versuchen.
        </li>
      </ul>

      <p>
        Um die Claims eines Nutzers anzusehen, ohne etwas zu ändern, klicken Sie auf das Info-Symbol am Anfang der
        Zeilenaktionen: Seine Karte listet den ganzen Datensatz des Nutzers auf, benutzerdefinierte Claims
        eingeschlossen. Soll ein Nutzer, den es noch nicht gibt, gleich eine Rolle bekommen, finden Sie im ⋮-Menü des
        Buttons <strong>Nutzer hinzufügen</strong> den Eintrag <strong>Erweitert</strong>, der Claims zusammen mit den
        übrigen Angaben annimmt. Gespeichert wird mit den Berechtigungen des verbundenen Kontos; dazu muss die
        Berechtigung gehören, Nutzer in Firebase Authentication zu verwalten. Die Daten Ihrer Nutzer gehen von Ihrem
        Browser direkt zu Google und nie zu uns. „Nutzer bearbeiten“ ist in einem
        Projekt, dem aktiven Projekt, kostenlos, mit Pro in allen Projekten.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="Die Detailkarte, die Firexport unter Authentication > Nutzer (Users) hinzufügt, weit unten mit den benutzerdefinierten Claims des Nutzers, role admin und team support"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>Die Karte des Info-Symbols zeigt die Claims, die die Console nicht zeigt – hier eine Rolle und ein Team.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Legen Sie benutzerdefinierte Firebase-Claims in der Console fest und prüfen Sie sie – ohne Skript und ohne
        Dienstkontoschlüssel.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Mit einem Admin-SDK-Skript Claims festlegen</h2>

      <p>
        Um vielen Nutzern denselben Claim zu geben oder ihn in einem Skript festzuhalten, das Sie erneut ausführen
        können, nutzen Sie das Firebase Admin SDK aus Node.js. Das Skript unten nimmt die Claims als JSON und beliebig
        viele UIDs oder E-Mail-Adressen entgegen und führt die Claims mit denen zusammen, die jeder Nutzer schon hat. Es
        braucht ein Konto, das Nutzer verwalten darf: einen Projekt-Inhaber oder -Bearbeiter oder die Rolle Firebase
        Authentication-Administrator.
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
          Speichern Sie das Skript unten als <code>set-claims.mjs</code>, ersetzen Sie <code>your-project-id</code>{' '}
          und führen Sie <code>node set-claims.mjs &apos;{'{"admin":true}'}&apos; maya@example.com</code> aus.
        </li>
      </ol>

      <pre><code>{claimsScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>setCustomUserClaims()</code> ersetzt alle Claims eines Nutzers durch das, was Sie übergeben. Deshalb
          liest das Skript zuerst die aktuellen Claims: Ein Aufruf nur mit <code>{'{"admin":true}'}</code> würde die
          anderen löschen.
        </li>
        <li>
          Ein Wert <code>null</code> entfernt diesen Claim, <code>{'{"admin":null}'}</code> entzieht also die Rolle.
        </li>
        <li>
          Bei Claims über 1.000 Byte oder mit einem reservierten Namen wirft das Admin SDK einen Fehler, und der Nutzer
          behält die Claims, die er hatte.
        </li>
      </ul>

      <h2 id="cloud-function">3. Die Admins Ihrer App Claims per Cloud Function festlegen lassen</h2>

      <p>
        Gehören Rollen zu Ihrer App – etwa ein Admin-Bereich, in dem Moderatoren ernannt werden –, muss das Admin SDK
        auf einem Server laufen, den Sie kontrollieren. Der übliche Ort dafür ist eine aufrufbare Cloud Function. Die
        Funktion unten erlaubt einem Nutzer, dessen Token bereits <code>admin: true</code> enthält, Claims für einen
        anderen Nutzer festzulegen. Das Bereitstellen von Funktionen erfordert den Blaze-Tarif.
      </p>

      <pre><code>{functionScript.trimEnd()}</code></pre>

      <p>
        Stellen Sie sie mit <code>firebase deploy --only functions</code> bereit und rufen Sie sie dann aus der App auf:
      </p>

      <pre><code>{CLIENT_CALL}</code></pre>

      <p>
        Irgendjemand muss der erste Admin sein. Geben Sie diesem einen Konto den Claim <code>admin</code> mit Methode 1
        oder 2.
      </p>

      <h2 id="use-claims">Wann neue Claims wirken und wie Sie sie nutzen</h2>

      <p>
        Claims stehen im ID-Token, das Firebase etwa einmal pro Stunde erneuert. Ein Nutzer sieht neue Claims bei der
        nächsten Erneuerung oder der nächsten Anmeldung. Um sie sofort zu bekommen, kann die App{' '}
        <code>getIdToken(true)</code> für den angemeldeten Nutzer aufrufen und sie dann mit{' '}
        <code>getIdTokenResult()</code> lesen. Sicherheitsregeln lesen sie aus <code>request.auth.token</code>:
      </p>

      <pre><code>{RULES}</code></pre>

      <ul>
        <li>
          Claims sind für Zugriffsrechte gedacht, nicht für Profildaten. Sie gehen mit jeder Anfrage mit, und Firebase
          begrenzt sie auf 1.000 Byte.
        </li>
        <li>
          Der Nutzer kann seine eigenen Claims lesen, indem er sein Token decodiert. Speichern Sie darin also keine
          Geheimnisse.
        </li>
        <li>
          Um die Claims aller Nutzer in einer Datei zu haben, exportieren Sie die Nutzer. Die Anleitung{' '}
          <Link href={guidePath('export-firebase-auth-users')}>Firebase-Auth-Nutzer exportieren</Link> zeigt drei Wege
          dafür.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Kann man benutzerdefinierte Claims in der Firebase Console festlegen?',
    answer:
      'Nicht mit der Console allein. Authentication > Nutzer (Users) hat kein Feld für benutzerdefinierte Claims und zeigt sie nicht an. Festgelegt werden sie mit dem Admin SDK – aus einem Skript, auf einem Server oder in einer Cloud Function – oder mit einer Browser-Erweiterung wie Firexport, die dem Tab Nutzer (Users) den Eintrag „Nutzer bearbeiten“ hinzufügt.',
  },
  {
    question: 'Wie sehe ich die benutzerdefinierten Claims eines Nutzers?',
    answer:
      'Die Console zeigt sie nicht an. Mit dem Admin SDK liefert getUser(uid) sie als customClaims. In der App liefert getIdTokenResult() sie für den angemeldeten Nutzer als claims. Firexport zeigt sie auf der Info-Karte jeder Zeile unter Authentication > Nutzer (Users).',
  },
  {
    question: 'Warum sieht meine App die neuen benutzerdefinierten Claims nicht?',
    answer:
      'Claims werden aus dem ID-Token gelesen, und das aktuelle Token des Nutzers wurde ausgestellt, bevor Sie sie festgelegt haben. Firebase erneuert es innerhalb einer Stunde, und bei einer neuen Anmeldung gibt es ein neues. Um sie sofort zu übernehmen, rufen Sie getIdToken(true) für den angemeldeten Nutzer auf.',
  },
  {
    question: 'Ersetzt setCustomUserClaims die vorhandenen Claims?',
    answer:
      'Ja. Es setzt die Claims des Nutzers auf genau das Objekt, das Sie übergeben, sodass jeder Claim, der darin fehlt, entfernt wird. Lesen Sie die aktuellen Claims mit getUser() und führen Sie Ihre Änderung mit ihnen zusammen, wie es das Skript oben tut. Wenn Sie null übergeben, werden alle entfernt.',
  },
  {
    question: 'Wie groß dürfen benutzerdefinierte Claims in Firebase sein?',
    answer:
      'Höchstens 1.000 Byte für alle Claims eines Nutzers zusammen, als JSON. Namen der obersten Ebene, die Firebase für seine eigenen Token-Felder verwendet, sind reserviert: acr, amr, at_hash, aud, auth_time, azp, cnf, c_hash, exp, firebase, iat, iss, jti, nbf, nonce und sub.',
  },
];
