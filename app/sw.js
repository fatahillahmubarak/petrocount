// Petrocount service worker: keeps the app usable offline.
// Own files (the app page, icons): network first, so a running Jalankan-Petrocount.bat always serves the newest
// version straight away; without the server the last saved copy opens (offline).
// Fonts and the TIFF decoder from CDNs: cached the first time they load.
const CACHE = "petrocount-v1.8";
const SHELL = ["./Petrocount.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const own = new URL(req.url).origin === self.location.origin;
  e.respondWith(caches.open(CACHE).then(async c => {
    if (own) {
      try { const r = await fetch(req, {cache: "no-store"}); if (r && r.ok) c.put(req, r.clone()); return r; }
      catch (err) { const hit = await c.match(req, {ignoreSearch: true}); if (hit) return hit; throw err; }
    }
    const hit = await c.match(req, {ignoreSearch: true});
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
