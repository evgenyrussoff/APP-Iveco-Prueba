/* Service worker de Iveco. La versión sale de config.js (única fuente): al cambiar APP_VERSION se crea una caché nueva.
   La instalación es atómica: si falla la descarga de cualquier archivo, se conserva la versión anterior. */
importScripts("config.js");
const VERSION = (typeof CONFIG !== "undefined" && CONFIG.APP_VERSION) || "0";
const CACHE = "iveco-v" + VERSION + "-cache";
const ASSETS = ["./","./index.html","./style.css","./enhance.css","./contrast.css","./app.js","./enhance.js","./payroll.js","./update.js","./i18n.js","./config.js","./manifest.json","./manifest-es.json","./manifest-pt.json","./icon-192.png","./icon-512.png","./camion_iveco.jpg"];

self.addEventListener("install", e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  try {
    // cache:"reload" evita que el navegador use copias antiguas de su caché HTTP (GitHub Pages las conserva unos minutos)
    await Promise.all(ASSETS.map(async url => {
      const res = await fetch(new Request(url, { cache: "reload" }));
      if (!res.ok) throw new Error("No se pudo descargar " + url);
      await cache.put(url, res);
    }));
  } catch (err) {
    await caches.delete(CACHE);   // instalación incompleta: se descarta y se conserva la versión actual
    throw err;
  }
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.searchParams.has("__nocache")) return;   // comprobación de versión: siempre a la red
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); }
    catch (err) { return (req.mode === "navigate" && await cache.match("./index.html")) || Response.error(); }
  })());
});
