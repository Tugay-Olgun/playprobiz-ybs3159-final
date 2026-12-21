// Play ProBiz CRM — müşteri ekleme / düzenleme formu (Müşteriler ve 360° sayfaları ortak kullanır)
(function () {
  "use strict";
  const { sb, esc, $, LABELS, errText } = window.PP;
  const CHANNELS = ["yerinde", "instagram", "tavsiye", "web-sitesi", "universite-toplulugu", "ai-asistan", "mobil-uygulama"];
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[0-9+()\s-]{10,20}$/;

  /**
   * Formu hedef elemana çizer.
   * c: mevcut müşteri (düzenleme) ya da null (yeni). onSaved(customer) başarıda çağrılır.
   */
  function render(host, c, onSaved) {
    const isNew = !c;
    const v = c || { customer_type: "bireysel", acquisition_channel: "yerinde", status: "aktif" };
    host.innerHTML = `<form id="custForm" class="form-grid" novalidate>
      <div class="field full"><label for="cfName">Ad soyad / topluluk adı *</label>
        <input id="cfName" type="text" maxlength="80" required value="${esc(v.full_name || "")}" aria-describedby="cfNameErr" autocomplete="off">
        <p class="field-error" id="cfNameErr" hidden></p></div>
      <div class="field"><label for="cfEmail">E-posta</label>
        <input id="cfEmail" type="email" maxlength="120" value="${esc(v.email || "")}" aria-describedby="cfEmailErr" autocomplete="off">
        <p class="field-error" id="cfEmailErr" hidden></p></div>
      <div class="field"><label for="cfPhone">Telefon</label>
        <input id="cfPhone" type="tel" maxlength="20" value="${esc(v.phone || "")}" placeholder="0532 123 45 67" aria-describedby="cfPhoneErr" autocomplete="off">
        <p class="field-error" id="cfPhoneErr" hidden></p></div>
      <p class="hint full">E-posta ya da telefondan en az biri zorunlu.</p>
      <div class="field"><label for="cfType">Tür</label>
        <select id="cfType"><option value="bireysel" ${v.customer_type === "bireysel" ? "selected" : ""}>Bireysel</option><option value="topluluk" ${v.customer_type === "topluluk" ? "selected" : ""}>Üniversite topluluğu</option></select></div>
      <div class="field"><label for="cfChannel">Nereden geldi?</label>
        <select id="cfChannel">${CHANNELS.map((ch) => `<option value="${ch}" ${v.acquisition_channel === ch ? "selected" : ""}>${esc(LABELS.channel[ch] || ch)}</option>`).join("")}</select></div>
      <div class="field"><label for="cfUni">Üniversite</label>
        <input id="cfUni" type="text" maxlength="80" value="${esc(v.university || "")}" list="uniList">
        <datalist id="uniList"><option>Bandırma Onyedi Eylül Üniversitesi</option><option>Balıkesir Üniversitesi</option><option>Anadolu Üniversitesi (AÖF)</option></datalist></div>
      ${isNew ? "" : `<div class="field"><label for="cfStatus">Durum</label>
        <select id="cfStatus"><option value="aktif" ${v.status === "aktif" ? "selected" : ""}>Aktif</option><option value="arsiv" ${v.status === "arsiv" ? "selected" : ""}>Arşiv</option></select></div>`}
      <div class="field full"><label for="cfNotes">Not</label>
        <textarea id="cfNotes" maxlength="1000">${esc(v.notes || "")}</textarea></div>
      ${isNew ? `<fieldset class="field full" style="border:0;padding:0;margin:0">
        <legend class="label">İletişim izni (KVKK / İYS)</legend>
        <div class="form-grid">
          <div class="field"><label for="cfConsentEmail">E-posta ile kampanya</label>
            <select id="cfConsentEmail"><option value="">Sorulmadı</option><option value="izinli">İzin verdi</option><option value="reddetti">Reddetti</option></select></div>
          <div class="field"><label for="cfConsentSms">SMS ile kampanya</label>
            <select id="cfConsentSms"><option value="">Sorulmadı</option><option value="izinli">İzin verdi</option><option value="reddetti">Reddetti</option></select></div>
        </div>
        <p class="hint">İzin ancak müşteri açıkça onay verdiyse "izin verdi" seçilmelidir. İzin geçmişi silinmez, yalnızca yeni kayıt eklenir.</p>
      </fieldset>` : ""}
      <div class="full" id="cfAlert" role="alert"></div>
      <div class="full"><button type="submit" class="btn btn-primary" id="cfSave">${isNew ? "Müşteriyi kaydet" : "Değişiklikleri kaydet"}</button></div>
    </form>`;

    const setErr = (id, msg) => {
      const input = $("#" + id);
      const err = $("#" + id + "Err");
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      err.textContent = msg || "";
      err.hidden = !msg;
    };

    $("#custForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#cfName").value.trim();
      const email = $("#cfEmail").value.trim().toLowerCase();
      const phone = $("#cfPhone").value.trim();
      setErr("cfName", name.length < 2 ? "Ad en az 2 karakter olmalı." : "");
      setErr("cfEmail", email && !EMAIL_RE.test(email) ? "Geçerli bir e-posta yazın (ör. ad@ornek.com)." : !email && !phone ? "E-posta ya da telefondan en az birini yazın." : "");
      setErr("cfPhone", phone && !PHONE_RE.test(phone) ? "Telefon 10–20 karakter olmalı (ör. 0532 123 45 67)." : "");
      const firstBad = ["cfName", "cfEmail", "cfPhone"].find((id) => $("#" + id).getAttribute("aria-invalid") === "true");
      if (firstBad) { $("#" + firstBad).focus(); return; }

      const row = {
        full_name: name,
        email: email || null,
        phone: phone || null,
        customer_type: $("#cfType").value,
        acquisition_channel: $("#cfChannel").value,
        university: $("#cfUni").value.trim() || null,
        notes: $("#cfNotes").value.trim() || null
      };
      if (!isNew) row.status = $("#cfStatus").value;
      const btn = $("#cfSave");
      btn.disabled = true;
      $("#cfAlert").innerHTML = "";
      let res;
      if (isNew) res = await sb.from("customers").insert({ ...row, source: "crm" }).select("id,code,full_name,email,phone");
      else res = await sb.from("customers").update(row).eq("id", c.id).select("id,code,full_name,email,phone");
      if (res.error || !res.data?.length) {
        btn.disabled = false;
        const err = res.error || {};
        let msg = errText(err) || "Kayıt yapılamadı (yetki yok ya da kayıt bulunamadı).";
        if (err.code === "23505") {
          const { data: dup } = await sb.from("customers").select("code,full_name").ilike("email", email).limit(1);
          msg = dup?.length ? `Bu e-posta zaten kayıtlı: <a href="musteri.html?kod=${encodeURIComponent(dup[0].code)}">${esc(dup[0].full_name)} (${esc(dup[0].code)})</a>` : "Bu e-posta zaten kayıtlı.";
          setErr("cfEmail", "Bu e-posta başka bir müşteride kayıtlı.");
          $("#cfAlert").innerHTML = `<div class="alert-box error">${msg}</div>`;
        } else if (err.code === "23514") {
          $("#cfAlert").innerHTML = `<div class="alert-box error">Girilen bilgiler kurallara uymuyor (e-posta/telefon biçimi ya da en az bir iletişim bilgisi).</div>`;
        } else {
          $("#cfAlert").innerHTML = `<div class="alert-box error">${esc(msg)}</div>`;
        }
        return;
      }
      const saved = res.data[0];
      if (isNew) {
        const consents = [];
        const ce = $("#cfConsentEmail").value;
        const cs = $("#cfConsentSms").value;
        if (ce && saved.email) consents.push({ customer_id: saved.id, channel: "e-posta", status: ce, recorded_via: "crm" });
        if (cs && saved.phone) consents.push({ customer_id: saved.id, channel: "sms", status: cs, recorded_via: "crm" });
        if (consents.length) {
          const { error } = await sb.from("consents").insert(consents);
          if (error) window.PP.toast("Müşteri kaydedildi ama iletişim izni kaydedilemedi: " + errText(error), true);
        }
      }
      btn.disabled = false;
      onSaved(saved);
    });
    setTimeout(() => $("#cfName")?.focus(), 30);
  }

  window.PPCustomerForm = { render };
})();
