// POST /api/member — Club üyeliği ve profil güncellemesi → CRM "Club üyeleri" sayfası.
// Şifre bu adrese hiç gönderilmez. Kaydı yalnızca üyenin tarayıcısındaki gizli anahtar güncelleyebilir.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { int, oneOf, text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";

const MAX_AVATAR = 60_000;
const EMOJI = ["👑", "🎲", "🍰", "☕", "🐱", "🚀"];

/** Hazır emojilerden biri ya da gerçek bir JPG/PNG/WebP veri adresi geçer; başka her şey boş döner. */
function avatar(value) {
  if (typeof value !== "string" || value.length > MAX_AVATAR) return "";
  if (EMOJI.includes(value)) return value;
  return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : "";
}

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;
  if (rateLimited(`uye:${clientIp(req)}`, { limit: 40 })) return send(res, 429, { ok: false, message: "Çok sık istek gönderildi." });
  const body = readJsonBody(req, MAX_AVATAR + 5_000);
  const key = text(body?.key, 64);
  const memberCode = text(body?.memberCode, 20).replace("PBZ-VIP-", "PBZ-CLUB-");
  if (!/^[0-9a-f]{64}$/.test(key) || !/^PBZ-CLUB-\d{4}$/.test(memberCode)) return send(res, 400, { ok: false, message: "Üyelik bilgisi okunamadı." });

  const supabase = getSupabase();
  if (!supabase) return send(res, 500, { ok: false, message: "Sunucu yapılandırması eksik." });
  const { data, error } = await supabase.rpc("save_member", { payload: {
    key, memberCode,
    fullName: text(body.fullName, 80),
    email: text(body.email, 120).toLowerCase(),
    nickname: text(body.nickname, 40),
    favoriteGame: text(body.favoriteGame, 40),
    cardTheme: oneOf(body.cardTheme, ["purple", "gold", "cosmic", "cyber"], "purple"),
    bio: text(body.bio, 80),
    avatar: avatar(body.avatar),
    points: Math.min(Math.max(int(body.points) ?? 50, 0), 1_000_000)
  } });
  if (error) {
    console.error("save_member hatası:", error.code, error.message);
    return send(res, 502, { ok: false, message: "Üyelik şu anda kaydedilemedi." });
  }
  return send(res, data?.ok ? 200 : 422, { ok: !!data?.ok });
}
