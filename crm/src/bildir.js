// Play ProBiz CRM — müşteriye e-posta. Durum değişince ya da yanıt yazılınca sunucu (api/bildir) e-postayı gönderir.
(function () {
  "use strict";
  const { sb, CFG, esc, $, fmt, toast } = window.PP;
  const API = String(CFG.API_URL || CFG.SITE_URL || "").replace(/\/$/, "") + "/api/bildir";
  const NEDEN = {
    sentetik: "Sentetik kayıt olduğu için e-posta gönderilmedi.",
    "adres-yok": "Müşterinin e-postası yok; telefonla haber verin.",
    zaten: "Bu durum için e-posta daha önce gönderilmişti.",
    "yanit-gitti": "Müşteriye yanıt gönderilmişti; ikinci bir e-posta atılmadı."
  };

  async function istek(veri) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) throw new Error("Oturumunuzun süresi dolmuş. Yeniden giriş yapın.");
    let r, j;
    try {
      r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify(veri), signal: AbortSignal.timeout ? AbortSignal.timeout(27000) : undefined });
      j = await r.json();
    } catch (_) { throw new Error("E-posta sunucusuna ulaşılamadı."); }
    if (!r.ok || !j.ok) throw new Error(j?.message || "E-posta gönderilemedi.");
    return j;
  }

  /** Kaydın yeni durumunu müşteriye bildirir ve sonucu ekranda söyler. Kaydın kendisi bundan etkilenmez. */
  async function durum(kod, { metin = "", onceki = "", zorla = false } = {}) {
    try {
      const c = await istek({ islem: "durum", kod, metin, onceki, zorla });
      if (c.gonderildi) toast(`✉️ ${c.adres} adresine e-posta gönderildi: ${c.konu}`);
      else if (NEDEN[c.neden]) toast(NEDEN[c.neden]);
      return c;
    } catch (e) {
      toast(`${kod} kaydedildi, ama müşteriye e-posta gitmedi: ${e.message}`, true);
      return null;
    }
  }
  const yanit = (kod, metin) => istek({ islem: "yanit", kod, metin });

  /** Onay penceresi + müşteriye gidecek isteğe bağlı açıklama. Vazgeçilirse null. */
  function sebepSor({ baslik, ipucu, dugme }) {
    let d = $("#bildirSebep");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "bildirSebep";
      d.className = "mug-dialog";
      d.setAttribute("aria-labelledby", "bsBaslik");
      d.innerHTML = `<form method="dialog"><h2 id="bsBaslik"></h2><p class="hint" id="bsIpucu"></p>
        <div class="field"><label for="bsMetin">Müşteriye açıklama (isteğe bağlı)</label><textarea id="bsMetin" maxlength="300" placeholder="Ör. O saatte salonumuz dolu; 21:00 uygunsa bekleriz."></textarea></div>
        <div class="mug-dialog-actions"><button type="button" class="btn" id="bsVazgec">Vazgeç</button><button type="submit" class="btn btn-primary" id="bsTamam"></button></div></form>`;
      document.body.appendChild(d);
      $("#bsVazgec").addEventListener("click", () => d.close());
    }
    $("#bsBaslik").textContent = baslik;
    $("#bsIpucu").textContent = ipucu;
    $("#bsTamam").textContent = dugme;
    $("#bsMetin").value = "";
    return new Promise((coz) => {
      let sonuc = null;
      d.querySelector("form").onsubmit = () => { sonuc = $("#bsMetin").value.trim(); };
      d.onclose = () => coz(sonuc);
      d.showModal();
    });
  }

  /** Kayda gönderilmiş e-postaları listeler. */
  async function gecmis(el, kod) {
    const { data, error } = await sb.from("outbound_emails").select("kind,to_email,subject,body,actor,sent_at").eq("record_code", kod).order("sent_at", { ascending: false }).limit(10);
    if (!el.isConnected) return;
    if (error) { el.innerHTML = `<span class="hint">E-posta kaydı okunamadı${/outbound_emails/.test(error.message) ? " (11_eposta.sql henüz çalıştırılmamış)" : ""}.</span>`; return; }
    el.innerHTML = data.length ? data.map((m) => `<details class="eposta"><summary>✉️ ${esc(m.subject)} <span class="hint">${esc(fmt.dateTime(m.sent_at))} · ${esc(m.to_email)} · ${esc(m.actor || "")}</span></summary><pre>${esc(m.body)}</pre></details>`).join("") : `<span class="hint">Henüz e-posta gönderilmedi.</span>`;
  }

  window.PPBildir = { durum, yanit, sebepSor, gecmis };
})();
