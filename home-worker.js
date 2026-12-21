// Only the public, self-contained homepage is cached. Other projects on the
// same GitHub Pages origin and the user's IndexedDB records are out of scope.
const home = self.registration.scope;
const cacheName = "frontier-home:complete:" + home;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const response = await fetch(home, { cache: "reload" });
    if (!response.ok) throw new Error("Homepage unavailable");
    const cache = await caches.open(cacheName);
    await cache.put(home, response);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // Retire only this site's old preview-only homepage, never browser records.
    const retired = await caches.delete("frontier-home:" + home);
    await self.clients.claim();
    if (retired) {
      const clients = await self.clients.matchAll({ type: "window" });
      for (const client of clients) client.postMessage("frontier-update");
    }
  })());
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
