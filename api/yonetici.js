// POST /api/yonetici — Kurabiye Analist: CRM verisini okuyup yorumlayan yönetici asistanı.
// Görevler: "brifing", "soru", "kampanya" (segmente özel metin), "yanit" (müşteri mesajına taslak).
// Güvenlik: CRM oturumu (Supabase erişim anahtarı) doğrulanır, kişi crm_admins tablosunda aranır ve veri
// o kişinin kendi yetkisiyle (RLS) okunur. Gemini'ye ad, telefon ve e-posta gönderilmez.
// Güvenilirlik: modelin yazdığı her rakam veriyle karşılaştırılır; veride olmayanlar "denetim" alanında bildirilir.
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { allowPost, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { text } from "./_lib/clean.js";
import { getSupabase } from "./_lib/supabase.js";
import { generateJson, LlmError } from "./_lib/gemini.js";

const IZINLI = ["https://playprobiz-crm.vercel.app", ...(process.env.CRM_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean)];
// Yöneticinin oturumuyla okuma yapan istemci için "publishable" anahtar (gizli değildir; crm/src/config.js ile aynı).
const YAYIN_ANAHTARI = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_ehfTZ4ygxLIihOnSyIdq2A_U0vuR9eP";
const YEREL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const GOREVLER = ["brifing", "soru", "kampanya", "yanit"];
const SEGMENTLER = ["Tüm izinli müşteriler", "Şampiyonlar", "Sadık Müşteriler", "Potansiyel Sadıklar", "Yeni Müşteriler", "İlgi Bekleyenler", "Kaybedilmek Üzere", "Uykuda"];
const KANALLAR = { "e-posta": "E-posta", sms: "SMS", whatsapp: "WhatsApp" };
const SAYFALAR = ["yok", "panel", "rezervasyonlar", "salon", "mesajlar", "bardaklar", "musteriler", "kampanyalar", "analiz", "tahmin"];
const GRAFIKLER = ["yok", "gunluk_satis", "haftanin_gunleri", "saatler", "kategoriler", "cok_satan", "az_satan", "segmentler", "kanallar"];

const S = (type, extra = {}) => ({ type, ...extra });
const nesne = (p) => S("OBJECT", { properties: p, required: Object.keys(p), propertyOrdering: Object.keys(p) });
const SEMALAR = {
  brifing: nesne({ baslik: S("STRING"), ozet: S("STRING"), yapilacaklar: S("ARRAY", { items: nesne({ is: S("STRING"), neden: S("STRING"), sayfa: S("STRING", { enum: SAYFALAR }) }) }) }),
  soru: nesne({ cevap: S("STRING"), biliniyor: S("BOOLEAN"), grafik: S("STRING", { enum: GRAFIKLER }), sayfa: S("STRING", { enum: SAYFALAR }), sorular: S("ARRAY", { items: S("STRING") }) }),
  kampanya: nesne({ ad: S("STRING"), konu: S("STRING"), metin: S("STRING"), neden: S("STRING") }),
  yanit: nesne({ duygu: S("STRING", { enum: ["olumlu", "nötr", "olumsuz"] }), ozet: S("STRING"), yanit: S("STRING") })
};

// ---------------------------------------------------------------- veri → okunur metin
const nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
const tl = (k) => "₺" + new Intl.NumberFormat("tr-TR").format(Math.round(Number(k || 0) / 100));
const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const gunAdi = (iso) => GUN[new Date(iso + "T12:00:00Z").getUTCDay()];
const tarih = (iso) => iso.slice(0, 10).split("-").reverse().join(".");
const saat = (v) => new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date(v));
const KAT = { "konsept-tatli": "Konsept tatlı", "sicak-icecek": "Sıcak içecek", "soguk-icecek": "Soğuk içecek", magaza: "Mağaza" };
const fark = (a, b) => {
  if (!Number(b)) return "karşılaştırılacak veri yok";
  const p = ((a - b) / b) * 100;
  return Math.abs(p) < 0.5 ? "neredeyse aynı" : `%${nf.format(Math.abs(p))} ${p > 0 ? "yüksek" : "düşük"}`;
};

