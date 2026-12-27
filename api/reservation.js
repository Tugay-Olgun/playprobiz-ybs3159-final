// POST /api/reservation — masa veya etkinlik rezervasyon talebi.
// Akış: istek kontrolü → temizleme → honeypot → Supabase create_web_reservation → ekibe e-posta.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { bool, int, oneOf, text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";
import { sendTeamEmail } from "./_lib/email.js";

const NO_GAME = ["", "Masada Seçeceğiz"];

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;

  if (rateLimited(`rzv:${clientIp(req)}`)) {
    return send(res, 429, { ok: false, message: "Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin." });
  }

  const body = readJsonBody(req);
  if (!body) return send(res, 400, { ok: false, message: "Form verisi okunamadı. Sayfayı yenileyip tekrar deneyin." });

  // Spam tuzağı doluysa veritabanına hiç gidilmez. Bota hata ipucu verilmez.
  if (text(body.website, 200)) return send(res, 200, { ok: true, code: null });

  const type = oneOf(body.reservationType, ["masa", "etkinlik"], "masa");
  // Kanal: web formu ya da Kural Kurabiyesi asistanı (site içi panel / masaüstü uygulaması).
  const channel = oneOf(body.channel, ["web-sitesi", "ai-asistan"], "web-sitesi");
  const game = text(body.game, 80);
  const payload = {
    reservationType: type,
    fullName: text(body.fullName, 80),
    email: text(body.email, 120).toLowerCase(),
    phone: text(body.phone, 20),
    guests: int(body.guests),
    date: text(body.date, 10),
    time: text(body.time, 5),
    game: type === "masa" && !NO_GAME.includes(game) ? game : "",
    notes: text(body.notes, 1000),
    groupName: type === "etkinlik" ? text(body.groupName, 100) : "",
    eventType: type === "etkinlik" ? text(body.eventType, 80) : "",
    souvenirMug: type === "etkinlik" && bool(body.souvenirMug),
    kvkkConsent: bool(body.kvkkConsent),
    marketingConsent: bool(body.marketingConsent),
    channel,
    source: channel === "ai-asistan" ? "ai-app" : "web"
  };

  // Dönüşler yalnızca e-posta ile yapıldığı için e-posta zorunludur (telefon isteğe bağlı).
  if (!payload.email) {
    return send(res, 422, { ok: false, errors: { email: "Size e-posta ile dönüş yapacağımız için e-posta adresinizi yazın." } });
  }

  const supabase = getSupabase();
  if (!supabase) {
    console.error("SUPABASE_URL veya SUPABASE_SERVICE_ROLE_KEY tanımlı değil.");
    return send(res, 500, { ok: false, message: "Sunucu yapılandırması eksik. Lütfen merhaba@playprobiz.com adresine e-posta ile yazın." });
  }

  const { data, error } = await supabase.rpc("create_web_reservation", { payload });
  if (error) {
    console.error("create_web_reservation hatası:", error.code, error.message);
    return send(res, 502, { ok: false, message: "Rezervasyonunuz şu anda kaydedilemedi. Lütfen biraz sonra tekrar deneyin." });
  }
  if (!data?.ok) {
    if (data?.spam) return send(res, 200, { ok: true, code: null });
    return send(res, 422, { ok: false, errors: data?.errors || {}, message: "Lütfen işaretli alanları düzeltin." });
  }

  // Cevap, müşteri kartındaki eski adrese değil bu forma yazılan adrese gitsin
  const { error: adresHatasi } = await supabase.rpc("kayit_eposta", { p_code: data.code, p_email: payload.email });
  if (adresHatasi) console.error("kayit_eposta hatası:", adresHatasi.code, adresHatasi.message);

  const emailSent = await sendTeamEmail({
    subject: `${type === "etkinlik" ? "🎉 Yeni etkinlik talebi" : "🎲 Yeni masa rezervasyonu"} — ${data.code}`,
    rows: [
      ["Kod", data.code],
      ["Tür", type === "etkinlik" ? "Etkinlik" : "Masa"],
      ["Kanal", channel === "ai-asistan" ? "🍪 Kural Kurabiyesi asistanı" : "Web sitesi"],
      ["Ad Soyad", payload.fullName],
      ["Topluluk / grup", payload.groupName],
      ["Etkinlik türü", payload.eventType],
      ["Tarih / saat", `${payload.date} ${payload.time}`],
      ["Kişi", payload.guests],
      ["Oyun tercihi", payload.game],
      ["Hatıra bardak", payload.souvenirMug ? "İstiyor" : ""],
      ["E-posta", payload.email],
      ["Telefon", payload.phone],
      ["Kampanya izni", payload.marketingConsent ? "Var" : "Yok"],
      ["Durum", "Beklemede — CRM'den onaylayın"]
    ],
    message: payload.notes,
    replyTo: payload.email || undefined,
    senderName: payload.fullName
  });

  return send(res, 200, { ok: true, code: data.code, reservationAt: data.reservationAt, emailSent });
}
