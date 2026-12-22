// POST /api/asistan — Kural Kurabiyesi yapay zekâ asistanı (web sitesi ve masaüstü uygulaması ortak kullanır).
// Görevler: "sohbet" (soru yanıtlama + sınıflandırma), "oneri" (oyun + tatlı + içecek), "rezervasyon" (doğal dilden taslak).
// Model çıktısı sunucuda doğrulanır: katalog dışı ürün/oyun atılır, fiyatlar ve toplam katalogdan hesaplanır,
// rezervasyon kuralları kontrol edilir. Onaylanan rezervasyon /api/reservation ile "ai-asistan" kanalından CRM'e yazılır.
import { allowPost, clientIp, rateLimited, readJsonBody, send } from "./_lib/http.js";
import { text } from "./_lib/clean.js";
import { buildSystemPrompt, loadKnowledge, istanbulNow, addDays, weekday } from "./_lib/bilgi.js";
import { generateJson, LlmError } from "./_lib/gemini.js";

const GOREVLER = ["sohbet", "oneri", "rezervasyon"];
const KONULAR = ["menu", "saat", "rezervasyon", "oyun-kurali", "oyun-onerisi", "etkinlik", "club", "magaza", "iletisim", "bardak", "diger"];
const YONLENDIRME = ["yok", "rezervasyon", "oneri", "iletisim", "menu", "oyunlar"];
const ILETISIM = "Bize +90 (266) 714 00 42 numarasından ya da https://playprobiz.vercel.app/iletisim.html adresindeki Bize Ulaşın formundan ulaşabilirsin.";
const MAX_MESAJ = 10;
const MAX_UZUNLUK = 600;

// ---------------------------------------------------------------- JSON şemaları (Gemini responseSchema)
const S = (type, extra = {}) => ({ type, ...extra });
const SCHEMAS = {
  sohbet: S("OBJECT", {
    properties: {
      cevap: S("STRING"),
      biliniyor: S("BOOLEAN"),
      konu: S("STRING", { enum: KONULAR }),
      yonlendirme: S("STRING", { enum: YONLENDIRME }),
      odak_oyun: S("STRING")
    },
    required: ["cevap", "biliniyor", "konu", "yonlendirme"],
    propertyOrdering: ["cevap", "biliniyor", "konu", "yonlendirme", "odak_oyun"]
  }),
  oneri: S("OBJECT", {
    properties: {
      cevap: S("STRING"),
      kisi_sayisi: S("INTEGER"),
      oyun_slug: S("STRING"),
      oyun_neden: S("STRING"),
      tatlilar: S("ARRAY", { items: S("OBJECT", { properties: { id: S("STRING"), adet: S("INTEGER") }, required: ["id", "adet"] }) }),
      icecekler: S("ARRAY", { items: S("OBJECT", { properties: { id: S("STRING"), adet: S("INTEGER") }, required: ["id", "adet"] }) })
    },
    required: ["cevap", "kisi_sayisi", "oyun_slug", "oyun_neden", "tatlilar", "icecekler"],
    propertyOrdering: ["cevap", "kisi_sayisi", "oyun_slug", "oyun_neden", "tatlilar", "icecekler"]
  }),
  rezervasyon: S("OBJECT", {
    properties: {
      cevap: S("STRING"),
      tur: S("STRING", { enum: ["masa", "etkinlik"] }),
      tarih: S("STRING"),
      saat: S("STRING"),
      kisi: S("INTEGER"),
      oyun: S("STRING"),
      etkinlik_turu: S("STRING"),
      grup_adi: S("STRING"),
      not: S("STRING"),
      eksik: S("ARRAY", { items: S("STRING") })
    },
    required: ["cevap", "tur", "tarih", "saat", "kisi", "oyun", "eksik"],
    propertyOrdering: ["cevap", "tur", "tarih", "saat", "kisi", "oyun", "etkinlik_turu", "grup_adi", "not", "eksik"]
  })
};

const fmtTL = (kurus) => `${new Intl.NumberFormat("tr-TR").format(Math.round(kurus / 100))} ₺`;
const int = (v, min, max, def) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};

