/* Actualización automática: una vez al día comprueba si hay una versión nueva publicada y la instala
   sin borrar la aplicación ni los datos (los datos viven en localStorage/IndexedDB, que no se tocan).
   La versión publicada se lee de config.js (APP_VERSION). */
(() => {
  "use strict";
  const KEY_LAST = "ivecoUpdateLastCheck", KEY_TRY = "ivecoUpdateLastTry", KEY_DONE = "ivecoUpdatedTo", KEY_RELOAD = "ivecoUpdateReloadAt";
  const DAY = 24 * 3600 * 1000, HOUR = 3600 * 1000;
  const $ = id => document.getElementById(id);
  const isPT = () => !!(window.I18N && window.I18N.lang === "pt");
  const TXT = {
    es: { version: "Versión instalada", last: "Última comprobación", never: "todavía no", btn: "Buscar actualizaciones", title: "Actualizaciones",
      note: "La app comprueba una vez al día si hay una versión nueva y la instala sola, sin borrar tus datos.",
      checking: "Comprobando…", uptodate: "La aplicación está actualizada.", updating: "Versión {v} encontrada. Instalando…",
      ready: "Versión {v} instalada. Se aplicará al volver a la pantalla de inicio.", offline: "Sin conexión. Se volverá a comprobar más tarde.",
      error: "No se pudo completar la actualización. Se reintentará más tarde.", unsupported: "Este navegador no permite actualizaciones automáticas.",
      done: "Aplicación actualizada a la versión {v}", applying: "Actualizando la aplicación…" },
    pt: { version: "Versão instalada", last: "Última verificação", never: "ainda não", btn: "Procurar atualizações", title: "Atualizações",
      note: "A app verifica uma vez por dia se há uma versão nova e instala-a sozinha, sem apagar os teus dados.",
      checking: "A verificar…", uptodate: "A aplicação está atualizada.", updating: "Versão {v} encontrada. A instalar…",
      ready: "Versão {v} instalada. Será aplicada ao voltar ao ecrã inicial.", offline: "Sem ligação. Voltará a verificar mais tarde.",
      error: "Não foi possível concluir a atualização. Tentará de novo mais tarde.", unsupported: "Este navegador não permite atualizações automáticas.",
      done: "Aplicação atualizada para a versão {v}", applying: "A atualizar a aplicação…" }
  };
  const t = (k, v) => (TXT[isPT() ? "pt" : "es"][k] || k).replace("{v}", v || "");
  const cur = () => String(typeof CONFIG !== "undefined" && CONFIG.APP_VERSION || "0");
  const parse = s => String(s).split(".").map(n => parseInt(n, 10) || 0);
  const isNewer = (a, b) => { const x = parse(a), y = parse(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; };
  const toastMsg = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };

  let registration = null, hadController = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
  let pendingReload = false, pendingVersion = "", status = "", busy = false, failTimer = null;

  function render() {
    const box = $("updateStatusLine"); if (!box) return;
    const last = Number(localStorage.getItem(KEY_LAST) || 0);
    $("updateTitle").textContent = t("title"); $("updateNote").textContent = t("note"); $("updateCheckBtn").textContent = t("btn");
    $("updateVersionLine").textContent = `${t("version")}: ${cur()} · ${t("last")}: ${last ? new Date(last).toLocaleString(isPT() ? "pt-PT" : "es-ES") : t("never")}`;
    box.textContent = status ? t(status, pendingVersion) : "";
  }
  function setStatus(s) { status = s; render(); }

  async function remoteVersion() {
    const r = await fetch("config.js?__nocache=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const m = (await r.text()).match(/APP_VERSION\s*:\s*["']([^"']+)["']/);
    if (!m) throw new Error("sin versión");
    return m[1];
  }

  async function safetyBackup() {
    // Equivale a "hago copia de seguridad" antes de actualizar: copia interna (IndexedDB) si hay datos.
    try { if (typeof hasBackupData === "function" && hasBackupData() && typeof saveInternalBackup === "function") await Promise.race([saveInternalBackup("update"), new Promise(r => setTimeout(r, 4000))]); } catch (e) {}
  }

  async function reloadNow() {
    const lastReload = Number(sessionStorage.getItem(KEY_RELOAD) || 0), since = Date.now() - lastReload;
    if (since < 30000) { setTimeout(reloadNow, 30500 - since); return; }   // protección contra bucles de recarga (reintenta después)
    sessionStorage.setItem(KEY_RELOAD, String(Date.now()));
    toastMsg(t("applying"));
    await safetyBackup();
    try { localStorage.setItem(KEY_DONE, "1"); } catch (e) {}
    setTimeout(() => location.reload(), 500);
  }
  // La recarga solo se hace en la pantalla de inicio, para no perder datos de un formulario a medias.
  function applyIfHome() {
    if (!pendingReload) return;
    const home = $("home");
    if (home && home.classList.contains("active")) reloadNow();
  }

  async function check(force) {
    if (!("serviceWorker" in navigator)) { if (force) setStatus("unsupported"); return "unsupported"; }
    if (pendingReload) { applyIfHome(); return "ready"; }
    if (busy) return "busy";
    if (!navigator.onLine) { if (force) setStatus("offline"); return "offline"; }
    const now = Date.now();
    if (!force) {
      if (now - Number(localStorage.getItem(KEY_LAST) || 0) < DAY) return "skipped";     // una comprobación al día
      if (now - Number(localStorage.getItem(KEY_TRY) || 0) < HOUR) return "skipped";     // tras un fallo, reintento como mínimo en 1 h
    }
    busy = true; localStorage.setItem(KEY_TRY, String(now));
    if (force) setStatus("checking");
    try {
      const rv = await remoteVersion();
      localStorage.setItem(KEY_LAST, String(Date.now()));
      if (!isNewer(rv, cur())) { setStatus(force ? "uptodate" : ""); render(); return "uptodate"; }
      pendingVersion = rv; setStatus("updating");
      const reg = registration || await navigator.serviceWorker.getRegistration();
      if (!reg) { setStatus("error"); return "error"; }
      await reg.update();
      const w = reg.installing || reg.waiting;
      if (w) w.addEventListener("statechange", () => { if (w.state === "redundant" && !pendingReload) setStatus("error"); });
      clearTimeout(failTimer); failTimer = setTimeout(() => { if (!pendingReload) setStatus("error"); }, 60000);
      return "updating";
    } catch (e) { setStatus(force ? "error" : ""); return "error"; }
    finally { busy = false; }
  }

  function onNewVersionActive() {
    clearTimeout(failTimer);
    pendingReload = true; setStatus("ready"); applyIfHome();
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => { registration = r; }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!hadController) { hadController = true; return; } onNewVersionActive(); });
  }
  // Aplicar la actualización pendiente al volver a la pantalla de inicio
  if (typeof window.show === "function") {
    const original = window.show;
    window.show = function (id) { const r = original.apply(this, arguments); if (id === "home") setTimeout(applyIfHome, 350); return r; };
  }
  if (localStorage.getItem(KEY_DONE)) { localStorage.removeItem(KEY_DONE); setTimeout(() => toastMsg(t("done", cur())), 800); }

  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#updateCheckBtn")) check(true); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(false); });
  const languageSelect = $("languageSelect"); if (languageSelect) languageSelect.addEventListener("change", () => setTimeout(render, 0));
  setTimeout(() => check(false), 4000);
  setInterval(() => check(false), HOUR);
  render();
  window.IvecoUpdate = { check, version: cur, isNewer };
})();
