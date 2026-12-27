// Play ProBiz CRM — Club üyeleri: sitedeki üye kartı ve profil fotoğrafı.
// Yalnızca ekip yöneticisi görür; demo hesabına veritabanı da satır vermez (is_crm_owner, 12_uyeler.sql).
(function () {
  "use strict";
  const { sb, esc, $, $$, fmt, state, errText, initPage, onNewRecord } = window.PP;
  const PAGE = 12;
  // Seviyeler sitedeki computeTierJS ile aynıdır: [anahtar, ad, simge, en az, üst sınır]
  const SEVIYE = [["mor", "Mor Başlangıç", "🎲", 0, 200], ["neon", "Neon Stratejist", "⚡", 200, 450], ["efsane", "ProBiz Efsane", "👑", 450, null]];
  const TEMA = { purple: "Mor Neon", gold: "Altın Kraliyet", cosmic: "Kozmik Pembe", cyber: "Zümrüt Siber" };
  const SIRA = { yeni: ["created_at", false], eski: ["created_at", true], puan: ["points", false], ad: ["full_name", true] };
  const f = { q: new URLSearchParams(location.search).get("ara") || "", seviye: "", page: 0 };
  let rows = [];

  const seviye = (p) => SEVIYE.find((s) => p >= s[3] && (s[4] === null || p < s[4])) || SEVIYE[0];
  const fotoMu = (v) => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v || "");
  const foto = (r) => (fotoMu(r.avatar) ? `<img src="${r.avatar}" alt="${esc(r.full_name)} profil fotoğrafı">` : `<span aria-hidden="true">${esc(r.avatar && r.avatar.length <= 8 ? r.avatar : seviye(r.points)[2])}</span>`);

  // Sitedeki Club üye kartının aynısı
  function kart(r) {
    const s = seviye(r.points);
    return `<div class="uye-kart tema-${TEMA[r.card_theme] ? r.card_theme : "purple"}">
      <div class="uk-ust"><img src="assets/logo.webp" alt="Play ProBiz" width="55" height="32"><span class="uk-seviye">${s[2]} ${esc(s[1])}</span></div>
      <div class="uk-orta"><div class="uk-foto">${foto(r)}</div>
        <div class="uk-kimlik"><small>CLUB ÜYE KARTI</small><b>${esc(r.member_code)}</b><span>🎲 Favori Oyun: ${esc(r.favorite_game)}</span></div></div>
      <div class="uk-alt"><div class="uk-sahip"><small>${esc(r.nickname || "ÜYE ADI")}</small><strong>${esc(r.full_name)}</strong><span>${esc(r.email)}</span>${r.bio ? `<em>“${esc(r.bio)}”</em>` : ""}</div>
        <div class="uk-puan"><small>CLUB PUANI</small><b>${fmt.num(r.points)} P</b></div></div>
    </div>`;
  }

  function base(secim, opt) {
    let q = sb.from("members").select(secim, opt);
    const s = f.q.replace(/[,()*%\\]/g, " ").trim();
    if (s) q = q.or(["full_name", "nickname", "email", "member_code"].map((c) => `${c}.ilike.*${s}*`).join(","));
    return q;
  }
  const araligi = (q, s) => (s[4] === null ? q.gte("points", s[3]) : q.gte("points", s[3]).lt("points", s[4]));

  async function loadTabs() {
    const say = () => base("id", { count: "exact", head: true });
    const c = await Promise.all([say(), ...SEVIYE.map((s) => araligi(say(), s))]);
    $("#tabs").innerHTML = [["", "Tümü"], ...SEVIYE.map((s) => [s[0], `${s[2]} ${s[1]}`])]
      .map(([k, ad], i) => `<button type="button" data-s="${k}" aria-pressed="${f.seviye === k}">${esc(ad)}${c[i].count == null ? "" : ` (${fmt.num(c[i].count)})`}</button>`).join("");
    $$("#tabs button").forEach((b) => b.addEventListener("click", () => { f.seviye = b.dataset.s; f.page = 0; reload(); }));
  }

  let seq = 0;
  async function loadList(sessiz) {
    const n = ++seq, list = $("#list"), pager = $("#pager");
    if (!sessiz) { state(list, "loading", "Üyeler yükleniyor…"); pager.hidden = true; }
    let q = base("id,member_code,full_name,email,nickname,favorite_game,card_theme,bio,avatar,points,created_at,updated_at", { count: "exact" });
    const s = SEVIYE.find((x) => x[0] === f.seviye);
    if (s) q = araligi(q, s);
    const [kolon, artan] = SIRA[$("#sirala").value];
    const { data, error, count } = await q.order(kolon, { ascending: artan }).order("id").range(f.page * PAGE, f.page * PAGE + PAGE - 1);
    if (n !== seq) return;
    if (error) {
      const yok = /PGRST205|42P01/.test(error.code || "");
      state(list, "error", yok ? "Üye tablosu henüz kurulmamış. Supabase → SQL Editor'da database/12_uyeler.sql dosyasını bir kez çalıştırın." : errText(error), () => loadList());
      return;
    }
    rows = data;
    if (!rows.length) {
      pager.hidden = true;
      state(list, "empty", f.q || f.seviye ? "Bu filtreye uyan üye yok." : "Henüz üye yok. Siteye üye olanlar burada görünür. Daha önce üye olanlar, sitede profilini bir kez kaydedince listeye düşer.");
      return;
    }
    list.innerHTML = `<div class="uye-grid">${rows.map((r) => `<button type="button" class="uye-ac" data-id="${esc(r.id)}" aria-label="${esc(r.full_name)} profilini aç">${kart(r)}<span class="uye-tarih">Üyelik: ${esc(fmt.dateTime(r.created_at))} (${esc(fmt.ago(r.created_at))})</span></button>`).join("")}</div>`;
    const son = f.page * PAGE + rows.length;
    pager.hidden = false;
    pager.innerHTML = `<span>${fmt.num(f.page * PAGE + 1)}–${fmt.num(son)} / ${fmt.num(count ?? son)} üye</span>
      <span><button type="button" class="btn btn-sm" id="prevBtn" ${f.page === 0 ? "disabled" : ""}>← Önceki</button>
      <button type="button" class="btn btn-sm" id="nextBtn" ${son >= (count ?? 0) ? "disabled" : ""}>Sonraki →</button></span>`;
    $("#prevBtn").onclick = () => { f.page--; loadList(); };
    $("#nextBtn").onclick = () => { f.page++; loadList(); };
  }

  function ac(id) {
    const r = rows.find((x) => x.id === id);
    if (!r) return;
    const satir = (ad, v) => `<div><dt>${esc(ad)}</dt><dd>${esc(v)}</dd></div>`;
    $("#uyeBody").innerHTML = `<div class="uye-bas"><div class="uye-buyuk-foto">${foto(r)}</div><div><h2 id="uyeAd">${esc(r.full_name)}</h2><p class="hint">${esc(r.nickname ? r.nickname + " · " : "")}${esc(r.email)}</p></div></div>
      ${kart(r)}
      <dl class="uye-bilgi">${satir("Seviye", seviye(r.points)[1])}${satir("Puan", fmt.num(r.points) + " P")}${satir("Favori oyun", r.favorite_game)}${satir("Kart teması", TEMA[r.card_theme] || r.card_theme)}${satir("Üyelik", fmt.dateTime(r.created_at))}${satir("Son güncelleme", fmt.dateTime(r.updated_at))}${satir("Motto", r.bio || "—")}${satir("Profil fotoğrafı", fotoMu(r.avatar) ? "Yüklemiş" : r.avatar ? "Emoji seçmiş" : "Eklememiş")}</dl>
      <p><a href="musteriler.html?ara=${encodeURIComponent(r.email)}">Müşteri kayıtlarında ara →</a></p>`;
    $("#uyeDialog").showModal();
  }

  function reload(sessiz) { loadTabs().catch(() => {}); loadList(sessiz === true).catch((e) => state($("#list"), "error", errText(e), () => loadList())); }

  initPage("uye").then(({ admin }) => {
    if (!admin.sahip) {
      $("#toolbar").hidden = true;
      $("#refreshBtn").hidden = true;
      state($("#list"), "empty", "Bu sayfa yalnızca yönetici hesabına açık. Üyelerin fotoğrafları ve bilgileri kişisel veri olduğu için demo ve personel hesaplarında gösterilmez.");
      return;
    }
    $("#q").value = f.q;
    let t;
    $("#q").addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { f.q = $("#q").value.trim(); f.page = 0; reload(); }, 300); });
    $("#sirala").addEventListener("change", () => { f.page = 0; reload(); });
    $("#refreshBtn").addEventListener("click", () => reload());
    $("#uyeKapat").addEventListener("click", () => $("#uyeDialog").close());
    $("#list").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) ac(b.dataset.id); });
    onNewRecord(() => { if (!$("dialog[open]")) reload(true); });
    reload();
  }).catch(() => {});
})();
