# Play ProBiz CRM

Kafe yöneticisinin her sabah açıp **"dün ne oldu, bugün kimi aramalıyım?"** sorusunun cevabını bulduğu panel. Web sitesiyle **aynı Supabase veritabanını** kullanır: sitede yapılan bir rezervasyon, CRM sayfası yenilenince burada görünür (sayfa açıksa 10 saniye içinde kendiliğinden).

## Sayfalar

Her sayfa ayrı bir HTML dosyasıdır (tek sayfalık uygulama değildir).

| Sayfa | Dosya | Ne yapar? | İstem |
|---|---|---|---|
| Giriş | `giris.html` | E-posta + şifre ile giriş (Supabase Auth). Yalnızca `crm_admins` tablosundaki kullanıcılar girebilir. | 13 |
| Yönetici paneli | `index.html` | 6 KPI kartı (önceki dönemle karşılaştırmalı), net satış grafiği, kategori payı, en çok satanlar, gün × saat yoğunluğu, RFM segmentleri, **siteden gelen canlı akış**, "bugün ilgilen" listesi | 13 |
| Rezervasyonlar | `rezervasyonlar.html` | Arama, filtre (zaman, tür, durum, gerçek/sentetik) ve sıralama (varsayılan: son gelen üstte), durum değiştirme: beklemede → onaylandı → geldi / gelmedi / iptal | 13 |
| Canlı salon | `salon.html` | Günün rezervasyonları kafe planında, saat saat; masa önerisi, kalıcı masa atama, yer çakışması uyarısı, günü oynatma. Bugünü ve geçmiş günleri gösterir; ileri tarihler Rezervasyonlar sayfasındadır | 39 |
| Tahmin ve fırsatlar | `tahmin.html` | 14 günlük satış tahmini (ölçülen hata payıyla), aranacak müşteriler, birlikte satılan ikililer, kazanım kanalı değeri | 39 |
| Bardak siparişleri | `bardaklar.html` | Atölye'den gelen tasarımlar (görsel + baskı fotoğrafı), durum: tasarım alındı → bardak hazırlandı / hazırlanamadı / iptal; seçim müşterinin bildirim paneline düşer | revize |
| Gelen mesajlar | `mesajlar.html` | "Bize Ulaşın" mesajları ve şikâyetler. Sorumlu, öncelik, durum, çözüm notu, iç not; işlem geçmişi otomatik tutulur | 13 |
| Müşteriler | `musteriler.html` | Arama, segment/izin/kaynak filtresi, sıralama; yeni müşteri ekleme | 14 |
| Müşteri 360° | `musteri.html?kod=MUS-…` | Bir müşterinin bütün rezervasyon, sipariş, mesaj, not ve izinleri tek ekranda; düzenleme ve not ekleme | 14 |
| Club üyeleri | `uyeler.html` | Siteye üye olanların Club kartı ve profil fotoğrafı; arama, seviye filtresi, sıralama. Yalnızca ekip yöneticisine açık: demo hesabına menüde de veritabanında da kapalı | 41 |
| Kampanyalar | `kampanyalar.html` | Segmente bağlı kampanya oluşturma, huni ve dönüşüm | 14 |
| Analitik | `analiz.html` | RFM segmentasyonu ve kohort (geri dönme) tablosu | 14 |

## Her sayfada

- **Kurabiye Analist** (`src/zeka.js` → `api/yonetici.js`): CRM verisini okuyup soruları yanıtlar, panelde günün brifingini, kampanyalarda segmente özel metni, mesajlarda yanıt taslağını yazar. Yazdığı rakamlar veriyle karşılaştırılır; eşleşmeyen varsa uyarı çıkar. Yapay zekâya ad, telefon ve e-posta gönderilmez. Yapay zekâ kapalıysa brifing kuralla yazılır.
- **Hızlı arama** (`Ctrl+K`): müşteri, rezervasyon, sayfa ya da analiste soru.
- **Gece / gündüz modu** (`src/tema.js`): seçim tarayıcıda hatırlanır.
- **Müşteriye e-posta** (`src/bildir.js` → `api/bildir.js`): rezervasyon onayı, reddi ve iptali, bardak durumu ve mesaj yanıtı müşterinin e-postasına gider. Ret ve iptalde açıklama yazılabilir. Aynı durum için ikinci e-posta atılmaz; gidenler kaydın ayrıntısında görünür. Sentetik kayıtlara gönderilmez.
- **Canlı bildirim:** siteden gelen rezervasyon, mesaj ve bardak tasarımı en geç 10 saniyede, sayfa yenilenmeden görünür.

## Klasör yapısı

```
crm/
├── *.html            sayfalar
├── css/crm.css       ortak tasarım (siteyle aynı marka: mor palet, Baloo 2 + Plus Jakarta Sans, logo)
├── src/
│   ├── config.js     Supabase Project URL + publishable anahtar (gizli değil)
│   ├── core.js       oturum/yönetici kontrolü, menü, biçimlendirme, durum ekranları
│   ├── charts.js     bağımlılıksız SVG/HTML grafikler (ipucu + tablo görünümü)
│   └── <sayfa>.js    her sayfanın kendi kodu
├── assets/           logo ve fontlar (SIL Open Font License)
└── vercel.json       güvenlik başlıkları (CSP, noindex, çerçeveleme yasağı)
```

## Güvenlik

- Tarayıcıda yalnızca **publishable** anahtar bulunur. Bu anahtar herkese açık olabilir; veriyi koruyan şey veritabanındaki **RLS** kurallarıdır. Giriş yapmamış biri ya da `crm_admins` tablosunda olmayan bir kullanıcı **hiçbir müşteri satırı göremez**.
- Service role (secret) anahtarı CRM'de **yoktur**. Yalnızca web sitesinin sunucu fonksiyonlarında, Vercel ortam değişkeni olarak durur.
- Sayfalar oturum doğrulanmadan içerik göstermez. Oturum yoksa giriş ekranına yönlendirir.
- `vercel.json`: Content-Security-Policy (yalnızca kendi dosyaları, jsDelivr'deki Supabase kütüphanesi ve projenin Supabase adresi), `X-Frame-Options: DENY`, `X-Robots-Tag: noindex`.
- Kullanıcıdan gelen her metin ekrana basılmadan önce HTML olarak kaçışlanır.

## Gerçek ve sentetik kayıtlar

Siteden gelen kayıtlar **"◆ Web · gerçek"** rozeti ve satırın solundaki mor çizgiyle, sentetik kayıtlar kesikli **"Sentetik"** rozetiyle gösterilir. Listelerdeki **Kaynak** filtresiyle yalnızca gerçek kayıtlar görülebilir. KPI tanımları: [`docs/kpi-tanimlari.md`](../docs/kpi-tanimlari.md).

## Yayın (Vercel)

Ayrı bir Vercel projesi olarak yayınlanır: aynı GitHub deposu, **Root Directory = `crm`**, Framework Preset = Other. Ortam değişkeni gerekmez.