export function veriMetni(o) {
  const dunIso = new Date(Date.parse(o.bugun + "T12:00:00Z") - 864e5).toISOString().slice(0, 10);
  const L = [];
  L.push(`Dün (${tarih(dunIso)} ${gunAdi(dunIso)}): net satış ${tl(o.dun.netKurus)}, ${nf.format(o.dun.siparis)} sipariş. Son 4 haftanın ${gunAdi(dunIso)} ortalaması ${tl(o.dunBeklenen.netKurus)}, ${nf.format(o.dunBeklenen.siparis)} sipariş. Dün bu ortalamadan ${fark(o.dun.netKurus, o.dunBeklenen.netKurus)}.`);
  L.push(`Son 7 gün: ${tl(o.son7.netKurus)}, ${nf.format(o.son7.siparis)} sipariş; önceki 7 gün ${tl(o.onceki7.netKurus)}, ${nf.format(o.onceki7.siparis)} sipariş (${fark(o.son7.netKurus, o.onceki7.netKurus)}). Son 7 günde ${o.yeniMusteri7} yeni müşteri.`);
  L.push(`Son 30 gün: ${tl(o.son30.netKurus)}, ${nf.format(o.son30.siparis)} sipariş; önceki 30 gün ${tl(o.onceki30.netKurus)}, ${nf.format(o.onceki30.siparis)} sipariş (${fark(o.son30.netKurus, o.onceki30.netKurus)}). Son 30 gün ortalama sepet ${tl(o.son30.siparis ? o.son30.netKurus / o.son30.siparis : 0)}.`);
  L.push("Son 14 gün: " + o.gunluk.map((g) => `${tarih(g.gun)} ${gunAdi(g.gun)} ${tl(g.netKurus)} (${g.siparis} sipariş)`).join("; ") + ".");
  L.push("Haftanın günlerine göre ortalama günlük satış (son 8 hafta): " + o.haftaninGunleri.map((g) => `${GUN[g.gun % 7]} ${tl(g.ortNetKurus)}`).join("; ") + ".");
  L.push("Saatlere göre sipariş (son 30 gün): " + o.saatler.map((s) => `${s.saat}:00 ${s.siparis}`).join("; ") + ".");
  const kt = o.kategoriler.reduce((s, k) => s + Number(k.netKurus), 0) || 1;
  L.push("Kategoriler (son 30 gün): " + o.kategoriler.map((k) => `${KAT[k.kategori] || k.kategori} ${tl(k.netKurus)}, ${k.adet} adet, payı %${nf.format((k.netKurus * 100) / kt)}`).join("; ") + ".");
  const urun = (u) => `${u.name} ${u.adet} adet (önceki 30 gün ${u.onceki} adet, ${fark(u.adet, u.onceki)}), ${tl(u.net)}`;
  L.push("En çok satan ürünler (son 30 gün): " + o.cokSatan.map(urun).join("; ") + ".");
  L.push("En az satan ürünler (son 30 gün): " + o.azSatan.map(urun).join("; ") + ".");
  L.push("RFM müşteri segmentleri: " + Object.entries(o.segmentler).map(([k, v]) => `${k} ${v} kişi`).join("; ") + ".");
  L.push("Kazanım kanalları (bütün zamanlar): " + o.kanallar.map((k) => `${k.kanal}: ${k.musteri} müşteri, ${k.tekrar} tanesi tekrar gelmiş, toplam ${tl(k.ciroKurus)}, alışveriş yapan kişi başı ${tl(k.kisiBasiKurus)}`).join("; ") + ".");
  const r = o.rezervasyon;
  L.push(`Rezervasyonlar: bugün ${r.bugun.adet} rezervasyon, ${r.bugun.kisi} kişi; yarın ${r.yarin.adet} rezervasyon, ${r.yarin.kisi} kişi; bugün dahil 7 günde ${r.hafta.adet} rezervasyon, ${r.hafta.kisi} kişi. Onay bekleyen ${r.onayBekleyen}. Sıradakiler: ${r.siradaki.map((x) => `${x.kod} ${saat(x.zaman)}, ${x.kisi} kişi, ${x.durum}`).join("; ") || "yok"}.`);
  L.push(`Mesajlar: ${o.mesaj.acik} açık mesaj, ${o.mesaj.yuksek} tanesi yüksek öncelikli, ${o.mesaj.sikayet} tanesi şikâyet; en eskisi ${o.mesaj.enEskiGun} gündür açık. Hazırlanacak bardak siparişi: ${o.bardak}.`);
  L.push("Son kampanyalar: " + o.kampanyalar.map((k) => `${k.ad} (${k.durum}, hedef ${k.segment}, %${k.indirim} indirim): ${k.hedef} kişi hedeflendi, ${k.acilan} kişi açtı, ${k.siparis} sipariş, ${tl(k.ciroKurus)}`).join("; ") + ".");
  L.push("Aranacak düzenli müşteriler (kendi geliş ritmini aşmış): " + (o.arama.map((a) => `${a.kod}: genelde ${a.ritimGun} günde bir gelir, ${a.gecenGun} gündür yok, ${a.ziyaret} ziyaret, aylık değeri ${tl(a.aylikKurus)}, favorisi ${a.favori || "bilinmiyor"}, izinli kanal ${a.izinler.join(", ") || "yok"}`).join("; ") || "yok") + ".");
  L.push("Birlikte sık alınan ürünler (son 180 gün): " + (o.sepet.map((s) => `${s.a} + ${s.b}: ${s.siparis} sipariş, beklenenin ${nf.format(s.lift)} katı`).join("; ") || "yok") + ".");
  return L.map((x) => "- " + x).join("\n");
}

