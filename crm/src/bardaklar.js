// Play ProBiz CRM — bardak siparişleri (ProBiz Atölye)
// Buradan seçilen durum, siparişi veren kişinin sitedeki "Bildirimlerim" paneline aynen düşer.
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, LABELS, badge, state, errText, toast, initPage, refreshCounts, onNewMug } = window.PP;
  const PAGE = 12;
  const STATUSES = ["alindi", "hazirlandi", "hazirlanamadi", "iptal"];
  // [yeni durum, düğme metni, stil, açıklama penceresi]
  const NEXT = {
    alindi: [
      ["hazirlandi", "✓ Bardak hazırlandı", "btn-done wide"],
      ["hazirlanamadi", "Hazırlanamadı", "btn-bad", ["Bardak hazırlanamadı", "Müşteriye \"bardağın hazırlanamadı\" bildirimi ve e-postası gider."]],
      ["iptal", "İptal", "btn-bad", ["Siparişi iptal et", "Müşteriye \"siparişin iptal edildi\" bildirimi ve e-postası gider."]]
    ],
    hazirlandi: [["alindi", "Geri al", "btn-ghost"]],
    hazirlanamadi: [["alindi", "Geri al", "btn-ghost"]],
    iptal: [["alindi", "Geri al", "btn-ghost"]]
  };
  const params = new URLSearchParams(location.search);
  const f = { q: params.get("ara") || "", durum: params.get("durum") || "", page: 0 };
  let admin = null;
  let rows = [];
  const images = new Map();

  function syncUrl() {
    const p = new URLSearchParams();
    if (f.q) p.set("ara", f.q);
    if (f.durum) p.set("durum", f.durum);
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }
  function base(query) {
    const s = f.q.replace(/[,()*%\\]/g, " ").trim();
    return s ? query.or(["code", "customer_name", "customer_email", "customer_code"].map((c) => `${c}.ilike.*${s}*`).join(",")) : query;
  }

  let tabSeq = 0;
  async function loadTabs() {
    const seq = ++tabSeq;
    const head = () => base(sb.from("v_mug_order_list").select("id", { count: "exact", head: true }));
    const counts = await Promise.all([head(), ...STATUSES.map((st) => head().eq("status", st))]);
    if (seq !== tabSeq) return;
    const items = [["", "Tümü"], ...STATUSES.map((st) => [st, LABELS.mugStatus[st][0]])];
    const tabs = $("#statusTabs");
    tabs.innerHTML = items
      .map(([k, label], i) => `<button type="button" data-status="${k}" aria-pressed="${f.durum === k}">${esc(label)}${counts[i].count == null ? "" : ` (${fmt.num(counts[i].count)})`}</button>`)
      .join("");
    $$("button", tabs).forEach((b) => b.addEventListener("click", () => { f.durum = b.dataset.status; f.page = 0; syncUrl(); reload(); }));
  }

  const spec = (r) => [LABELS.universe[r.universe], LABELS.cupColor[r.cup_color], LABELS.lidColor[r.lid_color], LABELS.printStyle[r.print_style]].filter(Boolean).join(" · ");
  const safeImg = (v) => (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v || "") ? v : "");

  function shotHtml(r) {
    const im = images.get(r.id);
    if (!im) return `<button type="button" class="mug-shot" disabled>Görsel yükleniyor…</button>`;
    if (!im.design) return `<button type="button" class="mug-shot" disabled>Görsel saklama süresi doldu</button>`;
    return `<button type="button" class="mug-shot" data-zoom="${esc(r.id)}" aria-label="${esc(r.code)} tasarımını büyüt"><img src="${im.design}" alt="${esc(r.customer_name)} için bardak tasarımı"></button>`;
  }
  function cardHtml(r) {
    return `<article class="mug-card${r.status === "alindi" ? " is-open" : ""}" data-id="${esc(r.id)}">
      ${shotHtml(r)}
      <div class="mug-info">
        <div class="mug-head"><strong>${esc(r.code)}</strong>${badge("mugStatus", r.status)}</div>
        <div><a href="musteri.html?kod=${encodeURIComponent(r.customer_code)}">${esc(r.customer_name)}</a><div class="sub">${esc(r.customer_email || "")}</div>
        <div class="sub">Geldi: ${esc(fmt.dateTime(r.created_at))} (${esc(fmt.ago(r.created_at))})</div></div>
        <p class="mug-spec">${esc(spec(r))}</p>
        ${r.slogan ? `<p class="mug-quote"><strong>Bardak yazısı:</strong> ${esc(r.slogan)}</p>` : ""}
        ${r.customer_note ? `<p class="mug-quote"><strong>Müşteri notu:</strong> ${esc(r.customer_note)}</p>` : ""}
        ${r.status !== "alindi" ? `<div class="sub">${esc(r.assignee || "")} · ${esc(fmt.dateTime(r.status_changed_at))}${r.status_note ? `<br>Açıklama: ${esc(r.status_note)}` : ""}</div>` : ""}
        <div class="mug-actions">${(NEXT[r.status] || []).map(([to, label, cls]) => `<button type="button" class="btn btn-sm ${cls}" data-act="${to}">${esc(label)}</button>`).join("")}</div>
      </div>
    </article>`;
  }
  function redraw(r) {
    const el = $(`.mug-card[data-id="${CSS.escape(r.id)}"]`);
    if (el) el.outerHTML = cardHtml(r);
  }

  let reqSeq = 0;
  async function loadList(quiet) {
    const seq = ++reqSeq;
    const list = $("#list");
    const pager = $("#pager");
    if (!quiet) { state(list, "loading", "Bardak siparişleri yükleniyor…"); pager.hidden = true; }
    let q = base(sb.from("v_mug_order_list").select("*", { count: "exact" }));
    if (f.durum) q = q.eq("status", f.durum);
    const { data, error, count } = await q.order("created_at", { ascending: $("#sirala").value === "eski" }).range(f.page * PAGE, f.page * PAGE + PAGE - 1);
    if (seq !== reqSeq) return;
    if (error) {
      const missing = /PGRST205|42P01/.test(error.code || "") || /mug_order/.test(error.message || "");
      state(list, "error", missing ? "Bardak tablosu henüz kurulmamış. Supabase → SQL Editor'da database/09_bardak_siparisleri.sql dosyasını bir kez çalıştırın." : errText(error), () => loadList());
      return;
    }
    rows = data;
    if (!rows.length) {
      pager.hidden = true;
      state(list, "empty", f.q || f.durum ? "Bu filtreye uyan bardak siparişi yok." : "Henüz bardak tasarımı gelmedi. Sitede ProBiz Atölye'den gönderilen tasarımlar burada görünür.");
      return;
    }
    list.innerHTML = `<div class="mug-grid">${rows.map(cardHtml).join("")}</div>`;
    const from = f.page * PAGE + 1, to = f.page * PAGE + rows.length;
    pager.hidden = false;
    pager.innerHTML = `<span>${fmt.num(from)}–${fmt.num(to)} / ${fmt.num(count ?? to)} sipariş</span>
      <span><button type="button" class="btn btn-sm" id="prevBtn" ${f.page === 0 ? "disabled" : ""}>← Önceki</button>
      <button type="button" class="btn btn-sm" id="nextBtn" ${to >= (count ?? 0) ? "disabled" : ""}>Sonraki →</button></span>`;
    $("#prevBtn").onclick = () => { f.page--; loadList(); };
    $("#nextBtn").onclick = () => { f.page++; loadList(); };

    const need = rows.filter((r) => !images.has(r.id)).map((r) => r.id);
    if (!need.length) return;
    const res = await sb.from("mug_orders").select("id,design_image").in("id", need);
    if (res.error) { toast("Görseller yüklenemedi: " + errText(res.error), true); return; }
    res.data.forEach((d) => images.set(d.id, { design: safeImg(d.design_image) }));
    if (seq === reqSeq) rows.forEach((r) => { if (need.includes(r.id)) redraw(r); });
  }

  // Hazırlanamadı / iptal için müşteriye gidecek kısa açıklama. Vazgeçilirse null döner.
  function askReason(r, label, [title, hint]) {
    const d = $("#reasonDialog");
    $("#reasonTitle").textContent = title;
    $("#reasonHint").textContent = `${r.code} · ${r.customer_name}. ${hint}`;
    $("#reasonOk").textContent = label;
    $("#reasonText").value = "";
    return new Promise((resolve) => {
      let result = null;
      $("#reasonForm").onsubmit = () => { result = $("#reasonText").value.trim(); };
      $("#reasonCancel").onclick = () => d.close();
      d.onclose = () => resolve(result);
      d.showModal();
    });
  }

  async function changeStatus(id, to) {
    const r = rows.find((x) => x.id === id);
    const def = r && (NEXT[r.status] || []).find((a) => a[0] === to);
    if (!def) return;
    let note = null;
    if (def[3]) {
      note = await askReason(r, def[0] === "iptal" ? "İptal et" : "Hazırlanamadı olarak işaretle", def[3]);
      if (note === null) return;
    }
    $$(`.mug-card[data-id="${CSS.escape(id)}"] [data-act]`).forEach((b) => (b.disabled = true));
    // Aynı anda başka bir yönetici değiştirdiyse üzerine yazma: yalnızca gördüğümüz durumdan geçiş yapılır.
    const { data, error } = await sb.from("mug_orders").update({ status: to, status_note: note || null, assignee: admin.full_name })
      .eq("id", id).eq("status", r.status).select("id,status,status_note,assignee,status_changed_at");
    if (error || !data?.length) {
      toast(`${r.code} güncellenemedi: ${errText(error) || "sipariş bu sırada değişmiş, liste yenilendi."}`, true);
      reload();
      return;
    }
    const { id: _id, status, status_note, assignee, status_changed_at } = data[0];
    Object.assign(r, { status, status_note, assignee, status_changed_at });
    redraw(r);
    toast(`${r.code} → ${LABELS.mugStatus[to][0]}. Sitedeki bildirim paneline düştü.`);
    if (to !== "alindi") window.PPBildir.durum(r.code);
    loadTabs().catch(() => {});
    refreshCounts();
  }

  async function zoom(id) {
    const r = rows.find((x) => x.id === id);
    const im = images.get(id);
    if (!r || !im) return;
    if (im.photo === undefined) {
      const { data } = await sb.from("mug_orders").select("photo_image").eq("id", id).maybeSingle();
      im.photo = safeImg(data?.photo_image);
    }
    const fig = (src, title, name) => (src ? `<figure><img src="${src}" alt="${esc(title)}"><figcaption>${esc(title)}<a class="btn btn-sm" href="${src}" download="${esc(r.code)}-${name}.${src.slice(11, 15) === "jpeg" ? "jpg" : src.slice(11).split(";")[0]}">İndir</a></figcaption></figure>` : "");
    $("#imgBody").innerHTML = fig(im.design, "Bardak tasarımı", "tasarim") + fig(im.photo, "Baskı için fotoğraf", "fotograf");
    $("#imgDialog").showModal();
  }

  function wire() {
    $("#q").value = f.q;
    let timer;
    $("#q").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { f.q = $("#q").value.trim(); f.page = 0; syncUrl(); reload(); }, 300); });
    $("#refreshBtn").addEventListener("click", () => reload());
    $("#sirala").addEventListener("change", () => { f.page = 0; reload(); });
    $("#imgClose").addEventListener("click", () => $("#imgDialog").close());
    $("#list").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]");
      if (act) { changeStatus(act.closest(".mug-card").dataset.id, act.dataset.act); return; }
      const z = e.target.closest("[data-zoom]");
      if (z) zoom(z.dataset.zoom);
    });
    onNewMug(() => { if (!$("dialog[open]")) reload(true); });   // yeni tasarım geldi: listeyi sessizce tazele
  }
  function reload(quiet) {
    loadTabs().catch(() => {});
    loadList(quiet === true);
  }

  initPage("bardak").then((ctx) => { admin = ctx.admin; wire(); reload(); }).catch(() => {});
})();
