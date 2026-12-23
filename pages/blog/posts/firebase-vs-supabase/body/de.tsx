import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// German. The same article as ko.tsx (the original), with the same sections, anchors and tables. The numbers and the
// arithmetic behind them are in ko.tsx's header comment. Unlike ko.tsx, it leaves out the note on Seoul's Firestore
// prices.

export default function Body() {
  return (
    <>
      <p className="lead">
        Im November 2026, kurz vor 2027, ist Supabase für neue Web- und KI-Projekte die erste Wahl. Das
        Datenbank-Ranking einer Entwicklerumfrage, die npm-Downloads und die voreingestellten Backends der
        KI-App-Builder deuten alle auf Supabase. Trotzdem ist Firebase ziemlich gut. SQL und Suche, die als Schwächen
        galten, sind 2025 und 2026 mit SQL Connect und der Enterprise-Edition von Firestore dazugekommen, und für mobile
        Apps und kleine Projekte passt Firebase weiterhin besser.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">Kurz gesagt</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>Bei neuen Projekten liegt Supabase im Trend.</strong> Im Datenbank-Ranking der Stack-Overflow-Umfrage
            2026 steht es mit 7,7 % vor Firestore (4,8 %), und bei den npm-Downloads hat es Firebase binnen eines Jahres
            überholt und kommt jetzt auf das 1,8-Fache.{' '}
            <a className="underline underline-offset-2" href="#popular">Belege</a>
          </li>
          <li>
            <strong>Als Gesamtplattform ist Firebase weiterhin größer.</strong> In der Kategorie Cloud-Entwicklung
            derselben Umfrage steht es 11,1 % zu 6,9 % für Firebase, und 77 % der Android-Apps bei Google Play enthalten
            ein Firebase SDK. <a className="underline underline-offset-2" href="#installed">Belege</a>
          </li>
          <li>
            <strong>Trotzdem ist Firebase ziemlich gut.</strong> SQL (SQL Connect) sowie Suche und Joins (Firestore
            Enterprise) sind dazugekommen, und Push, Crash-Reports, Analytics und Offline-Sync bilden ein Paket, das
            Supabase nicht bietet. Kleine Projekte laufen lange im kostenlosen Tarif, der nie pausiert.{' '}
            <a className="underline underline-offset-2" href="#firebase">Warum</a>
          </li>
          <li>
            <strong>Beim Preis entscheidet die Größe.</strong> Kleine Apps kosten bei Firebase fast 0 $, bei vielen
            Lesevorgängen ist Supabase günstiger. <a className="underline underline-offset-2" href="#pricing">Rechnung</a>
          </li>
          <li>
            <strong>Bei relationalen Daten, Portabilität und Kostenobergrenzen ist Supabase besser.</strong>{' '}
            <a className="underline underline-offset-2" href="#choose">Wann was</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">Supabase liegt im Trend</h2>

      <p>Die meisten Kennzahlen, die zeigen, was neue Projekte wählen, sprechen für Supabase.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Kennzahl</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: im vergangenen Jahr häufig genutzte Datenbanken
              </th>
              <td className="tabular-nums">7,7 %</td>
              <td className="tabular-nums">Firestore 4,8 %, Realtime Database 4,2 %</td>
            </tr>
            <tr>
              <th scope="row">Dieselbe Frage: nur Entwickler mit 1–5 Jahren Erfahrung</th>
              <td className="tabular-nums">12,4 %</td>
              <td className="tabular-nums">Firestore 6,8 %</td>
            </tr>
            <tr>
              <th scope="row">Dieselbe Frage: Anteil der Nutzer, die dabeibleiben wollen</th>
              <td className="tabular-nums">41,3 %</td>
              <td className="tabular-nums">Firestore 34,0 %, Realtime Database 38,7 %</td>
            </tr>
            <tr>
              <th scope="row">Dieselbe Frage: Anteil, der es nächstes Jahr nutzen will</th>
              <td className="tabular-nums">5,8 %</td>
              <td className="tabular-nums">Firestore 2,8 %, Realtime Database 3,0 %</td>
            </tr>
            <tr>
              <th scope="row">npm-Downloads pro Monat, Client- und Server-SDK zusammen (November 2025 → Oktober 2026)</th>
              <td className="tabular-nums">25,8 Mio. → 162,4 Mio.</td>
              <td className="tabular-nums">28,2 Mio. → 92,4 Mio.</td>
            </tr>
            <tr>
              <th scope="row">Größe laut Unternehmen</th>
              <td>
                Fast 10 Millionen Entwickler, über 60 % der neuen Datenbanken von KI-Tools angelegt, Bewertung von 10
                Mrd. $ vor der Finanzierungsrunde (Juni 2026)
              </td>
              <td>Seit „3 Millionen Apps pro Monat“ (2021) keine neuen Zahlen</td>
            </tr>
            <tr>
              <th scope="row">KI-App-Builder</th>
              <td>
                Das voreingestellte Backend von Lovable und Bolt basiert auf Supabase, auch v0 führt es als Integration
              </td>
              <td>
                Google AI Studio bindet Firestore und Auth an (März 2026). Keine Datenbankintegration bei Lovable, Bolt
                und v0
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">Als Gesamtplattform ist Firebase weiterhin größer</h3>

      <p>
        Fragt man nicht nur nach der Datenbank, sondern nach der Plattform samt Authentifizierung, Push und Hosting,
        nutzen mehr Menschen Firebase.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Kennzahl</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: im vergangenen Jahr häufig genutzte
                Cloud-Entwicklungstools
              </th>
              <td className="tabular-nums">6,9 %</td>
              <td className="tabular-nums">11,1 %</td>
            </tr>
            <tr>
              <th scope="row">Dieselbe Frage: Anteil der Nutzer, die dabeibleiben wollen</th>
              <td className="tabular-nums">45,2 %</td>
              <td className="tabular-nums">38,6 %</td>
            </tr>
            <tr>
              <th scope="row">Dieselbe Frage: Anteil, der es nächstes Jahr nutzen will</th>
              <td className="tabular-nums">5,4 %</td>
              <td className="tabular-nums">6,3 %</td>
            </tr>
            <tr>
              <th scope="row">Anteil der Android-Apps bei Google Play mit dem SDK (AppBrain)</th>
              <td>Keine Daten</td>
              <td className="tabular-nums">76,7 %</td>
            </tr>
            <tr>
              <th scope="row">Downloads des Flutter-Pakets in 30 Tagen (pub.dev)</th>
              <td className="tabular-nums">1,31 Mio. (supabase_flutter)</td>
              <td className="tabular-nums">5,9 Mio. (Basispaket firebase_core). Firestore allein: 1,65 Mio.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Die Zahlen sind mit Vorsicht zu genießen. Die npm-Downloads sind insgesamt aufgebläht: Auch react hat sich im
        selben Zeitraum etwa vervierfacht (vermutlich durch Installationen in CI und durch KI-Agenten). Viele
        Supabase-Datenbanken haben Builder wie Lovable für ihre Nutzer angelegt, und AppBrain zählt jede App mit
        irgendeinem Firebase SDK; das ist also nicht der Anteil der Apps, die Firestore nutzen. Die Datenbankfrage der
        Umfrage 2026 beantworteten 12.061 Personen, weniger als halb so viele wie 2025. Die Richtung ist trotzdem klar:
        Bei neuen Web- und KI-Projekten denkt man zuerst an Supabase, während bestehende Apps, vor allem mobile,
        häufiger auf Firebase laufen.
      </p>

      <h2 id="firebase">Warum Firebase trotzdem ziemlich gut ist</h2>

      <h3 id="caught-up">1. Die bekannten Lücken sind geschlossen</h3>

      <p>Viele Firebase-Schwächen, die in Vergleichsartikeln stehen, treffen im November 2026 nicht mehr zu.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was oft gesagt wird</th>
              <th>Heute</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase hat kein SQL</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext> (früher Data Connect) bindet ein verwaltetes PostgreSQL
                (Cloud SQL) an. Mit der Umbenennung im April 2026 kamen selbst geschriebenes SQL, Echtzeit-Updates und
                ein Offline-Cache dazu. Ohne Kreditkarte können Sie es 90 Tage testen, danach ab 9,37 $ im Monat.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore kann keine Suche und keine Joins</th>
              <td>
                Mit den <Ext href={SRC.pipelines}>Pipeline-Abfragen</Ext> der Enterprise-Edition sind Joins per
                Unterabfrage (April 2026) sowie Text- und Geosuche und bedingte Massenänderungen und -löschungen (Oktober
                2026) allgemein verfügbar.
              </td>
            </tr>
            <tr>
              <th scope="row">Aggregieren geht nicht</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum, average</Ext> gehen auch mit Standard, Aggregation pro Gruppe mit
                Enterprise-Pipelines.
              </td>
            </tr>
            <tr>
              <th scope="row">Vektorsuche gibt es nur mit pgvector</th>
              <td>
                Die <Ext href={SRC.vectorSearch}>Vektorsuche (KNN)</Ext> von Firestore ist seit September 2024 allgemein
                verfügbar.
              </td>
            </tr>
            <tr>
              <th scope="row">Man ist an die eigene API von Firestore gebunden</th>
              <td>
                Enterprise-Datenbanken, die Sie im <Ext href={SRC.mongoCompat}>MongoDB-kompatiblen Modus</Ext> (GA seit
                August 2025) anlegen, bedienen Sie mit MongoDB-Treibern und -Tools. Bestehende Firestore-Apps lassen
                sich damit nicht nachrüsten.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Pipeline-Abfragen unterstützen allerdings weder Echtzeit-Listener noch Offline-Betrieb und funktionieren nur in
        der Enterprise-Edition. Die Edition lässt sich später nicht ändern; lesen Sie bei einer neuen Datenbank deshalb
        zuerst den Artikel <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise vs. Standard</PostLink>
        .
      </p>

      <h3 id="mobile">2. Alles, was eine mobile App braucht, in einem Paket</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Was Sie brauchen</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Push-Benachrichtigungen</th>
              <td>Cloud Messaging (FCM), kostenlos</td>
              <td>
                Fehlt. Auch die <Ext href={SRC.supabasePush}>offizielle Anleitung</Ext> sendet über FCM oder Expo
              </td>
            </tr>
            <tr>
              <th scope="row">Crash-Reports</th>
              <td>Crashlytics, für mobile Apps kostenlos</td>
              <td>Fehlt</td>
            </tr>
            <tr>
              <th scope="row">App-Analyse, A/B-Tests</th>
              <td>Analytics, A/B Testing, kostenlos</td>
              <td>Fehlt</td>
            </tr>
            <tr>
              <th scope="row">Remote-Konfiguration</th>
              <td>
                Remote Config, bis 100.000 Fetches pro Tag kostenlos (
                <PostLink slug="firebase-remote-config-pricing">Preise</PostLink>)
              </td>
              <td>Fehlt</td>
            </tr>
            <tr>
              <th scope="row">Testbuilds verteilen</th>
              <td>App Distribution, kostenlos</td>
              <td>Fehlt</td>
            </tr>
            <tr>
              <th scope="row">Offline-Sync</th>
              <td>
                Im Firestore SDK <Ext href={SRC.offline}>eingebaut</Ext> (bei Android und Apple von Haus aus aktiv)
              </td>
              <td>
                Fehlt. Man bindet Partner-Tools wie <Ext href={SRC.supabaseOffline}>PowerSync</Ext> an
              </td>
            </tr>
            <tr>
              <th scope="row">Offizielle Client-SDKs</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python (Beta), C#. Kotlin pflegt die Community</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Auch mit einem Supabase-Backend laufen Push-Nachrichten laut offizieller Anleitung über FCM oder Expo, und für
        Crash-Reports und App-Analyse binden Sie Firebase oder einen anderen Dienst separat an. Selbst Supabase erkennt
        auf seiner <Ext href={SRC.supabaseVsFirebase}>eigenen Vergleichsseite</Ext> den Offline-Support und die
        ausgereiften SDKs von Firebase an.
      </p>

      <h3 id="free">3. Kleine Projekte bleiben lange kostenlos</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase (Spark)</th>
              <th>Supabase (Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Pausiert bei Inaktivität?</th>
              <td>Nein</td>
              <td>
                Wird nach 7 Tagen mit wenig Aktivität <Ext href={SRC.supabasePausing}>pausiert</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">Kostenlose Projekte</th>
              <td>
                Pro Konto <Ext href={SRC.projectQuota}>meist 5–10</Ext>, jedes mit eigenem kostenlosen Kontingent
              </td>
              <td>2 aktive</td>
            </tr>
            <tr>
              <th scope="row">Datenbank</th>
              <td>Firestore (Standard): 1 GiB, 50.000 Lese- und 20.000 Schreibvorgänge pro Tag</td>
              <td>Postgres 500 MB</td>
            </tr>
            <tr>
              <th scope="row">Authentifizierung</th>
              <td>
                Außer der Telefonanmeldung fast alles{' '}
                <Ext href={SRC.noCostProducts}>unabhängig von der Nutzerzahl kostenlos</Ext>. MFA und SAML brauchen
                Identity Platform, bei Spark begrenzt auf <Ext href={SRC.authLimits}>3.000 Nutzer pro Tag</Ext>
              </td>
              <td>
                50.000 MAU, <Ext href={SRC.supabaseTotp}>TOTP-MFA</Ext> inklusive. Der eingebaute Mailversand erreicht
                nur Teammitglieder und schafft höchstens <Ext href={SRC.supabaseSmtp}>2 E-Mails pro Stunde</Ext>, also
                ist ein externer SMTP-Server nötig
              </td>
            </tr>
            <tr>
              <th scope="row">Dateispeicher</th>
              <td>
                Fehlt (<Ext href={SRC.storageOnBlaze}>seit Februar 2026</Ext> nur mit Blaze)
              </td>
              <td>1 GB</td>
            </tr>
            <tr>
              <th scope="row">Serverfunktionen</th>
              <td>Fehlen (Blaze nötig)</td>
              <td>500.000 Aufrufe pro Monat</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Wechseln Sie für Dateispeicher oder Functions zu Blaze, zahlen Sie keine monatliche Grundgebühr, und das
        kostenlose Kontingent bleibt. Sie müssen allerdings ein Rechnungskonto verknüpfen, und Firestore hat keine
        Obergrenze, bei der es stoppt. Der kostenpflichtige Tarif von Supabase (Pro) beginnt bei 25 $ im Monat.
      </p>

      <h2 id="supabase">Wo Supabase klar besser ist</h2>

      <ul>
        <li>
          <strong>Relationale Daten.</strong> Es ist echtes Postgres: Fremdschlüssel-Constraints, SQL-Joins und{' '}
          <Ext href={SRC.supabaseExtensions}>über 50 Erweiterungen</Ext> (darunter pgvector) nutzen Sie in einer
          Datenbank. Bei Firebase müssen Sie SQL Connect zusätzlich anbinden, und dann sind Ihre Daten auf Firestore und
          Postgres verteilt.
        </li>
        <li>
          <strong>Der Ausstieg ist leicht.</strong> Die Plattform ist Open Source (Apache-2.0), Sie können sie also mit
          Docker <Ext href={SRC.selfHosting}>selbst betreiben</Ext> und nehmen Ihre Daten als Standard-Postgres mit.
          Firebase lässt sich nicht selbst hosten (der <Ext href={SRC.emulator}>Emulator</Ext> ist nicht für den
          Produktivbetrieb gedacht), und der <Ext href={SRC.firestoreExport}>verwaltete Export</Ext> von Firestore
          funktioniert nur mit Blaze und liefert LevelDB statt JSON.
        </li>
        <li>
          <strong>Kosten lassen sich deckeln.</strong> Im Pro-Tarif ist das{' '}
          <Ext href={SRC.supabaseSpendCap}>Ausgabenlimit (Spend Cap)</Ext> von Haus aus aktiv und blockiert Nutzung über
          die enthaltenen Kontingente hinaus. Belegt die Datenbank aber mehr als etwa 7 GB (90 % von 8 GB), wächst der
          Speicher erst, wenn Sie <Ext href={SRC.supabaseDiskSize}>dieses Limit abschalten</Ext>. Die
          Budgetbenachrichtigungen von Firebase stoppen Firestore nicht, und die 2026 eingeführten{' '}
          <Ext href={SRC.firebaseSpendCaps}>Ausgabenlimits</Ext> greifen nur bei einigen Diensten wie Cloud Functions,
          App Hosting und AI Logic.
        </li>
        <li>
          <strong>KI-Builder und Postgres-Tools lassen sich direkt nutzen.</strong> Bei Lovable und Bolt ist Supabase
          voreingestellt, und Sie nutzen <Ext href={SRC.branching}>Branching</Ext>, das pro PR eine eigene Datenbank
          startet, sowie ORMs und Migrationstools für Postgres ohne Umweg.
        </li>
      </ul>

      <h2 id="pricing">Preise: Kleine Apps mit Firebase, leselastige mit Supabase</h2>

      <p>
        Beide rechnen unterschiedlich ab. Bei Firebase zahlen Sie für jedes gelesene und geschriebene Dokument, bei
        Supabase 25 $ im Monat (Pro) plus den Preis der Compute-Größe (Servergröße), die Sie pro Projekt wählen. So
        sieht dieselbe App in beiden Modellen aus.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>App (pro Monat)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Nebenprojekt: 1.000 MAU, 20.000 Lesevorgänge pro Tag, 0,8 GB Daten</th>
              <td className="tabular-nums">0 $</td>
              <td className="tabular-nums">25 $ (Pro, da über 500 MB). Bis 500 MB und bei wöchentlicher Nutzung 0 $</td>
            </tr>
            <tr>
              <th scope="row">
                Im Wachstum: 50.000 MAU, pro Tag 2 Mio. Lese- und 500.000 Schreibvorgänge, 20 GB Daten, 200 GB
                Datentransfer
              </th>
              <td className="tabular-nums">Etwa 56 $</td>
              <td className="tabular-nums">Etwa 32 $ (Small) bis 77 $ (Medium)</td>
            </tr>
            <tr>
              <th scope="row">Leselastig: wie oben, aber 10 Mio. Lesevorgänge pro Tag und 1 TB Datentransfer</th>
              <td className="tabular-nums">Etwa 224 $</td>
              <td className="tabular-nums">Etwa 145 $ (Medium) bis 195 $ (Large)</td>
            </tr>
            <tr>
              <th scope="row">Nur Authentifizierung: 500.000 MAU</th>
              <td className="tabular-nums">0 $. Mit Identity Platform für MFA 2.115 $</td>
              <td className="tabular-nums">
                1.300 $ (über die 100.000 in Pro enthaltenen Nutzer hinaus, TOTP-MFA inklusive)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Für Firebase gelten die Preise von <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> in us-central1 und
        von <Ext href={SRC.identityPricing}>Identity Platform</Ext>, für Supabase der{' '}
        <Ext href={SRC.supabasePricing}>Pro-Tarif</Ext> und die <Ext href={SRC.supabaseCompute}>Compute</Ext>-Preise.
        Wir nehmen an, dass dieselben Daten an beiden Orten gleich viel Platz belegen, und lassen Dateispeicher und
        Functions weg. Firestore zählt mindestens einen Lesevorgang pro Abfrage sowie per offset übersprungene Dokumente
        und Aufrufe von <code>get()</code> und <code>exists()</code> in Sicherheitsregeln als Lesevorgänge; in der
        Praxis fallen also leicht mehr an. Der nötige Compute hängt von den Abfragen ab, deshalb stehen dort Spannen; in
        den beiden Beispielen mit 20 GB Daten ist das Ausgabenlimit von Supabase abgeschaltet.
      </p>

      <p>
        Kleine Apps sind bei Firebase fast kostenlos; mit steigenden Lesezugriffen wird Firebase mit seiner Abrechnung
        pro Dokument als Erstes teuer. Ab einigen Hunderttausend Nutzern ist Firebase für die
        Authentifizierung günstiger, solange Sie kein MFA oder SAML brauchen. Bei Supabase bestimmt die Compute-Größe
        die Kosten; messen Sie also die Last, bevor Sie wählen.
      </p>

      <h2 id="caveats">Schwächen, die Sie vor der Wahl kennen sollten</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>Produkte werden oft eingestellt.</strong> <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext> wurde im
          August 2025 abgeschaltet, und <Ext href={SRC.studioSunset}>Firebase Studio</Ext> (22. März 2027),{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext> (31. März 2027),{' '}
          <Ext href={SRC.mlSunset}>Firebase ML</Ext> (15. Juni 2027) und <Ext href={SRC.testLabSunset}>Test Lab</Ext>{' '}
          (30. September 2027) stehen vor dem Aus.
        </li>
        <li>
          <strong>Das kostenlose Angebot schrumpft.</strong> Cloud Storage gibt es seit Februar 2026 nur noch mit Blaze,
          und <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext> kostet seit September 2026 über 100.000 Fetches pro
          Tag auf Blaze Geld und wird auf Spark gedrosselt (bestehende Projekte: Spark ab Dezember 2026, Blaze ab Februar
          2027).
        </li>
        <li>
          <strong>Probleme auf Googles Seite bringen manchmal Apps zum Absturz.</strong> Am 29. September 2026 sind
          wegen einer einzigen Antwort von Google-Servern iOS-Apps, die gar kein Update veröffentlicht hatten, im
          Firebase Analytics SDK <Ext href={SRC.iosCrash}>abgestürzt</Ext>.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>In bezahlten Tarifen zahlen Sie Compute pro Projekt.</strong> Das Guthaben von 10 $ in Pro deckt eine
          Micro-Instanz (etwa 10 $ im Monat), also kostet jedes weitere Projekt etwa so viel zusätzlich, und auch die
          Zahl der Verbindungen hängt an der Compute-Größe (Micro: 60 direkte Verbindungen).
        </li>
        <li>
          <strong>Schwächere Verfügbarkeitsgarantien.</strong> Ein <Ext href={SRC.supabaseSla}>SLA</Ext> für die
          Verfügbarkeit gibt es nur im Enterprise-Tarif (99,9 %); normale Projekte laufen auf einer einzigen
          Postgres-Instanz und haben <Ext href={SRC.multigres}>kein automatisches Failover</Ext>. Am 12. Februar 2026
          fielen durch einen Konfigurationsfehler von Supabase selbst alle Dienste in der Region us-east-2 für{' '}
          <Ext href={SRC.supabaseIncident}>3 Stunden und 42 Minuten</Ext> aus. Das{' '}
          <Ext href={SRC.firestoreSla}>SLA</Ext> von Firestore liegt bei 99,999 % (Multi-Region) und 99,99 % (Region).
        </li>
        <li>
          <strong>Ein RLS-Fehler legt Daten offen.</strong> Ein <Ext href={SRC.upguard}>UpGuard-Bericht</Ext> vom
          Oktober 2026 untersuchte rund 300.000 Domains mit Spuren von Supabase und fand 16.326 Datenbanken mit Tabellen,
          die jeder lesen konnte. Das ist kein Fehler der Plattform, sondern der App-Konfiguration (bei Firebase passiert
          dasselbe mit falschen Sicherheitsregeln), und seit dem 30. Oktober 2026 gibt Supabase neue Tabellen{' '}
          <Ext href={SRC.explicitGrants}>nicht mehr automatisch für die API frei</Ext>.
        </li>
        <li>
          <strong>Vieles ist im Umbruch.</strong> Die alten Schlüssel anon und service_role sollen{' '}
          <Ext href={SRC.apiKeys}>bis Ende 2026 abgekündigt (deprecated)</Ext> werden; Code aus alten Tutorials und von
          KI geschriebener Code muss deshalb auf die neuen Schlüssel umziehen. Queues und Vault sind Alpha, Cron ist Beta
          (<Ext href={SRC.supabaseFeatures}>Funktionsliste</Ext>).
        </li>
      </ul>

      <h2 id="choose">Was wann passt</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Wahl</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mobile App, die Push, Crash-Reports und Analytics braucht</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App, die auch offline funktionieren muss</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">Nebenprojekt mit wenig Traffic, das lange kostenlos laufen soll</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App mit Hunderttausenden Nutzern oder mehr, ohne MFA</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">App mit relationalen Daten, bei der SQL, Joins und Fremdschlüssel zentral sind</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App mit sehr vielen Lesevorgängen und viel Datentransfer</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App, die mit KI-Buildern wie Lovable oder Bolt oder mit Postgres-Tools entsteht</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App, die Sie später vielleicht umziehen oder selbst hosten müssen</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">App mit wenig Daten, die unbedingt eine feste Kostenobergrenze braucht</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Sie können beide auch kombinieren. Supabase unterstützt{' '}
        <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth als Drittanbieter-Authentifizierung</Ext> offiziell, Sie
        können also Authentifizierung, Push und Crash-Reports bei Firebase lassen und nur die Daten in Supabase ablegen.
      </p>

      <h2 id="sources">Quellen</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 (Datenbanken)</Ext>,{' '}
          <Ext href={SRC.soCloud}>Cloud-Entwicklung</Ext>, <Ext href={SRC.soMethodology}>Methodik</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>, <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>
          , <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext>: Nutzung
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase Series F</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>, <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>Datenbanken in v0</Ext>,{' '}
          <Ext href={SRC.aiStudio}>Integration in Google AI Studio</Ext>: Größe und KI-Builder
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>Ankündigung von SQL Connect</Ext>,{' '}
          <Ext href={SRC.sqlConnectPricing}>Preise von SQL Connect</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>Firestore-Versionshinweise</Ext>, <Ext href={SRC.pipelines}>Pipeline</Ext>
          , <Ext href={SRC.aggregation}>Aggregation</Ext>, <Ext href={SRC.vectorSearch}>Vektorsuche</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>MongoDB-Kompatibilität</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase-Preise</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>Kostenlose Firebase-Produkte</Ext>,{' '}
          <Ext href={SRC.authLimits}>Limits von Authentication</Ext>, <Ext href={SRC.offline}>Firestore offline</Ext>,{' '}
          <Ext href={SRC.projectQuota}>Projektlimits</Ext>, <Ext href={SRC.storageOnBlaze}>Tarifänderung bei Storage</Ext>
          , <Ext href={SRC.supabasePush}>Push bei Supabase</Ext>, <Ext href={SRC.supabaseOffline}>PowerSync</Ext>,{' '}
          <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>, <Ext href={SRC.supabasePausing}>Pausierung</Ext>,{' '}
          <Ext href={SRC.supabaseTotp}>Supabase TOTP-MFA</Ext>, <Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>,{' '}
          <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore-Preise</Ext>,{' '}
          <Ext href={SRC.identityPricing}>Preise von Identity Platform</Ext>,{' '}
          <Ext href={SRC.supabasePricing}>Supabase-Preise</Ext>,{' '}
          <Ext href={SRC.supabaseCompute}>Compute und Disk</Ext>,{' '}
          <Ext href={SRC.supabaseDiskSize}>Datenbankgröße</Ext>,{' '}
          <Ext href={SRC.supabaseSpendCap}>Ausgabenlimit von Supabase</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>Ausgabenlimits von Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres-Erweiterungen</Ext>, <Ext href={SRC.selfHosting}>Self-Hosting</Ext>
          , <Ext href={SRC.branching}>Branching</Ext>, <Ext href={SRC.emulator}>Firebase-Emulator</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>Firestore-Export</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth in Supabase</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>, <Ext href={SRC.remoteConfigPricing}>Preise von Remote Config</Ext>
          , <Ext href={SRC.iosCrash}>iOS-Absturz in Analytics</Ext>: Änderungen bei Firebase
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>, <Ext href={SRC.supabaseSla}>Supabase SLA</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>, <Ext href={SRC.supabaseIncident}>Ausfall im Februar 2026</Ext>,{' '}
          <Ext href={SRC.upguard}>UpGuard-Untersuchung</Ext>,{' '}
          <Ext href={SRC.explicitGrants}>Geänderte Tabellenfreigabe</Ext>, <Ext href={SRC.apiKeys}>Neue API-Schlüssel</Ext>
          , <Ext href={SRC.supabaseFeatures}>Supabase-Funktionsliste</Ext>
        </li>
      </ul>
    </>
  );
}