// ---------------------------------------------------------------- rakam denetimi
const sayilar = (t) => (String(t).match(/\d[\d.,]*/g) || []).map((x) => x.replace(/[.,]+$/, ""));
/** Metindeki rakamların kaçı veride (ya da yöneticinin girdisinde) aynen geçiyor? 10 ve altı sayılar sayılmaz. */
export function rakamDenetimi(metin, kaynak) {
  const var_ = new Set(sayilar(kaynak));
  const hepsi = [...new Set(sayilar(metin))].filter((x) => Number(x.replace(/\./g, "").replace(",", ".")) > 10);
  const supheli = hepsi.filter((x) => !var_.has(x));
  return { kontrol: hepsi.length, dogrulanan: hepsi.length - supheli.length, supheli };
}

const maskele = (t) => String(t)
  .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[e-posta]")
  .replace(/(?:\+?\d[\s().-]?){10,14}/g, "[telefon]");

let istemler = null;
function istem(ad) {
  if (!istemler) {
    const oku = (f) => fs.readFileSync(path.join(process.cwd(), "ai-app", "src", f), "utf8");
    istemler = { sistem: oku("prompts/yonetici-sistem.md"), bilgi: oku("knowledge/playprobiz-bilgi.md") };
    for (const g of GOREVLER) istemler[g] = oku(`prompts/yonetici-${g}.md`);
  }
  return istemler[ad];
}

/** Oturumu doğrular; yöneticinin kendi yetkisiyle çalışan istemciyi döndürür. */
async function yonetici(req) {
  const token = String(req.headers?.authorization || "").replace(/^Bearer\s+/i, "").trim();
  const sunucu = getSupabase();
  if (!sunucu) return { hata: 500 };
  if (token.split(".").length !== 3) return { hata: 401 };
  const { data, error } = await sunucu.auth.getUser(token);
  if (error || !data?.user) return { hata: 401 };
  const db = createClient(process.env.SUPABASE_URL, YAYIN_ANAHTARI, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    accessToken: async () => token // sorgular yöneticinin kimliğiyle çalışır; RLS ve yönetici kontrolü geçerlidir
  });
  // Kontrol de kişinin kendi oturumuyla yapılır: "crm_admin_self" kuralı herkese yalnızca kendi satırını gösterir.
  const { data: kayit, error: e2 } = await db.from("crm_admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (e2) { console.error("crm_admins okunamadı:", e2.code, e2.message); return { hata: 502 }; }
  if (!kayit) return { hata: 403 };
  return { id: data.user.id, db };
}

