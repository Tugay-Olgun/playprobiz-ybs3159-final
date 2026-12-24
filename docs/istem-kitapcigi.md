# Play ProBiz — İstem (Prompt) Kitapçığı

YBS3159 Üretici Yapay Zekâ · Final Projesi · Team ProBiz

Bu kitapçık, projede kullanılan bütün istemleri kullanıldıkları sırayla listeler. Her istem CO-STAR (Context, Objective, Style, Tone, Audience, Response) bileşenleriyle kaydedilir. Bir istem sonuca göre düzeltildiyse ilk hali ve düzeltilmiş hali ayrı numarayla kaydedilir (ör. İstem 08 ve İstem 08-R1).

## Durum etiketleri

Kitapçığın dürüst ve izlenebilir olması için her istem şu etiketlerden birini taşır:

- **[ORİJİNAL]** — İstem, kullanıldığı haliyle kelimesi kelimesine kaydedilmiştir.
- **[ORİJİNAL · CO-STAR DIŞI]** — İstem gerçekten kullanılmıştır, ancak CO-STAR biçiminde yazılmamıştır. Kelimesi kelimesine kaydedilmiş, CO-STAR karşılığı ayrıca açıklanmıştır.
- **[YENİDEN YAZILDI]** — İstem gerçekten kullanılmıştır, ancak orijinal metin kaybolmuştur. Metin, üretilen sonuca bakılarak sonradan CO-STAR biçiminde yeniden yazılmıştır; kullanılan orijinal metin değildir.

## Kullanılan araçlar

- **Aşama 1 (İstem 01–07):** Google Antigravity (Gemini). Bu istemlerin tam metinleri `docs/istem-arsivi-antigravity/` klasöründe arşivlenmiştir.
- **Aşama 2 (İstem 08 ve sonrası):** Claude. Bu aşamadaki her istem baştan CO-STAR biçiminde yazılır ve çalıştırılır.

---

## İçindekiler

| No | Konu | Parça | Araç | Etiket |
|---|---|---|---|---|
| 01 | Web sitesi temel mimarisi ve ana sayfa | Web sitesi | Antigravity | [YENİDEN YAZILDI] |
| 02 | AI Karton Bardak Stüdyosu | Web sitesi | Antigravity | [YENİDEN YAZILDI] |
| 03 | Masa / etkinlik rezervasyonu ve Play ProBiz Club | Web sitesi | Antigravity | [YENİDEN YAZILDI] |
| 04 | Kapsamlı web revizyonu | Web sitesi | Antigravity | [ORİJİNAL · CO-STAR DIŞI] |
| 05 | Kutu oyunu ve konsept tatlı görselleri (13 alt istem) | Görsel üretim | Antigravity | [ORİJİNAL] |
| 06 | Kural Kurabiyesi sistem istemi | Yapay zekâ | Antigravity | [ORİJİNAL] |
| 07 | Mobil uygulama + CRM ana istemi | Mobil / CRM | Antigravity | [ORİJİNAL · CO-STAR DIŞI] |
| 08 | Çok sayfalı yapıya geçiş, tasarım sistemi ve navigasyon | Web sitesi | Claude | [ORİJİNAL] |
| 09 | Hero mobil kadrajı, Galeri ve İletişim sayfaları | Web sitesi | Claude | [ORİJİNAL] |
| 10 | Veritabanı şeması (Supabase / PostgreSQL) | Veritabanı | Claude | [ORİJİNAL] |
| 11 | Sunucu fonksiyonları: formları veritabanına ve e-postaya bağlama | Web sitesi (back-end) | Claude | [ORİJİNAL] |
| 12 | Sentetik veri üreticisi ve CRM analiz katmanı (RFM, kohort, kampanya) | Veritabanı / CRM | Claude | [ORİJİNAL] |
| 13 | CRM paneli 1: giriş, yönetici paneli, rezervasyonlar, gelen mesajlar | CRM | Claude | [ORİJİNAL] |
| 14 | CRM paneli 2: müşteri listesi, 360° profil, kampanyalar, analitik | CRM | Claude | [ORİJİNAL] |
| 15 | Canlıda bulunan zaman aşımı: RLS ve kampanya sorgusu performansı | Veritabanı / CRM | Claude | [ORİJİNAL] |
| 16 | Yapay zekâ asistanı "Kural Kurabiyesi": bilgi dosyası, üç LLM görevi, sunucu fonksiyonu | Yapay zekâ uygulaması | Claude | [ORİJİNAL] |
| 17 | Kural Kurabiyesi arayüzü, Windows masaüstü uygulaması ve web sitesi entegrasyonu | Yapay zekâ uygulaması / Web | Claude | [ORİJİNAL] |
| 18 | Canlıda bulunan engel: Akıllı Uygulama Denetimi → yüklenebilir web uygulaması (PWA) | Yapay zekâ uygulaması | Claude | [ORİJİNAL] |
| 19 | README'nin 7 zorunlu maddesi, mimari belgesi, ER diyagramı görseli ve CRM demo hesabı | Bütünlük / Belgeler | Claude | [ORİJİNAL] |

> Aşama 1 istemlerinin tam metinleri ve CO-STAR karşılıkları sonraki güncellemede bu dosyaya eklenecektir. Şimdilik kaynak dosyalar: `istem-arsivi-antigravity/01_…05_*.md`.

---

## İstem şablonu (her yeni istem bu biçimde eklenir)

```
## İSTEM NN · Başlık
Parça: Web sitesi / Back-end / Veritabanı / CRM / Yapay zekâ / Görsel   Araç: Claude   Tarih: GG.AA.YYYY   Etiket: [ORİJİNAL]

C — Context (Bağlam): Hangi projede, hangi aşamadayız?
O — Objective (Amaç): Bu istemle tam olarak ne yapılacak?
S — Style (Biçim): Hangi teknik ve tasarım yaklaşımı?
T — Tone (Üslup): Claude hangi uzman gibi davranacak?
A — Audience (Kitle): Çıktıyı kim kullanacak?
R — Response (Çıktı): Hangi dosyalar, hangi biçimde teslim edilecek?

Kabul kriterleri: Sonucun doğru olduğunu nasıl kontrol ettim?
Sonuç notu: İlk denemede ne oldu, neyi düzelttim? (1–2 cümle)
```

---

# AŞAMA 2 — Claude ile Geliştirme

## İSTEM 08 · Çok sayfalı yapıya geçiş, tasarım sistemi ve navigasyon
Parça: Web sitesi / Front-end   Araç: Claude   Tarih: 19.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz, Bandırma'da üniversite öğrencilerine masa ücreti olmadan kutu oyunu, oyun temalı konsept tatlılar ve yapay zekâ destekli deneyimler sunan kurgusal bir kafe girişimi. Mevcut web sitesi Google Antigravity ile üretildi ve `website/` klasöründe duruyor: tek bir `index.html` içinde 9 bölüm (Ana Sayfa, Oyunlar, Menü, AI Bardak Stüdyosu, Kural Kurabiyesi, Mağaza, Rezervasyon, Biz Kimiz, Club) JavaScript ile gizlenip gösteriliyor (SPA). Bu yapı ders rubriğindeki "her sayfa ayrı bir .html dosyası", "sayfada tek h1", "aktif sayfa aria-current ile işaretli" ve "tek token dosyası, iki font" şartlarını karşılamıyor. Görsel tasarım, içerik ve özellikler başarılı; korunacak.

**O — Objective (Amaç):**
1. Her bölümü kendi HTML dosyasına taşı: `index.html`, `oyunlar.html`, `menu.html`, `bardak-studyosu.html`, `kural-kurabiyesi.html`, `magaza.html`, `rezervasyon.html`, `hakkimizda.html`, `club.html`. Her sayfada kendi `<title>`, `meta description` ve yalnızca bir `h1` olsun.
2. Renk, iki font (başlık + gövde), boşluk ve köşe ölçülerini tek bir `css/tokens.css` dosyasında değişken olarak tanımla; fontları yerel `woff2` dosyalarından yükle (Türkçe karakter desteği zorunlu).
3. Header'ı her sayfada aynı yap: logo (ana sayfa bağlantısı), gerçek `.html` bağlantıları, sağda vurgulu "Masa Ayırt" CTA'sı ve bulunulan sayfada `aria-current="page"`. Mobil menü düğmesi açılıp kapansın, `aria-expanded` doğru değişsin, Escape ve menü dışına tıklama kapatsın.
4. Footer'ı her sayfada aynı yap; bağlantıları gerçek sayfalara yönlendir.
5. JavaScript'i tek ortak dosyada (`js/app.js`) tut; sayfada bulunmayan bileşenleri hata vermeden atla. Sayfalar arası "Masa Ayırt" geçişlerinde seçilen oyun ve not bilgisi rezervasyon sayfasına URL parametresiyle taşınsın. Eski `#menu` gibi hash bağlantıları yeni sayfalara yönlendirilsin.

**S — Style (Biçim):**
HTML5 + CSS3 + Vanilla JavaScript; çok sayfalı (MPA) yapı, SPA veya çerçeve yok. Mevcut mor neon görsel kimlik, bileşenler ve metinler birebir korunur; yalnızca yapı değişir. Başlık fontu oyunsu ve yuvarlak hatlı (Baloo 2), gövde fontu okunaklı (Plus Jakarta Sans). Semantik HTML, görünür klavye odağı ve `prefers-reduced-motion` desteği korunur.

**T — Tone (Üslup):**
Kıdemli frontend mimarı ve erişilebilirlik uzmanı gibi davran; değişiklikleri en küçük müdahaleyle yap, her kararı kısa ve öğretici Türkçeyle açıkla.

**A — Audience (Kitle):**
Siteyi masaüstü ve mobilde gezen Bandırma'daki üniversite öğrencileri; klavye ve ekran okuyucu kullananlar. İkincil kitle: kodu inceleyecek YBS öğrencileri ve ders hocası.

**R — Response (Çıktı):**
Dokuz `.html` sayfası, `css/tokens.css`, `css/style.css`, `js/app.js`, `assets/fonts/` altındaki font dosyaları; değişen dosyaların listesi ve kabul kriterlerinin tek tek doğrulama sonucu.

