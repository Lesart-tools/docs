---
title: Lesart – Korrigieren
sidebar:
  label: Korrigieren
---

In **Korrigieren** stellst du das Transkript selbst richtig: Wörter, Sprecher:innen,
fehlende Rede. Am Ende werden die Zeilennummern festgelegt. Während einer Sitzung ist
Korrigieren geschlossen.

## Korrigieren öffnen

Oben im Fenster „Korrigieren“ wählen. Oder: Ansicht → „Korrigieren“ (Strg+E, am Mac
⌘E). Dieselbe Taste wechselt zurück zu Deuten oder Codieren.

Rechts steht der **Korrekturgang**: wie viele unsichere Stellen, wie viele Wörter
korrigiert. Über dem Transkript stehen die wichtigsten Tasten. „? Wie korrigieren“ (oder
die Taste ?) zeigt alle Handgriffe.

<!-- Bild | Fenster: Arbeitsplatz in Korrigieren | Ausgang: Beispielprojekt offen, Phase Korrigieren, „Wie korrigieren“ zu | Handlung: keine | Ende: Tastenzeile über dem Transkript, rechts der Korrekturgang -->

![Arbeitsplatz in Korrigieren: links das Transkript, darüber die Tastenzeile und „Wie korrigieren“; rechts der Player und der Korrekturgang mit „Nächste unsichere Stelle“ und „Korrektur abschließen“.](../../../../assets/lesart/korrigieren-01-arbeitsplatz.png)

## Hören

Diese Tasten wirken auch beim Tippen im Korrekturfeld, außer der Leertaste.

| Was | Windows | macOS |
|---|---|---|
| Abspielen, anhalten | Leertaste | Leertaste |
| Anhalten, weiterspielen (eine Sekunde zurück) | Strg+K oder F4 | ⌘K oder F4 |
| Zwei Sekunden zurück | Strg+J oder F3 | ⌘J oder F3 |
| Auswahl von vorn, sonst die Zeile | Strg+↵ | ⌘↵ |
| Tempo 0,5× · 0,75× · 1× · 1,25× · 1,5× | Strg+1 · Strg+2 · Strg+3 · Strg+4 · Strg+5 | ⌘1 · ⌘2 · ⌘3 · ⌘4 · ⌘5 |
| Ab einem Wort abspielen | Alt-Klick auf das Wort | ⌥-Klick auf das Wort |

## Unsichere Stellen

Wörter, bei denen die Spracherkennung unsicher war, sind farbig. Dazu kommen Stellen, an
denen noScribe eine zweite Stimme vermutet (`//`).

- Zur nächsten: „Nächste unsichere Stelle“ rechts, oder Strg+G (am Mac ⌘G).
- Zur vorigen: Strg+Umschalt+G (am Mac ⇧⌘G).

<!-- Bild | Fenster: Transkript in Korrigieren | Ausgang: Beispielprojekt mit farbig markierten unsicheren Wörtern, Wiedergabe angehalten | Handlung: einmal Strg+G | Ende: blauer Rahmen auf dem nächsten unsicheren Wort, über dem Transkript „… unsichere Stellen ↓“ -->

![Transkript in Korrigieren: blauer Rahmen um ein unsicheres, farbiges Wort; darüber „63 unsichere Stellen ↓“.](../../../../assets/lesart/korrigieren-02-unsichere-stelle.png)

## Wörter korrigieren

1. Wörter auswählen:
   - **Maus:** über die Wörter ziehen. Lesart wählt ganze Wörter und öffnet das Feld
     sofort.
   - **Tastatur:** ← → setzt den blauen Rahmen ein Wort weiter, ↑ ↓ eine Zeile.
     Umschalt+← und Umschalt+→ (am Mac ⇧← ⇧→) erweitern die Auswahl. ↵ öffnet das Feld.
2. Im Feld den Text richtig tippen.
3. ↵ übernimmt.

Esc im Feld setzt den Text zurück. Noch einmal Esc hebt die Auswahl auf.

Eine Auswahl endet am Sprecherwechsel. Unveränderte Wörter behalten ihre gemessenen
Zeiten. Ein leeres Feld löscht die Wörter. Lesart fragt vorher („Auswahl leeren“).

Mit „Mitlaufen“ (über dem Transkript) spielt Lesart nach ↵ am nächsten Wort weiter.

<!-- Clip | Fenster: Transkript in Korrigieren, eine Zeile mit einem falsch erkannten Wort | Ausgang: Wiedergabe läuft | Handlung: Leertaste hält an, Umschalt+→ wählt zwei Wörter, ↵ öffnet das Feld, Wort richtig tippen, ↵ | Ende: korrigiertes Wort in der Zeile, oben „Änderungen noch nicht geschrieben“ -->

<video src="/docs/lesart/korrigieren-03-woerter-korrigieren.mp4" poster="/docs/lesart/korrigieren-03-woerter-korrigieren.webp" width="1440" height="900" controls loop muted playsinline preload="none" aria-label="Clip: Wiedergabe anhalten, Wörter auswählen, im Feld richtig tippen, mit ↵ übernehmen. Oben steht danach „Änderungen noch nicht geschrieben“."></video>

## Sprecher:in ändern

1. Die Wörter auswählen, wie oben.
2. Im Feld rechts unten bei „Sprecher“ die Liste öffnen und die Sprecher:in wählen. Jeder
   Eintrag nennt seine Taste („S00 Strg+Alt+1“): Strg+Alt+1 bis Strg+Alt+9, solange der
   Cursor nicht im Textfeld steht; dort tippen die Tasten ein Zeichen. Am Mac ⌥⌘1 bis
   ⌥⌘9, auch im Textfeld.
