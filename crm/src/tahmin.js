// Play ProBiz CRM — tahmin ve fırsatlar
(function () {
  "use strict";
  const { sb, esc, $, fmt, addDays, LABELS, state, errText, toast, initPage } = window.PP;
  const C = window.PPCharts, UFUK = 14;
  let admin = null, liste = [];
  const rpc = async (ad, p) => { const { data, error } = await sb.rpc(ad, p); if (error) throw new Error(/function|schema cache/i.test(error.message) ? "Veritabanında 10_crm_zeka.sql henüz çalıştırılmamış." : errText(error)); return data; };
  const gunAdi = (iso) => new Intl.DateTimeFormat("tr-TR", { weekday: "long", timeZone: "UTC" }).format(new Date(iso + "T12:00:00Z"));

  async function tahmin() {
    const el = $("#tahGrafik");
    state(el, "loading");
    try {
      const g = await rpc("crm_gunluk", { p_gun: 182 });
      const bugun = fmt.isoDay(), t = window.PPTahmin.tahminEt(g.map((d) => Number(d.net)), 45);
      if (!g.some((d) => d.net > 0)) return state(el, "empty", "Tahmin için yeterli satış yok.");
      const ileri = t.gunler.map((d, i) => ({ ...d, gun: addDays(bugun, i) }));
      const hafta = ileri.slice(0, 7), hTop = hafta.reduce((s, d) => s + d.deger, 0), enYogun = hafta.reduce((a, b) => (b.deger > a.deger ? b : a));
      const ay = bugun.slice(0, 7), olan = g.filter((d) => d.gun.startsWith(ay)).reduce((s, d) => s + Number(d.net), 0);
      const kalan = ileri.filter((d) => d.gun.startsWith(ay)).reduce((s, d) => s + d.deger, 0);
      const ayAdi = new Intl.DateTimeFormat("tr-TR", { month: "long", timeZone: "UTC" }).format(new Date(bugun + "T12:00:00Z"));
      $("#kpis").innerHTML = [
        ["Önümüzdeki 7 gün", fmt.tl(hTop), `Olası aralık ${fmt.tl(hTop * t.h10)} – ${fmt.tl(hTop * t.h90)}`],
        [`${ayAdi[0].toLocaleUpperCase("tr")}${ayAdi.slice(1)} sonu tahmini`, fmt.tl(olan + kalan), `${fmt.tl(olan)} gerçekleşti, ${fmt.tl(kalan)} bekleniyor`],
        ["Haftanın en yoğun günü", gunAdi(enYogun.gun), `${fmt.day(enYogun.gun)} · beklenen ${fmt.tl(enYogun.deger)}`],
        ["Tahminin ölçülen hatası", t.hataHafta === null ? "—" : fmt.pct(t.hataHafta), `Haftalık toplamda, son 8 hafta sınandı · günlük ${fmt.pct(t.hataGun)}`]
      ].map(([l, v, m]) => `<article class="card kpi"><span class="label">${esc(l)}</span><span class="value">${esc(v)}</span><span class="meta">${esc(m)}</span></article>`).join("");
      const son = g.slice(-28), on = ileri.slice(0, UFUK), kisa = (d) => fmt.dateShort(d + "T12:00:00+03:00");
      C.tahminCizgi(el, son.map((d) => ({ label: kisa(d.gun), value: d.net / 100, tip: `<strong>${esc(fmt.day(d.gun))} ${esc(gunAdi(d.gun))}</strong>${esc(fmt.tl(d.net))} · ${esc(d.siparis)} sipariş` })),
        on.map((d) => ({ label: kisa(d.gun), value: d.deger / 100, alt: d.alt / 100, ust: d.ust / 100, tip: `<strong>${esc(fmt.day(d.gun))} ${esc(gunAdi(d.gun))}</strong>Beklenen ${esc(fmt.tl(d.deger))}<br><span>${esc(fmt.tl(d.alt))} – ${esc(fmt.tl(d.ust))}</span>` })),
        { height: 310, ariaLabel: `Son 28 günün satışı ve ${UFUK} günlük tahmin`, axisFormat: (v) => (v >= 1000 ? `₺${fmt.num(Math.round(v / 1000))}B` : `₺${fmt.num(v)}`) });
      C.withTableToggle($("#tahToggle"), el, $("#tahTablo"), () => `<div class="table-wrap"><table class="mini"><thead><tr><th>Gün</th><th class="num">Beklenen</th><th class="num">En az</th><th class="num">En çok</th></tr></thead><tbody>${on.map((d) => `<tr><td>${esc(fmt.day(d.gun))} ${esc(gunAdi(d.gun))}</td><td class="num">${esc(fmt.tl(d.deger))}</td><td class="num">${esc(fmt.tl(d.alt))}</td><td class="num">${esc(fmt.tl(d.ust))}</td></tr>`).join("")}</tbody></table></div>`);
      $("#tahNot").textContent = "Bant, geçmiş tahminlerin 10'da 8'inin düştüğü aralıktır. Okulun açılıp kapandığı haftalarda ve kampanya günlerinde hata büyür; yöntem bunları önceden bilemez.";
    } catch (e) { $("#kpis").innerHTML = ""; state(el, "error", e.message, tahmin); }
  }

  function aramaCiz() {
    const el = $("#arama");
    if (!liste.length) return state(el, "empty", "Bugün aranacak kimse yok. Düzenli müşteriler ritminde geliyor. 👍");
    el.innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Müşteri</th><th scope="col">Geliş ritmi</th><th scope="col" class="hide-sm">Favorisi</th><th scope="col" class="num">Aylık değeri</th><th scope="col"><span class="sr-only">İşlem</span></th></tr></thead><tbody>${liste.map((m) => {
      const izin = (k) => m.izinler.includes(k), oran = Math.min(100, (m.ritimGun / m.gecenGun) * 100);
      return `<tr data-kod="${esc(m.kod)}"><td><a href="musteri.html?kod=${encodeURIComponent(m.kod)}">${esc(m.ad)}</a><span class="sub">${esc(m.kod)} · ${esc(m.ziyaret)} ziyaret${m.sentetik ? " · sentetik" : ""}</span></td>
        <td><strong>${esc(m.gecenGun)} gündür yok</strong><span class="sub">Genelde ${esc(m.ritimGun)} günde bir gelir</span><div class="ritim" aria-hidden="true"><i style="width:${oran.toFixed(0)}%"></i></div></td>
        <td class="hide-sm">${esc(m.favori || "—")}</td><td class="num">${esc(fmt.tl(m.aylikKurus))}</td>
        <td><div class="actions">${m.telefon ? `<a class="btn btn-sm" href="tel:${esc(m.telefon.replace(/\s/g, ""))}">Ara</a>` : ""}${m.eposta && izin("e-posta") ? `<a class="btn btn-sm" href="mailto:${esc(m.eposta)}?subject=${encodeURIComponent("Seni özledik! 🎲 Play ProBiz")}">E-posta</a>` : ""}<button type="button" class="btn btn-sm btn-ok" data-arandi="${esc(m.kod)}">Görüşüldü</button></div></td></tr>`;
    }).join("")}</tbody></table></div>`;
  }
  async function arama() {
    state($("#arama"), "loading");
    try { liste = await rpc("crm_arama_listesi", { p_limit: 10 }); aramaCiz(); } catch (e) { state($("#arama"), "error", e.message, arama); }
  }
  async function arandi(kod, b) {
    b.disabled = true;
    const { data: m, error } = await sb.from("customers").select("id").eq("code", kod).maybeSingle();
    const s = error || !m ? { error: error || { message: "Müşteri bulunamadı." } }
      : await sb.from("interactions").insert({ customer_id: m.id, channel: "telefon", interaction_type: "takip", notes: "Arama listesinden görüşüldü.", actor: admin.full_name });
    if (s.error) { b.disabled = false; return toast("Kaydedilemedi: " + errText(s.error), true); }
    liste = liste.filter((x) => x.kod !== kod);
    toast(`${kod} ile görüşme, müşteri geçmişine işlendi. 7 gün listede çıkmaz.`);
    if (liste.length) aramaCiz(); else arama();
  }

  async function sepet() {
    const el = $("#sepet");
    state(el, "loading");
    try {
      const d = await rpc("crm_sepet", { p_gun: 180, p_limit: 6 });
      if (!d.length) return state(el, "empty", "Belirgin bir ürün ikilisi yok.");
      el.innerHTML = `<ul class="ikili">${d.map((x) => `<li><div><strong>${esc(x.a)} + ${esc(x.b)}</strong><span class="sub">${esc(fmt.num(x.siparis))} siparişte birlikte · liste fiyatı ${esc(fmt.tl(x.tutarKurus))}</span></div><span class="badge b-brand">beklenenin ${esc(fmt.pct(x.lift).slice(1))} katı</span></li>`).join("")}</ul><p class="hint">Bu ikililer menüde yan yana ya da “oyun menüsü” olarak sunulabilir. Fark küçükse sonuç rastlantı olabilir; önce bir hafta deneyin.</p>`;
    } catch (e) { state(el, "error", e.message, sepet); }
  }
  async function kanal() {
    const el = $("#kanal");
    state(el, "loading");
    try {
      const d = (await rpc("crm_kanal", {})).filter((k) => k.alisveris > 0).sort((a, b) => b.kisiBasiKurus - a.kisiBasiKurus);
      if (!d.length) return state(el, "empty", "Henüz alışveriş yok.");
      const ad = (k) => LABELS.channel[k.kanal] || k.kanal;
      C.hbars(el, d.map((k) => ({ label: ad(k), value: k.kisiBasiKurus, valueLabel: fmt.tl(k.kisiBasiKurus), title: `${ad(k)}: ${k.musteri} müşteri` })), { ariaLabel: "Kazanım kanalına göre kişi başı ciro" });
      C.withTableToggle($("#kanToggle"), el, $("#kanTablo"), () => `<table class="mini"><thead><tr><th>Kanal</th><th class="num">Müşteri</th><th class="num">Tekrar gelen</th><th class="num">Kişi başı</th><th class="num">Toplam</th></tr></thead><tbody>${d.map((k) => `<tr><td>${esc(ad(k))}</td><td class="num">${esc(fmt.num(k.musteri))}</td><td class="num">${esc(fmt.pct((k.tekrar * 100) / k.alisveris))}</td><td class="num">${esc(fmt.tl(k.kisiBasiKurus))}</td><td class="num">${esc(fmt.tl(k.ciroKurus))}</td></tr>`).join("")}</tbody></table>`);
    } catch (e) { state(el, "error", e.message, kanal); }
  }

  initPage("tahmin").then((c) => {
    admin = c.admin;
    $("#arama").addEventListener("click", (e) => { const b = e.target.closest("[data-arandi]"); if (b) arandi(b.dataset.arandi, b); });
    tahmin(); arama(); sepet(); kanal();
  }).catch(() => {});
})();
