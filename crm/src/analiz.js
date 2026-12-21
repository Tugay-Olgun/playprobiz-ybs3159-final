// Play ProBiz CRM — analitik (RFM + kohort)
(function () {
  "use strict";
  const { sb, esc, $, fmt, state, errText, initPage } = window.PP;
  const C = window.PPCharts;
  const ORDER = ["Şampiyonlar", "Sadık Müşteriler", "Potansiyel Sadıklar", "Yeni Müşteriler", "İlgi Bekleyenler", "Kaybedilmek Üzere", "Uykuda", "Sipariş Yok"];
  const ACTION = {
    "Şampiyonlar": "Turnuva daveti, Club ayrıcalığı",
    "Sadık Müşteriler": "Yeni oyun / tatlı duyurusu",
    "Potansiyel Sadıklar": "Sadakat kartı, 2. ziyaret teşviki",
    "Yeni Müşteriler": "Hoş geldin mesajı",
    "İlgi Bekleyenler": "Kısa hatırlatma",
    "Kaybedilmek Üzere": "Geri dönüş kampanyası, arama",
    "Uykuda": "Düşük maliyetli hatırlatma",
    "Sipariş Yok": "Rezervasyon/mesajına dönüş"
  };

  async function loadRfm() {
    const el = $("#rfm");
    state(el, "loading", "RFM hesaplanıyor…");
    const { data, error } = await sb.from("v_rfm_summary").select("*");
    if (error) { state(el, "error", errText(error), loadRfm); return; }
    if (!data.length) { state(el, "empty", "Henüz müşteri yok."); return; }
    const total = data.reduce((s, r) => s + Number(r.customers), 0);
    const rev = data.reduce((s, r) => s + Number(r.revenue_kurus || 0), 0);
    const rows = ORDER.map((s) => data.find((r) => r.segment === s)).filter(Boolean);
    el.innerHTML = `<div class="table-wrap"><table class="data"><thead><tr>
      <th scope="col">Segment</th><th scope="col" class="num">Müşteri (pay)</th>
      <th scope="col" class="num">Son sipariş (ort.)</th><th scope="col" class="num">Sipariş (ort.)</th><th scope="col" class="num">Harcama (ort.)</th>
      <th scope="col" class="num">Cironun payı</th><th scope="col" class="hide-sm">Önerilen aksiyon</th><th scope="col"><span class="sr-only">Bağlantılar</span></th></tr></thead><tbody>${rows
      .map((r) => {
        const share = (Number(r.customers) * 100) / total;
        const canCampaign = r.segment !== "Sipariş Yok";
        return `<tr><td style="white-space:nowrap"><strong>${esc(r.segment)}</strong></td>
          <td class="num"><strong>${esc(fmt.num(r.customers))}</strong><span class="sub">${esc(fmt.pct(share))}</span><div class="mini-track" aria-hidden="true"><div class="fill" style="width:${share.toFixed(1)}%"></div></div></td>
          <td class="num">${r.avg_recency_days == null ? "—" : esc(fmt.num(r.avg_recency_days)) + " gün"}</td>
          <td class="num">${r.avg_orders == null ? "—" : esc(String(r.avg_orders).replace(".", ","))}</td>
          <td class="num">${esc(fmt.tl(r.avg_revenue_kurus))}</td>
          <td class="num">${rev ? esc(fmt.pct((Number(r.revenue_kurus) * 100) / rev)) : "—"}</td>
          <td class="hide-sm">${esc(ACTION[r.segment] || "")}</td>
          <td><div class="actions stack"><a class="btn btn-sm" href="musteriler.html?segment=${encodeURIComponent(r.segment)}">Müşteriler</a>${canCampaign ? `<a class="btn btn-sm btn-primary" href="kampanyalar.html?segment=${encodeURIComponent(r.segment)}">Kampanya</a>` : ""}</div></td></tr>`;
      })
      .join("")}</tbody></table></div>`;
  }

  async function loadGrid() {
    const el = $("#rfGrid");
    state(el, "loading");
    const { data, error } = await sb.from("v_rfm_grid").select("*");
    if (error) { state(el, "error", errText(error), loadGrid); return; }
    const get = (r, f) => Number(data.find((x) => x.r_score === r && x.f_score === f)?.customers || 0);
    const rows = [5, 4, 3, 2, 1].map((f) => ({ label: `F ${f}`, cells: [1, 2, 3, 4, 5].map((r) => get(r, f)) }));
    let showValues = true;
    const draw = () => C.heat(el, rows, ["R 1", "R 2", "R 3", "R 4", "R 5"], {
      caption: "R puanı (sütun) ve F puanı (satır) başına müşteri sayısı", corner: "F / R", showValues,
      format: (v) => fmt.num(v), cellTitle: (r, c, v) => `${r.label} · ${c}: ${fmt.num(v)} müşteri`, lowLabel: "Az müşteri", highLabel: "Çok müşteri"
    });
    draw();
    const btn = $("#gridToggle");
    btn.textContent = "Renk";
    btn.setAttribute("aria-pressed", "true");
    btn.onclick = () => { showValues = !showValues; btn.setAttribute("aria-pressed", String(showValues)); btn.textContent = showValues ? "Renk" : "Değerler"; draw(); };
  }

  async function loadCohort() {
    const el = $("#cohort");
    state(el, "loading", "Kohort tablosu hesaplanıyor…");
    const { data, error } = await sb.rpc("crm_cohort", { p_months: 12 });
    if (error) { state(el, "error", errText(error), loadCohort); return; }
    if (!data?.length) { state(el, "empty", "Kohort için tamamlanmış sipariş yok."); return; }
    const months = (m) => new Intl.DateTimeFormat("tr-TR", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(m + "-15T12:00:00Z"));
    const cols = Array.from({ length: 13 }, (_, i) => (i === 0 ? "Ay 0" : `+${i}`));
    const rows = data.map((c) => ({ label: `${months(c.cohort)} (${c.size})`, labelHtml: `${esc(months(c.cohort))} <span class="sub" style="display:inline">· ${esc(fmt.num(c.size))} kişi</span>`, cells: c.retention.slice(0, 13).map((v) => (v == null ? null : Number(v))) }));
    // Ay 0 her zaman %100 — renk ölçeğini bozmasın diye en yüksek değer ay 1+ üzerinden
    const max = Math.max(1, ...rows.flatMap((r) => r.cells.slice(1).filter((v) => v != null)));
    C.heat(el, rows, cols, {
      caption: "İlk sipariş ayına göre sonraki aylarda tekrar sipariş veren müşteri yüzdesi", corner: "Kohort", showValues: true, max,
      format: (v) => `${Math.round(v)}`, cellTitle: (r, c, v) => `${r.label} kohortu, ${c === "Ay 0" ? "ilk ay" : c + ". ay"}: %${String(v).replace(".", ",")}`,
      lowLabel: "Az geri dönüş", highLabel: "Çok geri dönüş"
    });
    el.insertAdjacentHTML("beforeend", `<p class="hint">Hücrelerdeki sayılar yüzdedir. Boş hücreler henüz yaşanmamış aylardır.</p>`);
  }

  initPage("analiz").then(() => {
    loadRfm();
    loadGrid();
    loadCohort();
  }).catch(() => {});
})();
