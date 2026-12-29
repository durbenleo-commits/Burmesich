/* Offline-Speicher. Bei jeder Änderung an der App VERSION erhöhen, sonst sehen Nutzer die alte Fassung. */
const VERSION = "burmesisch-app-6";
const DATEIEN = [
  "./", "index.html", "style.css", "data.js", "audio.js", "logik.js", "ton.js", "stimme.js", "helfer.js", "abgleich.js", "app.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png",
  "fonts/noto-sans-myanmar-myanmar-400-normal.woff2", "fonts/noto-sans-myanmar-myanmar-600-normal.woff2",
  "fonts/baloo-2-latin-wght-normal.woff2", "fonts/baloo-2-latin-ext-wght-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(DATEIEN.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("burmesisch-app-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION)
    .then(c => c.match(e.request, { ignoreSearch: true }))
    .then(r => r || fetch(e.request)));
});
