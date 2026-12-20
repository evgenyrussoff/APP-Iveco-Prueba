/* Service worker de Iveco.
   - La versión sale de config.js (única fuente): al cambiar APP_VERSION se crea una caché nueva.
   - No hay lista de archivos que mantener: al instalar, el SW parte de index.html y descubre solo los archivos de la app
     (scripts, hojas de estilo, iconos, manifiestos, imágenes de los CSS...). Cualquier archivo nuevo que enlaces desde la app se incluye solo.
   - La instalación es atómica: si falla la descarga de un archivo imprescindible, se conserva la versión anterior. */
importScripts("config.js");
const VERSION = (typeof CONFIG !== "undefined" && CONFIG.APP_VERSION) || "0";
const CACHE = "iveco-v" + VERSION + "-cache";
const SCOPE = new URL("./", self.registration ? self.registration.scope : self.location.href);
const FILE_EXT = /\.(?:js|css|json|png|jpe?g|webp|gif|svg|ico|woff2?|mp3|mp4|html)$/i;
const MAX_FILES = 300;

// Referencias a otros archivos dentro de un texto. strict = si falta, la instalación falla (HTML y CSS); si no, se intenta sin más (JS, JSON).
function refsIn(text, kind) {
  const out = [];
  if (kind === "html") {
    for (const m of text.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) out.push(m[1]);
  } else if (kind === "css") {
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) out.push(m[1]);
    for (const m of text.matchAll(/@import\s+["']([^"']+)["']/gi)) out.push(m[1]);
  } else {
    for (const m of text.matchAll(/["'`]((?:\.{0,2}\/)?[A-Za-z0-9_\-\/.${}]+\.(?:js|css|json|png|jpe?g|webp|gif|svg|ico|woff2?|html))["'`]/g)) out.push(m[1]);
  }
  return out;
}
function resolveLocal(ref, from) {
  if (!ref || /^(?:data:|blob:|mailto:|tel:|javascript:|#)/i.test(ref) || ref.includes("${")) return null;
  let u; try { u = new URL(ref, from); } catch (e) { return null; }
  if (u.origin !== SCOPE.origin || !u.pathname.startsWith(SCOPE.pathname)) return null;
  u.hash = ""; u.search = "";
  return u.href;
}
const kindOf = (url, type) => /\.html?$|\/$/.test(new URL(url).pathname) || /text\/html/.test(type) ? "html" : /\.css$/i.test(url) ? "css" : /\.(?:js|json)$/i.test(url) ? "js" : null;

async function precache(cache) {
  const seen = new Set(), queue = [], langs = new Set();
  const add = (url, strict) => { if (url && !seen.has(url) && seen.size < MAX_FILES) { seen.add(url); queue.push({ url, strict }); } };
  add(SCOPE.href, true); add(new URL("index.html", SCOPE).href, true); add(new URL("config.js", SCOPE).href, true);
  while (queue.length) {
    const { url, strict } = queue.shift();
    let res;
    try {
      // cache:"reload" evita copias antiguas de la caché HTTP del navegador (GitHub Pages las conserva unos minutos)
      res = await fetch(new Request(url, { cache: "reload" }));
      if (!res.ok) throw new Error("HTTP " + res.status);
    } catch (err) { if (strict) throw new Error("No se pudo descargar " + url); continue; }
    await cache.put(url, res.clone());
    const kind = kindOf(url, res.headers.get("content-type") || "");
    if (kind) {
      const text = await res.text();
      if (kind === "html") for (const m of text.matchAll(/<option[^>]*\bvalue\s*=\s*["']([a-z]{2}(?:-[A-Za-z]{2})?)["']/g)) langs.add(m[1]);   // idiomas de la app
      const strict = kind === "html" || kind === "css";
      refsIn(text, kind).forEach(r => {
        // Referencias con plantilla (p. ej. manifest-${lang}.json): se expanden con los idiomas del selector
        const variants = r.includes("${") ? [...langs].map(l => r.replace(/\$\{[^}]*\}/, l)) : [r];
        variants.forEach(v => { const abs = resolveLocal(v, url); if (abs && (FILE_EXT.test(abs) || abs.endsWith("/"))) add(abs, strict && !r.includes("${")); });
      });
    }
  }
}

self.addEventListener("install", e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  try { await precache(cache); }
  catch (err) { await caches.delete(CACHE); throw err; }   // instalación incompleta: se descarta y se conserva la versión actual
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
    try {
      const res = await fetch(req);
      // Archivo no previsto (p. ej. cargado dinámicamente): se guarda al usarlo para que funcione también sin conexión
      if (res && res.ok && FILE_EXT.test(url.pathname) && !/\/sw\.js$/.test(url.pathname)) cache.put(req, res.clone());
      return res;
    } catch (err) { return (req.mode === "navigate" && await cache.match("./index.html")) || Response.error(); }
  })());
});
