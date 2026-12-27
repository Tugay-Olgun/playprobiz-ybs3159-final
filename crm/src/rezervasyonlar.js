// Play ProBiz CRM — rezervasyonlar
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, addDays, dayStartUtc, LABELS, badge, sourceBadge, state, errText, toast, initPage, refreshCounts, onNewRecord } = window.PP;
  const PAGE = 25;
  const STATUSES = ["beklemede", "onaylandi", "geldi", "gelmedi", "iptal"];
  // Durum geçişleri: [yeni durum, düğme metni, stil, onay sorusu]
  const NEXT = {
    beklemede: [["onaylandi", "Onayla", "btn-ok"], ["iptal", "Reddet", "btn-bad", ["Rezervasyon talebini reddet", "Talep iptal durumuna geçer ve müşteriye \"onaylayamadık\" e-postası gider."]]],
    onaylandi: [["geldi", "Geldi", "btn-ok"], ["gelmedi", "Gelmedi", "btn-bad", "Müşteri gelmedi olarak işaretlensin mi?"], ["iptal", "İptal", "btn-bad", ["Rezervasyonu iptal et", "Müşteriye \"rezervasyonun iptal edildi\" e-postası gider."]]],
    geldi: [["onaylandi", "Geri al", "btn-ghost"]],
    gelmedi: [["onaylandi", "Geri al", "btn-ghost"]],
    iptal: [["beklemede", "Geri al", "btn-ghost"]]
  };
  const SIRA = { yeni: ["created_at", false], eski: ["created_at", true], yakin: ["reservation_at", true], uzak: ["reservation_at", false] };
  const params = new URLSearchParams(location.search);
  const f = {
    q: params.get("ara") || "",
    zaman: params.get("zaman") || "yaklasan",
    tur: params.get("tur") || "",
    kaynak: params.get("kaynak") || "",
    durum: params.get("durum") || "",
    sirala: SIRA[params.get("sirala")] ? params.get("sirala") : "yeni",
    page: 0
  };
  let admin = null;
  let rows = [];

  function syncUrl() {
    const p = new URLSearchParams();
    if (f.q) p.set("ara", f.q);
    if (f.zaman !== "yaklasan") p.set("zaman", f.zaman);
    if (f.tur) p.set("tur", f.tur);
    if (f.kaynak) p.set("kaynak", f.kaynak);
    if (f.durum) p.set("durum", f.durum);
    if (f.sirala !== "yeni") p.set("sirala", f.sirala);
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  // Ortak filtreler (durum hariç) — sekme sayıları da aynı filtreyle sayılır
  function base(query, withOrder) {
    const today = fmt.isoDay();
    if (f.tur) query = query.eq("reservation_type", f.tur);
    if (f.kaynak === "gercek") query = query.eq("is_synthetic", false);
    if (f.kaynak === "sentetik") query = query.eq("is_synthetic", true);
    if (f.zaman === "yaklasan") query = query.gte("reservation_at", dayStartUtc(today));
    if (f.zaman === "bugun") query = query.gte("reservation_at", dayStartUtc(today)).lt("reservation_at", dayStartUtc(addDays(today, 1)));
    if (f.zaman === "hafta") query = query.gte("reservation_at", dayStartUtc(today)).lt("reservation_at", dayStartUtc(addDays(today, 7)));
    if (f.zaman === "gecmis") query = query.lt("reservation_at", new Date().toISOString());
    const s = f.q.replace(/[,()*%\\]/g, " ").trim();
    if (s) query = query.or(["code", "customer_name", "customer_email", "customer_phone", "customer_code"].map((c) => `${c}.ilike.*${s}*`).join(","));
    if (withOrder) query = query.order(SIRA[f.sirala][0], { ascending: SIRA[f.sirala][1] }).order("code", { ascending: SIRA[f.sirala][1] });
    return query;
  }

  let tabSeq = 0;
  async function loadTabs() {
    const tabs = $("#statusTabs");
    const seq = ++tabSeq;
    const counts = await Promise.all([
      base(sb.from("v_reservation_list").select("id", { count: "exact", head: true })),
      ...STATUSES.map((st) => base(sb.from("v_reservation_list").select("id", { count: "exact", head: true })).eq("status", st))
    ]);
    if (seq !== tabSeq) return;
    const items = [["", "Tümü", counts[0].count], ...STATUSES.map((st, i) => [st, LABELS.resStatus[st][0], counts[i + 1].count])];
    tabs.innerHTML = items
      .map(([k, label, n]) => `<button type="button" data-status="${k}" aria-pressed="${f.durum === k}">${esc(label)} <span class="sr-only">:</span>${n == null ? "" : `(${fmt.num(n)})`}</button>`)
      .join("");
    $$("button", tabs).forEach((b) =>
      b.addEventListener("click", () => {
        f.durum = b.dataset.status;
        f.page = 0;
        $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        syncUrl();
        loadList();
      })
    );
  }

  function actionsHtml(r) {
    const soon = new Date(r.reservation_at).getTime() - Date.now() > 2 * 3600 * 1000;
    return (NEXT[r.status] || [])
      .map(([to, label, cls]) => {
        const blocked = (to === "geldi" || to === "gelmedi") && soon;
        return `<button type="button" class="btn btn-sm ${cls}" data-act="${to}" data-id="${esc(r.id)}"${blocked ? ' disabled title="Rezervasyon saati gelmeden işaretlenemez"' : ""}>${esc(label)}</button>`;
      })
      .join("");
  }

  function rowHtml(r) {
    const type = LABELS.resType[r.reservation_type];
    const what = r.reservation_type === "etkinlik" ? `${r.event_type || "Etkinlik"}${r.group_name ? " · " + r.group_name : ""}` : r.preferred_game || "Oyun masada seçilecek";
    return `<tr data-id="${esc(r.id)}" class="${r.is_synthetic ? "" : "is-real"}">
      <td><button type="button" class="code-btn" data-detail="${esc(r.id)}" aria-expanded="false" title="Ayrıntıları göster">${esc(r.code)} <span aria-hidden="true">▾</span></button><span class="sub">Talep: ${esc(fmt.ago(r.created_at))}</span></td>
      <td><a href="musteri.html?kod=${encodeURIComponent(r.customer_code)}">${esc(r.customer_name)}</a><span class="sub">${esc(r.customer_phone || r.customer_email || "")}</span></td>
      <td><strong>${esc(fmt.date(r.reservation_at))}</strong> ${esc(fmt.time(r.reservation_at))}<span class="sub">${esc(fmt.weekday(r.reservation_at))}</span></td>
      <td class="num">${esc(r.party_size)}</td>
      <td class="hide-sm">${esc(type)}<span class="sub">${esc(what)}</span></td>
      <td class="hide-sm">${esc(LABELS.channel[r.channel] || r.channel)}</td>
      <td data-col="status">${badge("resStatus", r.status)}${r.assignee ? `<span class="sub">${esc(r.assignee)}</span>` : ""}</td>
      <td class="hide-sm">${sourceBadge(r.is_synthetic, r.source)}</td>
      <td><div class="actions">${actionsHtml(r)}</div></td>
    </tr>`;
  }

  function detailHtml(r) {
    const dl = [
      ["Müşteri", `<a href="musteri.html?kod=${encodeURIComponent(r.customer_code)}">${esc(r.customer_name)} (${esc(r.customer_code)})</a>`],
      ["E-posta", r.customer_email ? `<a href="mailto:${esc(r.customer_email)}">${esc(r.customer_email)}</a>` : "—"],
      ["Telefon", r.customer_phone ? `<a href="tel:${esc(r.customer_phone.replace(/\s/g, ""))}">${esc(r.customer_phone)}</a>` : "—"],
      ["Kanal", esc(LABELS.channel[r.channel] || r.channel)],
      ["Talep zamanı", esc(fmt.dateTime(r.created_at))],
      ["Son güncelleme", esc(fmt.dateTime(r.updated_at))],
      ["Sorumlu", esc(r.assignee || "—")],
      r.reservation_type === "etkinlik" ? ["Hatıra bardak", r.souvenir_mug ? "İstiyor" : "İstemiyor"] : null,
      ["Not", esc(r.notes || "—")]
    ].filter(Boolean);
    return `<tr class="detail-row" data-detail-for="${esc(r.id)}"><td colspan="9"><dl class="detail-grid">${dl.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <div class="eposta-kutu"><strong>Müşteriye giden e-postalar</strong><div data-eposta="${esc(r.code)}"></div>${!r.is_synthetic && ["onaylandi", "iptal"].includes(r.status) ? `<button type="button" class="btn btn-sm" data-yeniden="${esc(r.code)}">Durumu yeniden e-postala</button>` : ""}</div></td></tr>`;
  }

  let reqSeq = 0; // yalnızca en son isteğin cevabı ekrana basılır (yarış durumu)
  async function loadList() {
    const seq = ++reqSeq;
    const list = $("#list");
    const pager = $("#pager");
    state(list, "loading", "Rezervasyonlar yükleniyor…");
    pager.hidden = true;
    let q = base(sb.from("v_reservation_list").select("*", { count: "exact" }), true);
    if (f.durum) q = q.eq("status", f.durum);
    q = q.range(f.page * PAGE, f.page * PAGE + PAGE - 1);
    const { data, error, count } = await q;
    if (seq !== reqSeq) return;
    if (error) { state(list, "error", errText(error), loadList); return; }
    rows = data;
    if (!rows.length) {
      state(list, "empty", f.q || f.durum || f.tur || f.kaynak ? "Bu filtrelere uyan rezervasyon yok." : "Bu zaman aralığında rezervasyon yok.");
      return;
    }
    list.innerHTML = `<div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Kod</th><th scope="col">Müşteri</th><th scope="col">Tarih &amp; saat</th><th scope="col" class="num">Kişi</th><th scope="col" class="hide-sm">Tür</th><th scope="col" class="hide-sm">Kanal</th><th scope="col">Durum</th><th scope="col" class="hide-sm">Kaynak</th><th scope="col"><span class="sr-only">İşlemler</span></th></tr></thead>
      <tbody>${rows.map(rowHtml).join("")}</tbody></table></div>`;
    const from = f.page * PAGE + 1;
    const to = f.page * PAGE + rows.length;
    pager.hidden = false;
    pager.innerHTML = `<span>${fmt.num(from)}–${fmt.num(to)} / ${fmt.num(count ?? to)} rezervasyon · <span class="badge b-real">◆ Web · gerçek</span> satırları solda mor çizgiyle işaretli</span>
      <span><button type="button" class="btn btn-sm" id="prevBtn" ${f.page === 0 ? "disabled" : ""}>← Önceki</button>
      <button type="button" class="btn btn-sm" id="nextBtn" ${to >= (count ?? 0) ? "disabled" : ""}>Sonraki →</button></span>`;
    $("#prevBtn").onclick = () => { f.page--; loadList(); };
    $("#nextBtn").onclick = () => { f.page++; loadList(); };
  }

  async function changeStatus(id, to, btn) {
    const r = rows.find((x) => x.id === id);
    if (!r) return;
    const def = (NEXT[r.status] || []).find((a) => a[0] === to);
    let metin = "";
    if (Array.isArray(def?.[3])) {
      metin = await window.PPBildir.sebepSor({ baslik: def[3][0], ipucu: `${r.code} · ${r.customer_name}. ${def[3][1]}`, dugme: def[1] === "Reddet" ? "Reddet" : "İptal et" });
      if (metin === null) return;
    } else if (def?.[3] && !window.confirm(`${r.code} · ${r.customer_name}\n${def[3]}`)) return;
    const onceki = r.status;
    const tr = btn.closest("tr");
    $$("button", tr).forEach((b) => (b.disabled = true));
    const { data, error } = await sb.from("reservations").update({ status: to, assignee: admin.full_name }).eq("id", id).select("id,status,assignee,updated_at");
    if (error || !data?.length) {
      toast(`${r.code} güncellenemedi: ${errText(error) || "yetki yok ya da kayıt bulunamadı."}`, true);
      $$("button", tr).forEach((b) => (b.disabled = false));
      return;
    }
    Object.assign(r, data[0]);
    tr.outerHTML = rowHtml(r);
    const detail = $(`[data-detail-for="${CSS.escape(id)}"]`);
    if (detail) detail.remove();
    toast(`${r.code} → ${LABELS.resStatus[to][0]}`);
    if ((to === "onaylandi" && onceki === "beklemede") || to === "iptal") window.PPBildir.durum(r.code, { metin, onceki });
    loadTabs();
    refreshCounts();
  }

  function wire() {
    $("#q").value = f.q;
    $("#zaman").value = f.zaman;
    $("#tur").value = f.tur;
    $("#kaynak").value = f.kaynak;
    $("#sirala").value = f.sirala;
    let timer;
    $("#q").addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { f.q = $("#q").value.trim(); f.page = 0; syncUrl(); reload(); }, 300);
    });
    ["zaman", "tur", "kaynak", "sirala"].forEach((id) =>
      $("#" + id).addEventListener("change", () => { f[id] = $("#" + id).value; f.page = 0; syncUrl(); reload(); })
    );
    $("#refreshBtn").addEventListener("click", reload);
    $("#list").addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]");
      if (act) { changeStatus(act.dataset.id, act.dataset.act, act); return; }
      const yen = e.target.closest("[data-yeniden]");
      if (yen) {
        yen.disabled = true;
        window.PPBildir.durum(yen.dataset.yeniden, { zorla: true }).then(() => { yen.disabled = false; const el = $(`[data-eposta="${yen.dataset.yeniden}"]`); if (el) window.PPBildir.gecmis(el, yen.dataset.yeniden); });
        return;
      }
      const det = e.target.closest("[data-detail]");
      if (det) {
        const id = det.dataset.detail;
        const open = $(`[data-detail-for="${CSS.escape(id)}"]`);
        if (open) { open.remove(); det.setAttribute("aria-expanded", "false"); return; }
        const r = rows.find((x) => x.id === id);
        det.closest("tr").insertAdjacentHTML("afterend", detailHtml(r));
        det.setAttribute("aria-expanded", "true");
        window.PPBildir.gecmis($(`[data-eposta="${r.code}"]`), r.code);
      }
    });
  }

  function reload() {
    loadTabs().catch(() => {});
    loadList();
  }

  initPage("rezervasyon").then((ctx) => {
    admin = ctx.admin;
    wire();
    onNewRecord(() => { if (!$("#list .detail-row")) reload(); }); // yeni rezervasyon geldi: liste kendiliğinden tazelenir
    reload();
  }).catch(() => {});
})();
