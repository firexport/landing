import React from 'react';

import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { FIREBASE_JSON, INDEXED_QUERY, INDEXES_JSON, NAMED_DATABASE } from '../code';
import { Ext, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors, tables and code blocks (the code
// is the one in ../code.ts). Console controls are named in German with the English name in parentheses (the console's
// language follows the account and may be English). “Standard” is always the edition here, so a default is a
// “Voreinstellung”.

export default function Body() {
  return (
    <>
      <p className="lead">
        Die Edition, die Sie beim Anlegen einer Firestore-Datenbank wählen, Standard oder Enterprise, lässt sich später
        nicht ändern. Seit der native Modus der Enterprise-Edition im April 2026 allgemein verfügbar (GA) wurde, starten
        neue Apps besser mit Enterprise. Unter einer Bedingung: Um Indexe und den Zugriff von Clients kümmern Sie sich
        selbst.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Wählen Sie die Edition, mit der Sie seltener festsitzen.</strong> Die Grenzen von Standard lösen Sie
            nur durch eine Datenmigration; Probleme mit Enterprise löst meist ein bereitgestellter Index.{' '}
            <a className="underline underline-offset-2" href="#one-way">Warum</a>
          </li>
          <li>
            <strong>Gleicher Code, mehr Abfragen.</strong> Echtzeit-Listener, Offline-Betrieb und Sicherheitsregeln
            funktionieren wie bei Standard, und Pipeline-Abfragen bringen Suche, Aggregation und Joins dazu.{' '}
            <a className="underline underline-offset-2" href="#more-queries">Was dazukommt</a>
          </li>
          <li>
            <strong>Lesevorgänge mit Index kosten weniger.</strong> Ein Dokument bis 4 KiB per ID zu lesen kostet ein
            Sechstel von Standard. Schreibvorgänge werden mit jedem Index teurer, und Löschvorgänge kosten immer mehr.{' '}
            <a className="underline underline-offset-2" href="#pricing">Preise</a>
          </li>
          <li>
            <strong>Indexe und Zugriff liegen bei Ihnen.</strong> Eine Abfrage ohne Index liest ohne Fehlermeldung die
            ganze Sammlung, und andere können das absichtlich auslösen.{' '}
            <a className="underline underline-offset-2" href="#indexes">Was zu tun ist</a>
          </li>
        </ul>
      </div>

      <h2 id="why">Warum Enterprise die bessere Voreinstellung ist</h2>

      <h3 id="one-way">1. Kein Wechsel möglich, also dort anfangen, wo Sie seltener festsitzen</h3>

      <p>
        Die Edition wird beim Anlegen der Datenbank festgelegt und ändert sich danach nicht. Ein Wechsel bedeutet: Daten
        in eine neue Datenbank verschieben, Indexe sowie TTL- und Backup-Einstellungen neu anlegen und eine neue
        App-Version veröffentlichen, die auf die neue Datenbank zeigt (<Ext href={SRC.migrate}>Migrationsanleitung</Ext>
        ).
      </p>

      <p>
        Starten Sie deshalb auf der Seite, auf der Sie seltener festsitzen. Bei Standard stoßen Sie an fehlende
        Funktionen wie Suche, Aggregation oder Joins, die Sie nur per Migration oder Umbau umgehen. Bei Enterprise ist
        es meist ein fehlender Index, und den stellen Sie bereit, ohne Code oder Daten anzufassen.
      </p>

      <h3 id="more-queries">2. Gleicher Code, mehr Abfragen</h3>

      <p>
        Der native Modus von Enterprise nutzt dieselben Firebase SDKs und dieselben Abfragen (Core-Operationen) wie
        Standard. <code>where()</code>, <code>orderBy()</code>, <code>onSnapshot()</code>-Listener, der Offline-Cache
        und Sicherheitsregeln funktionieren unverändert, und er unterstützt den lokalen Emulator, Trigger für Cloud
        Functions (2. Generation), dieselben Regionen wie Standard und das kostenlose Kontingent des Spark-Tarifs.
        Anders ist die Sortierung: Dokumente mit gleichem Sortierwert werden nicht nach Dokument-ID geordnet. Wenn Sie
        mit Cursorn paginieren, ergänzen Sie <code>orderBy</code> deshalb um die Dokument-ID.
      </p>

      <p>Dazu kommen Pipeline-Abfragen. Was Sie bei Standard umgehen mussten, wird zu einer einzigen Abfrage.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was Sie wollen</th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Volltextsuche</th>
              <td>Mit einem externen Suchdienst (Algolia o. Ä.) synchronisieren</td>
              <td>Textsuche</td>
            </tr>
            <tr>
              <th scope="row">Orte in einem Umkreis finden</th>
              <td>Ein geohash-Feld anlegen und Bereichsabfragen stellen</td>
              <td>Geosuche</td>
            </tr>
            <tr>
              <th scope="row">Nach Textteilen oder per Regex suchen</th>
              <td>Nur Präfixabgleich</td>
              <td>
                <code>str_contains</code>, <code>regex_match</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Summen pro Gruppe, Anzahl unterschiedlicher Werte</th>
              <td>Jede Gruppe einzeln aggregieren oder Zählerdokumente pflegen</td>
              <td>
                Eine einzige <code>aggregate</code>-Stufe
              </td>
            </tr>
            <tr>
              <th scope="row">Mit einer anderen Sammlung zusammen lesen</th>
              <td>Denormalisieren oder mehrmals lesen</td>
              <td>Joins per Unterabfrage</td>
            </tr>
            <tr>
              <th scope="row">Passende Dokumente in einem Rutsch ändern oder löschen</th>
              <td>Ein Skript, das liest und in Batches schreibt</td>
              <td>
                <code>update</code>- und <code>delete</code>-Stufen
              </td>
            </tr>
            <tr>
              <th scope="row">Doppelte Werte verhindern</th>
              <td>Ein Dokument mit dem Wert als ID plus Transaktion</td>
              <td>Eindeutiger Index</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Text- und Geosuche sowie Massenänderungen und -löschungen (DML) sind seit Oktober 2026 allgemein verfügbar.
        Pipelines sind allerdings einmalige Lesevorgänge: Sie haben keine Echtzeit-Listener und keinen Offline-Betrieb,
        und Sicherheitsregeln verstehen bei Pipelines nur einfache Filter, die ein Feld mit einer Konstanten vergleichen.
        Lassen Sie Listen auf dem Bildschirm und Live-Updates bei Core-Abfragen, nutzen Sie Pipelines für Suche,
        Aggregation und Berichte, und führen Sie komplexe Pipelines auf dem Server aus (Admin SDK, Cloud Functions).
      </p>

      <h3 id="pricing">3. Lesevorgänge mit Index kosten weniger</h3>

      <p>
        Standard rechnet nach Anzahl der Dokumente ab, Enterprise nach gelesenen und geschriebenen Bytes. Das sind die{' '}
        <Ext href={SRC.pricing}>Preise</Ext> für us-central1 im November 2026.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Standard</th>
              <th>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lesen</th>
              <td>0,30 $ pro Million Dokumente</td>
              <td>1 Einheit pro 4 KiB, 0,05 $ pro Million Einheiten</td>
            </tr>
            <tr>
              <th scope="row">Schreiben</th>
              <td>0,90 $ pro Million Dokumente, Indexaktualisierung kostenlos</td>
              <td>1 Einheit pro 1 KiB, 0,26 $ pro Million Einheiten, plus 1 Einheit pro Indexeintrag</td>
            </tr>
            <tr>
              <th scope="row">Löschen</th>
              <td>0,10 $ pro Million Dokumente</td>
              <td>Schreibeinheiten (Dokument + Indexeinträge)</td>
            </tr>
            <tr>
              <th scope="row">Echtzeit-Updates</th>
              <td>Als Lesevorgänge abgerechnet, 0,30 $ pro Million</td>
              <td>1 Einheit pro 4 KiB, 0,30 $ pro Million Einheiten; gleicher Preis für Dokumente bis 4 KiB</td>
            </tr>
            <tr>
              <th scope="row">Speicher</th>
              <td>Etwa 0,15 $ pro GiB und Monat, automatische Indexe aller Felder inklusive</td>
              <td>Etwa 0,23 $ pro GiB und Monat, nur selbst angelegte Indexe</td>
            </tr>
            <tr>
              <th scope="row">Kostenlos pro Tag</th>
              <td>50.000 Lese-, 20.000 Schreib-, 20.000 Löschvorgänge</td>
              <td>50.000 Lese-, 40.000 Schreib- und 50.000 Echtzeit-Einheiten</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>Lesen</strong>: Ein Dokument bis 4 KiB per ID zu lesen kostet bei Enterprise ein Sechstel, bis 24 KiB
          gleich viel oder weniger. Abfragen zahlen zusätzlich das Lesen des Index: Mit einem Ergebnis kosten sie ein
          Drittel, mit mehr Ergebnissen nähern sie sich einem Sechstel.
        </li>
        <li>
          <strong>Schreiben</strong>: Ein neues 1-KiB-Dokument ist bei Enterprise mit bis zu 2 Indexeinträgen günstiger
          (0,78 $ pro Million) und ab 3 teurer (1,04 $). Updates, die ein indexiertes Feld ändern, kosten 2 Einheiten
          pro geändertem Eintrag und werden daher früher teurer.
        </li>
        <li>
          <strong>Löschen</strong>: Schon das kleinste Dokument kostet 1 Einheit (0,26 $), also immer mehr als bei
          Standard (0,10 $).
        </li>
      </ul>

      <p>
        Liest Ihre App viel mehr, als sie schreibt, ist Enterprise günstiger. Schreibt und löscht sie viel, rechnen Sie
        das vorher mit Ihren Dokumentgrößen und Ihrer Zahl an Indexen nach.
      </p>

      <h2 id="indexes">Der Preis: Indexe und Zugriff liegen bei Ihnen</h2>

      <p>
        Standard führt nur Abfragen aus, die ein Index bedienen kann. Jedes Feld bekommt automatisch einen Index, und
        eine Abfrage, die einen zusammengesetzten Index braucht, scheitert mit einer Fehlermeldung samt Link zum
        Anlegen. Die Kosten einer Abfrage hängen deshalb nur von der Zahl der Ergebnisse ab.
      </p>

      <p>
        Enterprise legt keine Indexe an und führt Abfragen auch ohne aus. Dafür liest es die ganze Sammlung und
        berechnet die gelesenen Bytes, und es sortiert im Speicher, was an das Speicherlimit pro Abfrage (128 MiB)
        stoßen kann. Weil keine Fehlermeldung kommt, fällt das in der Entwicklung mit ein paar Dutzend Dokumenten nicht
        auf; es zeigt sich erst, wenn die Daten wachsen.
      </p>

      <p>
        So viel kostet es, eine Abfrage, die einen Nutzer anhand seines Nutzernamens findet, eine Million Mal
        auszuführen. Die Dokumente sind 2 KiB groß; die erste Zeile ist Googles{' '}
        <Ext href={SRC.queryPricing}>Preisbeispiel</Ext>, die zweite dieselbe Rechnung mit 100.000 Dokumenten.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Sammlung</th>
              <th>Standard (automatischer Index)</th>
              <th>Enterprise (mit Index)</th>
              <th>Enterprise (ohne Index)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">100 Dokumente</th>
              <td className="tabular-nums">0,30 $</td>
              <td className="tabular-nums">0,10 $</td>
              <td className="tabular-nums">2,50 $</td>
            </tr>
            <tr>
              <th scope="row">100.000 Dokumente</th>
              <td className="tabular-nums">0,30 $</td>
              <td className="tabular-nums">0,10 $</td>
              <td className="tabular-nums">2.500 $</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Ein einziger Index macht bei derselben Abfrage einen Unterschied um das 25.000-Fache (100.000 × 2 KiB ÷ 4 KiB =
        50.000 Einheiten pro Abfrage).
      </p>

      <p>
        Diesen Unterschied können auch andere nutzen. Dürfen Clients eine Sammlung auflisten, kann jeder einen Filter auf
        ein nicht indexiertes Feld setzen und Firestore alles durchsuchen lassen, was er lesen darf. Weil nichts passt,
        hilft <code>limit</code> nicht, und Sicherheitsregeln können einen zusätzlichen Filter in einer Abfrage nicht
        verhindern. Bei Standard scheitert eine solche Abfrage einfach.
      </p>

      <h3 id="habits">Vier Gewohnheiten</h3>

      <ol>
        <li>
          <strong>Schreiben Sie den Index zusammen mit der Abfrage.</strong> Legen Sie für jede Kombination aus{' '}
          <code>where</code> und <code>orderBy</code> auf einer weiter wachsenden Sammlung einen Index in{' '}
          <code>firestore.indexes.json</code> an und stellen Sie ihn mit{' '}
          <code>firebase deploy --only firestore:indexes</code> bereit. Das gilt auch für die Einzelfeldindexe, die
          Standard automatisch angelegt hat. Lesevorgänge per Dokument-ID brauchen keinen Index. Das ist der Index für{' '}
          <code>{INDEXED_QUERY}</code>:
          <pre>
            <code>{INDEXES_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Prüfen Sie vor dem Release mit Query Explain.</strong> Führen Sie in der Firebase Console dieselbe
          Abfrage im Abfrageeditor (Query Editor) auf dem Tab „Daten“ (Data) von Firestore aus und öffnen Sie den Tab
          Query Explain. Steht ganz unten im Ausführungsbaum <code>TableScan</code>, wurde die ganze Sammlung ohne Index
          gelesen.
        </li>
        <li>
          <strong>Begrenzen Sie den Client-Zugriff.</strong> Erzwingen Sie <Ext href={SRC.appCheck}>App Check</Ext>, um
          Anfragen abzuweisen, die nicht aus Ihrer App kommen, und binden Sie Listen-Lesevorgänge per Sicherheitsregel an
          eine Gleichheit auf einem indexierten Feld, etwa <code>resource.data.ownerId == request.auth.uid</code>. Dann
          bleibt ein Scan, falls ihn jemand auslöst, auf die Dokumente dieses Nutzers beschränkt.
        </li>
        <li>
          <strong>Aktivieren Sie Query Insights und Budgetbenachrichtigungen.</strong> Query Insights zeigt Ihre häufigen
          Abfragen und ihre Leistung und damit, wo ein Index fehlt. Im Blaze-Tarif richten Sie außerdem eine
          Budgetbenachrichtigung in Cloud Billing ein.
        </li>
      </ol>

      <p>
        Wie Sie fehlende Indizes im Betrieb finden und einem KI-Agenten übergeben, steht in der <Link href={guidePath('firestore-enterprise-indexes')}>Anleitung zur Indexverwaltung in Firestore Enterprise</Link>.
      </p>

      <h2 id="setup">Mit Enterprise starten</h2>

      <p>
        Öffnen Sie in der Firebase Console Firestore, klicken Sie auf „Datenbank erstellen“ (Create database), wählen
        Sie Enterprise und den nativen Modus (Native mode) und legen Sie ID und Standort fest. Lassen Sie
        Echtzeit-Updates (Realtime Updates) eingeschaltet, so ist es voreingestellt. Sie lassen sich später mit{' '}
        <Ext href={SRC.gcloudUpdate}>gcloud</Ext> ändern, aber solange sie ausgeschaltet sind, kann die Datenbank keine
        Listener bedienen. Danach unterscheiden sich drei Dinge von Standard.
      </p>

      <ol>
        <li>
          <strong>Übergeben Sie die Datenbank-ID im Code.</strong> Eine Enterprise-Datenbank ist eine Datenbank, die
          Sie selbst benennen; <code>(default)</code> gibt es nur bei Standard. Die SDKs verbinden sich mit{' '}
          <code>(default)</code>, solange Sie nichts anderes angeben.
          <pre>
            <code>{NAMED_DATABASE}</code>
          </pre>
        </li>
        <li>
          <strong>Tragen Sie Datenbank und Edition in firebase.json ein.</strong> Dann werden Regeln und Indexe in dieser
          Datenbank bereitgestellt, und der Emulator startet als Enterprise. Legen Sie die Datenbank zuerst in der
          Console an. Gibt es die eingetragene Datenbank nicht, legt <code>firebase deploy</code> sie an, und Firebase
          CLI 15.12 erstellt sie dann im MongoDB-kompatiblen Modus, den die Firebase SDKs nicht nutzen können.
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>Das kostenlose Kontingent erhält nur die zuerst angelegte Datenbank.</strong> Hat das Projekt eine
          ungenutzte Standard-Datenbank, löschen Sie sie, bevor Sie die Enterprise-Datenbank anlegen, damit das
          Kontingent an Enterprise geht.
        </li>
      </ol>

      <h2 id="standard">Wann Standard weiterhin besser ist</h2>

      <ul>
        <li>
          <strong>Apps, die schon auf Standard laufen.</strong> Migrieren Sie erst, wenn Sie Pipelines wirklich
          brauchen.
        </li>
        <li>
          <strong>Projekte, in denen sich niemand um Abfragen und Indexe kümmert.</strong> Dass Standard Abfragen ohne
          Index gar nicht ausführt, ist Ihr Sicherheitsnetz.
        </li>
        <li>
          <strong>Apps, deren Clients große öffentliche Sammlungen direkt lesen.</strong> Bei öffentlichen Listen, die
          Regeln nicht eingrenzen können, kann jeder einen vollständigen Scan auslösen.
        </li>
        <li>
          <strong>Apps, die viel schreiben und löschen oder vor allem große Dokumente lesen.</strong> Jenseits der
          Schwellen oben ist Standard günstiger.
        </li>
        <li>
          <strong>
            Wenn Sie Tools brauchen, die die <code>(default)</code>-Datenbank oder Cloud Functions der 1. Generation
            voraussetzen.
          </strong>{' '}
          Enterprise-Datenbanken haben einen eigenen Namen, und Trigger der 1. Generation unterstützen sie nicht.
        </li>
      </ul>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.editions}>Firestore-Editionen</Ext>,{' '}
          <Ext href={SRC.compare}>Editionen im nativen Modus im Vergleich</Ext>,{' '}
          <Ext href={SRC.overview}>Überblick über den nativen Modus von Enterprise</Ext>: Unterschiede bei Funktionen,
          Indexen, Sortierung und Scans
        </li>
        <li>
          <Ext href={SRC.pricing}>Enterprise-Preise</Ext>, <Ext href={SRC.queryPricing}>Preisbeispiele für Abfragen</Ext>
          , <Ext href={SRC.writePricing}>Preisbeispiele für Schreib- und Löschvorgänge</Ext>,{' '}
          <Ext href={SRC.firebasePricing}>Firebase-Preise</Ext>: Preise und kostenloses Kontingent
        </li>
        <li>
          <Ext href={SRC.migrate}>Von Standard zu Enterprise migrieren</Ext>,{' '}
          <Ext href={SRC.releaseNotes}>Firestore-Versionshinweise</Ext>
        </li>
        <li>
          <Ext href={SRC.quickstart}>Erste Schritte mit Enterprise</Ext>,{' '}
          <Ext href={SRC.databases}>Datenbanken verwalten</Ext>,{' '}
          <Ext href={SRC.restDatabases}>Datenbankeinstellungen (REST)</Ext>,{' '}
          <Ext href={SRC.gcloudUpdate}>Datenbankeinstellungen ändern (gcloud)</Ext>,{' '}
          <Ext href={SRC.locations}>Standorte</Ext>, <Ext href={SRC.quotas}>Kontingente und kostenlose Nutzung</Ext>
        </li>
        <li>
          <Ext href={SRC.indexes}>Enterprise-Indexe</Ext>, <Ext href={SRC.indexesJson}>JSON-Format für Indexe</Ext>,{' '}
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.insights}>Query Insights</Ext>
        </li>
        <li>
          <Ext href={SRC.pipelineRules}>Sicherheitsregeln für Pipelines</Ext>, <Ext href={SRC.appCheck}>App Check</Ext>
          , <Ext href={SRC.functions}>Cloud Functions-Trigger</Ext>, <Ext href={SRC.emulator}>Emulator</Ext>
        </li>
      </ul>
    </>
  );
}
