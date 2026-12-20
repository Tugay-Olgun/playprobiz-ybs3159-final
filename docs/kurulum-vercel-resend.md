# Kurulum: Vercel (site + sunucu) ve Resend (e-posta)

Bu belge, sitenin internette yayınlanması ve formların veritabanına kaydedilmesi için gereken kurulumu anlatır. Gizli anahtarlar **yalnızca Vercel'deki ortam değişkenlerine** girilir; koda, GitHub'a veya sohbet/mesajlara asla yazılmaz.

## Mimari

```
Ziyaretçi (tarayıcı)
   │  rezervasyon.html / iletisim.html formu
   ▼
Vercel ─ /api/reservation , /api/contact   (api/*.js — Node.js 20)
   │  service role anahtarıyla
   ├──► Supabase: create_web_reservation / create_web_contact  →  reservations / tickets tabloları
   └──► Resend: ekibe bildirim e-postası
                                      ▲
CRM paneli (sonraki adım) ────────────┘ aynı Supabase veritabanını okur
```

## 1. Resend (e-posta)

1. https://resend.com → **Sign up** → GitHub ile giriş.
2. Sol menü **API Keys** → **Create API Key** → ad: `playprobiz-vercel`, izin: **Sending access** → **Add**.
3. Çıkan `re_...` anahtarını kopyalayın ve 2. bölümde Vercel'e yapıştırana kadar sayfayı kapatmayın. Resend bu anahtarı bir daha göstermez.

> Ücretsiz planda alan adı (domain) doğrulamadan e-posta yalnızca **Resend hesabını açtığınız adrese** gönderilebilir. Bu yüzden bildirimler ekibe gider (`CONTACT_TO_EMAIL`). Müşteriye otomatik onay e-postası için alan adı doğrulaması gerekir.

## 2. Vercel (yayın)

1. https://vercel.com → **Sign Up** → **Hobby** → **Continue with GitHub**.
2. **Add New… → Project** → `playprobiz-ybs3159-final` deposunun yanında **Import**.
3. Ayarlar:
   - **Framework Preset:** Other
   - **Root Directory:** `./` (değiştirmeyin)
   - Build ve Output ayarlarına dokunmayın; `vercel.json` sitenin `website/` klasöründen yayınlanmasını sağlar.
4. **Environment Variables** bölümüne şu dört değişkeni ekleyin (Key, Value, **Add**):

| Key | Value nereden? |
|---|---|
| `SUPABASE_URL` | Supabase → Project Settings → Data API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API Keys → **Secret key** (`sb_secret_...`) |
| `RESEND_API_KEY` | 1. bölümde oluşturulan `re_...` anahtarı |
| `CONTACT_TO_EMAIL` | Resend hesabını açtığınız e-posta adresi |

5. **Deploy** → 1–2 dakika sonra `https://<proje-adı>.vercel.app` adresi açılır.

Sonraki her `git push` işleminden sonra Vercel siteyi otomatik olarak yeniden yayınlar.

## 3. Canlı test

1. Sitede **Rezervasyon** sayfası → masa formunu doldurun → **Talebi Gönder** → `RZV-000…` kodu görünmeli.
2. Supabase → **Table Editor → reservations** → kayıt `beklemede` durumuyla görünmeli.
3. `CONTACT_TO_EMAIL` kutusuna "🎲 Yeni masa rezervasyonu — RZV-…" e-postası gelmeli (Spam klasörüne de bakın).
4. **İletişim** sayfasından mesaj gönderin → `TLP-…` kodu → `tickets` tablosu ve e-posta.

## Sorun giderme

| Belirti | Olası neden |
|---|---|
| "Sunucu yapılandırması eksik" | `SUPABASE_URL` veya `SUPABASE_SERVICE_ROLE_KEY` Vercel'de yok ya da yanlış yazılmış. Ekledikten sonra **Deployments → … → Redeploy** gerekir. |
| "Rezervasyonunuz şu anda kaydedilemedi" | Anahtar yanlış (publishable key girilmiş olabilir) ya da SQL betikleri çalıştırılmamış. Vercel → Project → **Logs**'ta `create_web_reservation hatası` satırına bakın. |
| Kayıt var ama e-posta yok | `RESEND_API_KEY` / `CONTACT_TO_EMAIL` eksik, ya da `CONTACT_TO_EMAIL` Resend hesabının adresinden farklı. Kayıt yine de başarılı sayılır. |
| 429 "çok fazla talep" | Aynı IP'den 10 dakikada 8'den fazla istek gönderildi; birkaç dakika bekleyin. |

## Güvenlik özeti

- Tarayıcı Supabase'e hiçbir zaman doğrudan yazmaz; yalnızca `/api/*` fonksiyonlarına istek gönderir.
- Service role anahtarı yalnızca Vercel sunucusunda bulunur. Veritabanındaki yazma fonksiyonlarını yalnızca bu rol çağırabilir.
- Her istek POST kontrolünden, gövde boyutu sınırından (10 KB), alan bazında uzunluk/tür temizliğinden, honeypot ve hız sınırı kontrolünden geçer. Asıl doğrulama veritabanı fonksiyonlarında yapılır.
- E-postadaki kullanıcı girdileri HTML olarak kaçışlanır. Hata yanıtları iç ayrıntı (SQL hatası, anahtar adı) içermez.
