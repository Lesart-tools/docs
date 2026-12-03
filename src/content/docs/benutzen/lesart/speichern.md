---
title: Lesart – Speichern und rückgängig machen
sidebar:
  label: Speichern, Rückgängig, Kopie
---

## Speichern

Lesart speichert von selbst, spätestens nach etwa zehn Sekunden. Oben links neben dem
Projektnamen steht der Stand:

| Stand | Bedeutet |
|---|---|
| „Gespeichert“ | Alles ist in der Datei. |
| „Gesichert“ | Alles ist gesichert und übersteht auch einen Absturz. In die Datei kommt es gleich. |
| „Änderungen noch nicht geschrieben“ | Eine Korrektur ist noch nicht in der Datei. |
| „speichert …“ | Lesart schreibt gerade. |
| „Nicht gespeichert“ | Etwas ist schiefgegangen. Der Grund steht dabei. |

Sofort speichern: „Speichern“ oben rechts, oder Datei → „Speichern“ (Strg+S, am Mac ⌘S).

Beim Schließen des Fensters und bei Lesart → „Lesart beenden“ (Strg+Q, am Mac ⌘Q)
schreibt Lesart, was noch fehlt.

<!-- Bild | Fenster: obere Leiste | Ausgang: eine Korrektur übernommen, noch nicht geschrieben | Handlung: keine | Ende: „Änderungen noch nicht geschrieben“ neben dem Projektnamen, rechts „Speichern“ -->

![Obere Leiste: neben dem Projektnamen „Änderungen noch nicht geschrieben“, rechts „Speichern“.](../../../../assets/lesart/speichern-01-noch-nicht-geschrieben.png)

## Rückgängig

| Was | Windows | macOS |
|---|---|---|
| Letzten Schritt zurücknehmen | Strg+Z | ⌘Z |
| Wiederherstellen | Strg+Umschalt+Z oder Strg+Y | ⇧⌘Z |

Was zurückgenommen wird, hängt von der Phase ab:

- **Korrigieren:** die letzte übernommene Korrektur.
- **Deuten** und **Überblick:** der letzte Schritt an Sequenzen, Notizen, Lesarten und
  Abschnitten.
- **Codieren:** der letzte Schritt an Codes und Codierungen.

Ein Schritt in Deuten wird nie in Codieren zurückgenommen, und umgekehrt. In einem
Textfeld nimmt Strg+Z (am Mac ⌘Z) nur das Getippte in diesem Feld zurück.

Manche Schritte melden sich über der Werkbank oder dem Codesystem, etwa „Sequenz
gelöscht“. „rückgängig“ in der Meldung nimmt genau diesen Schritt zurück.

Die Schritte gelten, solange das Projekt offen ist.

<!-- Bild | Fenster: rechte Spalte in Deuten | Ausgang: Sequenz gelöscht | Handlung: keine | Ende: Meldung „Sequenz gelöscht (ab Z. …).“ mit „rückgängig“ -->

![Rechte Spalte in Deuten: Meldung „Sequenz gelöscht (ab Z. 008).“ mit „rückgängig“.](../../../../assets/lesart/speichern-02-sequenz-geloescht.png)

## Kopie speichern

Datei → „Kopie speichern unter …“ (Strg+Umschalt+S, am Mac ⇧⌘S), oder oben rechts
„Kopie speichern unter …“.

Im Dialog des Systems Ort und Namen wählen und bestätigen. Vorgeschlagen ist
`<name>_enriched_kopie.json` neben dem Projektordner.

Die Kopie ist das Transkript mit allem, was darin gedeutet und codiert ist. Aufnahme und
`lesart/` kommen nicht mit. Das Projekt schreibt weiter in seine eigene Datei.

Bilder und Clips: Lesart am Mac, ⌘ steht für Strg, ⌥ für Alt, ⇧ für Umschalt. Sie zeigen das [Beispielprojekt](/docs/benutzen/lesart/beispielprojekt/) nach einer Folge des Resonator-Podcasts, CC BY 4.0.