**Kabul kriterleri:**
- Dokuz ayrı `.html` dosyası var; hepsi `lang="tr"`, her birinde tek `h1`, kendi `title` ve `meta description`.
- Header ve footer bağlantıları gerçek `.html` dosyalarına gidiyor; her sayfada yalnızca bir `aria-current="page"` var.
- Bütün sayfalar aynı `tokens.css` ve `style.css` dosyalarını kullanıyor; iki font Türkçe karakterleri doğru gösteriyor.
- Mobil menü 390 px'te açılıp kapanıyor, `aria-expanded` doğru, Escape kapatıyor.
- 390 px ve 320 px genişlikte yatay taşma yok.
- Hiçbir sayfada konsol hatası yok (backend'e ulaşılamaması uyarısı hariç).
- Oyun kartındaki ve şans çarkındaki "Masa Ayırt" seçilen oyunu rezervasyon sayfasındaki forma taşıyor.

**Sonuç notu:** İlk denemede bütün kabul kriterleri sağlandı: 9 sayfanın her birinde tek h1 ve doğru aria-current var; 1440, 1024, 390 ve 320 px genişlikte yatay taşma ve konsol hatası yok; oyun kartındaki "Masa Ayırt" seçimi rezervasyon formuna taşındı; eski `index.html#menu` bağlantısı `menu.html`'e yönlendi. Testten sonra tek düzeltme yapıldı: açık mobil menünün yarı saydam zemini alttaki metni gösterdiği için opak yapıldı.

**Doğrulama:** Testler Playwright ile Chrome'da otomatik çalıştırıldı (9 sayfa × 4 ekran genişliği).

**Bilinen sınırlar (sonraki istemlerde ele alınacak):** Hero için ayrı mobil kadraj (`<picture>`) yok; Galeri ve İletişim formu sayfaları henüz yok; rezervasyon kaydı hâlâ tarayıcıda tutuluyor.

---

## İSTEM 09 · Hero mobil kadrajı, Galeri ve İletişim sayfaları
Parça: Web sitesi / Front-end   Araç: Claude   Tarih: 19.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz sitesi İstem 08 ile 9 ayrı sayfaya bölündü; `css/tokens.css`, ortak header/footer ve `js/app.js` hazır. Rubriğe göre hâlâ üç açık var: (1) Hero görselinin telefon için ayrı bir kadrajı yok ve birincil CTA rezervasyona değil oyun listesine gidiyor; (2) büyütülerek açılan bir Galeri sayfası yok; (3) "Bize Ulaşın" formu olan bir İletişim sayfası yok. İletişim bilgileri şu an Hakkımızda sayfasının içinde. Arka yüz (veritabanı ve e-posta) bir sonraki istemde kurulacak.

**O — Objective (Amaç):**
1. **Hero:** `assets/hero.webp` görselinden yüzleri kesmeyen kare bir mobil kadraj (`hero-mobile.webp`) üret; `<picture>` ile 767 px ve altında bu kadrajı göster. Hero CTA sırasını rubriğe göre düzenle: birincil "📅 Masa Ayırt" → `rezervasyon.html`, ikincil "🎲 Oyunları Keşfet" → `oyunlar.html`, üçüncül Şans Çarkı. Başlık ve açıklama metninin zemine karşı kontrastını ölç (en az 4,5:1).
2. **Galeri (`galeri.html`):** Mevcut yapay zekâ görsellerinden en az 12 görsellik eşit oranlı grid (masaüstü 3, tablet 2, mobil 1 sütun). Her görsel gerçek bir `<button>` ile yerel `<dialog>` içinde büyük açılsın; sol/sağ ok düğmeleri ve klavye ok tuşlarıyla geçiş, "3 / 12" sayacı, × ve Escape ile kapanış, kapanınca odak tetikleyiciye dönsün. Sayfada "Görseller yapay zekâ ile üretilmiş konsept görsellerdir" notu bulunsun. Her görselin anlamlı alt metni olsun.
3. **İletişim (`iletisim.html`):** İletişim bilgileri ve konum haritası Hakkımızda sayfasından buraya taşınsın; Hakkımızda yalnızca hikâye ve ekibi anlatsın. "Bize Ulaşın" formu: Ad soyad*, E-posta*, Telefon (isteğe bağlı), Konu* (seçim listesi), Mesaj* (10–2000 karakter), KVKK onayı*, isteğe bağlı kampanya iletişim izni ve ekranda görünmeyen bir honeypot (spam tuzağı) alanı. Tarayıcı tarafında Türkçe hata mesajları alanın altında `aria-describedby` ile gösterilsin, `aria-live` ile duyurulsun. Form `POST /api/contact` adresine JSON göndersin; sunucu henüz yoksa "gönderildi" denmesin, dürüst bir hata mesajı gösterilsin.
4. Header'a Galeri ve İletişim bağlantılarını ekle; Mağaza'yı header'dan çıkarıp footer'da tut ki menü 1024 px'te tek satıra sığsın. Bütün sayfalarda header ve footer aynı kalsın.

**S — Style (Biçim):**
HTML5 + CSS3 + Vanilla JS; çok sayfalı yapı korunur, kütüphane (lightbox, jQuery vb.) eklenmez. Yalnızca `tokens.css` değişkenleri kullanılır; mevcut `glass-card`, `form-card`, `form-grid`, `kvkk-check` bileşenleri yeniden kullanılır. Otomatik dönen carousel yok; `prefers-reduced-motion` açıkken animasyon yok.

**T — Tone (Üslup):**
Kıdemli frontend geliştirici ve erişilebilirlik denetçisi gibi davran. Arayüz metinleri samimi ama net Türkçe; sistem mesajları kısa, kibar ve dürüst.

**A — Audience (Kitle):**
Kafeyi ziyaret etmeden önce mekânı görmek ve soru sormak isteyen öğrenciler; mobil, klavye ve ekran okuyucu kullanıcıları.

**R — Response (Çıktı):**
`assets/hero-mobile.webp`, güncellenmiş `index.html` ve `hakkimizda.html`, yeni `galeri.html` ve `iletisim.html`, `js/app.js` içinde galeri ve iletişim formu modülleri, `css/style.css` eklemeleri, bütün sayfalarda güncellenmiş header/footer; kabul kriterleri raporu.

**Kabul kriterleri:**
- 390 px'te hero kare görseli gösteriyor ve yüzler kesilmiyor; masaüstünde geniş görsel duruyor; hero görselinde `fetchpriority="high"` var, `loading="lazy"` yok.
- Birincil CTA `rezervasyon.html`'e, ikincil CTA `oyunlar.html`'e gidiyor.
- Hero başlık ve açıklama kontrastı ≥ 4,5:1.
- Galeri: 12 görsel, her biri klavyeyle açılıyor; ok tuşları, sayaç, Escape ve odak dönüşü çalışıyor.
- İletişim formu: boş gönderimde hangi alanların eksik olduğu söyleniyor; KVKK işaretlenmeden gönderilmiyor; honeypot görünmüyor; sunucu yokken "gönderildi" yazmıyor.
- 11 sayfanın hepsinde tek h1, doğru aria-current; 1024, 390 ve 320 px'te yatay taşma yok; konsol hatası yok.

**Sonuç notu:** Kabul kriterleri sağlandı: 390 px'te hero kare kadrajı (`hero-mobile.webp`, 670×670) yüzleri kesmeden gösteriliyor; birincil CTA "Masa Ayırt"; galeri 12 görselle klavye, ok tuşları, sayaç, Escape ve odak dönüşüyle çalışıyor; iletişim formu boş gönderimde eksik alanları listeliyor, KVKK onayı olmadan göndermiyor, sunucu yokken "gönderildi" yerine dürüst bir hata gösteriyor; 11 sayfada tek h1, 1024/390/320 px'te taşma ve konsol hatası yok. Testte iki sorun çıktı ve düzeltildi: (1) genel `* { margin: 0 }` sıfırlaması `<dialog>`'un ortalanmasını bozduğu için galeri penceresi mobilde üstte açılıyordu, `margin: auto` eklendi; (2) hero başlığındaki mor vurgulu kelimelerin kontrastı en kötü zemin pikseline göre 4,43:1 ölçüldü, renk açılarak 6,07:1'e çıkarıldı (beyaz başlık 7,60:1, açıklama 5,53:1).

**Doğrulama:** Playwright + Chrome ile 11 sayfa × 4 ekran genişliği; kontrast, ekran görüntüsündeki zemin piksellerinden WCAG formülüyle hesaplandı.

**Not:** Mobil hero kadrajı yeni bir görsel üretilmeden, mevcut hero görselinden kırpılarak hazırlandı.

---

## İSTEM 10 · Veritabanı şeması (Supabase / PostgreSQL)
Parça: Veritabanı   Araç: Claude   Tarih: 19.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz'in web sitesi 11 sayfaya ayrıldı; rezervasyon ve "Bize Ulaşın" formları hazır ama veriyi kaydedecek bir veritabanı yok. Final rubriğinin altın kuralı: web sitesi ve CRM aynı veritabanını kullanmalı; sitede yapılan rezervasyon CRM'de görünmeli. Veritabanı olarak Supabase (PostgreSQL, Frankfurt/İrlanda bölgesi, ücretsiz plan) seçildi. CRM tasarımında Ders 11 atölyesindeki 10 tablolu model (Customers, Products, Orders, OrderItems, Interactions, Tickets, Campaigns, CampaignEvents, Consents, Reservations) temel alınacak. İş modeli: masa/oyun ücreti yok, gelir yalnızca tatlı, içecek ve mağaza satışlarından geliyor; müşteriler çoğunlukla Bandırma'daki üniversite öğrencileri ve öğrenci toplulukları.

**O — Objective (Amaç):**
Play ProBiz için tek seferde çalıştırılabilen bir SQL şeması yaz:
1. Atölye modelinin 10 tablosunu Play ProBiz'e uyarla; ek olarak oyun kütüphanesi (`games`), destek kaydı geçmişi (`ticket_activities`) ve CRM yöneticileri (`crm_admins`) tablolarını ekle. Her eklemeyi gerekçesiyle belgele.
2. Web formlarının veriyi doğrudan tablolara değil, doğrulama yapan üç veritabanı fonksiyonuyla yazmasını sağla: `create_web_reservation`, `create_web_contact`, `subscribe_newsletter`. Bu fonksiyonlar müşteriyi e-posta veya telefona göre bulsun ya da yeni müşteri açsın, kaydı oluştursun ve insanların okuyabileceği bir kayıt numarası (ör. `RZV-000123`) döndürsün.
3. Gerçek menüyü (12 konsept tatlı, 10 içecek, 6 mağaza ürünü) ve 9 oyunu katalog olarak yükle.
4. Satırın sentetik (CRM gösterimi için üretilmiş) mi gerçek mi olduğunu her işlem tablosunda `is_synthetic` alanıyla ayır.
5. Satır düzeyi güvenliği (RLS) aç: ziyaretçiler hiçbir kişisel veriyi okuyamasın; CRM'e yalnızca `crm_admins` tablosunda kayıtlı, giriş yapmış yöneticiler erişebilsin; yazma fonksiyonlarını yalnızca sunucu (service role) çağırabilsin.

**S — Style (Biçim):**
PostgreSQL 15+ uyumlu, Supabase SQL Editor'da tek seferde çalışan; `snake_case` adlar; para birimi kuruş cinsinden tamsayı (`*_kurus`); zamanlar `timestamptz`; seçenekli alanlar için `CHECK` kısıtları; sipariş tutarları saklanmaz, kalemlerden hesaplanır (görünüm/view). İletişim izni geçmişi silinmez ve güncellenmez; yeni durum yeni satırdır. Bütün tablolar ve önemli kolonlar Türkçe `COMMENT` ile açıklanır. Betik tekrar çalıştırılırsa hata vermemeli (idempotent).

**T — Tone (Üslup):**
Veri modellemesi ve KVKK'ya uygun veri güvenliği konusunda deneyimli bir veritabanı mimarı gibi davran; kararları kısa, öğretici Türkçeyle açıkla.

**A — Audience (Kitle):**
Supabase'i ilk kez kullanan YBS öğrencileri (SQL Editor'a yapıştırıp çalıştıracaklar); ileride CRM ekranlarını ve sunucu fonksiyonlarını yazacak geliştirici; şemayı inceleyecek ders hocası.

**R — Response (Çıktı):**
`database/01_schema.sql` (tablolar, kısıtlar, indeksler, görünümler, RLS, fonksiyonlar), `database/02_katalog.sql` (ürün ve oyun kataloğu), `database/README.md` (çalıştırma adımları ve tablo özeti) ve `docs/er-diyagrami.md` (Mermaid ER diyagramı).

