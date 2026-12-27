// CRM'den gelen isteklerde ortak kontrol: yalnızca CRM adresinden, yalnızca crm_admins tablosundaki kişi.
import { createClient } from "@supabase/supabase-js";
import { getSupabase } from "./supabase.js";
import { send } from "./http.js";

const IZINLI = ["https://playprobiz-crm.vercel.app", ...(process.env.CRM_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean)];
// Yöneticinin oturumuyla çalışan istemci için "publishable" anahtar (gizli değildir; crm/src/config.js ile aynı).
const YAYIN_ANAHTARI = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_ehfTZ4ygxLIihOnSyIdq2A_U0vuR9eP";
// Giriş bilgisi README'de herkese açık olan hesap: serbest metinli e-posta gönderemez.
const DEMO = ["demo@playprobiz.com"];
const YEREL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

/** CRM adresine izin verir. Ön istekse (OPTIONS) yanıtlar ve true döndürür. */
export function crmIzni(req, res) {
  const origin = String(req.headers?.origin || "");
  if (IZINLI.includes(origin) || (YEREL.test(origin) && process.env.VERCEL_ENV !== "production")) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "authorization, content-type");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Max-Age", "600");
  }
  if (req.method !== "OPTIONS") return false;
  res.statusCode = 204;
  res.end();
  return true;
}

/** Oturumu doğrular; { id, ad, db } döndürür. db yöneticinin kendi yetkisiyle (RLS) çalışır. Yetki yoksa yanıtı yazar, null döner. */
export async function yoneticiOturumu(req, res) {
  const red = (kod, message) => { send(res, kod, { ok: false, message }); return null; };
  const token = String(req.headers?.authorization || "").replace(/^Bearer\s+/i, "").trim();
  const sunucu = getSupabase();
  if (!sunucu) return red(500, "Sunucu yapılandırması eksik.");
  const suresi = "Oturumunuzun süresi dolmuş. Sayfayı yenileyip yeniden giriş yapın.";
  if (token.split(".").length !== 3) return red(401, suresi);
  const { data, error } = await sunucu.auth.getUser(token);
  if (error || !data?.user) return red(401, suresi);
  const db = createClient(process.env.SUPABASE_URL, YAYIN_ANAHTARI, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    accessToken: async () => token
  });
  // Kontrol de kişinin kendi oturumuyla yapılır: "crm_admin_self" kuralı herkese yalnızca kendi satırını gösterir.
  const { data: kayit, error: e2 } = await db.from("crm_admins").select("user_id,full_name").eq("user_id", data.user.id).maybeSingle();
  if (e2) { console.error("crm_admins okunamadı:", e2.code, e2.message); return red(502, "Yönetici kaydı şu anda okunamıyor."); }
  if (!kayit) return red(403, "Bunu yalnızca CRM yöneticileri yapabilir.");
  return { id: data.user.id, ad: kayit.full_name, demo: DEMO.includes(String(data.user.email || "").toLowerCase()), db };
}
