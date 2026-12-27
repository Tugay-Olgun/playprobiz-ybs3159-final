// Play ProBiz CRM — Kurabiye Analist (yönetici yapay zekâsı) ve hızlı arama (Ctrl+K). Bütün sayfalarda yüklenir.
(function () {
  "use strict";
  const { sb, CFG, esc, $, $$, fmt, LABELS, NAV, toast } = window.PP;
  const API = String(CFG.API_URL || CFG.SITE_URL || "").replace(/\/$/, "") + "/api/yonetici";
  const SAYFA = { panel: ["index.html", "Yönetici paneli"], rezervasyonlar: ["rezervasyonlar.html", "Rezervasyonlar"], salon: ["salon.html", "Canlı salon"], mesajlar: ["mesajlar.html", "Gelen mesajlar"], bardaklar: ["bardaklar.html", "Bardak siparişleri"], musteriler: ["musteriler.html", "Müşteriler"], kampanyalar: ["kampanyalar.html", "Kampanyalar"], analiz: ["analiz.html", "Analitik"], tahmin: ["tahmin.html", "Tahmin ve fırsatlar"] };
  const GUN = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

  /** Sunucudaki yapay zekâyı çağırır. Hata durumunda okunur bir mesajla Error fırlatır. */
  async function sor(gorev, veri = {}) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) throw new Error("Oturumunuzun süresi dolmuş. Yeniden giriş yapın.");
    let r, j;
    try {
      r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ gorev, ...veri }), signal: AbortSignal.timeout ? AbortSignal.timeout(32000) : undefined });
      j = await r.json();
    } catch (_) { throw new Error("Yapay zekâya şu an ulaşılamıyor."); }
    if (!r.ok || !j.ok) throw new Error(j?.message || "Yapay zekâ yanıt vermedi.");
    return j;
  }

  // Metindeki müşteri kodlarını profile, kayıt kodlarını listeye bağlar
  const bagla = (t) => esc(t)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\bMUS-\d{6}\b/g, (k) => `<a href="musteri.html?kod=${k}">${k}</a>`)
    .replace(/\bRZV-\d{6}\b/g, (k) => `<a href="rezervasyonlar.html?ara=${k}&zaman=tumu">${k}</a>`)
    .replace(/\n/g, "<br>");
  const denetimHtml = (d) => !d || !d.kontrol ? "" : d.supheli.length
    ? `<p class="denetim uyari">⚠ ${d.supheli.length} rakam veride aynen bulunamadı: ${esc(d.supheli.join(" · "))}. Kullanmadan önce kontrol edin.</p>`
    : `<p class="denetim">✓ ${d.kontrol} rakamın hepsi veritabanıyla eşleşti</p>`;
  const sayfaHtml = (s) => (SAYFA[s] ? `<a class="btn btn-sm" href="${SAYFA[s][0]}">${esc(SAYFA[s][1])} →</a>` : "");

  function grafikSatir({ tur, veri }) {
    const tl = (k) => fmt.tl(k);
    if (tur === "gunluk_satis") return ["Son 14 gün, net satış", veri.map((g) => [fmt.dateShort(g.gun + "T12:00:00+03:00"), g.netKurus, tl(g.netKurus)])];
    if (tur === "haftanin_gunleri") return ["Haftanın günleri, ortalama net satış", veri.map((g) => [GUN[g.gun - 1], g.ortNetKurus, tl(g.ortNetKurus)])];
    if (tur === "saatler") return ["Saatlere göre sipariş, son 30 gün", veri.map((g) => [g.saat + ":00", g.siparis, fmt.num(g.siparis)])];
    if (tur === "kategoriler") return ["Kategoriler, son 30 gün", veri.map((k) => [LABELS.category2[k.kategori] || k.kategori, k.netKurus, tl(k.netKurus)])];
    if (tur === "cok_satan" || tur === "az_satan") return [tur === "cok_satan" ? "En çok satanlar, son 30 gün" : "En az satanlar, son 30 gün", veri.map((u) => [u.name, u.adet, fmt.num(u.adet) + " adet"])];
    if (tur === "segmentler") return ["Müşteri segmentleri", Object.entries(veri).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, fmt.num(v) + " kişi"])];
    if (tur === "kanallar") return ["Kazanım kanalı, kişi başı ciro", veri.filter((k) => k.alisveris).sort((a, b) => b.kisiBasiKurus - a.kisiBasiKurus).map((k) => [LABELS.channel[k.kanal] || k.kanal, k.kisiBasiKurus, tl(k.kisiBasiKurus)])];
    return null;
  }

  // ------------------------------------------------------------ sohbet paneli
  let dlg, gecmis = [], mesgul = false;
  const ORNEK = ["Dün nasıl geçti?", "Bugün kimi aramalıyım?", "Hangi gün daha çok personel lazım?", "Hangi ürünler geriliyor?", "En değerli müşteri hangi kanaldan geliyor?"];
  function kur() {
    dlg = document.createElement("dialog");
    dlg.className = "drawer analist";
    dlg.setAttribute("aria-labelledby", "anBaslik");
    dlg.innerHTML = `<div class="drawer-inner">
      <div class="drawer-head"><div class="an-kim"><span class="an-yuz" aria-hidden="true">🍪</span><div><h2 id="anBaslik">Kurabiye Analist</h2><p class="hint">CRM verisini okur, yorumlar; ad ve telefon görmez</p></div></div>
        <button type="button" class="btn btn-ghost" data-kapat aria-label="Paneli kapat">✕</button></div>
      <div class="drawer-body an-akis" id="anAkis" role="log" aria-live="polite" tabindex="0" aria-label="Sohbet"></div>
      <form class="an-form" id="anForm"><label class="sr-only" for="anSoru">Sorunuz</label>
        <input id="anSoru" type="text" maxlength="400" placeholder="Ör. Cumartesi neden önemli?" autocomplete="off">
        <button class="btn btn-primary" type="submit">Sor</button></form></div>`;
    document.body.appendChild(dlg);
    $("[data-kapat]", dlg).addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); const s = e.target.closest("[data-soru]"); if (s) gonder(s.dataset.soru); });
    $("#anForm", dlg).addEventListener("submit", (e) => { e.preventDefault(); gonder($("#anSoru").value); });
    $("#anAkis", dlg).innerHTML = `<div class="an-balon">Merhaba! Satışları, rezervasyonları, mesajları ve müşteri segmentlerini okuyabiliyorum. Ne merak ediyorsunuz?</div>
      <div class="an-oneri">${ORNEK.map((s) => `<button type="button" class="cip" data-soru="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
  }
  function ac(soru) {
    if (!dlg) kur();
    if (!dlg.open) dlg.showModal();
    if (soru) gonder(soru); else setTimeout(() => $("#anSoru").focus(), 30);
  }
  async function gonder(t) {
    t = String(t || "").trim();
    if (!t || mesgul) return;
    mesgul = true;
    const akis = $("#anAkis");
    $("#anSoru").value = "";
    $$(".an-oneri", akis).forEach((x) => x.remove());
    akis.insertAdjacentHTML("beforeend", `<div class="an-balon ben">${esc(t)}</div><div class="an-balon bekle" role="status"><span class="an-don" aria-hidden="true">🍪</span> Veriye bakıyorum…</div>`);
    akis.scrollTop = akis.scrollHeight;
    const bekle = akis.lastElementChild;
    gecmis.push({ rol: "kullanici", metin: t });
    try {
      const c = await sor("soru", { mesajlar: gecmis.slice(-8) });
      gecmis.push({ rol: "asistan", metin: c.cevap });
      const g = c.grafik && grafikSatir(c.grafik);
      const max = g ? Math.max(1, ...g[1].map((r) => Number(r[1]))) : 1;
      bekle.className = "an-balon";
      bekle.removeAttribute("role");
      bekle.innerHTML = `<div>${bagla(c.cevap)}</div>${g ? `<figure class="an-grafik"><figcaption>${esc(g[0])}</figcaption><div class="hbars">${g[1].map((r) => `<div class="hbar"><span class="name" title="${esc(r[0])}">${esc(r[0])}</span><div class="track" aria-hidden="true"><div class="fill" style="width:${Math.max(0.5, (r[1] / max) * 100).toFixed(1)}%"></div></div><span class="val">${esc(r[2])}</span></div>`).join("")}</div></figure>` : ""}
        ${denetimHtml(c.denetim)}${sayfaHtml(c.sayfa)}`;
      if (c.sorular?.length) akis.insertAdjacentHTML("beforeend", `<div class="an-oneri">${c.sorular.map((s) => `<button type="button" class="cip" data-soru="${esc(s)}">${esc(s)}</button>`).join("")}</div>`);
    } catch (e) {
      gecmis.pop();
      bekle.className = "an-balon hata";
      bekle.innerHTML = `${esc(e.message)} <button type="button" class="btn btn-sm" data-soru="${esc(t)}">Tekrar dene</button>`;
    }
    mesgul = false;
    bekle.scrollIntoView({ block: "nearest" });
    $("#anSoru").focus();
  }

  // ------------------------------------------------------------ hızlı arama (Ctrl+K)
  let kd, liste = [], secili = 0, sira = 0, zaman;
  function komutKur() {
    kd = document.createElement("dialog");
    kd.className = "komut";
    kd.setAttribute("aria-label", "Hızlı arama");
    kd.innerHTML = `<input id="kmGiris" type="text" role="combobox" aria-expanded="true" aria-controls="kmListe" aria-autocomplete="list" aria-label="Müşteri, rezervasyon ya da sayfa ara" placeholder="Müşteri, rezervasyon, sayfa ara ya da soru sor…" autocomplete="off" maxlength="120">
      <ul id="kmListe" role="listbox" aria-label="Sonuçlar"></ul><p class="komut-alt"><kbd>↑</kbd> <kbd>↓</kbd> gez · <kbd>Enter</kbd> aç · <kbd>Esc</kbd> kapat</p>`;
    document.body.appendChild(kd);
    const g = $("#kmGiris");
    g.addEventListener("input", () => { clearTimeout(zaman); sonuc(g.value, []); zaman = setTimeout(() => kayitAra(g.value), 220); });
    g.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); secili = (secili + (e.key === "ArrowDown" ? 1 : -1) + liste.length) % Math.max(1, liste.length); ciz(); }
      if (e.key === "Enter") { e.preventDefault(); calistir(liste[secili]); }
    });
    $("#kmListe").addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) calistir(liste[+li.dataset.i]); });
    kd.addEventListener("click", (e) => { if (e.target === kd) kd.close(); });
  }
  const duz = (s) => String(s).toLocaleLowerCase("tr");
  function sonuc(q, kayit) {
    q = q.trim();
    const uy = (s) => !q || duz(s).includes(duz(q));
    liste = [
      ...kayit,
      ...NAV.filter((n) => uy(n.label)).map((n) => ({ ic: "→", ad: n.label, alt: "Sayfa", href: n.href })),
      ...[{ ic: "🌓", ad: "Gece / gündüz modunu değiştir", fn: () => window.PPTema.degistir() }, { ic: "🍪", ad: "Kurabiye Analist'i aç", fn: () => ac() }].filter((a) => uy(a.ad)),
      ...(q.length > 3 ? [{ ic: "🍪", ad: `Analiste sor: “${q}”`, alt: "Yapay zekâ", fn: () => ac(q) }] : [])
    ];
    secili = 0;
    ciz();
  }
  function ciz() {
    $("#kmListe").innerHTML = liste.map((k, i) => `<li id="km${i}" role="option" data-i="${i}" aria-selected="${i === secili}"><span aria-hidden="true">${k.ic}</span><span>${esc(k.ad)}</span><small>${esc(k.alt || "")}</small></li>`).join("");
    $("#kmGiris").setAttribute("aria-activedescendant", liste.length ? "km" + secili : "");
    $("#km" + secili)?.scrollIntoView({ block: "nearest" });
  }
  async function kayitAra(ham) {
    const q = ham.replace(/[,()*%\\]/g, " ").trim();
    if (q.length < 2) return;
    const s = ++sira;
    const [m, r] = await Promise.all([
      sb.from("v_customer_list").select("code,full_name,email,segment").or(["full_name", "code", "email", "phone"].map((c) => `${c}.ilike.*${q}*`).join(",")).limit(5),
      sb.from("v_reservation_list").select("code,customer_name,reservation_at,party_size").or(["code", "customer_name"].map((c) => `${c}.ilike.*${q}*`).join(",")).order("reservation_at", { ascending: false }).limit(4)
    ]);
    if (s !== sira || $("#kmGiris").value !== ham) return;
    sonuc(ham, [
      ...(m.data || []).map((x) => ({ ic: "👤", ad: x.full_name || x.email, alt: `${x.code} · ${x.segment}`, href: `musteri.html?kod=${encodeURIComponent(x.code)}` })),
      ...(r.data || []).map((x) => ({ ic: "📅", ad: `${x.code} · ${x.customer_name}`, alt: `${fmt.dateTime(x.reservation_at)} · ${x.party_size} kişi`, href: `rezervasyonlar.html?ara=${encodeURIComponent(x.code)}&zaman=tumu` }))
    ]);
  }
  function calistir(k) { if (!k) return; kd.close(); if (k.href) location.href = k.href; else k.fn(); }
  function komutAc() { if (!kd) komutKur(); if (kd.open) return; kd.showModal(); $("#kmGiris").value = ""; sonuc("", []); $("#kmGiris").focus(); }

  document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (document.body.classList.contains("ready")) komutAc(); } });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-komut]")) komutAc();
    const a = e.target.closest("[data-analist]");
    if (a) ac(a.dataset.analist || "");
  });

  // Yapay zekâ metnini panoya kopyalama
  async function kopyala(t) { try { await navigator.clipboard.writeText(t); toast("Metin kopyalandı."); } catch (_) { toast("Kopyalanamadı; metni seçip kopyalayın.", true); } }
  window.PPZeka = { sor, ac, bagla, denetimHtml, sayfaHtml, kopyala };
})();
