# Änderungen an der Lern-App

## 1.5 (Januar 2027)

- „Wörter und Sätze“ fragt keine einzelnen Buchstaben und Buchstabennamen mehr ab, und das Alphabet keine Wörter aus der anderen Spur. Das betrifft die eingestreuten Wiederholungen und die falschen Antworten
- Fälliges aus beiden Spuren bleibt unter „Üben“

## 1.4 (Dezember 2026)

- 90 unsichere Punkte wurden von Hand geprüft, 82 waren richtig. Die 8 falschen Aufnahmen sind neu eingesprochen: ဆ, ဗ, သာ, ဘား, ဗျ, အိ, အီ, ဈေး
- Behoben: Die Computerstimme hängte manchmal nach einer Pause einen fremden Laut an, zum Beispiel bei „fünfhundert“ und „hier“. Alle Dateien wurden darauf untersucht, zwei weitere waren betroffen
- Sieben ungeprüfte Silben mit ähnlichem Muster (doppelter oder angehängter Laut) sind ebenfalls neu eingesprochen
- Lange Pausen mitten in drei Sätzen gekürzt
- Neue Aufnahmen kommen erst als Hörfrage vor, wenn sie jemand angehört hat. Die bestätigten werden jetzt abgefragt

## 1.3 (Dezember 2026)

- Vollständiges Alphabet als eigene Spur: alle 33 Buchstaben, Vokal- und Zusatzzeichen, Endungen, eigene Vokalzeichen, Kurzzeichen, gestapelte Buchstaben und die Buchstabennamen zum Buchstabieren
- Thema „Leicht zu verwechseln“ mit Lautvergleichen, zum Beispiel s, gehauchtes s, sch und th
- Einstieg über das Alphabet. Nach zwei Lektionen laufen Alphabet und Wörter nebeneinander. Wer schon Wörter gelernt hat, behält sie offen
- Buchstabentafel zum Antippen und Anhören
- Prüfliste „Reinhören“ für Muttersprachler, mit den unsichersten Sprachdateien zuerst
- Dateien, die die Spracherkennung nicht verstanden hat, kommen nicht als Hörfrage vor
- Behoben: Die Umschrift der Buchstaben zeigte den kurzen, knarrenden Ton nicht (`ka.` statt `ka`), und ဲ sowie ော fehlte der hohe Ton

## 1.2 (Dezember 2026)

- Eine mitgelieferte Computerstimme liest alle Wörter und Sätze vor, auch offline und in der Claude-Fassung
- Umschrift steht überall bei der burmesischen Schrift, außer wo sie die Lösung verraten würde
- Zurück-Knopf in Lektionen. Frühere Aufgaben kann man ansehen, aber nicht neu beantworten, damit nichts doppelt zählt
- Zeilen brechen nur noch zwischen Silben um

**Stimme:** `app/stimme.js` ist mit VoxCPM2 von OpenBMB erzeugt (Apache 2.0). Das zuerst getestete Modell MMS-TTS war laut Spracherkennung bei kurzen Wörtern deutlich schlechter verständlich.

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
- Die Computerstimme kann bei Tönen und kurzen Silben falschliegen.
