# Play ProBiz — Board Game & Dessert Café

**Bandırma'da üniversite öğrencilerine masa ücreti olmadan kutu oyunu, oyun temalı konsept tatlılar ve yapay zekâ destekli kafe deneyimi sunan kurgusal bir girişim.**

YBS3159 Üretici Yapay Zekâ dersi final projesi · Team ProBiz

> 🚧 **Proje geliştirme aşamasındadır.** Bu README, proje ilerledikçe güncellenecektir.

---

## Proje parçaları

| Parça | Klasör | Durum |
|---|---|---|
| 1. Web sitesi (front-end) | `website/` | 11 ayrı sayfa (Galeri ve İletişim dahil), ortak tasarım token'ları ve erişilebilir navigasyon (İstem 08–09); rezervasyon ve iletişim formları sunucuya bağlı (İstem 11) |
| 1. Web sitesi (back-end) | `api/` | Vercel sunucu fonksiyonları: `/api/reservation`, `/api/contact` → Supabase + Resend e-posta (İstem 11). Kurulum: `docs/kurulum-vercel-resend.md` |
| Eski sunucu (arşiv) | `backend/legacy-python/` | Antigravity'nin ürettiği Python sunucusu; yalnızca karşılaştırma için saklanıyor |
| Veritabanı | `database/` | Supabase (PostgreSQL) şeması: 13 tablo, RLS, web formu fonksiyonları, ürün ve oyun kataloğu (İstem 10); sabit seed'li sentetik veri (`seed/`) ve CRM analiz katmanı (İstem 12) |
| 2. CRM paneli | `crm/` | 8 sayfa: giriş, yönetici paneli, rezervasyonlar, gelen mesajlar (İstem 13); müşteriler, 360° profil, kampanyalar, analitik — RFM ve kohort (İstem 14). Canlı: https://playprobiz-crm.vercel.app. Ayrıntı: `crm/README.md`, KPI tanımları: `docs/kpi-tanimlari.md` |
| 3. Yapay zekâ uygulaması | `ai-app/` + `api/asistan.js` | **Kural Kurabiyesi**: Gemini tabanlı asistan; soru yanıtlama, oyun + tatlı önerisi ve CRM'e düşen rezervasyon. Sitede her sayfada "🍪 Asistan" düğmesi, masaüstüne kurulabilen uygulama (PWA + Electron). Bilgi dosyası: `ai-app/src/knowledge/`, istemler: `ai-app/src/prompts/` (İstem 16–18). Ayrıntı: `ai-app/README.md` |
| Mobil prototip | `mobil-prototip/` | Tek dosyalık mobil uygulama prototipi |
| Belgeler | `docs/` | İstem kitapçığı ve istem arşivi |

## Bağlantılar

- Canlı site: https://playprobiz.vercel.app
- CRM paneli: https://playprobiz-crm.vercel.app (yalnızca yönetici girişiyle; test hesabı bilgisi aşağıda verilecek)
- Kural Kurabiyesi uygulama olarak yükle (Chrome / Edge / Brave → 📲 Yükle): https://playprobiz.vercel.app/asistan/index.html?yukle=1
- Kural Kurabiyesi Windows kurulum dosyası (Electron): https://github.com/Tugay-Olgun/playprobiz-ybs3159-final/releases/latest/download/Kural-Kurabiyesi-Kurulum.exe
- Tanıtım videosu: _eklenecek_

## Ekip

| Üye | Rol |
|---|---|
| Ayça Bekçi | Kurucu Ortak · Menü, Etkinlik & Topluluk |
| Tugay Olgun | Kurucu Ortak · Operasyon & Teknoloji |
| Buse Naz Yürek | Kurucu Ortak · Marka & Deneyim Tasarımı |

---

_Not: Projedeki işletme, müşteri kayıtları ve görseller kurgusaldır. Yapay zekâ ile üretilen mekân ve ürün görselleri konsept görsellerdir._
