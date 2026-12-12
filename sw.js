const BUILD = "132";
const CACHE_NAME = `shitong-cloud-v${BUILD}`;
const scope = new URL(self.registration.scope);
const pages = new Set(["", "index.html", "courier.html", "factory.html", "track.html", "p.html"]);
const assets = new Set([
  "app.js",
  "styles.css",
  "local-ui.js",
  "local-ui.css",
  "mobile-ui.js",
  "mobile-ui.css",
  "student-ui.css",
  "assets/laundry-room.svg",
  "floating-search.css",
  "vendor/xlsx.full.min.js",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => /^shitong-cloud-v\d+$/.test(key) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function readCache(key) {
  try {
    const cache = await caches.open(CACHE_NAME);
    return await cache.match(key);
  } catch {
    return undefined;
  }
}

function remember(event, key, response) {
  if (response.ok && !response.redirected && response.status !== 206) {
    const copy = response.clone();
    event.waitUntil(caches.open(CACHE_NAME)
      .then((cache) => cache.put(key, copy))
      .catch(() => {}));
  }
  return response;
}

async function openPage(event, key) {
  try {
    const response = await fetch(event.request, { cache: "no-cache" });
    return remember(event, key, response);
  } catch {
    return await readCache(key) || Response.error();
  }
}

async function openAsset(event) {
  const cached = await readCache(event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  return remember(event, event.request, response);
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path = url.pathname.slice(scope.pathname.length);

  if (event.request.mode === "navigate" && pages.has(path)) {
    const key = new URL(path || "index.html", scope).href;
    event.respondWith(openPage(event, key));
  } else if (assets.has(path) && url.search === `?v=${BUILD}`) {
    event.respondWith(openAsset(event));
  }
});
