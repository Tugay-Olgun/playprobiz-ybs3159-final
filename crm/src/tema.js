// Play ProBiz CRM — gece / gündüz. <head> içinde hemen çalışır ki sayfa yanlış renkle bir an bile görünmesin.
(function () {
  "use strict";
  const K = "pp-crm-tema";
  const oku = () => { try { return localStorage.getItem(K); } catch (_) { return null; } };
  const kok = document.documentElement;
  const uygula = (t) => { kok.dataset.theme = t; kok.style.colorScheme = t === "koyu" ? "dark" : "light"; };
  uygula(oku() === "koyu" ? "koyu" : "acik");
  const etiketle = () => document.querySelectorAll("[data-tema]").forEach((b) => {
    const koyu = kok.dataset.theme === "koyu";
    b.setAttribute("aria-pressed", String(koyu));
    b.innerHTML = `<span aria-hidden="true">${koyu ? "☀️" : "🌙"}</span> ${koyu ? "Gündüz modu" : "Gece modu"}`;
  });
  function degistir(e) {
    const yeni = kok.dataset.theme === "koyu" ? "acik" : "koyu";
    const yap = () => { uygula(yeni); try { localStorage.setItem(K, yeni); } catch (_) { /* gizli pencere */ } etiketle(); };
    const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || sakin) return yap();
    // Yeni tema, tıklanan yerden daire olarak açılır
    const r = e?.currentTarget?.getBoundingClientRect?.();
    const x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight / 2;
    const cap = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(yap).ready.then(() =>
      kok.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${cap}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  }
  window.PPTema = { degistir, etiketle };
  addEventListener("storage", (e) => { if (e.key === K) { uygula(e.newValue === "koyu" ? "koyu" : "acik"); etiketle(); } });
})();
