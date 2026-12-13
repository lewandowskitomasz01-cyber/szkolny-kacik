// Szkolny Kącik – działanie offline. Zmień wersję po każdej aktualizacji materiałów.
const CACHE = "szkolny-kacik-v8";
const FILES = ["./", "index.html", "grecja.html", "przymiotniki.html", "skala.html", "present-simple.html", "biologia-odzywianie.html", "sprawdzian-figury.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Najpierw sieć (świeże materiały), a bez internetu – kopia z pamięci.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
