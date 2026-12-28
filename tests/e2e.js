"use strict";
/* Spielt die App in einem echten Browser durch: node tests/e2e.js [Ordner für Bilder]
   Braucht Playwright mit Chromium. Startet selbst einen kleinen Webserver. */
const { chromium, devices } = require("playwright"), http = require("node:http"), fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const WURZEL = path.join(__dirname, ".."), BILDER = process.argv[2], TEIL = process.env.TEIL; // TEIL=a: Kurs durchspielen, TEIL=b: Sonderfälle
const ART = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const server = http.createServer((q, r) => {
  let f = path.join(WURZEL, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": ART[path.extname(f)] || "text/plain" }); r.end(e ? "" : d); });
});
let ok = 0;
const schritt = async (name, f) => { try { await f(); ok++; console.log("ok   " + name); } catch (e) { console.log("FEHL " + name + "\n     " + String(e.message).split("\n").slice(0, 6).join("\n     ")); process.exitCode = 1; } };

(async () => {
  await new Promise(r => server.listen(0, r));
  const U = `http://localhost:${server.address().port}/app/`, b = await chromium.launch(), fehler = [];
  const neu = async (opt = {}, vorher) => {
    const ctx = await b.newContext({ ...devices["Pixel 7"], viewport: { width: 360, height: 740 }, reducedMotion: "reduce", ...opt });
    // Aufnahmen kommen im Test nicht aus dem Netz, sondern als kurze Stille.
    await ctx.route("https://upload.wikimedia.org/**", r => opt.ohneTon ? r.abort() : r.fulfill({ contentType: "audio/wav", headers: { "access-control-allow-origin": "*" }, body: stille() }));
    if (vorher) await ctx.addInitScript(vorher);
    const p = await ctx.newPage();
    p.on("pageerror", e => fehler.push(e.message));
    p.on("console", m => m.type() === "error" && !/ERR_FAILED/.test(m.text()) && fehler.push(m.text()));
    await p.goto(U); await p.waitForSelector(".kopf");
    return p;
  };
  const bild = async (p, n) => { if (BILDER) await p.screenshot({ path: path.join(BILDER, n + ".png") }); };
  const gesehen = new Set();
  /* Löst die laufende Lektion; falsch = so viele Fragen absichtlich falsch beantworten */
  async function loesen(p, falsch = 0) {
    await p.waitForSelector(".lek");
    for (let n = 0; n < 150; n++) {
      if (await p.$("[data-heim]")) return n;
      const st = await p.evaluate(() => ({ t: L.x.t, id: L.x.id, ids: L.x.ids, q: L.x.q, teile: ITEMS[L.x.id]?.teile.map(t => t[0]), breit: document.documentElement.scrollWidth - innerWidth }));
      assert.ok(st.breit <= 0, "zu breit: " + JSON.stringify(st));
      const k = st.t + (st.q || ""); if (!gesehen.has(k)) { gesehen.add(k); await bild(p, "lek-" + k); }
      if (st.t === "mc") { const f = falsch-- > 0; await p.locator("[data-opt]").evaluateAll((e, [id, f]) => e.find(x => (x.dataset.opt === id) !== f).click(), [st.id, f]); if (f && !gesehen.has("f")) { gesehen.add("f"); await bild(p, "lek-falsch"); } }
      if (st.t === "paare") for (const i of st.ids) for (const s of ["my", "de"]) await p.locator(`[data-paar=${s}]`).evaluateAll((e, i) => e.find(x => x.dataset.id === i).click(), i);
      if (st.t === "bau") { for (const m of st.teile) await p.evaluate(m => [...document.querySelectorAll("[data-teil]")].find(x => L.x.teile[x.dataset.teil][0] === m).click(), m); await p.click("[data-pruefen]"); }
      if (["mc", "bau", "paare"].includes(st.t)) assert.ok(await p.$(".fuss.ok,.fuss.no"), "keine Rückmeldung");
      await p.locator("[data-weiter]").last().click();
    }
    throw new Error("Lektion endet nicht");
  }
  const heim = async p => { await p.click("[data-heim]"); await p.waitForSelector("#nav:not([hidden])"); };
  const start = (p, z) => p.evaluate(z => ziel(z), z);

  if (TEIL !== "b") {
  const p = await neu();
  await schritt("Erste Lektion mit Fehlern", async () => {
    await bild(p, "start"); await p.click(".kopf .btn"); await loesen(p, 2); await bild(p, "ende"); await heim(p);
    assert.equal(await p.evaluate(() => LOGIK.serie(S)), 1);
  });
  await schritt("Abbrechen, neu laden, fortsetzen", async () => {
    await p.click(".kopf .btn"); await p.click("[data-weiter]"); await p.click("[data-weiter]");
    const i = await p.evaluate(() => S.cur.i); await p.goBack(); await p.waitForSelector(".kopf"); await p.reload();
    assert.match(await p.locator(".kopf .btn").innerText(), /Fortsetzen/); await p.click(".kopf .btn");
    assert.equal(await p.evaluate(() => S.cur.i), i); await loesen(p); await heim(p);
  });
  await schritt("Zurückblättern zählt nichts doppelt", async () => {
    await start(p, "k"); await p.waitForSelector(".lek"); assert.ok(await p.locator("[data-vorige]").isDisabled());
    for (let i = 0; i < 3; i++) await p.click("[data-weiter]"); const vor = await p.evaluate(() => JSON.stringify(S.cur));
    await p.click("[data-vorige]"); await p.click("[data-vorige]"); await bild(p, "zurueck"); assert.equal(await p.locator("[data-opt]").count(), 0);
    await p.click("[data-vor]"); await p.click("[data-vor]"); assert.equal(await p.evaluate(() => JSON.stringify(S.cur)), vor);
    // auch nach einer Antwort, solange die Rückmeldung steht
    await p.locator("[data-opt]").first().click(); const nach = await p.evaluate(() => JSON.stringify(S.cur)); await p.click("[data-vorige]"); await p.click("[data-vor]"); assert.equal(await p.evaluate(() => JSON.stringify(S.cur)), nach); assert.ok(!(await p.$(".fuss.ok,.fuss.no")));
    // und nach der allerletzten Aufgabe
    await p.evaluate(() => { S.cur = { id: "ueben", q: [{ t: "neu", id: "k:က" }, LOGIK.mc(S, "k:ခ", "my", "de")], i: 0, falsch: [] }; L = {}; aufgabe(); });
    await p.click("[data-weiter]"); await p.locator("[data-opt]").evaluateAll(e => e.find(x => x.dataset.opt === "k:ခ").click()); await p.click("[data-vorige]"); await p.click("[data-vor]"); await p.waitForSelector("[data-heim]"); await heim(p);
  });
  await schritt("Umschrift steht bei Wörtern, nicht bei Zeichenfragen", async () => {
    const zaehl = id => p.evaluate(id => { S.cur = { id: "ueben", q: [{ t: "paare", ids: LEK[id].ids }], i: 0, falsch: [] }; L = {}; aufgabe(); return document.querySelectorAll("[data-paar=my] .tr").length; }, id);
    assert.equal(await zaehl("hallo"), 4); await bild(p, "paare-umschrift"); assert.equal(await zaehl("k"), 0);
    // Umbruch nur zwischen Silben
    assert.ok(await p.evaluate(() => { document.querySelector("#app").innerHTML = `<div style="width:120px;font-size:24px">${my("ကျေးဇူးတင်ပါတယ်")}</div>`; return [...document.querySelectorAll(".my>span")].every(s => s.getClientRects().length === 1); }));
    await p.evaluate(() => { S.cur = null; L = null; gehe("lernen"); });
  });
  await schritt("Immer falsch: Lektion endet trotzdem", async () => { await start(p, "k"); await loesen(p, 999); await heim(p); });
  await schritt("Alle Lektionen und Tests", async () => {
    const ids = await p.evaluate(() => LEKTIONEN.filter(l => !(l.id in S.fertig)).map(l => l.id));
    for (const id of ids) { await start(p, id); await loesen(p); await heim(p); }
    assert.deepEqual(await p.evaluate(() => [LEKTIONEN.every(l => l.id in S.fertig), LOGIK.gelernt(S).length === Object.keys(ITEMS).length]), [true, true]);
    await bild(p, "alles-fertig");
  });
  await schritt("Alle Dialoge, je ein Fehler", async () => {
    for (const id of await p.evaluate(() => DIALOGE.map(d => d.id))) {
      await p.evaluate(id => dialogStarten(id), id); await p.waitForSelector(".dialog"); let f = true;
      for (let n = 0; n < 40 && !(await p.$("[data-dialogende]")); n++) {
        if (await p.$("[data-dialogweiter]")) { await p.click("[data-dialogweiter]"); continue; }
        const k = await p.evaluate(f => D.opt.findIndex(o => (o === D.d.z[D.i][1]) !== f), f);
        await p.click(`[data-antwort="${k}"]`); if (f && id === "d-treffen") await bild(p, "dialog"); f = false;
      }
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.click("[data-dialogende]"); await p.waitForSelector(".kopf");
      assert.ok(await p.evaluate(id => S.fertig[id] < 100, id));
    }
  });
  await schritt("Alle Übungsarten und Seiten", async () => {
    await p.evaluate(() => { for (const k in S.srs) S.srs[k].f = tag(); S.srs["k:က"].x = 3; sichern(); });
    for (const a of ["faellig", "schwach", "saetze", "schrift", "schreiben", "hoeren", "frei"]) { await start(p, "ueben:" + a); await loesen(p); await heim(p); }
    for (const h of ["ueben", "woerter", "regeln", "pyit", "ich", "alphabet", "reinhoeren"]) { await p.evaluate(h => gehe(h), h); await p.waitForTimeout(60); await bild(p, h); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), h); }
  });
  await schritt("Spuren, Alphabet-Tafel und Reinhören", async () => {
    await p.evaluate(() => gehe("lernen")); await p.click("[data-spur=wort]"); assert.match(await p.innerText(".pfad"), /Hallo und Danke/); await bild(p, "spur-wort");
    await p.click("[data-spur=abc]"); assert.match(await p.innerText(".pfad"), /Leicht zu verwechseln/); await bild(p, "spur-abc");
    await p.click(".tafelknopf"); await p.waitForSelector("[data-buchstabe]"); assert.equal(await p.locator("[data-buchstabe]").count(), 33); await p.click("[data-buchstabe=ဆ]"); assert.match(await p.innerText("#buchstabe"), /hsa\. leyn/); await bild(p, "alphabet-tipp");
    await p.evaluate(() => gehe("reinhoeren")); await p.locator("[data-urteil=falsch]").first().click(); await p.click("[data-urteilkopie]"); assert.match(await p.inputValue(".kopie"), /Geprüft: 1, richtig: 0\nFalsch:\n[က-႟]/);
  });
  await schritt("Suche ohne Tonzeichen und Umlaute", async () => {
    await p.evaluate(() => gehe("woerter"));
    for (const [q, n] of [["mingalaba", 1], ["mingəlaba", 1], ["danke", 1], ["ကော်ဖီ", 3], ["xyz", 0]]) { await p.fill("#such", q); const t = await p.locator(".liste li").count(); assert.ok(n ? t >= n : !t, q + ": " + t); }
  });
  await schritt("Zeichen schreiben: Gekritzel fällt durch, Nachfahren besteht", async () => {
    const werte = await p.evaluate(async () => {
      const aus = {};
      for (const z of ["က", "ခ", "ဝ", "ည", "ယ", "သ"]) {
        S.cur = { id: "ueben", q: [{ t: "schreib", id: Object.keys(ITEMS).find(i => ITEMS[i].my === z && ITEMS[i].gruppe === "zeichen") }], i: 0, falsch: [] }; L = {}; aufgabe();
        while (!L.tafel) await new Promise(r => setTimeout(r, 20));
        const T = L.tafel, c = document.createElement("canvas"); c.width = c.height = 300; const g = c.getContext("2d"); T.zeichen(g); const d = g.getImageData(0, 0, 300, 300).data, p = [];
        for (let y = 0; y < 300; y += 6) for (let x = 0; x < 300; x += 6) if (d[(y * 300 + x) * 4 + 3] > 200) p.push([[x, y]]);
        T.striche = p; const gut = schreibWertung(T); T.striche = [[[20, 20], [280, 280]], [[280, 20], [20, 280]]]; const mist = schreibWertung(T);
        const voll = []; for (let y = 0; y < 300; y += 10) voll.push([[0, y], [300, y]]); T.striche = voll; const fl = schreibWertung(T);
        T.striche = p.slice(0, p.length / 2 | 0); const halb = schreibWertung(T);
        aus[z] = [gut, mist, fl, halb].map(w => w.deckung >= .85 && w.treue >= .8);
      }
      S.cur = null; L = null; gehe("lernen"); return aus;
    });
    for (const [z, w] of Object.entries(werte)) assert.deepEqual(w, [true, false, false, false], z);
  });
  await schritt("Mit dem Finger schreiben", async () => {
    await start(p, "ueben:schreiben"); await p.waitForFunction(() => L.tafel); const r = await p.locator("#tafel").boundingBox();
    await p.mouse.move(r.x + 60, r.y + 60); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + 200, { steps: 6 }); await p.mouse.up(); await bild(p, "tafel");
    await p.click("[data-schreibfertig]"); assert.ok(await p.$("#fuss p")); assert.ok(await p.locator("[data-schreibfertig]").isDisabled()); await p.click("[data-raus]");
  });
  await schritt("Sicherungscode", async () => {
    await p.evaluate(() => gehe("ich")); await p.click("#export"); const code = await p.inputValue("#code"), vor = await p.evaluate(() => JSON.stringify(S.srs));
    await p.fill("#code", "quatsch"); await p.click("#import"); assert.match(await p.innerText("#meldung"), /kein gültiger/);
    const q = await neu(); await q.evaluate(() => gehe("ich")); await q.fill("#code", code.slice(0, 80) + "\n" + code.slice(80)); await q.click("#import");
    assert.match(await q.innerText("#meldung"), /geladen/); assert.equal(await q.evaluate(() => JSON.stringify(S.srs)), vor); await q.context().close();
  });
  await schritt("Offline nach dem ersten Besuch", async () => {
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(500); await p.context().setOffline(true); await p.goto(U); await p.waitForSelector(".kopf");
    await start(p, "s"); await loesen(p); await heim(p); await p.context().setOffline(false);
  });
  await schritt("Helfer mit festen Antworten und Kopiertext", async () => {
    await p.evaluate(() => gehe("pyit")); for (const k of ["heute", "fehler", "motivation", "stand"]) await p.click(`[data-frage=${k}]`);
    assert.equal(await p.locator(".blase").count(), 8); await p.fill("#eingabe", "Was heißt ပါ?"); await p.click("#senden");
    assert.match(await p.inputValue(".kopie"), /Was heißt ပါ\?$/); await bild(p, "pyit-fest");
  });
  await p.context().close();
  }
  if (TEIL !== "a") {
  await schritt("Ohne Ton und ohne Netz zu den Aufnahmen", async () => {
    const q = await neu({ ohneTon: true }); await start(q, "k"); await loesen(q); await heim(q);
    const quelle = await q.evaluate(async () => { const P = Audio.prototype || HTMLAudioElement.prototype, alt = P.play; const w = new Promise(r => { P.play = function () { r(this.src.slice(0, 5)); return alt.call(this); }; }); TON.sprich("စ"); return w; });
    assert.equal(quelle, "blob:"); assert.ok(await q.evaluate(() => TON.hoerbar("စ") && TON.hoerbar("နာမည် ဘယ်လို ခေါ်လဲ"))); await q.context().close();
  });
  await schritt("Hören abschalten mitten in der Lektion", async () => {
    const q = await neu(); await q.evaluate(() => { S.cur = { id: "ueben", q: [LOGIK.mc(S, "k:က", "au", "my"), LOGIK.mc(S, "k:ခ", "au", "my")], i: 0, falsch: [] }; L = {}; gehe("lektion"); });
    await q.waitForSelector("[data-still]"); await bild(q, "hoeren"); await q.click("[data-still]"); assert.ok(!(await q.$("[data-still]"))); await loesen(q); await q.context().close();
  });
  await schritt("Defekter und gesperrter Speicher", async () => {
    const q = await neu({}, () => localStorage.setItem("burmesisch-app-v1", "{kaputt")); assert.equal(await q.evaluate(() => localStorage.getItem("burmesisch-app-v1-defekt")), "{kaputt"); await q.context().close();
    const r = await neu({}, () => Object.defineProperty(window, "localStorage", { get() { throw new Error("gesperrt"); } }));
    await start(r, "hallo"); await loesen(r); await heim(r); await r.evaluate(() => gehe("ich")); assert.match(await r.innerText("#meldung"), /speichert nichts/); await r.context().close();
  });
  await schritt("Eigene Stimme aufnehmen, und ohne Mikrofon weiter", async () => {
    const bb = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] }), c = await bb.newContext({ permissions: ["microphone"] }), q = await c.newPage();
    q.on("pageerror", e => fehler.push(e.message)); await q.goto(U); await q.click(".kopf .btn"); await q.click("[data-weiter]"); await q.click("[data-aufnahme]"); await q.waitForSelector("[data-aufnahme=an]"); await q.waitForTimeout(400); await q.click("[data-aufnahme=an]"); await q.waitForSelector("[data-eigene]"); await bild(q, "aufnahme"); await bb.close();
    const r = await neu(); await r.click(".kopf .btn"); await r.click("[data-weiter]"); await r.click("[data-aufnahme]"); await r.waitForSelector("text=Kein Zugriff"); await bild(r, "mikro-hilfe");
    await r.setInputFiles("[data-datei]", { name: "a.wav", mimeType: "audio/wav", buffer: stille() }); await r.waitForSelector("[data-eigene]"); assert.ok(await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await r.click("[data-weiter]");
    await r.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => { throw new DOMException("nein", "NotAllowedError"); }; gehe("ich"); }); await r.click("[data-aufnahme]"); await r.waitForSelector(".mikro h3"); assert.match(await r.innerText(".mikro"), /Berechtigungen/);
    const g = await neu({}, () => { window.claude = { use: async () => null }; navigator.mediaDevices.getUserMedia = async () => { throw new DOMException("nein", "NotAllowedError"); }; }); await g.evaluate(() => gehe("ich")); await g.click("[data-aufnahme]"); await g.waitForSelector(".mikro h3"); assert.match(await g.innerText(".mikro"), /in Chrome/); await g.context().close(); await r.context().close();
  });
  const KI = () => {
    const docs = window.__docs = JSON.parse(sessionStorage.d || "{}"); window.__ki = [];
    window.claude = { use: async n => n === "sample" ? async (input, o) => { window.__ki.push(input); if (/fehler/.test(input.at(-1).content)) throw { code: "rate_limited", message: "" }; o.onText({ text: "Hal", delta: "Hal" }); await new Promise(r => setTimeout(r, 150)); if (o.signal.aborted) throw { code: "aborted", text: "Hal" }; return { text: "Hallo <img src=x onerror=alert(1)> မင်္ဂလာပါ" }; }
      : n === "user" ? { id: async () => "u1" } : n === "db" ? { doc: p => ({ get: async () => ({ exists: p in docs, data: () => docs[p], metadata: { fromCache: false } }), set: async v => { docs[p] = v; sessionStorage.d = JSON.stringify(docs); } }) } : null };
  };
  await schritt("KI-Helfer: Antwort, Fehler, Anhalten, kein HTML", async () => {
    const q = await neu({}, KI); await q.evaluate(() => gehe("pyit")); await q.fill("#eingabe", "Hallo?"); await q.click("#senden"); await q.waitForFunction(() => S.chat.length === 2);
    assert.equal(await q.locator(".blase img").count(), 0); assert.match(await q.locator(".blase").last().innerText(), /<img/); await bild(q, "pyit-ki");
    await q.fill("#eingabe", "fehler"); await q.click("#senden"); await q.waitForFunction(() => /ein paar Minuten/.test(document.querySelector("#meldung").textContent)); assert.equal(await q.inputValue("#eingabe"), "fehler");
    await q.fill("#eingabe", "stopp"); await q.click("#senden"); await q.click("#senden"); await q.waitForFunction(() => S.chat.at(-1).t === "Hal");
    const m = await q.evaluate(() => __ki.at(-1).map(x => x.role)); m.forEach((r, i) => assert.equal(r, i % 2 ? "assistant" : "user")); await q.context().close();
  });
  await schritt("Abgleich über das Konto führt Stände zusammen", async () => {
    const q = await neu({}, KI); await start(q, "hallo"); await loesen(q); await heim(q); await q.waitForFunction(() => /hallo/.test(sessionStorage.d || ""), null, { timeout: 6000 });
    await q.evaluate(() => { localStorage.clear(); }); await q.reload(); await q.waitForFunction(() => "hallo" in S.fertig); await q.evaluate(() => gehe("ich")); assert.match(await q.innerText("main"), /in deinem Claude-Konto/); await q.context().close();
  });
  await schritt("Breiter Bildschirm, dunkel, Tastatur", async () => {
    const q = await neu({ viewport: { width: 1280, height: 860 }, colorScheme: "dark", isMobile: false, hasTouch: false, deviceScaleFactor: 1 }); await bild(q, "desk-dunkel");
    await q.click(".kopf .btn"); for (let i = 0; i < 3; i++) { await q.waitForTimeout(30); await q.keyboard.press("Enter"); } assert.equal(await q.evaluate(() => L.x.t), "mc");
    await q.keyboard.press("1"); assert.ok(await q.$(".fuss.ok,.fuss.no")); await bild(q, "desk-lektion"); await q.keyboard.press("Enter"); await q.keyboard.press("Escape"); await q.waitForSelector(".kopf"); await q.context().close();
    const r = await neu({ viewport: { width: 320, height: 568 } }); for (const h of ["lernen", "ueben", "pyit", "ich", "regeln", "alphabet", "reinhoeren"]) { await r.evaluate(h => gehe(h), h); assert.ok(await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth), h); } await r.context().close();
  });
  }
  await schritt("Keine Fehler in der Konsole", async () => assert.deepEqual(fehler, []));
  console.log(`${ok} bestanden`); await b.close(); server.close();
})();
function stille() { const n = 800, b = Buffer.alloc(44 + n, 128); b.write("RIFF", 0); b.writeUInt32LE(36 + n, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write("data", 36); b.writeUInt32LE(n, 40); return b; }
