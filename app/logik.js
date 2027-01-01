"use strict";
/* Reine Lernlogik ohne Oberfläche. Läuft im Browser und in den Tests (Node). */
const LOGIK = (function (KURS, DIALOGE, LESEN, TAFEL) {
  /* ---------- Kurs aufbereiten ---------- */
  const ITEMS = Object.create(null), LEKTIONEN = []; // ohne Prototyp, damit "constructor" kein Eintrag ist
  const zerlegen = roh => roh.split("|").map(t => t.split("="));
  const satz = roh => { const t = zerlegen(roh); return { teile: t, my: t.map(x => x[0]).join(" "), tr: t.map(x => x[1]).join(" ") }; };
  for (const e of KURS) {
    e.spur = e.spur || (e.typ === "z" ? "abc" : "wort");
    for (const l of e.lektionen) {
      const z = (l.typ || e.typ) === "z";
      // Falsche Antworten kommen aus derselben Gruppe, damit sie plausibel sind.
      const gruppe = l.id === "ton" ? "ton" : e.id === "laute" ? "laut" : l.id.startsWith("ziffern") ? "ziffern" : z ? "zeichen" : e.spur === "abc" ? "name" : "wort";
      const ids = l.w.map(([roh, de, notiz]) => {
        const s = satz(roh), id = l.id + ":" + s.my;
        ITEMS[id] = { id, z, gruppe, de, notiz, ...s, lek: l.id };
        return id;
      });
      LEKTIONEN.push({ id: l.id, titel: l.titel, tipp: l.tipp, ids, einheit: e });
    }
    LEKTIONEN.push({ id: e.id + ":test", titel: "Test", test: true, ids: LEKTIONEN.filter(l => l.einheit === e).flatMap(l => l.ids), einheit: e });
  }
  const LEK = Object.assign(Object.create(null), Object.fromEntries(LEKTIONEN.map(l => [l.id, l])));
  const DIALOG = Object.assign(Object.create(null), Object.fromEntries(DIALOGE.map(d => [d.id, d])));

  const spurVon = id => LEK[ITEMS[id].lek].einheit.spur;

  /* Umschrift zu einem burmesischen Wort aus einer Erklärung, "" wenn es keine gibt (etwa bei losen Vokalzeichen) */
  const UMSCHRIFT = Object.assign(Object.create(null), Object.fromEntries(Object.values(ITEMS).flatMap(i => [...i.teile, [i.my, i.tr]])), LESEN);
  const lesen = t => { const l = UMSCHRIFT[t] ? [UMSCHRIFT[t]] : t.split(" ").map(x => UMSCHRIFT[x]); return l.every(Boolean) ? l.join(" ") : ""; };
  /* Zerlegt Burmesisch in Silben. Nur dazwischen darf eine Zeile umbrechen. */
  const silben = t => t.replace(/([\u1000-\u102a\u103f-\u1049])(?!\u1037?[\u103a\u1039])/g, (m, b, i) => i && t[i - 1] !== "\u1039" && t[i - 1] !== " " ? "\u200b" + b : b).split("\u200b");

  /* ---------- Tage: ein Lerntag endet erst um 4 Uhr, damit Spätdienste zählen ---------- */
  const p2 = n => String(n).padStart(2, "0");
  let uhr = () => Date.now();
  function tag(plus = 0) {
    const d = new Date(uhr()); d.setHours(d.getHours() - 4); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + plus);
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  }

  /* ---------- Lernstand ---------- */
  const leer = () => ({ v: 1, tage: {}, fertig: {}, srs: {}, cur: null, chat: [], set: { ziel: 30, tr: "immer", trNeu: true, ton: true, klang: true, frei: false, tempo: 0.8, t: 0 } });
  const zahl = x => Number.isFinite(x) && x >= 0, datum = x => /^\d{4}-\d\d-\d\d$/.test(x);
  /* Übernimmt nur bekannte Felder, damit auch ein eingefügter Sicherungscode nichts kaputt macht. */
  function pruefen(d) {
    if (!d || typeof d !== "object" || d.v !== 1) return null;
    const s = leer();
    for (const [k, x] of Object.entries(d.tage || {})) if (datum(k) && zahl(x)) s.tage[k] = Math.min(x, 9999);
    for (const [k, x] of Object.entries(d.fertig || {})) if ((LEK[k] || DIALOG[k]) && zahl(x)) s.fertig[k] = Math.min(x, 100);
    for (const [k, x] of Object.entries(d.srs || {}))
      if (ITEMS[k] && x && zahl(x.b) && datum(x.f)) s.srs[k] = { b: Math.min(Math.round(x.b), 6), f: x.f, x: zahl(x.x) ? x.x : 0, t: zahl(x.t) ? x.t : 0 };
    const e = d.set || {};
    if ([15, 30, 60].includes(e.ziel)) s.set.ziel = e.ziel;
    // Bis Fassung 1.1 war "auto" voreingestellt. Alte Stände bekommen einmal die neue Voreinstellung "immer".
    if (e.trNeu === true && ["auto", "immer", "nie"].includes(e.tr)) s.set.tr = e.tr;
    if ([0.6, 0.8, 1].includes(e.tempo)) s.set.tempo = e.tempo;
    if (zahl(e.t)) s.set.t = e.t;
    for (const k of ["ton", "klang", "frei"]) if (typeof e[k] === "boolean") s.set[k] = e[k];
    if (Array.isArray(d.chat)) s.chat = d.chat.filter(m => m && ["ich", "pyit"].includes(m.w) && typeof m.t === "string").slice(-20).map(m => ({ w: m.w, t: m.t.slice(0, 4000) }));
    const c = d.cur;
    if (c && Array.isArray(c.q) && c.q.length && Number.isInteger(c.i) && c.i >= 0 && c.i < c.q.length && (LEK[c.id] || c.id === "ueben") && c.q.every(frageOk)
      && (!LEK[c.id] || c.q.every(x => (x.ids || [x.id]).every(i => !ITEMS[i] || spurVon(i) === LEK[c.id].einheit.spur)))) // angefangene Lektionen aus 1.4 mischten noch
      s.cur = { id: c.id, q: c.q, i: c.i, falsch: Array.isArray(c.falsch) ? c.falsch.filter(i => ITEMS[i]) : [] };
    return s;
  }
  function frageOk(x) {
    const kennt = l => Array.isArray(l) && l.length > 0 && l.every(i => ITEMS[i]);
    if (!x) return false;
    if (x.t === "tipp") return !!(LEK[x.id] && LEK[x.id].tipp);
    if (x.t === "paare") return kennt(x.ids);
    if (x.t === "bau") return !!ITEMS[x.id] && Array.isArray(x.teile) && x.teile.every(t => Array.isArray(t) && t.length === 2 && t.every(s => typeof s === "string" && !/[<>&"]/.test(s)));
    if (x.t === "mc") return !!ITEMS[x.id] && kennt(x.o) && x.o.includes(x.id) && ["my", "de", "au"].includes(x.q) && ["my", "de"].includes(x.a);
    return (x.t === "neu" || x.t === "schreib") && !!ITEMS[x.id];
  }
  /* Führt zwei Stände desselben Menschen zusammen, zum Beispiel Handy und PC. */
  function mischen(a, b) {
    const s = pruefen(a) || leer(), o = pruefen(b) || leer();
    for (const k of ["tage", "fertig"]) for (const [i, x] of Object.entries(o[k])) s[k][i] = Math.max(s[k][i] || 0, x);
    for (const [i, x] of Object.entries(o.srs)) if (!s.srs[i] || x.t > s.srs[i].t) s.srs[i] = x;
    if (o.set.t > s.set.t) s.set = o.set;
    return s;
  }

  /* Serie: Ein ausgelassener Tag ist erlaubt, aber höchstens einer in sieben Tagen. */
  function serie(s) {
    let n = 0, luecke = -99;
    for (let i = s.tage[tag()] ? 0 : 1; i < 5000; i++) {
      if (s.tage[tag(-i)]) n++;
      else if (n + (i === 1 ? 1 : 0) && s.tage[tag(-i - 1)] && i - luecke >= 7) luecke = i;
      else break;
    }
    return n;
  }
  const punkte = s => Object.values(s.tage).reduce((a, b) => a + b, 0);

  /* ---------- Wiederholung (Karteikasten) ---------- */
  const ABSTAND = [0, 1, 2, 4, 8, 16, 32];
  function werten(s, id, gut) {
    const k = s.srs[id] || { b: 0, x: 0 };
    if (gut) k.b = Math.min(k.b + 1, 6); else { k.b = 1; k.x++; }
    k.f = tag(ABSTAND[k.b]); k.t = uhr();
    s.srs[id] = k;
  }
  const gelernt = s => Object.keys(s.srs);
  const faellig = s => gelernt(s).filter(i => s.srs[i].f <= tag()).sort((a, b) => s.srs[a].f < s.srs[b].f ? -1 : s.srs[a].f > s.srs[b].f ? 1 : 0);
  const schwach = s => gelernt(s).filter(i => s.srs[i].x > 0 && s.srs[i].b < 4).sort((a, b) => s.srs[b].x - s.srs[a].x);

  /* ---------- Freischaltung ---------- */
  const themaFertig = (s, e) => LEKTIONEN.filter(l => l.einheit === e && !l.test).every(l => l.id in s.fertig);
  /* Zwei Spuren laufen nebeneinander: Alphabet ("abc") sowie Wörter und Sätze ("wort"). */
  const SPUR = { abc: LEKTIONEN.filter(l => l.einheit.spur === "abc"), wort: LEKTIONEN.filter(l => l.einheit.spur === "wort") };
  /* Der Einstieg ist das Alphabet. Nach zwei Lektionen kommen Wörter dazu, wer schon Wörter gelernt hat, behält sie. */
  const EINSTIEG = SPUR.abc.slice(0, 2).map(l => l.id);
  const wortOffen = s => s.set.frei || EINSTIEG.every(i => i in s.fertig) || SPUR.wort.some(l => l.id in s.fertig);
  function offen(s, id) {
    const l = LEK[id], spur = SPUR[l.einheit.spur], i = spur.indexOf(l);
    if (s.set.frei || id in s.fertig) return true;
    if (l.einheit.spur === "wort" && !wortOffen(s)) return false;
    // Den Test darf man sofort machen, wenn das Thema dran ist: So lässt sich Bekanntes überspringen.
    const vor = l.test ? spur.findIndex(x => x.einheit === l.einheit) : i;
    return vor === 0 || spur[vor - 1].id in s.fertig || spur[vor].id in s.fertig;
  }
  const naechsteIn = (s, spur) => SPUR[spur].find(l => !(l.id in s.fertig));
  /* Schlägt abwechselnd vor: immer die Spur, in der bisher weniger geschafft ist. */
  function naechste(s) {
    const a = naechsteIn(s, "abc"), w = naechsteIn(s, "wort"), n = k => SPUR[k].filter(l => l.id in s.fertig).length;
    return !a || !w ? a || w : wortOffen(s) && n("wort") < n("abc") - 1 ? w : a;
  }
  const dialogOffen = (s, d) => s.set.frei || d.id in s.fertig || themaFertig(s, KURS.find(e => e.id === d.nach));

  /* ---------- Aufgaben ---------- */
  const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function auswahl(s, id) {
    const x = ITEMS[id], einheit = LEK[x.lek].einheit;
    const alle = Object.values(ITEMS).filter(i => i.gruppe === x.gruppe && i.my !== x.my && i.tr !== x.tr && i.de !== x.de);
    // erst aus derselben Lektion, dann demselben Thema, dann Gelerntem, dann dem Rest
    const rang = i => i.lek === x.lek ? 0 : LEK[i.lek].einheit === einheit ? 1 : s.srs[i.id] ? 2 : 3;
    const o = [];
    for (const i of mische(alle).sort((a, b) => rang(a) - rang(b)))
      if (o.length < 3 && !o.some(j => ITEMS[j].my === i.my || ITEMS[j].tr === i.tr || ITEMS[j].de === i.de)) o.push(i.id);
    return mische([id, ...o]);
  }
  const mc = (s, id, q, a) => ({ t: "mc", id, q, a, o: auswahl(s, id) });
  function bau(s, id) {
    const x = ITEMS[id], da = new Set(x.teile.map(t => t[0]));
    const fremd = mische(Object.values(ITEMS).filter(i => i.gruppe === x.gruppe && i.teile.length > 1 && (s.srs[i.id] || LEK[i.lek].einheit === LEK[x.lek].einheit)).flatMap(i => i.teile))
      .filter(t => !da.has(t[0]) && da.add(t[0])).slice(0, x.teile.length > 3 ? 1 : 2);
    return { t: "bau", id, teile: mische([...x.teile, ...fremd]) };
  }
  /* Buchstabe -> [Name, Umschrift, Bedeutung]. Die Namen kommen aus den Lektionen zum Buchstabieren. */
  const NAMEN = Object.fromEntries(Object.values(ITEMS).filter(i => /^name\d/.test(i.lek)).map(i => [i.my[0], [i.my, i.tr, i.de]]));
  const LAUT = Object.fromEntries(TAFEL.flat().map(b => [b, Object.values(ITEMS).find(i => i.z && i.my === b).tr]));
  const schreibbar = id => ITEMS[id].gruppe === "zeichen" && ITEMS[id].my.length === 1;
  function frage(s, id, hoerbar) {
    const x = ITEMS[id], arten = ["my", "de"];
    if (hoerbar(x.my) && x.gruppe !== "ziffern") arten.push("au");
    if (x.teile.length > 1) arten.push("bau", "bau");
    const a = arten[Math.random() * arten.length | 0];
    return a === "bau" ? bau(s, id) : a === "my" ? mc(s, id, "my", "de") : a === "de" ? mc(s, id, "de", "my") : mc(s, id, "au", x.z ? "my" : "de");
  }
  function paare(ids) {
    const o = [];
    for (const i of mische(ids)) if (!o.some(j => ITEMS[j].my === ITEMS[i].my || ITEMS[j].de === ITEMS[i].de)) o.push(i);
    return o.length >= 3 ? [{ t: "paare", ids: o.slice(0, 5) }] : [];
  }
  function lektionBauen(s, l, hoerbar = () => false) {
    if (l.test) return [...mische(l.ids).slice(0, 14).map(i => frage(s, i, hoerbar)), ...paare(l.ids)];
    const q = l.tipp ? [{ t: "tipp", id: l.id }] : [], ids = l.ids;
    for (let i = 0; i < ids.length; i += 2) {
      const zwei = ids.slice(i, i + 2);
      zwei.forEach(id => q.push({ t: "neu", id }));
      mische(zwei).forEach(id => q.push(mc(s, id, "my", "de")));
    }
    q.push(...paare(ids));
    // Nur aus derselben Spur: Buchstaben gehören ins Alphabet, nicht in die Wörter-Lektionen.
    const alt = mische(faellig(s).filter(i => !ids.includes(i) && spurVon(i) === l.einheit.spur)).slice(0, 2);
    q.push(...mische([
      ...ids.map(id => mc(s, id, "de", "my")),
      ...ids.filter(id => ITEMS[id].teile.length > 1).map(id => bau(s, id)),
      ...mische(ids.filter(schreibbar)).slice(0, 3).map(id => ({ t: "schreib", id })),
      ...mische(ids.filter(id => hoerbar(ITEMS[id].my) && ITEMS[id].gruppe !== "ziffern")).slice(0, 3).map(id => mc(s, id, "au", ITEMS[id].z ? "my" : "de")),
      ...alt.map(i => frage(s, i, hoerbar))
    ]));
    return q;
  }
  function uebungBauen(s, art, hoerbar = () => false) {
    const g = gelernt(s);
    const ids = art === "schwach" ? schwach(s).slice(0, 12)
      : art === "schrift" ? mische(g.filter(i => ITEMS[i].z)).slice(0, 12)
      : art === "schreiben" ? mische(g.filter(schreibbar)).slice(0, 8)
      : art === "saetze" ? mische(g.filter(i => ITEMS[i].teile.length > 1)).slice(0, 10)
      : art === "hoeren" ? mische(g.filter(i => hoerbar(ITEMS[i].my) && ITEMS[i].gruppe !== "ziffern")).slice(0, 12)
      : art === "frei" ? mische(g).slice(0, 12) : faellig(s).slice(0, 12);
    return mische(ids).map(i => art === "saetze" ? bau(s, i) : art === "schreiben" ? { t: "schreib", id: i } : art === "hoeren" ? mc(s, i, "au", ITEMS[i].z ? "my" : "de") : frage(s, i, hoerbar));
  }

  /* ---------- Abschluss ---------- */
  function abschliessen(s, c) {
    const l = LEK[c.id], ids = [...new Set(c.q.flatMap(x => x.ids || x.id).filter(i => ITEMS[i]))];
    const falsch = c.falsch.filter(i => ids.includes(i)), quote = ids.length ? Math.round((ids.length - falsch.length) / ids.length * 100) : 100;
    const neu = l && !l.test ? l.ids.filter(i => !s.srs[i]) : [], heute = faellig(s);
    // Neue Einträge kommen morgen zum ersten Mal wieder. Bekannte rücken nur vor, wenn sie fällig waren.
    neu.forEach(i => { s.srs[i] = { b: 1, f: tag(1), x: falsch.includes(i) ? 1 : 0, t: uhr() }; });
    ids.filter(i => s.srs[i] && !neu.includes(i)).forEach(i => { if (falsch.includes(i)) werten(s, i, false); else if (heute.includes(i)) werten(s, i, true); });
    let uebersprungen = false, bestanden = true;
    if (l && l.test && !themaFertig(s, l.einheit)) {
      bestanden = quote >= 80;
      if (bestanden) {
        uebersprungen = true;
        for (const x of LEKTIONEN) if (x.einheit === l.einheit && !x.test && !(x.id in s.fertig)) s.fertig[x.id] = quote;
        l.ids.forEach(i => { if (!s.srs[i]) s.srs[i] = { b: falsch.includes(i) ? 1 : 2, f: tag(falsch.includes(i) ? 1 : 2), x: falsch.includes(i) ? 1 : 0, t: uhr() }; });
      }
    }
    if (l && bestanden) s.fertig[l.id] = Math.max(s.fertig[l.id] || 0, quote);
    const pkt = (l && l.test ? 15 : 10) + (falsch.length ? 0 : 5);
    s.tage[tag()] = (s.tage[tag()] || 0) + pkt;
    s.cur = null;
    return { pkt, quote, falsch, bestanden, uebersprungen };
  }

  return { lesen, silben, ITEMS, LEKTIONEN, LEK, DIALOG, KURS, DIALOGE, satz, tag, leer, pruefen, mischen, serie, punkte, werten, gelernt, faellig, schwach, offen, naechste, dialogOffen, themaFertig,
    mische, auswahl, mc, bau, frage, lektionBauen, uebungBauen, abschliessen, schreibbar, SPUR, spurVon, wortOffen, naechsteIn, NAMEN, LAUT, TAFEL, stelleUhr: f => { uhr = f; } };
})(...(typeof module !== "undefined" ? (d => [d.KURS, d.DIALOGE, d.LESEN, d.TAFEL])(require("./data.js")) : [KURS, DIALOGE, LESEN, TAFEL]));
if (typeof module !== "undefined") module.exports = LOGIK;
