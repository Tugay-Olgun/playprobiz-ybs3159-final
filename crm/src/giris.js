// Play ProBiz CRM — giriş ekranı
(function () {
  "use strict";
  const { sb, configured, $, getAdmin } = window.PP;
  const form = $("#loginForm");
  const alertBox = $("#loginAlert");
  const btn = $("#loginBtn");
  const params = new URLSearchParams(location.search);
  // Yalnızca bu uygulamanın kendi sayfalarına yönlendir (açık yönlendirme yok)
  const nextRaw = params.get("next") || "index.html";
  const next = /^[a-z0-9-]+\.html(\?[\w=&%.-]*)?$/i.test(nextRaw) ? nextRaw : "index.html";

  const show = (type, msg) => {
    alertBox.className = "alert-box " + type;
    alertBox.textContent = msg;
    alertBox.hidden = false;
  };
  const fieldErr = (id, msg) => {
    const input = $("#" + id);
    const err = $("#" + id + "Err");
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    err.textContent = msg || "";
    err.hidden = !msg;
  };

  if (!configured) {
    show("error", "CRM yapılandırması eksik: src/config.js dosyasına Supabase publishable anahtarı yazılmalı.");
    btn.disabled = true;
    return;
  }
  if (!sb) {
    show("error", "Supabase kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.");
    btn.disabled = true;
    return;
  }

  const hata = params.get("hata");
  if (hata === "yetki") show("error", "Bu hesap CRM yöneticisi olarak tanımlı değil. Erişim için yöneticinize başvurun.");
  else if (hata === "oturum") show("error", "Oturumunuz doğrulanamadı. Lütfen yeniden giriş yapın.");
  else if (params.get("cikis")) show("info", "Güvenli şekilde çıkış yaptınız.");

  // Zaten oturum açıksa ve yöneticiyse doğrudan panele
  sb.auth.getSession().then(async ({ data }) => {
    if (!data.session) return;
    try {
      if (await getAdmin(data.session)) location.replace(next);
    } catch (_) { /* giriş formunda kal */ }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#email").value.trim();
    const password = $("#password").value;
    fieldErr("email", !email ? "E-posta adresinizi yazın." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "Geçerli bir e-posta adresi yazın." : "");
    fieldErr("password", !password ? "Şifrenizi yazın." : "");
    if (!email || !password || $("#email").getAttribute("aria-invalid") === "true") {
      (!email || $("#email").getAttribute("aria-invalid") === "true" ? $("#email") : $("#password")).focus();
      return;
    }
    btn.disabled = true;
    btn.textContent = "Giriş yapılıyor…";
    alertBox.hidden = true;
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        const msg = /invalid/i.test(error.message) ? "E-posta veya şifre hatalı." : /fetch|network/i.test(error.message) ? "Sunucuya ulaşılamıyor. İnternet bağlantınızı kontrol edin." : "Giriş yapılamadı: " + error.message;
        show("error", msg);
        $("#password").value = "";
        $("#password").focus();
        return;
      }
      const admin = await getAdmin(data.session);
      if (!admin) {
        await sb.auth.signOut();
        show("error", "Bu hesap CRM yöneticisi olarak tanımlı değil. Erişim için yöneticinize başvurun.");
        return;
      }
      location.replace(next);
    } catch (err) {
      show("error", "Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Giriş yap";
    }
  });
})();
