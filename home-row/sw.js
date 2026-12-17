// Keeps Home Row playable offline. Serves the saved copy at once and refreshes it
// in the background, so an update appears on the visit after it is published.
const PREFIX = "home-row-", CACHE = PREFIX + "v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-512.png"];

self.addEventListener("install", e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

// Other projects on the same github.io address share this storage, so only remove our own.
self.addEventListener("activate", e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = caches.open(CACHE).then(async c => {
    const r = await fetch(e.request);
    if (r.ok) await c.put(e.request, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request, { ignoreSearch: true }))
    .then(saved => saved || fresh));
});
