# Play ProBiz — Veritabanı (Supabase / PostgreSQL)

Web sitesi, CRM paneli ve yapay zekâ uygulaması **aynı veritabanını** kullanır. Sitede yapılan bir rezervasyon, sayfa yenilendiğinde CRM'de görünür.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `01_schema.sql` | 13 tablo, kısıtlar, indeksler, 3 görünüm (view), satır düzeyi güvenlik (RLS) ve web formu fonksiyonları |
| `02_katalog.sql` | Gerçek menü (12 konsept tatlı, 10 içecek, 6 mağaza ürünü) ve 9 kutu oyunu |

Her iki betik de tekrar çalıştırılabilir: var olan veriyi silmez, kopya kayıt oluşturmaz.

## Supabase'de kurulum

1. Supabase panelinde soldan **SQL Editor** → **New query**.
2. `01_schema.sql` dosyasının tamamını yapıştırın → **Run**. Sonuç: *Success. No rows returned.*
3. Yeni bir sorgu açın, `02_katalog.sql` dosyasını yapıştırın → **Run**.
4. Soldan **Table Editor**'da 13 tablo görünmeli; `products` tablosunda 28, `games` tablosunda 9 satır olmalı.

## Tablolar

| Tablo | Tür | Açıklama |
|---|---|---|
| `customers` | ana veri | Kişi veya öğrenci topluluğu. E-posta ya da telefondan en az biri zorunlu; e-posta tekil. |
| `products` | ana veri | Menü ve mağaza ürünleri; fiyat kuruş cinsinden. |
| `games` | ana veri | Kutu oyunu kütüphanesi *(atölye modeline ek)*. |
| `campaigns` | ana veri | Kampanyalar; durum tarihlerden hesaplanır. |
| `reservations` | işlem | Masa (1–14 kişi) ve etkinlik (6–80 kişi) rezervasyonları. Web'den gelen kayıt `beklemede` başlar. |
| `orders` | işlem | Siparişler. Masa ücreti olmadığı için gelirin tamamı buradan gelir. Tutar saklanmaz. |
| `order_items` | işlem | Sipariş kalemleri; satış anındaki birim fiyat ve indirim. Tutarların tek kaynağı. |
| `tickets` | işlem | "Bize Ulaşın" mesajları ve destek kayıtları. |
| `ticket_activities` | işlem | Destek kaydı işlem geçmişi *(atölye modeline ek)*. |
| `interactions` | işlem | Müşteriyle her temas (telefon, mesaj, yüz yüze, AI asistan). |
| `campaign_events` | işlem | Hedeflendi / gönderildi / açıldı / tıklandı / izinden çıktı. |
| `consents` | işlem | Kanal bazında ileti izni geçmişi; güncellenmez, yalnızca eklenir. |
| `crm_admins` | yetki | CRM'e girebilecek kullanıcılar *(atölye modeline ek)*. |

**Atölye modelinden farklar ve gerekçeleri**
- `games`: Play ProBiz'in ürünü yalnızca yiyecek değil, oyun deneyimi. Rezervasyondaki oyun tercihi ve yapay zekâ asistanının önerileri bu listeye dayanır.
- `ticket_activities`: Destek kaydının "kim, ne zaman, neyi değiştirdi" geçmişi CRM'de zaman çizelgesi olarak gösterilir.
- `crm_admins`: Final rubriği CRM'e yönetici girişi istiyor; giriş yapan kullanıcı bu tabloda yoksa hiçbir veriyi göremez.
- `customers.customer_type = 'topluluk'`: Vize sunumundaki B2B modeli (üniversite toplulukları ile etkinlik ortaklığı) için.
- Atölyedeki `salesChannel` (salon/gel-al/paket) yerine `masa / gel-al / etkinlik / magaza`: Play ProBiz paket servis yapmıyor; etkinlik ve mağaza satışları ayrı izleniyor.

## Görünümler (hesaplanan değerler)

- `v_order_totals` — sipariş başına brüt, indirim, net tutar (kuruş).
- `v_current_consents` — müşteri ve kanal başına geçerli (en son) izin.
- `v_customer_metrics` — müşteri başına sipariş sayısı, ciro, ilk/son sipariş, rezervasyon ve gelmeme sayısı (RFM'in temeli).

## Web formu fonksiyonları

Formlar tablolara doğrudan yazmaz. Sunucu, doğrulama yapan şu fonksiyonları çağırır (yalnızca `service_role` yetkisiyle):

| Fonksiyon | Ne yapar? | Başarılı dönüş |
|---|---|---|
| `create_web_reservation(payload)` | Alanları doğrular (KVKK, tarih ≥ 1 saat sonrası ve ≤ 90 gün, çalışma saatleri, kişi sayısı, e-posta/telefon). Müşteriyi bulur ya da oluşturur, rezervasyonu `beklemede` olarak kaydeder. | `{"ok": true, "code": "RZV-000123"}` |
| `create_web_contact(payload)` | Mesajı doğrular, konuya göre tür/öncelik atar (şikâyet → yüksek), `yeni` durumlu destek kaydı açar. | `{"ok": true, "code": "TLP-000045"}` |
| `subscribe_newsletter(payload)` | E-posta iznini `izinli` olarak kaydeder (zaten abone ise tekrar eklemez). | `{"ok": true, "alreadySubscribed": false}` |

Hatalı veride hepsi alan bazında Türkçe mesaj döndürür: `{"ok": false, "errors": {"email": "E-posta adresi geçerli görünmüyor…"}}`. Gizli spam alanı (`website`) doluysa kayıt yapılmaz.

## Güvenlik (RLS)

- **Ziyaretçi (`anon`):** Yalnızca aktif ürünleri ve oyunları okuyabilir. Müşteri, rezervasyon, mesaj tablolarından tek satır göremez; yazma fonksiyonlarını çağıramaz.
- **Giriş yapmış kullanıcı:** Yalnızca `crm_admins` tablosundaysa bütün CRM verisini okuyup güncelleyebilir.
- **Sunucu (`service_role`):** Web formu fonksiyonlarını çağırır. Bu anahtar yalnızca Vercel ortam değişkenlerinde durur; kodda ve GitHub'da asla bulunmaz.

## Test

Şema, Supabase rollerini (anon, authenticated, service_role) taklit eden yerel bir PostgreSQL 16 veritabanında iki kez üst üste çalıştırılıp test edildi. Sonuçlar `docs/istem-kitapcigi.md` → İstem 10 → Sonuç notu bölümünde.
