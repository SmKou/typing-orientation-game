// Offline support: answer from the saved copy at once, and refresh it in the background.
// All of a user's GitHub Pages projects share one origin, hence the prefix on the cache name.
const CACHE = 'key-change-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('key-change-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  const refresh = (async () => {
    const response = await fetch(event.request, { cache: 'no-cache' });
    if (response.ok) await (await caches.open(CACHE)).put(event.request, response.clone());
    return response;
  })();
  event.waitUntil(refresh.catch(() => {}));
  event.respondWith((async () => (await (await caches.open(CACHE)).match(event.request, { ignoreSearch: true })) || refresh)());
});
