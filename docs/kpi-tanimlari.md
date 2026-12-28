# Play ProBiz CRM — KPI ve Analiz Tanımları

Bütün hesaplar veritabanında yapılır (`database/04_crm_analitik.sql`). CRM ekranı yalnızca sonucu gösterir. Tarihler **İstanbul saatine** göre hesaplanır, tutarlar veritabanında **kuruş** (tam sayı) olarak saklanır ve ekranda TL'ye çevrilir.

## Temel kurallar

| Kural | Açıklama |
|---|---|
| Satış sayılan sipariş | Yalnızca `status = 'tamamlandi'`. **İptal** ve **iade** siparişler hiçbir ciro, sipariş sayısı veya RFM hesabına girmez. |
| Sipariş tutarı | Saklanmaz, kalemlerden hesaplanır: `Σ (adet × satış anındaki birim fiyat − indirim)` (`v_order_totals`). |
| Satış anındaki fiyat | Menü fiyatı değişse bile eski siparişin tutarı değişmez (`unit_price_at_sale_kurus`). |
| Rezervasyon ≠ satış | Rezervasyonun kendisi ciro üretmez (masa ücreti yok). Ciro, rezervasyonla gelen grubun siparişinden gelir. **İptal** ya da **gelinmeyen** rezervasyonun siparişi yoktur. |
| Gerçek / sentetik | `is_synthetic = true` kayıtlar üretilmiş veridir. Siteden gelen kayıtlar `false`'tur ve CRM'de "Web · gerçek" rozetiyle gösterilir. KPI'lar ikisini birlikte sayar. CRM'deki filtre ile yalnızca gerçek kayıtlar görülebilir. |

## Dashboard KPI kartları (`crm_dashboard(başlangıç, bitiş)`)

Seçilen tarih aralığı (varsayılan: son 30 gün) ve **aynı uzunluktaki bir önceki dönemle** karşılaştırma.

| KPI | Tanım |
|---|---|
| **Net satış** | Aralıktaki tamamlanmış siparişlerin net tutarı (indirimler düşülmüş). |
| **Sipariş sayısı** | Aralıktaki tamamlanmış sipariş adedi. |
| **Ortalama sepet** | Net satış ÷ sipariş sayısı. |
| **Yeni müşteri** | Kayıt tarihi (`customers.created_at`) aralıkta olan müşteri sayısı. |
| **Aktif müşteri** | Aralığın son gününden geriye **90 gün içinde** en az 1 tamamlanmış siparişi **veya** "geldi" durumunda rezervasyonu olan tekil müşteri. |
| **Bugünkü rezervasyon** | Rezervasyon tarihi bugün olan ve iptal edilmemiş rezervasyonlar. |
| **Bu haftaki rezervasyon** | Bugünden itibaren 7 gün içindeki beklemede / onaylandı / geldi rezervasyonlar. |
| **Onay bekleyen** | `status = 'beklemede'` bütün rezervasyonlar (çoğu siteden gelir). |
| **Açık mesaj** | Durumu `yeni` veya `islemde` olan destek kayıtları; yüksek öncelikliler ayrıca sayılır. |
| **Gelmeme oranı** | Aralıkta `gelmedi` ÷ (`geldi` + `gelmedi`) rezervasyon. |

Grafikler: günlük net satış ve sipariş, kategori payı (konsept tatlı / sıcak içecek / soğuk içecek / mağaza), en çok satan 8 ürün (adet), gün × saat yoğunluk haritası. **Canlı akış:** siteden gelen son rezervasyon ve mesajlar.

## RFM segmentasyonu (`v_customer_rfm`)

En az bir tamamlanmış siparişi olan müşteriler arasında, her ölçüt için **1–5 puan** verilir (beşte birlik dilimler, 5 en iyi):

- **R (Recency / yenilik):** Son siparişten bu yana geçen gün. Az gün = yüksek puan.
- **F (Frequency / sıklık):** Tamamlanmış sipariş sayısı.
- **M (Monetary / parasal):** Toplam net harcama.

Segment kuralları **yukarıdan aşağıya** uygulanır; ilk uyan kural kazanır:

| Segment | Kural | Anlamı / önerilen aksiyon |
|---|---|---|
| **Şampiyonlar** | R ≥ 4 ve F ≥ 4 | Sık ve yakın zamanda geliyor. Turnuva daveti, Club ayrıcalığı. |
| **Kaybedilmek Üzere** | R ≤ 2 ve F ≥ 3 | Eskiden sık gelirdi, uzun süredir yok. Geri dönüş kampanyası. |
| **Sadık Müşteriler** | F ≥ 4 | Düzenli geliyor, son ziyaret biraz eski. Yeni oyun / tatlı duyurusu. |
| **Potansiyel Sadıklar** | R ≥ 4 ve F ≥ 2 | Yeni yeni alışıyor. Sadakat kartı, ikinci ziyaret teşviki. |
| **Yeni Müşteriler** | R ≥ 4 (F = 1) | İlk siparişini yakın zamanda verdi. Hoş geldin mesajı. |
| **İlgi Bekleyenler** | R = 3 | Orta düzey. Hatırlatma. |
| **Uykuda** | Diğerleri (R ≤ 2, F ≤ 2) | Az geldi, uzun süredir yok. Düşük maliyetli hatırlatma. |
| *Sipariş Yok* | Tamamlanmış siparişi yok | Rezervasyon/mesaj bırakmış ama henüz sipariş vermemiş. |

## Kohort / geri dönme tablosu (`crm_cohort()`)

