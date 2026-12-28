"use strict";
/* Pyit, der Helfer. Zwei Stufen:
   1. Feste Regeln werten den Lernstand aus. Das geht überall, offline und kostenlos.
   2. In der Claude-Ansicht beantwortet Claude freie Fragen, über das Konto der Person, die die Seite offen hat.
   Es gibt bewusst keinen API-Schlüssel: Auf einer öffentlichen Seite könnte ihn jeder auslesen. */
const HELFER = (function (LOGIK) {
  const { ITEMS, LEK } = LOGIK;
  const name = i => `${ITEMS[i].my} (${ITEMS[i].de})`;
  const einer = (liste, saat) => liste[saat % liste.length];

  function letzterTag(s) { return Object.keys(s.tage).filter(t => s.tage[t]).sort().pop(); }
  function pause(s) {
    const l = letzterTag(s);
    return l ? Math.round((new Date(LOGIK.tag() + "T12:00") - new Date(l + "T12:00")) / 864e5) : 0;
  }

  /* Der wichtigste Rat für jetzt: { text, knopf, ziel } */
  function rat(s) {
    const f = LOGIK.faellig(s).length, heute = s.tage[LOGIK.tag()] || 0, n = LOGIK.naechste(s), w = LOGIK.schwach(s), p = pause(s), serie = LOGIK.serie(s);
    const weiter = n ? { knopf: "Nächste Lektion", ziel: n.id } : { knopf: "Frei üben", ziel: "ueben:frei" };
    if (!LOGIK.punkte(s)) return { text: "Ich bin Pyit. Wirft man mich um, stehe ich wieder auf, und so lernst du hier auch. Wir fangen mit vier Buchstaben an. Nach zwei Lektionen kommen die ersten Wörter dazu.", knopf: "Los geht’s", ziel: n.id };
    if (p >= 3) return { text: `${p} Tage Pause, und jetzt bist du wieder da. Fang klein an: Eine kurze Wiederholung reicht für heute.`, knopf: f ? "Wiederholen" : weiter.knopf, ziel: f ? "ueben:faellig" : weiter.ziel };
    if (heute >= s.set.ziel) return { text: f >= 5 ? `${f} Einträge sind noch fällig, die laufen aber nicht weg.` : "Für heute darfst du aufhören, Abstand hilft beim Behalten.", knopf: f ? "Trotzdem wiederholen" : "Trotzdem weiter", ziel: f ? "ueben:faellig" : weiter.ziel };
    if (f >= 8) return { text: `${f} Einträge sind heute fällig. Mach die zuerst, sonst wächst der Berg und Neues bleibt schlechter hängen.`, knopf: "Wiederholen", ziel: "ueben:faellig" };
    if (w.length >= 5) return { text: `${name(w[0])} hat dich schon ${s.srs[w[0]].x}-mal erwischt. Nimm dir deine schwierigen Einträge einmal gezielt vor.`, knopf: "Schwierige üben", ziel: "ueben:schwach" };
    if (!heute && serie) return { text: `${serie} ${serie === 1 ? "Tag" : "Tage"} in Serie. Eine Lektion, und heute zählt auch.`, ...weiter };
    return { text: `Noch ${s.set.ziel - heute} Punkte bis zum Tagesziel, das ${s.set.ziel - heute <= 15 ? "ist eine Lektion" : "sind etwa " + Math.ceil((s.set.ziel - heute) / 12) + " Lektionen"}.`, ...weiter };
  }

  /* Satz nach einer Lektion: sagt, was war, und lobt nur, wenn es etwas zu loben gibt. */
  function nachher(s, e) {
    const saat = LOGIK.punkte(s);
    if (!e.bestanden) return "Zum Überspringen brauchst du 80 %. Mach die Lektionen dieses Themas, dann sitzt es richtig.";
    if (e.uebersprungen) return "Das konntest du schon. Ich habe das ganze Thema abgehakt, in zwei Tagen frage ich dich noch einmal ab.";
    if (e.quote === 100) return einer(["Alles beim ersten Versuch richtig.", "Kein einziger Fehler. Morgen zeigt sich, was davon geblieben ist.", "Fehlerfrei. Dann darf die nächste Lektion ruhig schwerer sein."], saat);
    if (e.quote >= 75) return einer(["Das meiste sitzt. Die Fehler kommen morgen wieder dran.", "Gute Runde. Was falsch war, wiederhole ich mit dir."], saat);
    return einer(["Das war zäh, und das ist bei dieser Sprache normal. Mach die Lektion morgen noch einmal.", "Viele Fehler heißen nur: Hier lernst du gerade wirklich etwas. Wiederhole sie morgen."], saat);
  }

  /* Vorgefertigte Fragen, die ohne KI beantwortet werden */
  const FRAGEN = {
    heute: ["Was soll ich heute üben?", s => rat(s)],
    fehler: ["Welche Wörter fallen mir schwer?", s => {
      const w = LOGIK.schwach(s).slice(0, 5);
      return w.length ? { text: "Diese hier: " + w.map(i => `${ITEMS[i].my} = ${ITEMS[i].de}, gesprochen ${ITEMS[i].tr}`).join("; ") + ".", knopf: "Jetzt üben", ziel: "ueben:schwach" } : { text: "Im Moment keine. Entweder läuft es richtig gut, oder du bist noch ganz am Anfang." };
    }],
    motivation: ["Ich habe keine Lust", s => {
      const g = LOGIK.gelernt(s).length, f = LOGIK.faellig(s).length;
      return { text: (g ? `Verständlich. Du hast aber schon ${g} von ${Object.keys(ITEMS).length} Einträgen gelernt, und die verblassen ohne Wiederholung. ` : "Verständlich, der Anfang ist das Schwerste. ") + "Mach nur eine einzige Runde, etwa drei Minuten. Wenn es danach nicht läuft, hör ohne schlechtes Gewissen auf.", knopf: "Eine Runde", ziel: f ? "ueben:faellig" : g ? "ueben:frei" : "hallo" };
    }],
    stand: ["Wie gut bin ich wirklich?", s => {
      const g = LOGIK.gelernt(s), fest = g.filter(i => s.srs[i].b >= 4).length;
      return { text: g.length ? `Du hast ${g.length} Einträge gelernt, ${fest} davon sitzen über mehrere Wiederholungen. Der ganze Kurs reicht für einfache Alltagssätze und langsames Lesen, nicht für freie Gespräche. Für Aussprache und Hören brauchst du zusätzlich echte Menschen.` : "Noch gibt es nichts zu bewerten. Frag mich nach den ersten Lektionen wieder." };
    }]
  };

  /* ---------- Claude ---------- */
  function auftrag(s) {
    const g = LOGIK.gelernt(s), n = LOGIK.naechste(s), fertig = LOGIK.LEKTIONEN.filter(l => l.id in s.fertig && !l.test).map(l => l.titel);
    const liste = ids => ids.map(i => `${ITEMS[i].my} [${ITEMS[i].tr}] ${ITEMS[i].de}`).join("; ") || "keine";
    return `Du bist Pyit, eine burmesische Stehauf-Puppe und Lernhelfer in einer Burmesisch-App für Deutschsprachige. Du motivierst und unterstützt.
Regeln:
- Antworte auf Deutsch, per Du, warm und knapp, höchstens 120 Wörter, reiner Text ohne Markdown.
- Sei ehrlich: Lobe nur, was der Lernstand hergibt. Widersprich, wenn die Person falsch liegt.
- Schreib Burmesisch immer dreifach: Schrift, Umschrift in eckigen Klammern, Deutsch. Umschrift wie in der App: "la:" hoher Ton, "la." knarrender, "laʔ" abgestoppt, ohne Zeichen tief; ä offen, e geschlossen, ə schwach.
- Baue Übungen vor allem aus schon gelernten Einträgen und führe höchstens ein neues Wort pro Antwort ein.
- Stell bei Übungen immer nur eine Aufgabe und warte auf die Antwort.
- Wenn du dir bei einem burmesischen Wort nicht sicher bist, sag es. Du kannst die Person nicht hören und Aussprache nicht beurteilen.
- Bleib bei Burmesisch, Myanmar und dem Lernen.
Lernstand: ${LOGIK.punkte(s)} Punkte, ${LOGIK.serie(s)} Tage in Serie, heute ${s.tage[LOGIK.tag()] || 0} von ${s.set.ziel} Punkten, ${pause(s)} Tage seit der letzten Übung, ${LOGIK.faellig(s).length} Einträge fällig.
Geschaffte Lektionen: ${fertig.join(", ") || "keine"}. Als Nächstes: ${n ? n.titel : "alles geschafft"}.
Schwierige Einträge: ${liste(LOGIK.schwach(s).slice(0, 12))}.
Zuletzt gelernt: ${liste(g.slice(-50))}.`;
  }
  const verlauf = (s, frage) => {
    const alt = s.chat.slice(-10).map(m => ({ role: m.w === "ich" ? "user" : "assistant", content: m.t }));
    while (alt.length && alt[0].role !== "user") alt.shift();
    return [{ role: "user", content: auftrag(s) }, { role: "assistant", content: "Verstanden." }, ...alt, { role: "user", content: frage }];
  };
  /* Für Browser ohne Claude-Anschluss: derselbe Auftrag als Text zum Einfügen in einen eigenen Chat */
  const kopiertext = (s, frage) => auftrag(s) + "\n\nMeine Frage: " + (frage || "Stell mir eine kurze Übung, die zu meinem Lernstand passt.");
  const FEHLER = {
    not_granted: "Claude ist hier nicht freigegeben. Die festen Fragen oben gehen trotzdem.",
    rate_limited: "Claude hat gerade zu viele Anfragen von dir. Versuch es in ein paar Minuten noch einmal."
  };
  return { rat, nachher, FRAGEN, auftrag, verlauf, kopiertext, FEHLER };
})(typeof module !== "undefined" ? require("./logik.js") : LOGIK);
if (typeof module !== "undefined") module.exports = HELFER;
