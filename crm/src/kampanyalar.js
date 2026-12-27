// Play ProBiz CRM — kampanyalar
(function () {
  "use strict";
  const { sb, esc, $, fmt, addDays, LABELS, state, errText, toast, initPage } = window.PP;
  const C = window.PPCharts;
  const SEGMENTS = ["Tüm izinli müşteriler", "Şampiyonlar", "Sadık Müşteriler", "Potansiyel Sadıklar", "Yeni Müşteriler", "İlgi Bekleyenler", "Kaybedilmek Üzere", "Uykuda"];
  const STATUS = { planlandi: ["Planlandı", "b-info", "◷"], aktif: ["Aktif", "b-ok", "●"], tamamlandi: ["Tamamlandı", "b-muted", "✓"] };
  const params = new URLSearchParams(location.search);
  let rows = [];

  const pct = (a, b) => (b ? fmt.pct((a * 100) / b) : "—");
  const sbadge = (s) => { const v = STATUS[s]; return `<span class="badge ${v[1]}"><span class="ic" aria-hidden="true">${v[2]}</span>${esc(v[0])}</span>`; };

  function renderSummary() {
    const emailish = rows.filter((r) => r.targeted > 0);
    const sum = (k) => emailish.reduce((s, r) => s + Number(r[k] || 0), 0);
    const tiles = [
      ["Aktif kampanya", fmt.num(rows.filter((r) => r.status === "aktif").length), `${fmt.num(rows.filter((r) => r.status === "planlandi").length)} planlandı · ${fmt.num(rows.length)} toplam`],
      ["Ulaşılan kişi", fmt.num(sum("targeted")), "Bütün kampanyalarda hedeflenen (izinli)"],
      ["Açılma oranı", pct(sum("opened"), sum("sent")), `${fmt.num(sum("opened"))} / ${fmt.num(sum("sent"))} gönderim`],
      ["Tıklanma oranı", pct(sum("clicked"), sum("sent")), `${fmt.num(sum("clicked"))} tıklama`],
      ["Kampanyalı ciro", fmt.tl(rows.reduce((s, r) => s + Number(r.revenue_kurus), 0)), `${fmt.num(rows.reduce((s, r) => s + Number(r.order_count), 0))} sipariş · indirim ${fmt.tl(rows.reduce((s, r) => s + Number(r.discount_kurus), 0))}`]
    ];
    $("#summary").innerHTML = tiles.map(([l, v, m]) => `<article class="card kpi"><span class="label">${esc(l)}</span><span class="value">${esc(v)}</span><span class="meta">${esc(m)}</span></article>`).join("");
  }

  function renderList() {
    const el = $("#list");
    if (!rows.length) { state(el, "empty", "Henüz kampanya yok. Sağ üstten ilk kampanyayı oluşturun."); return; }
    el.innerHTML = `<div class="table-wrap"><table class="data"><thead><tr>
      <th scope="col">Kampanya</th><th scope="col">Tarih</th><th scope="col" class="hide-sm">Kanal · hedef</th>
      <th scope="col" class="num">Hedef</th><th scope="col" class="num">Açılma</th><th scope="col" class="num">Tıklanma</th>
      <th scope="col" class="num">Sipariş</th><th scope="col" class="num">Ciro</th></tr></thead><tbody>${rows
      .map((r) => `<tr class="clickable ${r.is_synthetic ? "" : "is-real"}" data-id="${esc(r.id)}" tabindex="0" aria-label="${esc(r.name)} ayrıntısı">
        <td><strong>${esc(r.name)}</strong> ${sbadge(r.status)}<span class="sub">${esc(r.code)} · %${esc(r.discount_pct)} indirim${r.is_synthetic ? "" : " · CRM'de oluşturuldu"}</span></td>
        <td>${esc(fmt.day(r.start_date))}<span class="sub">– ${esc(fmt.day(r.end_date))}</span></td>
        <td class="hide-sm">${esc(LABELS.channel[r.channel] || r.channel)}<span class="sub">${esc(r.target_segment || "—")}</span></td>
        <td class="num">${esc(fmt.num(r.targeted))}</td>
        <td class="num">${esc(pct(r.opened, r.sent))}</td>
        <td class="num">${esc(pct(r.clicked, r.sent))}</td>
        <td class="num">${esc(fmt.num(r.order_count))}<span class="sub">${esc(fmt.num(r.converted_customers))} kişi</span></td>
        <td class="num">${esc(fmt.tl(r.revenue_kurus))}</td>
      </tr>`)
      .join("")}</tbody></table></div>`;
  }

  async function load() {
    state($("#list"), "loading", "Kampanyalar yükleniyor…");
    const { data, error } = await sb.from("v_campaign_stats").select("*").order("start_date", { ascending: false });
    if (error) { state($("#list"), "error", errText(error), load); $("#summary").innerHTML = ""; return; }
    rows = data;
    renderSummary();
    renderList();
  }

  // ------------------------------------------------------------ ayrıntı
  const dlg = () => $("#drawer");
  async function openDetail(r) {
    $("#dTitle").textContent = r.name;
    $("#dSub").innerHTML = `${esc(r.code)} · ${esc(LABELS.channel[r.channel] || r.channel)} · hedef: ${esc(r.target_segment || "—")} · %${esc(r.discount_pct)} indirim`;
    $("#dBody").innerHTML = `
      ${r.description ? `<p>${esc(r.description)}</p>` : ""}
      <section><h3>Huni</h3><div id="funnel"></div>
        <p class="hint">Bütçe ${esc(fmt.tl(r.budget_kurus))} · verilen indirim ${esc(fmt.tl(r.discount_kurus))} · kampanyalı ciro ${esc(fmt.tl(r.revenue_kurus))}</p></section>
      <section><h3>Hedef kitle</h3><div id="targets"></div></section>`;
    if (r.targeted) {
      C.hbars($("#funnel"), [
        { label: "Hedeflendi", value: r.targeted, valueLabel: fmt.num(r.targeted) },
        { label: "Gönderildi", value: r.sent, valueLabel: `${fmt.num(r.sent)} · ${pct(r.sent, r.targeted)}` },
        { label: "Açıldı", value: r.opened, valueLabel: `${fmt.num(r.opened)} · ${pct(r.opened, r.sent)}` },
        { label: "Tıklandı", value: r.clicked, valueLabel: `${fmt.num(r.clicked)} · ${pct(r.clicked, r.sent)}` },
        { label: "Sipariş veren", value: r.converted_customers, valueLabel: `${fmt.num(r.converted_customers)} kişi` }
      ], { ariaLabel: "Kampanya hunisi" });
    } else state($("#funnel"), "empty", "Bu kampanya mesaj gönderilen bir kanal değil ya da henüz hedef kitlesi yok.");
    if (!dlg().open) dlg().showModal();
    const tEl = $("#targets");
    state(tEl, "loading");
    const { data, error, count } = await sb.from("v_campaign_targets").select("customer_code,customer_name,segment,sent,opened,clicked,unsubscribed,orders,is_synthetic", { count: "exact" })
      .eq("campaign_id", r.id).order("orders", { ascending: false }).order("customer_code", { ascending: true }).limit(60);
    if (error) { state(tEl, "error", errText(error), () => openDetail(r)); return; }
    if (!data.length) { state(tEl, "empty", "Hedeflenen müşteri yok."); return; }
    const tick = (b) => (b ? '<span aria-label="evet">✓</span>' : '<span class="sub" aria-label="hayır">–</span>');
    tEl.innerHTML = `<div class="table-wrap"><table class="mini"><thead><tr><th>Müşteri</th><th>Segment (bugün)</th><th>Açtı</th><th>Tıkladı</th><th class="num">Sipariş</th></tr></thead><tbody>${data
      .map((t) => `<tr><td><a href="musteri.html?kod=${encodeURIComponent(t.customer_code)}">${esc(t.customer_name)}</a>${t.unsubscribed ? ' <span class="badge b-bad">izinden çıktı</span>' : ""}</td><td>${esc(t.segment)}</td><td>${tick(t.opened)}</td><td>${tick(t.clicked)}</td><td class="num">${esc(t.orders)}</td></tr>`)
      .join("")}</tbody></table></div>${count > data.length ? `<p class="hint">İlk ${fmt.num(data.length)} kişi gösteriliyor (toplam ${fmt.num(count)}).</p>` : ""}`;
  }

  // ------------------------------------------------------------ yeni kampanya
  function openNew(preSegment) {
    const today = fmt.isoDay();
    $("#dTitle").textContent = "Yeni kampanya";
    $("#dSub").textContent = "Seçilen segmentteki, iletişim izni olan müşteriler hedeflenir.";
    $("#dBody").innerHTML = `<form id="kForm" class="form-grid" novalidate>
      <div class="field full"><label for="kName">Kampanya adı *</label><input id="kName" type="text" maxlength="80" aria-describedby="kNameErr" placeholder="Ör. Final Haftası Gece Masası"><p class="field-error" id="kNameErr" hidden></p></div>
      <div class="full ai-kutu"><div><strong><span aria-hidden="true">🍪</span> Metni analist yazsın</strong><p class="hint">Aşağıdaki segment, kanal, indirim ve bitiş tarihine göre bir metin önerir; siz düzenlersiniz.</p></div>
        <button type="button" class="btn btn-sm" id="kYaz">Metin öner</button><p class="hint full" id="kNeden" role="status" hidden></p></div>
      <div class="field full"><label for="kDesc">Açıklama / kampanya metni</label><textarea id="kDesc" maxlength="500" rows="6" placeholder="Ör. 22:00 sonrası gelen gruplara sıcak çikolata %20 indirimli."></textarea></div>
      <div class="field"><label for="kSegment">Hedef segment *</label><select id="kSegment" aria-describedby="kSegmentErr">${SEGMENTS.map((s) => `<option ${s === preSegment ? "selected" : ""}>${esc(s)}</option>`).join("")}</select><p class="field-error" id="kSegmentErr" hidden></p></div>
      <div class="field"><label for="kChannel">Kanal *</label><select id="kChannel" aria-describedby="kChannelErr"><option value="e-posta">E-posta</option><option value="sms">SMS</option><option value="whatsapp">WhatsApp (e-posta izni)</option></select><p class="field-error" id="kChannelErr" hidden></p></div>
      <div class="full alert-box info" id="kAudience" role="status" aria-live="polite">Hedef kitle hesaplanıyor…</div>
      <div class="field"><label for="kStart">Başlangıç *</label><input id="kStart" type="date" min="${today}" value="${addDays(today, 1)}" aria-describedby="kStartErr"><p class="field-error" id="kStartErr" hidden></p></div>
      <div class="field"><label for="kEnd">Bitiş *</label><input id="kEnd" type="date" min="${today}" value="${addDays(today, 14)}" aria-describedby="kEndErr"><p class="field-error" id="kEndErr" hidden></p></div>
      <div class="field"><label for="kPct">İndirim (%) *</label><input id="kPct" type="number" min="0" max="50" value="15" aria-describedby="kPctErr"><p class="field-error" id="kPctErr" hidden></p></div>
      <div class="field"><label for="kBudget">Bütçe (TL) *</label><input id="kBudget" type="number" min="0" max="100000" step="50" value="1000" aria-describedby="kBudgetErr"><p class="field-error" id="kBudgetErr" hidden></p></div>
      <div class="full"><button type="submit" class="btn btn-primary" id="kSave">Kampanyayı oluştur ve hedefle</button></div>
    </form>`;
    if (!dlg().open) dlg().showModal();
    setTimeout(() => $("#kName").focus(), 30);
    const audience = async () => {
      const box = $("#kAudience");
      box.textContent = "Hedef kitle hesaplanıyor…";
      const { data, error } = await sb.rpc("crm_campaign_audience", { p_segment: $("#kSegment").value, p_channel: $("#kChannel").value });
      if (error) { box.textContent = "Hedef kitle hesaplanamadı: " + errText(error); return; }
      box.innerHTML = data ? `Bu kampanya <strong>${esc(fmt.num(data))} kişiye</strong> gidecek (seçilen segmentte, ${$("#kChannel").value === "sms" ? "SMS" : "e-posta"} izni olan aktif müşteriler).`
        : `<strong>Bu segmentte izinli müşteri yok.</strong> Kampanya oluşturulabilir ama kimseye gönderilmez.`;
    };
    $("#kSegment").addEventListener("change", audience);
    $("#kChannel").addEventListener("change", audience);
    audience();
    $("#kYaz").addEventListener("click", async () => {
      const b = $("#kYaz"), n = $("#kNeden");
      b.disabled = true; b.textContent = "Yazıyor…"; n.hidden = true;
      try {
        const c = await window.PPZeka.sor("kampanya", { segment: $("#kSegment").value, kanal: $("#kChannel").value, indirim: $("#kPct").value, bitis: $("#kEnd").value, fikir: [$("#kName").value, $("#kDesc").value].filter(Boolean).join(" — ").slice(0, 300) });
        if (!$("#kYaz")) return;
        if (!$("#kName").value.trim()) $("#kName").value = c.ad.slice(0, 80);
        $("#kDesc").value = ($("#kChannel").value === "e-posta" && c.konu ? `Konu: ${c.konu}\n\n` : "").concat(c.metin).slice(0, 500);
        n.textContent = "Neden bu dil? " + c.neden;
      } catch (e) { n.textContent = e.message; }
      n.hidden = false; b.disabled = false; b.textContent = "Yeniden öner";
    });
    $("#kForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const map = { name: "kName", segment: "kSegment", channel: "kChannel", discountPct: "kPct", budgetTl: "kBudget", startDate: "kStart", endDate: "kEnd" };
      Object.values(map).forEach((id) => { const er = $("#" + id + "Err"); if (er) { er.hidden = true; $("#" + id).setAttribute("aria-invalid", "false"); } });
      $("#kSave").disabled = true;
      const { data, error } = await sb.rpc("crm_create_campaign", { payload: {
        name: $("#kName").value.trim(), description: $("#kDesc").value.trim(), segment: $("#kSegment").value, channel: $("#kChannel").value,
        discountPct: $("#kPct").value, budgetTl: $("#kBudget").value, startDate: $("#kStart").value, endDate: $("#kEnd").value
      } });
      $("#kSave").disabled = false;
      if (error) { toast("Kampanya oluşturulamadı: " + errText(error), true); return; }
      if (!data.ok) {
        let first = null;
        Object.entries(data.errors || {}).forEach(([k, msg]) => {
          const id = map[k]; if (!id) return;
          const er = $("#" + id + "Err"); er.textContent = msg; er.hidden = false; $("#" + id).setAttribute("aria-invalid", "true"); first = first || id;
        });
        if (first) $("#" + first).focus();
        return;
      }
      dlg().close();
      toast(`${data.code} oluşturuldu · ${fmt.num(data.targeted)} kişi hedeflendi.`);
      load();
    });
  }

  initPage("kampanya").then(() => {
    $("#newBtn").addEventListener("click", () => openNew());
    $("#list").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-id]"); if (tr) openDetail(rows.find((r) => r.id === tr.dataset.id)); });
    $("#list").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("tr[data-id]")) openDetail(rows.find((r) => r.id === e.target.dataset.id)); });
    dlg().querySelector("[data-close]").addEventListener("click", () => dlg().close());
    dlg().addEventListener("click", (e) => { if (e.target === dlg()) dlg().close(); });
    load().then(() => { if (params.get("segment")) openNew(params.get("segment")); });
  }).catch(() => {});
})();
