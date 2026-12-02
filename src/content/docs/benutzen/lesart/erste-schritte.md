---
title: Lesart – Erste Schritte
sidebar:
  label: Erste Schritte
---

Lesart ist eine Testversion.

Lesart zeigt ein Interview-Transkript mit seiner Aufnahme. Darin korrigierst du
das Transkript, deutest Sequenzen und vergibst Codes, allein oder in einer
Sitzung.

## Installieren

Die Installationsdatei ist nicht signiert. Das System warnt deshalb einmal.

**Windows:** Die Datei `…-setup.exe` starten. Bei „Der Computer wurde durch
Windows geschützt“ auf „Weitere Informationen“ und „Trotzdem ausführen“ klicken.
Lesart installiert sich nur für dich und braucht kein Administratorkennwort.

**macOS:** Die `.dmg` öffnen und Lesart in „Programme“ ziehen. Meldet macOS beim
ersten Start, Lesart könne nicht überprüft werden: Systemeinstellungen →
Datenschutz & Sicherheit → „Dennoch öffnen“.

Beim ersten Start fragt Lesart nach deinem Namen. Er steht bei allem, was du
deutest. Ändern: Lesart → „Dein Name …“.

## Ein Projekt öffnen

Ein **Projekt** ist ein Ordner:

- `<name>_enriched.json`, das Transkript,
- `<name>_enriched_playback.wav`, die Aufnahme,
- `lesart/`, was du schreibst. Entsteht beim ersten Öffnen.

Geöffnet wird der **Ordner**, nicht eine Datei darin: „Projekt öffnen …“
(Strg+O, am Mac ⌘O). Danach steht er unter „Zuletzt geöffnet“.

Aus losen Dateien macht „Projekt anlegen …“ einen Projektordner.
Schritt für Schritt: [Projekt öffnen und anlegen](/docs/benutzen/lesart/projekt/).

Im Projektordner nichts umbenennen. Das Transkript nicht in einem anderen
Programm bearbeiten, solange Lesart es offen hat.

## Die Phasen

Oben im Fenster wählst du die Phase.

- **Korrigieren:** Wörter auswählen und neu tippen oder einem anderen Sprecher
  geben. „Wie korrigieren?“ erklärt alle Handgriffe. In einer Sitzung
  geschlossen. Mehr: [Korrigieren](/docs/benutzen/lesart/korrigieren/).
- **Deuten:** Über Wörter ziehen markiert eine **Sequenz**. Ihre Notiz und deine
  Lesarten schreibst du rechts in der **Werkbank**. Das Häkchen „Nebel“ über dem
  Transkript verhüllt alles nach deinem **Lesestand**, also nach dem, was du schon
  gelesen hast. Mehr: [Deuten](/docs/benutzen/lesart/deuten/).
- **Codieren:** Wörter markieren und einen **Code** geben, wie in MAXQDA. Das
  Codesystem steht rechts. „Codierungen von ‚…‘ lesen →“ zeigt alle Codierungen
  eines Codes. Mehr: [Codieren](/docs/benutzen/lesart/codieren/).
- **Überblick:** das ganze Interview mit allen Analysen, auch was im Nebel liegt.

Alt-Klick (am Mac ⌥-Klick) auf ein Wort spielt ab dort.

## Speichern

Lesart speichert von selbst, spätestens nach etwa zehn Sekunden. Oben steht der
Stand:

- „Gespeichert“, „Gesichert“: alles sicher.
- „Änderungen noch nicht geschrieben“: eine Korrektur ist noch nicht in der
  Datei. Strg+S (am Mac ⌘S) speichert sofort.
- „Nicht gespeichert“: etwas ist schiefgegangen. Der Grund steht dabei.

Strg+Z (am Mac ⌘Z) nimmt den letzten Schritt zurück.

„Kopie speichern unter …“ (Menü Datei) kopiert das Transkript mit allem, was
darin gedeutet und codiert ist. Aufnahme und `lesart/` kommen nicht mit.

Mehr: [Speichern, Rückgängig, Kopie](/docs/benutzen/lesart/speichern/).

## Eine Sitzung

In einer **Sitzung** deutet eine Interpretationsgruppe gemeinsam, jede Person in
Lesart auf ihrem eigenen Rechner. Was über das Netz geht, ist verschlüsselt. Der
Server kann es nicht lesen.

**Nur Testmaterial.** Solange der Datenschutz nicht geklärt ist, kommt kein
vertrauliches Interview in eine Sitzung.

**Starten:**

1. Lesart → „Sitzungsserver …“: Adresse und Server-Token eintragen. Beides
   bekommst du direkt.
2. Projekt öffnen, Sitzung → „Sitzung starten …“. Interpretationsgruppe wählen
   oder anlegen. „verteilt“: alle hören über ihr eigenes Gerät. „im selben Raum“:
   ein Gerät spielt für alle.
3. Lesart zeigt den **Einladungscode** (`lesart:…`). Nur auf einem vertraulichen
   Weg weitergeben. Wer ihn hat, liest alles, bis die Sitzung endet.
4. Lesart lädt Transkript, Deutung und Aufnahme hoch. Online bleiben bis
   „Alles Ende-zu-Ende verschlüsselt hochgeladen.“

**Beitreten:** „Sitzung beitreten …“ (Startseite oder Menü Sitzung), den
Einladungscode einfügen. Adresse und Token sind dafür nicht nötig. Wer das
Projekt nicht hat, bekommt es aus der Sitzung.

**Beenden:** Sitzung → „Einladungscode, verlassen, beenden …“.
„Sitzung beenden …“ beendet sie für alle, danach öffnet der Code nichts mehr.
„Sitzung verlassen“ betrifft nur dich. Nach einem Absturz bietet Lesart beim
Öffnen „Sitzung läuft noch – wieder beitreten“ an.

Schritt für Schritt: [Sitzung](/docs/benutzen/lesart/sitzung/).

## Was Lesart wohin schreibt

- **Projektordner:** das Transkript beim Speichern, alles Weitere in `lesart/`.
- **Einstellungsordner** deines Benutzerkontos: Name, zuletzt geöffnete
  Projekte, Sitzungsserver. Kein Interviewtext.
- **Netz:** nur in einer Sitzung, verschlüsselt an den Sitzungsserver.

Beim Deinstallieren bleiben die Projektordner erhalten.
