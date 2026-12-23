/* Kural Kurabiyesi — service worker (yüklenebilir web uygulaması / PWA)
   Arayüz dosyalarını önbelleğe alır; her zaman önce ağdan dener (güncel sürüm), ağ yoksa önbellekten açar.
   /api/ istekleri ve başka sitelere giden istekler hiç önbelleğe alınmaz. */
const CACHE = "kural-kurabiyesi-v1";
const SHELL = [
  "./index.html",
  "./asistan.css",
  "./asistan.js",
  "./manifest.webmanifest",
  "./assets/logo.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("kural-kurabiyesi-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (!url.pathname.startsWith(new URL("./", self.location).pathname)) return; // yalnızca /asistan/ kapsamı

  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp.ok && resp.type === "basic") {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return resp;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
      )
  );
});