- **Kohort:** Müşterinin **ilk tamamlanmış siparişinin ayı**.
- **Ay k hücresi:** O kohorttaki müşterilerden ilk ayından **k ay sonra** en az bir tamamlanmış siparişi olanların yüzdesi (ay 0 = %100).
- Henüz yaşanmamış aylar boş bırakılır.

## Kampanyalar (`v_campaign_stats`, `crm_create_campaign()`)

- Kampanya bir **RFM segmentine** (veya "Tüm izinli müşteriler"e) ve bir **kanala** bağlanır.
- **Hedef kitle:** O segmentteki, durumu `aktif` olan ve o kanalda **geçerli izni `izinli`** olan müşteriler. İzni olmayan veya izni geri çekilmiş kişi hedeflenmez (KVKK / İYS).
- **Huni:** hedeflendi → gönderildi → açıldı → tıklandı (→ izinden çıktı).
- **Dönüşüm:** Kampanyaya bağlı (indirim uygulanmış) tamamlanmış sipariş sayısı, dönüşen tekil müşteri, kampanya cirosu ve verilen toplam indirim.
- Sentetik veride indirim yalnızca kampanya tarihlerinde ve müşterinin kampanya mesajına **siparişten önce tıklamış** olması hâlinde uygulanır.

## Günün brifingi ve yönetici asistanı (`crm_ozet()`)

- **Dün:** dünün tamamlanmış siparişleri. **Beklenen:** aynı haftanın gününün önceki 4 değerinin ortalaması.
- Asistana giden veri yalnızca toplamlardan ve müşteri kodlarından oluşur.
- **Rakam denetimi:** asistanın yazdığı, 10'dan büyük her rakam verinin metninde aranır. Bulunamayanlar ekranda uyarı olarak gösterilir. Denetim rakamın veride geçtiğini doğrular; cümlenin yorumunu yönetici değerlendirir.

## Satış tahmini (`crm_gunluk()`, `crm/src/tahmin-motoru.js`)

- **Yöntem:** her gün için aynı haftanın gününün son 4 değerinin ortalaması.
- **Neden bu yöntem?** Son değer; 4, 6 ve 8 haftalık ortalama; üç ağırlıklı ortalama geçmiş veride sınandı. 1 Kasım – 19 Aralık 2026 arasında en düşük hatayı bu yöntem verdi: günlük %22,8, haftalık toplam %8,7.
- **Ekrandaki hata** her açılışta son 8 hafta için yeniden ölçülür. Bant, geçmiş tahminlerin 10'da 8'inin düştüğü aralıktır.
- **Sınırı:** okul açılışı ve kapanışı gibi geçişlerde hata belirgin büyür (haziran–ekim sınamasında haftalık %64,5). Veri sentetiktir; 19.12.2026 sonrası günler geçmiş örüntüden üretildiği için bu günlerdeki hata gerçek hayattakinden düşük çıkabilir.

## Arama listesi (`crm_arama_listesi()`)

- **Ritim:** en az 4 ayrı günde gelmiş müşterinin ziyaretleri arasındaki ortalama gün.
- **Listeye girer:** son ziyaretinden bu yana ritminin 1,5 katından (en az 7 gün) uzun süre geçmişse ve 120 günü aşmamışsa.
- **Girmez:** yaklaşan rezervasyonu varsa ya da son 7 günde görüşüldü olarak işaretlendiyse.
- **Aylık değer:** ziyaret başına ortalama harcama × 30 / ritim.

## Birlikte satılan ikililer (`crm_sepet()`) ve kanal değeri (`crm_kanal()`)

- **Kat (lift):** ikilinin aynı siparişte görülme oranı / ürünler birbirinden bağımsız olsaydı beklenen oran. En az 20 sipariş ve siparişlerin %1'i şartı aranır; farklı kategoriler karşılaştırılır.
- **Kanal değeri:** kanaldan gelen ve en az bir kez alışveriş yapan müşteri başına toplam net ciro.

## Canlı salon

- Bugünü ve geçmiş günleri gösterir; bugün açıldığında şimdiki saatten başlar. İleri tarihli rezervasyonlar burada gösterilmez.
- Masa yerleşimi sitedeki sanal turla aynıdır; kapasiteler (20 masa, 84 kişi) varsayımdır. Masa süresi 2 saat, etkinlik 3 saat sayılır.
- Kayıtlı masa yoksa sistem yeterli en küçük boş masayı, olmazsa yakın masaların birleşimini önerir.

## Sentetik veri

`database/seed/03_sentetik_veri.sql` — sabit seed `0.20261120`; aynı betik her çalıştırmada aynı veriyi üretir.

- Kafe açılışı 15.09.2025, veri 19.12.2026'ya kadar. 21.12.2026 – 10.01.2027 arası yalnızca ileri tarihli rezervasyonlar var.
- **Bugüne tamamlama** (`crm_sentetik_guncelle()`, `10_crm_zeka.sql`): CRM paneli açıldığında eksik günler, 3–6 hafta önceki aynı hafta gününün örüntüsünden doldurulur. Eklenen her satır `is_synthetic = true` olur; gerçek kayıtlara dokunulmaz.
- 400 bireysel müşteri ("Müşteri 0001"…) ve 20 üniversite topluluğu ("Topluluk 01"…). Beş davranış personası: sadık oyuncu, hafta sonu grubu, sınav dönemi, keşifçi, kayıp.
- Akademik takvim etkisi: Temmuz–Ağustos'ta öğrencilerin çoğu şehir dışında; sınav aylarında sıcak içecek ve ders çalışma ziyaretleri artar; yaz aylarında soğuk içecek payı yükselir.
- 01.03.2026'da menüye zam yapılmıştır; öncesindeki siparişler eski fiyatla (%85) kayıtlıdır.