// ---------------------------------------------------------------- doğrulama: öneri
export function dogrulaOneri(raw, k) {
  const duzeltmeler = [];
  const kisi = int(raw.kisi_sayisi, 0, 80, 0);
  let oyun = k.oyunBySlug.get(String(raw.oyun_slug || "").toLowerCase().trim());
  let neden = text(raw.oyun_neden, 300);
  const uyar = (o) => !kisi || (kisi >= o.min_oyuncu && kisi <= o.max_oyuncu);
  if (!oyun) {
    duzeltmeler.push("Önerilen oyun katalogda yoktu; katalogdan uygun bir oyun seçildi.");
  } else if (!uyar(oyun)) {
    duzeltmeler.push(`${oyun.ad} ${oyun.oyuncu} oynanıyor; ${kisi} kişilik grup için uygun bir oyunla değiştirildi.`);
    oyun = null;
  }
  if (!oyun) {
    // kişi sayısına uyan, aralığı en dar olan (gruba en "özel") oyun
    oyun = [...k.oyunBySlug.values()].filter(uyar).sort((a, b) => (a.max_oyuncu - a.min_oyuncu) - (b.max_oyuncu - b.min_oyuncu))[0] || k.oyunBySlug.get("uno");
    neden = `${oyun.oyuncu} oynanabilen, ${oyun.sure} süren bir oyun: ${oyun.aciklama}`;
  }
  const kalemler = [];
  const ekle = (arr, kategoriler, maxCesit) => {
    const seen = new Set();
    for (const it of Array.isArray(arr) ? arr : []) {
      const m = k.menuById.get(String(it?.id || "").trim());
      if (!m || !kategoriler.includes(m.kategori)) { if (it?.id) duzeltmeler.push(`Katalogda olmayan bir ürün (${text(it.id, 40)}) öneriden çıkarıldı.`); continue; }
      if (seen.has(m.id) || seen.size >= maxCesit) continue;
      seen.add(m.id);
      const adet = int(it.adet, 1, 30, 1);
      kalemler.push({ id: m.id, ad: m.ad, kategori: m.kategori, adet, birim_kurus: m.fiyat_kurus, tutar_kurus: adet * m.fiyat_kurus, oyun_eslesmesi: m.oyun_eslesmesi || "" });
    }
  };
  ekle(raw.tatlilar, ["konsept-tatli"], 3);
  ekle(raw.icecekler, ["sicak-icecek", "soguk-icecek"], 3);
  const toplam = kalemler.reduce((s, x) => s + x.tutar_kurus, 0);
  return {
    kisi,
    oyun: { slug: oyun.slug, ad: oyun.ad, oyuncu: oyun.oyuncu, sure: oyun.sure, neden },
    kalemler: kalemler.map((x) => ({ ...x, birim: fmtTL(x.birim_kurus), tutar: fmtTL(x.tutar_kurus) })),
    toplam_kurus: toplam,
    toplam: fmtTL(toplam),
    kisi_basi: kisi ? fmtTL(toplam / kisi) : null,
    duzeltmeler
  };
}

// ---------------------------------------------------------------- doğrulama: rezervasyon
export function dogrulaRezervasyon(raw, k, now = new Date()) {
  const tur = raw.tur === "etkinlik" ? "etkinlik" : "masa";
  const tarih = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.tarih || "")) ? String(raw.tarih) : "";
  let saat = String(raw.saat || "").trim();
  if (/^\d{1,2}$/.test(saat)) saat = saat.padStart(2, "0") + ":00";
  if (/^\d{1}:\d{2}$/.test(saat)) saat = "0" + saat;
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(saat)) saat = "";
  const kisi = int(raw.kisi, 0, 200, 0);
  const oyunAd = text(raw.oyun, 60);
  const oyun = [...k.oyunBySlug.values()].find((o) => o.ad.toLocaleLowerCase("tr") === oyunAd.toLocaleLowerCase("tr"));
  const taslak = {
    tur, tarih, saat, kisi,
    oyun: tur === "masa" && oyun ? oyun.ad : "",
    etkinlikTuru: tur === "etkinlik" ? text(raw.etkinlik_turu, 80) : "",
    grupAdi: tur === "etkinlik" ? text(raw.grup_adi, 100) : "",
    not: text(raw.not, 500)
  };
  const eksik = [];
  if (!tarih) eksik.push("tarih");
  if (!saat) eksik.push("saat");
  if (!kisi) eksik.push("kisi");
  if (tur === "etkinlik" && !taslak.grupAdi) eksik.push("grup_adi");

  const sorunlar = [];
  if (tarih && !Number.isNaN(Date.parse(tarih + "T00:00:00Z"))) {
    const { iso } = istanbulNow(now);
    if (tarih < iso) sorunlar.push("Geçmiş bir tarihe rezervasyon yapılamaz.");
    else if (tarih > addDays(iso, 90)) sorunlar.push("Rezervasyonlar en fazla 90 gün sonrası için alınır.");
    const hs = weekday(tarih) === 0 || weekday(tarih) === 6;
    const kapanis = hs ? "23:30" : "22:30";
    if (saat && (saat < "11:00" || saat > kapanis)) sorunlar.push(`${hs ? "Hafta sonu" : "Hafta içi"} rezervasyon saatleri 11:00–${kapanis}.`);
    if (saat && tarih >= iso) {
      const at = new Date(`${tarih}T${saat}:00+03:00`).getTime();
      if (at - now.getTime() < 3600 * 1000) sorunlar.push("Rezervasyon en az 1 saat önceden yapılmalı.");
    }
  }
  if (kisi) {
    if (tur === "masa" && kisi > 14) sorunlar.push("Masa rezervasyonu 1–14 kişi içindir; daha kalabalık gruplar için etkinlik rezervasyonu seçilmeli.");
    if (tur === "etkinlik" && (kisi < 6 || kisi > 80)) sorunlar.push("Etkinlik rezervasyonu 6–80 kişi içindir.");
  }
  return { taslak, eksik, sorunlar: [...new Set(sorunlar)], hazir: !eksik.length && !sorunlar.length };
}

