// Play ProBiz CRM — ortak çekirdek
// Supabase istemcisi, yönetici kontrolü, sol menü, biçimlendirme, durum ekranları, bildirim.
(function () {
  "use strict";
  const CFG = window.PP_CONFIG || {};
  const TZ = "Europe/Istanbul";

  // ---------------------------------------------------------------- yardımcılar
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const nfTL = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });
  const nfTL2 = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nfNum = new Intl.NumberFormat("tr-TR");
  const nfPct = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
  const dfDate = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });
  const dfDateShort = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, day: "numeric", month: "short" });
  const dfTime = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
  const dfWeekday = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, weekday: "short" });
  const dfIso = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });

  const fmt = {
    tl: (kurus) => nfTL.format(Math.round(Number(kurus || 0) / 100)),
    tl2: (kurus) => nfTL2.format(Number(kurus || 0) / 100),
    num: (n) => nfNum.format(Number(n || 0)),
    pct: (n) => "%" + nfPct.format(Number(n || 0)),
    date: (v) => (v ? dfDate.format(new Date(v)) : "—"),
    dateShort: (v) => (v ? dfDateShort.format(new Date(v)) : "—"),
    time: (v) => (v ? dfTime.format(new Date(v)) : "—"),
    dateTime: (v) => (v ? `${dfDate.format(new Date(v))} ${dfTime.format(new Date(v))}` : "—"),
    weekday: (v) => (v ? dfWeekday.format(new Date(v)) : ""),
    isoDay: (d = new Date()) => dfIso.format(d), // İstanbul'a göre YYYY-MM-DD
    day: (d) => (d ? dfDate.format(new Date(String(d).slice(0, 10) + "T12:00:00+03:00")) : "—"), // yalnızca tarih ("YYYY-MM-DD") alanları
    ago: (v) => {
      if (!v) return "—";
      const s = (Date.now() - new Date(v).getTime()) / 1000;
      if (s < 0) return "az sonra";
      if (s < 60) return "az önce";
      if (s < 3600) return `${Math.floor(s / 60)} dk önce`;
      if (s < 86400) return `${Math.floor(s / 3600)} sa önce`;
      if (s < 86400 * 30) return `${Math.floor(s / 86400)} gün önce`;
      return dfDate.format(new Date(v));
    }
  };
  // İstanbul günü için "YYYY-MM-DD" üzerinde gün ekleme
  const addDays = (iso, n) => {
    const [y, m, d] = iso.split("-").map(Number);
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return t.toISOString().slice(0, 10);
  };
  // İstanbul gününün başlangıcı (UTC ISO), PostgREST filtreleri için. Türkiye sabit UTC+3.
  const dayStartUtc = (iso) => new Date(`${iso}T00:00:00+03:00`).toISOString();

  // ---------------------------------------------------------------- etiketler
  const LABELS = {
    resStatus: {
      beklemede: ["Beklemede", "b-warn", "⏳"],
      onaylandi: ["Onaylandı", "b-info", "✓"],
      geldi: ["Geldi", "b-ok", "✔✔"],
      gelmedi: ["Gelmedi", "b-bad", "✕"],
      iptal: ["İptal", "b-muted", "⊘"]
    },
    ticketStatus: {
      yeni: ["Yeni", "b-brand", "●"],
      islemde: ["İşlemde", "b-warn", "…"],
      cozuldu: ["Çözüldü", "b-ok", "✓"],
      kapandi: ["Kapandı", "b-muted", "■"]
    },
    mugStatus: {
      alindi: ["Tasarım alındı", "b-brand", "●"],
      hazirlandi: ["Bardak hazırlandı", "b-ok", "✓"],
      hazirlanamadi: ["Bardak hazırlanamadı", "b-bad", "✕"],
      iptal: ["İptal", "b-muted", "⊘"]
    },
    universe: {
      original: "Orijinal (temasız)", hogwarts: "Büyücü Okulu", monopoly: "Monopoly", uno: "UNO Neon",
      catan: "Catan", space: "Uzay / Among Us", dnd: "D&D"
    },
    cupColor: { "matte-black": "Siyah mat", "kraft-white": "Kraft / beyaz", "neon-purple": "Mor neon" },
    lidColor: { black: "Siyah kapak", white: "Beyaz kapak" },
    printStyle: { classic: "Klasik", framed: "Çerçeveli", minimal: "Minimal" },
    priority: { yuksek: ["Yüksek", "▲"], orta: ["Orta", "■"], dusuk: ["Düşük", "▽"] },
    ticketType: { soru: "Soru", talep: "Talep", oneri: "Öneri", sikayet: "Şikâyet", tesekkur: "Teşekkür", "is-birligi": "İş birliği" },
    category: {
      genel: "Genel", rezervasyon: "Rezervasyon", etkinlik: "Etkinlik", "menu-lezzet": "Menü & lezzet",
      servis: "Servis", oyun: "Oyun", "fiyat-odeme": "Fiyat & ödeme", diger: "Diğer"
    },
    resType: { masa: "Masa", etkinlik: "Etkinlik" },
    channel: {
      "web-sitesi": "Web sitesi", telefon: "Telefon", whatsapp: "WhatsApp", yerinde: "Yerinde", "ai-asistan": "AI asistan",
      "mobil-uygulama": "Mobil uygulama", "web-formu": "Web formu", instagram: "Instagram", "e-posta": "E-posta", sms: "SMS",
      tavsiye: "Tavsiye", "universite-toplulugu": "Üniversite topluluğu", salon: "Salon"
    },
    category2: { "konsept-tatli": "Konsept tatlı", "sicak-icecek": "Sıcak içecek", "soguk-icecek": "Soğuk içecek", magaza: "Mağaza" }
  };
  const badge = (map, key) => {
    const v = LABELS[map][key];
    if (!v) return `<span class="badge b-muted">${esc(key)}</span>`;
    return `<span class="badge ${v[1]}"><span class="ic" aria-hidden="true">${v[2]}</span>${esc(v[0])}</span>`;
  };
  const prio = (p) => {
    const v = LABELS.priority[p] || [p, ""];
    return `<span class="prio-${esc(p)}"><span aria-hidden="true">${v[1]}</span> ${esc(v[0])}</span>`;
  };
  const sourceBadge = (isSynthetic, source) =>
    isSynthetic
      ? `<span class="badge b-synth" title="Sabit seed ile üretilmiş sentetik kayıt">Sentetik</span>`
      : `<span class="badge b-real" title="Gerçek kayıt (${esc(source || "web")})"><span class="ic" aria-hidden="true">◆</span>${source === "web" ? "Web · gerçek" : "Gerçek"}</span>`;

  // ---------------------------------------------------------------- durum ekranları
  const state = (el, type, message, retry) => {
    if (!el) return;
    if (type === "loading") {
      el.innerHTML = `<div class="state" role="status"><div class="spinner" aria-hidden="true"></div><span>${esc(message || "Yükleniyor…")}</span></div>`;
    } else if (type === "empty") {
      el.innerHTML = `<div class="state"><span class="ic" aria-hidden="true">🗂️</span><strong>${esc(message || "Kayıt bulunamadı.")}</strong></div>`;
    } else {
      el.innerHTML = `<div class="state error" role="alert"><span class="ic" aria-hidden="true">⚠️</span><strong>Veri yüklenemedi.</strong><span>${esc(message || "")}</span>${retry ? '<button type="button" class="btn btn-sm" data-retry>Tekrar dene</button>' : ""}</div>`;
      if (retry) el.querySelector("[data-retry]").addEventListener("click", retry);
    }
  };
  const errText = (error) => {
    if (!error) return "";
    const msg = error.message || String(error);
    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) return "Sunucuya ulaşılamıyor. İnternet bağlantınızı kontrol edin.";
    if (/JWT|session|yönetici|42501|permission/i.test(msg + (error.code || ""))) return "Oturumunuzun süresi dolmuş ya da yetkiniz yok. Lütfen yeniden giriş yapın.";
    return msg;
  };

  // ---------------------------------------------------------------- bildirim
  const toast = (msg, isError = false, href = "") => {
    let host = $(".toast-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "toast-host";
      host.setAttribute("role", "status");
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    const t = document.createElement("div");
    t.className = "toast" + (isError ? " error" : "");
    t.textContent = msg;
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = "Aç →";
      t.append(" ", a);
    }
    host.appendChild(t);
    setTimeout(() => t.remove(), isError || href ? 7000 : 4000);
  };

  // ---------------------------------------------------------------- Supabase
  const configured = !!(CFG.SUPABASE_URL && CFG.SUPABASE_PUBLISHABLE_KEY && !/BURAYA/.test(CFG.SUPABASE_PUBLISHABLE_KEY));
  let sb = null;
  if (configured && window.supabase?.createClient) {
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: "playprobiz-crm-auth" }
    });
  }

  async function getAdmin(session) {
    const { data, error } = await sb.from("crm_admins").select("full_name,role").eq("user_id", session.user.id).maybeSingle();
    if (error) throw error;
    // Ekip yöneticisi: Club üyelerini görebilir. Asıl engel veritabanındaki is_crm_owner() kuralıdır; burası yalnızca menü için.
    if (data) data.sahip = data.role === "yonetici" && String(session.user.email || "").toLowerCase() !== "demo@playprobiz.com";
    return data; // null → yönetici değil
  }

  // ---------------------------------------------------------------- menü
  const ICONS = {
    panel: '<path d="M3 13h8V3H3zM13 21h8v-8h-8zM13 3v6h8V3zM3 21h8v-4H3z"/>',
    rezervasyon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 15h3"/>',
    bardak: '<path d="M5 7h14M6.5 7 8 21h8l1.5-14M7 7l1-4h8l1 4M7.3 13h9.4"/>',
    mesaj: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    musteri: '<circle cx="9" cy="8" r="4"/><path d="M1 21v-1a7 7 0 0 1 14 0v1M17 11a4 4 0 0 0 0-8M23 21v-1a6 6 0 0 0-4-5.6"/>',
    uye: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="11" r="2.2"/><path d="M4.8 16a3.4 3.4 0 0 1 6.4 0M14 10h5M14 14h3.5"/>',
    kampanya: '<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',
    salon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="2"/><circle cx="15.5" cy="8.5" r="2"/><path d="M6.5 14h11v3.5h-11z"/>',
    tahmin: '<path d="M3 17l5-5 3 3 4-5"/><path d="M15 10l2-2.5M18.5 5.5L21 3"/><path d="M3 21h18"/>',
    analiz: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>',
    site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  const NAV = [
    { id: "panel", href: "index.html", label: "Yönetici paneli" },
    { id: "rezervasyon", href: "rezervasyonlar.html", label: "Rezervasyonlar", badge: "pending" },
    { id: "salon", href: "salon.html", label: "Canlı salon" },
    { id: "bardak", href: "bardaklar.html", label: "Bardak siparişleri", badge: "mugs" },
    { id: "mesaj", href: "mesajlar.html", label: "Gelen mesajlar", badge: "tickets" },
    { id: "musteri", href: "musteriler.html", label: "Müşteriler" },
    { id: "uye", href: "uyeler.html", label: "Club üyeleri", sahip: true },   // yalnızca ekip yöneticisi
    { id: "kampanya", href: "kampanyalar.html", label: "Kampanyalar" },
    { id: "analiz", href: "analiz.html", label: "Analitik (RFM · kohort)" },
    { id: "tahmin", href: "tahmin.html", label: "Tahmin ve fırsatlar" }
  ];
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

  function renderShell(active, admin) {
    if (!admin?.sahip) NAV.splice(0, NAV.length, ...NAV.filter((n) => !n.sahip));   // Ctrl+K araması da aynı listeyi kullanır
    const side = $("#sidebar");
    if (!side) return;
    side.innerHTML = `
      <a class="sidebar-brand" href="index.html" aria-label="Play ProBiz CRM ana sayfa">
        <img src="assets/logo.webp" alt="" width="92" height="53">
        <span>CRM<small>Yönetim paneli</small></span>
      </a>
      <button type="button" class="komut-ac" data-komut><span aria-hidden="true">⌕</span> Hızlı ara <kbd>Ctrl K</kbd></button>
      <button type="button" class="komut-ac analist-menu" data-analist="" aria-haspopup="dialog"><span aria-hidden="true">🍪</span> Analiste sor</button>
      <nav class="nav" aria-label="CRM menüsü">
        ${NAV.map((n) => `<a href="${n.href}" ${n.id === active ? 'aria-current="page"' : ""}>${icon(n.id)}<span>${esc(n.label)}</span>${n.badge ? `<span class="count" data-count="${n.badge}" hidden></span>` : ""}</a>`).join("")}
        <div class="nav-label">Bağlantılar</div>
        <a href="${esc(CFG.SITE_URL || "#")}" target="_blank" rel="noopener">${icon("site")}<span>Web sitesi ↗</span></a>
      </nav>
      <div class="sidebar-foot">
        <div class="who">${esc(admin?.full_name || "")}</div>
        <div class="role">${admin?.role === "personel" ? "Personel" : "Yönetici"} · oturum açık</div>
        <button type="button" class="btn btn-light btn-sm" data-tema></button>
        <button type="button" class="btn btn-light btn-sm" id="logoutBtn">Çıkış yap</button>
      </div>`;
    $("#logoutBtn").addEventListener("click", async () => {
      await sb.auth.signOut();
      location.href = "giris.html?cikis=1";
    });
    $("[data-tema]", side).addEventListener("click", (e) => window.PPTema.degistir(e));
    window.PPTema.etiketle();
    if (!$(".analist-ac")) document.body.insertAdjacentHTML("beforeend", `<button type="button" class="analist-ac" data-analist="" aria-haspopup="dialog" aria-label="Analiste sor"><span aria-hidden="true">🍪</span></button>`);
    // Mobil menü
    const app = $(".app");
    const toggle = $("#menuToggle");
    if (toggle && app) {
      toggle.addEventListener("click", () => {
        const open = !app.classList.contains("nav-open");
        app.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        if (open) side.querySelector("a")?.focus();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && app.classList.contains("nav-open")) {
          app.classList.remove("nav-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
      side.addEventListener("click", (e) => {
        if (e.target.closest("a")) app.classList.remove("nav-open");
      });
    }
    refreshCounts();
  }

  async function refreshCounts() {
    try {
      const [p, t, b] = await Promise.all([
        sb.from("reservations").select("id", { count: "exact", head: true }).eq("status", "beklemede"),
        sb.from("tickets").select("id", { count: "exact", head: true }).in("status", ["yeni", "islemde"]),
        sb.from("v_mug_order_list").select("id", { count: "exact", head: true }).eq("status", "alindi")
      ]);
      const set = (k, n) => {
        const el = $(`[data-count="${k}"]`);
        if (el && Number.isFinite(n) && n > 0) {
          el.textContent = n > 99 ? "99+" : String(n);
          el.hidden = false;
          el.setAttribute("aria-label", `${n} bekleyen`);
        } else if (el) el.hidden = true;
      };
      set("pending", p.count);
      set("tickets", t.count);
      set("mugs", b.count);
    } catch (_) {
      /* sayaçlar isteğe bağlı */
    }
  }

  // Siteden yeni kayıt gelince hangi CRM sayfası açık olursa olsun haber ver (10 sn'de bir bakar, sayfa yenilenmez).
  const newMugListeners = [];
  const newRecordListeners = [];
  const onNewMug = (fn) => newMugListeners.push(fn);
  const onNewRecord = (fn) => newRecordListeners.push(fn);
  function watchLive(admin) {
    const KAYNAK = [
      { tur: "rezervasyon", q: () => sb.from("v_reservation_list").select("code,customer_name,created_at,party_size,reservation_at").eq("is_synthetic", false),
        msg: (x) => `📅 Yeni rezervasyon: ${x.customer_name} · ${x.party_size} kişi · ${fmt.dateTime(x.reservation_at)}`, href: (x) => `rezervasyonlar.html?ara=${encodeURIComponent(x.code)}&zaman=tumu` },
      { tur: "mesaj", q: () => sb.from("v_ticket_list").select("code,customer_name,created_at,subject").eq("is_synthetic", false),
        msg: (x) => `✉️ Yeni mesaj: ${x.customer_name}${x.subject ? " · " + x.subject : ""}`, href: (x) => `mesajlar.html?kod=${encodeURIComponent(x.code)}` },
      { tur: "bardak", q: () => sb.from("v_mug_order_list").select("code,customer_name,created_at"),
        msg: (x) => `🥤 Tasarım alındı: ${x.code} · ${x.customer_name}`, href: (x) => `bardaklar.html?ara=${encodeURIComponent(x.code)}` }
    ];
    if (admin.sahip) KAYNAK.push({ tur: "uye", q: () => sb.from("members").select("member_code,full_name,created_at"),
      msg: (x) => `🪪 Yeni Club üyesi: ${x.full_name}`, href: (x) => `uyeler.html?ara=${encodeURIComponent(x.member_code)}` });
    const look = async () => {
      if (document.hidden) return;
      const gelen = await Promise.all(KAYNAK.map(async (k) => {
        const { data, error } = await k.q().order("created_at", { ascending: false }).limit(5);
        if (error) return [];                  // ilgili SQL dosyası henüz çalıştırılmamış olabilir
        const fresh = k.since === undefined ? [] : data.filter((x) => x.created_at > k.since);
        k.since = data.length ? data[0].created_at : k.since || "";
        fresh.reverse().forEach((x) => toast(k.msg(x), false, k.href(x)));
        if (fresh.length && k.tur === "bardak") newMugListeners.forEach((fn) => fn(fresh));
        return fresh;
      }));
      if (!gelen.flat().length) return;
      refreshCounts();
      newRecordListeners.forEach((fn) => fn());
    };
    look().catch(() => {});
    setInterval(() => look().catch(() => {}), 10000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) look().catch(() => {}); });
  }

  // ---------------------------------------------------------------- sayfa başlatma
  // Korunan her sayfa bunu çağırır: oturum yoksa giriş ekranına, yönetici değilse çıkışa.
  async function initPage(active) {
    if (!configured) {
      document.body.innerHTML = `<main class="login-page"><div class="login-card"><h1>Yapılandırma eksik</h1><p class="lead">src/config.js dosyasına Supabase "publishable" anahtarı yazılmamış.</p></div></main>`;
      throw new Error("config");
    }
    if (!sb) {
      document.body.innerHTML = `<main class="login-page"><div class="login-card"><h1>Bağlantı kurulamadı</h1><p class="lead">Supabase kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.</p></div></main>`;
      throw new Error("lib");
    }
    const { data: { session } } = await sb.auth.getSession();
    const next = encodeURIComponent(location.pathname.split("/").pop() + location.search);
    if (!session) {
      location.replace(`giris.html?next=${next}`);
      throw new Error("auth");
    }
    let admin;
    try {
      admin = await getAdmin(session);
    } catch (e) {
      location.replace(`giris.html?next=${next}&hata=oturum`);
      throw e;
    }
    if (!admin) {
      await sb.auth.signOut();
      location.replace("giris.html?hata=yetki");
      throw new Error("not-admin");
    }
    renderShell(active, admin);
    watchLive(admin);
    document.body.classList.add("ready");
    return { session, admin };
  }

  window.PP = { CFG, TZ, sb, configured, esc, $, $$, fmt, addDays, dayStartUtc, LABELS, badge, prio, sourceBadge, state, errText, toast, initPage, getAdmin, refreshCounts, onNewMug, onNewRecord, NAV };
})();
