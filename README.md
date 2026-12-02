# Anleitung zu Lesart

Quelle der Anleitung unter https://lesart-tools.github.io/docs.

## Bauen

```bash
npm install
npm run dev        # Vorschau mit Neuladen, http://localhost:4321/docs/
npm run build      # nach dist/, danach die Prüfung auf die Serveradresse
npm run preview    # dist/ ansehen
npm test           # die Prüfung selbst
```

Die Seiten liegen in `src/content/docs/`, Deutsch an der Wurzel.

Jeder Push baut die Anleitung, ein Push auf `main` veröffentlicht sie. Der Bau
scheitert, wenn eine Datei die Adresse des Sitzungsservers enthält. Die Adresse
kommt aus dem Secret `RELAY_ADDRESS`, fehlt es, scheitert der Bau. Lokal kommt
sie aus der gleichnamigen Umgebungsvariable, ohne sie wird nicht geprüft.

## Lizenz

Die Texte stehen unter [CC BY 4.0](LICENSE).
