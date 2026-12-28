"use strict";
/* Alles Hörbare: Aufnahmen von Wikimedia Commons, Gerätestimme, Signaltöne, eigene Aufnahme. */
const TON = (function () {
  const BASIS = "https://upload.wikimedia.org/wikipedia/commons/", LAGER = "burmesisch-aufnahmen";
  const ZIFFER = { "၁": "တစ်", "၂": "နှစ်", "၃": "သုံး", "၄": "လေး" };
  const kaputt = new Set(), urls = new Map();
  let stimme = null, an = true, tempo = 0.8, spieler = null, lauf = 0;
  // In der Claude-Ansicht sperrt die Seite fremde Server, dort gibt es nur die Gerätestimme.
  let aufnahmen = typeof AUFNAHMEN !== "undefined" && !(window.claude && window.claude.use);
  const wort = t => ZIFFER[t] || t;
  const hatAufnahme = t => aufnahmen && !!AUFNAHMEN[wort(t)] && !kaputt.has(wort(t));

  /* Mitgelieferte Computerstimme aus stimme.js: Wort -> MP3 als Base64. KLANG nennt gleich klingende Schreibungen. */
  const laut = t => typeof STIMME === "undefined" || STIMME[t] ? t : KLANG[t] || t;
  const hatDatei = t => typeof STIMME !== "undefined" && typeof STIMME[laut(t)] === "string" && !kaputt.has("s:" + laut(t));
  /* Die Spracherkennung hat diese Datei nicht verstanden: vorlesen ja, als Hörfrage nein */
  const unsicher = t => !hatAufnahme(t) && hatDatei(t) && UNSICHER.includes(laut(t));
  function dateiUrl(t) {
    t = laut(t);
    const k = "s:" + t;
    if (!urls.has(k)) urls.set(k, URL.createObjectURL(new Blob([Uint8Array.from(atob(STIMME[t]), c => c.charCodeAt(0))], { type: "audio/mpeg" })));
    return urls.get(k);
  }

  function stimmeSuchen() {
    try { stimme = speechSynthesis.getVoices().find(v => /^my([-_]|$)/i.test(v.lang)) || null; } catch { stimme = null; }
  }
  stimmeSuchen();
  const beiWechsel = [];
  try {
    speechSynthesis.addEventListener("voiceschanged", () => { const vorher = !!stimme; stimmeSuchen(); if (vorher !== !!stimme) beiWechsel.forEach(f => f()); });
  } catch { /* Browser ohne Sprachausgabe */ }

  async function holen(t) {
    const w = wort(t);
    if (urls.has(w)) return urls.get(w);
    const adresse = BASIS + AUFNAHMEN[w][0];
    let lager = null, r = null;
    try { lager = await caches.open(LAGER); r = await lager.match(adresse); } catch { /* ohne Zwischenspeicher */ }
    if (!r) {
      r = await fetch(adresse);
      if (!r.ok) throw new Error("Aufnahme " + r.status);
      if (lager) lager.put(adresse, r.clone()).catch(() => { /* Speicher voll */ });
    }
    const u = URL.createObjectURL(await r.blob());
    urls.set(w, u);
    return u;
  }
  function stopp() {
    lauf++;
    if (spieler) spieler.pause();
    try { speechSynthesis.cancel(); } catch { /* egal */ }
  }
  function vorlesen(t) {
    if (!stimme) return;
    const u = new SpeechSynthesisUtterance(t);
    u.voice = stimme; u.lang = "my-MM"; u.rate = tempo;
    speechSynthesis.speak(u);
  }
  /* Reihenfolge: Mensch, mitgelieferte Computerstimme, Gerätestimme */
  async function sprich(t, ohneMensch) {
    if (!an) return;
    stopp();
    const ich = lauf;
    const mensch = !ohneMensch && hatAufnahme(t);
    if (!mensch && !hatDatei(t)) return vorlesen(t);
    try {
      const u = mensch ? await holen(t) : dateiUrl(t);
      if (ich !== lauf) return;
      spieler = spieler || new Audio();
      spieler.src = u; spieler.playbackRate = tempo < 0.7 ? 0.75 : tempo > 0.9 ? 1.2 : 1;
      await spieler.play();
    } catch (e) {
      // Abgebrochen oder vom Browser ohne Tipp gesperrt: Die Aufnahme selbst ist in Ordnung.
      if (e.name === "AbortError" || e.name === "NotAllowedError") return;
      if (!mensch) kaputt.add("s:" + laut(t)); else if (navigator.onLine !== false) kaputt.add(wort(t));
      if (ich === lauf) sprich(t, true);
    }
  }

  let ac;
  function klang(gut) {
    try {
      ac = ac || new AudioContext();
      (gut ? [660, 880] : [240, 190]).forEach((hz, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1;
        o.frequency.value = hz; o.type = gut ? "sine" : "triangle";
        g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2);
      });
    } catch { /* ohne Ton weiter */ }
  }

  /* Eigene Stimme aufnehmen. Die Aufnahme bleibt im Arbeitsspeicher und wird nirgends gespeichert. */
  let rec = null, eigene = null;
  const kannAufnehmen = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  async function aufnehmen(fertig) {
    stopp(); verwerfen();
    if (!kannAufnehmen()) throw new DOMException("Aufnahme nicht möglich", "NotSupportedError");
    const strom = await navigator.mediaDevices.getUserMedia({ audio: true });
    const teile = [];
    let r;
    try { r = new MediaRecorder(strom); } catch (e) { strom.getTracks().forEach(t => t.stop()); throw e; }
    rec = r;
    r.ondataavailable = e => { if (e.data.size) teile.push(e.data); };
    r.onstop = () => {
      strom.getTracks().forEach(t => t.stop());
      if (rec === r) { rec = null; eigene = URL.createObjectURL(new Blob(teile, { type: r.mimeType })); fertig(); }
    };
    r.start();
    setTimeout(() => { if (r.state === "recording") r.stop(); }, 5000);
  }
  const aufnahmeEnde = () => { if (rec && rec.state === "recording") rec.stop(); };
  function verwerfen() {
    if (rec) { const r = rec; rec = null; if (r.state === "recording") r.stop(); }
    if (eigene) URL.revokeObjectURL(eigene);
    eigene = null;
  }
  const eigeneSetzen = datei => { verwerfen(); eigene = URL.createObjectURL(datei); };
  function eigeneSpielen() {
    if (!eigene) return;
    stopp(); spieler = spieler || new Audio(); spieler.src = eigene; spieler.playbackRate = 1; spieler.play().catch(() => { /* nicht abspielbar */ });
  }

  return {
    sprich, stopp, klang, aufnehmen, eigeneSetzen, aufnahmeEnde, verwerfen, eigeneSpielen,
    hoerbar: t => an && (hatAufnahme(t) || hatDatei(t) || !!stimme),
    unsicher, laut,
    pruefbar: t => TON.hoerbar(t) && !unsicher(t),
    vorladen: liste => { if (an) liste.filter(hatAufnahme).forEach(t => holen(t).catch(() => { /* beim Abspielen neu versuchen */ })); },
    einstellen: s => { an = s.ton; tempo = s.tempo; },
    geladen: () => beiWechsel.forEach(f => f()),
    beiWechsel: f => beiWechsel.push(f),
    computer: t => !hatAufnahme(t), get dateien() { return typeof STIMME !== "undefined"; },
    get stimme() { return !!stimme; }, get aufnahmen() { return aufnahmen; }, set aufnahmen(x) { aufnahmen = x; }
  };
})();
