// Play ProBiz CRM — yönetici paneli (dashboard)
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, addDays, LABELS, badge, prio, state, errText, initPage, toast, onNewRecord } = window.PP;
  const C = window.PPCharts;
  const SEGMENTS = ["Şampiyonlar", "Sadık Müşteriler", "Potansiyel Sadıklar", "Yeni Müşteriler", "İlgi Bekleyenler", "Kaybedilmek Üzere", "Uykuda", "Sipariş Yok"];
  const DOW = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  let range = "30";

  function computeRange(key) {
    const today = fmt.isoDay();
    if (key === "ay") return { from: today.slice(0, 8) + "01", to: today };
    const n = parseInt(key, 10);
    return { from: addDays(today, -(n - 1)), to: today };
  }

  function delta(cur, prev, { invert = false } = {}) {
    if (!prev) return cur ? `<span class="delta flat">önceki dönemde veri yok</span>` : "";
    const p = ((cur - prev) / prev) * 100;
    if (Math.abs(p) < 0.5) return `<span class="delta flat">≈ önceki döneme yakın</span>`;
    const up = p > 0;
    const good = invert ? !up : up;
    return `<span class="delta ${good ? "up" : "down"}"><span aria-hidden="true">${up ? "▲" : "▼"}</span>${up ? "+" : "−"}${fmt.pct(Math.abs(p))} <span class="sr-only">${up ? "artış" : "azalış"}</span></span><span class="meta"> önceki döneme göre</span>`;
  }

  function renderKpis(k, daily) {
    const tiles = [
      { label: "Net satış", spark: daily.map((d) => d.netKurus), value: fmt.tl(k.netSalesKurus), extra: delta(k.netSalesKurus, k.netSalesPrevKurus), meta: `Önceki dönem ${fmt.tl(k.netSalesPrevKurus)}` },
      { label: "Sipariş", spark: daily.map((d) => d.orders), value: fmt.num(k.orders), extra: delta(k.orders, k.ordersPrev), meta: `Ortalama sepet ${fmt.tl(k.avgBasketKurus)} (önceki ${fmt.tl(k.avgBasketPrevKurus)})` },
      { label: "Yeni müşteri", value: fmt.num(k.newCustomers), extra: delta(k.newCustomers, k.newCustomersPrev), meta: "Seçili aralıkta kaydı açılan" },
      { label: "Aktif müşteri", value: fmt.num(k.activeCustomers), meta: "Son 90 günde sipariş ya da gelinen rezervasyon", link: ["musteriler.html", "Müşteri listesi →"] },
      { label: "Rezervasyon · bugün", value: fmt.num(k.reservationsToday), meta: `Bu hafta ${fmt.num(k.reservationsWeek)} · gelmeme oranı ${fmt.pct(k.noShowRate)}`, link: ["rezervasyonlar.html?durum=beklemede", `${fmt.num(k.pendingReservations)} onay bekliyor →`], alert: k.pendingReservations > 0 },
      { label: "Açık mesaj", value: fmt.num(k.openTickets), meta: k.openTicketsHigh ? `▲ ${fmt.num(k.openTicketsHigh)} yüksek öncelikli` : "Yüksek öncelikli yok", link: ["mesajlar.html", "Mesajlara git →"], alert: k.openTicketsHigh > 0 }
    ];
    $("#kpis").innerHTML = tiles
      .map((t) => `<article class="card kpi${t.alert ? " alert" : ""}">
        <span class="label">${esc(t.label)}</span>
        <span class="value">${esc(t.value)}</span>
        ${t.spark ? C.spark(t.spark) : ""}
        ${t.extra ? `<span>${t.extra}</span>` : ""}
        <span class="meta">${esc(t.meta)}</span>
        ${t.link ? `<a href="${esc(t.link[0])}">${esc(t.link[1])}</a>` : ""}
      </article>`)
      .join("");
  }

  // Aralık uzunsa haftalık / aylık topla
  function aggregate(daily) {
    const n = daily.length;
    if (n <= 45) return { unit: "gün", rows: daily.map((d) => ({ key: d.day, label: fmt.dateShort(d.day + "T12:00:00+03:00"), from: d.day, to: d.day, net: d.netKurus, orders: d.orders })) };
    const byMonth = n > 120;
    const map = new Map();
    daily.forEach((d) => {
      let key;
      if (byMonth) key = d.day.slice(0, 7);
      else {
        const dt = new Date(d.day + "T12:00:00Z");
        const dow = (dt.getUTCDay() + 6) % 7; // pazartesi = 0
        key = addDays(d.day, -dow);
      }
      const cur = map.get(key) || { key, from: d.day, to: d.day, net: 0, orders: 0 };
      cur.to = d.day;
      cur.net += d.netKurus;
      cur.orders += d.orders;
      map.set(key, cur);
    });
    const rows = [...map.values()].map((r) => ({
      ...r,
      label: byMonth
        ? new Intl.DateTimeFormat("tr-TR", { month: "short", year: "2-digit", timeZone: "UTC" }).format(new Date(r.key + "-15T12:00:00Z"))
        : fmt.dateShort(r.key + "T12:00:00+03:00")
    }));
    return { unit: byMonth ? "ay" : "hafta", rows };
  }

  function renderSales(daily) {
    const { unit, rows } = aggregate(daily);
    $("#salesTitle").textContent = `Net satış · ${unit === "gün" ? "günlük" : unit === "hafta" ? "haftalık" : "aylık"}`;
    const el = $("#salesChart");
    if (!rows.some((r) => r.orders > 0)) { state(el, "empty", "Bu aralıkta tamamlanmış sipariş yok."); return; }
    const period = (r) => (r.from === r.to ? fmt.date(r.from + "T12:00:00+03:00") : `${fmt.date(r.from + "T12:00:00+03:00")} – ${fmt.date(r.to + "T12:00:00+03:00")}`);
    C.bars(el, rows.map((r) => ({
      label: r.label,
      value: r.net / 100,
      tip: `<strong>${esc(period(r))}</strong>${esc(fmt.tl(r.net))} net<br><span>${esc(fmt.num(r.orders))} sipariş · ort. ${esc(fmt.tl(r.orders ? r.net / r.orders : 0))}</span>`
    })), {
      height: 372,
      ariaLabel: `Net satış grafiği, ${rows.length} ${unit}`,
      format: (v) => fmt.tl(v * 100),
      axisFormat: (v) => (v >= 1000 ? `₺${fmt.num(Math.round(v / 1000))}B` : `₺${fmt.num(v)}`)
    });
    C.withTableToggle($("#salesToggle"), el, $("#salesTable"), () =>
      `<div class="table-wrap"><table class="mini"><thead><tr><th>Dönem</th><th class="num">Net satış</th><th class="num">Sipariş</th></tr></thead><tbody>${rows
        .map((r) => `<tr><td>${esc(period(r))}</td><td class="num">${esc(fmt.tl(r.net))}</td><td class="num">${esc(fmt.num(r.orders))}</td></tr>`)
        .join("")}</tbody></table></div>`);
  }

  function renderCategories(cats) {
    const el = $("#catChart");
    const total = cats.reduce((s, c) => s + c.netKurus, 0);
    if (!total) { state(el, "empty", "Bu aralıkta satış yok."); return; }
    const rows = cats.map((c) => ({ label: LABELS.category2[c.category] || c.category, value: c.netKurus, valueLabel: `${fmt.tl(c.netKurus)} · ${fmt.pct((c.netKurus * 100) / total)}`, qty: c.qty }));
    C.hbars(el, rows, { ariaLabel: "Kategori payı" });
    C.withTableToggle($("#catToggle"), el, $("#catTable"), () =>
      `<table class="mini"><thead><tr><th>Kategori</th><th class="num">Net</th><th class="num">Pay</th><th class="num">Adet</th></tr></thead><tbody>${rows
        .map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${esc(fmt.tl(r.value))}</td><td class="num">${esc(fmt.pct((r.value * 100) / total))}</td><td class="num">${esc(fmt.num(r.qty))}</td></tr>`)
        .join("")}</tbody></table>`);
  }

  function renderTop(top) {
    const el = $("#topChart");
    if (!top.length) { state(el, "empty", "Bu aralıkta satış yok."); return; }
    const rows = top.map((p) => ({ label: p.name, value: p.qty, valueLabel: `${fmt.num(p.qty)} adet`, net: p.netKurus, cat: p.category, title: `${p.name}: ${fmt.num(p.qty)} adet, ${fmt.tl(p.netKurus)}` }));
    C.hbars(el, rows, { ariaLabel: "En çok satan ürünler" });
    C.withTableToggle($("#topToggle"), el, $("#topTable"), () =>
      `<table class="mini"><thead><tr><th>Ürün</th><th>Kategori</th><th class="num">Adet</th><th class="num">Net</th></tr></thead><tbody>${rows
        .map((r) => `<tr><td>${esc(r.label)}</td><td>${esc(LABELS.category2[r.cat] || r.cat)}</td><td class="num">${esc(fmt.num(r.value))}</td><td class="num">${esc(fmt.tl(r.net))}</td></tr>`)
        .join("")}</tbody></table>`);
  }

  function renderHeat(cells) {
    const el = $("#heatChart");
    if (!cells.length) { state(el, "empty", "Bu aralıkta sipariş yok."); return; }
    const hours = [];
    for (let h = 11; h <= 23; h++) hours.push(h);
    const get = (dow, h) => cells.find((c) => c.dow === dow && c.hour === h)?.orders || 0;
    const rows = DOW.map((d, i) => ({ label: d, cells: hours.map((h) => get(i + 1, h)) }));
    let showValues = false;
    const draw = () => C.heat(el, rows, hours.map((h) => String(h)), {
      caption: "Gün ve saate göre sipariş sayısı",
      corner: "Gün / saat",
      showValues,
      format: (v) => fmt.num(v),
      cellTitle: (r, c, v) => `${r.label} ${c}:00 — ${fmt.num(v)} sipariş`,
      lowLabel: "Sakin", highLabel: "Yoğun"
    });
    draw();
    const btn = $("#heatToggle");
    btn.setAttribute("aria-pressed", "false");
    btn.onclick = () => { showValues = !showValues; btn.setAttribute("aria-pressed", String(showValues)); btn.textContent = showValues ? "Renk" : "Değerler"; draw(); };
  }

  function renderSegments(seg) {
    const el = $("#segChart");
    const rows = SEGMENTS.filter((s) => seg[s]).map((s) => ({ label: s, value: seg[s], valueLabel: `${fmt.num(seg[s])} kişi`, href: `musteriler.html?segment=${encodeURIComponent(s)}` }));
    if (!rows.length) { state(el, "empty", "Henüz müşteri yok."); return; }
    C.hbars(el, rows, { ariaLabel: "RFM segmentleri" });
    const total = rows.reduce((s, r) => s + r.value, 0);
    C.withTableToggle($("#segToggle"), el, $("#segTable"), () =>
      `<table class="mini"><thead><tr><th>Segment</th><th class="num">Müşteri</th><th class="num">Pay</th></tr></thead><tbody>${rows
        .map((r) => `<tr><td><a href="${esc(r.href)}">${esc(r.label)}</a></td><td class="num">${esc(fmt.num(r.value))}</td><td class="num">${esc(fmt.pct((r.value * 100) / total))}</td></tr>`)
        .join("")}</tbody></table>`);
  }

  function renderDow(daily) {
    const el = $("#dowChart");
    const t = DOW.map(() => ({ net: 0, gun: 0 })), bugun = fmt.isoDay();
    daily.filter((d) => d.day < bugun).forEach((d) => { const k = (new Date(d.day + "T12:00:00Z").getUTCDay() + 6) % 7; t[k].net += d.netKurus; t[k].gun++; }); // bugün henüz bitmedi
    const rows = t.map((x, i) => ({ label: DOW[i], value: x.gun ? x.net / x.gun : 0, gun: x.gun })).map((r) => ({ ...r, valueLabel: r.gun ? fmt.tl(r.value) : "—" }));
    if (!rows.some((r) => r.value > 0)) { state(el, "empty", "Bu aralıkta satış yok."); return; }
    C.hbars(el, rows, { ariaLabel: "Haftanın günlerine göre ortalama net satış" });
    C.withTableToggle($("#dowToggle"), el, $("#dowTable"), () => `<table class="mini"><thead><tr><th>Gün</th><th class="num">Ortalama</th><th class="num">Gün sayısı</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${esc(r.valueLabel)}</td><td class="num">${esc(fmt.num(r.gun))}</td></tr>`).join("")}</tbody></table>`);
  }

  function renderResStatus(st) {
    const el = $("#rsChart"), total = Object.values(st).reduce((a, b) => a + b, 0);
    if (!total) { state(el, "empty", "Bu aralıkta rezervasyon yok."); return; }
    const rows = Object.keys(LABELS.resStatus).filter((k) => st[k]).map((k) => ({ label: LABELS.resStatus[k][0], value: st[k], valueLabel: `${fmt.num(st[k])} · ${fmt.pct((st[k] * 100) / total)}`, href: `rezervasyonlar.html?durum=${k}&zaman=tumu` }));
    C.hbars(el, rows, { ariaLabel: "Rezervasyon sonuçları" });
    C.withTableToggle($("#rsToggle"), el, $("#rsTable"), () => `<table class="mini"><thead><tr><th>Durum</th><th class="num">Rezervasyon</th><th class="num">Pay</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${esc(fmt.num(r.value))}</td><td class="num">${esc(fmt.pct((r.value * 100) / total))}</td></tr>`).join("")}</tbody></table>`);
  }

  function renderFeed(items) {
    const el = $("#feed");
    if (!items.length) {
      state(el, "empty", "Siteden henüz kayıt gelmedi. Web sitesinden bir rezervasyon yapın; burada görünecek.");
      return;
    }
    el.innerHTML = `<ul class="feed">${items
      .slice(0, 5)
      .map((f) => {
        const isRes = f.kind === "rezervasyon";
        const href = isRes ? `rezervasyonlar.html?ara=${encodeURIComponent(f.code)}&zaman=tumu` : `mesajlar.html?kod=${encodeURIComponent(f.code)}`;
        return `<li>
          <span class="dot" aria-hidden="true">${isRes ? "📅" : "✉️"}</span>
          <div>
            <div class="t"><a href="${esc(href)}">${esc(f.code)}</a> · ${esc(f.customer)} ${isRes ? badge("resStatus", f.status) : badge("ticketStatus", f.status)}</div>
            <div class="m">${esc(isRes ? "Rezervasyon talebi" : "Mesaj")} · ${esc(f.detail)} · <time datetime="${esc(f.at)}" title="${esc(fmt.dateTime(f.at))}">${esc(fmt.ago(f.at))}</time></div>
          </div>
        </li>`;
      })
      .join("")}</ul>`;
  }

  async function renderTodo() {
    const el = $("#todo");
    state(el, "loading");
    const [res, tix, mug] = await Promise.all([
      sb.from("v_reservation_list").select("id,code,customer_name,reservation_at,created_at,party_size,reservation_type,is_synthetic,source")
        .eq("status", "beklemede").gte("reservation_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(5),
      sb.from("v_ticket_list").select("id,code,customer_name,subject,ticket_type,priority,status,created_at,is_synthetic,source")
        .in("status", ["yeni", "islemde"]).eq("priority", "yuksek").order("created_at", { ascending: false }).limit(5),
      sb.from("v_mug_order_list").select("id,code,customer_name,slogan,created_at").eq("status", "alindi").order("created_at", { ascending: false }).limit(5)
    ]);
    if (res.error || tix.error) { state(el, "error", errText(res.error || tix.error), renderTodo); return; }
    const resHtml = res.data.length
      ? `<ul class="feed">${res.data.map((r) => `<li><span class="dot" aria-hidden="true">⏳</span><div><div class="t"><a href="rezervasyonlar.html?ara=${encodeURIComponent(r.code)}&zaman=tumu">${esc(r.code)}</a> · ${esc(r.customer_name)}</div><div class="m">${esc(fmt.dateTime(r.reservation_at))} · ${esc(r.party_size)} kişi · ${esc(LABELS.resType[r.reservation_type])}${r.is_synthetic ? "" : " · web"} · ${esc(fmt.ago(r.created_at))} geldi</div></div></li>`).join("")}</ul>`
      : `<p class="hint">Onay bekleyen yaklaşan rezervasyon yok. 👍</p>`;
    const tixHtml = tix.data.length
      ? `<ul class="feed">${tix.data.map((t) => `<li><span class="dot" aria-hidden="true">▲</span><div><div class="t"><a href="mesajlar.html?kod=${encodeURIComponent(t.code)}">${esc(t.code)}</a> · ${esc(t.customer_name)}</div><div class="m">${esc(LABELS.ticketType[t.ticket_type] || t.ticket_type)} · ${esc(fmt.ago(t.created_at))} · ${badge("ticketStatus", t.status)}</div></div></li>`).join("")}</ul>`
      : `<p class="hint">Yüksek öncelikli açık mesaj yok.</p>`;
    const mugHtml = mug.data?.length
      ? `<p class="hint"><strong>Hazırlanacak bardaklar</strong></p><ul class="feed">${mug.data.map((m) => `<li><span class="dot" aria-hidden="true">🥤</span><div><div class="t"><a href="bardaklar.html?ara=${encodeURIComponent(m.code)}">${esc(m.code)}</a> · ${esc(m.customer_name)}</div><div class="m">Tasarım alındı · ${esc(fmt.ago(m.created_at))}</div></div></li>`).join("")}</ul>`
      : "";
    el.innerHTML = `${mugHtml}<h3 class="sr-only">Onay bekleyen rezervasyonlar</h3><p class="hint"><strong>Onay bekleyen rezervasyonlar</strong></p>${resHtml}<p class="hint" style="margin-top:12px"><strong>Yüksek öncelikli mesajlar</strong></p>${tixHtml}`;
  }

  // Sentetik satışlar düne kadar tamamlanır (yalnızca is_synthetic satır eklenir; 10_crm_zeka.sql).
  async function guncelle() {
    try {
      for (let i = 0, kalan = 1, top = 0; kalan > 0 && i < 12; i++) {
        const { data, error } = await sb.rpc("crm_sentetik_guncelle", { p_en_fazla_gun: 30 });
        if (error) return;
        kalan = data.kalanGun;
        top += data.siparis;
        if (!kalan && top) toast(`Sentetik satış verisi bugüne tamamlandı (${fmt.num(top)} sipariş).`);
      }
    } catch (_) { /* panel eldeki veriyle açılır */ }
  }

  async function load(sessiz) {
    sessiz = sessiz === true;
    const r = computeRange(range);
    $("#rangeText").textContent = `${fmt.date(r.from + "T12:00:00+03:00")} – ${fmt.date(r.to + "T12:00:00+03:00")} · önceki eşit uzunluktaki dönemle karşılaştırmalı`;
    if (!sessiz) {
      $("#kpis").innerHTML = Array.from({ length: 6 }, () => `<div class="card kpi"><div class="skeleton" style="height:14px;width:60%"></div><div class="skeleton" style="height:30px;width:70%;margin-top:8px"></div><div class="skeleton" style="height:12px;width:80%;margin-top:8px"></div></div>`).join("");
      ["#salesChart", "#feed", "#catChart", "#topChart", "#heatChart", "#segChart", "#dowChart", "#rsChart"].forEach((s) => state($(s), "loading"));
      $$(".view-toggle").forEach((b) => { b.setAttribute("aria-pressed", "false"); });
      ["#salesTable", "#catTable", "#topTable", "#segTable", "#dowTable", "#rsTable"].forEach((s) => ($(s).hidden = true));
      ["#salesChart", "#catChart", "#topChart", "#segChart", "#dowChart", "#rsChart"].forEach((s) => ($(s).hidden = false));
    }
    $("#refreshBtn").disabled = true;
    try {
      const { data, error } = await sb.rpc("crm_dashboard", { p_from: r.from, p_to: r.to });
      if (error) throw error;
      renderKpis(data.kpis, data.daily || []);
      renderSales(data.daily || []);
      renderCategories(data.categories || []);
      renderTop(data.topProducts || []);
      renderHeat(data.heatmap || []);
      renderSegments(data.segments || {});
      renderDow(data.daily || []);
      renderResStatus(data.reservationStatus || {});
      renderFeed(data.liveFeed || []);
    } catch (e) {
      $("#kpis").innerHTML = "";
      state($("#kpis"), "error", errText(e), load);
      ["#salesChart", "#feed", "#catChart", "#topChart", "#heatChart", "#segChart", "#dowChart", "#rsChart"].forEach((s) => state($(s), "error", "", null));
    } finally {
      $("#refreshBtn").disabled = false;
    }
    renderTodo().catch((e) => state($("#todo"), "error", errText(e), renderTodo));
    window.PP.refreshCounts();
  }

  initPage("panel").then(() => {
    $$(".seg [data-range]").forEach((b) =>
      b.addEventListener("click", () => {
        range = b.dataset.range;
        $$(".seg [data-range]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        load();
      })
    );
    $("#refreshBtn").addEventListener("click", load);
    onNewRecord(() => load(true));          // siteden yeni kayıt geldi: sayfa yenilenmeden tazele
    guncelle().then(() => { load(); window.PPBrifing.yukle(); });
  }).catch(() => {});
})();
