// Müşteriye giden e-posta: şablonlar ve gönderim (ekibin Gmail hesabı, SMTP + uygulama şifresi).
// Neden Gmail? Resend, doğrulanmış alan adı olmadan yalnızca hesap sahibine gönderebiliyor.
import nodemailer from "nodemailer";
import { escapeHtml as h } from "./clean.js";

const SITE = "https://playprobiz.vercel.app";
const TZ = "Europe/Istanbul";
const gunSaat = (v) => new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(v));
const ilkAd = (ad) => { const a = String(ad || "").trim().split(/\s+/)[0]; return /^[\p{L}'-]{2,20}$/u.test(a) ? a : ""; };
const BARDAK = { "matte-black": "siyah mat", "kraft-white": "kraft / beyaz", "neon-purple": "mor neon" };

export class EpostaHatasi extends Error { constructor(kod, m) { super(m); this.kod = kod; } }

/** Kayıt ve yeni durumdan e-postayı üretir. Bu durumda e-posta gitmiyorsa null döner. */
export function durumEpostasi(tur, r, { not = "", onceki = "" } = {}) {
  const selam = `Merhaba${ilkAd(r.customer_name) ? " " + ilkAd(r.customer_name) : ""},`;
  const aciklama = not ? ["Açıklama", not] : null;
  if (tur === "rezervasyon") {
    const etkinlik = r.reservation_type === "etkinlik";
    const ne = etkinlik ? "etkinlik rezervasyonun" : "masa rezervasyonun";
    const satir = [["Rezervasyon no", r.code], ["Tarih", gunSaat(r.reservation_at)], ["Kişi", `${r.party_size} kişi`],
      etkinlik ? ["Etkinlik", [r.event_type, r.group_name].filter(Boolean).join(" · ")] : ["Oyun", r.preferred_game]].filter(([, v]) => v);
    if (r.status === "onaylandi") return { konu: `Rezervasyonun onaylandı 🎲 ${r.code}`, baslik: "Masan hazır, bekliyoruz!", renk: "#0a7a1c", etiket: "Onaylandı",
      paragraflar: [selam, `${gunSaat(r.reservation_at)} için ${ne} onaylandı.`, "Planın değişirse bu e-postayı yanıtlaman yeterli."], satir: [...satir, aciklama].filter(Boolean), dugme: ["Menüye göz at", SITE + "/menu.html"] };
    if (r.status === "iptal") {
      const red = onceki === "beklemede";
      return { konu: `${red ? "Rezervasyon talebin hakkında" : "Rezervasyonun iptal edildi"} · ${r.code}`, baslik: red ? "Bu sefer onaylayamadık" : "Rezervasyonun iptal edildi", renk: "#b42323", etiket: red ? "Onaylanmadı" : "İptal edildi",
        paragraflar: [selam, red ? `${gunSaat(r.reservation_at)} için ilettiğin rezervasyon talebini maalesef onaylayamadık.` : `${gunSaat(r.reservation_at)} için ${ne} iptal edildi.`, "Başka bir gün ya da saat sana uyarsa yeniden bekleriz. Sorun varsa bu e-postayı yanıtlayabilirsin."],
        satir: [...satir, aciklama].filter(Boolean), dugme: ["Yeni tarih seç", SITE + "/rezervasyon.html"] };
    }
  }
  if (tur === "bardak") {
    const satir = [["Sipariş no", r.code], ["Bardak", BARDAK[r.cup_color]], ["Bardak yazısı", r.slogan], ["Açıklama", r.status_note || not]].filter(([, v]) => v);
    const M = {
      hazirlandi: ["Bardağın hazır 🥤", "Bardağın hazır!", "#0a7a1c", "Bardak hazırlandı", "Tasarladığın bardak hazırlandı. Kafeye uğrayıp teslim alabilirsin."],
      hazirlanamadi: ["Bardak siparişin hakkında", "Bardağını hazırlayamadık", "#b42323", "Hazırlanamadı", "Tasarladığın bardağı maalesef hazırlayamadık. İstersen tasarımını düzenleyip yeniden gönderebilirsin."],
      iptal: ["Bardak siparişin iptal edildi", "Siparişin iptal edildi", "#b42323", "İptal edildi", "Bardak siparişin iptal edildi. Sorun varsa bu e-postayı yanıtlayabilirsin."]
    }[r.status];
    if (M) return { konu: `${M[0]} · ${r.code}`, baslik: M[1], renk: M[2], etiket: M[3], paragraflar: [selam, M[4]], satir, dugme: r.status === "hazirlandi" ? ["Kafeyi bul", SITE + "/iletisim.html"] : ["Atölyeye dön", SITE + "/bardak-studyosu.html"] };
  }
  if (tur === "mesaj" && r.status === "cozuldu") return { konu: `Mesajın sonuçlandı · ${r.code}`, baslik: "Mesajınla ilgilendik", renk: "#0a7a1c", etiket: "Çözüldü",
    paragraflar: [selam, `${r.code} numaralı mesajını sonuçlandırdık.`, "Eklemek istediğin bir şey varsa bu e-postayı yanıtlaman yeterli."], satir: [["Kayıt no", r.code], ["Konu", r.subject]].filter(([, v]) => v), dugme: null };
  return null;
}

/** Yöneticinin yazdığı yanıt: metin aynen gider, altına müşterinin kendi mesajı eklenir. */
export function yanitEpostasi(r, metin) {
  return { konu: `Mesajına yanıt · ${r.code}`, baslik: "", renk: "#7b2cbf", etiket: "", paragraflar: metin.split(/\n{2,}/), satir: [], dugme: null, alinti: String(r.message || "").slice(0, 600) };
}

export function duzMetin(e) {
  return [...e.paragraflar, e.satir.map(([k, v]) => `${k}: ${v}`).join("\n"), e.dugme ? `${e.dugme[0]}: ${e.dugme[1]}` : "", e.alinti ? `--- Senin mesajın ---\n${e.alinti}` : "", "Play ProBiz · Bandırma\nYBS3159 dersi için hazırlanmış kurgusal bir girişimdir."].filter(Boolean).join("\n\n");
}

export function htmlGovde(e) {
  const F = "font-family:Arial,Helvetica,sans-serif;";
  return `<!doctype html><html lang="tr"><body style="margin:0;background:#f6f4fa;padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e7e2f0;border-radius:16px;overflow:hidden">
<tr><td style="background:#1b0b3b;padding:18px 26px;${F}color:#ffffff;font-size:20px;font-weight:bold">Play ProBiz <span style="font-weight:normal;font-size:13px;color:#c7b4ef">&nbsp;Oyun varsa, biz varız!</span></td></tr>
<tr><td style="padding:26px;${F}color:#1d1530;font-size:15px;line-height:1.6">
${e.etiket ? `<span style="display:inline-block;background:${e.renk};color:#ffffff;font-size:12px;font-weight:bold;border-radius:20px;padding:4px 12px">${h(e.etiket)}</span>` : ""}
${e.baslik ? `<h1 style="margin:12px 0 14px;font-size:23px;line-height:1.25;color:#1d1530">${h(e.baslik)}</h1>` : ""}
${e.paragraflar.map((p) => `<p style="margin:0 0 14px">${h(p).replace(/\n/g, "<br>")}</p>`).join("")}
${e.satir.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;background:#f8f5fd;border-radius:12px">${e.satir.map(([k, v]) => `<tr><td style="padding:9px 14px;${F}font-size:13px;color:#5c5470;white-space:nowrap;vertical-align:top">${h(k)}</td><td style="padding:9px 14px;${F}font-size:14px;color:#1d1530;font-weight:bold">${h(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>` : ""}
${e.dugme ? `<a href="${h(e.dugme[1])}" style="display:inline-block;background:#7b2cbf;color:#ffffff;text-decoration:none;font-weight:bold;border-radius:10px;padding:11px 20px">${h(e.dugme[0])}</a>` : ""}
${e.alinti ? `<p style="margin:20px 0 4px;font-size:12px;color:#6f6884">Senin mesajın</p><p style="margin:0;padding-left:12px;border-left:3px solid #d9c2f3;color:#5c5470;font-size:13px;white-space:pre-wrap">${h(e.alinti)}</p>` : ""}
</td></tr><tr><td style="padding:16px 26px;border-top:1px solid #e7e2f0;${F}font-size:12px;color:#6f6884">Bu e-posta, Play ProBiz'e ilettiğin talep için gönderildi.<br>Play ProBiz, YBS3159 dersi için hazırlanmış kurgusal bir girişimdir.</td></tr>
</table></td></tr></table></body></html>`;
}

export async function musteriyeGonder(to, e) {
  const user = String(process.env.GMAIL_USER || "").trim();
  const pass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, ""); // Google şifreyi dörtlü gruplar hâlinde gösterir
  if (!user || !pass) throw new EpostaHatasi("AYAR", "Gmail ayarı Vercel'e eklenmemiş (GMAIL_USER, GMAIL_APP_PASSWORD).");
  const posta = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com", port: Number(process.env.SMTP_PORT) || 465, secure: process.env.SMTP_HOST ? false : true,
    auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000
  });
  try {
    await posta.sendMail({ from: { name: "Play ProBiz", address: user }, to: { name: "", address: to }, subject: e.konu, text: duzMetin(e), html: htmlGovde(e) });
  } catch (err) {
    console.error("Gmail gönderim hatası:", err?.code, err?.responseCode);
    if (err?.code === "EAUTH") throw new EpostaHatasi("SIFRE", "Gmail girişi reddetti. Uygulama şifresini kontrol edin.");
    if (err?.code === "EENVELOPE") throw new EpostaHatasi("ADRES", "Müşterinin e-posta adresi geçersiz görünüyor.");
    throw new EpostaHatasi("GONDERIM", "E-posta şu anda gönderilemedi.");
  } finally { posta.close(); }
}
