"use strict";
process.env.TZ = "Europe/Berlin"; // für den Test der Zeitumstellung
/* Inhalt und Lernlogik prüfen: node --test tests/logik.test.js */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const { KURS, DIALOGE } = require("../app/data.js"), L = require("../app/logik.js"), H = require("../app/helfer.js");
const APP = path.join(__dirname, "../app");
let jetzt; const stelle = t => { jetzt = new Date(t).getTime(); }; L.stelleUhr(() => jetzt);
test.beforeEach(() => stelle("2026-03-10T12:00"));
const spiele = (s, id, falsch = []) => { const q = L.lektionBauen(s, L.LEK[id], () => true); s.cur = { id, q, i: 0, falsch }; return L.abschliessen(s, s.cur); };
const alleSaetze = [...KURS.flatMap(e => e.lektionen.flatMap(l => l.w.map(w => w[0]))), ...DIALOGE.flatMap(d => d.z.flatMap(z => [z[1], ...(z[3] || [])]))];

test("Einträge haben Schrift, Umschrift und Deutsch", () => {
  for (const roh of alleSaetze) for (const t of roh.split("|")) {
    const [my, tr, zuviel] = t.split("=");
    assert.match(my, /^[\u1000-\u109f]+$/, t); assert.match(tr, /^[a-zäəɔʔ:. ()]+$/, t); assert.equal(zuviel, undefined, t);
    assert.equal(my, my.normalize("NFC"), t);
  }
  for (const i of Object.values(L.ITEMS)) assert.ok(i.de && !/[<>"]/.test(i.de + (i.notiz || "")), i.id);
});
test("Dasselbe Wort hat überall dieselbe Umschrift", () => {
  const m = new Map();
  for (const roh of alleSaetze) for (const t of roh.split("|")) {
    const [my, tr] = t.split("=");
    if (/^(က|ကာ|ည)$/.test(my)) continue; // Buchstabe, Tonübung und Wort klingen verschieden notiert
    if (m.has(my)) assert.equal(tr, m.get(my), my); else m.set(my, tr);
  }
});
test("Tonzeichen der Schrift und Umschrift passen zusammen", () => {
  for (const roh of alleSaetze) for (const t of roh.split("|")) {
    const [my, tr] = t.split("=");
    if (my.endsWith("း")) assert.ok(tr.endsWith(":"), t);
    if (my.endsWith("့") || my.endsWith("့်")) assert.ok(tr.endsWith("."), t);
    if (/[ကစတပ]်$/.test(my)) assert.ok(tr.endsWith("ʔ"), t);
  }
});
test("IDs sind eindeutig und Dialoge hängen an Themen", () => {
  const ids = L.LEKTIONEN.map(l => l.id).concat(DIALOGE.map(d => d.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const d of DIALOGE) {
    assert.ok(KURS.find(e => e.id === d.nach), d.id);
    for (const z of d.z) { assert.ok(["a", "ich"].includes(z[0])); if (z[0] === "ich") assert.ok(z[3] && !z[3].includes(z[1]), z[1]); }
  }
});
test("Dialoge benutzen nur Wörter, die vorher dran waren", () => {
  for (const d of DIALOGE) {
    const bis = KURS.findIndex(e => e.id === d.nach), bekannt = KURS.slice(0, bis + 1).flatMap(e => e.lektionen.flatMap(l => l.w.map(w => w[0]))).join("|");
    for (const z of d.z) for (const t of z[1].split("|")) assert.ok(bekannt.includes(t.split("=")[0]), d.id + ": " + t);
  }
});
test("Jede Aufgabe ist gültig und eindeutig lösbar", () => {
  const s = L.leer();
  for (let r = 0; r < 5; r++) for (const l of L.LEKTIONEN) for (const x of L.lektionBauen(s, l, () => true)) {
    if (x.t === "mc") {
      assert.equal(x.o.length, 4, x.id);
      for (const k of ["my", "de", "tr"]) assert.equal(new Set(x.o.map(i => L.ITEMS[i][k])).size, 4, `${x.id}: ${k} doppelt`);
    }
    if (x.t === "paare") for (const k of ["my", "de"]) assert.equal(new Set(x.ids.map(i => L.ITEMS[i][k])).size, x.ids.length);
  }
});
test("Karteikasten: Abstände wachsen, ein Fehler setzt zurück", () => {
  const s = L.leer(); spiele(s, "k"); const id = "k:က";
  assert.equal(s.srs[id].f, "2026-03-11");
  for (const [b, f] of [[2, "2026-03-13"], [3, "2026-03-17"], [4, "2026-03-25"]]) {
    stelle(s.srs[id].f + "T12:00"); L.werten(s, id, true); assert.deepEqual([s.srs[id].b, s.srs[id].f], [b, f]);
  }
  L.werten(s, id, false); assert.equal(s.srs[id].b, 1); assert.equal(s.srs[id].x, 1);
});
test("Übung vor dem Fälligkeitstag rückt nichts vor", () => {
  const s = L.leer(); spiele(s, "k"); spiele(s, "k"); assert.equal(s.srs["k:က"].b, 1);
});
test("Lerntag endet um 4 Uhr, auch bei der Zeitumstellung", () => {
  stelle("2026-03-10T03:59"); assert.equal(L.tag(), "2026-03-09");
  stelle("2026-03-10T04:00"); assert.equal(L.tag(), "2026-03-10");
  stelle("2026-03-29T04:00"); assert.equal(L.tag(), "2026-03-29"); assert.equal(L.tag(-1), "2026-03-28"); assert.equal(L.tag(1), "2026-03-30");
  stelle("2026-10-25T03:30"); assert.equal(L.tag(), "2026-10-24");
});
test("Serie verzeiht einen Tag in sieben", () => {
  const f = t => L.serie({ tage: Object.fromEntries(t.map(i => [L.tag(-i), 10])) });
  assert.equal(f([0, 1, 2]), 3); assert.equal(f([1, 2]), 2); assert.equal(f([0, 2, 3]), 3);
  assert.equal(f([0, 2, 4]), 2); assert.equal(f([0, 3]), 1); assert.equal(f([2, 3]), 2); assert.equal(f([3, 4]), 0); assert.equal(f([]), 0);
});
test("Thema überspringen klappt nur ab 80 %", () => {
  const s = L.leer(), l = L.LEK["start:test"]; assert.ok(!L.offen(s, l.id)); spiele(s, "k"); spiele(s, "s"); const vorher = L.gelernt(s).length;
  assert.ok(L.offen(s, l.id)); assert.ok(!L.offen(s, "schrift2:test"));
  let q = L.lektionBauen(s, l, () => false); let e = L.abschliessen(s, s.cur = { id: l.id, q, i: 0, falsch: l.ids.slice() });
  assert.equal(e.bestanden, false); assert.ok(!(l.id in s.fertig)); assert.equal(L.gelernt(s).length, vorher);
  q = L.lektionBauen(s, l, () => false); e = L.abschliessen(s, s.cur = { id: l.id, q, i: 0, falsch: [] });
  assert.ok(e.uebersprungen); assert.ok("hallo" in s.fertig); assert.equal(L.gelernt(s).length, vorher + l.ids.length); assert.ok(L.offen(s, "ichwort"));
});
test("Alle Lektionen nacheinander schalten den ganzen Kurs frei", () => {
  const s = L.leer(); let n, i = 0;
  while ((n = L.naechste(s)) && i++ < 100) { assert.ok(L.offen(s, n.id), n.id); spiele(s, n.id); }
  assert.equal(i, L.LEKTIONEN.length); assert.ok(DIALOGE.every(d => L.dialogOffen(s, d)));
  assert.equal(L.gelernt(s).length, Object.keys(L.ITEMS).length);
});
test("Alphabet zuerst, nach zwei Lektionen laufen beide Spuren abwechselnd", () => {
  const s = L.leer(), folge = [];
  for (let i = 0; i < 8; i++) { const n = L.naechste(s); folge.push(n.einheit.spur); spiele(s, n.id); }
  assert.deepEqual(folge, ["abc", "abc", "wort", "abc", "wort", "abc", "wort", "abc"]);
  const alt = L.leer(); alt.fertig.hallo = 90; assert.ok(L.offen(alt, "gehts")); assert.equal(L.naechste(alt).id, "k"); // alter Stand behält seine Wörter
});
test("Alle 33 Buchstaben kommen im Kurs vor, Namen passen zum Buchstaben", () => {
  const b = L.TAFEL.flat(); assert.equal(new Set(b).size, 33);
  for (const x of b) { assert.match(L.LAUT[x], /^[a-z]+\.$/, x); if (L.NAMEN[x]) assert.ok(L.NAMEN[x][1].startsWith(L.LAUT[x]) && L.NAMEN[x][2].startsWith(L.LAUT[x].slice(0, -1) + ","), x); }
  assert.deepEqual(b.filter(x => !L.NAMEN[x]).join(""), "ငမလဝသဟအ");
});
test("Kaputte oder fremde Sicherungen richten nichts an", () => {
  for (const x of [null, 1, "x", [], {}, { v: 2 }]) assert.equal(L.pruefen(x), null);
  const s = L.pruefen({ v: 1, tage: { "2026-01-01": -5, x: 3, "2026-01-02": 7 }, fertig: { nix: 1, k: 90, "d-weg": 50 }, srs: { "k:က": { b: 99, f: "2026-01-01" }, boese: { b: 1, f: "2026-01-01" } }, set: { ziel: 1, tr: "<b>" }, chat: [{ w: "x", t: "a" }, 5], cur: { id: "k", i: 0, q: [{ t: "bau", id: "k:က", teile: [["<img>", "x"]] }] } });
  assert.deepEqual(s.tage, { "2026-01-02": 7 }); assert.deepEqual(s.fertig, { k: 90, "d-weg": 50 }); assert.deepEqual(Object.keys(s.srs), ["k:က"]);
  assert.equal(s.srs["k:က"].b, 6); assert.equal(s.set.ziel, 30); assert.equal(s.set.tr, "immer"); assert.equal(s.cur, null); assert.deepEqual(s.chat, []);
  for (const q of [[null], [{}], [{ t: "neu", id: "constructor" }], [{ t: "mc", id: "k:က", q: "my", a: "de", o: [] }]]) assert.equal(L.pruefen({ v: 1, cur: { id: "k", i: 0, q } }).cur, null);
});
test("Speicherstand übersteht Speichern und Laden", () => {
  const s = L.leer(); spiele(s, "k"); s.cur = { id: "s", q: L.lektionBauen(s, L.LEK.s, () => true), i: 2, falsch: [] };
  assert.deepEqual(L.pruefen(JSON.parse(JSON.stringify(s))), s);
});
test("Zwei Geräte werden verlustfrei zusammengeführt", () => {
  const a = L.leer(), b = L.leer(); spiele(a, "k"); jetzt += 1000; spiele(b, "k", ["k:က"]); spiele(b, "s"); b.set.ziel = 60; b.set.t = 5;
  const m = L.mischen(a, b), n = L.mischen(b, a);
  assert.ok("k" in m.fertig && "s" in m.fertig); assert.equal(m.srs["k:က"].x, 1); assert.equal(m.set.ziel, 60);
  assert.deepEqual(m.srs, n.srs); assert.deepEqual(m.tage, n.tage); assert.deepEqual(L.mischen(m, m), m);
});
test("Helfer gibt in jeder Lage einen brauchbaren Rat", () => {
  const ziele = z => /^ueben:/.test(z) || !!L.LEK[z], s = L.leer();
  assert.equal(H.rat(s).ziel, "k");
  spiele(s, "hallo"); assert.ok(ziele(H.rat(s).ziel));
  s.tage[L.tag()] = 99; assert.match(H.rat(s).text, /aufhören|laufen aber nicht weg/);
  stelle("2026-03-20T12:00"); assert.match(H.rat(s).text, /10 Tage Pause/); assert.equal(H.rat(s).ziel, "ueben:faellig");
  for (const [, f] of Object.values(H.FRAGEN)) for (const st of [s, L.leer()]) { const a = f(st); assert.ok(a.text && !/undefined|NaN/.test(a.text)); if (a.ziel) assert.ok(ziele(a.ziel)); }
  assert.ok(!/undefined|NaN/.test(H.auftrag(s) + H.auftrag(L.leer())));
  s.chat = [{ w: "pyit", t: "a" }, { w: "ich", t: "b" }, { w: "pyit", t: "c" }];
  const v = H.verlauf(s, "d"); v.forEach((m, i) => assert.equal(m.role, i % 2 ? "assistant" : "user")); assert.equal(v.at(-1).content, "d");
});
test("Jedes Wort und jeder Satz hat eine Sprachdatei", () => {
  const { STIMME, KLANG } = require("../app/stimme.js");
  for (const roh of alleSaetze) for (const w of [L.satz(roh).my, ...L.satz(roh).teile.map(t => t[0])]) { const d = STIMME[w] || STIMME[KLANG[w]]; assert.ok(d && d.length > 1000, w); }
});
test("Silben: Umbruch nie mitten in der Silbe, Text bleibt gleich", () => {
  assert.deepEqual(L.silben("ကျေးဇူးတင်ပါတယ်"), ["ကျေး", "ဇူး", "တင်", "ပါ", "တယ်"]);
  for (const i of Object.values(L.ITEMS)) { const s = L.silben(i.my); assert.equal(s.join(""), i.my); for (const x of s) assert.match(x, /^[က-ဪဿ၀-၏]/); }
});
test("Erklärungen haben Umschrift, alte Stände bekommen sie eingeschaltet", () => {
  assert.equal(L.lesen("က ခ ဂ င"), "ka. kha. ga. nga."); assert.equal(L.lesen("ာ"), "");
  for (const e of KURS) for (const l of e.lektionen) for (const m of `${l.titel} ${l.tipp || ""}`.match(/[က-႟]{2,}/g) || []) if (/[က-အ]/.test(m[0])) assert.ok(L.lesen(m) || /^.်$/.test(m), m);
  assert.equal(L.pruefen({ v: 1, set: { tr: "auto" } }).set.tr, "immer"); assert.equal(L.pruefen({ v: 1, set: { tr: "auto", trNeu: true } }).set.tr, "auto");
});
test("Offline-Liste enthält jede Datei, die die Seite lädt", () => {
  const sw = fs.readFileSync(APP + "/sw.js", "utf8"), html = fs.readFileSync(APP + "/index.html", "utf8"), css = fs.readFileSync(APP + "/style.css", "utf8");
  const liste = [...sw.matchAll(/"([\w./-]+\.\w+)"/g)].map(m => m[1]);
  for (const f of liste) assert.ok(fs.existsSync(path.join(APP, f)), f);
  for (const m of [...html.matchAll(/(?:src|href)="([^"#:]+)"/g), ...css.matchAll(/url\(([^)]+)\)/g)]) assert.ok(liste.includes(m[1]), m[1]);
});

test("Lektionen mischen Alphabet und Wörter nicht", () => {
  const s = L.leer();
  for (const i of Object.keys(L.ITEMS)) s.srs[i] = { b: 1, f: L.tag(-1), x: 1, t: 1 }; // alles fällig
  for (const l of L.LEKTIONEN) for (let n = 0; n < 8; n++)
    for (const x of L.lektionBauen(s, l, () => true)) {
      for (const i of [...(x.ids || [x.id]), ...(x.o || [])]) if (L.ITEMS[i]) assert.equal(L.spurVon(i), l.einheit.spur, `${l.id}: ${i}`);
      if (x.t === "bau" && l.einheit.spur === "wort") for (const t of x.teile)
        assert.ok(Object.values(L.ITEMS).some(i => L.spurVon(i.id) === "wort" && i.teile.some(y => y[0] === t[0])), `${l.id}: ${t[0]}`);
    }
});

test("Angefangene Wörter-Lektion mit Buchstaben wird verworfen, der Lernstand bleibt", () => {
  const s = L.leer(), b = L.SPUR.abc[0].ids[0], l = L.SPUR.wort[0];
  s.fertig[l.id] = 67;
  s.cur = { id: l.id, q: [{ t: "neu", id: l.ids[0] }, { t: "neu", id: b }], i: 0, falsch: [] };
  const p = L.pruefen(JSON.parse(JSON.stringify(s)));
  assert.equal(p.cur, null); assert.equal(p.fertig[l.id], 67);
});
