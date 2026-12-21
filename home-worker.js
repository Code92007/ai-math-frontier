// Only the public, self-contained homepage is cached. Other projects on the
// same GitHub Pages origin and the user's IndexedDB records are out of scope.
const home = self.registration.scope;
const cacheName = "frontier-home:" + home;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(home)));
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || request.mode !== "navigate" || request.url !== home) return;

  const cached = caches.open(cacheName).then(cache => cache.match(home)).catch(() => null);
  const network = fetch(home, { cache: "no-cache" });
  // Clone before handing the network response to the browser on cache misses.
  const refresh = network.then(async response => {
    if (!response.ok || response.redirected || !response.headers.get("content-type")?.includes("text/html")) return;
    const copy = response.clone();
    const previous = await cached;
    const tag = response.headers.get("etag") || response.headers.get("last-modified");
    if (tag && tag === (previous?.headers.get("etag") || previous?.headers.get("last-modified"))) return;
    const cache = await caches.open(cacheName);
    await cache.put(home, copy);
    if (previous && tag && event.resultingClientId) {
      const client = await self.clients.get(event.resultingClientId);
      client?.postMessage("frontier-update");
    }
  });
  event.waitUntil(refresh.catch(() => {}));
  event.respondWith(cached.then(response => response || network));
});
