"use strict";
/* Oberfläche. Die Lernlogik steht in logik.js, Hörbares in ton.js, der Helfer in helfer.js. */
const { ITEMS, LEKTIONEN, LEK, DIALOG, tag, mische } = LOGIK;

/* ---------- Speicher ---------- */
const KEY = "burmesisch-app-v1";
let speicherOk = true;
function laden() {
  let roh = null;
  try { roh = localStorage.getItem(KEY); } catch { speicherOk = false; return LOGIK.leer(); }
  if (!roh) return LOGIK.leer();
  try { const s = LOGIK.pruefen(JSON.parse(roh)); if (s) return s; } catch { /* unten gesichert */ }
  // Unlesbarer Stand: nicht überschreiben, sondern daneben aufheben.
  try { localStorage.setItem(KEY + "-defekt", roh); } catch { /* voll */ }
  return LOGIK.leer();
}
let S = laden();
TON.einstellen(S.set);
function sichern() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); speicherOk = true; } catch { speicherOk = false; }
  ABGLEICH.anstossen();
}
/* Übernimmt den Stand aus einem anderen Tab oder Gerät, ohne die laufende Lektion zu stören. */
function uebernehmen(fremd) {
  const alt = JSON.stringify(S), neu = LOGIK.mischen(S, fremd);
  neu.cur = S.cur; neu.chat = S.chat;
  if (JSON.stringify(neu) === alt) return false;
  S = neu; TON.einstellen(S.set);
  return true;
}
addEventListener("storage", e => {
  if (e.key !== KEY || !e.newValue) return;
  try { if (uebernehmen(JSON.parse(e.newValue)) && !L) zeigen(); } catch { /* fremder Inhalt */ }
});

