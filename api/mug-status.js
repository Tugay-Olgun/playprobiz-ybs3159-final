// POST /api/mug-status — siparişi veren tarayıcı, gizli takip anahtarıyla bardağının durumunu sorar.
// Kişisel veri dönmez: yalnızca kod, durum, kafenin açıklaması ve değişiklik zamanı.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;
  if (rateLimited(`brd-durum:${clientIp(req)}`, { limit: 200 })) return send(res, 429, { ok: false, message: "Çok sık istek gönderildi." });

  const body = readJsonBody(req);
  const items = (Array.isArray(body?.orders) ? body.orders : [])
    .slice(0, 20)
    .map((o) => ({ code: text(o?.code, 12), token: text(o?.token, 64) }))
    .filter((o) => /^BRD-\d{6,}$/.test(o.code) && /^[0-9a-f]{64}$/.test(o.token));
  if (!items.length) return send(res, 200, { ok: true, orders: [] });

  const supabase = getSupabase();
  if (!supabase) return send(res, 500, { ok: false, message: "Sunucu yapılandırması eksik." });
  const { data, error } = await supabase.rpc("mug_order_status", { items });
  if (error) {
    console.error("mug_order_status hatası:", error.code, error.message);
    return send(res, 502, { ok: false, message: "Durum şu anda alınamadı." });
  }
  return send(res, 200, { ok: true, orders: data || [] });
}
