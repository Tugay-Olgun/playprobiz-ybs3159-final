/* Kural Kurabiyesi — asistan arayüzü.
   Web sitesinde /asistan/ adresinden (panel içinde iframe) ve masaüstü uygulamasında aynı dosya çalışır.
   Masaüstünde istekler preload.js'teki window.kurabiye.post köprüsüyle, sitede fetch ile gider. */
(function () {
  "use strict";

  const OYUNLAR = [
    ["catan", "Catan"], ["codenames", "Codenames"], ["dixit", "Dixit"], ["jenga", "Jenga"], ["monopoly", "Monopoly"],
    ["paramanya", "Paramanya"], ["scrabble", "Scrabble"], ["tabu", "Tabu"], ["uno", "UNO"], ["satranc", "Satranç"]
  ];
  const OYUN_IKON = { catan: "🌾", codenames: "🕵️", dixit: "🎨", jenga: "🧱", monopoly: "🏦", paramanya: "💰", scrabble: "🔤", tabu: "🤐", uno: "🃏" };
  const ILETISIM_URL = "https://playprobiz.vercel.app/iletisim.html";
  const MAX_GECMIS = 10;

  const $ = (s, r = document) => r.querySelector(s);
  const params = new URLSearchParams(location.search);
  const isDesktop = !!(window.kurabiye && typeof window.kurabiye.post === "function");
  const isEmbed = params.get("embed") === "1" && window.parent !== window;
  if (isEmbed) document.body.classList.add("embed");

  // ------------------------------------------------------------ API köprüsü
  async function api(path, body) {
    if (isDesktop) return window.kurabiye.post(path, body); // {status, data}
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl.signal });
      let data = {};
      try { data = await r.json(); } catch { /* boş */ }
      return { status: r.status, data };
    } catch {
      return { status: 0, data: { ok: false, message: "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene." } };
    } finally {
      clearTimeout(t);
    }
  }

  // ------------------------------------------------------------ yardımcılar
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Model metnini güvenli biçimde HTML'e çevirir: önce kaçış, sonra **kalın**, madde işaretleri, satırlar.
  function rich(text) {
    const lines = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").split(/\n+/);
    let html = "", inList = false;
    for (const raw of lines) {
      const l = raw.trim();
      if (!l) continue;
      const m = l.match(/^[-•*]\s+(.*)$/);
      if (m) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${m[1]}</li>`; }
      else { if (inList) { html += "</ul>"; inList = false; } html += `<p>${l}</p>`; }
    }
    if (inList) html += "</ul>";
    return html.replace(/(\+90 \(266\) 714 00 42)/g, '<a href="tel:+902667140042">$1</a>');
  }
  function addMsg(log, who, html, extraClass = "") {
    const d = document.createElement("div");
    d.className = `msg ${who} ${extraClass}`.trim();
    d.innerHTML = html;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function typing(log) {
    return addMsg(log, "bot", '<span class="typing" aria-label="Asistan yazıyor"><i></i><i></i><i></i></span>');
  }
  function autoGrow(ta) {
    ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 120) + "px"; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ta.form.requestSubmit(); }
    });
  }
  const errText = (res) => res.data?.message || (res.status === 429 ? "Çok fazla istek gönderildi, birkaç dakika sonra tekrar dene." : "Bir sorun oluştu. Biraz sonra tekrar dene.");

  // ------------------------------------------------------------ sekmeler
  const tabs = [...document.querySelectorAll(".tab")];
  function showTab(name, focus = false) {
    for (const t of tabs) {
      const on = t.dataset.tab === name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#panel-" + t.dataset.tab).hidden = !on;
      if (on && focus) t.focus();
    }
    const input = { sohbet: "#in-sohbet", rezervasyon: "#in-rez" }[name];
    if (input && !focus) setTimeout(() => $(input)?.focus({ preventScroll: true }), 30);
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showTab(t.dataset.tab));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); showTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); }
    });
  });

  // Site paneli: kapat düğmesi üst sayfaya haber verir.
  if (isEmbed) {
    const btn = $("#kapat");
    btn.hidden = false;
    btn.addEventListener("click", () => window.parent.postMessage({ type: "kurabiye:kapat" }, location.origin));
  }
  // Dış bağlantılar: masaüstünde sistem tarayıcısında açılır (main.js), sitede yeni sekmede.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='http']");
    if (a && isEmbed) a.target = "_blank";
  });

  // ------------------------------------------------------------ 1 · Soru sor
  const odak = $("#odak");
  for (const [slug, ad] of OYUNLAR) odak.add(new Option(ad, slug));
  if (params.get("oyun") && OYUNLAR.some(([s]) => s === params.get("oyun"))) odak.value = params.get("oyun");

  const logS = $("#log-sohbet");
  const formS = $("#form-sohbet");
  const inS = $("#in-sohbet");
  const gecmisS = [];
  autoGrow(inS);

  const YON_ETIKET = { rezervasyon: ["📅 Masa ayırt", "rezervasyon"], oneri: ["🎲 Bana öner", "oneri"] };

  async function sor(soru) {
    soru = soru.trim().slice(0, 500);
    if (!soru) return;
    addMsg(logS, "user", rich(soru));
    gecmisS.push({ rol: "kullanici", metin: soru });
    inS.value = ""; inS.style.height = "auto";
    const btn = formS.querySelector(".send");
    btn.disabled = true;
    const t = typing(logS);
    const res = await api("/api/asistan", { gorev: "sohbet", odakOyun: odak.value, mesajlar: gecmisS.slice(-MAX_GECMIS) });
    t.remove();
    btn.disabled = false;
    if (!res.data?.ok) {
      gecmisS.pop();
      addMsg(logS, "bot", rich(errText(res)), "err");
      return;
    }
    const d = res.data;
    gecmisS.push({ rol: "asistan", metin: d.cevap });
    let html = rich(d.cevap);
    if (d.biliniyor === false) html += `<span class="tag">ⓘ Bilgi dosyamda yok · <a href="${ILETISIM_URL}" target="_blank" rel="noopener">Bize Ulaşın</a></span>`;
    const yon = YON_ETIKET[d.yonlendirme];
    if (yon) html += `<br><button type="button" class="go" data-go="${yon[1]}">${yon[0]} →</button>`;
    addMsg(logS, "bot", html, d.biliniyor === false ? "unknown" : "");
    if (d.odakOyun && !odak.value) odak.value = d.odakOyun;
  }
  formS.addEventListener("submit", (e) => { e.preventDefault(); if (!formS.querySelector(".send").disabled) sor(inS.value); });
  $("#chips-sohbet").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) sor(c.textContent); });
  logS.addEventListener("click", (e) => {
    const g = e.target.closest(".go");
    if (!g) return;
    showTab(g.dataset.go);
    if (g.dataset.go === "rezervasyon") {
      const son = [...gecmisS].reverse().find((m) => m.rol === "kullanici");
      if (son && !$("#in-rez").value) $("#in-rez").value = son.metin;
    }
  });

  // ------------------------------------------------------------ 2 · Bana öner
  const formO = $("#form-oneri");
  const outO = $("#oneri-sonuc");
  formO.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = formO.querySelector(".btn");
    if (btn.disabled) return;
    const kisi = Math.max(1, Math.min(40, parseInt($("#o-kisi").value, 10) || 0));
    const keyif = $("#o-keyif").value;
    const butce = parseInt($("#o-butce").value, 10);
    const not = $("#o-not").value.trim();
    const metin = [
      `${kisi || "Birkaç"} kişiyiz.`,
      keyif ? `Keyif: ${keyif}.` : "",
      butce > 0 ? `Toplam bütçemiz yaklaşık ${butce} ₺.` : "",
      not
    ].filter(Boolean).join(" ");
    btn.disabled = true;
    btn.textContent = "⏳ Hazırlanıyor…";
    outO.innerHTML = "";
    const res = await api("/api/asistan", { gorev: "oneri", mesajlar: [{ rol: "kullanici", metin }] });
    btn.disabled = false;
    btn.textContent = "✨ Önerimi hazırla";
    if (!res.data?.ok) { outO.innerHTML = `<div class="card result"><p class="err">${esc(errText(res))}</p></div>`; return; }
    renderOneri(res.data, kisi, butce);
  });

  function renderOneri(d, kisi, butce) {
    const o = d.oneri;
    const rows = o.kalemler.map((k) => `<tr><td>${esc(k.ad)}${k.oyun_eslesmesi ? `<span class="pair">🎲 ${esc(k.oyun_eslesmesi)} ile iyi gider</span>` : ""}</td><td class="n">${k.adet}</td><td class="n">${esc(k.birim)}</td><td class="n">${esc(k.tutar)}</td></tr>`).join("");
    const asim = butce > 0 && o.toplam_kurus > butce * 100;
    outO.innerHTML = `
      <div class="card result">
        <div class="say">${rich(d.cevap)}</div>
        <div class="game">
          <span class="ico" aria-hidden="true">${OYUN_IKON[o.oyun.slug] || "🎲"}</span>
          <div><h3>${esc(o.oyun.ad)}</h3><span class="meta">${esc(o.oyun.oyuncu)} · ${esc(o.oyun.sure)}</span><p>${esc(o.oyun.neden)}</p></div>
        </div>
        ${o.kalemler.length ? `
        <table class="items">
          <thead><tr><th>Ürün</th><th class="n">Adet</th><th class="n">Birim</th><th class="n">Tutar</th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr><td colspan="3">Tahmini toplam${o.kisi_basi ? ` · kişi başı ${esc(o.kisi_basi)}` : ""}</td><td class="n">${esc(o.toplam)}</td></tr></tfoot>
        </table>` : ""}
        <p class="note">Fiyatlar ve toplam, Play ProBiz menüsünden sistem tarafından hesaplandı. Masa ücreti yok.${asim ? " ⚠️ Bu kombin bütçeni biraz aşıyor; adetleri azaltabilirsin." : ""}${o.duzeltmeler.length ? " Bazı öneriler menüye göre düzeltildi." : ""}</p>
        <div class="actions"><button type="button" class="btn" id="oneri-rez">📅 Bu kombin için masa ayırt</button><button type="button" class="btn ghost" id="oneri-tekrar">🔄 Başka öner</button></div>
      </div>`;
    $("#oneri-rez").addEventListener("click", () => {
      showTab("rezervasyon");
      $("#in-rez").value = `${kisi} kişi ${o.oyun.ad} oynamaya geleceğiz.`;
      $("#in-rez").focus();
      pendingGame = o.oyun.ad;
    });
    $("#oneri-tekrar").addEventListener("click", () => {
      const n = $("#o-not");
      if (!/başka/i.test(n.value)) n.value = (n.value + ` ${o.oyun.ad} dışında başka bir oyun olsun.`).trim();
      formO.requestSubmit();
    });
  }

  // ------------------------------------------------------------ 3 · Masa ayırt
  const logR = $("#log-rez");
  const formR = $("#form-rez");
  const inR = $("#in-rez");
  const draft = $("#draft");
  const gecmisR = [];
  let pendingGame = "";
  autoGrow(inR);

  const dOyun = $("#d-oyun");
  for (const [, ad] of OYUNLAR.filter(([s]) => s !== "satranc")) dOyun.add(new Option(ad, ad));

  function setTur(tur) {
    $("#d-tur").value = tur;
    draft.querySelector(".only-masa").hidden = tur !== "masa";
    draft.querySelector(".only-etkinlik").hidden = tur !== "etkinlik";
  }
  $("#d-tur").addEventListener("change", (e) => setTur(e.target.value));

  function draftState() {
    return { tur: $("#d-tur").value, tarih: $("#d-tarih").value, saat: $("#d-saat").value, kisi: parseInt($("#d-kisi").value, 10) || 0, oyun: dOyun.value };
  }
  function fillDraft(t) {
    setTur(t.tur || "masa");
    if (t.tarih) $("#d-tarih").value = t.tarih;
    if (t.saat) $("#d-saat").value = t.saat;
    if (t.kisi) $("#d-kisi").value = t.kisi;
    if (t.oyun) dOyun.value = t.oyun; else if (pendingGame) dOyun.value = pendingGame;
    if (t.grupAdi) $("#d-grup").value = t.grupAdi;
    if (t.etkinlikTuru) $("#d-etkinlik").value = t.etkinlikTuru;
    if (t.not && !$("#d-not").value) $("#d-not").value = t.not;
  }

  formR.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = formR.querySelector(".send");
    const metin = inR.value.trim().slice(0, 500);
    if (!metin || btn.disabled) return;
    addMsg(logR, "user", rich(metin));
    gecmisR.push({ rol: "kullanici", metin });
    inR.value = ""; inR.style.height = "auto";
    btn.disabled = true;
    const t = typing(logR);
    const res = await api("/api/asistan", { gorev: "rezervasyon", taslak: draft.hidden ? null : draftState(), mesajlar: gecmisR.slice(-MAX_GECMIS) });
    t.remove();
    btn.disabled = false;
    if (!res.data?.ok) { gecmisR.pop(); addMsg(logR, "bot", rich(errText(res)), "err"); return; }
    const d = res.data;
    gecmisR.push({ rol: "asistan", metin: d.cevap });
    addMsg(logR, "bot", rich(d.cevap), d.sorunlar?.length ? "unknown" : "");
    const t2 = d.taslak || {};
    if (t2.tarih || t2.saat || t2.kisi) {
      fillDraft(t2);
      if (draft.hidden) { draft.hidden = false; $("#rez-sonuc").innerHTML = ""; }
      if (d.hazir) setTimeout(() => { draft.scrollIntoView({ behavior: "smooth", block: "start" }); $("#d-ad").focus({ preventScroll: true }); }, 60);
    }
  });

  const ALAN = { fullName: "#d-ad", email: "#d-eposta", phone: "#d-tel", guests: "#d-kisi", date: "#d-tarih", time: "#d-saat", groupName: "#d-grup", eventType: "#d-etkinlik", kvkkConsent: "#d-kvkk", kvkk: "#d-kvkk", notes: "#d-not", reservationType: "#d-tur", game: "#d-oyun", contact: "#d-eposta" };

  draft.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#draft-err");
    const btn = draft.querySelector(".btn");
    if (btn.disabled) return;
    draft.querySelectorAll("[aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
    const tur = $("#d-tur").value;
    const body = {
      reservationType: tur,
      fullName: $("#d-ad").value.trim(),
      phone: $("#d-tel").value.trim(),
      email: $("#d-eposta").value.trim(),
      guests: parseInt($("#d-kisi").value, 10) || 0,
      date: $("#d-tarih").value,
      time: $("#d-saat").value,
      game: tur === "masa" ? dOyun.value : "",
      groupName: tur === "etkinlik" ? $("#d-grup").value.trim() : "",
      eventType: tur === "etkinlik" ? $("#d-etkinlik").value.trim() : "",
      notes: [$("#d-not").value.trim(), "Kural Kurabiyesi asistanı üzerinden oluşturuldu."].filter(Boolean).join(" · "),
      kvkkConsent: $("#d-kvkk").checked,
      marketingConsent: $("#d-izin").checked,
      website: draft.querySelector(".hp").value,
      channel: "ai-asistan"
    };
    const yerel = [];
    if (!body.fullName) yerel.push(["fullName", "Ad soyad gerekli."]);
    if (!body.phone && !body.email) yerel.push(["email", "Telefon ya da e-postadan en az biri gerekli."]);
    if (!body.date || !body.time || !body.guests) yerel.push(["date", "Tarih, saat ve kişi sayısını doldur."]);
    if (!body.kvkkConsent) yerel.push(["kvkkConsent", "Devam etmek için KVKK onayı gerekli."]);
    if (yerel.length) {
      for (const [k] of yerel) $(ALAN[k])?.setAttribute("aria-invalid", "true");
      err.textContent = yerel.map((x) => x[1]).join(" ");
      return;
    }
    err.textContent = "";
    btn.disabled = true;
    btn.textContent = "⏳ Gönderiliyor…";
    const res = await api("/api/reservation", body);
    btn.disabled = false;
    btn.textContent = "📨 Rezervasyon talebini gönder";
    if (res.status === 422 && res.data?.errors) {
      const msgs = [];
      for (const [k, v] of Object.entries(res.data.errors)) { $(ALAN[k])?.setAttribute("aria-invalid", "true"); msgs.push(v); }
      err.textContent = msgs.join(" ") || res.data.message;
      return;
    }
    if (!res.data?.ok) { err.textContent = errText(res); return; }
    draft.hidden = true;
    const code = res.data.code;
    $("#rez-sonuc").innerHTML = `
      <div class="card success">
        <div class="big" aria-hidden="true">🎉</div>
        <strong>Talebin alındı!</strong>
        ${code ? `<div class="code">${esc(code)}</div>` : ""}
        <p>Durum: <strong>onay bekliyor</strong>. Ekibimiz talebini kontrol edip sana dönecek. Rezervasyon kodunu not almayı unutma.</p>
        <p>Club üyesiysen bu rezervasyon talebiyle hesabına +100 Club puanı eklenir. 💜</p>
        <button type="button" class="btn ghost" id="yeni-rez">Yeni rezervasyon</button>
      </div>`;
    addMsg(logR, "bot", rich(`Talebin ekibe iletildi${code ? `: **${code}**` : ""}. Onaylanınca sana dönülecek. 🎲`));
    $("#yeni-rez").addEventListener("click", () => {
      draft.reset(); setTur("masa"); $("#rez-sonuc").innerHTML = ""; gecmisR.length = 0; pendingGame = "";
      logR.querySelectorAll(".msg:not(:first-child)").forEach((m) => m.remove());
      inR.focus();
    });
  });

  // ------------------------------------------------------------ yüklenebilir uygulama (PWA)
  // Masaüstü .exe'si Windows Akıllı Uygulama Denetimi'ne takılabildiği için asistan, Chrome/Edge/Brave'de
  // "Uygulamayı yükle" ile kendi ikonu ve penceresiyle de kurulabilir. Electron'da (file://) bu bölüm çalışmaz.
  const yukleBtn = $("#yukle");
  const ipucu = $("#yukle-ipucu");
  const webde = !isDesktop && /^https?:$/.test(location.protocol);
  const kurulu = window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
  if (webde && window.isSecureContext && "serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* yükleme isteğe bağlı */ }));
  }
  if (webde && !kurulu) {
    if (isEmbed || window.parent !== window) {
      // Çerçeve içinde tarayıcı yükleme penceresi açılamaz: asistanı kendi sekmesinde açıp orada yükletiriz.
      yukleBtn.hidden = false;
      yukleBtn.title = "Asistanı yeni sekmede aç ve bilgisayarına uygulama olarak yükle";
      yukleBtn.addEventListener("click", () => window.open(new URL("index.html?yukle=1", location.href).href, "_blank", "noopener"));
    } else {
      let deferred = null;
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferred = e;
        yukleBtn.hidden = false;
        ipucu.hidden = true;
      });
      yukleBtn.addEventListener("click", async () => {
        if (!deferred) return;
        deferred.prompt();
        const { outcome } = await deferred.userChoice.catch(() => ({ outcome: "dismissed" }));
        deferred = null;
        yukleBtn.hidden = true;
        if (outcome === "accepted") { ipucu.textContent = "🎉 Kural Kurabiyesi yüklendi! Masaüstündeki ya da Başlat menüsündeki 🍪 ikonundan açabilirsin."; ipucu.hidden = false; }
      });
      window.addEventListener("appinstalled", () => { yukleBtn.hidden = true; });
      if (params.get("yukle") === "1") {
        setTimeout(() => {
          if (deferred || !yukleBtn.hidden) return;
          ipucu.textContent = "Yüklemek için: adres çubuğunun sağındaki 🖥️⬇ “Uygulamayı yükle” simgesine bas ya da tarayıcı menüsünden (⋮ / ☰) “Uygulamalar → Bu siteyi uygulama olarak yükle” seçeneğini kullan. (Chrome, Edge ve Brave destekler.)";
          ipucu.hidden = false;
        }, 2500);
      }
    }
  }

  // ------------------------------------------------------------ başlangıç
  const ilk = params.get("sekme");
  if (["sohbet", "oneri", "rezervasyon"].includes(ilk)) showTab(ilk); else if (window.parent === window) inS.focus();
  const tarihEl = $("#d-tarih");
  const bugun = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  tarihEl.min = bugun;
})();
