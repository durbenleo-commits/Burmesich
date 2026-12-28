# Änderungen an der Lern-App

## 1.1 (Dezember 2026)

- Mikrofon-Test unter „Ich“
- Wenn der Zugriff scheitert, sagt die App je nach Ursache, was hilft, und bietet die Recorder-App des Handys als Ausweg an

## 1.0 (Dezember 2026)

- 14 Themen mit 47 Lektionen, 14 Tests und 201 Einträgen: Schrift, Zahlen, Wörter, Sätze
- Übungen: auswählen, Paare finden, Sätze bauen, hören, Buchstaben nachfahren, selbst einsprechen
- 4 Dialoge aus gelernten Sätzen
- Wiederholung nach 1, 2, 4, 8, 16 und 32 Tagen, Punkte, Tagesziel, Serie
- Helfer Pyit, der den Lernstand auswertet
- Offline nutzbar und als App installierbar

### Entscheidungen

- **Keine Leben, keine Werbung, kein Konto.** Fehler kosten nichts, sie kommen nur wieder.
- **Der Lerntag endet um 4 Uhr**, und ein Tag in sieben darf ausfallen. Das passt zum Schichtdienst.
- **Umschrift mit Tönen** (`la`, `la:`, `la.`, `laʔ`), abgeleitet aus den Lautangaben bei Wiktionary. Sie weicht vom 30-Tage-Fahrplan ab, weil dessen „ei“ und „e“ auf Deutsch leicht falsch gelesen werden.
- **Kein API-Schlüssel in der App.** Die Seite ist öffentlich, jeder könnte ihn auslesen und auf fremde Kosten benutzen. Pyit arbeitet hier mit festen Regeln und bereitet Fragen zum Einfügen in Claude vor. Als Artefakt auf claude.ai antwortet Claude direkt in der App.
- **Aufnahmen werden erst beim Anhören von Wikimedia Commons geladen** und dann im Browser aufgehoben. Sprecher und Lizenzen stehen in der App unter „Ich“.
- **Kein Framework und kein Build.** Die Dateien laufen so, wie sie hier liegen.

### Noch offen

- Kein Muttersprachler hat Sätze, Umschrift und Aufnahmen geprüft.
- Ganze Sätze sind nur mit einer burmesischen Gerätestimme hörbar.