**Kabul kriterleri:**
- Betikler boş bir PostgreSQL veritabanında hatasız çalışıyor ve ikinci kez çalıştırıldığında da hata vermiyor.
- `create_web_reservation` geçerli veriyle `RZV-` ile başlayan bir kayıt numarası döndürüyor; KVKK onayı yoksa, geçmiş bir tarih seçilmişse, çalışma saatleri dışındaysa veya e-posta ve telefonun ikisi de boşsa reddediyor.
- Aynı e-postayla gelen ikinci form yeni müşteri açmıyor, var olan müşteriye bağlanıyor.
- Ziyaretçi rolü (`anon`) müşteri, rezervasyon ve mesaj tablolarından tek satır okuyamıyor; yazma fonksiyonlarını çağıramıyor.
- Katalogda 28 ürün ve 9 oyun var; fiyatlar sitedekiyle aynı.

**Sonuç notu:** Şema, Supabase'in `anon`, `authenticated` ve `service_role` rollerini ve `auth.uid()` fonksiyonunu taklit eden yerel bir PostgreSQL 16 veritabanında iki kez üst üste hatasız çalıştı (13 tablo, 28 ürün, 9 oyun). 21 test senaryosunun tamamı beklenen sonucu verdi:
- Geçerli masa rezervasyonu `RZV-000001` döndürdü; aynı e-posta büyük harfle tekrar gelince yeni müşteri açılmadı (müşteri sayısı 3, Defne'nin 2 rezervasyonu).
- KVKK onayı yok / geçmiş tarih / gece 03:00 / iletişim bilgisi yok / masa için 20 kişi → her biri ilgili alanda Türkçe hata mesajıyla reddedildi; spam alanı dolu kayıt yazılmadı.
- Etkinlik rezervasyonu müşteriyi `topluluk` tipine çevirdi; şikâyet mesajı `yuksek` öncelik ve `yeni` durumla `TLP-000001` olarak açıldı.
- İzin kaydı güncellenmek istendiğinde tetikleyici engelledi.
- `anon` rolü müşteri tablosundan 0 satır gördü, menüden 28 ürün gördü, yazma fonksiyonunu çağıramadı; yönetici olmayan giriş yapmış kullanıcı 0, `crm_admins`'teki yönetici 3 rezervasyon gördü ve durum güncelleyebildi.

Testte bir kusur bulundu ve düzeltildi: bültene ilk kez abone olan kişide `alreadySubscribed` alanı `false` yerine `null` dönüyordu (`coalesce` eklendi).

---

## İSTEM 11 · Sunucu fonksiyonları: formları veritabanına ve e-postaya bağlama
Parça: Web sitesi (back-end)   Araç: Claude   Tarih: 20.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz'in 11 sayfalık sitesi ve Supabase veritabanı (İstem 10) hazır. Ancak rezervasyon formu kaydı yalnızca ziyaretçinin tarayıcısına (localStorage) yazıyor; işletme bu kaydı hiç görmüyor. "Bize Ulaşın" formu da `/api/contact` adresine gönderiyor ama bu adreste çalışan bir sunucu yok. Final rubriği "Yol A"yı öneriyor: site Vercel'de yayınlanacak, formlar Vercel sunucu fonksiyonları (Node.js) üzerinden Supabase'e yazılacak, bildirim e-postası Resend ile gönderilecek. Veritabanına yazan fonksiyonlar (`create_web_reservation`, `create_web_contact`) doğrulamayı zaten yapıyor ve yalnızca `service_role` yetkisiyle çağrılabiliyor. Gizli anahtarlar hiçbir zaman koda veya GitHub'a girmeyecek; yalnızca Vercel ortam değişkenlerinde duracak.

**O — Objective (Amaç):**
1. `api/reservation.js` ve `api/contact.js` adında iki Vercel sunucu fonksiyonu yaz. Her biri yalnızca `POST` kabul etsin; gövdeyi beyaz listeyle ve uzunluk sınırlarıyla temizlesin; gizli spam alanı (honeypot) doluysa veritabanına hiç gitmesin; aynı IP'den kısa sürede gelen çok sayıda isteği sınırlasın; veritabanı fonksiyonunu `service_role` anahtarıyla çağırsın ve hata mesajlarını alan bazında geri döndürsün.
2. Kayıt başarılı olunca ekibe Resend ile bir bildirim e-postası gönder (rezervasyon kodu veya destek kaydı numarası, kişi, tarih, mesaj). E-posta gönderilemezse kayıt yine başarılı sayılsın; e-posta hatası ziyaretçiye yansımasın.
3. Ortam değişkeni eksikse fonksiyon gizli bilgi sızdırmadan anlaşılır bir hata versin; değişken adlarını `.env.example`'a yaz.
4. Rezervasyon sayfasında localStorage kaydını kaldır: iki form da (masa ve etkinlik) `/api/reservation`'a göndersin; alan bazında hata göstersin; KVKK onayı ve isteğe bağlı kampanya izni alsın; honeypot alanı eklensin; başarıda gerçek `RZV-` kodunu ve "talebiniz alındı, ekibimiz onaylayınca dönüş yapacak" mesajını göstersin. Rezervasyon veritabanında `beklemede` başladığı için "onaylandı" denmesin.
5. `vercel.json` ile sitenin `website/` klasöründen yayınlanmasını ve temel güvenlik başlıklarını ayarla; bağımlılıkları `package.json`'a yaz.

**S — Style (Biçim):**
Node.js 20, ES modülleri, tek dış bağımlılık `@supabase/supabase-js`. Yardımcı kod `api/_lib/` altında (alt çizgiyle başlayan klasör Vercel'de ayrı fonksiyon olmaz). JSON yanıt biçimi: başarı `{ "ok": true, "code": "RZV-000123" }`, doğrulama hatası `422 { "ok": false, "errors": { "alan": "mesaj" } }`. E-postadaki kullanıcı girdileri HTML olarak kaçışlanır (escape). Ön yüzde mevcut İletişim formu deseni (`field-error`, `form-status`) yeniden kullanılır.

**T — Tone (Üslup):**
Güvenliğe ve KVKK'ya dikkat eden, açıklamaları sade Türkçeyle yazan deneyimli bir back-end geliştirici gibi davran; ziyaretçiye giden hata mesajları nazik ve yol gösterici olsun.

**A — Audience (Kitle):**
Siteyi kullanan Bandırma'daki üniversite öğrencileri; bildirim e-postasını okuyan kafe ekibi; Vercel ve Resend'i ilk kez kuracak YBS öğrencileri; kodu inceleyecek ders hocası.

**R — Response (Çıktı):**
`api/reservation.js`, `api/contact.js`, `api/_lib/*.js`, `package.json`, `vercel.json`, güncellenmiş `website/rezervasyon.html` ve `website/js/app.js`, `.env.example` ve `docs/kurulum-vercel-resend.md` (adım adım kurulum).

**Kabul kriterleri:**
- Geçerli masa rezervasyonu `200 { ok: true, code: "RZV-…" }` döndürüyor ve kayıt Supabase'deki `reservations` tablosunda `beklemede` durumuyla görünüyor.
- KVKK onayı olmayan, geçmiş tarihli veya iletişim bilgisi olmayan istek `422` ile ilgili alanın hata mesajını döndürüyor; ön yüz bu mesajı alanın altında gösteriyor.
- Honeypot dolu istek veritabanına ulaşmıyor; `GET` isteği `405` alıyor; aynı IP'den 10 dakikada 9. istek `429` alıyor ve sayfa "sunucuya ulaşılamıyor" yerine sunucunun kendi mesajını gösteriyor.
- Ortam değişkenleri yoksa `500` ile "sunucu yapılandırması eksik" mesajı dönüyor; yanıtta anahtar veya iç hata ayrıntısı yer almıyor.
- Resend hata verse bile kayıt başarılı dönüyor.
- Repoda gerçek anahtar yok; `.env.example` yalnızca boş değişken adlarını içeriyor.

**Sonuç notu (yerel test, 20.12.2026):** Fonksiyonlar, Supabase'in REST arayüzünü taklit eden küçük bir test sunucusu ve İstem 10'daki yerel PostgreSQL veritabanıyla denendi; Resend çağrıları yakalandı, gerçek e-posta gönderilmedi.
- Sunucu testleri (21/21): geçerli masa ve etkinlik talebi `RZV-` kodu döndürdü; KVKK yok / geçmiş tarih / iletişim yok / saat dışı / masa için 30 kişi / grup adı yok → `422` ve doğru alan hatası; `GET` → `405`; bozuk JSON → `400`; honeypot dolu istek veritabanına hiç ulaşmadı; 9. istek → `429`; ortam değişkeni yokken `500` ve yanıtta anahtar adı yok; yanlış anahtarla veritabanı reddetti, ziyaretçiye iç hata sızmadan `502` döndü; Resend hata verince kayıt yine başarılı sayıldı; e-postadaki `<b>` gibi girdiler kaçışlandı.
- Tarayıcı testleri (1440 ve 390 px): boş form alan bazında hata ve odak; sunucunun saat hatası ilgili alanın altında; başarılı talep `RZV-…` kodu, "Talebiniz alındı · onay bekliyor" kartı ve veritabanında `beklemede` kayıt; iletişim formu `TLP-…` kodu; yatay taşma yok; sunucuya ulaşılamazsa dürüst hata.
- Testte bulunan ve düzeltilen kusur: hız sınırına takılan ziyaretçiye "sunucuya ulaşılamıyor" yazıyordu; artık sunucunun kendi mesajı gösteriliyor. Sınır, düzeltme yapan gerçek kullanıcılar takılmasın diye 5'ten 8 isteğe çıkarıldı.
- Canlıya alırken bulunan hata: `package.json` dosyası Node.js 20 sürümünü istiyordu; Vercel bu sürümü artık desteklemediği için ilk yayın denemesi "Found invalid or discontinued Node.js Version" hatasıyla durdu. Sürüm `24.x` olarak güncellendi.
- Bilinen sınır: hız sınırı her Vercel sunucu örneğinin kendi belleğinde tutulduğu için "en iyi çaba" düzeyindedir; asıl koruma honeypot alanı ve veritabanı doğrulamasıdır.

**Canlı test (20.12.2026, https://playprobiz.vercel.app):** Vercel'de 4 ortam değişkeniyle (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`) yayına alındı. Rezervasyon sayfasından gönderilen gerçek talep `RZV-000001` kodunu aldı ve Supabase `reservations` tablosunda `beklemede` durumuyla göründü. İletişim formundan gönderilen mesaj `TLP-…` kodlu destek kaydı olarak `tickets` tablosuna yazıldı. İki işlem için de ekibe Resend bildirim e-postası ulaştı. Test kayıtlarının notunda "CANLI TEST" yazıyor.

---

## İSTEM 12 · Sentetik veri üreticisi ve CRM analiz katmanı
Parça: Veritabanı / CRM   Araç: Claude   Tarih: 20.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz'in Supabase veritabanı (İstem 10) ve web formları (İstem 11) canlıda çalışıyor; siteden gelen ilk gerçek kayıtlar (`RZV-000001`, `TLP-…`) veritabanında. Sırada CRM paneli var. Final yönergesi CRM grafiklerinin anlamlı görünmesi için Ders 12'deki gibi sabit seed'li sentetik veri istiyor: "birkaç yüz müşteri, birkaç bin kayıt". Sentetik kayıtlar "Müşteri 0001" gibi adlandırılmalı ve `is_synthetic = true` ile işaretlenmeli. Hesaplar tutarlı olmalı: iptal edilen satışa sayılmamalı, kayıt tarihinden önce sipariş olmamalı, negatif tutar olmamalı. KPI tanımları `docs/` klasöründe yazılı olmalı. CRM'de en az 4 RFM segmenti, bir kohort / geri dönme tablosu ve segmente bağlı kampanya isteniyor. Play ProBiz'in müşterisi Bandırma'daki üniversite öğrencileri ve toplulukları; masa ücreti alınmadığı için gelirin tamamı tatlı, içecek ve mağaza satışlarından geliyor. Akademik takvim (vize/final haftaları, yaz tatili) ziyaretleri doğrudan etkiliyor.

**O — Objective (Amaç):**
1. `database/seed/03_sentetik_veri.sql`: Sabit seed'li (`setseed(0.20261120)`), tekrar çalıştırılınca kopya üretmeyen bir PL/pgSQL üreticisi yaz. 15.09.2025 açılışından 19.12.2026'ya kadar 400 öğrenci ve 20 topluluk; beş davranış personası (sadık oyuncu, hafta sonu grubu, sınav dönemi, keşifçi, kayıp); persona ve akademik takvime göre ziyaret sıklığı, saati ve grup büyüklüğü; ziyaretten rezervasyon, sipariş ve kalem; 8 kampanya ve huni olayları; iletişim izinleri ve geri çekilmeleri; destek kayıtları ve işlem geçmişi; etkileşim notları.
2. Bütün tutarlılık kurallarına uy ve her birini sorguyla doğrula. Aynı betik iki ayrı veritabanında birebir aynı veriyi üretmeli.
3. `database/04_crm_analitik.sql`: RFM puanları ve en az 4 segment (`v_customer_rfm`), CRM müşteri listesi (`v_customer_list`), kampanya hunisi (`v_campaign_stats`), tek çağrıda dashboard (`crm_dashboard`: KPI kartları ve önceki dönem karşılaştırması, günlük seri, kategori payı, en çok satanlar, gün × saat yoğunluğu, siteden gelen canlı akış), kohort tablosu (`crm_cohort`), segmente bağlı kampanya oluşturma (`crm_create_campaign`, yalnızca izinli müşteriler) ve destek kaydı değişikliklerinin otomatik günlüğü.
4. Analiz fonksiyonlarını yalnızca `crm_admins` tablosundaki kullanıcı çalıştırabilsin; ziyaretçi (anon) hiçbir CRM verisine erişemesin.
5. `docs/kpi-tanimlari.md`: KPI, RFM, kohort ve kampanya tanımlarını yaz.

**S — Style (Biçim):**
PostgreSQL 15+ / Supabase SQL Editor'a yapıştırılıp çalıştırılabilir, açıklamaları Türkçe yorum satırları. Tutarlar kuruş cinsinden tam sayı, tarihler İstanbul saatine göre. Görünümler `security_invoker = true`. Fonksiyonlar JSON (`jsonb`) döndürür, hata mesajları alan bazında ve Türkçe. Rastgele seçimler her zaman belirleyici bir sırayla (müşteri numarası) yapılır.

**T — Tone (Üslup):**
Veri modelini savunabilecek, iş kurallarını açıkça yazan bir CRM analisti ve veritabanı geliştiricisi gibi davran. Sentetik verinin gerçekçi ama abartısız olmasına, sayıların bir kafenin ölçeğine uymasına dikkat et.

**A — Audience (Kitle):**
CRM'i her sabah açıp "dün ne oldu, bugün kimi aramalıyım?" diye bakacak kafe yöneticisi; veri modelini ve hesapları puanlayacak ders hocası; betikleri Supabase'de çalıştıracak YBS öğrencileri.

**R — Response (Çıktı):**
`database/seed/03_sentetik_veri.sql`, `database/04_crm_analitik.sql`, `docs/kpi-tanimlari.md`; güncellenmiş `database/README.md` ve `docs/er-diyagrami.md`.

**Kabul kriterleri:**
- Kayıttan önce sipariş, gerçekleşmeyen rezervasyonun siparişi, çalışma saati dışı sipariş, sıfır/negatif tutar, tıklamadan kampanya indirimi, izinsiz kampanya hedeflemesi ve kalemsiz sipariş sayıları **0**.
- İki ayrı veritabanında üretilen verinin parmak izleri (md5) aynı; betik ikinci kez çalışınca hiçbir şey eklemiyor.
- Siteden gelen gerçek kayıtlar değişmiyor ve `is_synthetic = false` olarak kalıyor.
- Dashboard'daki net satış ve sipariş sayısı, aynı aralık için bağımsız bir sorguyla birebir aynı.
- Ziyaretçi dashboard'u çağıramıyor ve müşteri listesini okuyamıyor; yönetici olmayan giriş yapmış kullanıcı 0 satır görüyor; yönetici bütün veriyi görüyor.
- En az 4 RFM segmenti oluşuyor; kampanya oluşturma hatalı girişi alan bazında reddediyor ve yalnızca izinli müşterileri hedefliyor.

**Sonuç notu (yerel test, 20.12.2026):** Betikler Supabase rollerini taklit eden yerel bir PostgreSQL 16 veritabanında, siteden gelmiş bir gerçek rezervasyon ve mesajın yanında çalıştırıldı. Üretim 1,8 saniye sürdü: 420 müşteri, 6.640 sipariş, 20.206 kalem, 1.958 rezervasyon, 256 destek kaydı, 600 etkileşim, 1.312 kampanya olayı.
- 18 tutarlılık kontrolünün tamamı geçti (kabul kriterlerindeki sayıların hepsi 0, kampanya hunisi her adımda bir öncekinden küçük ya da eşit).
- RFM 7 segment üretti. Örnek: Şampiyonlar ortalama 5 gün önce gelmiş, 31 sipariş; Kaybedilmek Üzere 203 gün önce, 22 sipariş; Uykuda 248 gün önce, 2 sipariş.
- Kohort tablosu akademik takvimi yansıtıyor: Temmuz–Ağustos sütunlarında geri dönüş oranı belirgin düşüyor, Eylül'de yeniden yükseliyor.
- Son 30 gün dashboard'u net satış ve sipariş sayısında bağımsız sorguyla birebir aynı sonucu verdi. Sorgular 0,15–0,9 saniyede döndü.
- Güvenlik ve işlem testleri geçti: ziyaretçi reddedildi; yönetici olmayan kullanıcı 0 satır gördü; kampanya oluşturma 7 hatalı alanı ayrı ayrı bildirdi, aynı adı ikinci kez kabul etmedi ve "Kaybedilmek Üzere" segmentindeki izinli 41 kişiyi hedefledi; destek kaydının durumu ve sorumlusu değişince günlüğe değiştiren yöneticinin adıyla satır düştü.
- Testte bulunan ve düzeltilen kusurlar: (1) Kampanyalı bir sipariş, müşterinin tıklamasından önce oluşabiliyordu; kampanya olayları siparişlerden önce üretilecek şekilde yeniden sıralandı. (2) İleri tarihli rezervasyonların oluşturulma zamanı gelecekte kalabiliyordu. (3) Aynı seed iki veritabanında farklı veri üretti; sebep, bazı rastgele seçimlerin uuid sırasına göre yapılmasıydı. Bütün seçimler müşteri numarasına göre sıralandı ve parmak izleri eşitlendi. (4) Topluluk kanalındaki "Bahar Turnuvası" kampanyasının hedef kitlesi boş çıkıyordu; topluluklar hedefe eklendi. (5) Kampanya kullanımı ve açık destek kaydı sayısı gerçekçi olmayacak kadar düşüktü; oranlar ayarlandı.

**Canlı kurulum (20.12.2026):** `seed/03_sentetik_veri.sql` ve `04_crm_analitik.sql` Supabase SQL Editor'da çalıştırıldı. Sonuç sayıları yerel testle birebir aynı çıktı: 420 sentetik müşteri, 6.640 sipariş, 1.959 rezervasyon (1.958 sentetik + siteden gelen `RZV-000001`), 257 mesaj (256 + siteden gelen `TLP-000001`), 8 kampanya. Sabit seed gerçek ortamda da aynı veriyi üretti. Supabase Authentication'da bir yönetici kullanıcısı açıldı ve `crm_admins` tablosuna eklendi (e-posta onaylı).

---

## İSTEM 13 · CRM paneli 1: giriş, yönetici paneli, rezervasyonlar, gelen mesajlar
Parça: CRM   Araç: Claude   Tarih: 21.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz'in Supabase veritabanında siteden gelen gerçek kayıtlar ve sabit seed'li sentetik veri birlikte duruyor (İstem 10–12). Analiz katmanı (`crm_dashboard`, `v_customer_rfm`, destek kaydı günlüğü) ve bir CRM yöneticisi hazır. Final yönergesinin "altın kuralı": sitede bir rezervasyon yapılır, CRM yenilenir, rezervasyon oradadır. CRM'e yalnızca yönetici e-posta + şifre ile girebilmeli, müşteri verisi herkese açık olmamalı. Panel siteyle aynı marka kimliğini (mor palet, Baloo 2 + Plus Jakarta Sans, logo) taşımalı ama bir yönetim aracı gibi sade ve okunur olmalı; boş liste, yükleniyor ve hata durumları için ekranda mesaj olmalı. Rubrik: dashboard'da 4–6 KPI kartı ve en az 2 grafik; rezervasyon durumu değiştirilebilmeli; gelen mesajlar sorumlu ve çözüm durumuyla listelenmeli; gerçek ve sentetik kayıtlar ayırt edilebilmeli.

**O — Objective (Amaç):**
1. `crm/` klasöründe, her sayfası ayrı HTML olan bir CRM yaz: `giris.html`, `index.html` (yönetici paneli), `rezervasyonlar.html`, `mesajlar.html`. Ortak kod `src/core.js` ve `src/charts.js` dosyalarında olsun.
2. Giriş: Supabase Auth (e-posta + şifre). Girişten sonra `crm_admins` kaydı yoksa oturumu kapat ve "yönetici değil" de. Korunan sayfalar oturumsuz açılmasın, giriş ekranına `next` parametresiyle dönsün (yalnızca uygulamanın kendi sayfalarına yönlendirme).
3. Yönetici paneli: tarih aralığı seçimi (7/30/90 gün, bu ay, 12 ay); 6 KPI kartı (net satış, sipariş ve ortalama sepet, yeni müşteri, aktif müşteri, bugünkü/haftalık rezervasyon ve onay bekleyen, açık mesaj) önceki eşit dönemle karşılaştırmalı; net satış çubuk grafiği (uzun aralıkta haftalık/aylık toplama), kategori payı, en çok satanlar, gün × saat yoğunluk haritası, RFM segment dağılımı; **siteden gelen canlı akış** ve "bugün ilgilen" listesi.
4. Rezervasyonlar: arama, zaman/tür/kaynak filtresi, sayılı durum sekmeleri, sayfalama; satır içinde durum geçişleri (beklemede → onaylandı → geldi / gelmedi / iptal, geri alma), işlemi yapan yönetici sorumlu olarak yazılsın; saati gelmemiş rezervasyon "geldi/gelmedi" işaretlenemesin.
5. Gelen mesajlar: açık mesajlar varsayılan, filtreler, yan panelde mesaj, müşteri bağlantısı, durum/öncelik/sorumlu/çözüm notu (kapatmak için not zorunlu), iç not ekleme ve işlem geçmişi.
6. Gerçek (web) kayıtlar rozet ve satır işaretiyle, sentetik kayıtlar ayrı rozetle gösterilsin; listelerde "yalnızca gerçek" filtresi olsun.
7. Listelerin okuyacağı görünümleri `database/05_crm_ekranlar.sql` dosyasına yaz.

**S — Style (Biçim):**
Bağımlılıksız vanilla HTML/CSS/JS; tek dış kütüphane jsDelivr'den sürümü sabitlenmiş `@supabase/supabase-js`. Grafikler kütüphanesiz SVG/HTML: tek eksen, ince çubuk ve yuvarlatılmış uç, silik ızgara, tek seri = marka moru, ısı haritasında tek tonlu mor rampa; her grafikte üzerine gelince ipucu ve "tablo" görünümü. Metin kontrastı WCAG AA (≥ 4,5:1), görünür odak halkası, klavyeyle kullanım, `aria-live` durum mesajları, durum rozetlerinde renk + simge + metin. Para kuruştan TL'ye `Intl.NumberFormat("tr-TR")`, tarihler İstanbul saatiyle. Masaüstü ve 390 px telefonda yatay taşma olmasın; mobilde menü açılır panel. Güvenlik başlıkları `crm/vercel.json`'da (CSP, noindex, çerçeveleme yasağı).

**T — Tone (Üslup):**
Kafe ekibinin günlük işini hızlandıran, sakin ve net bir yönetim aracı dili: kısa etiketler, eylem odaklı düğmeler ("Onayla", "Geldi"), yol gösteren boş durum mesajları, suçlamayan hata mesajları.

**A — Audience (Kitle):**
Play ProBiz'in kurucu ortakları ve vardiya sorumluları (teknik olmayan kullanıcılar); paneli canlı akışla test edecek ders hocası.

**R — Response (Çıktı):**
`crm/giris.html`, `crm/index.html`, `crm/rezervasyonlar.html`, `crm/mesajlar.html`, `crm/css/crm.css`, `crm/src/{config,core,charts,giris,dashboard,rezervasyonlar,mesajlar}.js`, `crm/assets/` (logo, fontlar), `crm/vercel.json`, `crm/README.md`, `database/05_crm_ekranlar.sql`.

**Kabul kriterleri:**
- Oturumsuz korunan sayfa giriş ekranına yönlendiriyor; yanlış şifre ve boş alan hata veriyor; yönetici olmayan hesap reddediliyor ve oturumu kapatılıyor; çıkıştan sonra korunan sayfa açılmıyor.
- Dashboard'daki net satış kartı, aynı aralık için bağımsız SQL sorgusuyla aynı.
- Siteden gelen rezervasyon ve mesaj canlı akışta, rezervasyon listesinde gerçek rozetle görünüyor.
- "Onayla" veritabanında durumu `onaylandi`, sorumluyu giriş yapan yönetici yapıyor; sayfa yenilenince korunuyor.
- Mesajı not yazmadan kapatmak engelleniyor; kaydedince işlem geçmişine durum ve sorumlu değişikliği yönetici adıyla düşüyor.
- 390 px'te yatay taşma yok; konsolda beklenmeyen hata yok.

**Sonuç notu (yerel test, 21.12.2026):** CRM, Supabase'in giriş ve veri arayüzünü (`/auth/v1`, `/rest/v1`) taklit eden küçük bir test sunucusuyla ve Supabase'teki kurulumun birebir kopyası olan yerel PostgreSQL veritabanıyla (01 → 05, gerçek bir web rezervasyonu + mesaj, bir yönetici ve bir yönetici olmayan kullanıcı) Chromium'da uçtan uca test edildi. Test sunucusu her isteği gerçek `anon` / `authenticated` rolleriyle çalıştırdığı için RLS gerçekten devredeydi.
- 37 kontrolün tamamı geçti: yönlendirme, yanlış şifre, yönetici olmayan hesabın reddi; 6 KPI; net satış kartı = bağımsız SQL (₺407.529); 12 ayda aylık toplama; canlı akışta `RZV-000001` ve `TLP-000001`; grafik ipucu ve tablo görünümü; "Onayla" → veritabanında `onaylandi | Tugay Olgun`, yenileyince korunuyor; yalnızca gerçek filtresi; sayfalama; boş durum mesajı; mesajı notsuz kapatma engeli; kaydedince işlem geçmişinde "Çözüldü" ve "Buse Naz Yürek" değişiklikleri "Tugay Olgun" adıyla; iç not; Escape ile panel kapanıyor; 390 px'te üç sayfada taşma yok; çıkıştan sonra erişim yok.
- Konsoldaki tek 4xx, testte bilerek yanlış girilen şifreye karşılık gelen `400 /auth/v1/token` yanıtı (Supabase'in gerçek davranışı).
- Metin/zemin kontrastları hesaplandı: en düşük 4,82:1 (ipucu metni, sayfa zemini üzerinde); marka moru 7,1:1.
- Testte bulunan ve düzeltilen kusurlar: (1) 390 px'te rezervasyon durum sekmeleri ekrandan taşıyordu → sarmalı yapıldı. (2) KPI kartları geniş ekranda 5 + 1 diye bölünüyordu → tek sıraya alındı. (3) "İşlemde" rozetindeki ◐ simgesi fontta olmadığından bozuk görünüyordu → "…" ile değiştirildi. (4) Rezervasyon satırında düğmeler alt alta dizilip satırı uzatıyordu ve "2 gün önce geldi" ifadesi "Geldi" durumuyla karışıyordu → ayrıntı düğmesi kod hücresine taşındı, ifade "Talep: 2 gün önce" oldu.

**Canlı test (22.12.2026, https://playprobiz-crm.vercel.app):** CRM ikinci bir Vercel projesi olarak yayınlandı (Root Directory = `crm`, ortam değişkeni yok; tarayıcıda yalnızca publishable anahtar). Supabase'te açılan yönetici hesabıyla giriş yapıldı; yönetici paneli 6 KPI kartı, grafikler ve siteden gelen `RZV-000001` / `TLP-000001` ile açıldı. **Altın kural testi:** web sitesinden yeni bir masa rezervasyonu gönderildi (`RZV-001960`), CRM'de "Yenile" ile canlı akışta "Beklemede" olarak göründü, Rezervasyonlar sayfasında "Onayla" ile onaylandı ve sayfa yenilendikten sonra da "Onaylandı" olarak kaldı.

---

## İSTEM 14 · CRM paneli 2: müşteri listesi, 360° profil, kampanyalar, analitik
Parça: CRM   Araç: Claude   Tarih: 21.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz CRM'inin giriş, yönetici paneli, rezervasyon ve mesaj ekranları hazır (İstem 13). Analiz katmanı RFM segmentlerini, kampanya hunisini ve kohort tablosunu hesaplıyor (İstem 12). Final rubriğinin kalan CRM kalemleri: **müşteri listesi** (arama, segment / tarih / durum filtresi, sıralama), **müşteri 360°** (bir müşterinin bütün rezervasyon, sipariş, mesaj, not ve iletişim izni tek ekranda), **kayıt işlemleri** (yeni müşteri, düzenleme, not; yenileyince kaybolmamalı), **kampanyalar** (oluşturma ve hangi müşteri grubuna gittiği) ve **analitik** (en az 4 RFM segmenti, kohort / geri dönme tablosu, segmente bağlı kampanya). İletişim izni KVKK / İYS gereği geçmişiyle tutuluyor; izinsiz kişiye kampanya gitmemeli.

**O — Objective (Amaç):**
1. `musteriler.html`: arama (kod, ad, e-posta, telefon), RFM segmenti, kayıt tarihi, durum (aktif/arşiv), e-posta izni, tür ve kaynak (gerçek/sentetik) filtreleri, sıralama (son etkinlik, harcama, sipariş, en uzun süredir gelmeyen, kayıt tarihi, ad), sayfalama ve **yeni müşteri** formu (iletişim izni dahil; aynı e-posta varsa mevcut müşteriye bağlantı ver).
2. `musteri.html?kod=…`: özet kartları (harcama, sipariş, ortalama sepet, son sipariş, rezervasyon/gelmeme, RFM puanları), segmente göre aksiyon önerisi, sipariş / rezervasyon / mesaj / not / kampanya / izin olaylarını tek akışta filtreli gösteren geçmiş, iletişim bilgileri, izin durumu ve değiştirme (geçmiş silinmeden), favori ürünler, son 12 ay harcama grafiği, kalemleriyle sipariş tablosu. Buradan **düzenleme**, **not / görüşme ekleme** ve telefonla gelen **rezervasyon ekleme** (çalışma saati ve kişi sayısı kontrolüyle) yapılabilsin.
3. `kampanyalar.html`: özet kartları (aktif kampanya, ulaşılan kişi, açılma ve tıklanma oranı, kampanyalı ciro), kampanya tablosu, satıra tıklayınca huni ve hedef kitle listesi; **yeni kampanya** formu: segment ve kanal seçilince izinli hedef kitlenin kaç kişi olduğu anında gösterilsin, alan bazında hata mesajları olsun.
4. `analiz.html`: RFM segment özeti (kişi ve pay, ortalama son sipariş / sipariş / harcama, cironun payı, önerilen aksiyon, segmentin müşterilerine ve kampanya oluşturmaya bağlantı), R × F ızgarası, segment kuralları, kohort ısı haritası.
5. Veritabanı tarafını `database/06_crm_musteri.sql` dosyasına yaz: `crm_customer_360(kod)` (tek çağrıda bütün geçmiş, yalnızca yönetici), `v_rfm_summary`, `v_rfm_grid`, `v_campaign_targets`.

**S — Style (Biçim):**
İstem 13'teki tasarım sistemi ve bileşenler (kart, tablo, rozet, yan panel, grafik modülü) aynen kullanılır; yeni bağımlılık yok. Formlarda etiketli alanlar, alan altında hata mesajı, `aria-invalid`, hatalı ilk alana odak. Liste ekranlarında arka arkaya gelen isteklerde yalnızca en son isteğin cevabı gösterilir. Para, tarih ve yüzde Türkçe biçimde.

**T — Tone (Üslup):**
Kafe ekibine "şimdi ne yapmalıyım?" diyen, eylem öneren bir dil ("Geri dönüş kampanyasına alın ya da arayın"); izin konusunda dikkatli ve açık ("Yalnızca müşteri açıkça onay verdiyse kaydedin").

**A — Audience (Kitle):**
Play ProBiz'in kurucu ortakları ve vardiya sorumluları; müşteri listesi, 360° profil ve analitiği puanlayacak ders hocası.

**R — Response (Çıktı):**
`crm/musteriler.html`, `crm/musteri.html`, `crm/kampanyalar.html`, `crm/analiz.html`, `crm/src/{musteriler,musteri,musteri-form,kampanyalar,analiz}.js`, `crm/css/crm.css` eklemeleri, `database/06_crm_musteri.sql`; güncellenmiş belgeler.

**Kabul kriterleri:**
- Liste toplamı ve segment / kayıt tarihi filtreleri bağımsız SQL sayımlarıyla aynı; harcamaya göre sıralama doğru; gerçek müşteri aranınca bulunuyor ve işaretli.
- Yeni müşteri `source = crm`, `is_synthetic = false` olarak kaydediliyor, seçilen izin `consents` tablosuna yazılıyor; aynı e-posta reddediliyor ve mevcut müşteriye bağlantı veriliyor.
- 360°'deki sipariş sayısı ve toplam harcama veritabanıyla aynı; not, düzenleme, rezervasyon ve izin değişikliği veritabanına yazılıyor ve sayfa yenilenince duruyor; izin geçmişi silinmiyor.
- Yeni kampanya seçilen segmentteki izinli müşterilerin tamamını, yalnızca onları hedefliyor; ekrandaki kitle sayısı ile hedeflenen kişi sayısı aynı.
- Analitikte en az 4 RFM segmenti, 5 × 5 R × F ızgarası ve kohort tablosu var; 390 px'te yatay taşma yok.

**Sonuç notu (yerel test, 21.12.2026):** İstem 13'teki test düzeneğiyle (Supabase taklidi + kurulumun birebir kopyası, 01 → 06) Chromium'da uçtan uca test edildi.
- 33 kontrolün tamamı geçti: liste toplamı (aktif müşteri) ve "Kaybedilmek Üzere" filtresi (67) SQL ile aynı; harcamaya göre sıralama; gerçek müşteri araması; son 30 gün kayıt filtresi; boş form ve aynı e-posta hataları; yeni müşteri `crm | false | izinli` olarak kaydedildi; 360°'de 80 sipariş ve toplam harcama SQL ile aynı; not, düzenleme (yenileyince duruyor), rezervasyon (30 kişilik masa ve 23:45 reddedildi; geçerli olan `onaylandi | telefon | crm | Tugay Olgun`), izin değişikliği (izin geçmişi korunarak); olmayan müşteri mesajı; 8 kampanya, huni ve hedef kitle; `?segment=` ile açılan formda kitle 43 kişi, oluşturulan kampanya 43 kişiyi hedefledi; 8 RFM segmenti, 5 × 5 ızgara, 16 kohort satırı (ay 0 = %100); dört sayfada 390 px'te taşma yok.
- İstem 13'ün 37 testi de değişikliklerden sonra yeniden çalıştırıldı ve geçti (toplam 70/70).
- Testte bulunan ve düzeltilen kusurlar: (1) **Yarış durumu:** arama kutusu silinip hemen başka filtre seçilince eski isteğin cevabı sonradan gelip listeyi yanlış gösterebiliyordu. Rezervasyon, mesaj ve müşteri listelerine "yalnızca en son isteğin cevabı" kontrolü eklendi. (2) 360° fonksiyonundaki kampanya bölümü bütün müşterilerin RFM'ini yeniden hesaplıyordu; doğrudan kampanya olaylarından okunacak şekilde değiştirildi. (3) Sipariş tablosu 50 satırla sayfayı uzatıyordu; ilk 15 + "tümünü göster" yapıldı. (4) RFM tablosu kartın dışına taşıyordu; pay sütunu sadeleştirildi. (5) Tarih alanları iki farklı biçimde gelebiliyordu; yalnızca-tarih alanları için ortak biçimlendirici eklendi.

**Canlı test (22.12.2026):** Müşteriler listesi, arama (gerçek müşteri `MUS-000001`, mor çizgi ve "Web · gerçek" rozetiyle), 360° profil (geçmişte `RZV-000001`, `RZV-001960`, `TLP-000001` ve onaylama) ve Analitik sayfası canlıda açıldı. **Kampanyalar sayfası ise "canceling statement due to statement timeout" hatası verdi** → İstem 15.

---

## İSTEM 15 · Canlıda bulunan zaman aşımı: RLS ve kampanya sorgusu performansı
Parça: Veritabanı / CRM   Araç: Claude   Tarih: 22.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
CRM canlıya alındı ve sayfaların çoğu çalıştı, ama Kampanyalar sayfası Supabase'te "canceling statement due to statement timeout" hatası verdi. Supabase, giriş yapmış kullanıcının (`authenticated`) sorgusunu 8 saniyede keser. Yerel testlerde süre sınırı olmadığı için sorun görülmemişti. Yerel ölçüm: `select * from v_campaign_stats` 3.058 ms sürüyor ve RLS'teki `is_crm_admin()` yetki kontrolü tek sorguda **55.448 kez** çalışıyor. Supabase'in kendi `auth.uid()` fonksiyonu her çağrıda oturum bilgisini çözümlediği için orada maliyet daha yüksek.

**O — Objective (Amaç):**
1. RLS kurallarını Supabase'in önerdiği biçime çevir: `using ((select public.is_crm_admin()))`. Böylece kontrol sorgu başına bir kez çalışsın; güvenlik kuralının anlamı değişmesin.
2. `v_campaign_stats` görünümünü, aynı sütun ve türleri koruyarak, kampanyalı siparişleri tek geçişte toplayacak şekilde yeniden yaz.
3. Eksik indeksleri ekle (kampanyalı sipariş, müşteri başına kampanya olayı, rezervasyona bağlı sipariş).
4. Yerel test sunucusunu Supabase'e daha çok benzet: 8 saniyelik süre sınırı ve Supabase'teki gibi oturum bilgisini çözümleyen `auth.uid()`. Bütün CRM testlerini bu koşullarda yeniden çalıştır ve her isteğin süresini ölç.
5. Değişikliği `database/07_performans.sql` dosyasına yaz.

**S — Style (Biçim):**
Tekrar çalıştırılabilir SQL; yorum satırlarında sorun, sebep ve çözüm. Görünümün dışarıya verdiği sütunlar değişmez, yani CRM kodu değişmeden çalışır.

**T — Tone (Üslup):**
Sorunu ölçerek bulan, düzeltmeyi yine ölçerek kanıtlayan bir veritabanı geliştiricisi gibi davran.

**A — Audience (Kitle):**
CRM'i her gün kullanacak ekip; yavaş/çalışmayan ekranı fark edecek ders hocası.

**R — Response (Çıktı):**
`database/07_performans.sql`; güncellenmiş belgeler.

**Kabul kriterleri:**
- `v_campaign_stats` sonuçları düzeltmeden önceki hâliyle birebir aynı (parmak izi eşit), süresi 100 ms'nin altında.
- Yetki kontrolü sorgu başına bir kez çalışıyor; yetkisiz kullanıcı yine hiçbir satır göremiyor.
- 8 saniyelik süre sınırıyla bütün CRM testleri geçiyor; hiçbir istek 1 saniyeyi aşmıyor.
- Canlıda Kampanyalar sayfası açılıyor.

**Sonuç notu (yerel test, 22.12.2026):**
- `v_campaign_stats`: 3.058 ms → **7,9 ms**; `is_crm_admin()` çağrısı 55.448 → **4**; sonuç parmak izi (md5) düzeltmeden önce ve sonra aynı.
- Test sunucusuna Supabase'in 8 saniyelik sınırı ve Supabase biçimindeki `auth.uid()` eklendi; İstem 13'ün 37 ve İstem 14'ün 33 testi bu koşullarda geçti (70/70). Ölçülen 222 isteğin hiçbiri 1 saniyeyi aşmadı: en yavaşı müşteri listesi (~490 ms), dashboard en fazla 149 ms.
- Not: Müşteri düzenleme akışında bir test çalıştırmasında kayıttan sonra ekranın güncellenmediği **bir kez gözlendi**; aynı akış ardından 40 kez tekrarlandı ve yeniden üretilemedi (her seferinde veritabanına doğru yazıldı ve yenilemeden sonra ekranda kaldı). Canlıda ayrıca kontrol edilecek.
- Ders: yerel testler canlı ortamın sınırlarıyla (süre sınırı, gerçekçi yetki fonksiyonu) çalıştırılmadığında performans sorunları ancak canlıda görülüyor.

**Canlı test (22.12.2026):** `07_performans.sql` Supabase SQL Editor'da çalıştırıldı ("Success. No rows returned"). Daha önce zaman aşımına uğrayan Kampanyalar sayfası sayfa yenilenince 8 kampanya ve özet kartlarıyla açıldı.

---

## İSTEM 16 · Yapay zekâ asistanı "Kural Kurabiyesi": bilgi dosyası, üç LLM görevi, sunucu fonksiyonu
Parça: Yapay zekâ uygulaması   Araç: Claude   Tarih: 23.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Play ProBiz'in web sitesi ve CRM'i canlıda (İstem 08–15). Final yönergesinin 3. parçası (20 puan) start-up'a özel, LLM kullanan, masaüstüne kurulan ve siteden ulaşılan bir uygulama istiyor. Şartlar: en az iki farklı LLM görevi; menüyü, fiyatları, saatleri, kuralları ve marka dilini bilmesi; bilgiyi sistem isteminden ya da bir bilgi dosyasından okuması; **bilmediğini uydurmaması** ("bunu bilmiyorum, bize ulaşın"); API anahtarının kodda ve GitHub'da görünmemesi; istemlerin `ai-app/src/prompts/` klasöründe durması. Tam puan için asistanın bir rezervasyonu CRM'e yazması. Antigravity'nin eski Python sunucusunda bir "Kural Kurabiyesi" sohbeti vardı, ama oyun kurallarını modelin genel bilgisinden yanıtlıyordu ve rezervasyonla bağlantısı yoktu. Sitenin "Kural Kurabiyesi" sayfası bu eski sunucuya bağlı olduğu için canlıda çalışmıyor. LLM olarak Google Gemini API kullanılacak (anahtar Vercel ortam değişkeninde).

**O — Objective (Amaç):**
1. `ai-app/src/knowledge/` klasöründe asistanın tek bilgi kaynağını oluştur: `playprobiz-bilgi.md` (adres, saatler, rezervasyon kuralları, Club, kafeye özel deneyimler, bilinmeyenler listesi, marka dili), `katalog.json` (menü, oyunlar, mağaza, Club ödülleri; sitenin verisinden ve veritabanı kataloğundan üretilmiş, fiyatlar kuruş cinsinden), `oyun-kurallari.md` (9 oyun + satranç; resmî kural / ev kuralı ayrımı; emin olunmayan oyunda "bilgi dosyamda yok").
2. `ai-app/src/prompts/` klasörüne sistem istemini ve üç görev talimatını yaz: **soru yanıtlama + sınıflandırma** (`cevap`, `biliniyor`, `konu`, `yonlendirme`), **oyun + tatlı + içecek önerisi** (yalnızca katalogdan; toplamı model değil sunucu hesaplar), **doğal dilden rezervasyon taslağı** (tarih/saat/kişi çıkarma, eksikleri sorma, kişisel veri istememe).
3. `api/asistan.js` Vercel fonksiyonunu yaz: görev seçimi, mesaj geçmişi sınırı, IP başına hız sınırı, Gemini'yi JSON şemasıyla (yapılandırılmış çıktı) çağırma, model çıktısını **sunucuda doğrulama** (katalogda olmayan ürün/oyun atılır, kişi sayısına uymayan oyun düzeltilir, fiyat ve toplam katalogdan hesaplanır, rezervasyon tarih/saat/kişi kuralları kontrol edilir), anahtar yoksa ya da Gemini hata verirse anlaşılır mesaj.
4. Rezervasyon taslağı kullanıcı tarafından onaylanınca mevcut `/api/reservation` uç noktası kullanılsın; kanal `ai-asistan` olarak CRM'e düşsün.

**S — Style (Biçim):**
Node.js ES modülleri, bağımlılık eklenmeden (`fetch`). Bilgi ve istem dosyaları Vercel fonksiyonuna `includeFiles` ile eklenir. Gemini'ye `x-goog-api-key` başlığıyla, düşük sıcaklıkla (0,3) ve `responseMimeType: application/json` + `responseSchema` ile istek atılır. Model adı `GEMINI_MODEL` ortam değişkeninden okunur, varsayılan `gemini-3.5-flash-lite`; model bulunamazsa `gemini-3.8-flash` denenir. Yanıt biçimi: `{ ok, gorev, cevap, biliniyor, ... }`.

**T — Tone (Üslup):**
Asistan samimi, enerjik ve kısa konuşur, "sen" diye hitap eder, en fazla 1–2 emoji kullanır; kural anlaşmazlığında tarafsızdır. Kod tarafında güvenliği ve doğrulanabilirliği öne alan bir geliştirici gibi davran.

**A — Audience (Kitle):**
Kafeye gelen ya da gelmeyi düşünen üniversite öğrencileri (sitede ve masaüstü uygulamasında); asistanı "bilmediği bir şey sorarak" deneyecek ders hocası.

**R — Response (Çıktı):**
`ai-app/src/knowledge/{playprobiz-bilgi.md, katalog.json, oyun-kurallari.md}`, `ai-app/src/prompts/{sistem-istemi.md, gorev-sohbet.md, gorev-oneri.md, gorev-rezervasyon.md}`, `api/asistan.js`, `api/_lib/{gemini.js, bilgi.js}`, `api/reservation.js` güncellemesi (`ai-asistan` kanalı), `vercel.json` güncellemesi, `.env.example` güncellemesi.

**Kabul kriterleri:**
- Bilgi dosyasındaki bütün fiyatlar sitedeki fiyatlarla ve veritabanı kataloğuyla aynı.
- Modelin önerdiği katalog dışı bir ürün ya da oyun yanıttan atılıyor; kişi sayısına uymayan oyun uygun bir oyunla değiştiriliyor; toplam tutar katalogdan hesaplanıyor.
- Rezervasyon taslağında geçmiş tarih, çalışma saati dışı saat ve kişi aralığı dışı değerler sunucuda yakalanıp kullanıcıya bildiriliyor; onaylanan taslak `ai-asistan` kanalıyla `RZV-` kodu alıyor.
- API anahtarı yokken `503`, Gemini hata verirken `502` ve anlaşılır Türkçe mesaj; yanıtta anahtar ya da iç hata ayrıntısı yok.
- Canlıda: menüdeki bir fiyat doğru söyleniyor; bilgi dosyasında olmayan bir şey (ör. Wi-Fi şifresi, glutensiz tatlı) sorulunca "bilmiyorum" deniyor; asistan üzerinden yapılan rezervasyon CRM'de görünüyor.

**Sonuç notu:** Claude bilgi dosyasını sitenin kendi veri dizilerinden ve veritabanı kataloğundan otomatik üretti; böylece asistanın söylediği fiyatlarla menü sayfası ve CRM aynı kaynağa dayanıyor. En önemli tasarım kararı, **toplam tutarı ve katalog kontrolünü modele bırakmamak** oldu: model yalnızca ürün kimliği ve adet öneriyor, fiyatı ve toplamı sunucu hesaplıyor. Kural dışı bir rezervasyon (gece 02:00, geçmiş tarih, 30 kişilik masa) sunucuda yakalanıp kullanıcıya bildiriliyor. Ek olarak Gemini'nin JSON'u kod bloğu içinde döndürdüğü durum için toleranslı okuma, model bulunamazsa yedek modele geçiş ve anahtar yokken 503 eklendi. Eski Antigravity sürümü kuralları modelin genel bilgisinden yanıtlıyordu ve canlıda çalışmıyordu; yeni sürüm bilmediğini açıkça söylüyor. Testler sahte bir Gemini sunucusu ve gerçek PostgreSQL üzerinde yapıldı: 31/31 (fiyat yanıtı, bilinmeyen soru, katalog dışı ürünün atılması, toplam doğruluğu, saat/tarih/kişi kuralları, yedek model, kota ve anahtar hataları, hız sınırı, `ai-asistan` kanalıyla CRM'e yazılan rezervasyon).

**Canlı test (23.12.2026, https://playprobiz.vercel.app):** Google AI Studio'dan alınan anahtar (yeni `AQ.` biçimi) Vercel'e `GEMINI_API_KEY` olarak (Secret, Production + Preview) eklendi ve site yeniden yayınlandı. Menü sayfasındaki "🍪 Asistan" düğmesiyle açılan panelde: "Hafta sonu kaça kadar açıksınız?" → "11:00 – 00:30" (bilgi dosyasıyla aynı); "UNO Cheesecake ne kadar?" → "175 ₺" (menü ve veritabanıyla aynı); "Wi-Fi şifreniz ne?" → "Bunu bilmiyorum" + telefon ve Bize Ulaşın formu + "Bilgi dosyamda yok" etiketi. **Kendi hatamızı da asistan yakaladı:** Claude'un hazır soru düğmesine koyduğu "Lotus Cheesecake" menüde olmayan bir üründü; asistan fiyat uydurmadı, "bilmiyorum" dedi. Hazır soru menüdeki UNO Cheesecake ile değiştirildi. Öneri: 6 kişi, "Kahkaha / parti", 1.500 ₺ bütçe → Tabu (4–10+ kişi) + D&D Lava Cake ×2, Hogwarts Brownie, Mor Neon Berry Milkshake ×3, Latte ×3; toplam 1.235 ₺ (satırların toplamına eşit, kişi başı 206 ₺). Rezervasyon: "6 kişi Tabu oynamaya geleceğiz. Cumartesi akşam 8'de" → taslak 26.12.2026 20:00, 6 kişi, Tabu; gönderilince **RZV-001961** kodu alındı ve CRM'in Rezervasyonlar ekranında "AI asistan" kanalı, "Beklemede" durumu ve "Gerçek" rozetiyle göründü.

---

## İSTEM 17 · Kural Kurabiyesi arayüzü, Windows masaüstü uygulaması ve web sitesi entegrasyonu
Parça: Yapay zekâ uygulaması / Web   Araç: Claude   Tarih: 23.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
İstem 16'daki `/api/asistan` hazır. Yönerge, yapay zekâ uygulamasının **masaüstüne kurulup kendi ikonundan açılmasını** (README'de ikon ve açık uygulama ekran görüntüsüyle) ve **web sitesinden ulaşılabilmesini** istiyor. Hocanın test senaryosu: "Sitedeki asistan butonuna basıyoruz → asistan açılıyor". Tam puan için asistanın CRM ile konuşması gerekiyor. Ekipte kimsenin derleme aracı kurma deneyimi yok ve geliştirme Windows'ta yapılıyor; kurulum dosyasının her bilgisayarda aynı biçimde üretilmesi gerekiyor. Sitedeki eski "Kural Kurabiyesi" sohbeti, canlıda olmayan eski Python sunucusuna bağlı.

**O — Objective (Amaç):**
1. Site ve masaüstü için **tek bir arayüz** yaz (`ai-app/src/renderer/`): üç sekme (Soru sor / Bana öner / Masa ayırt), öneri kartında oyun + ürün tablosu ve toplam, rezervasyonda düzenlenebilir taslak formu (ad, telefon/e-posta, KVKK onayı, kampanya izni, honeypot) ve sonuçta `RZV-` kodu. Sohbetteki yönlendirme ("masa ayırtmak istiyorum") ilgili sekmeye geçiş düğmesi olsun.
2. **Electron masaüstü uygulaması**: güvenli pencere ayarları, yalnızca iki izinli uç noktaya istek atan dar bir köprü (`preload.js`), dış bağlantıların sistem tarayıcısında açılması, uygulama ikonu, NSIS kurulum dosyası ve masaüstü kısayolu.
3. **GitHub Actions** iş akışı: `ai-app/` değiştiğinde Windows sunucusunda kurulum dosyasını üretip Releases'e sabit adla (`Kural-Kurabiyesi-Kurulum.exe`) yüklesin; sitede bu dosyaya kalıcı bir indirme bağlantısı olsun.
4. **Site entegrasyonu**: 11 sayfanın hepsinde sağ altta "🍪 Asistan" düğmesi (panel içinde asistan, Esc ve kapat düğmesiyle kapanır, mobilde ekrana sığar, Şans Çarkı düğmesiyle çakışmaz). `kural-kurabiyesi.html` sayfası asistanı gömülü göstersin ve masaüstü indirme kartı içersin. Eski `/api/kural-kurabiyesi` sohbet kodu kaldırılsın. Arayüz Vercel derlemesinde `website/asistan/` altına kopyalansın (tek kaynak).

**S — Style (Biçim):**
Vanilla HTML/CSS/JS, framework yok; sitenin renk ve yazı tipleri (Baloo 2, Plus Jakarta Sans) yerel dosyalarla. Arayüzde sıkı bir CSP (satır içi script/stil yok); model metni önce HTML kaçışından geçirilip sonra biçimlendirilsin. Electron 45, electron-builder 26, Node 22.

**T — Tone (Üslup):**
Arayüz metinleri marka diliyle: samimi, "sen" hitabı, kısa. Kullanıcıya rezervasyonun **onaylandığını değil, talebin alındığını** söyle.

**A — Audience (Kitle):**
Siteyi telefondan ve bilgisayardan kullanan öğrenciler; uygulamayı indirip kuracak ve siteden asistanı açacak ders hocası; kurulum dosyasını GitHub'dan indirecek ekip üyeleri.

**R — Response (Çıktı):**
`ai-app/src/renderer/{index.html, asistan.css, asistan.js, assets/}`, `ai-app/{main.js, preload.js, package.json, package-lock.json, build/icon.ico, build/icon.png, scripts/site-kopyala.mjs, README.md}`, `.github/workflows/ai-app-windows.yml`, `website/js/app.js` (asistan düğmesi, eski sohbetin kaldırılması), `website/css/style.css`, `website/kural-kurabiyesi.html`, `website/assets/kural-kurabiyesi-ikon.webp`, `vercel.json`, `.gitignore`.

**Kabul kriterleri:**
- Sitedeki her sayfada "🍪 Asistan" düğmesine basınca asistan açılıyor; 390 px genişlikte panel ekrana sığıyor ve düğme çarkla çakışmıyor; konsolda hata yok.
- Öneri kartındaki toplam, satırların toplamına eşit; "Bu kombin için masa ayırt" rezervasyon sekmesine geçiyor.
- Sohbetle doldurulan taslak, eksik ad/iletişim/KVKK durumunda gönderilmiyor; gönderilen talep `RZV-` kodu alıyor ve CRM'de "AI asistan" kanalıyla görünüyor.
- Masaüstü uygulamasında Node.js erişimi yok (`require` tanımsız) ve izinsiz bir uç noktaya istek reddediliyor.
- GitHub Actions'ta iş akışı başarılı; Releases'te `Kural-Kurabiyesi-Kurulum.exe` var; kurulumdan sonra masaüstünde ikon çıkıyor.

**Sonuç notu:** Arayüzü site ve masaüstü için tek kodda tutmak, aynı hatayı iki yerde düzeltme riskini ortadan kaldırdı: masaüstünde istekler Electron köprüsünden, sitede `fetch` ile gidiyor; arayüz hangisinde çalıştığını kendisi algılıyor. Tarayıcı testlerinde (Playwright) iki sorun çıktı ve düzeltildi: `<meta>` CSP'sindeki `frame-ancestors` yönergesi tarayıcı tarafından yok sayılıp konsola hata yazıyordu, başarı kartındaki satır içi stil de CSP'ye takılıyordu. Ayrıca Kural Kurabiyesi sayfasında gömülü asistan açılışta giriş kutusuna odaklanınca sayfa aşağı kayıyordu; odaklama yalnızca uygulama kendi penceresindeyken yapılacak biçimde değiştirildi. Masaüstü uygulaması sanal ekranda gerçekten çalıştırılıp uzaktan sürüldü: soru yanıtı geldi, `require` tanımsızdı, izinsiz `/api/admin` isteği 400 ile reddedildi, rezervasyon RZV-001964 koduyla `ai-asistan` kanalından veritabanına yazıldı. Paket içeriği electron-builder ile doğrulandı; kurulum dosyasının son adımı Windows'a özgü olduğu için GitHub Actions'ın Windows sunucusunda üretiliyor. Tarayıcı testleri: 18/18.

**Canlı test (23.12.2026):** Sitedeki her sayfada "🍪 Asistan" düğmesi canlıda göründü ve panel açıldı (testler yukarıda, İstem 16). GitHub Actions iş akışı (Windows sunucusu) ilk çalışmada 1 dk 46 sn'de başarıyla bitti ve `Kural-Kurabiyesi-Kurulum.exe` Releases'e yüklendi. **Ancak Tugay'ın Windows 11 bilgisayarında kurulum dosyası "Akıllı Uygulama Denetimi, güvenli olmayabilecek bir uygulamayı engelledi" uyarısıyla açılamadı** (uygulama imzasız; bu denetim "yine de çalıştır" seçeneği sunmuyor) → İstem 18.

---

## İSTEM 18 · Canlıda bulunan engel: Akıllı Uygulama Denetimi → yüklenebilir web uygulaması (PWA)
Parça: Yapay zekâ uygulaması   Araç: Claude   Tarih: 23.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Kural Kurabiyesi'nin Electron kurulum dosyası GitHub Actions'ta sorunsuz üretiliyor, fakat Windows 11'in **Akıllı Uygulama Denetimi** (Smart App Control) açık olan bilgisayarlarda imzasız uygulamaları doğrudan engelliyor. Kod imzalama sertifikası ücretli ve öğrenci projesinde yok. Denetimi kapatmak da çözüm değil: Windows'ta bu ayar bir kez kapatılınca bilgisayar sıfırlanmadan geri açılamıyor. Hocanın bilgisayarında da bu denetim açık olabilir; o durumda "masaüstüne kurulup kendi ikonundan açılıyor" maddesi test edilemez.

**O — Objective (Amaç):**
Asistanı, imzasız bir `.exe` gerektirmeden **masaüstüne kendi ikonuyla kurulabilen** bir uygulama haline getir: web uygulaması tanım dosyası (manifest: ad, kısa ad, `standalone` görünüm, 192/512 px ve "maskable" ikonlar, tema renkleri), `/asistan/` kapsamında bir service worker (arayüzü önbelleğe alsın, her zaman önce ağı denesin, `/api/` isteklerini asla önbelleğe almasın, çevrimdışıyken arayüz açılsın ve anlaşılır bir hata versin), tarayıcının yükleme penceresini açan **"📲 Yükle"** düğmesi (site panelinde, yani çerçeve içinde yükleme yapılamadığı için asistanı yeni sekmede açsın; düğme desteklenmezse menüden yükleme ipucu göstersin; uygulama zaten kuruluysa gizlensin). Kural Kurabiyesi sayfası "Uygulama olarak yükle" yolunu önerilen yol olarak göstersin, Electron kurulum dosyası ikinci seçenek olarak kalsın ve Akıllı Uygulama Denetimi açıkça anlatılsın. Electron sürümü bundan etkilenmesin.

**S — Style (Biçim):**
Bağımlılık yok; mevcut `ai-app/src/renderer/` dosyalarına ek. Service worker yalnızca güvenli bağlamda (`https` / yerel geliştirme) ve masaüstü uygulamasının dışında kaydedilsin. Vercel'de `sw.js` için `Cache-Control: no-cache`, manifest için doğru içerik türü.

**T — Tone (Üslup):**
Kullanıcıya sade ve yönlendirici: hangi tarayıcıda, hangi düğmeye basılacağı tek cümlede.

**A — Audience (Kitle):**
Asistanı bilgisayarına kurmak isteyen öğrenciler ve uygulamayı kendi bilgisayarında kurup açacak ders hocası.

**R — Response (Çıktı):**
`ai-app/src/renderer/{manifest.webmanifest, sw.js, icons/icon-192.png, icons/icon-512.png, icons/maskable-512.png}`, `index.html`, `asistan.js`, `asistan.css` güncellemeleri, `website/kural-kurabiyesi.html`, `vercel.json`, `ai-app/README.md`, `README.md`.

**Kabul kriterleri:**
- Chrome'un geliştirici araçlarına göre manifest hatasız ve sayfa "yüklenebilir" (yükleme engeli yok); service worker `/asistan/` kapsamında etkin.
- Çevrimdışıyken arayüz açılıyor, soru gönderilince "Sunucuya ulaşılamadı" deniyor; önbellekte `/api/` isteği yok.
- Site panelindeki "📲 Yükle" düğmesi asistanı yeni sekmede açıyor; orada tarayıcının yükleme penceresi açılıyor.
- Kurulumdan sonra masaüstünde 🍪 ikonu oluşuyor ve uygulama kendi penceresinde, adres çubuğu olmadan açılıyor.

**Sonuç notu:** Claude kullanıcıya Akıllı Uygulama Denetimi'ni kapatmayı önermedi, çünkü kapatma geri alınamıyor; bunun yerine engeli hiç tetiklemeyen bir kurulum yolu ekledi. Böylece asistan artık üç biçimde kullanılabiliyor: sitedeki panel, tarayıcıdan "uygulama olarak yükle" (önerilen) ve Electron kurulum dosyası (denetimin kapalı ya da değerlendirme modunda olduğu bilgisayarlar için). Otomatik tarayıcı testinde (Chrome'un geliştirici protokolü) manifest hatasız okundu, sayfa için yükleme engeli raporlanmadı, service worker etkinleşti, çevrimdışı açılış ve hata mesajı çalıştı, `/api/` önbelleğe alınmadı; site panelindeki düğme asistanı yeni sekmede açtı: 12/12. Önceki testler de yeniden geçti (arayüz 18/18, sunucu 31/31).

**Canlı test (23.12.2026):** Push sonrası Vercel yeniden yayınladı. Tugay, Akıllı Uygulama Denetimi açık olan Windows 11 bilgisayarında Brave ile `https://playprobiz.vercel.app/asistan/index.html?yukle=1` adresini açıp uygulamayı yükledi: masaüstünde "Kural Kurabiyesi · Play ProBiz Asistanı" kısayolu 🍪 ikonuyla oluştu, görev çubuğunda da kendi ikonuyla göründü. Uygulama kendi penceresinde (adres çubuğu olmadan) açıldı; "UNO Cheesecake ne kadar?" → "175 ₺". Ekran görüntüleri: `docs/ekran-goruntuleri/kural-kurabiyesi-masaustu-ikon.png`, `docs/ekran-goruntuleri/kural-kurabiyesi-uygulama.png` (README'de `ai-app/README.md`).

---

## İSTEM 19 · README'nin 7 zorunlu maddesi, mimari belgesi, ER diyagramı görseli ve CRM demo hesabı
Parça: Bütünlük / Belgeler   Araç: Claude   Tarih: 24.12.2026   Etiket: [ORİJİNAL]

**C — Context (Bağlam):**
Üç parça da canlıda çalışıyor (site, CRM, Kural Kurabiyesi). Yönergenin "Repo düzeni ve README" satırı (4 puan) README'de 7 madde istiyor: start-up adı, logosu ve tek cümlelik tanımı; canlı site, CRM ve video linki; ana sayfa (masaüstü + mobil), CRM ve yapay zekâ uygulaması ekran görüntüleri; kullanılan teknolojiler ve neden seçildikleri; çalıştırma adımları; test için CRM giriş bilgisi (gerçek şifre değil, demo hesap); ekip üyeleri ve kimin neyi yaptığı. Örnek klasör yapısında ayrıca `docs/mimari.md` ve `database/er-diagram.png` var. README şu an geliştirme aşaması notu taşıyor ve bu maddelerin çoğu eksik. Yönerge gerçek kişilerin adının, telefonunun ve e-postasının repoda olmamasını istiyor.

**O — Objective (Amaç):**
1. README'yi 7 maddeyi sırayla karşılayacak biçimde baştan yaz: logo ve tek cümlelik tanım, bağlantılar tablosu (site, CRM, asistan, iki masaüstü kurulum yolu, video), ekran görüntüleri, klasör yapısı ve kayıt akışı, teknoloji tablosu (her biri için bir cümlelik gerekçe), 1-2-3 diye çalıştırma adımları, demo CRM hesabı, ekip tablosu.
2. Ana sayfanın masaüstü (1440 px) ve mobil (390 px) görüntülerini, CRM'in yönetici paneli, rezervasyonlar ve RFM analizi görüntülerini al. Görüntülerde gerçek kişi adı ya da telefonu olmasın.
3. `docs/mimari.md`: parçaların bağlantısını gösteren bir Mermaid akış diyagramı, veri akışları tablosu ve tasarım gerekçeleri.
4. `docs/er-diyagrami.md` içindeki Mermaid koduyla `database/er-diagram.png` görselini üret.
5. Hoca için yalnızca bu projeye ait bir CRM demo hesabının nasıl açılacağını adım adım anlat; şifre ekip üyelerinin gerçek şifrelerinden farklı olsun.

**S — Style (Biçim):**
Markdown; GitHub'da düzgün görünen tablolar ve göreli bağlantılar. Görseller `docs/ekran-goruntuleri/` klasöründe; fotoğraf benzeri görseller JPEG, arayüz görüntüleri PNG.

**T — Tone (Üslup):**
Kısa, açık, hocanın hızlıca tarayabileceği biçimde; abartısız.

**A — Audience (Kitle):**
Projeyi değerlendirecek ders hocası ve repoyu ilk kez açan biri.

**R — Response (Çıktı):**
`README.md`, `docs/mimari.md`, `docs/er-diyagrami.md` (PNG bağlantısı), `database/er-diagram.png`, `docs/ekran-goruntuleri/{ana-sayfa-masaustu.jpg, ana-sayfa-mobil.jpg, crm-yonetici-paneli.png, crm-rezervasyonlar.png, crm-analitik.png}`.

**Kabul kriterleri:**
- README'de 7 maddenin her biri ayrı bir bölüm olarak var ve bütün bağlantılar çalışıyor.
- Ekran görüntülerinde gerçek kişi adı, telefonu ya da e-postası yok.
- Mermaid diyagramları hatasız çiziliyor.
- Demo hesapla CRM'e girilebiliyor; demo hesap olmayan bir kullanıcı veri göremiyor.

**Sonuç notu:** Ekran görüntüleri canlı siteyle aynı kodu ve aynı sabit seed'li sentetik veriyi kullanan yerel test ortamında alındı. Test veritabanında ekip üyesinin adıyla açılmış eski bir test kaydı ekranda görünüyordu; görüntüden önce bu kayıt "Web Test Kaydı" olarak yeniden adlandırıldı. İki Mermaid diyagramı da `mermaid-cli` ile çizdirilerek sözdizimi doğrulandı; ER diyagramı aynı yolla PNG'ye çevrildi. "Kimin neyi yaptığı" bölümü ekipten alınan bilgiyle dolduruldu. Repo GitHub'da herkese açık (Public).

**Canlı test (24.12.2026):** Supabase Authentication'da `demo@playprobiz.com` kullanıcısı "Auto Confirm User" ile açıldı ve `crm_admins` tablosuna "Demo Hesap (Değerlendirme)" adıyla, `personel` rolüyle eklendi; tabloda yalnızca iki satır var (ekibin yönetici hesabı ve demo hesap). Gizli pencerede demo bilgileriyle https://playprobiz-crm.vercel.app adresine giriş yapıldı; yönetici paneli açıldı ve oturum "Demo Hesap (Değerlendirme)" olarak göründü. README GitHub'da herkese açık repoda 7 maddesiyle yayında.
