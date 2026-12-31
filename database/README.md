# Play ProBiz — Veritabanı (Supabase / PostgreSQL)

Web sitesi, CRM paneli ve yapay zekâ uygulaması **aynı veritabanını** kullanır. Sitede yapılan bir rezervasyon, sayfa yenilendiğinde CRM'de görünür.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `01_schema.sql` | 13 tablo, kısıtlar, indeksler, 3 görünüm (view), satır düzeyi güvenlik (RLS) ve web formu fonksiyonları |
| `02_katalog.sql` | Gerçek menü (12 konsept tatlı, 10 içecek, 6 mağaza ürünü) ve 9 kutu oyunu |
| `seed/03_sentetik_veri.sql` | Sabit seed'li sentetik veri: 420 müşteri, ~6.600 sipariş, ~20.000 kalem, ~1.950 rezervasyon, ~250 destek kaydı, 8 kampanya (İstem 12) |
| `04_crm_analitik.sql` | CRM analiz katmanı: RFM, müşteri listesi, kampanya hunisi, dashboard ve kohort fonksiyonları, segmente kampanya oluşturma, destek kaydı günlüğü (İstem 12) |
| `05_crm_ekranlar.sql` | CRM rezervasyon ve mesaj listelerinin görünümleri: `v_reservation_list`, `v_ticket_list` (İstem 13) |
| `06_crm_musteri.sql` | Müşteri 360° fonksiyonu `crm_customer_360`, RFM özeti ve R × F ızgarası, kampanya hedef kitlesi (İstem 14) |
| `07_performans.sql` | RLS yetki kontrolünü sorgu başına bire indirir, kampanya istatistiklerini hızlandırır, indeks ekler (İstem 15) |
| `08_menu_oyun_guncelleme.sql` | Yeni içecek menüsü (5 sıcak + 5 soğuk), Paramanya → Entrika; menüden çıkan ürünler silinmez, pasif yapılır (İstem 21) |
| `09_bardak_siparisleri.sql` | ProBiz Atölye bardak siparişleri: `mug_orders` tablosu, CRM listesi, sipariş ve durum sorma fonksiyonları |
| `10_crm_zeka.sql` | CRM Zekâ: rezervasyonda `masa` sütunu, sentetik veriyi bugüne taşıma, günlük seri, arama listesi, ürün ikilileri, kanal değeri, günün özeti |
| `11_eposta.sql` | Forma yazılan e-posta (`contact_email`) ve müşteriye giden e-postaların kaydı (`outbound_emails`) |
| `12_uyeler.sql` | Club üyeleri: `members` tablosu, üye kaydetme fonksiyonu, yalnızca ekip yöneticisine açık okuma kuralı (`is_crm_owner`) |
| `demo-gizlilik.sql` | Kurulum adımı değildir. Demo ortamındaki gerçek ad, iletişim bilgisi, mesaj ve fotoğrafları gizler |

Betikler tekrar çalıştırılabilir: var olan veriyi silmez, kopya kayıt oluşturmaz. Sentetik veri betiği, sentetik veri zaten yüklüyse hiçbir şey yapmaz.

## Supabase'de kurulum

SQL Editor → **New query** → dosyanın tamamını yapıştır → **Run**. Sıra önemli:

1. `01_schema.sql`
2. `02_katalog.sql`
3. `seed/03_sentetik_veri.sql`
4. `04_crm_analitik.sql`
5. `05_crm_ekranlar.sql`
6. `06_crm_musteri.sql`
7. `07_performans.sql`
8. `08_menu_oyun_guncelleme.sql`
9. `09_bardak_siparisleri.sql`
10. `10_crm_zeka.sql`
11. `11_eposta.sql`
12. `12_uyeler.sql`

Kontrol: Table Editor'da 16 tablo; `products` 28, `games` 9 satır; `customers` tablosunda başlangıçta 420 sentetik + siteden gelen gerçek müşteriler.

### CRM yöneticisi tanımlama

1. Supabase → **Authentication → Users → Add user → Create new user**: e-posta + şifre, **Auto Confirm User** işaretli. Şifreyi yalnızca kendiniz girin, kimseyle paylaşmayın.
2. SQL Editor'da (e-postayı kendi yönetici e-postanızla değiştirin):
   ```sql
   insert into public.crm_admins (user_id, full_name, role)
   select id, 'Tugay Olgun', 'yonetici' from auth.users where email = 'yonetici@ornek.com';
   ```
Bu tabloda olmayan bir kullanıcı giriş yapsa bile hiçbir CRM verisini göremez.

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
| `mug_orders` | işlem | Atölye'den gönderilen bardak tasarımları. Durum: `alindi` → `hazirlandi` / `hazirlanamadi` / `iptal`. CRM'de seçilen durum kullanıcının bildirim paneline düşer. Kapanan siparişlerin görselleri 30 gün sonra silinir. |
| `crm_admins` | yetki | CRM'e girebilecek kullanıcılar *(atölye modeline ek)*. |

