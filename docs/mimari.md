# Mimari · Parçalar birbirine nasıl bağlı?

Play ProBiz üç parçadan oluşur: **web sitesi**, **CRM** ve **yapay zekâ uygulaması**. Üçü de **tek bir veritabanını** (Supabase / PostgreSQL) kullanır. Gizli anahtarlar yalnızca sunucuda, Vercel ortam değişkenlerinde durur.

```mermaid
flowchart LR
    subgraph Ziyaretçi
        S["🌐 Web sitesi<br/>playprobiz.vercel.app<br/>(website/)"]
        A["🍪 Kural Kurabiyesi<br/>site paneli · PWA · Electron<br/>(ai-app/src/renderer)"]
    end
    subgraph Vercel["Vercel sunucu fonksiyonları (api/)"]
        R["/api/reservation"]
        C["/api/contact"]
        K["/api/asistan"]
        B["/api/mug-order<br/>/api/mug-status"]
    end
    subgraph Dış servisler
        G["Google Gemini API"]
        M["Resend (e-posta)"]
    end
    DB[("Supabase PostgreSQL<br/>16 tablo · RLS")]
    CRM["📊 CRM paneli<br/>playprobiz-crm.vercel.app<br/>(crm/)"]
    Y["👩‍💼 Yönetici"]

    S -- "rezervasyon formu" --> R
    S -- "Bize Ulaşın formu" --> C
    S -- "bardak tasarımı · durum sorma" --> B
    A -- "soru · öneri · taslak" --> K
    A -- "onaylanan taslak<br/>channel: ai-asistan" --> R
    K -- "bilgi dosyası + istem<br/>JSON şemalı yanıt" --> G
    R -- "service role · RPC" --> DB
    C -- "service role · RPC" --> DB
    B -- "service role · RPC" --> DB
    R -- "bildirim" --> M
    B -- "bildirim" --> M
    C -- "bildirim" --> M
    M -- "e-posta" --> Y
    Y -- "giriş (Supabase Auth)" --> CRM
    CRM -- "publishable key + oturum<br/>RLS: yalnızca crm_admins" --> DB
```

## Veri akışları

| Akış | Yol | Güvenlik |
|---|---|---|
| **Rezervasyon (site)** | `rezervasyon.html` → `POST /api/reservation` → `create_web_reservation()` → `customers` + `reservations` (+ `consents`) → Resend ile ekibe e-posta | Sunucuda alan temizleme, honeypot, IP başına hız sınırı; veritabanı fonksiyonu saat, kişi ve tarih kurallarını tekrar kontrol eder. Kayıt `is_synthetic = false` |
| **Rezervasyon (asistan)** | Asistanın "Masa ayırt" sekmesi → kullanıcı taslağı onaylar → `POST /api/reservation` (`channel: "ai-asistan"`) | Aynı kurallar; ad, telefon ve e-posta sohbetten değil, formdan gelir |
| **Bize Ulaşın** | `iletisim.html` → `POST /api/contact` → `create_web_contact()` → `customers` + `tickets` → Resend ile ekibe e-posta (`reply_to` müşteri) | Aynı koruma katmanları |
| **Bardak siparişi** | `bardak-studyosu.html` → `POST /api/mug-order` → `create_mug_order()` → `customers` + `mug_orders` → CRM'de **Tasarım alındı** | Sunucuda görsel türü ve boyutu kontrol edilir, KVKK onayı zorunludur; aynı e-posta en çok 5 bekleyen sipariş verebilir |
| **Bardak durumu** | CRM'de durum seçilir → tarayıcı `POST /api/mug-status` ile sorar → kullanıcının bildirim paneli | Yalnızca siparişi veren tarayıcıdaki gizli anahtarla sorulur; anahtar CRM rolüne kapalıdır |
| **Club üyeliği** | Kayıt ya da profil kaydı → `POST /api/member` → `save_member()` → `members` → CRM'de **Club üyeleri** | Şifre gönderilmez; kaydı yalnızca üyenin tarayıcısındaki gizli anahtar günceller (veritabanında özeti durur). Okuma yalnızca ekip yöneticisine açık, demo hesabına kapalı |
| **Asistan yanıtı** | Arayüz → `POST /api/asistan` → sistem istemi (`ai-app/src/prompts/`) + bilgi dosyası (`ai-app/src/knowledge/`) → Gemini (JSON şeması) → **sunucuda doğrulama** → arayüz | Anahtar yalnızca Vercel'de. Katalog dışı ürün ve oyun atılır, fiyat ve toplam katalogdan hesaplanır, rezervasyon kuralları kontrol edilir, bilinmeyen soruda iletişim bilgisi eklenir |
| **Müşteriye dönüş** | CRM'de durum değişir ya da yanıt yazılır → `POST /api/bildir` → Gmail (SMTP) → müşteri; kayıt `outbound_emails` | Alıcı ve durum istekten değil veritabanından okunur; yalnızca yönetici gönderebilir; sentetik kayıtlara gitmez |
| **Yönetici asistanı** | CRM → `POST /api/yonetici` (oturum anahtarıyla) → `crm_ozet()` → Gemini → CRM | Oturum doğrulanır, `crm_admins` kontrol edilir, veri kişinin kendi yetkisiyle okunur. Ad, telefon, e-posta gitmez; rakamlar veriyle karşılaştırılır |
| **CRM okuma / yazma** | Tarayıcı → Supabase (publishable key + kullanıcı oturumu) → görünümler (`v_*`) ve fonksiyonlar (`crm_*`) | RLS: yalnızca `crm_admins` tablosundaki kullanıcı veri görür; destek kaydı değişiklikleri tetikleyiciyle günlüklenir |

## Neden böyle?

- **Tek veritabanı:** Sitede yapılan kayıt, CRM sayfası yenilenince görünür. Gerçek ve sentetik kayıtlar `is_synthetic` sütunuyla ayrılır.
- **Yazma yalnızca sunucudan:** Ziyaretçi tarayıcısı veritabanına doğrudan yazamaz. Formlar sunucu fonksiyonlarından geçer; secret key tarayıcıya hiç inmez.
- **Yapay zekâ çıktısına güvenmemek:** Model yalnızca öneri üretir; fiyat, toplam ve kurallar sunucuda katalogdan ve veritabanı kurallarından kontrol edilir.
- **Tek arayüz, üç kanal:** Asistan arayüzü tek bir kaynak koddan (`ai-app/src/renderer`) site paneline, yüklenebilir web uygulamasına (PWA) ve Electron masaüstü uygulamasına dağıtılır.

## Yayın

| Proje | Vercel ayarı | Ortam değişkenleri |
|---|---|---|
| Web sitesi + API | Kök dizin, `outputDirectory: website`, derlemede `ai-app/scripts/site-kopyala.mjs` | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `GEMINI_API_KEY` (isteğe bağlı `GEMINI_MODEL`) |
| CRM | Root Directory = `crm` | Yok (publishable key `crm/src/config.js` içinde; gizli değildir) |
| Windows kurulum dosyası | GitHub Actions (`.github/workflows/ai-app-windows.yml`) → Releases | Yok |

Veritabanı ayrıntıları: [`database/README.md`](../database/README.md) · ER diyagramı: [`er-diyagrami.md`](er-diyagrami.md) · KPI tanımları: [`kpi-tanimlari.md`](kpi-tanimlari.md)
