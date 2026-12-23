import React from 'react';

import FetchCalculator from '../FetchCalculator';
import {
  FETCH_ZERO,
  FIND_FETCH_SETTINGS,
  FLUTTER_INTERVAL,
  KOTLIN_INTERVAL,
  SERVER_TEMPLATE,
  SWIFT_INTERVAL,
  WEB_INTERVAL,
} from '../code';
import { EXAMPLES, FREE_FETCHES, FREE_UP_TO, dailyCost, numberFormats } from '../pricing';

// German. The same article as en.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Firebase and Google Cloud console controls are named in German with the English name in
// parentheses (the console's language follows the account and may be English).

const PRICING_URL = 'https://firebase.google.com/docs/remote-config/pricing';
const USAGE_URL = 'https://console.firebase.google.com/project/_/usage';

const { count, dollars } = numberFormats('de');

export default function Body() {
  return (
    <>
      <p className="lead">
        Seit dem 1. September 2026 richtet sich der Preis von Firebase Remote Config danach, wie oft Apps ihre
        Konfiguration abrufen. Die ersten 100.000 Fetches pro Tag sind in jedem Tarif kostenlos. Darüber zahlen
        Blaze-Projekte pro Fetch, und Spark-Projekte werden irgendwann gedrosselt. Die meisten Apps bleiben unter der
        Grenze. Ob Ihre dazugehört, hängt weniger davon ab, wie viele Nutzer Sie haben, als von einer Einstellung in
        Ihrem Code: dem minimalen Fetch-Intervall.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Unter 100.000 Fetches pro Tag</strong> pro Projekt: Es ändert sich nichts, weder mit Spark noch mit
            Blaze.{' '}
            <a className="underline underline-offset-2" href="#count">So prüfen Sie es</a>
          </li>
          <li>
            <strong>Ein bestehendes Spark-Projekt über der Grenze</strong>: Ein Upgrade auf Blaze vor dem 15. November
            2026 verschiebt den Beginn der Abrechnung vom 1. Dezember 2026 auf den 1. Februar 2027.{' '}
            <a className="underline underline-offset-2" href="#dates">Die Termine</a>
          </li>
          <li>
            <strong>Über der Grenze mit Blaze</strong>: 0,06 $ pro 10.000 Fetches und 0,01 $ pro 10.000 oberhalb von 10
            Millionen pro Tag. 1 Million Fetches pro Tag kostet etwa 162 $ im Monat.{' '}
            <a className="underline underline-offset-2" href="#estimate">Ihre Schätzung</a>
          </li>
          <li>
            <strong>Das Standardintervall von 12 Stunden</strong> begrenzt ein Gerät auf etwa zwei Fetches pro Tag. Ein
            kürzeres Intervall, <code>fetch(0)</code>, Echtzeit-Updates und serverseitiges Laden sind es, die Apps über
            die Grenze bringen.{' '}
            <a className="underline underline-offset-2" href="#reduce">Die Lösungen</a>
          </li>
        </ul>
      </div>

      <h2 id="prices">Die Preise</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Spark (kostenlos)</th>
              <th>Blaze (Pay as you go)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Bis 100.000 Fetches pro Tag</th>
              <td>Kostenlos</td>
              <td>Kostenlos</td>
            </tr>
            <tr>
              <th scope="row">100.001 bis 10.000.000 pro Tag</th>
              <td>Gedrosselt, nach einer Kulanzfrist von 30 Tagen</td>
              <td>0,06 $ pro 10.000 (0,000006 $ pro Fetch)</td>
            </tr>
            <tr>
              <th scope="row">Über 10.000.000 pro Tag</th>
              <td>Gedrosselt</td>
              <td>0,01 $ pro 10.000 (0,000001 $ pro Fetch)</td>
            </tr>
            <tr>
              <th scope="row">A/B Testing, Rollouts, Personalisierung</th>
              <td>Inklusive</td>
              <td>Inklusive</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          Die 100.000 gelten <strong>pro Projekt</strong>. Eine Android-App, eine iOS-App und eine Website im selben
          Projekt teilen sie sich.
        </li>
        <li>
          Sie gelten <strong>pro Tag</strong>, und ein ruhiger Tag gleicht einen vollen nicht aus. Ein Launch-Tag mit
          einer Million Fetches kostet 5,40 $, auch wenn der Rest des Monats unter 100.000 bleibt.
        </li>
        <li>
          Weder Ihr Code noch Ihre SDK-Version muss sich ändern. Firebase zählt die Fetches auf seiner Seite, in beiden
          Tarifen.
        </li>
      </ul>

      <h2 id="dates">Wann die neuen Preise für Ihr Projekt gelten</h2>

      <p>
        Projekte, die Remote Config vor dem 1. September 2026 aktiviert haben, bekommen zuerst eine Übergangsfrist.
        Welche, hängt vom Tarif des Projekts ab:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Ihr Projekt</th>
              <th>Die neuen Regeln gelten</th>
              <th>Über 100.000 Fetches pro Tag</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hat am 1. September 2026 oder später begonnen, Remote Config zu nutzen</td>
              <td>Bereits jetzt</td>
              <td>Spark: nach 30 Tagen gedrosselt. Blaze: abgerechnet.</td>
            </tr>
            <tr>
              <td>Bestehend, im Blaze-Tarif</td>
              <td>Ab dem 1. Februar 2027</td>
              <td>Abgerechnet. Nichts zu tun.</td>
            </tr>
            <tr>
              <td>Bestehend, im Spark-Tarif, vor dem 15. November 2026 auf Blaze umgestellt</td>
              <td>Ab dem 1. Februar 2027</td>
              <td>Abgerechnet</td>
            </tr>
            <tr>
              <td>Bestehend, bleibt im Spark-Tarif</td>
              <td>Ab dem 1. Dezember 2026</td>
              <td>Nach 30 Tagen gedrosselt</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Die Preisseite sagt nicht, was mit einem Spark-Projekt geschieht, das zwischen dem 15. November und dem 1.
        Dezember auf Blaze umgestellt wird. Wenn Sie das vorhaben, rechnen Sie mit einer Abrechnung ab dem 1. Dezember.
      </p>

      <h3 id="upgrade-before-november-15">Sollten Sie vor dem 15. November auf Blaze umstellen?</h3>

      <ul>
        <li>
          <strong>Wenn Ihr Projekt weniger als 100.000 Fetches pro Tag macht</strong>, nein. Spark funktioniert weiter wie
          bisher, Blaze ebenso.
        </li>
        <li>
          <strong>Wenn es mehr macht oder nah dran ist</strong>, verschafft Ihnen ein Upgrade vor dem 15. November zwei
          Monate, Dezember und Januar, um die Fetches zu senken, bevor etwas abgerechnet wird. Die Alternative mit Spark
          ist die Drosselung, und die ist für die meisten Apps schlimmer als ein paar Dollar.
        </li>
        <li>
          Blaze verknüpft das Projekt mit einem Cloud-Billing-Konto und hat keine Ausgabenobergrenze. Andere Produkte
          behalten ihre kostenlose Nutzung, und Sie zahlen nur, was darüber hinausgeht. Richten Sie beim Upgrade eine
          Budgetbenachrichtigung ein (
          <a href="#alerts">siehe unten</a>).
        </li>
      </ul>

      <h3 id="throttling">Was Drosselung bei Spark bedeutet</h3>

      <p>
        Der erste Tag, an dem ein Spark-Projekt 100.000 Fetches überschreitet, startet eine Kulanzfrist von 30 Tagen, in
        der jeder Fetch noch bedient wird. Der Countdown pausiert nicht und beginnt nicht von vorn, wenn die Nutzung
        zwischendurch wieder unter die Grenze fällt. Ab Tag 31 werden alle Fetches nach dem 100.000. eines Tages
        abgelehnt. Die App läuft weiter, aber ein Gerät, dessen Fetch abgelehnt wird, bleibt bei den Werten, die es schon
        hat, oder bei seinen In-App-Standardwerten: Ein Rollout, ein A/B-Test oder ein Kill Switch erreicht es nicht.
        Projektadministratoren bekommen E-Mails und ein Banner in der Console, wenn sich die Nutzung dem Limit nähert.
        Eine Warnung im Posteingang ist also der Moment, genauer hinzusehen.
      </p>

      <h2 id="count">Ihre Fetches zählen</h2>

      <p>Ein Fetch ist eine Anfrage, die den Remote-Config-Server erreicht:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Zählt</th>
              <th>Zählt nicht</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>fetch()</code> und <code>fetchAndActivate()</code>, wenn sie an den Server gehen
              </td>
              <td>
                Dieselben Aufrufe innerhalb des minimalen Fetch-Intervalls, die das SDK auf dem Gerät beantwortet
              </td>
            </tr>
            <tr>
              <td>Der Download nach einem Echtzeit-Update</td>
              <td>Das Offenhalten der Echtzeitverbindung</td>
            </tr>
            <tr>
              <td>Das Lesen der Vorlage über die REST-API oder ein Admin SDK, serverseitiges Remote Config eingeschlossen</td>
              <td>
                <code>activate()</code>, <code>getString()</code> und jedes andere Lesen von Werten auf dem Gerät
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Aufrufe, die andere Firebase-Produkte intern machen, zählen ebenfalls nicht. So sehen Sie, wie viele Fetches
        Ihr Projekt macht:
      </p>

      <ul>
        <li>
          <strong>Firebase Console</strong>:{' '}
          <a href={USAGE_URL} target="_blank" rel="noreferrer">Nutzung und Abrechnung (Usage and billing)</a>, Abschnitt
          Remote Config. Bei Spark zeigt die Karte zum Kontingentfortschritt die Fetches des Tages im Verhältnis zu
          100.000. Bei Blaze teilt ein Balkendiagramm jeden Tag auf die Preisstufen auf.
        </li>
        <li>
          <strong>Google Cloud Console</strong>: IAM &amp; Verwaltung &gt; Kontingente und Systemlimits (IAM &amp; Admin
          &gt; Quotas &amp; System Limits), gefiltert nach{' '}
          <code>firebaseremoteconfig.googleapis.com</code>, in beiden Tarifen. Bei Blaze zeigen die Cloud-Billing-Berichte
          die Kosten unter der SKU <em>Fetch Requests</em>: <code>37B1-4623-6F54</code> für Projekte,
          die am oder nach dem 1. September 2026 erstellt wurden, <code>598C-0184-404A</code> für ältere.
        </li>
      </ul>

      <p>
        Teilen Sie dann die Fetches eines typischen Tages durch die aktiven Nutzer dieses Tages in Analytics. Mit dem
        Standardintervall von 12 Stunden und ohne Echtzeit-Listener kommt ein Gerät auf höchstens etwa zwei Fetches pro
        Tag, das Ergebnis liegt also bei 2 oder darunter, etwas höher, wenn viele Nutzer die App auf mehreren Geräten
        haben oder Ihre Website aus mehreren Browsern besuchen. Liegt es deutlich über 2, umgeht etwas in Ihrem Code das
        Intervall, und der{' '}
        <a href="#reduce">Abschnitt über zusätzliche Fetches</a> zeigt, wo Sie suchen müssen.
      </p>

      <h2 id="estimate">Was Ihre App zahlen wird</h2>

      <p>
        Die täglichen Fetches sind die täglich aktiven Nutzer mal die Fetches pro Nutzer und Tag. Geben Sie Ihre eigenen
        Zahlen ein oder die, die Sie nach einem Launch erwarten:
      </p>

      <FetchCalculator lang="de" />

      <p>Einige Größenordnungen, mit Blaze, für einen Monat aus 30 gleichen Tagen:</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Täglich aktive Nutzer</th>
              <th>Fetches pro Nutzer</th>
              <th>Fetches pro Tag</th>
              <th>Ein Monat mit Blaze</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map(([users, perUser]) => (
              <tr key={`${users}-${perUser}`}>
                <td className="tabular-nums">{count.format(users)}</td>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(users * perUser)}</td>
                <td className="tabular-nums">{dollars.format(dailyCost(users * perUser) * 30)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Bei einer Million täglicher Nutzer spart der Schritt von 10 Fetches pro Nutzer auf 2 etwa 1.440 $ im Monat.
        Umgekehrt gerechnet: So viele tägliche Nutzer passen in die kostenlosen 100.000:
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Fetches pro Nutzer und Tag</th>
              <th>Kostenlos bis etwa</th>
            </tr>
          </thead>
          <tbody>
            {FREE_UP_TO.map((perUser) => (
              <tr key={perUser}>
                <td className="tabular-nums">{perUser}</td>
                <td className="tabular-nums">{count.format(FREE_FETCHES / perUser)} täglich aktive Nutzer</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="reduce">Woher zusätzliche Fetches kommen und wie Sie sie reduzieren</h2>

      <p>
        Jede Fetch-Methode prüft zuerst das minimale Fetch-Intervall. Innerhalb davon gibt das SDK die Werte zurück, die
        es schon hat, und es wird keine Anfrage gesendet. Wie viele Fetches eine App macht, hängt also davon ab, wie
        dieses Intervall eingestellt ist, und von den wenigen Dingen, die es umgehen. Suchen Sie zuerst jede Stelle, an
        der Ihr Code es setzt oder umgeht:
      </p>

      <pre><code>{FIND_FETCH_SETTINGS}</code></pre>

      <h3 id="short-interval">1. Ein kurzes Fetch-Intervall, das in Produktion geblieben ist</h3>

      <p>
        Der Standard ist 12 Stunden auf Android, Apple-Plattformen, im Web und in Flutter. Kürzere Werte stammen aus
        Entwicklungs-Setups und aus Beispielen: Der eigene Flutter-Einstiegscode von Firebase setzt eine Stunde, „um
        häufige Aktualisierungen zu ermöglichen“, und viele Tutorials übernehmen das. Unverändert ausgeliefert, erlaubt
        eine Stunde jedem Gerät einen Fetch pro Sitzung, die eine Stunde nach dem letzten Fetch beginnt, bis zu 24-mal
        am Tag. Beschränken Sie kurze Werte auf Debug-Builds:
      </p>

      <pre><code>{KOTLIN_INTERVAL}</code></pre>
      <pre><code>{SWIFT_INTERVAL}</code></pre>
      <pre><code>{FLUTTER_INTERVAL}</code></pre>
      <pre><code>{WEB_INTERVAL}</code></pre>

      <p>
        Für Werte, die sich selten ändern, empfiehlt Firebase, noch weiter zu gehen, auf 24 oder 48 Stunden. Wenn Sie
        das Intervall verkürzt haben, damit Änderungen die Nutzer schnell erreichen, erledigen Echtzeit-Updates (
        <a href="#real-time">4</a>) das mit einem Fetch pro Änderung statt einem pro Sitzung.
      </p>

      <h3 id="fetch-zero">2. Ein fetch(0) aus einem Fix für „Remote Config wird nicht aktualisiert“</h3>

      <p>
        Eine verbreitete Antwort auf „meine neuen Werte werden nicht angezeigt“ ist, dem Fetch-Aufruf ein Intervall von
        null zu übergeben. Auf Android und Apple-Plattformen hat dieses Argument Vorrang vor den Einstellungen, sodass
        der Aufruf jedes Mal an den Server geht, egal wie das Intervall konfiguriert ist:
      </p>

      <pre><code>{FETCH_ZERO}</code></pre>

      <p>
        Entfernen Sie das Argument und lassen Sie das konfigurierte Intervall gelten. Die Werte, die ein Nutzer sieht,
        aktualisieren sich trotzdem innerhalb von 12 Stunden, oder sofort mit einem Echtzeit-Listener.
      </p>

      <h3 id="every-screen">3. Fetches bei jedem Bildschirm, jedem Resume oder jedem Aufwecken im Hintergrund</h3>

      <p>
        Ein Fetch im Setup jedes Bildschirms, in jedem <code>onResume</code>, bei jedem Mounten einer Komponente oder in{' '}
        <code>Application.onCreate</code>, das auch läuft, wenn eine Push-Nachricht oder ein Hintergrundjob die App
        aufweckt, vervielfacht, was das Intervall erlaubt. Bei 12 Stunden fällt das kaum ins Gewicht, weil die meisten
        dieser Aufrufe auf dem Gerät beantwortet werden. Bei einem kurzen Intervall oder <code>fetch(0)</code> entstehen
        genau hier die großen Zahlen. Führen Sie einen Fetch einmal aus, wenn die App im Vordergrund startet, und lesen
        Sie die Werte überall sonst mit den Gettern. Firebase nennt die im Hintergrund „Ghost Fetches“ und zählt sie zu
        den ersten Dingen, die man prüfen sollte.
      </p>

      <h3 id="real-time">4. Echtzeit-Updates und häufiges Veröffentlichen</h3>

      <p>
        Ein Echtzeit-Listener hält eine Verbindung offen, solange die App im Vordergrund ist, und die Verbindung ist
        kostenlos. Wenn Sie eine neue Version der Vorlage veröffentlichen, lädt jedes Gerät mit aktivem Listener sie
        herunter, und jeder Download ist ein Fetch, der das Intervall ignoriert. Ein Gerät, das die App später mit einer
        älteren Version öffnet, bekommt sie auf dieselbe Weise. Jede Veröffentlichung kostet also, egal was sie ändert,
        bis zu einen Fetch pro Gerät, auf dem Ihre App vor der nächsten Veröffentlichung läuft.
      </p>

      <p>
        200.000 Geräte an einem Tag mit 10 Veröffentlichungen ergeben allein durch Echtzeit bis zu 2 Millionen Fetches,
        etwa 12 $ an diesem Tag bei 0,06 $ pro 10.000. Fassen Sie Änderungen in einer Veröffentlichung zusammen statt in
        mehreren kleinen, und fügen Sie den Listener nur dort hinzu, wo eine sofortige Änderung zählt, etwa bei einem
        Kill Switch.
      </p>

      <h3 id="server">5. Die Vorlage bei jeder Serveranfrage laden</h3>

      <p>
        Serverseitiges Remote Config, noch in der Preview-Phase, lädt die ganze Vorlage mit einem Admin SDK herunter, und
        jeder Download ist ein Fetch. Ein Aufruf von <code>getServerTemplate()</code> in einem Cloud-Function- oder
        Cloud-Run-Handler erzeugt einen pro Anfrage, sodass ein viel genutzter Endpunkt allein über 100.000 pro Tag
        kommen kann. Laden Sie sie einmal pro Serverinstanz und aktualisieren Sie sie per Timer:
      </p>

      <pre><code>{SERVER_TEMPLATE}</code></pre>

      <p>
        Eine Aktualisierung alle 10 Minuten sind 144 Fetches pro Tag für jede laufende Instanz, unabhängig vom Traffic.
        Skripte und CI-Jobs, die die Vorlage über die REST-API lesen, zählen auch, wenn auch selten in nennenswertem
        Umfang.
      </p>

      <h2 id="alerts">Beim Wechsel zu Blaze eine Budgetbenachrichtigung einrichten</h2>

      <p>
        Blaze hat keine harte Obergrenze. Öffnen Sie in der Google Cloud Console <strong>Abrechnung (Billing)</strong> &gt;{' '}
        <strong>Budgets und Benachrichtigungen (Budgets &amp; alerts)</strong> und erstellen Sie ein Budget für das
        Projekt, in der Nähe dessen, was der Rechner oben ergibt. Standardmäßig schickt es Abrechnungsadministratoren bei
        50 %, 90 % und 100 % des Betrags eine E-Mail. Es stoppt keine Ausgaben. Nehmen Sie die erste E-Mail also als
        Signal, sich das Remote-Config-Diagramm auf der Seite Nutzung und Abrechnung (Usage and billing) anzusehen.
      </p>

      <h2 id="faq">Häufige Fragen</h2>

      <h3>Ist Firebase Remote Config noch kostenlos?</h3>
      <p>
        Bis 100.000 Fetches pro Tag und Projekt, mit Spark und mit Blaze. Das Lesen von Werten auf dem Gerät, A/B
        Testing, Rollouts und Personalisierung kosten nichts extra. Über 100.000 pro Tag zahlen Blaze-Projekte 0,06 $
        pro 10.000 Fetches, und Spark-Projekte werden nach einer Kulanzfrist von 30 Tagen gedrosselt.
      </p>

      <h3>Ab wann zahlen bestehende Projekte?</h3>
      <p>
        Projekte im Blaze-Tarif ab dem 1. Februar 2027. Projekte im Spark-Tarif werden nicht abgerechnet: Für sie gilt
        die Grenze von 100.000 ab dem 1. Dezember 2026, es sei denn, sie wechseln vor dem 15. November 2026 zu Blaze. In
        dem Fall beginnt die Abrechnung am 1. Februar 2027.
      </p>

      <h3>Gilt das Limit von 100.000 pro App oder pro Projekt?</h3>
      <p>Pro Projekt. Alle Apps, die in einem Firebase-Projekt registriert sind, teilen es sich.</p>

      <h3>Muss ich meinen Code ändern oder das SDK aktualisieren?</h3>
      <p>
        Nein. Gezählt wird auf den Servern von Firebase, und ein Wechsel zwischen Spark und Blaze erfordert keine
        Änderung an der App. Codeänderungen spielen nur eine Rolle, wenn Sie weniger Fetches wollen.
      </p>

      <h3>Kostet Remote Config in Echtzeit mehr?</h3>
      <p>
        Die offene Verbindung zählt nicht. Jeder Download einer neuen Vorlagenversion nach einer Veröffentlichung zählt,
        einer pro Gerät, und er ignoriert das minimale Fetch-Intervall.
      </p>

      <h3>Warum bekommen meine Nutzer die neuen Remote-Config-Werte nicht?</h3>
      <p>
        Meist liegt es am minimalen Fetch-Intervall: Ein Gerät behält seine Werte standardmäßig bis zu 12 Stunden, und
        abgerufene Werte gelten erst nach <code>activate()</code>. Seit den neuen Preisen kann ein Spark-Projekt außerdem
        gedrosselt werden, sobald es seit mehr als 30 Tagen über 100.000 Fetches pro Tag liegt. Prüfen Sie den Abschnitt
        Remote Config unter Nutzung und Abrechnung (Usage and billing), bevor Sie das Intervall verkürzen, denn das würde
        die Drosselung verschlimmern.
      </p>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <a href={PRICING_URL} target="_blank" rel="noreferrer">Preise für Remote Config</a>: Preise, Übergangstermine,
          was als Fetch zählt, wo Sie die Nutzung sehen
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/android/get-started#throttling" target="_blank" rel="noreferrer">
            Drosselung in Remote Config
          </a>{' '}
          und{' '}
          <a href="https://firebase.google.com/docs/remote-config/loading" target="_blank" rel="noreferrer">
            Ladestrategien
          </a>
          : der Standard von 12 Stunden und was ihn überschreibt
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/real-time" target="_blank" rel="noreferrer">
            Remote Config in Echtzeit
          </a>
          : wie Updates heruntergeladen werden
        </li>
        <li>
          <a href="https://firebase.google.com/docs/remote-config/server" target="_blank" rel="noreferrer">
            Serverseitiges Remote Config
          </a>
        </li>
        <li>
          <a href="https://cloud.google.com/billing/docs/how-to/budgets" target="_blank" rel="noreferrer">
            Cloud-Billing-Budgets und -Benachrichtigungen
          </a>
        </li>
      </ul>
    </>
  );
}