3. Jemand, den die Spracherkennung nie erkannt hat: in derselben Liste „neue Sprecher:in
   …“, Namen eintragen, ↵.

Steht im Feld noch Text, der nicht übernommen ist, geht das nicht. Erst ↵, dann zuordnen.

<!-- Bild | Fenster: Korrekturfeld unter einer Zeile | Ausgang: Wörter ausgewählt, Feld offen | Handlung: keine | Ende: Feld mit „schließen Esc“ oben rechts, der Tastenzeile „↵ übernehmen“, „Esc schließen“ und rechts unten „Sprecher“ mit der Auswahlliste („S00 ⌥⌘1“) -->

![Korrekturfeld unter einer Zeile: der ausgewählte Text im Feld, oben rechts „schließen Esc“, darunter „↵ übernehmen“ und „Esc schließen“, rechts unten „Sprecher“ mit der Auswahlliste „S00 ⌥⌘1“.](../../../../assets/lesart/korrigieren-04-korrekturfeld.png)

## Fehlende Rede

**In einer Pause:**

1. Die Pausenzeile mit ↑ ↓ ansteuern und ↵ drücken, oder „+ Hier wurde gesprochen“
   klicken.
2. Unter „In der Pause gesprochen“ den Text tippen und die Sprecher:in wählen.
3. „einfügen“ klicken oder ↵. Das Gesprochene steht dann in der Pausenzeile selbst.

Wer vorher bis zur Stelle hört und dort anhält, legt fest, wo in der Pause es steht.
Sonst steht es in der Mitte.

**Mitten in einer Zeile:** die Wörter um die Lücke auswählen, das fehlende Wort an der
richtigen Stelle tippen, ↵. Es gehört zunächst der Stimme ringsum. Sprach jemand anderes:
nur dieses Wort auswählen und die Sprecher:in ändern.

<!-- Clip | Fenster: Transkript in Korrigieren, eine Pausenzeile | Ausgang: Pausenzeile gewählt | Handlung: ↵, „mhm“ tippen, Sprecher:in wählen, „einfügen“ | Ende: „mhm“ mit der Sprecher:in in der Pausenzeile selbst, keine neue Zeile -->

<video src="/docs/lesart/korrigieren-05-pause-einfuegen.mp4" poster="/docs/lesart/korrigieren-05-pause-einfuegen.webp" width="1440" height="900" controls loop muted playsinline preload="none" aria-label="Clip: Pausenzeile wählen, ↵, unter „In der Pause gesprochen“ „mhm“ tippen, Sprecher:in wählen, „einfügen“. Das Wort steht danach in der Pausenzeile."></video>

## Korrekturhinweise

Ein **Korrekturhinweis** sagt: Hier stimmt das Transkript nicht. Gesetzt wird er beim
Deuten, erledigt beim Korrigieren.

- **Setzen (in Deuten):** Zeile wählen, darunter „Fehler im Transkript …“, kurz
  beschreiben, „Hinweis setzen“ oder ↵.
- **Erledigen (in Korrigieren):** rechts unter „Korrekturhinweise“ steht jeder offene
  Hinweis. Ein Klick darauf springt zur Zeile. Nach dem Korrigieren „erledigt“. Stand es
  richtig da: „verworfen“.

<!-- Bild | Fenster: rechte Spalte in Korrigieren | Ausgang: ein offener Hinweis „Beispielhinweis 1“ | Handlung: keine | Ende: Liste „Korrekturhinweise (1)“ mit „erledigt“ und „verworfen“ -->

![Rechte Spalte in Korrigieren: „Korrekturhinweise (1)“ mit „Beispielhinweis 1“ und seiner Zeile, darunter „erledigt“ und „verworfen“.](../../../../assets/lesart/korrigieren-06-korrekturhinweise.png)

## Zeilennummern festlegen

Solange über dem Transkript „Zeilennummern noch nicht fest“ steht, kann TranscriptEnrich
die Zeilen neu schneiden und neu nummerieren. Wer zitiert, braucht feste Nummern. Eine
Sitzung startet nur mit festen Zeilennummern.

1. In Korrigieren rechts „Korrektur abschließen“ klicken.
2. Meldet Lesart „Zeilen erst neu berechnen lassen“, sind die Zeilen älter als die
   korrigierten Wörter. Lesart empfiehlt, zuerst in TranscriptEnrich `enrich align` und
   dann `enrich refresh` laufen zu lassen und danach abzuschließen. „Trotzdem festlegen“
   legt die Zeilen fest, wie sie sind.
3. Rechts steht danach „Zeilennummern fest.“ Ab jetzt ändert keine Korrektur eine Nummer.

„Zeilennummern freigeben …“ nimmt das Festlegen zurück.

<!-- Bild | Fenster: rechte Spalte in Korrigieren | Ausgang: „Korrektur abschließen“ geklickt | Handlung: keine | Ende: „Zeilennummern fest.“ und „Zeilennummern freigeben …“ -->

![Rechte Spalte in Korrigieren: „Zeilennummern fest.“ und der Knopf „Zeilennummern freigeben …“.](../../../../assets/lesart/korrigieren-07-zeilennummern-fest.png)

Strg+Z (am Mac ⌘Z) außerhalb des Felds nimmt die letzte Korrektur zurück. Mehr:
[Speichern und rückgängig machen](/docs/benutzen/lesart/speichern/).

Bilder und Clips: Lesart am Mac, ⌘ steht für Strg, ⌥ für Alt, ⇧ für Umschalt. Sie zeigen das [Beispielprojekt](/docs/benutzen/lesart/beispielprojekt/) nach einer Folge des Resonator-Podcasts, CC BY 4.0.
