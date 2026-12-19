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
