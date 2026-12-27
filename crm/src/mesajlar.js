// Play ProBiz CRM — gelen mesajlar / destek kayıtları
(function () {
  "use strict";
  const { sb, CFG, esc, $, $$, fmt, LABELS, badge, prio, sourceBadge, state, errText, toast, initPage, refreshCounts, onNewRecord } = window.PP;
  const PAGE = 25;
  const params = new URLSearchParams(location.search);
  const f = {
    q: params.get("kod") || params.get("ara") || "",
    durum: params.has("durum") ? params.get("durum") : params.get("kod") ? "" : "acik",
    oncelik: params.get("oncelik") || "",
    tur: params.get("tur") || "",
    kaynak: params.get("kaynak") || "",
    sirala: params.get("sirala") === "eski" ? "eski" : "yeni",
    page: 0
  };
  const openCode = params.get("kod");
  let admin = null;
  let rows = [];
  let current = null;

  function syncUrl() {
    const p = new URLSearchParams();
    if (f.q) p.set("ara", f.q);
    if (f.durum !== "acik") p.set("durum", f.durum);
    if (f.oncelik) p.set("oncelik", f.oncelik);
    if (f.tur) p.set("tur", f.tur);
    if (f.kaynak) p.set("kaynak", f.kaynak);
    if (f.sirala === "eski") p.set("sirala", "eski");
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  function rowHtml(t) {
    return `<tr class="clickable ${t.is_synthetic ? "" : "is-real"}" data-id="${esc(t.id)}" tabindex="0" aria-label="${esc(t.code)} ayrıntısını aç">
      <td><span class="code">${esc(t.code)}</span><span class="sub">${esc(fmt.ago(t.created_at))}</span></td>
      <td>${esc(t.customer_name)}<span class="sub">${esc(t.customer_email || t.customer_phone || "")}</span></td>
      <td>${esc(LABELS.ticketType[t.ticket_type] || t.ticket_type)} · ${esc(LABELS.category[t.category] || t.category)}<span class="sub">${esc((t.message || "").slice(0, 70))}${(t.message || "").length > 70 ? "…" : ""}</span></td>
      <td>${prio(t.priority)}</td>
      <td>${badge("ticketStatus", t.status)}</td>
      <td class="hide-sm">${esc(t.assignee || "—")}</td>
      <td class="hide-sm">${sourceBadge(t.is_synthetic, t.source)}</td>
    </tr>`;
  }

  let reqSeq = 0; // yalnızca en son isteğin cevabı ekrana basılır (yarış durumu)
  async function loadList() {
    const seq = ++reqSeq;
    const list = $("#list");
    const pager = $("#pager");
    state(list, "loading", "Mesajlar yükleniyor…");
    pager.hidden = true;
    let q = sb.from("v_ticket_list").select("*", { count: "exact" });
    if (f.durum === "acik") q = q.in("status", ["yeni", "islemde"]);
    else if (f.durum) q = q.eq("status", f.durum);
    if (f.oncelik) q = q.eq("priority", f.oncelik);
    if (f.tur) q = q.eq("ticket_type", f.tur);
    if (f.kaynak === "gercek") q = q.eq("is_synthetic", false);
    if (f.kaynak === "sentetik") q = q.eq("is_synthetic", true);
    const s = f.q.replace(/[,()*%\\]/g, " ").trim();
    if (s) q = q.or(["code", "customer_name", "customer_email", "subject", "message", "customer_code"].map((c) => `${c}.ilike.*${s}*`).join(","));
    const eski = f.sirala === "eski"; // varsayılan: son gelen en üstte
    q = q.order("created_at", { ascending: eski }).order("code", { ascending: eski }).range(f.page * PAGE, f.page * PAGE + PAGE - 1);
    const { data, error, count } = await q;
    if (seq !== reqSeq) return;
    if (error) { state(list, "error", errText(error), loadList); return; }
    rows = data;
    if (!rows.length) {
      state(list, "empty", f.durum === "acik" && !s && !f.oncelik && !f.tur && !f.kaynak ? "Açık mesaj yok — hepsi yanıtlanmış. 🎉" : "Bu filtrelere uyan mesaj yok.");
      return;
    }
    list.innerHTML = `<div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Kod</th><th scope="col">Müşteri</th><th scope="col">Tür · konu</th><th scope="col">Öncelik</th><th scope="col">Durum</th><th scope="col" class="hide-sm">Sorumlu</th><th scope="col" class="hide-sm">Kaynak</th></tr></thead>
      <tbody>${rows.map(rowHtml).join("")}</tbody></table></div>`;
    const from = f.page * PAGE + 1;
    const to = f.page * PAGE + rows.length;
    pager.hidden = false;
    pager.innerHTML = `<span>${fmt.num(from)}–${fmt.num(to)} / ${fmt.num(count ?? to)} mesaj</span>
      <span><button type="button" class="btn btn-sm" id="prevBtn" ${f.page === 0 ? "disabled" : ""}>← Önceki</button>
      <button type="button" class="btn btn-sm" id="nextBtn" ${to >= (count ?? 0) ? "disabled" : ""}>Sonraki →</button></span>`;
    $("#prevBtn").onclick = () => { f.page--; loadList(); };
    $("#nextBtn").onclick = () => { f.page++; loadList(); };
    if (openCode && !current) {
      const t = rows.find((x) => x.code === openCode);
      if (t) openDrawer(t);
    }
  }

  // ------------------------------------------------------------- yan panel
  const ACT = { olusturuldu: "Kayıt oluşturuldu", durum: "Durum", atama: "Sorumlu", oncelik: "Öncelik", not: "İç not", yanit: "Yanıt" };
  const valLabel = (type, v) => {
    if (v == null) return "—";
    if (type === "durum" || type === "olusturuldu") return LABELS.ticketStatus[v]?.[0] || v;
    if (type === "oncelik") return LABELS.priority[v]?.[0] || v;
    return v;
  };

  async function loadTimeline(t) {
    const el = $("#dTimeline");
    state(el, "loading");
    const { data, error } = await sb.from("ticket_activities").select("id,at,activity_type,from_value,to_value,note,actor").eq("ticket_id", t.id).order("at", { ascending: true });
    if (error) { state(el, "error", errText(error), () => loadTimeline(t)); return; }
    if (!data.length) { state(el, "empty", "Henüz işlem yok."); return; }
    el.innerHTML = `<ol class="timeline">${data
      .map((a) => `<li><strong>${esc(ACT[a.activity_type] || a.activity_type)}</strong>${a.activity_type === "not" || a.activity_type === "yanit" ? "" : a.activity_type === "olusturuldu" ? ` · ${esc(valLabel("durum", a.to_value))}` : `: ${esc(valLabel(a.activity_type, a.from_value))} → ${esc(valLabel(a.activity_type, a.to_value))}`}
        ${a.note ? `<div>${esc(a.note)}</div>` : ""}
        <div class="when">${esc(fmt.dateTime(a.at))} · ${esc(a.actor || "sistem")}</div></li>`)
      .join("")}</ol>`;
  }

  function openDrawer(t) {
    current = t;
    const team = Array.from(new Set([...(CFG.TEAM || []), admin.full_name, t.assignee].filter(Boolean)));
    $("#dTitle").textContent = `${t.code} · ${LABELS.ticketType[t.ticket_type] || t.ticket_type}`;
    $("#dBadges").innerHTML = `${badge("ticketStatus", t.status)} ${sourceBadge(t.is_synthetic, t.source)} <span class="hint">${esc(fmt.dateTime(t.created_at))} · ${esc(LABELS.channel[t.channel] || t.channel)}</span>`;
    const replySubject = encodeURIComponent(`Play ProBiz — ${t.code} hakkında`);
    $("#dBody").innerHTML = `
      <section>
        <h3>Mesaj</h3>
        <div class="message-box">${esc(t.message)}</div>
        <p class="hint">Konu: ${esc(t.subject || "—")} · Kategori: ${esc(LABELS.category[t.category] || t.category)}${t.order_code ? ` · İlgili sipariş: <strong>${esc(t.order_code)}</strong>` : ""}</p>
      </section>
      <section>
        <h3>Müşteri</h3>
        <p><a href="musteri.html?kod=${encodeURIComponent(t.customer_code)}"><strong>${esc(t.customer_name)}</strong> (${esc(t.customer_code)}) — 360° profil →</a><br>
        ${t.customer_email ? `<a href="mailto:${esc(t.customer_email)}?subject=${replySubject}">✉️ ${esc(t.customer_email)}</a><br>` : ""}
        ${t.customer_phone ? `<a href="tel:${esc(t.customer_phone.replace(/\s/g, ""))}">📞 ${esc(t.customer_phone)}</a>` : ""}</p>
      </section>
      <section>
        <h3>Müşteriye yanıt</h3>
        ${t.is_synthetic ? '<p class="hint">Sentetik kayıt: taslak yazılabilir, e-posta gönderilmez.</p>' : ""}
        <div class="ai-kutu">
          <div><strong><span aria-hidden="true">🍪</span> Taslağı analist yazsın</strong><p class="hint">Mesajın duygusunu okur, cevap önerir. Siz düzenlersiniz.</p></div>
          <button type="button" class="btn btn-sm" id="aiYanit">Taslak yaz</button>
          <div class="full" id="aiSonuc" role="status"></div>
        </div>
        <form id="yForm" novalidate>
          <label class="sr-only" for="aiMetin">Müşteriye yanıt</label>
          <textarea id="aiMetin" rows="7" maxlength="3000" placeholder="Yanıtınızı yazın; müşterinin e-postasına aynen gider." aria-describedby="yErr"></textarea>
          <p class="field-error" id="yErr" hidden></p>
          <label class="secim"><input type="checkbox" id="yCozuldu" checked> Gönderince çözüldü olarak işaretle</label>
          <div class="ai-alt"><button type="submit" class="btn btn-primary" id="yGonder"${t.is_synthetic ? " disabled" : ""}>✉️ E-postayla gönder</button><button type="button" class="btn" id="aiKopya">Kopyala</button></div>
        </form>
        <div class="eposta-kutu"><strong>Giden e-postalar</strong><div id="yGecmis"></div></div>
      </section>
      <section>
        <h3>Durum ve sorumlu</h3>
        <form id="tForm" class="form-grid" novalidate>
          <div class="field"><label for="tStatus">Durum</label>
            <select id="tStatus">${Object.entries(LABELS.ticketStatus).map(([k, v]) => `<option value="${k}" ${k === t.status ? "selected" : ""}>${esc(v[0])}</option>`).join("")}</select></div>
          <div class="field"><label for="tPriority">Öncelik</label>
            <select id="tPriority">${Object.entries(LABELS.priority).map(([k, v]) => `<option value="${k}" ${k === t.priority ? "selected" : ""}>${esc(v[0])}</option>`).join("")}</select></div>
          <div class="field full"><label for="tAssignee">Sorumlu</label>
            <select id="tAssignee"><option value="">— Atanmadı —</option>${team.map((n) => `<option ${n === t.assignee ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></div>
          <div class="field full"><label for="tNote">Çözüm notu <span class="hint">(Çözüldü / Kapandı için zorunlu)</span></label>
            <textarea id="tNote" maxlength="1000" aria-describedby="tNoteErr">${esc(t.resolution_note || "")}</textarea>
            <p class="field-error" id="tNoteErr" hidden></p></div>
          <div class="full"><button type="submit" class="btn btn-primary" id="tSave">Kaydet</button></div>
        </form>
      </section>
      <section>
        <h3>İç not ekle</h3>
        <form id="nForm" novalidate>
          <div class="field"><label for="nText" class="sr-only">İç not</label>
            <textarea id="nText" maxlength="1000" placeholder="Ör. Müşteri arandı, yarın tekrar dönülecek." aria-describedby="nErr"></textarea>
            <p class="field-error" id="nErr" hidden></p></div>
          <button type="submit" class="btn" id="nSave" style="margin-top:8px">Notu ekle</button>
        </form>
      </section>
      <section>
        <h3>İşlem geçmişi</h3>
        <div id="dTimeline"></div>
      </section>`;
    $("#aiYanit").addEventListener("click", () => taslakYaz(t));
    $("#yForm").addEventListener("submit", (e) => { e.preventDefault(); yanitGonder(t); });
    $("#aiKopya").addEventListener("click", () => window.PPZeka.kopyala($("#aiMetin").value));
    window.PPBildir.gecmis($("#yGecmis"), t.code);
    $("#tForm").addEventListener("submit", saveTicket);
    $("#nForm").addEventListener("submit", addNote);
    const dlg = $("#drawer");
    if (!dlg.open) dlg.showModal();
    loadTimeline(t);
  }

  async function taslakYaz(t) {
    const b = $("#aiYanit"), el = $("#aiSonuc");
    b.disabled = true; b.textContent = "Yazıyor…";
    try {
      const c = await window.PPZeka.sor("yanit", { mesaj: t.message, konu: t.subject || "", tur: LABELS.ticketType[t.ticket_type] || t.ticket_type });
      if (current !== t) return;
      const d = { olumlu: ["b-ok", "☺"], "nötr": ["b-muted", "•"], olumsuz: ["b-bad", "☹"] }[c.duygu];
      el.innerHTML = `<p><span class="badge ${d[0]}"><span class="ic" aria-hidden="true">${d[1]}</span>${esc(c.duygu)}</span> ${esc(c.ozet)}</p>`;
      $("#aiMetin").value = c.yanit;
    } catch (e) { if (current === t) el.innerHTML = `<p class="field-error">${esc(e.message)}</p>`; }
    if (current === t) { b.disabled = false; b.textContent = "Yeniden yaz"; }
  }

  async function yanitGonder(t) {
    const metin = $("#aiMetin").value.trim(), err = $("#yErr"), b = $("#yGonder");
    const sorun = metin.length < 5 ? "Yanıtınızı yazın." : /\[[^\]]+\]/.test(metin) ? "Köşeli parantezli yerleri doldurun ya da silin; e-posta aynen gidecek." : "";
    err.textContent = sorun;
    err.hidden = !sorun;
    if (sorun) { $("#aiMetin").focus(); return; }
    const coz = $("#yCozuldu").checked;
    b.disabled = true; b.textContent = "Gönderiliyor…";
    try {
      const c = await window.PPBildir.yanit(t.code, metin);
      if (!c.gonderildi) throw new Error(c.neden === "adres-yok" ? "Müşterinin e-postası yok; telefonla dönün." : "Bu kayda e-posta gönderilmez.");
      toast(`✉️ Yanıt ${c.adres} adresine gönderildi.`);
      t.status = c.durum;
      if (coz && !["cozuldu", "kapandi"].includes(t.status)) {
        const r = await sb.from("tickets").update({ status: "cozuldu", resolution_note: t.resolution_note || "E-postayla yanıtlandı.", assignee: t.assignee || admin.full_name }).eq("id", t.id).select("id,status,assignee,resolution_note,resolved_at,first_response_at,updated_at");
        if (r.error || !r.data?.length) toast("Yanıt gitti ama durum kaydedilemedi: " + errText(r.error), true); else Object.assign(t, r.data[0]);
      }
      const tr = $(`#list tr[data-id="${CSS.escape(t.id)}"]`);
      if (tr) tr.outerHTML = rowHtml(t);
      if (current === t) openDrawer(t);
      refreshCounts();
    } catch (e) {
      if (current === t) { err.textContent = "Gönderilemedi: " + e.message; err.hidden = false; b.disabled = false; b.textContent = "✉️ E-postayla gönder"; } else toast(e.message, true);
    }
  }

  async function saveTicket(e) {
    e.preventDefault();
    const t = current;
    const status = $("#tStatus").value;
    const priority = $("#tPriority").value;
    const assignee = $("#tAssignee").value || null;
    const note = $("#tNote").value.trim();
    const err = $("#tNoteErr");
    const closing = status === "cozuldu" || status === "kapandi";
    if (closing && note.length < 5) {
      err.textContent = "Mesajı çözüldü/kapandı olarak işaretlemek için kısa bir çözüm notu yazın.";
      err.hidden = false;
      $("#tNote").setAttribute("aria-invalid", "true");
      $("#tNote").focus();
      return;
    }
    err.hidden = true;
    $("#tNote").setAttribute("aria-invalid", "false");
    const patch = {};
    if (status !== t.status) patch.status = status;
    if (priority !== t.priority) patch.priority = priority;
    if (assignee !== (t.assignee || null)) patch.assignee = assignee;
    if ((note || null) !== (t.resolution_note || null)) patch.resolution_note = note || null;
    if (!patch.assignee && !t.assignee && status === "islemde") patch.assignee = admin.full_name; // işleme alan kişi sorumlu olur
    if (!Object.keys(patch).length) { toast("Değişiklik yok."); return; }
    $("#tSave").disabled = true;
    const { data, error } = await sb.from("tickets").update(patch).eq("id", t.id).select("id,status,priority,assignee,resolution_note,resolved_at,first_response_at,updated_at");
    $("#tSave").disabled = false;
    if (error || !data?.length) { toast(`${t.code} kaydedilemedi: ${errText(error) || "yetki yok ya da kayıt bulunamadı."}`, true); return; }
    Object.assign(t, data[0]);
    toast(`${t.code} kaydedildi.`);
    if (patch.status === "cozuldu") window.PPBildir.durum(t.code); // yanıt gönderilmişse sunucu ikinci e-postayı atmaz
    openDrawer(t);
    const tr = $(`#list tr[data-id="${CSS.escape(t.id)}"]`);
    if (tr) tr.outerHTML = rowHtml(t);
    refreshCounts();
  }

  async function addNote(e) {
    e.preventDefault();
    const t = current;
    const text = $("#nText").value.trim();
    const err = $("#nErr");
    if (text.length < 3) { err.textContent = "Not en az 3 karakter olmalı."; err.hidden = false; $("#nText").focus(); return; }
    err.hidden = true;
    $("#nSave").disabled = true;
    const { error } = await sb.from("ticket_activities").insert({ ticket_id: t.id, activity_type: "not", note: text, actor: admin.full_name });
    $("#nSave").disabled = false;
    if (error) { toast("Not eklenemedi: " + errText(error), true); return; }
    $("#nText").value = "";
    toast("Not eklendi.");
    loadTimeline(t);
  }

  function wire() {
    $("#q").value = f.q;
    $("#durum").value = f.durum;
    $("#oncelik").value = f.oncelik;
    $("#tur").value = f.tur;
    $("#kaynak").value = f.kaynak;
    $("#sirala").value = f.sirala;
    let timer;
    $("#q").addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { f.q = $("#q").value.trim(); f.page = 0; syncUrl(); loadList(); }, 300);
    });
    ["durum", "oncelik", "tur", "kaynak", "sirala"].forEach((id) =>
      $("#" + id).addEventListener("change", () => { f[id] = $("#" + id).value; f.page = 0; syncUrl(); loadList(); })
    );
    $("#refreshBtn").addEventListener("click", loadList);
    const openRow = (tr) => { const t = rows.find((x) => x.id === tr.dataset.id); if (t) openDrawer(t); };
    $("#list").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-id]"); if (tr) openRow(tr); });
    $("#list").addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr[data-id]")) { e.preventDefault(); openRow(e.target); } });
    const dlg = $("#drawer");
    $("#dClose").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => {
      const id = current?.id;
      current = null;
      if (id) $(`#list tr[data-id="${CSS.escape(id)}"]`)?.focus();
    });
  }

  initPage("mesaj").then((ctx) => {
    admin = ctx.admin;
    wire();
    onNewRecord(() => { if (!$("dialog[open]")) loadList(); }); // yeni mesaj geldi: liste kendiliğinden tazelenir
    loadList();
  }).catch(() => {});
})();
