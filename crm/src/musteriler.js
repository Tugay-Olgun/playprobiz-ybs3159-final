// Play ProBiz CRM — müşteri listesi
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, addDays, dayStartUtc, LABELS, sourceBadge, state, errText, toast, initPage } = window.PP;
  const PAGE = 25;
  const SEG_CLASS = {
    "Şampiyonlar": "b-ok", "Sadık Müşteriler": "b-info", "Potansiyel Sadıklar": "b-brand", "Yeni Müşteriler": "b-brand",
    "İlgi Bekleyenler": "b-warn", "Kaybedilmek Üzere": "b-bad", "Uykuda": "b-muted", "Sipariş Yok": "b-muted"
  };
  const CONSENT = { izinli: ["İzinli", "b-ok", "✓"], reddetti: ["Reddetti", "b-muted", "✕"], "geri-cekti": ["Geri çekti", "b-bad", "↩"], yok: ["Sorulmadı", "b-muted", "–"] };
  const params = new URLSearchParams(location.search);
  const f = {
    q: params.get("ara") || "",
    segment: params.get("segment") || "",
    kayit: params.get("kayit") || "",
    durum: params.has("durum") ? params.get("durum") : "aktif",
    izin: params.get("izin") || "",
    tip: params.get("tip") || "",
    kaynak: params.get("kaynak") || "",
    sirala: params.get("sirala") || "last_activity_at.desc",
    page: 0
  };

  const segBadge = (s) => `<span class="badge ${SEG_CLASS[s] || "b-muted"}">${esc(s)}</span>`;
  const consentBadge = (s) => { const v = CONSENT[s] || CONSENT.yok; return `<span class="badge ${v[1]}"><span class="ic" aria-hidden="true">${v[2]}</span>${esc(v[0])}</span>`; };

  function syncUrl() {
    const p = new URLSearchParams();
    if (f.q) p.set("ara", f.q);
    ["segment", "kayit", "izin", "tip", "kaynak"].forEach((k) => f[k] && p.set(k, f[k]));
    if (f.durum !== "aktif") p.set("durum", f.durum);
    if (f.sirala !== "last_activity_at.desc") p.set("sirala", f.sirala);
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  let reqSeq = 0; // yalnızca en son isteğin cevabı ekrana basılır (yarış durumu)
  async function loadList() {
    const seq = ++reqSeq;
    const list = $("#list");
    const pager = $("#pager");
    state(list, "loading", "Müşteriler yükleniyor…");
    pager.hidden = true;
    let q = sb.from("v_customer_list").select("id,code,full_name,email,phone,customer_type,acquisition_channel,status,source,is_synthetic,created_at,order_count,revenue_kurus,last_order_at,recency_days,segment,email_consent,open_ticket_count,last_activity_at,reservation_count", { count: "exact" });
    if (f.segment) q = q.eq("segment", f.segment);
    if (f.durum) q = q.eq("status", f.durum);
    if (f.izin) q = q.eq("email_consent", f.izin);
    if (f.tip) q = q.eq("customer_type", f.tip);
    if (f.kaynak === "gercek") q = q.eq("is_synthetic", false);
    if (f.kaynak === "sentetik") q = q.eq("is_synthetic", true);
    if (f.kayit) q = q.gte("created_at", dayStartUtc(addDays(fmt.isoDay(), -(parseInt(f.kayit, 10) - 1))));
    const s = f.q.replace(/[,()*%\\]/g, " ").trim();
    if (s) q = q.or(["code", "full_name", "email", "phone"].map((c) => `${c}.ilike.*${s}*`).join(","));
    const [col, dir] = f.sirala.split(".");
    q = q.order(col, { ascending: dir === "asc", nullsFirst: false }).order("code", { ascending: true }).range(f.page * PAGE, f.page * PAGE + PAGE - 1);
    const { data, error, count } = await q;
    if (seq !== reqSeq) return;
    if (error) { state(list, "error", errText(error), loadList); return; }
    if (!data.length) { state(list, "empty", "Bu filtrelere uyan müşteri yok."); return; }
    list.innerHTML = `<div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Müşteri</th><th scope="col">Segment</th><th scope="col" class="num">Sipariş</th><th scope="col" class="num">Harcama</th><th scope="col">Son sipariş</th><th scope="col" class="hide-sm">E-posta izni</th><th scope="col" class="hide-sm">Kanal</th><th scope="col" class="hide-sm">Kaynak</th></tr></thead>
      <tbody>${data
        .map((c) => `<tr class="clickable ${c.is_synthetic ? "" : "is-real"}" data-code="${esc(c.code)}" tabindex="0" aria-label="${esc(c.full_name)} profilini aç">
          <td><a href="musteri.html?kod=${encodeURIComponent(c.code)}"><strong>${esc(c.full_name)}</strong></a>${c.customer_type === "topluluk" ? ' <span class="badge b-brand">Topluluk</span>' : ""}${c.status === "arsiv" ? ' <span class="badge b-muted">Arşiv</span>' : ""}<span class="sub">${esc(c.code)} · ${esc(c.email || c.phone || "")}</span></td>
          <td>${segBadge(c.segment)}${c.open_ticket_count ? `<span class="sub">✉ ${esc(c.open_ticket_count)} açık mesaj</span>` : ""}</td>
          <td class="num">${esc(fmt.num(c.order_count))}<span class="sub">${esc(fmt.num(c.reservation_count))} rez.</span></td>
          <td class="num">${esc(fmt.tl(c.revenue_kurus))}</td>
          <td>${c.last_order_at ? `${esc(fmt.date(c.last_order_at))}<span class="sub">${esc(fmt.num(c.recency_days))} gün önce</span>` : '<span class="sub">—</span>'}</td>
          <td class="hide-sm">${consentBadge(c.email_consent)}</td>
          <td class="hide-sm">${esc(LABELS.channel[c.acquisition_channel] || c.acquisition_channel)}<span class="sub">Kayıt ${esc(fmt.date(c.created_at))}</span></td>
          <td class="hide-sm">${sourceBadge(c.is_synthetic, c.source)}</td>
        </tr>`)
        .join("")}</tbody></table></div>`;
    const from = f.page * PAGE + 1;
    const to = f.page * PAGE + data.length;
    pager.hidden = false;
    pager.innerHTML = `<span>${fmt.num(from)}–${fmt.num(to)} / ${fmt.num(count ?? to)} müşteri</span>
      <span><button type="button" class="btn btn-sm" id="prevBtn" ${f.page === 0 ? "disabled" : ""}>← Önceki</button>
      <button type="button" class="btn btn-sm" id="nextBtn" ${to >= (count ?? 0) ? "disabled" : ""}>Sonraki →</button></span>`;
    $("#prevBtn").onclick = () => { f.page--; loadList(); };
    $("#nextBtn").onclick = () => { f.page++; loadList(); };
  }

  function wire() {
    ["segment", "kayit", "durum", "izin", "tip", "kaynak", "sirala"].forEach((id) => {
      $("#" + id).value = f[id];
      $("#" + id).addEventListener("change", () => { f[id] = $("#" + id).value; f.page = 0; syncUrl(); loadList(); });
    });
    $("#q").value = f.q;
    let timer;
    $("#q").addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { f.q = $("#q").value.trim(); f.page = 0; syncUrl(); loadList(); }, 300);
    });
    const go = (tr) => (location.href = "musteri.html?kod=" + encodeURIComponent(tr.dataset.code));
    $("#list").addEventListener("click", (e) => { if (e.target.closest("a")) return; const tr = e.target.closest("tr[data-code]"); if (tr) go(tr); });
    $("#list").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("tr[data-code]")) go(e.target); });
    const dlg = $("#formDrawer");
    $("#newBtn").addEventListener("click", () => {
      window.PPCustomerForm.render($("#fBody"), null, (saved) => {
        toast(`${saved.code} · ${saved.full_name} kaydedildi.`);
        location.href = "musteri.html?kod=" + encodeURIComponent(saved.code) + "&yeni=1";
      });
      dlg.showModal();
    });
    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => $("#newBtn").focus());
  }

  initPage("musteri").then(() => { wire(); loadList(); }).catch(() => {});
})();
