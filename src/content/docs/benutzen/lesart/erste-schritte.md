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

Ein **Projekt** ist ein Ordner mit Transkript, Aufnahme und `lesart/`; darin
nichts umbenennen.

Geöffnet wird der **Ordner**, nicht eine Datei darin: „Projekt öffnen …“
(Strg+O, am Mac ⌘O). Danach steht er unter „Zuletzt geöffnet“.

Aus losen Dateien macht „Projekt anlegen …“ einen Projektordner.
Schritt für Schritt: [Projekt öffnen und anlegen](/docs/benutzen/lesart/projekt/).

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

Lesart speichert von selbst und zeigt oben den Stand; Strg+S (am Mac ⌘S)
speichert sofort.

Strg+Z (am Mac ⌘Z) nimmt den letzten Schritt zurück.

„Kopie speichern unter …“ (Menü Datei) kopiert das Transkript ohne Aufnahme und
`lesart/`.

Mehr: [Speichern, Rückgängig, Kopie](/docs/benutzen/lesart/speichern/).

## Eine Sitzung

In einer **Sitzung** deutet eine Interpretationsgruppe gemeinsam und
verschlüsselt, **nur mit Testmaterial**. Schritt für Schritt:
[Sitzung](/docs/benutzen/lesart/sitzung/).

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

## Was Lesart wohin schreibt

- **Projektordner:** das Transkript beim Speichern, alles Weitere in `lesart/`.
- **Einstellungsordner** deines Benutzerkontos: Name, zuletzt geöffnete
  Projekte, Sitzungsserver. Kein Interviewtext.
- **Netz:** nur in einer Sitzung, verschlüsselt an den Sitzungsserver.

Beim Deinstallieren bleiben die Projektordner erhalten.
