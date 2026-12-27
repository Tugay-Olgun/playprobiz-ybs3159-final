// Play ProBiz CRM — müşteri 360° profili
(function () {
  "use strict";
  const { sb, esc, $, fmt, LABELS, badge, sourceBadge, state, errText, toast, initPage } = window.PP;
  const C = window.PPCharts;
  const code = (new URLSearchParams(location.search).get("kod") || "").trim().toUpperCase();
  const SEG_TIP = {
    "Şampiyonlar": "Sık ve yakın zamanda geliyor. Turnuva daveti ya da Club ayrıcalığı önerin.",
    "Sadık Müşteriler": "Düzenli geliyor. Yeni oyun ve tatlıları ilk o duysun.",
    "Potansiyel Sadıklar": "Alışmaya başladı. İkinci/üçüncü ziyareti teşvik edin.",
    "Yeni Müşteriler": "İlk siparişini yeni verdi. Hoş geldin mesajı gönderin.",
    "İlgi Bekleyenler": "Bir süredir gelmiyor. Kısa bir hatırlatma iyi gelir.",
    "Kaybedilmek Üzere": "Eskiden sık gelirdi, uzun süredir yok. Geri dönüş kampanyasına alın ya da arayın.",
    "Uykuda": "Az geldi ve uzun süredir yok. Düşük maliyetli hatırlatma yeterli.",
    "Sipariş Yok": "Henüz tamamlanmış siparişi yok. Rezervasyon ya da mesajına dönüş yapın."
  };
  const CONSENT = { izinli: ["İzinli", "b-ok", "✓"], reddetti: ["Reddetti", "b-muted", "✕"], "geri-cekti": ["Geri çekti", "b-bad", "↩"], yok: ["Sorulmadı", "b-muted", "–"] };
  const ORDER_STATUS = { tamamlandi: ["Tamamlandı", "b-ok", "✓"], iptal: ["İptal", "b-muted", "⊘"], iade: ["İade", "b-bad", "↩"], acik: ["Açık", "b-warn", "…"] };
  const OCH = { masa: "Masa", "gel-al": "Gel-al", etkinlik: "Etkinlik", magaza: "Mağaza" };
  const ITYPE = { "bilgi-talebi": "Bilgi talebi", rezervasyon: "Rezervasyon", "geri-bildirim": "Geri bildirim", takip: "Takip", "oyun-rehberligi": "Oyun rehberliği", diger: "Diğer" };
  let admin = null;
  let D = null; // 360 verisi
  let tlFilter = "hepsi";
  let tlLimit = 25;

  const cbadge = (map, k) => { const v = map[k] || [k, "b-muted", ""]; return `<span class="badge ${v[1]}">${v[2] ? `<span class="ic" aria-hidden="true">${v[2]}</span>` : ""}${esc(v[0])}</span>`; };

  // ------------------------------------------------------------ zaman çizelgesi
  function timelineItems() {
    const items = [];
    D.orders.forEach((o) => items.push({ kind: "siparis", at: o.at, icon: "🧾", title: `${o.code} · ${fmt.tl(o.netKurus)}`, body: `${o.items || ""}${o.campaign ? ` · Kampanya: ${o.campaign}` : ""}`, badge: cbadge(ORDER_STATUS, o.status) }));
    D.reservations.forEach((r) => items.push({ kind: "rezervasyon", at: r.at, icon: "📅", title: `${r.code} · ${LABELS.resType[r.type]} · ${r.party} kişi`, body: `${r.type === "etkinlik" ? r.eventType || "" : r.game || "Oyun masada seçilecek"} · ${LABELS.channel[r.channel] || r.channel}${r.notes ? " · " + r.notes : ""}`, badge: badge("resStatus", r.status) + (r.isSynthetic ? "" : " " + sourceBadge(false, r.source)) }));
    D.tickets.forEach((t) => items.push({ kind: "mesaj", at: t.createdAt, icon: "✉️", title: `${t.code} · ${LABELS.ticketType[t.type] || t.type}`, body: t.message, badge: badge("ticketStatus", t.status), href: `mesajlar.html?kod=${encodeURIComponent(t.code)}` }));
    D.interactions.forEach((i) => items.push({ kind: "not", at: i.at, icon: "📝", title: `${ITYPE[i.type] || i.type} · ${LABELS.channel[i.channel] || i.channel}`, body: `${i.notes || ""}${i.actor ? ` — ${i.actor}` : ""}`, badge: "" }));
    D.campaigns.forEach((k) => items.push({ kind: "kampanya", at: k.targetedAt, icon: "📣", title: `${k.code} · ${k.name}`, body: [k.sent && "gönderildi", k.opened && "açıldı", k.clicked && "tıklandı", k.unsubscribed && "izinden çıktı", k.orders && `${k.orders} kampanyalı sipariş`].filter(Boolean).join(" → ") || "hedeflendi", badge: "" }));
    D.consentHistory.forEach((c) => items.push({ kind: "izin", at: c.at, icon: "🔒", title: `${c.channel === "sms" ? "SMS" : "E-posta"} izni`, body: `Kaynak: ${LABELS.channel[c.via] || c.via}`, badge: cbadge(CONSENT, c.status) }));
    return items.filter((x) => x.at).sort((a, b) => new Date(b.at) - new Date(a.at));
  }

  function renderTimeline() {
    const all = timelineItems();
    const items = tlFilter === "hepsi" ? all : all.filter((x) => x.kind === tlFilter);
    const counts = all.reduce((m, x) => ((m[x.kind] = (m[x.kind] || 0) + 1), m), {});
    const tabs = [["hepsi", "Hepsi", all.length], ["siparis", "Sipariş", counts.siparis], ["rezervasyon", "Rezervasyon", counts.rezervasyon], ["mesaj", "Mesaj", counts.mesaj], ["not", "Not", counts.not], ["kampanya", "Kampanya", counts.kampanya], ["izin", "İzin", counts.izin]];
    $("#tlTabs").innerHTML = tabs.map(([k, l, n]) => `<button type="button" data-tl="${k}" aria-pressed="${tlFilter === k}">${esc(l)} (${fmt.num(n || 0)})</button>`).join("");
    const el = $("#timeline");
    if (!items.length) { state(el, "empty", "Bu türde kayıt yok."); return; }
    el.innerHTML = `<ol class="timeline">${items
      .slice(0, tlLimit)
      .map((x) => `<li><strong>${x.href ? `<a href="${esc(x.href)}">${esc(x.title)}</a>` : esc(x.title)}</strong> ${x.badge}
        ${x.body ? `<div>${esc(x.body)}</div>` : ""}
        <div class="when"><span aria-hidden="true">${x.icon}</span> ${esc(fmt.dateTime(x.at))}</div></li>`)
      .join("")}</ol>${items.length > tlLimit ? `<button type="button" class="btn btn-sm" id="tlMore" style="margin-top:12px">Daha fazla göster (${fmt.num(items.length - tlLimit)} kayıt daha)</button>` : ""}`;
    $("#tlMore")?.addEventListener("click", () => { tlLimit += 50; renderTimeline(); });
  }

  // ------------------------------------------------------------ ana çizim
  function render() {
    const c = D.customer;
    document.title = `${c.full_name} — Müşteri 360° — Play ProBiz CRM`;
    $("#cName").textContent = c.full_name;
    $("#cMeta").innerHTML = `${esc(c.code)} · ${c.customer_type === "topluluk" ? "Üniversite topluluğu" : "Bireysel"} · ${esc(LABELS.channel[c.acquisition_channel] || c.acquisition_channel)} kanalından · kayıt ${esc(fmt.date(c.created_at))} ${sourceBadge(c.is_synthetic, c.source)}${c.status === "arsiv" ? ' <span class="badge b-muted">Arşiv</span>' : ""}`;
    $("#cActions").hidden = false;
    const avg = c.order_count ? c.revenue_kurus / c.order_count : 0;
    const consentRow = (ch, label, contact) => {
      const cur = ch === "sms" ? c.sms_consent : c.email_consent;
      const can = !!contact;
      return `<div class="hbar" style="grid-template-columns: 1fr auto auto">
        <span class="name">${esc(label)}</span>${cbadge(CONSENT, cur)}
        ${can ? `<button type="button" class="btn btn-sm" data-consent="${ch}" data-to="${cur === "izinli" ? "geri-cekti" : "izinli"}">${cur === "izinli" ? "İzni geri çek" : "İzin verdi olarak kaydet"}</button>` : `<span class="hint">${ch === "sms" ? "telefon yok" : "e-posta yok"}</span>`}
      </div>`;
    };
    $("#content").innerHTML = `
      <section aria-label="Özet" class="grid grid-kpi">
        <article class="card kpi"><span class="label">Toplam harcama</span><span class="value">${esc(fmt.tl(c.revenue_kurus))}</span><span class="meta">Tamamlanmış siparişler, net</span></article>
        <article class="card kpi"><span class="label">Sipariş</span><span class="value">${esc(fmt.num(c.order_count))}</span><span class="meta">Ortalama sepet ${esc(fmt.tl(avg))}</span></article>
        <article class="card kpi"><span class="label">Son sipariş</span><span class="value">${c.last_order_at ? esc(fmt.num(c.recency_days)) + " gün" : "—"}</span><span class="meta">${c.last_order_at ? "önce · " + esc(fmt.date(c.last_order_at)) : "Henüz sipariş yok"}</span></article>
        <article class="card kpi"><span class="label">Rezervasyon</span><span class="value">${esc(fmt.num(c.reservation_count))}</span><span class="meta">${esc(fmt.num(c.no_show_count))} kez gelmedi</span></article>
        <article class="card kpi"><span class="label">RFM segmenti</span><span class="value" style="font-size:22px">${esc(c.segment)}</span><span class="meta">${c.r_score ? `R ${c.r_score} · F ${c.f_score} · M ${c.m_score} (1–5)` : "Puan için sipariş gerekli"}</span></article>
      </section>
      <div class="alert-box info"><strong>Öneri:</strong> ${esc(SEG_TIP[c.segment] || "")}${c.open_ticket_count ? ` · <a href="mesajlar.html?ara=${encodeURIComponent(c.code)}&durum=acik">${esc(c.open_ticket_count)} açık mesajı var →</a>` : ""}</div>
      <div class="grid grid-2-1">
        <section class="card" aria-labelledby="tlTitle">
          <div class="card-head"><div><h2 id="tlTitle">Müşteri geçmişi</h2><p>Siparişler, rezervasyonlar, mesajlar, notlar, kampanyalar ve izinler tek akışta</p></div></div>
          <div class="toolbar" style="border-bottom:0;padding-top:0"><div class="seg" role="group" aria-label="Geçmiş filtresi" id="tlTabs"></div></div>
          <div class="card-body" id="timeline"></div>
        </section>
        <div class="grid" style="align-content:start">
          <section class="card" aria-labelledby="infoTitle">
            <div class="card-head"><div><h2 id="infoTitle">İletişim</h2></div></div>
            <div class="card-body"><dl class="detail-grid" style="grid-template-columns:1fr">
              <div><dt>E-posta</dt><dd>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : "—"}</dd></div>
              <div><dt>Telefon</dt><dd>${c.phone ? `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>` : "—"}</dd></div>
              <div><dt>Üniversite</dt><dd>${esc(c.university || "—")}</dd></div>
              <div><dt>Not</dt><dd>${esc(c.notes || "—")}</dd></div>
            </dl></div>
          </section>
          <section class="card" aria-labelledby="consTitle">
            <div class="card-head"><div><h2 id="consTitle">İletişim izni</h2><p>KVKK / İYS · geçmiş silinmez</p></div></div>
            <div class="card-body hbars">${consentRow("e-posta", "E-posta ile kampanya", c.email)}${consentRow("sms", "SMS ile kampanya", c.phone)}</div>
          </section>
          <section class="card" aria-labelledby="favTitle">
            <div class="card-head"><div><h2 id="favTitle">Favori ürünler</h2><p>Adet, bütün zamanlar</p></div></div>
            <div class="card-body" id="favs"></div>
          </section>
          <section class="card" aria-labelledby="monTitle">
            <div class="card-head"><div><h2 id="monTitle">Son 12 ay harcama</h2><p>Aylık net</p></div><button type="button" class="btn btn-sm view-toggle" id="monToggle">Tablo</button></div>
            <div class="card-body"><div class="chart" id="monChart"></div><div id="monTable" hidden></div></div>
          </section>
        </div>
      </div>
      <section class="card" aria-labelledby="ordTitle">
        <div class="card-head"><div><h2 id="ordTitle">Siparişler</h2><p>Satış anındaki fiyatlarla · en yeni üstte</p></div></div>
        <div class="card-body flush" id="orders"></div>
      </section>`;

    renderTimeline();
    $("#tlTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tl]"); if (b) { tlFilter = b.dataset.tl; tlLimit = 25; renderTimeline(); } });

    // Favoriler
    if (D.favorites.length) C.hbars($("#favs"), D.favorites.map((p) => ({ label: p.name, value: p.qty, valueLabel: `${fmt.num(p.qty)} adet` })), { ariaLabel: "Favori ürünler" });
    else state($("#favs"), "empty", "Henüz sipariş yok.");

    // Aylık harcama
    const monthLabel = (m) => new Intl.DateTimeFormat("tr-TR", { month: "short", timeZone: "UTC" }).format(new Date(m + "-15T12:00:00Z"));
    if (D.monthly.some((m) => m.orders)) {
      C.bars($("#monChart"), D.monthly.map((m) => ({ label: monthLabel(m.month), value: m.netKurus / 100, tip: `<strong>${esc(m.month)}</strong>${esc(fmt.tl(m.netKurus))}<br><span>${esc(fmt.num(m.orders))} sipariş</span>` })), {
        height: 170, labelEvery: 2, ariaLabel: "Son 12 ay aylık harcama", format: (v) => fmt.tl(v * 100), axisFormat: (v) => `₺${fmt.num(v)}`
      });
    } else state($("#monChart"), "empty", "Son 12 ayda sipariş yok.");
    C.withTableToggle($("#monToggle"), $("#monChart"), $("#monTable"), () =>
      `<table class="mini"><thead><tr><th>Ay</th><th class="num">Net</th><th class="num">Sipariş</th></tr></thead><tbody>${D.monthly.map((m) => `<tr><td>${esc(m.month)}</td><td class="num">${esc(fmt.tl(m.netKurus))}</td><td class="num">${esc(fmt.num(m.orders))}</td></tr>`).join("")}</tbody></table>`);

    // Siparişler tablosu (ilk 15, istenirse tümü)
    renderOrders(15);
  }

  function renderOrders(limit) {
    const ord = $("#orders");
    if (!D.orders.length) { state(ord, "empty", "Bu müşterinin siparişi yok."); return; }
    const shown = D.orders.slice(0, limit);
    ord.innerHTML = `<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Kod</th><th scope="col">Tarih</th><th scope="col">Ürünler</th><th scope="col" class="num">Net</th><th scope="col" class="hide-sm num">İndirim</th><th scope="col">Durum</th></tr></thead><tbody>${shown
      .map((o) => `<tr><td class="code">${esc(o.code)}${o.reservation ? `<span class="sub">${esc(o.reservation)}</span>` : ""}</td><td>${esc(fmt.dateTime(o.at))}<span class="sub">${esc(OCH[o.channel] || o.channel)}</span></td><td>${esc(o.items || "")}${o.campaign ? `<span class="sub">📣 ${esc(o.campaign)}</span>` : ""}</td><td class="num">${esc(fmt.tl2(o.netKurus))}</td><td class="hide-sm num">${o.discountKurus ? esc(fmt.tl2(o.discountKurus)) : "—"}</td><td>${cbadge(ORDER_STATUS, o.status)}</td></tr>`)
      .join("")}</tbody></table></div>${D.orders.length > shown.length ? `<div class="pager"><span>${fmt.num(shown.length)} / ${fmt.num(D.orders.length)} sipariş gösteriliyor</span><button type="button" class="btn btn-sm" id="ordAll">Tümünü göster</button></div>` : ""}`;
    $("#ordAll")?.addEventListener("click", () => renderOrders(1000));
  }

  async function onConsentClick(e) {
    const b = e.target.closest("[data-consent]");
    if (!b) return;
    const ch = b.dataset.consent;
    const to = b.dataset.to;
    const label = ch === "sms" ? "SMS" : "E-posta";
    if (!window.confirm(to === "izinli" ? `${label} izni "izin verdi" olarak kaydedilsin mi?\nYalnızca müşteri açıkça onay verdiyse kaydedin.` : `${label} izni geri çekilsin mi? Bu müşteri artık bu kanaldan kampanya almaz.`)) return;
    b.disabled = true;
    const { error } = await sb.from("consents").insert({ customer_id: D.customer.id, channel: ch, status: to, recorded_via: "crm" });
    if (error) { toast("İzin kaydedilemedi: " + errText(error), true); b.disabled = false; return; }
    toast(`${label} izni güncellendi.`);
    load();
  }

  // ------------------------------------------------------------ paneller
  const dlg = () => $("#drawer");
  function openDrawer(title, sub, html) {
    $("#dTitle").textContent = title;
    $("#dSub").textContent = sub || "";
    $("#dBody").innerHTML = html || "";
    if (!dlg().open) dlg().showModal();
  }

  function openEdit() {
    openDrawer("Müşteriyi düzenle", `${D.customer.code} · değişiklikler kalıcı olarak kaydedilir`);
    window.PPCustomerForm.render($("#dBody"), D.customer, (saved) => { dlg().close(); toast(`${saved.code} güncellendi.`); load(); });
  }

  function openNote() {
    openDrawer("Not / görüşme ekle", `${D.customer.full_name} · ${D.customer.code}`, `<form id="ntForm" class="form-grid" novalidate>
      <div class="field"><label for="ntChannel">Kanal</label><select id="ntChannel">${["telefon", "whatsapp", "instagram", "e-posta", "yerinde"].map((c) => `<option value="${c}">${esc(LABELS.channel[c])}</option>`).join("")}</select></div>
      <div class="field"><label for="ntType">Konu</label><select id="ntType">${Object.entries(ITYPE).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></div>
      <div class="field full"><label for="ntText">Not *</label><textarea id="ntText" maxlength="1000" aria-describedby="ntErr" placeholder="Ör. Doğum günü için 8 kişilik masa sordu, cumartesi tekrar arayacak."></textarea><p class="field-error" id="ntErr" hidden></p></div>
      <div class="full"><button type="submit" class="btn btn-primary" id="ntSave">Notu kaydet</button></div></form>`);
    setTimeout(() => $("#ntText").focus(), 30);
    $("#ntForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = $("#ntText").value.trim();
      if (text.length < 3) { $("#ntErr").textContent = "Not en az 3 karakter olmalı."; $("#ntErr").hidden = false; $("#ntText").setAttribute("aria-invalid", "true"); $("#ntText").focus(); return; }
      $("#ntSave").disabled = true;
      const { error } = await sb.from("interactions").insert({ customer_id: D.customer.id, channel: $("#ntChannel").value, interaction_type: $("#ntType").value, notes: text, actor: admin.full_name });
      $("#ntSave").disabled = false;
      if (error) { toast("Not kaydedilemedi: " + errText(error), true); return; }
      dlg().close();
      toast("Not kaydedildi.");
      tlFilter = "not";
      load();
    });
  }

  function openReservation() {
    const isGroup = D.customer.customer_type === "topluluk";
    const tomorrow = window.PP.addDays(fmt.isoDay(), 1);
    openDrawer("Rezervasyon ekle", "Telefon, WhatsApp ya da kafede alınan rezervasyonlar için · onaylı olarak kaydedilir", `<form id="rvForm" class="form-grid" novalidate>
      <div class="field"><label for="rvType">Tür</label><select id="rvType"><option value="masa" ${isGroup ? "" : "selected"}>Masa (1–14 kişi)</option><option value="etkinlik" ${isGroup ? "selected" : ""}>Etkinlik (6–80 kişi)</option></select></div>
      <div class="field"><label for="rvParty">Kişi sayısı *</label><input id="rvParty" type="number" min="1" max="80" value="${isGroup ? 10 : 4}" aria-describedby="rvPartyErr"><p class="field-error" id="rvPartyErr" hidden></p></div>
      <div class="field"><label for="rvDate">Tarih *</label><input id="rvDate" type="date" min="${fmt.isoDay()}" value="${tomorrow}" aria-describedby="rvDateErr"><p class="field-error" id="rvDateErr" hidden></p></div>
      <div class="field"><label for="rvTime">Saat *</label><input id="rvTime" type="time" step="1800" value="19:00" aria-describedby="rvTimeErr"><p class="field-error" id="rvTimeErr" hidden></p></div>
      <div class="field"><label for="rvChannel">Kanal</label><select id="rvChannel">${["telefon", "whatsapp", "yerinde"].map((c) => `<option value="${c}">${esc(LABELS.channel[c])}</option>`).join("")}</select></div>
      <div class="field"><label for="rvGame">Oyun / etkinlik türü</label><input id="rvGame" type="text" maxlength="80" placeholder="Ör. Catan ya da Turnuva"></div>
      <div class="field full"><label for="rvNotes">Not</label><textarea id="rvNotes" maxlength="1000"></textarea></div>
      <div class="full"><button type="submit" class="btn btn-primary" id="rvSave">Rezervasyonu kaydet</button></div></form>`);
    $("#rvForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const type = $("#rvType").value;
      const party = parseInt($("#rvParty").value, 10);
      const date = $("#rvDate").value;
      const time = $("#rvTime").value;
      const at = date && time ? new Date(`${date}T${time}:00+03:00`) : null;
      const dow = at ? new Date(`${date}T12:00:00Z`).getUTCDay() : 0;
      const close = dow === 0 || dow === 6 ? "23:30" : "22:30";
      const errs = {
        rvParty: !Number.isInteger(party) ? "Kişi sayısı yazın." : type === "masa" && (party < 1 || party > 14) ? "Masa rezervasyonu 1–14 kişi içindir." : type === "etkinlik" && (party < 6 || party > 80) ? "Etkinlik rezervasyonu 6–80 kişi içindir." : "",
        rvDate: !date ? "Tarih seçin." : at && at.getTime() < Date.now() ? "Geçmiş bir zamana rezervasyon eklenemez." : "",
        rvTime: !time ? "Saat seçin." : time < "11:00" || time > close ? `Çalışma saatleri 11:00–${close}.` : ""
      };
      Object.entries(errs).forEach(([id, msg]) => { const err = $("#" + id + "Err"); err.textContent = msg; err.hidden = !msg; $("#" + id).setAttribute("aria-invalid", msg ? "true" : "false"); });
      const bad = Object.keys(errs).find((k) => errs[k]);
      if (bad) { $("#" + bad).focus(); return; }
      const g = $("#rvGame").value.trim() || null;
      $("#rvSave").disabled = true;
      const { data, error } = await sb.from("reservations").insert({
        customer_id: D.customer.id, reservation_type: type, reservation_at: at.toISOString(), party_size: party,
        preferred_game: type === "masa" ? g : null, event_type: type === "etkinlik" ? g : null,
        group_name: type === "etkinlik" ? D.customer.full_name : null, notes: $("#rvNotes").value.trim() || null,
        status: "onaylandi", channel: $("#rvChannel").value, assignee: admin.full_name, source: "crm"
      }).select("code");
      $("#rvSave").disabled = false;
      if (error || !data?.length) { toast("Rezervasyon kaydedilemedi: " + (errText(error) || "yetki yok"), true); return; }
      dlg().close();
      toast(`${data[0].code} kaydedildi.`);
      if (!D.customer.is_synthetic) window.PPBildir.durum(data[0].code);
      tlFilter = "rezervasyon";
      load();
      window.PP.refreshCounts();
    });
  }

  // ------------------------------------------------------------ yükleme
  async function load() {
    if (!code) { state($("#content"), "empty", "Müşteri kodu verilmedi. Müşteri listesinden bir müşteri seçin."); return; }
    if (!D) state($("#content"), "loading", "Müşteri profili yükleniyor…");
    const { data, error } = await sb.rpc("crm_customer_360", { p_code: code });
    if (error) { state($("#content"), "error", errText(error), load); return; }
    if (!data?.ok) { $("#cName").textContent = "Müşteri bulunamadı"; state($("#content"), "empty", data?.message || "Bu koda sahip müşteri bulunamadı."); return; }
    D = data;
    render();
  }

  initPage("musteri").then((ctx) => {
    admin = ctx.admin;
    $("#editBtn").addEventListener("click", openEdit);
    $("#noteBtn").addEventListener("click", openNote);
    $("#resBtn").addEventListener("click", openReservation);
    $("#content").addEventListener("click", onConsentClick);
    dlg().querySelector("[data-close]").addEventListener("click", () => dlg().close());
    dlg().addEventListener("click", (e) => { if (e.target === dlg()) dlg().close(); });
    if (new URLSearchParams(location.search).get("yeni")) toast("Yeni müşteri kaydedildi.");
    load();
  }).catch(() => {});
})();
