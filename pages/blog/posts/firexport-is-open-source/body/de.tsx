import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Translated from the Korean original (ko.tsx).
export default function Body() {
  return (
    <>
      <p className="lead">
        Am 23. Dezember 2026 wurde der Code von Firexport auf GitHub veröffentlicht. Die Erweiterung funktioniert wie
        bisher, und Free und Pro bleiben, wie sie sind. Neu sind zwei Dinge: Alle können den Code lesen, und Fehler,
        Ideen und Fragen haben einen öffentlichen Ort.
      </p>

      <RepositoryButton />

      <h2 id="public">Was öffentlich ist</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: die Erweiterung. Der Code aller Funktionen, Pro
          eingeschlossen, steht unter der <Ext href={SRC.license}>GPL-3.0</Ext> oder einer späteren Version.
        </li>
        <li>
          <Ext href={SRC.landing}>firexport/landing</Ext>: die Website, die Sie gerade lesen. Der Code steht unter der
          GPL, die Texte und Bilder nicht.
        </li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: die Serverfunktion, die eine Meldung erhält, wenn sich
          die Firebase Console ändert und Firexport einen Teil davon nicht mehr lesen kann.
        </li>
      </ul>

      <h2 id="check">Was Sie selbst prüfen können</h2>

      <p>
        Firexport arbeitet in der Firebase Console, direkt neben Ihren Daten. Jetzt können Sie im Code prüfen, was es
        dort tut.
      </p>

      <ul>
        <li>
          <Ext href={SRC.analytics}>Was es sendet</Ext>: alle Angaben der Nutzungsanalyse, mit dem Code, der sie
          sendet.
        </li>
        <li>
          <Ext href={SRC.architecture}>Wie es funktioniert</Ext>: was jeder Teil tut und was die Teile austauschen.
        </li>
        <li>
          <Ext href={SRC.security}>Sicherheitslücke gefunden?</Ext> Bitte melden Sie sie vertraulich, nicht in einem
          öffentlichen Issue.
        </li>
      </ul>

      <h2 id="plans">Free und Pro bleiben gleich</h2>

      <p>
        Beide Tarife haben dieselben Funktionen. Free funktioniert in einem aktiven Projekt, Pro mit einer einmaligen
        Zahlung in allen. Auch der Code, der Pro prüft, liegt im Repository. Der Kauf von Pro finanziert die Arbeit an
        Firexport.
      </p>

      <p>
        Sie können die Erweiterung auch <Ext href={SRC.build}>selbst bauen</Ext>. Ihr eigener Build heißt „Firexport
        (unofficial build)“, sendet keine Analysedaten und kontaktiert keine Server von Firexport. Er hat auch keine
        Google-Anmeldung. Funktionen, die sie brauchen, etwa Importe und der Dokumentverlauf, laufen erst, wenn Sie
        einen eigenen OAuth-Client anlegen.
      </p>

      <h2 id="feedback">Feedback kommt jetzt in die GitHub Issues</h2>

      <p>
        GitHub Issues ersetzen das Feedback-Formular. Alle können sehen, was aus einer Meldung geworden ist, und wer
        dasselbe Problem hat, kann etwas ergänzen. Sie können gern auf Deutsch schreiben.
      </p>

      <ul>
        <li><Ext href={SRC.bug}>Fehler melden</Ext></li>
        <li><Ext href={SRC.idea}>Idee vorschlagen</Ext></li>
        <li><Ext href={SRC.question}>Frage stellen</Ext></li>
      </ul>

      <p>Wenn es <Ext href={SRC.issues}>schon jemand gemeldet hat</Ext>, geben Sie ein 👍.</p>

      <p>Issues sind öffentlich. Bei Käufen oder Lizenzschlüsseln schreiben Sie an <SupportEmail />.</p>

      <h2 id="contribute">Mitmachen</h2>

      <p>
        Pull Requests sind willkommen, auch wenn sie nur eine holprige Übersetzung verbessern. In{' '}
        <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext> steht, wie es losgeht. Ein Stern für das Repository hilft
        anderen Firebase-Entwicklern, Firexport zu finden.
      </p>
    </>
  );
}
