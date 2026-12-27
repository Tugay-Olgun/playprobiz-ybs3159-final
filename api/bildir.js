// POST /api/bildir — CRM'de verilen kararı (onay, ret, iptal, hazırlandı…) ya da yazılan yanıtı müşterinin e-postasına gönderir.
// Alıcı adresi ve durum istekten değil veritabanından okunur; istek yalnızca kayıt kodunu ve metni taşır.
import { allowPost, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { text } from "./_lib/clean.js";
import { crmIzni, yoneticiOturumu } from "./_lib/yonetici.js";
import { durumEpostasi, duzMetin, EpostaHatasi, musteriyeGonder, yanitEpostasi } from "./_lib/musteri-eposta.js";

const TUR = {
  RZV: ["rezervasyon", "v_reservation_list", "reservations"],
  TLP: ["mesaj", "v_ticket_list", "tickets"],
  BRD: ["bardak", "v_mug_order_list", "mug_orders"]
};
const maskele = (e) => e.replace(/^(.{1,2})[^@]*/, "$1•••");

export default async function handler(req, res) {
  if (crmIzni(req, res)) return;
  if (!allowPost(req, res)) return;
  const body = readJsonBody(req);
  const kod = text(body?.kod, 14);
  const m = kod.match(/^(RZV|TLP|BRD)-\d{6,}$/);
  const islem = body?.islem === "yanit" ? "yanit" : "durum";
  if (!m || (islem === "yanit" && m[1] !== "TLP")) return send(res, 400, { ok: false, message: "İstek okunamadı." });
  const metin = text(body.metin, islem === "yanit" ? 3000 : 300);
  if (islem === "yanit" && metin.length < 5) return send(res, 422, { ok: false, message: "Yanıt metni en az 5 karakter olmalı." });

  const y = await yoneticiOturumu(req, res);
  if (!y) return;
  // Demo hesabının şifresi herkese açık: yalnızca hazır metinli durum e-postası, saatte en çok 10 tane.
  if (y.demo && islem === "yanit") return send(res, 403, { ok: false, message: "Demo hesabıyla serbest metinli e-posta gönderilemez. Rezervasyon onayı ve iptali gönderilebilir." });
  if (rateLimited(`bildir:${y.id}`, y.demo ? { limit: 10, windowMs: 60 * 60 * 1000 } : { limit: 60 })) return send(res, 429, { ok: false, message: "Kısa sürede çok fazla e-posta gönderildi. Birkaç dakika bekleyin." });

  const [tur, gorunum, tablo] = TUR[m[1]];
  const eksikSql = (e) => /contact_email|outbound_emails/.test(e?.message || "");
  const [{ data: r, error }, { data: ek, error: e2 }, { data: giden, error: e3 }] = await Promise.all([
    y.db.from(gorunum).select("*").eq("code", kod).maybeSingle(),
    y.db.from(tablo).select("contact_email").eq("code", kod).maybeSingle(),
    y.db.from("outbound_emails").select("kind,status_key,sent_at").eq("record_code", kod).order("sent_at", { ascending: false }).limit(10)
  ]);
  const hata = error || e2 || e3;
  if (hata) {
    console.error("bildir okuma hatası:", hata.code, hata.message);
    return send(res, 502, { ok: false, message: eksikSql(hata) ? "Veritabanında 11_eposta.sql henüz çalıştırılmamış." : "Kayıt okunamadı." });
  }
  if (!r) return send(res, 404, { ok: false, message: "Kayıt bulunamadı." });

  const atla = (neden) => send(res, 200, { ok: true, gonderildi: false, neden });
  const adres = String(ek?.contact_email || r.customer_email || "").trim().toLowerCase();
  if (r.is_synthetic || /@(ornek|example)\.com$|\.test$/.test(adres)) return atla("sentetik");
  if (!adres) return atla("adres-yok");

  let e;
  if (islem === "yanit") e = yanitEpostasi(r, metin);
  else {
    e = durumEpostasi(tur, y.demo ? { ...r, status_note: "" } : r, { not: y.demo ? "" : metin, onceki: text(body.onceki, 20) });
    if (!e) return atla("durum-epostasiz");
    const son = giden.find((g) => g.kind === "durum");
    if (!body.zorla && son?.status_key === r.status) return atla("zaten");
    if (!body.zorla && tur === "mesaj" && giden.some((g) => g.kind === "yanit")) return atla("yanit-gitti");
  }

  try {
    await musteriyeGonder(adres, e);
  } catch (err) {
    const bilinen = err instanceof EpostaHatasi;
    if (!bilinen) console.error("bildir hatası:", err?.message);
    return send(res, bilinen && err.kod === "AYAR" ? 503 : 502, { ok: false, kod: bilinen ? err.kod : "GONDERIM", message: bilinen ? err.message : "E-posta şu anda gönderilemedi." });
  }

  // E-posta gitti; kayıt tutulamazsa bile gönderim başarılıdır.
  const { error: e4 } = await y.db.from("outbound_emails").insert({ record_code: kod, kind: islem, status_key: islem === "durum" ? r.status : null, to_email: adres, subject: e.konu, body: duzMetin(e).slice(0, 5000), actor: y.ad });
  if (e4) console.error("outbound_emails yazılamadı:", e4.code, e4.message);
  let durum = r.status;
  if (islem === "yanit") {
    const { error: e5 } = await y.db.from("ticket_activities").insert({ ticket_id: r.id, activity_type: "yanit", note: metin.slice(0, 1000), actor: y.ad });
    if (e5) console.error("yanıt geçmişe yazılamadı:", e5.code, e5.message);
    if (r.status === "yeni") {
      const { error: e6 } = await y.db.from("tickets").update({ status: "islemde", assignee: r.assignee || y.ad }).eq("id", r.id);
      if (!e6) durum = "islemde";
    }
  }
  return send(res, 200, { ok: true, gonderildi: true, adres: maskele(adres), konu: e.konu, durum });
}
