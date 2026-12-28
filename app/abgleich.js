"use strict";
/* Privater Abgleich über das Claude-Konto. Gibt es nur in der Claude-Ansicht, sonst passiert hier nichts.
   Geschrieben wird erst, wenn der gespeicherte Stand gelesen und zusammengeführt ist, damit kein Gerät ein anderes überschreibt. */
const ABGLEICH = (function () {
  let ref = null, uhr = 0, laeuft = false, nochmal = false, zuletzt = "";
  const inhalt = () => JSON.stringify({ ...S, cur: null, chat: [] });
  async function runde() {
    if (!ref) return;
    if (laeuft) { nochmal = true; return; }
    laeuft = true;
    try {
      const snap = await ref.get();
      if (snap.metadata && snap.metadata.fromCache) throw new Error("nur Zwischenspeicher");
      const da = snap.exists ? snap.data().stand : null;
      if (da && uebernehmen(JSON.parse(da))) {
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* Meldung steht unter Ich */ }
        if (!L && !D && ["", "#lernen", "#ueben"].includes(location.hash)) zeigen();
      }
      const neu = inhalt();
      if (neu !== da && neu !== zuletzt) { await ref.set({ stand: neu }); zuletzt = neu; }
    } catch { /* offline oder abgelehnt: beim nächsten Speichern wieder */ }
    laeuft = false;
    if (nochmal) { nochmal = false; anstossen(); }
  }
  function anstossen() { if (ref) { clearTimeout(uhr); uhr = setTimeout(runde, 2500); } }
  async function starten() {
    try {
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      const id = db && user ? await user.id() : null;
      if (!id) return;
      ref = db.doc("data/users/" + id + "/stand");
      await runde();
    } catch { ref = null; }
  }
  addEventListener("visibilitychange", () => { if (ref) { clearTimeout(uhr); runde(); } });
  return { starten, anstossen, get an() { return !!ref; } };
})();
