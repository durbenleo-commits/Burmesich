# Burmesisch in 30 Tagen 🇲🇲

Persönlicher 30-Tage-Fahrplan für Burmesisch, von Level null an, mit 20 Minuten pro Tag.

**Im Browser öffnen:** https://durbenleo-commits.github.io/Burmesich/

## Lern-App

Kurze Lektionen mit Übungen, Wiederholung, Dialogen und Helfer: https://durbenleo-commits.github.io/Burmesich/app/

| Datei in `app/` | Aufgabe |
|---|---|
| `data.js` | Kursinhalt und Dialoge. Korrekturen am Burmesischen gehören hierher |
| `audio.js` | Liste der Aufnahmen mit Sprecher und Lizenz |
| `stimme.js` | Vorab erzeugte Computerstimme (VoxCPM2, Apache 2.0). Neue Wörter brauchen hier eine Sprachdatei |
| `logik.js` | Wiederholung, Serie, Freischaltung, Aufgaben (ohne Oberfläche) |
| `helfer.js` | Pyit: Ratschläge und Auftrag für Claude |
| `ton.js`, `abgleich.js`, `app.js` | Ton, Abgleich in Claude, Oberfläche |
| `sw.js` | Offline-Speicher. **Nach jeder Änderung `VERSION` erhöhen** |

Tests: `node --test tests/logik.test.js` und, mit installiertem Playwright, `node tests/e2e.js`. Entscheidungen stehen in [CHANGELOG.md](CHANGELOG.md).

## Was im Fahrplan drin ist

- **30 Tage** mit Tagesziel, 20-Minuten-Ablauf und Vokabeln (Schrift, Umschrift, Deutsch)
- **Feste Uhrzeiten:** jeden Tag eine Morgenzeit (Standard 07:00) und eine Abend-Alternative (Standard 20:30), passend zum Schichtdienst. Beide Zeiten und der Starttag lassen sich auf der Seite einstellen.
- **9 Trainer-Tage** (Tag 3, 7, 10, 14, 17, 21, 24, 28, 30): Übung direkt mit Claude, jeweils mit fertigem Prompt zum Kopieren
- **Fortschritt abhaken:** Häkchen werden lokal im Browser gespeichert
- **Gemischter Lernstil:** visuell (Schrift, Karteikarten), auditiv (Nachsprechen mit Muttersprachler-Audio), lesend

## Wochenübersicht

| Woche | Thema | Trainer-Tage |
|---|---|---|
| 1 | Klang, Töne, erste Konsonanten und Vokalzeichen, Begrüßen und Danken | 3, 7 |
| 2 | Vorstellen, Fragen, Zahlen 0 bis 100 | 10, 14 |
| 3 | Restliche Grundbuchstaben, Endsilben, Essen und Trinken, Satzbau | 17, 21 |
| 4 | Nicht-Verstehen, Einkaufen, Zeit, Familie, Abschluss | 24, 28, 30 |

## Ehrliche Erwartung

30 × 20 Minuten sind rund 10 Stunden. Danach sind die Grundschrift (langsam entziffern) und etwa 80 bis 100 Wörter und Standardsätze realistisch. Freie Gespräche und sichere Töne sind es nicht. Claude kann bei den Trainer-Tagen nicht hören, darum läuft die Aussprache über Audio von Muttersprachlern (z. B. Forvo, YouTube).

## Offline nutzen

`index.html` herunterladen und per Doppelklick im Browser öffnen. Die Seite braucht kein Internet. Unter Windows ist die burmesische Schrift über die Systemschrift „Myanmar Text“ vorhanden.