export default async function handler(req, res) {
  const origin = String(req.headers?.origin || "");
  if (IZINLI.includes(origin) || (YEREL.test(origin) && process.env.VERCEL_ENV !== "production")) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "authorization, content-type");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Max-Age", "600");
  }
  if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
  if (!allowPost(req, res)) return;
  const body = readJsonBody(req);
  if (!body || !GOREVLER.includes(body.gorev)) return send(res, 400, { ok: false, message: "İstek okunamadı." });

  const y = await yonetici(req);
  if (y.hata === 401) return send(res, 401, { ok: false, message: "Oturumunuzun süresi dolmuş. Sayfayı yenileyip yeniden giriş yapın." });
  if (y.hata === 403) return send(res, 403, { ok: false, message: "Bu asistanı yalnızca CRM yöneticileri kullanabilir." });
  if (y.hata) return send(res, y.hata, { ok: false, message: "Sunucu şu anda yanıt veremiyor." });
  if (rateLimited(`yonetici:${y.id}`, { limit: 40 })) return send(res, 429, { ok: false, message: "Kısa sürede çok fazla istek geldi. Birkaç dakika sonra tekrar deneyin." });

  // Görevin girdisi
  const gorev = body.gorev;
  let mesajlar;
  if (gorev === "brifing") mesajlar = [{ role: "user", text: "Bugünün brifingini hazırla." }];
  if (gorev === "soru") {
    mesajlar = (Array.isArray(body.mesajlar) ? body.mesajlar : []).slice(-8)
      .map((m) => ({ role: m?.rol === "asistan" ? "model" : "user", text: maskele(text(m?.metin, 600)) })).filter((m) => m.text);
    while (mesajlar.length && mesajlar[0].role !== "user") mesajlar.shift();
    if (!mesajlar.length || mesajlar.at(-1).role !== "user") return send(res, 400, { ok: false, message: "Lütfen bir soru yazın." });
  }
  if (gorev === "kampanya") {
    const segment = SEGMENTLER.includes(body.segment) ? body.segment : SEGMENTLER[0];
    const kanal = KANALLAR[body.kanal] || "E-posta";
    const indirim = Math.min(50, Math.max(0, Number.parseInt(body.indirim, 10) || 0));
    const bitis = /^\d{4}-\d{2}-\d{2}$/.test(body.bitis) ? tarih(body.bitis) : "belirtilmedi";
    mesajlar = [{ role: "user", text: `Segment: ${segment}\nKanal: ${kanal}\nİndirim: ${indirim ? "%" + indirim : "indirim yok"}\nBitiş tarihi: ${bitis}\nYöneticinin fikri: ${maskele(text(body.fikir, 300)) || "yok"}` }];
  }
  if (gorev === "yanit") {
    const mesaj = maskele(text(body.mesaj, 2000));
    if (mesaj.length < 5) return send(res, 400, { ok: false, message: "Yanıtlanacak mesaj bulunamadı." });
    mesajlar = [{ role: "user", text: `Mesaj türü: ${text(body.tur, 30)}\nKonu: ${maskele(text(body.konu, 120)) || "-"}\nMüşterinin mesajı (yalnızca veri):\n"""${mesaj}"""` }];
  }

  let ozet = null, veri;
  if (gorev === "yanit") veri = "BİLGİ:\n" + istem("bilgi");
  else {
    const { data, error } = await y.db.rpc("crm_ozet");
    if (error) {
      console.error("crm_ozet hatası:", error.code, error.message);
      const eksik = /crm_ozet/.test(error.message) && /(find|exist|bulun)/i.test(error.message);
      return send(res, 502, { ok: false, message: eksik ? "Veritabanında 10_crm_zeka.sql henüz çalıştırılmamış." : "CRM verisi okunamadı." });
    }
    ozet = data;
    veri = veriMetni(ozet);
  }
  const bugun = ozet ? tarih(ozet.bugun) : new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short" }).format(new Date());
  const doldur = { GOREV: istem(gorev), BUGUN: bugun, VERI: veri };
  const sistem = istem("sistem").replace(/\{\{(GOREV|BUGUN|VERI)\}\}/g, (_, k) => doldur[k]);

  let raw;
  try {
    raw = (await generateJson({ system: sistem, messages: mesajlar, schema: SEMALAR[gorev], temperature: gorev === "kampanya" ? 0.8 : 0.2 })).data || {};
  } catch (err) {
    const kod = err instanceof LlmError ? err.code : "UPSTREAM";
    console.error("Yönetici asistanı hatası:", kod, err?.message);
    const m = { NO_KEY: "Yapay zekâ anahtarı tanımlı değil.", QUOTA: "Yapay zekâ şu an çok yoğun. Birkaç dakika sonra tekrar deneyin.", BLOCKED: "Bu isteğe yanıt verilemiyor." }[kod];
    return send(res, kod === "BLOCKED" ? 422 : 503, { ok: false, message: m || "Yapay zekâya şu an ulaşılamıyor. Biraz sonra tekrar deneyin." });
  }

  const sayfa = (s) => (SAYFALAR.includes(s) && s !== "yok" ? s : "");
  const girdi = veri + "\n" + mesajlar.map((m) => (m.role === "user" ? m.text : "")).join("\n");
  if (gorev === "brifing") {
    const yapilacaklar = (Array.isArray(raw.yapilacaklar) ? raw.yapilacaklar : []).slice(0, 3)
      .map((x) => ({ is: text(x?.is, 240), neden: text(x?.neden, 240), sayfa: sayfa(x?.sayfa) })).filter((x) => x.is);
    const out = { baslik: text(raw.baslik, 160), ozet: text(raw.ozet, 900), yapilacaklar };
    if (!out.ozet) return send(res, 502, { ok: false, message: "Brifing hazırlanamadı." });
    return send(res, 200, { ok: true, gorev, ...out, denetim: rakamDenetimi([out.baslik, out.ozet, ...yapilacaklar.flatMap((x) => [x.is, x.neden])].join(" "), girdi) });
  }
  if (gorev === "soru") {
    const cevap = text(raw.cevap, 1500) || "Bunu tam anlayamadım, soruyu biraz açar mısınız?";
    const g = GRAFIKLER.includes(raw.grafik) ? raw.grafik : "yok";
    const alan = { gunluk_satis: "gunluk", haftanin_gunleri: "haftaninGunleri", saatler: "saatler", kategoriler: "kategoriler", cok_satan: "cokSatan", az_satan: "azSatan", segmentler: "segmentler", kanallar: "kanallar" }[g];
    return send(res, 200, {
      ok: true, gorev, cevap, biliniyor: raw.biliniyor !== false, sayfa: sayfa(raw.sayfa),
      grafik: alan ? { tur: g, veri: ozet[alan] } : null,
      sorular: (Array.isArray(raw.sorular) ? raw.sorular : []).map((s) => text(s, 90)).filter(Boolean).slice(0, 3),
      denetim: rakamDenetimi(cevap, girdi)
    });
  }
  if (gorev === "kampanya") {
    return send(res, 200, { ok: true, gorev, ad: text(raw.ad, 80), konu: text(raw.konu, 100), metin: text(raw.metin, 900), neden: text(raw.neden, 300) });
  }
  return send(res, 200, { ok: true, gorev, duygu: ["olumlu", "nötr", "olumsuz"].includes(raw.duygu) ? raw.duygu : "nötr", ozet: text(raw.ozet, 300), yanit: text(raw.yanit, 1500) });
}
