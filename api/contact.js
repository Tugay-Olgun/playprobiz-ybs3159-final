// POST /api/contact — "Bize Ulaşın" formu. Her mesaj CRM'de bir destek kaydı (TLP-…) olur.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { bool, oneOf, text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";
import { sendTeamEmail } from "./_lib/email.js";

const SUBJECTS = {
  genel: "Genel soru",
  rezervasyon: "Rezervasyon",
  etkinlik: "Etkinlik / topluluk iş birliği",
  oneri: "Öneri",
  sikayet: "Şikâyet",
  diger: "Diğer"
};

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;

  if (rateLimited(`ct:${clientIp(req)}`)) {
    return send(res, 429, { ok: false, message: "Kısa sürede çok fazla mesaj gönderildi. Lütfen birkaç dakika sonra tekrar deneyin." });
  }

  const body = readJsonBody(req);
  if (!body) return send(res, 400, { ok: false, message: "Form verisi okunamadı. Sayfayı yenileyip tekrar deneyin." });

  if (text(body.website, 200)) return send(res, 200, { ok: true, ticketNo: null });

  const payload = {
    name: text(body.name, 80),
    email: text(body.email, 120).toLowerCase(),
    phone: text(body.phone, 20),
    subject: oneOf(body.subject, Object.keys(SUBJECTS), ""),
    message: text(body.message, 2000),
    kvkkConsent: bool(body.kvkkConsent),
    marketingConsent: bool(body.marketingConsent),
    source: "web"
  };

  const supabase = getSupabase();
  if (!supabase) {
    console.error("SUPABASE_URL veya SUPABASE_SERVICE_ROLE_KEY tanımlı değil.");
    return send(res, 500, { ok: false, message: "Sunucu yapılandırması eksik. Lütfen merhaba@playprobiz.com adresine yazın." });
  }

  const { data, error } = await supabase.rpc("create_web_contact", { payload });
  if (error) {
    console.error("create_web_contact hatası:", error.code, error.message);
    return send(res, 502, { ok: false, message: "Mesajınız şu anda kaydedilemedi. Lütfen biraz sonra tekrar deneyin." });
  }
  if (!data?.ok) {
    if (data?.spam) return send(res, 200, { ok: true, ticketNo: null });
    return send(res, 422, { ok: false, errors: data?.errors || {}, message: "Lütfen işaretli alanları düzeltin." });
  }

  // Cevap, müşteri kartındaki eski adrese değil bu forma yazılan adrese gitsin
  const { error: adresHatasi } = await supabase.rpc("kayit_eposta", { p_code: data.code, p_email: payload.email });
  if (adresHatasi) console.error("kayit_eposta hatası:", adresHatasi.code, adresHatasi.message);

  const emailSent = await sendTeamEmail({
    subject: `${payload.subject === "sikayet" ? "⚠️ Şikâyet" : "✉️ Yeni mesaj"} — ${data.code} · ${SUBJECTS[payload.subject]}`,
    rows: [
      ["Kayıt no", data.code],
      ["Konu", SUBJECTS[payload.subject]],
      ["Öncelik", payload.subject === "sikayet" ? "Yüksek" : "Orta"],
      ["Ad Soyad", payload.name],
      ["E-posta", payload.email],
      ["Telefon", payload.phone],
      ["Kampanya izni", payload.marketingConsent ? "Var" : "Yok"]
    ],
    message: payload.message,
    replyTo: payload.email,
    senderName: payload.name
  });

  return send(res, 200, { ok: true, ticketNo: data.code, emailSent });
}
