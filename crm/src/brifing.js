// Play ProBiz CRM — günün brifingi. Önce kuralla yazılan özet hemen görünür; yapay zekâ yanıt verirse yerini alır.
(function () {
  "use strict";
  const { sb, esc, $, fmt } = window.PP;
  const Z = window.PPZeka;
  const YUZDE = (a, b) => (b ? ((a - b) / b) * 100 : null);
  let ozet = null, metin = "", sesli = false;

  function kuralli(o) {
    const f = YUZDE(o.dun.netKurus, Number(o.dunBeklenen.netKurus)), h = YUZDE(o.son7.netKurus, o.onceki7.netKurus);
    const gun = new Intl.DateTimeFormat("tr-TR", { weekday: "long", timeZone: "UTC" }).format(new Date(Date.parse(o.bugun + "T12:00:00Z") - 864e5));
    const yon = (p) => (p === null ? "" : Math.abs(p) < 3 ? "ortalamaya yakın" : `ortalamanın ${fmt.pct(Math.abs(p))} ${p > 0 ? "üzerinde" : "altında"}`);
    const y = [], r = o.rezervasyon;
    if (o.mesaj.yuksek) y.push({ is: `${o.mesaj.yuksek} yüksek öncelikli mesajı yanıtlayın.`, neden: `En eski açık mesaj ${o.mesaj.enEskiGun} gündür bekliyor.`, sayfa: "mesajlar" });
    if (r.onayBekleyen) y.push({ is: `Onay bekleyen ${r.onayBekleyen} rezervasyona dönün.`, neden: `Bugün ${r.bugun.adet} rezervasyonla ${r.bugun.kisi} kişi bekleniyor.`, sayfa: "rezervasyonlar" });
    if (o.bardak) y.push({ is: `${o.bardak} bardak tasarımını hazırlayın.`, neden: "Müşteri sonucu sitede bildirim olarak bekliyor.", sayfa: "bardaklar" });
    if (o.arama.length) { const a = o.arama[0]; y.push({ is: `${a.kod} kodlu müşteriyi arayın.`, neden: `Genelde ${a.ritimGun} günde bir gelirdi, ${a.gecenGun} gündür yok.`, sayfa: "tahmin" }); }
    return {
      baslik: o.dun.siparis ? `Dün ${fmt.tl(o.dun.netKurus)} net satış, ${yon(f)}` : "Dün satış kaydı yok",
      ozet: `Dün ${gun}, ${fmt.num(o.dun.siparis)} sipariş geldi; son 4 haftanın aynı gününde ortalama ${fmt.tl(o.dunBeklenen.netKurus)} satılmıştı. Son 7 gün ${fmt.tl(o.son7.netKurus)}${h === null ? "" : `, önceki 7 güne göre ${fmt.pct(Math.abs(h))} ${h >= 0 ? "yüksek" : "düşük"}`}.`,
      yapilacaklar: y.slice(0, 3)
    };
  }

  function ciz(b, ai) {
    $("#brBaslik").textContent = b.baslik;
    $("#brKaynak").hidden = false;
    $("#brKaynak").textContent = ai ? "Yapay zekâ yorumu" : "Otomatik özet";
    $("#brIcerik").innerHTML = `<p>${Z.bagla(b.ozet)}</p>${b.yapilacaklar.length ? `<ol class="br-is">${b.yapilacaklar.map((x) => `<li><div><strong>${Z.bagla(x.is)}</strong><span>${Z.bagla(x.neden)}</span></div>${Z.sayfaHtml(x.sayfa)}</li>`).join("")}</ol>` : ""}${ai ? Z.denetimHtml(b.denetim) : ""}`;
    metin = [b.baslik + ".", b.ozet, b.yapilacaklar.length ? "Bugün yapılacaklar." : "", ...b.yapilacaklar.map((x, i) => `${i + 1}. ${x.is} ${x.neden}`)].join(" ");
    $("#brDinle").hidden = !("speechSynthesis" in window);
  }

  const anahtar = () => "pp-brifing-" + ozet.bugun;
  async function yapayZeka(zorla) {
    if (!zorla) { // günde bir kez yazdırılır; gün içinde aynı metin gösterilir
      try { const k = JSON.parse(localStorage.getItem(anahtar()) || "null"); if (k) { ciz(k, true); $("#brYenile").hidden = false; return; } } catch (_) { /* yoksay */ }
    }
    const b = $("#brYenile");
    b.hidden = false; b.disabled = true; b.textContent = "🍪 Yorumlanıyor…";
    try {
      const c = await Z.sor("brifing");
      ciz(c, true);
      try { Object.keys(localStorage).filter((k) => k.startsWith("pp-brifing-")).forEach((k) => localStorage.removeItem(k)); localStorage.setItem(anahtar(), JSON.stringify(c)); } catch (_) { /* yoksay */ }
      b.textContent = "↻ Yeniden yaz";
    } catch (e) { b.textContent = "↻ Yapay zekâyı dene"; b.title = e.message; if (zorla) window.PP.toast(e.message, true); }
    b.disabled = false;
  }

  async function yukle() {
    const { data, error } = await sb.rpc("crm_ozet");
    if (error) { $(".brifing").hidden = true; return; } // 10_crm_zeka.sql henüz çalıştırılmamış
    ozet = data;
    ciz(kuralli(ozet), false);
    yapayZeka(false);
  }
  function dinle() {
    const s = window.speechSynthesis, b = $("#brDinle");
    if (sesli) { s.cancel(); return; }
    const u = new SpeechSynthesisUtterance(metin.replace(/MUS-0*(\d+)/g, "$1 numaralı müşteri").replace(/₺([\d.]+)/g, "$1 lira"));
    u.lang = "tr-TR";
    const v = s.getVoices().find((x) => x.lang.toLowerCase().startsWith("tr"));
    if (v) u.voice = v;
    u.onend = u.onerror = () => { sesli = false; b.textContent = "🔊 Dinle"; };
    sesli = true; b.textContent = "■ Sustur";
    s.speak(u);
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#brDinle")) dinle(); if (e.target.closest("#brYenile")) yapayZeka(true); });
  addEventListener("pagehide", () => window.speechSynthesis?.cancel());
  window.PPBrifing = { yukle };
})();