/* ---------- Bausteine ---------- */
const $ = s => document.querySelector(s), app = $("#app");
const sicher = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const my = (t, c = "") => `<span class="my ${c}" lang="my">${LOGIK.silben(t).map(s => s.includes(" ") ? s.split(" ").map(x => `<span>${x}</span>`).join(" ") : `<span>${s}</span>`).join("<wbr>")}</span>`;
/* Burmesische Stellen in deutschem Text in der richtigen Schrift setzen und die Umschrift danebenstellen */
const text = t => t.replace(/[\u1000-\u109f]+(?: [\u1000-\u109f]+)*/g, m => { const tr = S.set.tr === "nie" ? "" : LOGIK.lesen(m); return my(m) + (tr ? ` <span class="tr">${tr}</span>` : ""); });
const tage = n => `<b>${n}</b> ${n === 1 ? "Tag" : "Tage"} in Serie`;
const TONBILD = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>`;
const tonBtn = (t, xl = "") => TON.hoerbar(t) ? `<button class="ton ${xl}" data-sprich="${t}" aria-label="Anhören">${TONBILD}</button>` : "";
/* Pyit taing htaung, die burmesische Stehauf-Puppe */
const puppe = (c = "") => `<svg class="puppe ${c}" viewBox="0 0 100 120" aria-hidden="true">
<path class="k" d="M50 5C72 5 77 32 84 60c9 36-9 56-34 56S7 96 16 60C23 32 28 5 50 5Z"/>
<path d="M50 5C68 5 74 21 78 38H22C26 21 32 5 50 5Z" fill="#2b0f1c"/>
<path class="g" d="M43 6c0-8 14-8 14 0 0 5-14 5-14 0Z"/>
<ellipse cx="50" cy="42" rx="23" ry="21" fill="#ffe6c4"/>
<path d="M27 40c1-16 11-22 23-22s22 6 23 22c-6-10-13-14-23-14s-17 4-23 14Z" fill="#2b0f1c"/>
<path d="M37 37q4-3 8 0M55 37q4-3 8 0" fill="none" stroke="#2b0f1c" stroke-width="1.800" stroke-linecap="round"/>
<circle cx="41" cy="42" r="2.600" fill="#2b0f1c"/><circle cx="59" cy="42" r="2.600" fill="#2b0f1c"/>
<circle cx="35" cy="49" r="4" fill="#f3b24a"/><circle cx="65" cy="49" r="4" fill="#f3b24a"/>
<path d="M44 52q6 6 12 0" fill="none" stroke="#c9162f" stroke-width="2.600" stroke-linecap="round"/>
<path class="l" d="M20 66q30 14 60 0" fill="none" stroke-width="4"/>
<path class="g" d="M50 78c6 6 6 14 0 22-6-8-6-16 0-22ZM46 100c-9 1-15-4-17-12 8-1 15 4 17 12ZM54 100c9 1 15-4 17-12-8-1-15 4-17 12Z"/></svg>`;

/* ---------- Seiten ---------- */
let L = null; // laufende Lektion
let D = null; // laufender Dialog
const SEITEN = { lernen, ueben, woerter, pyit, ich, regeln, alphabet, reinhoeren };
const TITEL = { lernen: "Lernen", ueben: "Üben", woerter: "Wörter", pyit: "Pyit", ich: "Fortschritt", regeln: "Regeln", alphabet: "Alphabet", reinhoeren: "Reinhören" };
function zeigen() {
  const h = location.hash.slice(1), seite = SEITEN[h] ? h : "lernen";
  if (h === "lektion" && S.cur) { L = L || {}; document.title = "Lektion · Burmesisch lernen"; aufgabe(); return; }
  if (h === "dialog" && D) { document.title = "Dialog · Burmesisch lernen"; dialogZeigen(); return; }
  L = D = null;
  TON.stopp(); TON.verwerfen();
  document.title = TITEL[seite] + " · Burmesisch lernen";
  app.className = ""; $("#nav").hidden = false;
  const aktiv = { regeln: "woerter", alphabet: "lernen", reinhoeren: "ich" }[seite] || seite;
  document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + aktiv ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  SEITEN[seite]();
}
addEventListener("hashchange", () => { zeigen(); scrollTo(0, 0); });
function gehe(h) { if (location.hash === "#" + h) { zeigen(); scrollTo(0, 0); } else location.hash = h; }

let spur = ""; // angezeigte Spur auf der Startseite, leer = die mit der nächsten Lektion
const SPUREN = { abc: "Alphabet", wort: "Wörter und Sätze" };
function lernen() {
  const n = LOGIK.naechste(S), sp = spur || (S.cur && LEK[S.cur.id] || n || LEKTIONEN[0]).einheit.spur, dranIn = LOGIK.naechsteIn(S, sp), heute = S.tage[tag()] || 0, start = !LOGIK.punkte(S);
  const rat = S.cur ? { text: S.cur.id === "ueben" ? "Deine Wiederholung wartet noch auf dich." : `Du warst mitten in „${LEK[S.cur.id].test ? LEK[S.cur.id].einheit.titel + ": Test" : LEK[S.cur.id].titel}“.`, knopf: "Fortsetzen", ziel: "weiter" } : HELFER.rat(S);
  app.innerHTML = `<div class="kopf"><div class="wrap"><div class="txt">
    <h1>${start ? "Burmesisch lernen" : heute >= S.set.ziel ? "Tagesziel geschafft" : "Weiter geht’s"}</h1>
    ${start ? "" : `<div class="werte"><span>${tage(LOGIK.serie(S))}</span><span><b>${LOGIK.punkte(S)}</b> Punkte</span></div>
       <div class="ziel"><span>Heute ${heute} von ${S.set.ziel} Punkten</span><div class="balken"><i style="width:${Math.min(100, heute / S.set.ziel * 100)}%"></i></div></div>`}
    <p class="spruch">${text(rat.text)}</p>
    <button class="btn" data-ziel="${rat.ziel}">${rat.knopf}</button>
  </div>${puppe("wackel")}</div></div>
  <div class="wrap"><div class="spuren" role="group" aria-label="Was möchtest du lernen?">${Object.entries(SPUREN).map(([k, t]) => `<button data-spur="${k}" aria-pressed="${k === sp}"><b>${t}</b><small>${LOGIK.SPUR[k].filter(l => l.id in S.fertig).length} von ${LOGIK.SPUR[k].length}</small></button>`).join("")}</div>
  ${sp === "abc" ? `<button class="btn zwei tafelknopf" data-gehe="alphabet">Alle Buchstaben anhören</button>` : LOGIK.wortOffen(S) ? "" : `<p class="notiz">Mach zuerst zwei Lektionen im Alphabet. Danach lernst du beides nebeneinander.</p>`}</div>
  <div class="wrap pfad">${KURS.filter(e => e.spur === sp).map(e => {
    const ls = LEKTIONEN.filter(l => l.einheit === e), f = ls.filter(l => l.id in S.fertig).length;
    return `<section class="einheit"><header><h2>${e.titel}</h2><span>${f} von ${ls.length}</span></header><ol class="schritte">${ls.map(l => {
      const fertig = l.id in S.fertig, auf = LOGIK.offen(S, l.id), dran = l === dranIn && auf, vorab = l.test && !LOGIK.themaFertig(S, e);
      const info = S.cur?.id === l.id ? "Angefangen, hier fortsetzen" : dran ? "Als Nächstes" : fertig ? `Geschafft, beste Runde ${S.fertig[l.id]} %` : !auf ? "Gesperrt" : vorab ? "Kannst du schon alles? Ab 80 % ist das Thema erledigt" : l.test ? "Alles aus diesem Thema gemischt" : `${l.ids.length} neue ${ITEMS[l.ids[0]].z ? "Zeichen" : "Wörter und Sätze"}`;
      return schritt(fertig ? "fertig" : auf ? "" : "zu", dran, auf ? `data-ziel="${l.id}"` : "disabled", vorab && auf ? "Thema überspringen" : l.titel, info);
    }).join("")}${DIALOGE.filter(d => d.nach === e.id).map(d => {
      const auf = LOGIK.dialogOffen(S, d), fertig = d.id in S.fertig;
      return schritt(fertig ? "fertig" : auf ? "" : "zu", false, auf ? `data-dialog="${d.id}"` : "disabled", "Dialog: " + d.titel, !auf ? "Gesperrt" : fertig ? "Geschafft, gern noch einmal" : "Antworte in einem echten Gespräch");
    }).join("")}</ol></section>`;
  }).join("")}</div>`;
}
const schritt = (art, dran, attr, titel, info) => `<li><button class="schritt ${art} ${dran ? "dran" : ""}" ${attr}>${puppe()}<span><b>${text(titel)}</b><small>${info}</small></span></button></li>`;

/* Schultafel: alle Buchstaben zum Antippen und Anhören */
function alphabet() {
  const zeile = (id, titel) => `<section><h2>${titel}</h2><div class="abc">${LEK[id].ids.map(i => `<button data-sprich="${ITEMS[i].my}">${my(ITEMS[i].my)}<span class="tr">${ITEMS[i].tr}</span></button>`).join("")}</div></section>`;
  app.innerHTML = `<div class="wrap seite"><button class="zurueck" data-gehe="lernen">Zurück zum Lernen</button><h1>Alphabet</h1>
  <p>Tipp einen Buchstaben an, dann hörst du ihn. Darunter steht sein Name, mit dem man buchstabiert.</p>
  <p class="notiz" id="buchstabe" role="status">Noch nichts angetippt.</p>
  <section><h2>Die 33 Buchstaben</h2>${LOGIK.TAFEL.map(z => `<div class="abc">${z.map(b => `<button data-buchstabe="${b}">${my(b)}<span class="tr">${LOGIK.LAUT[b]}</span></button>`).join("")}</div>`).join("")}</section>
  ${zeile("v1", "Vokale a, i, u")}${zeile("v2", "Vokale e, ä, ɔ, o")}${zeile("ton", "Die vier Töne")}${zeile("stopp", "Gestoppte Endungen")}${zeile("nasal", "Nasale Endungen")}${zeile("mittel", "Zusatzzeichen")}${zeile("eigen1", "Eigene Vokalzeichen")}</div>`;
}
const nameVon = b => { const n = LOGIK.NAMEN[b]; return n ? `Name: ${my(n[0])} <span class="tr">${n[1]}</span>, ${n[2]} ${tonBtn(n[0])}` : "Heißt so, wie er klingt."; };

/* Prüfliste für jemanden mit Burmesisch als Muttersprache */
const URTEIL = "burmesisch-reinhoeren";
let urteile = {};
try { urteile = JSON.parse(localStorage.getItem(URTEIL)) || {}; } catch { /* ohne Speicher */ }
function reinhoeren() {
  const alle = Object.values(ITEMS).filter((i, k, a) => TON.hoerbar(i.my) && a.findIndex(j => j.my === i.my) === k);
  const erst = alle.filter(i => TON.unsicher(i.my)), rest = alle.filter(i => !erst.includes(i));
  const liste = l => `<ul class="liste pruef">${l.map(i => `<li><span>${my(i.my)}<br><span class="tr">${i.tr}</span></span><span>${i.de}</span>${tonBtn(i.my)}<span class="urteil"><button data-urteil="gut" data-id="${i.id}" aria-pressed="${urteile[i.id] === "gut"}">Richtig</button><button data-urteil="falsch" data-id="${i.id}" aria-pressed="${urteile[i.id] === "falsch"}">Falsch</button></span></li>`).join("")}</ul>`;
  app.innerHTML = `<div class="wrap seite"><button class="zurueck" data-gehe="ich">Zurück</button><h1>Reinhören</h1>
  <p>Für jemanden mit Burmesisch als Muttersprache: Bitte anhören und sagen, ob Aussprache, Schrift und Bedeutung stimmen.</p>
  <p class="burm" lang="my">နားထောင်ပြီး အသံထွက် မှန်မမှန် ပြောပေးပါ။</p>
  <div class="reihe"><button class="btn" data-urteilkopie>Ergebnis kopieren</button></div><p role="status" id="meldung"></p>
  ${erst.length ? `<section><h2>Zuerst bitte diese</h2><p>Hier war sich die automatische Prüfung unsicher.</p>${liste(erst)}</section>` : ""}
  <details ${erst.length ? "" : "open"}><summary>Alle ${erst.length ? "übrigen " : ""}${rest.length} Einträge</summary>${liste(rest)}</details></div>`;
}
function urteilKopieren() {
  const satz = w => Object.entries(urteile).filter(([i, u]) => u === w && ITEMS[i]).map(([i]) => `${ITEMS[i].my} (${ITEMS[i].tr}, ${ITEMS[i].de})`);
  const f = satz("falsch"), hilf = document.createElement("textarea");
  hilf.value = `Geprüft: ${Object.keys(urteile).length}, richtig: ${satz("gut").length}\nFalsch:\n${f.join("\n") || "keine"}`;
  hilf.className = "kopie"; hilf.readOnly = true; hilf.setAttribute("aria-label", "Ergebnis zum Kopieren");
  app.querySelector(".kopie")?.remove(); $("#meldung").before(hilf); kopieren(hilf, $("#meldung"), "Kopiert. Schick den Text an Claude, dann werden die falschen Einträge korrigiert.");
}

function ueben() {
  const f = LOGIK.faellig(S), g = LOGIK.gelernt(S), w = LOGIK.schwach(S), z = g.filter(i => ITEMS[i].z), s = g.filter(LOGIK.schreibbar), saetze = g.filter(i => ITEMS[i].teile.length > 1), h = g.filter(i => TON.pruefbar(ITEMS[i].my) && ITEMS[i].gruppe !== "ziffern");
  const karte = (art, titel, info, an) => `<button data-ziel="ueben:${art}" ${an ? "" : "disabled"}><b>${titel}</b><span>${info}</span></button>`;
  app.innerHTML = `<div class="wrap seite"><h1>Üben</h1>
  <p>${g.length ? "Was du gelernt hast, kommt in wachsenden Abständen zurück: nach 1, 2, 4, 8, 16 und 32 Tagen. Bei einem Fehler geht es wieder von vorn los." : "Hier wiederholst du, was du gelernt hast. Mach zuerst eine Lektion."}</p>
  <div class="mode">
    ${karte("faellig", "Heute fällig", f.length === 1 ? "1 Eintrag wartet" : f.length ? `${f.length} Einträge warten` : g.length ? "Alles erledigt" : "Noch nichts gelernt", f.length)}
    ${karte("schwach", "Schwierige", w.length ? `${w.length} ${w.length === 1 ? "Eintrag sitzt" : "Einträge sitzen"} noch nicht` : "Im Moment keine", w.length)}
    ${karte("saetze", "Sätze bauen", saetze.length ? `${saetze.length} ${saetze.length === 1 ? "Satz" : "Sätze"} gelernt` : "Noch keine Sätze gelernt", saetze.length)}
    ${karte("schrift", "Schrift lesen", z.length >= 4 ? `${z.length} Zeichen gelernt` : "Ab dem zweiten Thema", z.length >= 4)}
    ${karte("schreiben", "Zeichen schreiben", s.length ? `${s.length} Buchstaben zum Nachfahren` : "Ab dem zweiten Thema", s.length)}
    ${karte("hoeren", "Nur hören", h.length >= 4 ? `${h.length} Einträge mit Ton` : "Sobald du vier Einträge mit Ton kennst", h.length >= 4)}
  </div>
  <section><h2>Dialoge</h2><div class="mode">${DIALOGE.map(d => { const auf = LOGIK.dialogOffen(S, d); return `<button data-dialog="${d.id}" ${auf ? "" : "disabled"}><b>${d.titel}</b><span>${auf ? (d.id in S.fertig ? "Geschafft" : "Offen") : `Nach dem Thema „${KURS.find(e => e.id === d.nach).titel}“`}</span></button>`; }).join("")}</div></section></div>`;
}

/* Suche ohne Rücksicht auf Tonzeichen und Sonderbuchstaben der Umschrift */
const schlicht = t => t.toLowerCase().normalize("NFC").replace(/[:.ʔ]/g, "").replace(/ə/g, "a").replace(/ɔ/g, "o").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/\s+/g, " ").trim();
let suche = "";
function woerter() {
  app.innerHTML = `<div class="wrap seite"><h1>Wörter</h1>
  <input class="such" id="such" type="search" placeholder="Deutsch, Umschrift oder Burmesisch" aria-label="Wörter durchsuchen" autocomplete="off">
  <p><a href="#regeln">Umschrift, Töne und Grammatik nachlesen</a></p>
  <div id="treffer" class="seite"></div></div>`;
  const malen = () => {
    const q = schlicht(suche);
    const html = KURS.map(e => {
      const t = Object.values(ITEMS).filter(i => LEK[i.lek].einheit === e && (!q || [i.de, i.tr, i.tr.replace(/ /g, ""), i.my, i.my.replace(/ /g, "")].some(x => schlicht(x).includes(q))));
      return t.length ? `<section><h2>${e.titel}</h2><ul class="liste">${t.map(i => `<li><span>${my(i.my)}<br><span class="tr">${i.tr}</span></span><span>${i.de}${S.srs[i.id] ? `<br><small class="tr">${["", "neu", "neu", "wird sicherer", "sitzt", "sitzt gut", "sitzt fest"][S.srs[i.id].b]}</small>` : ""}</span>${tonBtn(i.my) || (i.z || i.teile.length > 1 ? "" : `<a href="https://forvo.com/search/${encodeURIComponent(i.my)}/my/" target="_blank" rel="noopener" aria-label="${i.de} auf Forvo suchen">Forvo</a>`)}</li>`).join("")}</ul></section>` : "";
    }).join("");
    $("#treffer").innerHTML = html || `<p>Dazu gibt es im Kurs noch kein Wort.</p>`;
  };
  $("#such").value = suche;
  $("#such").oninput = e => { suche = e.target.value; malen(); };
  malen();
}

const UMSCHRIFT = [["la", "tief und lang", "Ohne Zeichen."], ["la:", "hoch und lang", "Die Stimme fängt hoch an und fällt am Ende."], ["la.", "kurz und knarrend", "Hoch, mit gepresster Kehle abgebrochen."], ["laʔ", "abgestoppt", "Ganz kurz, wie das Stocken in „be-achten“."],
  ["e, ä", "geschlossen, offen", "e wie in „Reh“, ä wie in „Bär“."], ["o, ɔ", "geschlossen, offen", "o wie in „Boot“, ɔ wie in „Sonne“."], ["ə", "schwach", "Wie am Ende von „bitte“."], ["ey, ou, ai, au", "Gleitlaute", "ey wie im englischen „day“, ou wie in „go“, ai und au wie im Deutschen."],
  ["kh, ph, ht, hs", "mit Hauch", "ph ist ein gehauchtes p, kein f."], ["k, p, t", "ohne Hauch", "Wie im französischen „café“."], ["th, dh", "gelispelt", "Wie englisch „thin“ und „this“."], ["ky, gy", "weich", "Etwa wie „tj“ und „dj“."], ["n am Ende", "nasal", "Der Vokal klingt durch die Nase, das n selbst hört man kaum."]];
function regeln() {
  app.innerHTML = `<div class="wrap seite"><button class="zurueck" data-gehe="woerter">Zurück zu den Wörtern</button><h1>Nachlesen</h1>
  <section><h2>So liest du die Umschrift</h2><dl class="legende">${UMSCHRIFT.map(([a, b, c]) => `<div><dt>${a}</dt><dd><b>${b}</b> ${c}</dd></div>`).join("")}</dl>
  <p>Eine genormte Umschrift gibt es für Burmesisch nicht. Andere Bücher schreiben deshalb anders, auch der 30-Tage-Fahrplan. Verlass dich auf Dauer lieber auf die Schrift, sie zeigt die Töne eindeutig.</p></section>
  ${KURS.map(e => { const t = LEKTIONEN.filter(l => l.einheit === e && l.tipp); return t.length ? `<section><h2>${e.titel}</h2>${t.map(l => `<div class="notiz"><h3>${text(l.titel)}</h3><p>${text(l.tipp)}</p></div>`).join("")}</section>` : ""; }).join("")}
  <div class="reihe"><button class="btn zwei" data-gehe="woerter">Zurück zu den Wörtern</button></div></div>`;
}

let installieren = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installieren = e; if (!L && location.hash === "#ich") ich(); });
function ich() {
  const max = Math.max(S.set.ziel, ...[0, 1, 2, 3, 4, 5, 6].map(i => S.tage[tag(-i)] || 0));
  const wahl = (k, o) => `<select id="set-${k}" data-set="${k}">${o.map(([v, t]) => `<option value="${v}" ${String(S.set[k]) === String(v) ? "selected" : ""}>${t}</option>`).join("")}</select>`;
  const haken = k => `<input type="checkbox" id="set-${k}" data-set="${k}" ${S.set[k] ? "checked" : ""}>`;
  const feld = (k, t, info, el) => `<div class="feld"><label for="set-${k}">${t}${info ? `<small>${info}</small>` : ""}</label>${el}</div>`;
  const auf = TON.aufnahmen, namen = auf ? Object.entries(AUFNAHMEN) : [];
  app.innerHTML = `<div class="wrap seite"><h1>Dein Fortschritt</h1>
  <section><div class="werte"><span>${tage(LOGIK.serie(S))}</span><span><b>${LOGIK.punkte(S)}</b> Punkte</span><span><b>${LOGIK.gelernt(S).length}</b> von ${Object.keys(ITEMS).length} Einträgen gelernt</span></div>
  <div class="woche" role="img" aria-label="Punkte der letzten sieben Tage: ${[6, 5, 4, 3, 2, 1, 0].map(i => S.tage[tag(-i)] || 0).join(", ")}">${[6, 5, 4, 3, 2, 1, 0].map(i => {
    const x = S.tage[tag(-i)] || 0, d = new Date(tag(-i) + "T12:00");
    return `<div><span>${x || ""}</span><i style="height:${x / max * 80}px"></i><span>${["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][d.getDay()]}</span></div>`;
  }).join("")}</div>
  <p class="tr">Ein Lerntag endet erst um 4 Uhr morgens. Einmal in sieben Tagen darfst du aussetzen, ohne dass die Serie reißt.</p></section>
  <section><h2>Aussprache</h2>
  ${TON.dateien ? `<p>Alle Wörter und Sätze liest dir eine Computerstimme vor, auch offline. Bei einzelnen Silben ist die Tonhöhe nachträglich angepasst. Sie kann trotzdem danebenliegen, besonders bei kurzen Silben. Hör dir Wichtiges deshalb zusätzlich bei Muttersprachlern an, zum Beispiel auf <a href="https://forvo.com/languages/my/" target="_blank" rel="noopener">Forvo</a>.</p>` : ""}
  ${auf ? `<p>${namen.length} Zeichen und Wörter sind von Menschen eingesprochen. Die lädt die App beim ersten Anhören von Wikimedia Commons.</p>` : ""}
  <div class="reihe"><button class="btn zwei" data-sprich="နေကောင်းလား">Ton testen</button></div>
  ${feld("ton", "Burmesisch vorlesen", "", haken("ton"))}
  <div class="reihe"><button class="btn zwei" data-gehe="reinhoeren">Von Muttersprachlern prüfen lassen</button></div>
  ${feld("tempo", "Sprechtempo", "", wahl("tempo", [[0.6, "Langsam"], [0.8, "Etwas langsamer"], [1, "Normal"]]))}</section>
  <section><h2>Mikrofon</h2><p>Bei neuen Wörtern kannst du dich selbst aufnehmen und mit dem Original vergleichen. Die Aufnahme bleibt auf deinem Gerät und wird nicht gespeichert. Bewerten kann die App sie nicht.</p>
  <div class="reihe"><button class="btn zwei" data-aufnahme>Mikrofon testen</button></div><div class="mikro" role="status"></div></section>
  <section><h2>Einstellungen</h2>
  ${feld("ziel", "Tagesziel", "Eine Lektion bringt 10 bis 15 Punkte.", wahl("ziel", [[15, "15 Punkte"], [30, "30 Punkte"], [60, "60 Punkte"]]))}
  ${feld("tr", "Umschrift anzeigen", "Automatisch blendet sie bei Wörtern aus, die du schon gut kannst. Beim Üben einzelner Zeichen fehlt sie immer, weil sie dort die Lösung ist.", wahl("tr", [["immer", "Immer"], ["auto", "Automatisch"], ["nie", "Nie"]]))}
  ${feld("klang", "Töne bei richtig und falsch", "", haken("klang"))}
  ${feld("frei", "Alles freischalten", "Öffnet jede Lektion und jeden Dialog sofort.", haken("frei"))}
  ${installieren ? `<div class="reihe"><button class="btn" id="install">Als App installieren</button></div>` : ""}</section>
  <section><h2>Fortschritt sichern</h2>
  <p>${ABGLEICH.an ? "Dein Fortschritt wird privat in deinem Claude-Konto gespeichert und auf deinen Geräten zusammengeführt." : "Dein Fortschritt liegt nur in diesem Browser."} Mit dem Code nimmst du ihn ${ABGLEICH.an ? "in einen Browser ohne Claude" : "auf ein anderes Gerät"} mit. Beim Laden werden beide Stände zusammengeführt.</p>
  <textarea id="code" aria-label="Sicherungscode" placeholder="Code hier einfügen" spellcheck="false" autocapitalize="off"></textarea>
  <div class="reihe"><button class="btn zwei" id="export">Code erstellen</button><button class="btn zwei" id="import">Code laden</button></div>
  <p role="status" id="meldung">${speicherOk ? "" : "Dieser Browser speichert nichts. Dein Fortschritt geht beim Schließen verloren."}</p></section>
  <section><h2>Zum Inhalt</h2><p>Der Kurs wurde mit Claude erstellt. Einzelne Wörter sind mit Wiktionary abgeglichen, ganze Sätze hat noch kein Muttersprachler geprüft.</p>
  <p><a href="https://durbenleo-commits.github.io/Burmesich/" target="_blank" rel="noopener">Zum 30-Tage-Fahrplan</a></p>
  <p class="tr">Computerstimme: vorab erzeugt mit <a href="https://huggingface.co/openbmb/VoxCPM2" target="_blank" rel="noopener">VoxCPM2</a> von OpenBMB, <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener">Apache 2.0</a>. Es spricht kein echter Mensch.</p>
  ${auf ? `<details><summary>Sprecher und Lizenzen der Aufnahmen</summary><ul class="quellen">${namen.map(([w, [pfad, wer, liz]]) => `<li>${my(w)} <a href="https://commons.wikimedia.org/wiki/File:${pfad.split("/").pop()}" target="_blank" rel="noopener">${wer}</a>, ${LIZENZ[liz] ? `<a href="${LIZENZ[liz]}" target="_blank" rel="noopener">${liz}</a>` : liz}</li>`).join("")}</ul></details>` : ""}</section></div>`;
  $("#export").onclick = () => {
    $("#code").value = btoa(unescape(encodeURIComponent(JSON.stringify({ ...S, cur: null, chat: [] }))));
    kopieren($("#code"), $("#meldung"), "Code kopiert.");
  };
  $("#import").onclick = () => {
    let neu = null;
    try { neu = LOGIK.pruefen(JSON.parse(decodeURIComponent(escape(atob($("#code").value.replace(/\s/g, "")))))); } catch { /* unten gemeldet */ }
    if (!neu) { $("#meldung").textContent = "Das ist kein gültiger Code. Dein Fortschritt bleibt unverändert."; return; }
    uebernehmen(neu); sichern(); ich(); $("#meldung").textContent = "Fortschritt geladen.";
  };
  if (installieren) $("#install").onclick = () => { installieren.prompt(); installieren = null; ich(); };
  app.querySelectorAll("[data-set]").forEach(el => el.onchange = () => {
    const k = el.dataset.set;
    S.set[k] = el.type === "checkbox" ? el.checked : k === "tr" ? el.value : Number(el.value);
    S.set.t = Date.now(); TON.einstellen(S.set); sichern();
  });
}
const LIZENZ = { "CC0": "https://creativecommons.org/publicdomain/zero/1.0/", "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/", "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/" };
function kopieren(feld, meldung, ok) {
  feld.focus(); feld.select();
  const nein = () => { meldung.textContent = "Bitte den markierten Text von Hand kopieren."; };
  if (navigator.clipboard) navigator.clipboard.writeText(feld.value).then(() => { meldung.textContent = ok; }, nein); else nein();
}

/* ---------- Pyit, der Helfer ---------- */
let KI = null, kiLauf = null, kiOffen = !!(window.claude && window.claude.use); // offen = Antwort steht noch aus
function pyit() {
  const rat = HELFER.rat(S);
  app.innerHTML = `<div class="wrap seite chat"><div class="chatkopf">${puppe("wackel")}<div><h1>Pyit</h1><p>${KI ? "Frag mich zu Wörtern, Sätzen oder deinem Lernstand. Ich antworte mit Claude und kann mich irren." : "Ich kenne deinen Lernstand und helfe beim Dranbleiben."}</p></div></div>
  <div id="verlauf" class="verlauf" aria-live="polite">${S.chat.length ? S.chat.map(m => blase(m.w, m.t)).join("") : blase("pyit", rat.text) + `<div><button class="btn zwei" data-ziel="${rat.ziel}">${rat.knopf}</button></div>`}</div>
  <div class="chips">${Object.entries(HELFER.FRAGEN).map(([k, [t]]) => `<button class="chip" data-frage="${k}">${t}</button>`).join("")}
  ${KI ? KIFRAGEN.map((t, i) => `<button class="chip" data-kifrage="${i}">${t}</button>`).join("") : ""}</div>
  <form id="chatform"><textarea id="eingabe" rows="2" maxlength="1500" aria-label="${KI ? "Deine Frage an Pyit" : "Frage für Claude"}" placeholder="${KI ? "Frag Pyit etwas" : "Eigene Frage, zum Beispiel: Wann benutze ich ပါ?"}"></textarea>
  <div class="reihe"><button class="btn" id="senden">${KI ? "Senden" : "Für Claude kopieren"}</button>${KI ? "" : `<a class="btn zwei" href="https://claude.ai/new" target="_blank" rel="noopener">Claude öffnen</a>`}${S.chat.length ? `<button type="button" class="btn zwei" id="leeren">Verlauf löschen</button>` : ""}</div>
  <p role="status" id="meldung"></p>
  ${KI ? "" : `<p class="tr">${kiOffen ? "Claude wird gerade verbunden, das kann eine Minute dauern. Bis dahin geht es auch so:" : window.claude ? "Claude ist hier nicht verfügbar, dein Kontingent oder deine Freigabe könnte der Grund sein." : "Eigene Fragen beantwortet diese Fassung nicht selbst, weil dafür ein geheimer Schlüssel in der öffentlichen Seite stehen müsste."} Der kopierte Text enthält deinen Lernstand, füg ihn einfach in einen Claude-Chat ein.</p>`}</form></div>`;
  $("#chatform").onsubmit = e => {
    e.preventDefault();
    const t = $("#eingabe").value.trim();
    if (kiLauf) { kiLauf.abort(); return; }
    if (KI) { if (t) kiFragen(t); return; }
    const hilf = document.createElement("textarea");
    hilf.value = HELFER.kopiertext(S, t); hilf.className = "kopie"; hilf.setAttribute("aria-label", "Text zum Kopieren"); hilf.readOnly = true;
    app.querySelector(".kopie")?.remove(); $("#meldung").before(hilf);
    kopieren(hilf, $("#meldung"), "Kopiert. Jetzt Claude öffnen und einfügen.");
  };
  $("#eingabe").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && KI && matchMedia("(pointer:fine)").matches) { e.preventDefault(); $("#chatform").requestSubmit(); } };
  if (S.chat.length) $("#leeren").onclick = () => { S.chat = []; sichern(); pyit(); };
  if (S.chat.length) $("#verlauf").lastElementChild.scrollIntoView({ block: "center" });
}
const KIFRAGEN = ["Gib mir eine kurze Übung", "Spiel mit mir einen Mini-Dialog", "Erklär mir meinen häufigsten Fehler"];
const blase = (w, t) => `<div class="blase ${w === "ich" ? "ich" : ""}">${sicher(t)}</div>`;
function sagen(w, t) { S.chat.push({ w, t }); S.chat = S.chat.slice(-20); }
function festeFrage(k) {
  const [frage, fn] = HELFER.FRAGEN[k], a = fn(S);
  sagen("ich", frage); sagen("pyit", a.text); sichern(); pyit();
  if (a.ziel) $("#verlauf").insertAdjacentHTML("beforeend", `<div><button class="btn zwei" data-ziel="${a.ziel}">${a.knopf}</button></div>`);
}
async function kiFragen(frage) {
  if (kiLauf) return;
  const anfrage = HELFER.verlauf(S, frage), lauf = kiLauf = new AbortController();
  sagen("ich", frage); sichern(); pyit();
  $("#senden").textContent = "Anhalten";
  $("#verlauf").insertAdjacentHTML("beforeend", `<div class="blase" id="tippt">Pyit überlegt …</div>`);
  $("#tippt").scrollIntoView({ block: "center" });
  let bisher = "", fehler = "";
  try {
    const r = await KI(anfrage, { signal: lauf.signal, modelTier: "default", cache: false, onText: ({ text: t }) => { bisher = t; const b = $("#tippt"); if (b) b.textContent = t; } });
    bisher = r.text || bisher;
  } catch (e) {
    bisher = e.text || bisher;
    if (!lauf.signal.aborted) {
      fehler = HELFER.FEHLER[e.code] || "Das hat gerade nicht geklappt. Versuch es noch einmal.";
      if (e.code === "not_granted") KI = null;
    }
  }
  kiLauf = null;
  if (bisher) sagen("pyit", bisher); else S.chat.pop();
  sichern();
  if (location.hash !== "#pyit") return;
  pyit();
  if (fehler) $("#meldung").textContent = fehler;
  if (!bisher) $("#eingabe").value = frage;
}

/* ---------- Dialoge ---------- */
function dialogStarten(id) { D = { d: DIALOG[id], i: 0, falsch: 0, versucht: [] }; if (location.hash === "#dialog") dialogZeigen(); else location.hash = "dialog"; }
function dialogZeigen() {
  const { d, i } = D, zeile = d.z[i];
  $("#nav").hidden = true; app.className = "voll";
  const zeigeBis = zeile && zeile[0] === "ich" ? i : i + 1;
  const satz = z => { const s = LOGIK.satz(z[1]); return `<div class="blase ${z[0] === "ich" ? "ich" : ""}">${my(s.my)}<span class="tr">${s.tr}</span><span>${z[2]}</span>${tonBtn(s.my)}</div>`; };
  let unten;
  if (!zeile) unten = `<h3>Gespräch geschafft</h3><p>${D.falsch ? `${D.falsch} ${D.falsch === 1 ? "Antwort" : "Antworten"} im zweiten Anlauf.` : "Jede Antwort hat sofort gepasst."} Lies die Zeilen noch einmal laut, beide Rollen.</p><button class="btn" data-dialogende>Fertig</button>`;
  else if (zeile[0] === "a") unten = `<button class="btn" data-dialogweiter>Weiter</button>`;
  else {
    D.opt = D.opt || mische([zeile[1], ...(zeile[3] || [])]);
    unten = `<p>Du willst sagen: <b>${zeile[2]}</b></p><div class="wahl lang">${D.opt.map((o, k) => { const s = LOGIK.satz(o); return `<button class="opt ${D.versucht.includes(k) ? "no" : ""}" data-antwort="${k}" ${D.versucht.includes(k) ? "disabled" : ""}>${my(s.my)}${S.set.tr === "nie" ? "" : `<span class="tr">${s.tr}</span>`}</button>`; }).join("")}</div>`;
  }
  app.innerHTML = `<div class="lek"><header class="wrap"><button class="zu-btn" data-raus aria-label="Dialog beenden">×</button>${balken(i / d.z.length)}</header>
    <div class="aufgabe dialog"><h2 tabindex="-1">${d.titel}</h2><p class="tr">${d.ort}</p><div class="verlauf" aria-live="polite">${d.z.slice(0, zeigeBis).map(satz).join("")}</div></div>
    <div class="fuss"><div class="wrap">${unten}</div></div></div>`;
  const letzte = [...app.querySelectorAll(".blase")].pop();
  if (letzte && i) letzte.scrollIntoView({ block: "center" });
  if (zeile && zeile[0] === "a" && D.gesagt !== i) { D.gesagt = i; TON.sprich(LOGIK.satz(zeile[1]).my); }
}
function dialogAntwort(k) {
  const z = D.d.z[D.i];
  if (D.opt[k] === z[1]) { TON.sprich(LOGIK.satz(z[1]).my); if (S.set.klang) TON.klang(true); D.i++; D.opt = null; D.versucht = []; }
  else { if (S.set.klang) TON.klang(false); if (!D.versucht.length) D.falsch++; D.versucht.push(k); }
  dialogZeigen();
}
function dialogEnde() {
  const n = D.d.z.filter(z => z[0] === "ich").length;
  S.fertig[D.d.id] = Math.max(S.fertig[D.d.id] || 0, Math.round((n - D.falsch) / n * 100));
  S.tage[tag()] = (S.tage[tag()] || 0) + 10;
  sichern(); gehe("lernen");
}

/* ---------- Lektion ---------- */
function starten(id, q) {
  if (!q.length) return gehe("ueben");
  if (!(S.cur && S.cur.id === id && id !== "ueben")) S.cur = { id, q, i: 0, falsch: [] };
  L = {}; sichern();
  TON.vorladen([...new Set(S.cur.q.flatMap(x => x.ids || x.id).filter(i => ITEMS[i]).map(i => ITEMS[i].my))]);
  gehe("lektion"); scrollTo(0, 0);
}
function ziel(z) {
  if (z === "weiter") { L = {}; return gehe("lektion"); }
  if (z.startsWith("ueben:")) return starten("ueben", LOGIK.uebungBauen(S, z.slice(6), TON.pruefbar));
  starten(z, LOGIK.lektionBauen(S, LEK[z], TON.pruefbar));
}
const trZeigen = id => S.set.tr === "immer" || S.set.tr === "auto" && (S.srs[id]?.b || 0) < 3;
/* Bei Schriftzeichen und Tönen wäre die Umschrift schon die Lösung. */
const trDarf = it => !it.z || it.gruppe === "ziffern";
const balken = x => `<div class="balken" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(x * 100)}"><i style="width:${x * 100}%"></i></div>`;
const bedeutung = it => `${my(it.my)} <span class="tr">${it.tr}</span>${it.de !== it.tr ? " = " + (it.z ? it.de.replace(it.tr, "").replace(/[()]/g, "").trim() || it.de : it.de) : ""}`;
function aufgabe() {
  const c = S.cur, x = c.q[c.i], it = ITEMS[x.id];
  TON.verwerfen();
  $("#nav").hidden = true; app.className = "voll"; L.zu = false; L.gezaehlt = false; L.x = x;
  let h = "", unten = "";
  const weiter = `<button class="btn" data-weiter>Weiter</button>`;
  if (x.t === "tipp") {
    h = `<div class="frage tipp">${puppe("wackel")}</div><h2 tabindex="-1">Kurz erklärt</h2><p class="notiz">${text(LEK[x.id].tipp)}</p>`; unten = weiter;
  } else if (x.t === "neu") {
    const ton = tonBtn(it.my) + (TON.hoerbar(it.my) && TON.computer(it.my) ? `<small class="tr">Computerstimme${TON.unsicher(it.my) ? ", hier unsicher" : ""}</small>` : "");
    h = `<h2 tabindex="-1">${it.z ? "Neues Zeichen" : it.teile.length > 1 ? "Neuer Satz" : "Neues Wort"}</h2><div class="frage">${my(it.my, "gross " + (it.z ? "kurz" : ""))}<span class="tr">${it.tr}</span>${it.de !== it.tr ? `<span class="de">${it.de}</span>` : ""}</div>
      <div class="reihe mitte">${ton}<button class="btn zwei" data-aufnahme>Selbst einsprechen</button></div><div class="mikro" role="status"></div>${it.notiz ? `<p class="notiz">${text(it.notiz)}</p>` : ""}${it.gruppe === "zeichen" && it.my.length === 1 && LOGIK.LAUT[it.my] ? `<p class="notiz">${nameVon(it.my)}</p>` : ""}`;
    unten = weiter; TON.sprich(it.my);
  } else if (x.t === "mc") {
    const q = x.q === "au" && (L.still || !TON.hoerbar(it.my)) ? (x.a === "my" ? "de" : "my") : x.q;
    const titel = q === "au" ? "Was hörst du?" : it.gruppe === "ton" ? (q === "my" ? "Welcher Ton ist das?" : "Welche Silbe hat diesen Ton?") : it.gruppe === "ziffern" ? "Welche Ziffer ist das?" : it.z ? (q === "my" ? "Wie liest man das?" : "Welches Zeichen klingt so?") : q === "my" ? "Was heißt das?" : "Wie sagt man das auf Burmesisch?";
    const lang = x.o.some(i => (x.a === "my" ? ITEMS[i].my : ITEMS[i].de).length > 20);
    h = `<h2 tabindex="-1">${titel}</h2><div class="frage">${q === "au" ? tonBtn(it.my, "xl") : q === "my" ? my(it.my, "gross " + (it.z ? "kurz" : "")) + (trDarf(it) && trZeigen(x.id) ? `<span class="tr">${it.tr}</span>` : "") + (it.z ? "" : tonBtn(it.my)) : `<span class="de">${it.de}</span>`}</div>
      <div class="wahl ${lang ? "lang" : ""}">${x.o.map(i => `<button class="opt ${it.z ? "z" : ""}" data-opt="${i}">${x.a === "my" ? my(ITEMS[i].my) + (trDarf(it) && trZeigen(i) && q !== "au" ? `<span class="tr">${ITEMS[i].tr}</span>` : "") : ITEMS[i].de}</button>`).join("")}</div>
      ${q === "au" ? `<button class="link" data-still>Ich kann gerade nichts hören</button>` : ""}`;
    if (q === "au") TON.sprich(it.my);
  } else if (x.t === "paare") {
    L.offen = x.ids.length; L.wahl = null; L.fehl = [];
    const li = mische(x.ids), re = mische(x.ids);
    h = `<h2 tabindex="-1">Finde die Paare</h2><div class="paare">${li.map((a, k) => `<button class="opt" data-paar="my" data-id="${a}">${my(ITEMS[a].my)}${trDarf(ITEMS[a]) && trZeigen(a) ? `<span class="tr">${ITEMS[a].tr}</span>` : ""}</button><button class="opt" data-paar="de" data-id="${re[k]}">${ITEMS[re[k]].de}</button>`).join("")}</div>`;
  } else if (x.t === "schreib") {
    h = `<h2 tabindex="-1">Fahre das Zeichen nach</h2><p class="mitteltext">${it.tr}. Die Reihenfolge der Striche prüft die App nicht.</p><div class="tafel"><canvas id="tafel" aria-label="Schreibfläche für ${it.tr}"></canvas></div>
      <div class="reihe mitte"><button class="btn zwei" data-wischen>Neu anfangen</button><button class="btn zwei" data-weiter>Überspringen</button></div>`;
    unten = `<button class="btn" data-schreibfertig disabled>Prüfen</button>`;
  } else {
    L.satz = [];
    h = `<h2 tabindex="-1">Baue den Satz</h2><div class="frage"><span class="de">${it.de}</span></div><div class="satz" id="satz" role="group" aria-label="Dein Satz"></div><div class="teile" id="teile" role="group" aria-label="Bausteine"></div>`;
    unten = `<button class="btn" data-pruefen disabled>Prüfen</button>`;
  }
  app.innerHTML = `<div class="lek"><header class="wrap"><button class="zu-btn" data-raus aria-label="Lektion unterbrechen">×</button>${balken(c.i / c.q.length)}<button class="zurueck" data-vorige ${c.i ? "" : "disabled"}>Zurück</button></header>
    <div class="aufgabe">${h}</div><div class="fuss" id="fuss" ${unten ? "" : "hidden"}><div class="wrap" aria-live="polite">${unten}</div></div></div>`;
  $(".aufgabe h2").focus({ preventScroll: true });
  if (x.t === "bau") teileMalen();
  if (x.t === "schreib") tafelBauen(it.my);
}
/* Zurückblättern: Frühere Aufgaben kann man ansehen, aber nicht neu beantworten. So zählt nichts doppelt. */
function vorige() {
  const c = S.cur;
  if (L.schau === undefined) { L.schau = L.gezaehlt ? c.i - 1 : c.i; L.beantwortet = L.zu; }
  if (L.schau > 0) { L.schau--; rueckschau(); }
}
function naechste() {
  const c = S.cur, jetzt = L.gezaehlt ? c.i - 1 : c.i;
  L.schau++;
  if (L.schau < jetzt) return rueckschau();
  const fertig = L.beantwortet; L.schau = undefined;
  if (fertig) weiter(); else { aufgabe(); scrollTo(0, 0); }
}
function rueckschau() {
  const c = S.cur, x = c.q[L.schau], it = ITEMS[x.id];
  TON.stopp(); TON.verwerfen(); L.zu = true;
  const karte = x.t === "tipp" ? `<p class="notiz">${text(LEK[x.id].tipp)}</p>`
    : x.t === "paare" ? `<ul class="liste">${x.ids.map(i => ITEMS[i]).map(i => `<li><span>${my(i.my)}<br><span class="tr">${i.tr}</span></span><span>${i.de}</span>${tonBtn(i.my)}</li>`).join("")}</ul>`
    : `<div class="frage">${my(it.my, "gross " + (it.z ? "kurz" : ""))}<span class="tr">${it.tr}</span>${it.de !== it.tr ? `<span class="de">${it.de}</span>` : ""}</div><div class="reihe mitte">${tonBtn(it.my)}</div>${it.notiz ? `<p class="notiz">${text(it.notiz)}</p>` : ""}`;
  app.innerHTML = `<div class="lek"><header class="wrap"><button class="zu-btn" data-raus aria-label="Lektion unterbrechen">×</button>${balken(L.schau / c.q.length)}<button class="zurueck" data-vorige ${L.schau ? "" : "disabled"}>Zurück</button></header>
    <div class="aufgabe"><h2 tabindex="-1">Noch einmal ansehen</h2>${karte}</div><div class="fuss"><div class="wrap"><button class="btn" data-vor>Weiter</button></div></div></div>`;
  $(".aufgabe h2").focus({ preventScroll: true }); scrollTo(0, 0);
}
function teileMalen() {
  const t = L.x.teile, stein = (i, w) => `<button class="opt" data-${w}="${i}">${my(t[i][0])}<span class="tr">${t[i][1]}</span></button>`;
  $("#satz").innerHTML = L.satz.map(i => stein(i, "zurueck")).join("");
  $("#teile").innerHTML = t.map((_, i) => i).filter(i => !L.satz.includes(i)).map(i => stein(i, "teil")).join("");
  $("[data-pruefen]").disabled = !L.satz.length;
}
/* Nachfahren: Vergleicht die Striche auf einem groben Raster mit dem Zeichen. */
async function tafelBauen(z) {
  const c = $("#tafel"), x = L.x, B = 300;
  c.width = c.height = B * 2;
  const g = c.getContext("2d"), farbe = getComputedStyle(c);
  const schrift = `400 ${B * 1.02}px "Noto Sans Myanmar","Myanmar Text",sans-serif`;
  try { await document.fonts.load(schrift, z); } catch { /* Ersatzschrift */ }
  if (L?.x !== x || !c.isConnected) return;
  const T = L.tafel = { striche: [], z };
  g.scale(2, 2); g.font = schrift;
  const m = g.measureText(z), hoehe = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, breite = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const k = Math.min(1, 240 / breite, 240 / hoehe);
  T.zeichen = (g, dick) => {
    g.save(); g.font = schrift; g.translate(B / 2, B / 2); g.scale(k, k);
    const px = -breite / 2 + m.actualBoundingBoxLeft, py = -hoehe / 2 + m.actualBoundingBoxAscent;
    g.fillText(z, px, py);
    if (dick) { g.lineWidth = dick; g.lineJoin = "round"; g.strokeText(z, px, py); }
    g.restore();
  };
  T.linien = (g, w) => { g.lineWidth = w; g.lineCap = g.lineJoin = "round"; for (const s of T.striche) { g.beginPath(); s.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); if (s.length === 1) g.lineTo(s[0][0] + .1, s[0][1]); g.stroke(); } };
  T.malen = () => { g.clearRect(0, 0, B, B); g.fillStyle = farbe.color; g.globalAlpha = .16; T.zeichen(g); g.globalAlpha = 1; g.strokeStyle = farbe.borderTopColor; T.linien(g, 13); const b = $("[data-schreibfertig]"); if (b) b.disabled = !T.striche.length; };
  const ort = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * B, (e.clientY - r.top) / r.height * B]; };
  let zieht = null;
  c.onpointerdown = e => { if (L.zu || zieht !== null) return; e.preventDefault(); zieht = e.pointerId; try { c.setPointerCapture(e.pointerId); } catch { /* egal */ } T.striche.push([ort(e)]); T.malen(); };
  c.onpointermove = e => { if (e.pointerId !== zieht) return; T.striche[T.striche.length - 1].push(ort(e)); T.malen(); };
  c.onpointerup = c.onpointercancel = e => { if (e.pointerId === zieht) zieht = null; };
  T.malen();
}
function schreibWertung(T) {
  const n = 100, bild = f => { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d", { willReadFrequently: true }); g.scale(n / 300, n / 300); g.fillStyle = g.strokeStyle = "#000"; f(g); const d = g.getImageData(0, 0, n, n).data; return Array.from({ length: n * n }, (_, i) => d[i * 4 + 3] > 90); };
  const soll = bild(g => T.zeichen(g)), weit = bild(g => T.zeichen(g, 46)), ist = bild(g => T.linien(g, 46)), fein = bild(g => T.linien(g, 8));
  const anteil = (a, b) => { let s = 0, t = 0; a.forEach((x, i) => { if (x) { s++; if (b[i]) t++; } }); return s ? t / s : 0; };
  return { deckung: anteil(soll, ist), treue: anteil(fein, weit) };
}
function schreibFertig() {
  const w = schreibWertung(L.tafel), gut = w.deckung >= .85 && w.treue >= .8;
  if (!gut && !L.x.zweit) {
    L.x.zweit = true; if (S.set.klang) TON.klang(false);
    $("#fuss").firstElementChild.innerHTML = `<p>${w.treue < .8 ? "Du bist neben die Linie geraten." : "Da fehlt noch ein Stück."} Fahr das graue Zeichen einmal ganz nach.</p><button class="btn" data-schreibfertig disabled>Prüfen</button>`;
    L.tafel.striche = []; L.tafel.malen(); return;
  }
  antwort(gut, []);
}
function antwort(gut, falschIds) {
  const x = L.x, c = S.cur, mal = (x.n || 0) + 1; L.zu = true;
  // Falsches kommt am Ende noch einmal, aber höchstens zweimal, sonst hängt man fest.
  const nochmal = !gut && x.t !== "paare" && x.t !== "schreib" && mal <= 2;
  if (!gut) {
    falschIds.forEach(i => { if (!c.falsch.includes(i)) c.falsch.push(i); });
    if (nochmal) c.q.push(x.t === "mc" ? { ...x, n: mal, o: mische(x.o) } : { ...x, n: mal });
  }
  if (S.set.klang) TON.klang(gut);
  const it = ITEMS[x.id];
  if (it) TON.sprich(it.my);
  app.querySelectorAll(".aufgabe .opt, .aufgabe .reihe .btn, .link").forEach(b => { b.disabled = true; });
  const f = $("#fuss"); f.hidden = false; f.className = "fuss " + (gut ? "ok" : "no");
  const titel = gut ? (x.t === "schreib" ? "Gut getroffen" : "Richtig") : x.t === "schreib" ? "Noch wacklig, das wird mit Übung" : x.t === "paare" ? "Geschafft, aber mit Fehlern" : nochmal ? "Noch nicht, das kommt gleich noch einmal" : "Noch nicht, das übst du morgen wieder";
  f.firstElementChild.innerHTML = `<h3>${titel}</h3>${it ? `<p>${bedeutung(it)}</p>` : ""}<button class="btn" data-weiter>Weiter</button>`;
  $("#fuss [data-weiter]").focus({ preventScroll: true });
  // Schon jetzt weiterzählen: Wer hier abbricht, bekommt dieselbe Frage nicht noch einmal gewertet.
  if (c.i + 1 < c.q.length) { c.i++; L.gezaehlt = true; sichern(); }
}
function weiter() {
  const c = S.cur;
  if (L.gezaehlt) L.gezaehlt = false; else c.i++;
  if (c.i >= c.q.length) return fertig();
  sichern(); aufgabe(); scrollTo(0, 0);
}
function fertig() {
  const c = S.cur, dlgVor = DIALOGE.filter(d => LOGIK.dialogOffen(S, d)).length, e = LOGIK.abschliessen(S, c);
  sichern(); TON.stopp(); L.zu = true;
  const falsch = e.falsch.slice(0, 5).map(i => ITEMS[i]), f = LOGIK.faellig(S).length, neuDlg = DIALOGE.filter(d => LOGIK.dialogOffen(S, d)).length > dlgVor;
  app.innerHTML = `<div class="ende"><div>${puppe("wackel")}<h1 tabindex="-1">${!e.bestanden ? "Noch nicht ganz" : e.quote === 100 ? "Fehlerfrei!" : "Geschafft"}</h1>
    <p>${HELFER.nachher(S, e)}</p>
    <div class="werte"><span><b>+${e.pkt}</b> Punkte</span><span><b>${e.quote} %</b> richtig</span><span>${tage(LOGIK.serie(S))}</span></div>
    ${falsch.length ? `<div><h3>Noch einmal ansehen</h3>${falsch.map(i => `<p>${bedeutung(i)}</p>`).join("")}</div>` : ""}
    ${neuDlg ? "<p>Ein neuer Dialog ist offen.</p>" : ""}${c.id === "ueben" && f ? `<button class="btn zwei" data-ziel="ueben:faellig">Weiter wiederholen, noch ${f}</button>` : ""}
    <button class="btn" data-heim>Weiter</button></div></div>`;
  $("[data-heim]").focus({ preventScroll: true });
}

/* ---------- Eigene Stimme ---------- */
async function aufnahme(b) {
  if (b.dataset.aufnahme === "an") return TON.aufnahmeEnde();
  const hilfe = app.querySelector(".mikro");
  b.disabled = true; hilfe.innerHTML = "";
  try {
    await TON.aufnehmen(() => { if (b.isConnected) aufnahmeFertig(b); });
    if (!b.isConnected) return TON.verwerfen();
    b.disabled = false; b.dataset.aufnahme = "an"; b.textContent = "Aufnahme läuft, stopp"; b.classList.add("an");
  } catch (e) {
    if (!b.isConnected) return;
    b.disabled = false; b.textContent = "Noch einmal versuchen";
    hilfe.innerHTML = `<div class="notiz"><h3>Kein Zugriff aufs Mikrofon</h3><p>${mikroHilfe(e.name)}</p>
      <label class="btn zwei">Mit der Recorder-App aufnehmen<input type="file" accept="audio/*" capture data-datei></label></div>`;
  }
}
function aufnahmeFertig(b) {
  b.dataset.aufnahme = ""; b.textContent = "Noch einmal einsprechen"; b.classList.remove("an");
  if (!$("[data-eigene]")) b.insertAdjacentHTML("afterend", `<button class="btn zwei" data-eigene>Mich anhören</button>`);
  TON.eigeneSpielen();
}
/* Sagt je nach Ursache, was wirklich hilft. */
function mikroHilfe(name) {
  if (name === "NotFoundError") return "Dieses Gerät meldet kein Mikrofon. Schließ eins an oder prüf die Verbindung.";
  if (name === "NotReadableError" || name === "AbortError") return "Eine andere App benutzt das Mikrofon gerade. Beende Anrufe und Aufnahmen und versuch es noch einmal.";
  if (window.claude) return "In der Claude-App ist das Mikrofon für diese Seite gesperrt, das kannst du dort nicht umstellen. Öffne den Link der Seite stattdessen in Chrome und tippe dort auf „Zulassen“. Hast du gerade schon zugestimmt, versuch es noch einmal.";
  if (name === "NotAllowedError") return "Der Zugriff ist abgelehnt. In Chrome: Tippe auf das Symbol links neben der Adresse, dann auf „Berechtigungen“ und erlaube das Mikrofon. In der installierten App: Halte das App-Symbol gedrückt, öffne die App-Info und dort die Berechtigungen.";
  return "Dieser Browser kann hier nicht aufnehmen. Versuch es mit einem aktuellen Chrome.";
}
document.addEventListener("change", ev => {
  const d = ev.target; if (!("datei" in d.dataset) || !d.files[0]) return;
  TON.eigeneSetzen(d.files[0]); aufnahmeFertig(app.querySelector("[data-aufnahme]")); d.value = "";
});

/* ---------- Bedienung ---------- */
document.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.sprich) return void TON.sprich(d.sprich);
  if (d.ziel) return ziel(d.ziel);
  if (d.dialog) return dialogStarten(d.dialog);
  if (d.gehe) return gehe(d.gehe);
  if (d.frage) return kiLauf ? undefined : festeFrage(d.frage);
  if (d.kifrage) return void kiFragen(KIFRAGEN[d.kifrage]);
  if (d.spur) { spur = d.spur; lernen(); return $(`[data-spur=${spur}]`).focus(); }
  if (d.buchstabe) {
    const n = LOGIK.NAMEN[d.buchstabe];
    // Der Name beginnt mit dem Laut und ist deutlicher als die sehr kurze Silbe allein.
    TON.sprich(n && TON.computer(d.buchstabe) ? n[0] : d.buchstabe);
    $("#buchstabe").innerHTML = `${my(d.buchstabe)} <b>${LOGIK.LAUT[d.buchstabe]}</b> ${nameVon(d.buchstabe)}`; return;
  }
  if (d.urteil) {
    if (urteile[d.id] === d.urteil) delete urteile[d.id]; else urteile[d.id] = d.urteil;
    try { localStorage.setItem(URTEIL, JSON.stringify(urteile)); } catch { /* nur für diesen Besuch */ }
    return b.parentElement.querySelectorAll("[data-urteil]").forEach(x => x.setAttribute("aria-pressed", urteile[d.id] === x.dataset.urteil));
  }
  if ("urteilkopie" in d) return urteilKopieren();
  if ("heim" in d || "raus" in d) return gehe("lernen");
  if (D) {
    if ("dialogweiter" in d) { D.i++; dialogZeigen(); }
    else if ("dialogende" in d) dialogEnde();
    else if (d.antwort) dialogAntwort(+d.antwort);
    return;
  }
  if ("aufnahme" in d) return void aufnahme(b);
  if ("eigene" in d) return TON.eigeneSpielen();
  if (!L) return;
  if ("vorige" in d) return vorige();
  if ("vor" in d) return naechste();
  if ("weiter" in d) return weiter();
  if (L.zu) return;
  if ("still" in d) { L.still = true; TON.stopp(); return aufgabe(); }
  if ("wischen" in d) { if (L.tafel) { L.tafel.striche = []; L.tafel.malen(); } return; }
  if ("schreibfertig" in d) return schreibFertig();
  if (d.opt) {
    const gut = d.opt === L.x.id;
    b.classList.add(gut ? "ok" : "no");
    if (!gut) app.querySelectorAll("[data-opt]").forEach(o => { if (o.dataset.opt === L.x.id) o.classList.add("ok"); });
    return antwort(gut, [L.x.id]);
  }
  if (d.paar) {
    const v = L.wahl;
    if (d.paar === "my") TON.sprich(ITEMS[d.id].my);
    if (!v || v.dataset.paar === d.paar) { v?.classList.remove("an"); L.wahl = v === b ? null : b; if (L.wahl) b.classList.add("an"); return; }
    L.wahl = null; v.classList.remove("an");
    if (v.dataset.id === d.id) {
      [v, b].forEach(e => { e.disabled = true; e.classList.add("ok", "weg"); });
      if (!--L.offen) antwort(!L.fehl.length, L.fehl);
    } else {
      const m = d.paar === "my" ? d.id : v.dataset.id; if (!L.fehl.includes(m)) L.fehl.push(m);
      [v, b].forEach(e => { e.classList.add("no"); setTimeout(() => e.classList.remove("no"), 500); }); if (S.set.klang) TON.klang(false);
    }
    return;
  }
  if (d.teil) { L.satz.push(+d.teil); TON.sprich(L.x.teile[d.teil][0]); return teileMalen(); }
  if (d.zurueck) { L.satz = L.satz.filter(i => i !== +d.zurueck); return teileMalen(); }
  if ("pruefen" in d) antwort(L.satz.map(i => L.x.teile[i][0]).join(" ") === ITEMS[L.x.id].my, [L.x.id]);
});
document.addEventListener("keydown", ev => {
  if (!(L || D) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (ev.key === "Escape") return gehe("lernen");
  if (/^[1-4]$/.test(ev.key)) app.querySelectorAll("[data-opt],[data-antwort]")[ev.key - 1]?.click();
  else if (ev.key === "Enter" && !ev.target.closest("button,a,summary")) app.querySelector(".fuss .btn,[data-heim]")?.click();
});

/* ---------- Start ---------- */
TON.beiWechsel(() => { if (!L && !D && location.hash !== "#pyit" && document.activeElement?.id !== "such" && document.activeElement?.id !== "code") zeigen(); });
zeigen();
if (window.claude && window.claude.use) {
  // Kommt erst später an und kann ausbleiben, die App läuft bis dahin ohne.
  window.claude.use("sample").then(s => {
    KI = s; kiOffen = false; if (location.hash !== "#pyit") return;
    const t = $("#eingabe")?.value || ""; pyit(); $("#eingabe").value = t;
  }).catch(() => { kiOffen = false; });
  ABGLEICH.starten();
} else if ("serviceWorker" in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => { /* ohne Offline-Modus weiter */ });
