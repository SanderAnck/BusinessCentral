/* AL Academy service worker (gegenereerd bij de build). */
const VERSION = '__VERSION__';
const BASE = '__BASE__';
const CACHE = 'ala-' + VERSION;
const PRECACHE = __PRECACHE__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      // Per bestand, zodat één mislukte download niet alles blokkeert.
      await Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
    }),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('ala-') && k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      let path = url.pathname;
      // /hoofdstuk/2-4 -> /hoofdstuk/2-4/
      if (req.mode === 'navigate' && !path.endsWith('/') && !path.split('/').pop().includes('.')) path += '/';
      const cached = await cache.match(path, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res.ok) cache.put(path, res.clone());
        return res;
      } catch (err) {
        if (req.mode === 'navigate') {
          return (await cache.match(BASE + '404.html')) || (await cache.match(BASE)) || Response.error();
        }
        return Response.error();
      }
    })(),
  );
});
