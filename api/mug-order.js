// POST /api/mug-order — ProBiz Atölye'den kişiye özel bardak siparişi.
// Akış: istek kontrolü → temizleme → honeypot → Supabase create_mug_order ("alindi") → ekibe e-posta.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { bool, oneOf, text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";
import { sendTeamEmail } from "./_lib/email.js";

const MAX_IMAGE = 900_000;
const UNIVERSES = ["original", "hogwarts", "monopoly", "uno", "catan", "space", "dnd"];
const CUPS = ["matte-black", "kraft-white", "neon-purple"];

/** Yalnızca gerçek JPG/PNG/WebP veri adresi geçer; başka her şey boş döner. */
function image(value) {
  if (typeof value !== "string" || value.length > MAX_IMAGE) return "";
  return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : "";
}

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;
  if (rateLimited(`brd:${clientIp(req)}`, { limit: 6 })) {
    return send(res, 429, { ok: false, message: "Kısa sürede çok fazla tasarım gönderildi. Lütfen birkaç dakika sonra tekrar deneyin." });
  }
  const body = readJsonBody(req, 2 * MAX_IMAGE + 10_000);
  if (!body) return send(res, 400, { ok: false, message: "Tasarım okunamadı ya da görsel çok büyük. Daha küçük bir fotoğrafla tekrar deneyin." });
  if (text(body.website, 200)) return send(res, 200, { ok: true, code: null });   // spam tuzağı

  const payload = {
    fullName: text(body.fullName, 80),
    email: text(body.email, 120).toLowerCase(),
    universe: oneOf(body.universe, UNIVERSES, "original"),
    cupColor: oneOf(body.cupColor, CUPS, "neon-purple"),
    lidColor: oneOf(body.lidColor, ["black", "white"], "black"),
    printStyle: oneOf(body.printStyle, ["classic", "framed", "minimal"], "framed"),
    slogan: text(body.slogan, 60),
    note: text(body.note, 300),
    kvkkConsent: bool(body.kvkkConsent),
    designImage: image(body.designImage),
    photoImage: image(body.photoImage)
  };

  const supabase = getSupabase();
  if (!supabase) {
    console.error("SUPABASE_URL veya SUPABASE_SERVICE_ROLE_KEY tanımlı değil.");
    return send(res, 500, { ok: false, message: "Sunucu yapılandırması eksik. Lütfen merhaba@playprobiz.com adresine e-posta ile yazın." });
  }
  const { data, error } = await supabase.rpc("create_mug_order", { payload });
  if (error) {
    console.error("create_mug_order hatası:", error.code, error.message);
    return send(res, 502, { ok: false, message: "Tasarımınız şu anda gönderilemedi. Tasarımınız ekranda duruyor, biraz sonra tekrar deneyin." });
  }
  if (!data?.ok) return send(res, 422, { ok: false, errors: data?.errors || {}, message: "Lütfen işaretli alanları düzeltin." });

  // Cevap, müşteri kartındaki eski adrese değil bu forma yazılan adrese gitsin
  const { error: adresHatasi } = await supabase.rpc("kayit_eposta", { p_code: data.code, p_email: payload.email });
  if (adresHatasi) console.error("kayit_eposta hatası:", adresHatasi.code, adresHatasi.message);

  await sendTeamEmail({
    subject: `🥤 Yeni bardak tasarımı — ${data.code}`,
    rows: [["Kod", data.code], ["Ad Soyad", payload.fullName], ["E-posta", payload.email], ["Bardak yazısı", payload.slogan],
      ["Durum", "Tasarım alındı — görseli CRM'deki Bardak siparişleri ekranında açın"]],
    message: payload.note,
    replyTo: payload.email,
    senderName: payload.fullName
  });
  return send(res, 200, { ok: true, code: data.code, token: data.token, status: data.status, changedAt: data.changedAt });
}
