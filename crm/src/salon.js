// Play ProBiz CRM — Canlı salon: günün rezervasyonları kafe planında, saat saat.
// Plan, sitedeki 3 boyutlu sanal turla aynı ölçülerdedir (metre). Masa kapasiteleri projenin varsayımıdır.
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, addDays, dayStartUtc, LABELS, badge, state, errText, toast, initPage, onNewRecord } = window.PP;
  // [kod, bölge, x, z, kapasite, şekil]
  const MASALAR = [
    ["N1", "Neon duvar", 2.9, 1.2, 6], ["N2", "Neon duvar", 5.7, 1.2, 6], ["N3", "Neon duvar", 8.5, 1.2, 6],
    ["S1", "Oyun salonu", 2.9, 4.3, 4], ["S2", "Oyun salonu", 5.7, 4.3, 4], ["S3", "Oyun salonu", 8.5, 4.3, 4],
    ["S4", "Oyun salonu", 2.9, 7.1, 4], ["S5", "Oyun salonu", 5.7, 7.1, 4], ["S6", "Oyun salonu", 8.5, 7.1, 4],
    ["S7", "Oyun salonu", 2.9, 9.9, 4], ["S8", "Oyun salonu", 5.7, 9.9, 4], ["S9", "Oyun salonu", 8.5, 9.9, 4],
    ["K1", "Vitrin önü", 11.3, 7.6, 4], ["K2", "Vitrin önü", 11.3, 10.2, 4],
    ["L1", "Lounge", 8, 14, 8], ["C1", "Cam kenarı", 3.3, 14.9, 2],
    ["B1", "Balkon", 20.2, 1.6, 3], ["B2", "Balkon", 20.2, 4.2, 3], ["B3", "Balkon", 20.2, 6.7, 3], ["B4", "Balkon", 20.2, 9.2, 3]
  ].map(([kod, bolge, x, z, kap]) => ({ kod, bolge, x, z, kap }));
  const BUL = new Map(MASALAR.map((m) => [m.kod, m]));
  const TOPLAM = MASALAR.reduce((s, m) => s + m.kap, 0);
  const ACILIS = 11 * 60, KAPANIS = 24.5 * 60;
  const dk = (v) => { const [h, m] = fmt.time(v).split(":").map(Number); return h * 60 + m + (h < 5 ? 1440 : 0); };
  const saatYaz = (d) => `${String(Math.floor(d / 60) % 24).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`;
  let gun = fmt.isoDay(), an = 20 * 60, rez = [], secili = null, oynat = null, elle = false;

  /** Rezervasyonlara masa bulur: kayıtlı atama önce; sonra yeterli en küçük boş masa, yoksa yan yana masalar. */
  function yerlestir(liste) {
    const dolu = []; // {kod, bas, son}
    const bos = (kod, r) => !dolu.some((d) => d.kod === kod && d.bas < r.son && r.bas < d.son);
    const al = (r, kodlar) => { r.masalar = kodlar; kodlar.forEach((kod) => dolu.push({ kod, bas: r.bas, son: r.son })); };
    liste.forEach((r) => { r.masalar = []; r.sorun = ""; });
    liste.filter((r) => r.masa).forEach((r) => {
      const k = r.masa.split("+").filter((x) => BUL.has(x));
      if (k.some((x) => !bos(x, r))) r.sorun = "Aynı saatte başka bir rezervasyonla çakışıyor";
      else if (k.reduce((s, x) => s + BUL.get(x).kap, 0) < r.party_size) r.sorun = "Kişi sayısı masaya sığmıyor";
      al(r, k);
    });
    [...liste].filter((r) => !r.masa).sort((a, b) => b.party_size - a.party_size || a.bas - b.bas).forEach((r) => {
      const uygun = MASALAR.filter((m) => bos(m.kod, r));
      const tek = uygun.filter((m) => m.kap >= r.party_size).sort((a, b) => a.kap - b.kap)[0];
      if (tek) return al(r, [tek.kod]);
      // En yakın boş masaları birleştir (en az sandalye fazlası, en kısa mesafe)
      let en = null;
      uygun.forEach((bas) => {
        const yakin = [...uygun].sort((a, b) => Math.hypot(a.x - bas.x, a.z - bas.z) - Math.hypot(b.x - bas.x, b.z - bas.z));
        const sec = []; let kap = 0, yol = 0;
        for (const m of yakin) { sec.push(m.kod); kap += m.kap; yol += Math.hypot(m.x - bas.x, m.z - bas.z); if (kap >= r.party_size) break; }
        if (kap >= r.party_size) { const puan = sec.length * 6 + yol + (kap - r.party_size); if (!en || puan < en.puan) en = { puan, sec }; }
      });
      if (en) al(r, en.sec); else r.sorun = "Bu saatte yeterli boş masa yok";
    });
  }

  const oAn = () => rez.filter((r) => r.bas <= an && an < r.son);
  const renk = (r) => (r.sorun ? "sorun" : r.status === "beklemede" ? "bekliyor" : r.status === "geldi" ? "geldi" : "onayli");

  function planCiz() {
    const S = 40, X = (v) => v * S + 14, Z = (v) => v * S + 14;
    const yol = (p) => p.map(([x, z], i) => `${i ? "L" : "M"}${X(x)} ${Z(z)}`).join(" ") + " Z";
    const kisi = new Map();
    oAn().forEach((r) => r.masalar.forEach((k) => kisi.set(k, r)));
    const etiket = (x, z, t) => `<text class="bolge" x="${X(x)}" y="${Z(z)}">${t}</text>`;
    let s = `<svg viewBox="0 0 876 796" role="group" aria-label="Kafe planı, saat ${saatYaz(an)}">
      <path class="zemin" d="${yol([[0, 0], [18, 0], [18, 11.2], [13.2, 16], [0, 16]])}"/>
      <path class="teras" d="${yol([[18, 0], [21.2, 0], [21.2, 15], [17, 19.2], [12, 19.2], [12, 16], [13.2, 16], [18, 11.2]])}"/>
      <rect class="esya" x="${X(0.1)}" y="${Z(3.2)}" width="22" height="${7.4 * S}" rx="4"/><rect class="esya" x="${X(0.1)}" y="${Z(11.1)}" width="24" height="${4.2 * S}" rx="4"/>
      <rect class="esya vitrin" x="${X(12.2)}" y="${Z(3.5)}" width="${5.1 * S}" height="34" rx="16"/><rect class="esya" x="${X(12.3)}" y="${Z(0.1)}" width="${5.5 * S}" height="20" rx="4"/>
      <path class="neon" d="M${X(1.2)} ${Z(0.12)} H${X(10.6)}"/><path class="kapi" d="M${X(14.85)} ${Z(14.35)} L${X(16.35)} ${Z(12.85)}"/>
      <rect class="hali" x="${X(5.8)}" y="${Z(12.45)}" width="${4.4 * S}" height="${2.9 * S}" rx="10"/>
      ${etiket(5.9, 2.75, "Neon duvar")}${etiket(14.8, 5.35, "Tatlı vitrini · kasa")}${etiket(15.1, 1.45, "Mağaza")}${etiket(8, 12.1, "Lounge")}${etiket(19.6, 11.2, "Balkon")}${etiket(14.5, 17.9, "Giriş")}
      <text class="bolge" transform="translate(${X(1.15)} ${Z(6.9)}) rotate(-90)">Oyun kütüphanesi</text><text class="bolge" transform="translate(${X(1.2)} ${Z(13.2)}) rotate(-90)">Bardak atölyesi</text>`;
    MASALAR.forEach((m) => {
      const r = kisi.get(m.kod);
      const w = m.kod === "L1" ? 92 : m.kap >= 6 ? 74 : m.kap === 4 ? 60 : 42, h = m.kod === "L1" ? 46 : m.kap === 3 ? 52 : 40;
      const cx = X(m.x), cy = Z(m.z), sand = [];
      const ust = Math.ceil(m.kap / 2), alt = m.kap - ust;
      if (m.kap === 3) sand.push([-w / 2 - 9, -12], [-w / 2 - 9, 12], [w / 2 + 9, 0]);
      else { for (let i = 0; i < ust; i++) sand.push([(i + 1) * w / (ust + 1) - w / 2, -h / 2 - 9]); for (let i = 0; i < alt; i++) sand.push([(i + 1) * w / (alt + 1) - w / 2, h / 2 + 9]); }
      // Oturan kişi sayısı kadar sandalye dolu görünür (birleştirilmiş masalarda sırayla dağıtılır)
      let oturan = 0;
      if (r) { let kalan = r.party_size; for (const k of r.masalar) { const n = Math.min(kalan, BUL.get(k).kap); if (k === m.kod) oturan = n; kalan -= n; } }
      const bilgi = r ? `${m.kod}, ${m.bolge}: ${r.customer_name}, ${r.party_size} kişi, ${saatYaz(r.bas)}–${saatYaz(r.son)}, ${LABELS.resStatus[r.status][0]}` : `${m.kod}, ${m.bolge}, ${m.kap} kişilik, boş`;
      s += `<g class="masa ${r ? "dolu " + renk(r) : "bos"}${r && r.id === secili ? " secili" : ""}" transform="translate(${cx} ${cy})" data-masa="${m.kod}" tabindex="0" role="button" aria-label="${esc(bilgi)}"><title>${esc(bilgi)}</title>
        ${sand.map(([a, b], i) => `<circle class="sandalye${i < oturan ? " var" : ""}" cx="${a}" cy="${b}" r="6.5"/>`).join("")}
        <rect class="tabla" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${m.kod === "C1" ? 21 : 9}"/><text class="no" y="${r ? -3 : 5}">${m.kod}</text>${r ? `<text class="ad" y="12">${r.masalar.length > 1 ? `${oturan} / ${r.party_size}` : `${r.party_size} kişi`}</text>` : ""}</g>`;
    });
    $("#plan").innerHTML = s + "</svg>";
  }

  function ozetCiz() {
    const simdi = oAn(), kisi = simdi.reduce((s, r) => s + r.party_size, 0), dolu = new Set(simdi.flatMap((r) => r.masalar)).size;
    let zirve = { d: ACILIS, k: 0 };
    for (let d = ACILIS; d < KAPANIS; d += 15) { const k = rez.filter((r) => r.bas <= d && d < r.son).reduce((s, r) => s + r.party_size, 0); if (k > zirve.k) zirve = { d, k }; }
    const kart = [
      [`Saat ${saatYaz(an)} · dolu masa`, `${dolu} / ${MASALAR.length}`, `${kisi} kişi · doluluk ${fmt.pct((kisi * 100) / TOPLAM)}`],
      ["Günün en yoğun anı", zirve.k ? saatYaz(zirve.d) : "—", zirve.k ? `${zirve.k} kişi aynı anda` : "Rezervasyon yok"],
      ["Bugünkü rezervasyon", fmt.num(rez.length), `${fmt.num(rez.reduce((s, r) => s + r.party_size, 0))} kişi · ${rez.filter((r) => r.status === "beklemede").length} onay bekliyor`],
      ["Yer sorunu", fmt.num(rez.filter((r) => r.sorun).length), rez.some((r) => r.sorun) ? "Listede kırmızı işaretli" : "Herkese yer var"]
    ];
    kart[2][0] = gun === fmt.isoDay() ? "Bugünkü rezervasyon" : "Günün rezervasyonu";
    $("#ozet").innerHTML = kart.map(([l, v, m], i) => `<article class="card kpi${i === 3 && v !== "0" ? " alert" : ""}"><span class="label">${esc(l)}</span><span class="value">${esc(v)}</span><span class="meta">${esc(m)}</span></article>`).join("");
  }

  function listeCiz() {
    const el = $("#liste");
    if (!rez.length) return state(el, "empty", "Bu gün için rezervasyon yok.");
    el.innerHTML = `<ul class="salon-liste">${rez.map((r) => `<li class="${renk(r)}${r.id === secili ? " secili" : ""}${r.bas <= an && an < r.son ? " simdi" : ""}" data-id="${esc(r.id)}">
      <button type="button" class="sl-sec" data-sec="${esc(r.id)}"><strong>${saatYaz(r.bas)}</strong><span>${esc(r.customer_name)}<small>${r.party_size} kişi · ${esc(r.reservation_type === "etkinlik" ? r.event_type || "Etkinlik" : r.preferred_game || "Oyun masada seçilecek")}</small></span></button>
      <span class="sl-sag">${badge("resStatus", r.status)}
        <label><span class="sr-only">${esc(r.code)} masası</span><select data-masasec="${esc(r.id)}">${secenek(r)}</select></label></span>
      ${r.sorun ? `<p class="sl-sorun">⚠ ${esc(r.sorun)}</p>` : ""}</li>`).join("")}</ul>`;
  }
  function secenek(r) {
    const kod = r.masalar.join("+");
    const mesgul = new Set(rez.filter((o) => o.id !== r.id && o.masa && o.bas < r.son && r.bas < o.son).flatMap((o) => o.masalar));
    const dizi = MASALAR.filter((m) => m.kap >= r.party_size && !mesgul.has(m.kod));
    return `<option value="">${r.masa ? "Öneriye dön" : kod ? "Öneri: " + kod : "Masa yok"}</option>` +
      (r.masa ? `<option value="${esc(kod)}" selected>✓ ${esc(kod)}</option>` : kod ? `<option value="${esc(kod)}">${esc(kod)} — öneriyi kaydet</option>` : "") +
      dizi.filter((m) => m.kod !== kod).map((m) => `<option value="${m.kod}">${m.kod} · ${m.bolge} (${m.kap})</option>`).join("");
  }

  function ciz() {
    const kay = $("#saat");
    kay.value = an;
    kay.setAttribute("aria-valuetext", saatYaz(an));
    $("#saatYazi").textContent = saatYaz(an);
    planCiz();
    ozetCiz();
    // Liste, açık bir seçim kutusunu bozmamak için yalnızca işaret güncellenerek tazelenir
    $$("#liste li[data-id]").forEach((li) => { const r = rez.find((x) => x.id === li.dataset.id); li.classList.toggle("simdi", r.bas <= an && an < r.son); li.classList.toggle("secili", r.id === secili); });
  }

  function yogunluk() {
    const n = (KAPANIS - ACILIS) / 30, k = Array.from({ length: n }, (_, i) => { const d = ACILIS + i * 30; return rez.filter((r) => r.bas <= d && d < r.son).reduce((s, r) => s + r.party_size, 0); });
    const max = Math.max(1, ...k);
    $("#yogunluk").innerHTML = k.map((v) => `<i style="height:${Math.max(4, (v / max) * 100)}%"></i>`).join("");
  }

  let istek = 0;
  async function yukle() {
    const n = ++istek;
    $("#gun").value = gun;
    $("#gun").max = fmt.isoDay();
    $("#sonra").disabled = gun >= fmt.isoDay();
    $("#gunAdi").textContent = new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(gun + "T12:00:00"));
    if (!rez.length) state($("#liste"), "loading", "Rezervasyonlar yükleniyor…");
    const { data, error } = await sb.from("v_reservation_list").select("id,code,customer_name,customer_code,reservation_at,party_size,reservation_type,event_type,preferred_game,status,is_synthetic,masa")
      .gte("reservation_at", dayStartUtc(gun)).lt("reservation_at", dayStartUtc(addDays(gun, 1))).in("status", ["beklemede", "onaylandi", "geldi"]).order("reservation_at", { ascending: true });
    if (n !== istek) return;
    if (error) { rez = []; planCiz(); $("#ozet").innerHTML = ""; return state($("#liste"), "error", /masa/.test(error.message) ? "Veritabanında 10_crm_zeka.sql henüz çalıştırılmamış." : errText(error), yukle); }
    rez = data.map((r) => { const bas = dk(r.reservation_at); return { ...r, bas, son: bas + (r.reservation_type === "etkinlik" ? 180 : 120) }; });
    yerlestir(rez);
    if (!elle) { // açılışta: bugünse şimdiki saat (kafe kapalıysa açılış saati), geçmiş günse en yoğun an
      const bugun = gun === fmt.isoDay(), [sa, da] = fmt.time(new Date()).split(":").map(Number);
      an = bugun ? Math.floor((sa * 60 + da) / 15) * 15 : 20 * 60;
      if (!bugun && !oAn().length && rez.length) an = rez.reduce((en, r) => (oAnda(r.bas) > oAnda(en) ? r.bas : en), rez[0].bas);
      an = Math.min(KAPANIS - 15, Math.max(ACILIS, an));
    }
    listeCiz();
    yogunluk();
    ciz();
  }
  const oAnda = (d) => rez.filter((r) => r.bas <= d && d < r.son).reduce((s, r) => s + r.party_size, 0);

  async function masaKaydet(id, masa) {
    const r = rez.find((x) => x.id === id);
    const { data, error } = await sb.from("reservations").update({ masa: masa || null }).eq("id", id).select("id,masa");
    if (error || !data?.length) { toast("Masa kaydedilemedi: " + (errText(error) || "yetki yok."), true); listeCiz(); return; }
    r.masa = data[0].masa;
    yerlestir(rez);
    listeCiz();
    ciz();
    toast(masa ? `${r.customer_name} → ${masa}` : `${r.code} için öneriye dönüldü.`);
  }

  function sec(id, git) {
    secili = secili === id ? null : id;
    const r = rez.find((x) => x.id === secili);
    if (r && git && !(r.bas <= an && an < r.son)) { an = Math.min(KAPANIS - 15, r.bas); elle = true; }
    ciz();
  }
  function durdur() { clearInterval(oynat); oynat = null; $("#oynat").textContent = "▶ Günü oynat"; $("#oynat").setAttribute("aria-pressed", "false"); }

  initPage("salon").then(() => {
    // Canlı salon bugünü ve geçmişi gösterir; ileri tarihli kayıtlar Rezervasyonlar sayfasındadır
    const git = (g) => { if (g > fmt.isoDay()) { g = fmt.isoDay(); toast("Canlı salon ileri tarihleri göstermez. Gelecek rezervasyonlar için Rezervasyonlar sayfasına bakın."); } durdur(); gun = g; elle = false; secili = null; rez = []; yukle(); };
    $("#gun").addEventListener("change", () => { if ($("#gun").value) git($("#gun").value); });
    $("#once").addEventListener("click", () => git(addDays(gun, -1)));
    $("#sonra").addEventListener("click", () => git(addDays(gun, 1)));
    $("#bugun").addEventListener("click", () => git(fmt.isoDay()));
    $("#saat").addEventListener("input", () => { durdur(); elle = true; an = +$("#saat").value; ciz(); });
    $("#oynat").addEventListener("click", () => {
      if (oynat) return durdur();
      if (!rez.length) return toast("Bu gün oynatılacak rezervasyon yok.");
      elle = true;
      an = Math.max(ACILIS, Math.min(...rez.map((r) => r.bas)) - 30);
      const bitis = Math.min(KAPANIS - 15, Math.max(...rez.map((r) => r.son)));
      $("#oynat").textContent = "❚❚ Durdur";
      $("#oynat").setAttribute("aria-pressed", "true");
      ciz();
      oynat = setInterval(() => { an += 15; if (an >= bitis) { an = bitis; durdur(); } ciz(); }, 260);
    });
    $("#plan").addEventListener("click", (e) => masaTik(e.target.closest("[data-masa]")));
    $("#plan").addEventListener("keydown", (e) => { const m = e.target.closest("[data-masa]"); if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const k = m.dataset.masa; masaTik(m); $(`#plan [data-masa="${k}"]`)?.focus(); } });
    const masaTik = (g) => { if (!g) return; const r = oAn().find((x) => x.masalar.includes(g.dataset.masa)); if (!r) return; durdur(); sec(r.id); $(`#liste li[data-id="${CSS.escape(r.id)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    $("#liste").addEventListener("click", (e) => { const b = e.target.closest("[data-sec]"); if (b) { durdur(); sec(b.dataset.sec, true); } });
    $("#liste").addEventListener("change", (e) => { const s = e.target.closest("[data-masasec]"); if (s) masaKaydet(s.dataset.masasec, s.value); });
    onNewRecord(() => { if (!oynat) yukle(); });
    yukle();
  }).catch(() => {});
})();
