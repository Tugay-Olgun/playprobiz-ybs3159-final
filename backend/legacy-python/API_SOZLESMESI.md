# Play ProBiz Backend API Sözleşmesi

`public/app.js` ön yüzü aşağıdaki 4 sunucu uç noktasına istek atar. Mevcut uygulama `server.py` (Python 3.12 standart kütüphanesi, sıfır bağımlılık) ile hazırdır. Node.js (`server.js` / Express) veya Vercel Serverless Functions (`api/*.js`) ortamına taşınmak istenirse birebir bu sözleşme uygulanmalıdır.

---

## Ortam Değişkenleri (Sunucu Tarafı — İstemciye Asla Gönderilmez)

- `GEMINI_API_KEY` — Birincil LLM sağlayıcı (varsayılan model: `gemini-2.5-flash`, `GEMINI_MODEL` ile değiştirilebilir)
- `OPENAI_API_KEY` — İkincil LLM sağlayıcı (`GEMINI_API_KEY` yoksa devreye girer; varsayılan model: `gpt-4o-mini`, `OPENAI_MODEL` ile değiştirilebilir)
- `PLAY_PROBIZ_HOST` — Varsayılan: `127.0.0.1` (bulut yayında `0.0.0.0`)
- `PLAY_PROBIZ_PORT` — Varsayılan: `8080` (Render/Railway'de `PORT`)

---

## 1. `GET /api/health`
Ön yüz açılışta sunucunun ve AI anahtarının durumunu kontrol eder.

**Başarılı Yanıt (`200 OK`):**
```json
{
  "ok": true,
  "ai_configured": true,
  "provider": "gemini",
  "model": "gemini-2.5-flash"
}
```
*(API anahtarı yoksa `ai_configured: false`, `provider: null`, `model: null` döner.)*

---

## 2. `POST /api/kural-kurabiyesi`
Kural Kurabiyesi yapay zekâ oyun asistanının çok turlu sohbet uç noktası.
- **Rate Limit:** IP başına 60 saniyede en fazla 20 istek (`429 Too Many Requests`).
- **Sistem Talimatı:** `server.py` içindeki `KURAL_KURABIYESI_SYSTEM_PROMPT` kullanılır (resmî kurallar vs. ev kuralları ayrımı, sürüm farkı kontrolü, Play ProBiz 9 oyunluk katalog bilgisi).

**İstek Gövdesi:**
```json
{
  "selectedGame": "UNO",
  "messages": [
    { "role": "assistant", "content": "Selam, ben Kural Kurabiyesi! 🍪 ..." },
    { "role": "user", "content": "UNO'da +4 üzerine +2 atılır mı?" }
  ]
}
```

**Başarılı Yanıt (`200 OK`):**
```json
{
  "ok": true,
  "reply": "Resmî Mattel UNO kurallarına göre +4 kartının üzerine +2 atılamaz...",
  "model": "gemini-2.5-flash"
}
```

**Hata Yanıtları:**
- `400`: Boş veya geçersiz mesaj formatı (`EMPTY_MESSAGE` / `INVALID_PAYLOAD`)
- `429`: Hız limiti aşıldı (`RATE_LIMITED`)
- `503`: Sunucuda API anahtarı tanımlı değil (`API_KEY_MISSING`) — **Sahte yanıt üretilmez!**
- `502`: Üst LLM API geçici hatası (`UPSTREAM_ERROR`)

---

## 3. `POST /api/mug-analyze`
AI Bardak Stüdyosu için bardak seçimine göre Türkçe slogan ve tasarım yorumu üretir.
- **Rate Limit:** IP başına 60 saniyede en fazla 20 istek.

**İstek Gövdesi:**
```json
{
  "cup_color": "Mor Neon",
  "print_style": "Çerçeveli",
  "universe": "Büyücü Okulu (Hogwarts) Evreni",
  "custom_slogan": ""
}
```

**Başarılı Yanıt (`200 OK`):**
```json
{
  "ok": true,
  "result": {
    "bardak_slogani": "Asanı Kaldır, Kahven Büyülensin!",
    "fotograf_yorumu": "...",
    "baski_kalite_ve_yerlesim_onerisi": "...",
    "uyumlu_icecek_onerisi": "...",
    "hazirlik_suresi_notu": "..."
  }
}
```

---

## 4. `POST /api/wheel/spin`
Global Şans Çarkı için sunucu taraflı adil dilim seçimi ve günlük limit doğrulaması.
- **Kural:** IP başına günde en fazla 5 çevirme (`WHEEL_DAILY_LIMIT = 5`), 8 dilim (`0..7`).

**Başarılı Yanıt (`200 OK`):**
```json
{
  "ok": true,
  "winner_index": 3,
  "remaining": 4
}
```

**Limit Aşımı (`429 Too Many Requests`):**
```json
{
  "ok": false,
  "remaining": 0,
  "message": "Bugünkü 5 Şans Çarkı çevirme hakkınızı kullandınız. Yarın tekrar deneyin!"
}
```

---

## 5. Eski URL Yönlendirmeleri
- `GET /store` veya `/store/` → `302 Found` → `/#magaza`
- `GET /kural-hocasi`, `/rule-referee` → `302 Found` → `/#kural-kurabiyesi`