**Atölye modelinden farklar ve gerekçeleri**
- `games`: Play ProBiz'in ürünü yalnızca yiyecek değil, oyun deneyimi. Rezervasyondaki oyun tercihi ve yapay zekâ asistanının önerileri bu listeye dayanır.
- `ticket_activities`: Destek kaydının "kim, ne zaman, neyi değiştirdi" geçmişi CRM'de zaman çizelgesi olarak gösterilir.
- `crm_admins`: Final rubriği CRM'e yönetici girişi istiyor; giriş yapan kullanıcı bu tabloda yoksa hiçbir veriyi göremez.
- `customers.customer_type = 'topluluk'`: Vize sunumundaki B2B modeli (üniversite toplulukları ile etkinlik ortaklığı) için.
- Atölyedeki `salesChannel` (salon/gel-al/paket) yerine `masa / gel-al / etkinlik / magaza`: Play ProBiz paket servis yapmıyor; etkinlik ve mağaza satışları ayrı izleniyor.

## Görünümler ve analiz fonksiyonları

| Ad | Tür | Ne verir? |
|---|---|---|
| `v_order_totals` | görünüm | Sipariş başına brüt, indirim, net tutar (kuruş) |
| `v_current_consents` | görünüm | Müşteri ve kanal başına geçerli (en son) izin |
| `v_customer_metrics` | görünüm | Müşteri başına sipariş sayısı, ciro, ilk/son sipariş, rezervasyon ve gelmeme sayısı |
| `v_customer_rfm` | görünüm | RFM puanları (1–5) ve 7 segment |
| `v_customer_list` | görünüm | CRM müşteri listesi: iletişim + metrikler + segment + izinler + son etkinlik |
| `v_campaign_stats` | görünüm | Kampanya hunisi, dönüşüm, ciro, indirim |
| `crm_dashboard(başlangıç, bitiş)` | fonksiyon | KPI kartları (önceki dönemle karşılaştırmalı), günlük seri, kategori payı, en çok satanlar, yoğunluk haritası, canlı web akışı |
| `crm_cohort(ay)` | fonksiyon | İlk sipariş ayına göre geri dönme yüzdeleri |
| `crm_campaign_audience(segment, kanal)` | fonksiyon | Kampanyanın ulaşacağı izinli kişi sayısı |
| `crm_create_campaign(payload)` | fonksiyon | Kampanya oluşturur, segmentteki izinli müşterileri hedefler |
| `v_reservation_list`, `v_ticket_list` | görünüm | CRM rezervasyon ve mesaj listeleri (müşteri bilgisiyle) |
| `v_rfm_summary`, `v_rfm_grid` | görünüm | Segment özeti ve R × F ızgarası |
| `v_campaign_targets` | görünüm | Kampanyanın gittiği müşteriler ve huni adımları |
| `crm_customer_360(kod)` | fonksiyon | Bir müşterinin bütün geçmişi tek çağrıda |

Tanımlar ve iş kuralları: [`docs/kpi-tanimlari.md`](../docs/kpi-tanimlari.md). Analiz fonksiyonları yalnızca `crm_admins` tablosundaki kullanıcı tarafından çağrılabilir.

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
- **Giriş yapmış kullanıcı:** Yalnızca `crm_admins` tablosundaysa bütün CRM verisini okuyup güncelleyebilir. CRM panelinde yapılan değişiklikler (rezervasyon durumu, mesaj durumu, yeni müşteri, not) doğrudan bu yetkiyle yazılır; destek kaydındaki her değişiklik `ticket_activities` tablosuna otomatik olarak günlüklenir.
- **Sunucu (`service_role`):** Web formu fonksiyonlarını çağırır. Bu anahtar yalnızca Vercel ortam değişkenlerinde durur; kodda ve GitHub'da asla bulunmaz.

## Test

Şema, Supabase rollerini (anon, authenticated, service_role) taklit eden yerel bir PostgreSQL 16 veritabanında iki kez üst üste çalıştırılıp test edildi. Sonuçlar `docs/istem-kitapcigi.md` → İstem 10 → Sonuç notu bölümünde.

Sentetik veri için 18 tutarlılık kontrolü (kayıttan önce sipariş yok, iptal edilen rezervasyonun siparişi yok, çalışma saati dışı sipariş yok, negatif tutar yok, izinsiz kampanya hedeflemesi yok vb.) ve iki ayrı veritabanında birebir aynı veri üretildiğine dair parmak izi (md5) testi yapıldı. Ayrıntılar kitapçıkta, İstem 12 bölümünde.