// ---------------------------------------------------------------- istek gövdesi
function normalizeMessages(list) {
  if (!Array.isArray(list)) return null;
  const out = [];
  for (const m of list.slice(-MAX_MESAJ)) {
    const role = m?.rol === "asistan" ? "model" : m?.rol === "kullanici" ? "user" : null;
    const t = text(m?.metin, MAX_UZUNLUK);
    if (role && t) out.push({ role, text: t });
  }
  while (out.length && out[0].role !== "user") out.shift(); // Gemini konuşmanın kullanıcıyla başlamasını ister
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

export default async function handler(req, res) {
  if (!allowPost(req, res)) return;
  if (rateLimited(`ai:${clientIp(req)}`, { limit: 30, windowMs: 10 * 60 * 1000 })) {
    return send(res, 429, { ok: false, message: "Kısa sürede çok fazla soru geldi. Birkaç dakika sonra tekrar dene. 🍪" });
  }
  const body = readJsonBody(req);
  if (!body) return send(res, 400, { ok: false, message: "İstek okunamadı." });
  const gorev = GOREVLER.includes(body.gorev) ? body.gorev : "sohbet";
  const mesajlar = normalizeMessages(body.mesajlar);
  if (!mesajlar) return send(res, 400, { ok: false, message: "Lütfen bir soru yaz." });

  let k;
  try {
    k = loadKnowledge();
  } catch (err) {
    console.error("Bilgi dosyaları okunamadı:", err?.message);
    return send(res, 500, { ok: false, message: "Asistan şu an hazır değil. " + ILETISIM });
  }

  let ek = "";
  if (gorev === "sohbet") {
    const odak = text(body.odakOyun, 30).toLowerCase();
    const o = k.oyunBySlug.get(odak);
    if (o) ek = `Kullanıcının seçtiği odak oyun: ${o.ad}. Soru belirsizse bu oyunla ilgili olduğunu varsay.`;
    else if (odak === "satranc") ek = "Kullanıcının seçtiği odak oyun: Satranç.";
  }
  if (gorev === "rezervasyon" && body.taslak && typeof body.taslak === "object") {
    ek = `Şu ana kadarki taslak (kullanıcı formda düzenlemiş olabilir): ${JSON.stringify({
      tur: text(body.taslak.tur, 10), tarih: text(body.taslak.tarih, 10), saat: text(body.taslak.saat, 5), kisi: int(body.taslak.kisi, 0, 200, 0), oyun: text(body.taslak.oyun, 60)
    })}`;
  }

  let out;
  try {
    out = await generateJson({ system: buildSystemPrompt(gorev, ek), messages: mesajlar, schema: SCHEMAS[gorev], temperature: gorev === "sohbet" ? 0.3 : 0.4 });
  } catch (err) {
    const code = err instanceof LlmError ? err.code : "UPSTREAM";
    console.error("Asistan hatası:", code, err?.message);
    if (code === "NO_KEY") return send(res, 503, { ok: false, message: "Asistan henüz yapılandırılmadı (yapay zekâ anahtarı tanımlı değil). " + ILETISIM });
    if (code === "QUOTA") return send(res, 503, { ok: false, message: "Asistan şu an çok yoğun. Birkaç dakika sonra tekrar dene. " + ILETISIM });
    if (code === "BLOCKED") return send(res, 200, { ok: true, gorev, cevap: "Bu soruya yanıt veremiyorum. Play ProBiz'in menüsü, oyunları ya da rezervasyon hakkında sorabilirsin. 🎲", biliniyor: false, konu: "diger", yonlendirme: "yok" });
    return send(res, 502, { ok: false, message: "Asistana şu an ulaşılamıyor. Lütfen biraz sonra tekrar dene. " + ILETISIM });
  }
  const raw = out.data || {};
  let cevap = text(raw.cevap, 1500) || "Bunu tam anlayamadım, biraz daha açar mısın?";

  if (gorev === "sohbet") {
    const biliniyor = raw.biliniyor !== false;
    if (!biliniyor && !/714 00 42|iletisim\.html|Bize Ulaşın/i.test(cevap)) cevap += " " + ILETISIM;
    const odak = text(raw.odak_oyun, 30).toLowerCase();
    return send(res, 200, {
      ok: true, gorev, cevap, biliniyor,
      konu: KONULAR.includes(raw.konu) ? raw.konu : "diger",
      yonlendirme: YONLENDIRME.includes(raw.yonlendirme) ? raw.yonlendirme : "yok",
      odakOyun: k.oyunBySlug.has(odak) || odak === "satranc" ? odak : ""
    });
  }
  if (gorev === "oneri") {
    const oneri = dogrulaOneri(raw, k);
    return send(res, 200, { ok: true, gorev, cevap, oneri });
  }
  const r = dogrulaRezervasyon(raw, k);
  if (r.sorunlar.length && !r.sorunlar.every((s) => cevap.includes(s))) cevap += " ⚠️ " + r.sorunlar.join(" ");
  return send(res, 200, { ok: true, gorev, cevap, ...r });
}
