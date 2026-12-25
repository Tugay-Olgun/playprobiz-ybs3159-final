// Ortak HTTP yardımcıları: yanıt biçimi, gövde okuma, basit hız sınırı.

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

/** Yalnızca POST kabul eder; değilse 405 döndürür ve false verir. */
export function allowPost(req, res) {
  if (req.method === "POST") return true;
  res.setHeader("Allow", "POST");
  send(res, 405, { ok: false, message: "Bu adres yalnızca POST isteği kabul eder." });
  return false;
}

const MAX_BODY_CHARS = 10_000;

/** JSON gövdesini nesne olarak döndürür; geçersizse null. Görsel taşıyan uç noktalar sınırı yükseltebilir. */
export function readJsonBody(req, maxChars = MAX_BODY_CHARS) {
  let body = req.body;
  if (typeof body === "string") {
    if (body.length > maxChars) return null;
    try {
      body = JSON.parse(body);
    } catch {
      return null;
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  if (JSON.stringify(body).length > maxChars) return null;
  return body;
}

export function clientIp(req) {
  const fwd = req.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "bilinmiyor";
}

/*
 * Basit hız sınırı: aynı IP'den belirli sürede en fazla N istek.
 * Not: Vercel her sunucu örneğinde ayrı bellek tutar; bu yüzden bu sınır "en iyi çaba"dır.
 * Asıl koruma honeypot alanı ve veritabanındaki doğrulamadır.
 */
const buckets = new Map();
export function rateLimited(key, { limit = 8, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return true;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
  return false;
}
