/* ==========================================================================
   Play ProBiz — Kurabiye efektleri
   1) Açılış: kurabiye kırılır, kurabiyeler yağar
   - Yalnızca ana sayfada, oturum başına bir kez oynar (sessionStorage).
   - "Hareketi azalt" ayarı açık olan ziyaretçilerde hiç oynamaz.
   - "Geç" düğmesi, Esc tuşu ya da ekrana tıklama ile anında atlanır.
   - Video/sunum için zorla göstermek: index.html?intro=1
     (bilgisayarda "animasyon efektleri" kapalı olsa bile oynar)
   2) Giriş / kayıt sonrası: aynı kurabiye kırılır, yağmur yok,
      logonun altında "Hoş geldin, Ad!" yazar. app.js başarılı girişte
      window.ppGirisAnimasyonu(ad) çağırır; Club sayfası açılınca oynar.
   3) İletişim sayfasındaki "Bizi Bulun" videosu: görünür olunca bir kez oynar.
   Site kodundan (app.js) bağımsızdır; bu dosya silinirse site aynen çalışır.
   ========================================================================== */
(function () {
  "use strict";

  var ANAHTAR = "pp_acilis_goruldu";
  var GIRIS_ANAHTARI = "pp_giris_animasyonu";
  var zorla = /[?&]intro=1\b/.test(location.search);
  var hareketAzalt = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var anaSayfa = document.documentElement && /(^|\/)(index(\.html)?)?$/.test(location.pathname);

  function oku(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { /* gizli mod vb. */ }
  }
  function htmlKacis(t) {
    return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // --- Stiller (tek dosyada kalsın diye buradan ekleniyor) -------------------
  var css = [
    ".pp-intro{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;cursor:pointer}",
    ".pp-intro-bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,var(--bg-surface,#1F1147) 0%,var(--bg-deep,#120826) 70%);transition:opacity .55s ease}",
    ".pp-intro-stage{position:relative;display:grid;place-items:center;width:min(78vw,340px);aspect-ratio:1;transition:opacity .45s ease,transform .45s ease}",
    ".pp-intro-cookie{position:absolute;width:62%;height:62%;overflow:visible;animation:ppCookieIn .5s cubic-bezier(.34,1.56,.64,1) both,ppCookieShake .42s ease-in-out .5s 1}",
    ".pp-intro-half{transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .6s ease;transform-box:fill-box;transform-origin:center}",
    ".pp-intro.is-split .pp-intro-half--l{transform:translate(-46%,6%) rotate(-24deg);opacity:0}",
    ".pp-intro.is-split .pp-intro-half--r{transform:translate(46%,6%) rotate(24deg);opacity:0}",
    ".pp-intro-crack{stroke-dasharray:180;stroke-dashoffset:180}",
    ".pp-intro.is-cracking .pp-intro-crack{transition:stroke-dashoffset .22s ease-in;stroke-dashoffset:0}",
    ".pp-intro.is-split .pp-intro-crack{opacity:0}",
    ".pp-intro-crumb{position:absolute;left:50%;top:50%;width:10px;height:10px;border-radius:40%;background:#C98A4B;opacity:0}",
    ".pp-intro.is-split .pp-intro-crumb{animation:ppCrumb .7s ease-out forwards}",
    ".pp-intro-brand{position:relative;display:grid;justify-items:center;gap:10px;text-align:center;opacity:0;transform:scale(.7);transition:opacity .45s ease .12s,transform .55s cubic-bezier(.34,1.56,.64,1) .12s}",
    ".pp-intro.is-split .pp-intro-brand{opacity:1;transform:scale(1)}",
    ".pp-intro-brand img{width:min(52vw,210px);height:auto;filter:drop-shadow(0 8px 28px rgba(157,78,221,.55))}",
    ".pp-intro-brand span{font-family:var(--font-display,sans-serif);font-weight:700;font-size:clamp(1rem,3.6vw,1.35rem);color:var(--accent-soft,#C77DFF);letter-spacing:.02em}",
    ".pp-intro-rain{position:absolute;inset:0;pointer-events:none}",
    ".pp-intro-drop{position:absolute;top:-80px;width:var(--s);height:var(--s);animation:ppFall var(--d) cubic-bezier(.45,.05,.75,.6) var(--g) forwards}",
    ".pp-intro-drop svg{width:100%;height:100%;animation:ppSpin var(--d) linear var(--g) forwards}",
    ".pp-intro-skip{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:2;font:600 .92rem var(--font-body,sans-serif);color:var(--text-main,#F8F5FF);background:rgba(31,17,71,.72);border:1px solid var(--border-strong,rgba(199,125,255,.55));border-radius:999px;padding:9px 18px;cursor:pointer;transition:opacity .3s ease}",
    ".pp-intro-skip:hover{background:rgba(123,44,191,.6)}",
    ".pp-intro-skip:focus-visible{outline:none;box-shadow:var(--focus-ring,0 0 0 3px #FDE68A)}",
    ".pp-intro.is-leaving{pointer-events:none;cursor:default}",
    ".pp-intro.is-leaving .pp-intro-bg,.pp-intro.is-leaving .pp-intro-stage{opacity:0}",
    ".pp-intro.is-leaving .pp-intro-stage{transform:scale(1.08)}",
    ".pp-intro.is-leaving .pp-intro-skip{opacity:0;visibility:hidden}",
    ".pp-intro.is-gone .pp-intro-drop{transition:opacity .25s;opacity:0}",
    "@keyframes ppCookieIn{from{transform:scale(0) rotate(-120deg)}to{transform:scale(1) rotate(0)}}",
    "@keyframes ppCookieShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}",
    "@keyframes ppCrumb{0%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(200deg)}}",
    "@keyframes ppFall{to{transform:translate3d(var(--sx),calc(100vh + 160px),0)}}",
    "@keyframes ppSpin{to{transform:rotate(var(--r))}}",
    "@media (prefers-reduced-motion:reduce){.pp-intro:not(.is-forced){display:none!important}}"
  ].join("\n");

  // --- Kurabiye çizimi ------------------------------------------------------
  // Çatlak çizgisi: kurabiyeyi ikiye ayıran zikzak
  var CATLAK = "80,6 71,28 87,50 73,72 90,95 75,117 86,139 80,156";
  var pts = CATLAK.split(" ");
  var solYari = "0,0 " + CATLAK + " 0,160";
  var sagYari = "160,0 " + pts.slice().join(" ") + " 160,160";

  function kurabiyeGovdesi(idSoneki) {
    return (
      '<circle cx="80" cy="80" r="72" fill="url(#ppDough' + idSoneki + ')" stroke="#9A5F2C" stroke-width="3"/>' +
      '<ellipse cx="52" cy="50" rx="9" ry="7" fill="#4A2A14"/>' +
      '<ellipse cx="104" cy="44" rx="7" ry="6" fill="#4A2A14"/>' +
      '<ellipse cx="44" cy="96" rx="8" ry="6" fill="#4A2A14"/>' +
      '<ellipse cx="86" cy="82" rx="9" ry="7" fill="#4A2A14"/>' +
      '<ellipse cx="116" cy="100" rx="8" ry="7" fill="#4A2A14"/>' +
      '<ellipse cx="72" cy="124" rx="7" ry="6" fill="#4A2A14"/>' +
      '<ellipse cx="108" cy="130" rx="5" ry="4" fill="#4A2A14"/>' +
      '<ellipse cx="64" cy="66" rx="4" ry="3" fill="#E7B77C" opacity=".8"/>' +
      '<ellipse cx="100" cy="66" rx="5" ry="3" fill="#E7B77C" opacity=".7"/>'
    );
  }
  function hamurGradyani(id) {
    return '<radialGradient id="ppDough' + id + '" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#EFC28A"/><stop offset=".65" stop-color="#D59A5A"/><stop offset="1" stop-color="#B8763C"/></radialGradient>';
  }

  var anaKurabiye =
    '<svg class="pp-intro-cookie" viewBox="0 0 160 160" aria-hidden="true" focusable="false">' +
    "<defs>" + hamurGradyani("Main") +
    '<clipPath id="ppClipL"><polygon points="' + solYari + '"/></clipPath>' +
    '<clipPath id="ppClipR"><polygon points="' + sagYari + '"/></clipPath>' +
    "</defs>" +
    '<g class="pp-intro-half pp-intro-half--l" clip-path="url(#ppClipL)">' + kurabiyeGovdesi("Main") + "</g>" +
    '<g class="pp-intro-half pp-intro-half--r" clip-path="url(#ppClipR)">' + kurabiyeGovdesi("Main") + "</g>" +
    '<polyline class="pp-intro-crack" points="' + CATLAK + '" fill="none" stroke="#3B200D" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>' +
    "</svg>";

  function kucukKurabiye(i) {
    return (
      '<svg viewBox="0 0 160 160" aria-hidden="true" focusable="false"><defs>' + hamurGradyani("D" + i) + "</defs>" +
      kurabiyeGovdesi("D" + i) + "</svg>"
    );
  }

  // --- Sahneyi kur -----------------------------------------------------------
  var oynuyor = false;
  function baslat(secenek) {
    if (oynuyor) return;
    oynuyor = true;
    var yagmurVar = secenek.yagmur !== false;
    var stil = document.createElement("style");
    stil.id = "ppIntroStyles";
    stil.textContent = css;
    document.head.appendChild(stil);

    var kirintilar = "";
    for (var k = 0; k < 10; k++) {
      var aci = (k / 10) * Math.PI * 2 + Math.random() * 0.5;
      var uzak = 70 + Math.random() * 70;
      kirintilar +=
        '<i class="pp-intro-crumb" style="--x:' + Math.round(Math.cos(aci) * uzak) + "px;--y:" +
        Math.round(Math.sin(aci) * uzak + 30) + "px;width:" + (5 + Math.round(Math.random() * 7)) + 'px"></i>';
    }

    var kok = document.createElement("div");
    kok.className = secenek.zorla ? "pp-intro is-forced" : "pp-intro";
    kok.innerHTML =
      '<div class="pp-intro-bg" aria-hidden="true"></div>' +
      '<div class="pp-intro-stage" aria-hidden="true">' + anaKurabiye + kirintilar +
      '<div class="pp-intro-brand"><img src="assets/logo.webp" alt="" width="180" height="104"/><span>' + htmlKacis(secenek.yazi) + "</span></div>" +
      "</div>" +
      (yagmurVar ? '<div class="pp-intro-rain" aria-hidden="true"></div>' : "") +
      '<button type="button" class="pp-intro-skip">Geç ›</button>';
    document.body.appendChild(kok);

    var yagmur = kok.querySelector(".pp-intro-rain");
    var adet = yagmurVar ? (window.innerWidth < 600 ? 14 : 24) : 0;
    var html = "";
    for (var i = 0; i < adet; i++) {
      var boy = 26 + Math.round(Math.random() * 34);
      var sure = (1.5 + Math.random() * 1.1).toFixed(2);
      var gecikme = (Math.random() * 0.9).toFixed(2);
      var sol = (i / adet) * 100 + Math.random() * (100 / adet);
      html +=
        '<div class="pp-intro-drop" style="left:' + sol.toFixed(1) + "%;--s:" + boy + "px;--d:" + sure + "s;--g:" + gecikme +
        "s;--sx:" + Math.round((Math.random() - 0.5) * 120) + "px;--r:" + Math.round((Math.random() - 0.5) * 900) + 'deg">' +
        kucukKurabiye(i) + "</div>";
    }

    var zamanlayicilar = [];
    function sonra(ms, fn) { zamanlayicilar.push(setTimeout(fn, ms)); }
    var bitti = false;

    function kapat(hemen) {
      if (bitti) return;
      bitti = true;
      zamanlayicilar.forEach(clearTimeout);
      document.removeEventListener("keydown", tusla);
      kok.classList.add("is-leaving");
      if (hemen) kok.classList.add("is-gone");
      setTimeout(function () {
        kok.remove();
        stil.remove();
        oynuyor = false;
      }, hemen ? 600 : (yagmurVar ? 2400 : 700));
    }
    function tusla(e) { if (e.key === "Escape") kapat(true); }

    kok.addEventListener("click", function () { kapat(true); });
    document.addEventListener("keydown", tusla);

    sonra(950, function () { kok.classList.add("is-cracking"); });
    sonra(1200, function () { kok.classList.add("is-split"); });
    if (yagmurVar) sonra(1350, function () { yagmur.innerHTML = html; });
    sonra(yagmurVar ? 2650 : 2400, function () { kapat(false); });
  }

  function bodyHazirsa(fn) {
    if (document.body) fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  // --- 2) Giriş / kayıt sonrası ---------------------------------------------
  function girisOyna(ad) {
    yaz(GIRIS_ANAHTARI, null);
    if (hareketAzalt) return;
    var yazi = ad ? "Hoş geldin, " + ad + "!" : "Hoş geldin!";
    bodyHazirsa(function () { baslat({ yagmur: false, yazi: yazi }); });
  }

  // app.js başarılı giriş/kayıttan hemen sonra çağırır. Club sayfasına geçiş
  // sayfayı yenilediği için adı saklarız; yeni sayfa açılınca animasyon oynar.
  // Zaten Club sayfasındaysak hemen oynatırız.
  window.ppGirisAnimasyonu = function (ad) {
    var temiz = String(ad || "").trim().slice(0, 40);
    if (document.body && document.body.getAttribute("data-page") === "club") girisOyna(temiz);
    else yaz(GIRIS_ANAHTARI, temiz || " ");
  };

  // --- 3) İletişim: "Bizi Bulun" videosu ------------------------------------
  // Görünür olunca bir kez oynar ve kafenin cephesinde durur; "tekrar oynat"
  // düğmesi çıkar. "Hareketi azalt" açıksa oynamaz, cephe karesi gösterilir.
  function biziBulunVideosu() {
    var v = document.getElementById("biziBulunVideo");
    if (!v) return;
    var btn = document.getElementById("biziBulunReplay");
    var sonKare = v.getAttribute("data-poster-end");
    function dugmeyiGoster(yazi) {
      if (!btn) return;
      btn.querySelector("span").textContent = yazi;
      btn.hidden = false;
    }
    function oynat() {
      if (btn) btn.hidden = true;
      try { v.currentTime = 0; } catch (e) { /* önemli değil */ }
      var p = v.play();
      if (p && p.catch) p.catch(function () { dugmeyiGoster("Videoyu oynat"); });
    }
    v.addEventListener("ended", function () { dugmeyiGoster("Videoyu tekrar oynat"); });
    if (btn) btn.addEventListener("click", function () { v.removeAttribute("poster"); oynat(); });
    if (hareketAzalt) {
      if (sonKare) v.setAttribute("poster", sonKare);
      dugmeyiGoster("Videoyu oynat");
      return;
    }
    if ("IntersectionObserver" in window) {
      var gozcu = new IntersectionObserver(function (girdiler) {
        if (girdiler[0].isIntersecting) { gozcu.disconnect(); oynat(); }
      }, { threshold: 0.5 });
      gozcu.observe(v);
    } else {
      oynat();
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", biziBulunVideosu);
  else biziBulunVideosu();

  var bekleyenGiris = oku(GIRIS_ANAHTARI);
  if (bekleyenGiris !== null) {
    girisOyna(bekleyenGiris.trim());
    return;
  }

  // --- 1) Açılış (yalnızca ana sayfa) ----------------------------------------
  if (!anaSayfa) return;
  if (!zorla && (hareketAzalt || oku(ANAHTAR) === "1")) return;
  yaz(ANAHTAR, "1");
  bodyHazirsa(function () { baslat({ yagmur: true, yazi: "Oyun varsa, biz varız!", zorla: zorla }); });
})();
