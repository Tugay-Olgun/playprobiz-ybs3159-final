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
- **Aşama 2 (İstem 08–19):** Claude. Bu aşamadaki her istem baştan CO-STAR biçiminde yazılmış ve çalıştırılmıştır.
- **Aşama 3 (İstem 20 ve sonrası):** Görsel revizyon. Arayüz düzenlemelerinde Google Antigravity, kod, veri ve etkileşimlerde Claude kullanıldı. Antigravity'nin değiştirdiği dosyalar her seferinde Claude ile satır satır kontrol edildi.
- **Skill kullanımı:** Claude tarafında kayıtlı olarak `dataviz` (CRM grafikleri), `pdf` (bu kitapçığın PDF'i) ve `built-in-browser` (canlı site kontrolü) skill'leri kullanıldı. Ders 09'daki skill'lerin hangi istemde kullanıldığına dair elimizde kayıt bulunmadığı için burada belirtilmemiştir.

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
| 20 | Üst menüye Mağaza, Club'ın üst menüye taşınması | Web sitesi | Antigravity | [ORİJİNAL] |
| 21 | Veri revizyonu: e-posta ile dönüş, yeni içecek menüsü, Paramanya yerine Entrika | Web sitesi / Back-end / Veritabanı / Yapay zekâ | Claude | [YENİDEN YAZILDI] |
| 22 | Üst menünün sadeleştirilmesi, profil düğmesi ve Entrika görseli | Web sitesi / Görsel üretim | Antigravity + Claude | [ORİJİNAL] |
| 23 | Alt sayfa başlık alanlarının yenilenmesi | Web sitesi | Antigravity | [ORİJİNAL] |
| 24 | Ana sayfa giriş bölümü (hero) | Web sitesi | Antigravity | [ORİJİNAL] |
| 25 | Menü sayfası: yazılar, tatlı ve içecek görselleri, içecek paneli | Web sitesi / Görsel üretim | Antigravity + Claude | [ORİJİNAL] |
| 26 | ProBiz Atölye: isim, sade tasarım, emojilerin kaldırılması | Web sitesi | Antigravity + Claude | [ORİJİNAL] |
| 26-R1 | ProBiz Atölye başlığına emoji ve ışık | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 27 | Galeri: mozaik düzen | Web sitesi | Antigravity | [ORİJİNAL] |
| 28 | İletişim: "Bizi Bulun" kartı ve tanıtım videosu | Web sitesi / Görsel üretim | Antigravity + Claude | [ORİJİNAL] |
| 29 | Club üye kartı ve VIP ifadelerinin kaldırılması | Web sitesi | Antigravity + Claude | [ORİJİNAL] |
| 30 | Açılış animasyonu: kırılan kurabiye | Web sitesi | Claude | [YENİDEN YAZILDI] |
| 30-R1 | Giriş ve kayıttan sonra aynı animasyon | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 31 | Oyunlar: tıklayınca büyüyen oyun kartları | Web sitesi | Claude | [YENİDEN YAZILDI] |
| 32 | Hakkımızda sayfası metinleri | Web sitesi | Claude | [YENİDEN YAZILDI] |
| 33 | Kurucu kartları ve Kural Kurabiyesi düğmesi | Web sitesi | Claude | [YENİDEN YAZILDI] |
| 33-R1 | Şans Çarkı düğmesinin geri gelmesi | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 33-R2 | Kurucu kartlarının telefonda düzgün çevrilmesi | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 34 | Galeri: iki bölüm ve etkileşimli kafe krokisi | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 35 | İçinde yürünebilen 3 boyutlu sanal tur | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 35-R1 | Sanal turun ayrı sayfa olması, galeri sekmelerinin sırası | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 36 | Ana sayfa slaydı ve arka planda akan kurabiyeler | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 36-R1 | Ana sayfadaki oyun kartlarının düzeltilmesi | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 37 | Bardak siparişi: siteden CRM'e, CRM'den kullanıcının bildirimine | Web sitesi / Back-end / Veritabanı / CRM | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 37-R1 | Sipariş ekranında bardak fiyatı | Web sitesi / Yapay zekâ uygulaması | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 38 | Teslim öncesi denetim ve kapanış | Bütünlük / Belgeler | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 39 | CRM Zekâ: yönetici yapay zekâsı, canlı salon, tahmin, gece modu | CRM / Yapay zekâ uygulaması / Veritabanı | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 39-R1 | Yönetici asistanının canlıda çalışması ve geliş sırasına göre sıralama | CRM / Back-end | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 40 | CRM kararlarının müşteriye e-postayla iletilmesi | CRM / Back-end / Veritabanı | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 40-R1 | Son güvenlik denetimi ve kapanış | Bütünlük / Back-end | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 41 | Club üyeleri: üye kartı ve profil fotoğrafı CRM'de | Web sitesi / Back-end / Veritabanı / CRM | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 42 | Güçlü şifre çubuğu ve bildirim çekmecesi | Web sitesi | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 42-R1 | Kuponlarda sepet düğmesi kaldırıldı, Canlı salon bugünle sınırlandı | Web sitesi / CRM | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 43 | Teslim öncesi son kontrol ve demo gizliliği | Web sitesi / Veritabanı / Belgeler | Claude | [ORİJİNAL · CO-STAR DIŞI] |
| 44 | Tanıtım videosu | Belgeler / Bütün parçalar | Claude | [ORİJİNAL · CO-STAR DIŞI] |

> Aşama 1 istemleri (01–07) aşağıda, Aşama 2'den önce yer alıyor. Kaynak dosyalar ayrıca `istem-arsivi-antigravity/` klasöründe saklanıyor.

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

# AŞAMA 1 — Google Antigravity ile Geliştirme (vize dönemi)

Bu aşamanın istemleri Google Antigravity'de yazıldı. Kaynak dosyalar ayrıca `docs/istem-arsivi-antigravity/` klasöründe saklanıyor. Orijinal metni kaybolan istemler **[YENİDEN YAZILDI]** etiketiyle, üretilen sonuca bakılarak sonradan CO-STAR biçiminde yazıldı; orijinali elde olanlar kelimesi kelimesine verildi.

---

## İSTEM 01 · Web sitesi temel mimarisi ve ana sayfa
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [YENİDEN YAZILDI]

> Orijinal istem metni kayboldu. Aşağıdaki CO-STAR metni, üretilen siteye bakılarak sonradan yazıldı; kullanılan orijinal metin değildir.

**C — Context (Bağlam):**
Bandırma'da üniversite öğrencilerine ve arkadaş gruplarına masa ücreti olmadan (0 ₺) kutu oyunu, oyun temalı konsept tatlılar ve kahve deneyimi sunan Play ProBiz kafesinin resmi web sitesi geliştiriliyor.

**O — Objective (Amaç):**
Neon mor ve sıcak amber tonlarında, tek sayfa geçişli (SPA), masaüstü/tablet/mobil uyumlu marka web sitesi iskeletini; Ana Sayfa, Oyunlar, Menü, AI Bardak Stüdyosu, Kural Kurabiyesi, Mağaza, Rezervasyon & Etkinlik, Biz Kimiz ve Play ProBiz Club sayfalarıyla birlikte kurmak.

**S — Style (Biçim):**
Modern, koyu mor temalı, cam dokulu (glassmorphism), mikro animasyonlu ve sıradan şablonlardan uzak butik marka tasarımı.

**T — Tone (Üslup):**
Samimi, genç, enerjik ve davetkâr Türkçe marka dili.

**A — Audience (Kitle):**
Bandırma'daki üniversite öğrencileri, kutu oyunu toplulukları ve arkadaş grupları.

**R — Response (Çıktı):**
Semantik HTML5, CSS3 tasarım sistemi değişkenleri, vanilla JavaScript sayfa yönlendirme ve erişilebilir responsive arayüz.

**Sonuç notu:** Çıktı, vize teslimindeki tek dosyalık (SPA) siteydi. Final yönergesi her sayfanın ayrı bir dosya olmasını istediği için yapı İstem 08'de çok sayfalıya taşındı.

---

## İSTEM 02 · AI Karton Bardak Stüdyosu
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [YENİDEN YAZILDI]

> Orijinal istem metni kayboldu. Aşağıdaki CO-STAR metni, üretilen özelliğe bakılarak sonradan yazıldı; kullanılan orijinal metin değildir.

**C — Context (Bağlam):**
Misafirlerin yalnızca fiziksel kafede hazırlanacak hatıra karton bardaklarını önceden deneyimleyebilmesi gerekiyor.

**O — Objective (Amaç):**
Fotoğraf yükleme, 6 oyun evreni filtresi, bardak/kapak rengi, baskı stili, özel kavisli slogan ve 3D döndürme/yakınlaştırma/kaydırma özelliklerini gerçek zamanlı HTML5 Canvas üzerinde sunan ve PNG indirme imkânı veren interaktif bardak stüdyosu oluşturmak.

**S — Style (Biçim):**
Masaüstünde solda sabit, mobilde üstte kompakt sabit önizleme ile canlı tasarım aracı deneyimi.

**T — Tone (Üslup):**
Yaratıcı, keşif odaklı, "Yalnızca kafemize özel" vurgulu.

**A — Audience (Kitle):**
Oyun gecesini hatıraya dönüştürmek isteyen kafe ziyaretçileri.

**R — Response (Çıktı):**
HTML5 Canvas konik karton bardak motoru, canlı kontrol paneli ve `/api/mug-analyze` entegrasyonu.

**Sonuç notu:** Bardak stüdyosu sitede `bardak-studyosu.html` sayfası olarak duruyor. Antigravity'nin `/api/mug-analyze` uç noktası eski Python sunucusundaydı; canlı sitede bu uç nokta olmadığı için stüdyonun tasarım yorumu sunucuya gitmeden, tarayıcıdaki hazır önerilerle üretiliyor.

---

## İSTEM 03 · Masa / etkinlik rezervasyonu ve Play ProBiz Club
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [YENİDEN YAZILDI]

> Orijinal istem metni kayboldu. Aşağıdaki CO-STAR metni, üretilen özelliğe bakılarak sonradan yazıldı; kullanılan orijinal metin değildir.

**C — Context (Bağlam):**
Arkadaş gruplarının ve Bandırma üniversite topluluklarının ücretsiz masa/etkinlik ayırtabilmesi ve sadakat puanı kazanabilmesi gerekiyor.

**O — Objective (Amaç):**
Standart masa ve 15+ kişilik etkinlik rezervasyon formlarını (KVKK onaylı), anlık onay özetini ve PBKDF2 hash korumalı Play ProBiz Club VIP holografik dijital üye kartı ile profil kişiselleştirme ekranını geliştirmek.

**S — Style (Biçim):**
Cam efektli form kartları, 3D eğimli holografik VIP kart ve temiz Türkçe doğrulama mesajları.

**T — Tone (Üslup):**
Güven veren, pratik ve topluluk odaklı.

**A — Audience (Kitle):**
Kafe müdavimleri ve üniversite öğrenci kulüpleri.

**R — Response (Çıktı):**
Doğrulamalı rezervasyon modülü, Club VIP profil ve ödül takip ekranı.

**Sonuç notu:** Vize sürümünde form yalnızca tarayıcıda onay gösteriyordu, veriyi hiçbir yere kaydetmiyordu. Final aşamasında İstem 10–11 ile Supabase'e ve e-postaya bağlandı; kişi aralıkları da veritabanı kurallarıyla (masa 1–14, etkinlik 6–80) eşitlendi.

---

## İSTEM 04 · Kapsamlı web revizyonu
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [ORİJİNAL · CO-STAR DIŞI]

Bu istem gerçekten kullanıldı ama CO-STAR biçiminde yazılmadı. Önce CO-STAR karşılığı, ardından kelimesi kelimesine orijinal metin veriliyor.

### CO-STAR karşılığı

**C — Context (Bağlam):**
Mevcut Play ProBiz web sitesi (`play_probiz_preview (4).html`) e-ticaret hissiyatından arındırılıp fiziksel kafeyi ve oyun kültürünü öne çıkaran premium bir marka deneyimine dönüştürülecek.

**O — Objective (Amaç):**
Header'ı sadeleştirip yardımcı ikonları, "Ana Sayfa" ve "Biz Kimiz" linklerini kaldırmak ("Biz Kimiz"i footer'a taşımak); "Barista Hazır" yerine 4–5 sn'de değişen sıfır-CLS dinamik üst kutucuk yapmak; Şans Çarkı'nı sağ altta sürekli dönen global ikona ve modal deneyimine dönüştürmek; tüm sepet/checkout/online sipariş kodlarını kaldırmak; Menü'den "Tüm Menü" ve "Klasik Tatlılar"ı silip alt slogana yalnızca *"Tatlılar oyunun en güzel bahanesi 🎲"* yazmak; AI Bardak Stüdyosu'nu solda sabit (sticky) önizleme + sağda kayan seçenekler (mobilde üstte kompakt sabit önizleme) olacak şekilde yenilemek; "Store"u "Mağaza"ya çevirmek ve tüm form placeholder'larını standart Türkçe yönergelerle güncellemek.

**S — Style (Biçim):**
Mevcut marka kimliği ve logosu korunarak yüksek kontrastlı, tutarlı tipografili, `prefers-reduced-motion` destekli premium arayüz.

**T — Tone (Üslup):**
Net, akıcı, Türkçe yazım kurallarına tam uyumlu.

**A — Audience (Kitle):**
Fiziksel kafeyi ziyaret etmeden önce menüyü, oyunları, bardak deneyimini ve rezervasyonu inceleyen misafirler.

**R — Response (Çıktı):**
Temizlenmiş `public/index.html`, `public/styles.css`, `public/app.js`, optimize WebP görseller ve test edilmiş responsive uygulama.

### Orijinal metin (kelimesi kelimesine)

````text
# WEB SİTESİ KAPSAMLI REVİZYON VE TASARIM GELİŞTİRME TALİMATI

## 1. Projenin amacı ve genel yaklaşım

Mevcut web sitesini tüm sayfaları, bileşenleri, kod dosyaları, navigasyon yapısı, kullanıcı deneyimi ve işlevleriyle birlikte detaylıca analiz et. Aşağıda belirtilen revizyonların tamamını eksiksiz şekilde uygula.

Bu çalışma yalnızca birkaç metin ve görsel değişikliğinden ibaret değildir. Web sitesinin daha profesyonel, premium, özgün, eğlenceli, modern ve etkileyici bir dijital deneyim sunması amaçlanmaktadır.

Web sitesi, oyun ve kafe konseptini bir araya getiren bir marka deneyimi sunmalıdır. Kullanıcı siteye girdiğinde sıradan bir kafe veya e-ticaret sitesiyle karşılaştığını hissetmemelidir.

### Genel tasarım prensipleri

- Mevcut marka kimliğini, logoyu ve temel renk paletini koru.
- Mevcut tasarımın başarılı bölümlerini gereksiz yere değiştirme.
- Tüm sayfalarda ortak bir tasarım dili oluştur.
- Premium, karakteristik ve akılda kalıcı bir görünüm sağla.
- Hazır şablon görünümünden ve sıradan yapay zekâ tasarımlarından uzak dur.
- Animasyonları akıcı, doğal ve profesyonel şekilde kullan.
- Masaüstü, tablet ve mobil cihazlarda kusursuz bir deneyim sağla.
- Türkçe karakterlerin ve yazım kurallarının doğru kullanıldığından emin ol.
- Aşağıdaki değişiklikleri yalnızca planlama aşamasında bırakma; doğrudan mevcut proje üzerinde uygula.

---

## 2. Header ve navigasyon düzenlemeleri

Mevcut header alanını daha sade, şık ve anlaşılır bir yapıya dönüştür.

### Kaldırılacak öğeler

- Header içerisinde bulunan yardımcı ikonları kaldır.
- Sepet ikonunu tamamen kaldır.
- Kullanıcı hesabı, profil ve benzeri mevcut yardımcı ikonları header içerisinden kaldır.
- Navigasyonda bulunan “Ana Sayfa” başlığını kaldır.
- Navigasyonda bulunan “Biz Kimiz” başlığını kaldır.

Mobil navigasyonun çalışması için gerekli hamburger menü gibi işlevsel kontrolleri koru.

### Korunacak ve değiştirilecek işlevler

- Marka logosu mevcut konumunda kalmalıdır.
- Logoya tıklandığında kullanıcı ana sayfaya yönlendirilmelidir.
- “Biz Kimiz” sayfası tamamen silinmemelidir.
- “Biz Kimiz” bağlantısı footer alanına taşınmalıdır.
- “Store” başlığı tüm site genelinde “Mağaza” olarak değiştirilmelidir.
- “Kural Hocası” başlığı tüm site genelinde “Kural Kurabiyesi” olarak değiştirilmelidir.

Kaldırılan öğelerden sonra header içerisinde oluşabilecek boşlukları düzenle. Navigasyon bağlantılarının hizalamasını ve aralarındaki mesafeleri yeniden optimize et.

---

## 3. Ana sayfa üst bilgilendirme kutucuğu

Ana sayfanın en üst bölümünde bulunan mevcut küçük bilgilendirme veya durum kutucuğunu dinamik bir yapıya dönüştür.

Mevcut “Barista Hazır” ifadesini ve buna bağlı durum göstergesini tamamen kaldır.

Kutucuk içerisindeki metinler belirli aralıklarla otomatik olarak değişmelidir.

### Örnek metinler

- Zarlar hazır, sıra sende! 🎲
- Bir kahve, bir oyun, bin anı.
- Bugün hangi oyunun kahramanısın?
- Kahveni kap, oyuna katıl!
- Her masada yeni bir macera.
- En güzel rekabet kahveyle başlar.
- Oyun başlasın, kahveler gelsin!
- Bir tur daha?

### Teknik ve görsel beklentiler

- Metinler yaklaşık 4–5 saniyede bir değişsin.
- Metin değişimleri yumuşak fade veya slide animasyonlarıyla gerçekleşsin.
- Geçiş sırasında kutucuğun boyutu değişmesin.
- Sayfanın diğer bileşenlerinde kayma oluşmasın.
- Metinler okunabilir ve marka kimliğiyle uyumlu olsun.
- Animasyon sürekli tekrar etsin.
- Mobil cihazlarda metin taşması yaşanmasın.
- Metinler ileride kolayca güncellenebilecek merkezi bir veri yapısından yönetilsin.

---

## 4. Şans çarkının yeniden tasarlanması

Mevcut şans çarkının ana sayfaya bağlı sabit bir bölüm olarak gösterilmesi uygulamasını kaldır.

Şans çarkını tüm web sitesinde erişilebilir, global ve interaktif bir bileşene dönüştür.

### Kapalı durum

Şans çarkı:

- Web sitesinin tüm sayfalarında görünmelidir.
- Ekranın sağ alt köşesinde sabit durmalıdır.
- Kullanıcı sayfayı aşağı veya yukarı kaydırdığında konumunu korumalıdır.
- Küçük, dikkat çekici ve premium görünümlü bir çark ikonu şeklinde olmalıdır.
- İkon kendi ekseni etrafında sürekli ve yavaş bir şekilde dönmelidir.
- Kullanıcının dikkatini çekmeli ancak rahatsız edici olmamalıdır.
- Diğer sayfa bileşenlerini, mobil navigasyonu veya önemli butonları kapatmamalıdır.

### Açık durum

Kullanıcı çark ikonuna tıkladığında:

- Çark yumuşak bir büyüme animasyonuyla açılmalıdır.
- Ekranın merkezinde veya uygun bir modal içerisinde büyük haliyle gösterilmelidir.
- Arka plan hafif karartılmalı veya bulanıklaştırılmalıdır.
- Çarkın tüm dilimleri net şekilde okunabilmelidir.
- Kullanıcı çarkı çevirebilmelidir.
- Çarkın dönme animasyonu gerçekçi bir hızlanma ve yavaşlama davranışına sahip olmalıdır.
- Sonuç kullanıcıya estetik bir sonuç ekranıyla gösterilmelidir.
- Kapatma butonu bulunmalıdır.
- Çark kapatıldığında sağ alt köşedeki küçük ikon durumuna geri dönmelidir.

### Tasarım beklentisi

Çark sıradan bir kampanya eklentisi gibi görünmemelidir. Oyun ve kafe konseptine özel tasarlanmış, markanın karakterini yansıtan bir deneyim olmalıdır.

Uygun olduğu ölçüde metalik detaylar, ışık efektleri, derinlik, gölgeler ve oyun temalı görsel öğeler kullanılabilir.

### Teknik beklentiler

- Çarkı global layout veya ortak bileşen seviyesinde konumlandır.
- Her sayfa için ayrı bir çark oluşturma.
- Mevcut ödülleri ve ödül kazanma kurallarını koru.
- Mevcut kullanım limitleri varsa bunları koru.
- Sayfa değiştirerek ödül limitlerinin aşılmasına izin verme.
- Gerçek ödüller söz konusuysa sonuç ve kullanım limitlerini sunucu tarafında doğrula.
- Mobil ekranlarda uygun boyutlandırma yap.
- Modal açıkken erişilebilirlik, klavye kontrolü ve kapatma davranışlarını düzenle.
- Hareket azaltma tercihi bulunan kullanıcılar için animasyonları sınırlandır.

---

## 5. Tüm web sitesi görsellerinin kalite revizyonu

Web sitesinde kullanılan bütün görselleri tek tek incele.

Bu inceleme aşağıdaki alanların tamamını kapsamalıdır:

- Ana sayfa görselleri
- Hero ve banner görselleri
- Oyun görselleri
- Tatlı görselleri
- Menü ürün görselleri
- Bardak görselleri
- Mağaza ürün görselleri
- Arka plan görselleri
- Dekoratif görseller
- Kampanya görselleri
- Kart görselleri
- Diğer tüm medya dosyaları

### Görsel kalite standardı

Tüm görseller yüksek çözünürlüklü, profesyonel ve 4K seviyesinde bir görsel kalite hissine sahip olmalıdır.

- Bulanık görseller kullanılmamalıdır.
- Pikselleşmiş görseller kullanılmamalıdır.
- Düşük çözünürlüklü veya sıkıştırma kaynaklı bozulmalar içeren görseller kullanılmamalıdır.
- Görseller arasında ışık, renk, kontrast ve kalite açısından belirgin farklılıklar bulunmamalıdır.
- Görseller profesyonel fotoğraf çekimi veya kaliteli dijital tasarım görünümüne sahip olmalıdır.
- Yapay zekâ kaynaklı anatomik, geometrik veya görsel bozulmalar bulunmamalıdır.

### Görsel iyileştirme süreci

1. Mevcut görsellerin çözünürlüklerini ve kalitelerini analiz et.
2. İyileştirilebilecek görselleri kaliteli upscale ve restorasyon yöntemleriyle geliştir.
3. Yalnızca çözünürlüğü artırarak düşük kaliteli görselleri yüksek kaliteliymiş gibi gösterme.
4. Kalitesi yeterli seviyeye getirilemeyen görselleri yeniden oluştur.
5. Yeni oluşturulan görsellerde mevcut ürünün veya oyunun kimliğini koru.
6. Tüm görseller arasında ortak bir sanat yönetimi oluştur.
7. Gerçek ürünleri yanlış temsil edecek değişikliklerden kaçın.

Görsel üretme veya iyileştirme araçlarına erişimin yoksa bu durumu açıkça raporla. Düşük kaliteli görselleri iyileştirmiş gibi gösterme.

### Performans optimizasyonu

Görsel kalitesini artırırken web sitesinin hızını düşürme.

- Büyük görseller için uygun olduğunda 4K seviyesinde ana kaynak dosyaları kullan.
- WebP veya AVIF gibi modern formatları tercih et.
- Responsive image yapısı kullan.
- Ekran boyutuna göre uygun çözünürlükte görsel yükle.
- Gerekli alanlarda lazy loading uygula.
- İlk ekranda bulunan kritik görselleri öncelikli yükle.
- Görsellerin en-boy oranlarını koru.
- Küçük ikon ve görsel alanlarına gereksiz yere 4K dosya yükleme.
- Görsel yüklenmesi sırasında layout shift oluşmasını engelle.

Amaç yalnızca yüksek çözünürlük değil, yüksek kalite ve yüksek performansın aynı anda sağlanmasıdır.

---

## 6. Oyun görsellerinin ve oyun kartlarının yeniden tasarlanması

Web sitesinde bulunan tüm oyunların görsel sunumunu baştan değerlendir ve çok daha göz alıcı, büyüleyici ve premium bir tasarıma dönüştür.

Oyunlar web sitesinin en önemli deneyim alanlarından biri olmalıdır.

### Sanat yönetimi

Her oyun, kendi atmosferini ve karakterini yansıtan özgün bir görsel kimliğe sahip olmalıdır.

Örneğin:

- Strateji oyunlarında derinlik, rekabet ve zekâ hissi.
- Gizem oyunlarında sinematik ışık ve merak uyandıran atmosfer.
- Eğlence oyunlarında enerjik renkler ve hareket hissi.
- Fantastik oyunlarda büyüleyici dünyalar ve etkileyici detaylar.
- Klasik oyunlarda zamansız ve premium bir görünüm.

Bütün oyun görsellerini aynı şablonun farklı renklerdeki versiyonlarına dönüştürme.

### Oyun kartlarının tasarımı

- Yüksek kaliteli kapak görselleri kullan.
- Görsellerde güçlü bir kompozisyon oluştur.
- Oyun isimlerini okunabilir ve estetik şekilde konumlandır.
- Kartların köşe, gölge ve kenarlık tasarımlarını iyileştir.
- Hover sırasında hafif büyüme, ışık veya derinlik efektleri kullan.
- Oyun kartlarına premium bir koleksiyon hissi kazandır.
- Mobil cihazlarda hover efektlerine bağımlı olmayan bir deneyim oluştur.
- Mevcut oyun açıklamalarını ve işlevlerini koru.

Görsellerin dikkat çekici olması adına okunabilirlikten veya kullanılabilirlikten ödün verme.

---

## 7. E-ticaret ve online sipariş sisteminin tamamen kaldırılması

Web sitesi üzerinden sipariş alma sistemini tamamen kaldır.

Web sitesi artık bir online satış platformu olarak değil, fiziksel kafeyi, ürünleri, oyunları ve marka deneyimini tanıtan interaktif bir platform olarak çalışmalıdır.

### Kaldırılacak özellikler

- Sepete Ekle butonları
- Sepet ikonları
- Sepet sayfası
- Sepet açılır pencereleri
- Ürün adedi artırma ve azaltma kontrolleri
- Şimdi Satın Al butonları
- Sipariş Ver butonları
- Ödeme ekranları
- Checkout sistemi
- Teslimat ve kargo seçenekleri
- Online sipariş formları
- Online siparişe özel adres alanları
- Sipariş takip sistemi
- Online alışverişe yönlendiren tüm metinler
- Online satın alma ve ödeme işlemlerine bağlı diğer bileşenler

### Teknik temizlik

Bu özellikleri yalnızca CSS ile gizleme.

- Kullanılmayan e-ticaret bileşenlerini kaldır.
- Sepet state ve context yapılarını incele.
- Sipariş ve ödeme sistemine özel kullanılmayan kodları temizle.
- Kullanılmayan route ve bağlantıları kaldır veya uygun sayfalara yönlendir.
- E-ticaret sistemine özel API ve backend işlemlerini güvenli şekilde devre dışı bırak.
- Kullanılmayan bağımlılıkları tespit et.
- Tarayıcı konsolunda hata oluşmadığından emin ol.

Mevcut geçmiş sipariş verilerini veya üretim veritabanındaki kayıtları izinsiz ve geri döndürülemez şekilde silme.

Hesap sistemi, oyun özellikleri, şans çarkı veya diğer işlevler tarafından kullanılan ortak altyapıyı bozma.

### Korunacak özellikler

- Menü ürünleri
- Ürün açıklamaları
- Ürün görselleri
- Fiziksel kafede geçerli fiyat bilgileri
- Bardak kişiselleştirme deneyimi
- Mağaza ürünlerinin sergilenmesi
- Oyun deneyimleri
- Online sipariş dışındaki mevcut işlevler

---

## 8. Menü sayfasının yeniden düzenlenmesi

Menü sayfasındaki kategori ve segment yapısını sadeleştir.

### Kaldırılacak segmentler

- “Tüm Menü”
- “Klasik Tatlılar”

“Klasik Tatlılar” kategorisini yalnızca navigasyondan kaldırmakla yetinme. Bu kategoriye ait ürünleri de menü sayfasından tamamen kaldır.

Tatlı kategorisinde yalnızca konsept oyun tatlıları kalmalıdır.

Mevcut içecek ve diğer tatlı dışı menü kategorilerini koru.

### Konsept oyun tatlıları

“Konsept Oyun Tatlıları” başlığı korunmalıdır.

Ancak başlığın yanında bulunan:

“(12 Özel)”

ifadesi tamamen kaldırılmalıdır.

Başlığın yanında ürün sayısı veya benzer bir ek etiket bulunmamalıdır.

Konsept oyun tatlılarının görselleri yüksek kaliteli, iştah açıcı, özgün ve oyun konseptini yansıtan bir şekilde sunulmalıdır.

### Menü sayfasının alt kutucuğu

Menü sayfasının en altında bulunan mevcut bilgilendirme veya slogan kutucuğundaki tüm metinleri kaldır.

Bu kutucukta yalnızca aşağıdaki ifade bulunmalıdır:

**Tatlılar oyunun en güzel bahanesi 🎲**

Bu metnin dışında:

- Ek başlık
- Açıklama
- Alt metin
- Buton
- Kampanya ifadesi
- Sipariş yönlendirmesi

bulunmamalıdır.

Kutucuğun tasarımı sade, estetik ve marka kimliğiyle uyumlu olmalıdır.

---

## 9. Bardak sayfasının yeniden düzenlenmesi

Bardak kişiselleştirme sayfası bir online satın alma ekranı değil, fiziksel kafeye özel interaktif bir tasarım deneyimi olarak konumlandırılmalıdır.

### Üst bilgilendirme alanı

Sayfanın üst bölümünde bardakların ve kişiselleştirme deneyiminin yalnızca kafeye özel olduğu belirtilmelidir.

Kullanılacak kısa ifade:

**Yalnızca kafemize özel.**

Bu alanda online satış, sipariş, kargo, teslimat veya satın alma ile ilgili ifadeler bulunmamalıdır.

### Sabit bardak önizleme sistemi

Mevcut bardak kişiselleştirme sayfasını iki ana bölüme ayır.

Sol tarafta:

- Büyük bardak önizlemesi
- Yüksek kaliteli bardak görseli veya mevcut interaktif bardak modeli
- Kullanıcının yaptığı seçimlerin anlık yansıması

Sağ tarafta:

- Bardak kişiselleştirme seçenekleri
- Renk seçenekleri
- Tasarım seçenekleri
- Yazı ve diğer mevcut özelleştirme alanları

### Kaydırma davranışı

Masaüstü cihazlarda bardak önizlemesi sabit kalmalıdır.

Kullanıcı aşağı doğru kaydırarak kişiselleştirme seçeneklerini incelerken bardak sürekli görünür durumda olmalıdır.

- Yalnızca seçimlerin bulunduğu bölüm kaydırılmalıdır.
- Bardak önizlemesi ekran dışına çıkmamalıdır.
- Header ile bardak arasında uygun boşluk bulunmalıdır.
- Bardak önizlemesi footer üzerine taşmamalıdır.
- Sticky veya uygun bağımsız scroll yapısı kullanılmalıdır.
- Kullanıcının yaptığı tüm değişiklikler bardak üzerinde anlık olarak gösterilmelidir.
- Kullanıcı seçim yaparken bardağı tekrar görmek için sayfanın üstüne çıkmak zorunda kalmamalıdır.

### Mobil deneyim

Mobil cihazlarda masaüstündeki iki sütunlu yapıyı doğrudan küçültme.

Mobil ekranlara özel bir düzen oluştur.

- Bardak önizlemesi ekranın üst bölümünde kompakt ve sabit bir şekilde görünmelidir.
- Kişiselleştirme seçenekleri önizlemenin altında kaydırılabilmelidir.
- Bardak önizlemesi ekranın tamamını kaplamamalıdır.
- Kullanıcı seçim yaparken bardaktaki değişiklikleri görmeye devam etmelidir.
- Dokunmatik kullanım rahat olmalıdır.

Mevcut kişiselleştirme özelliklerini koru. Bu deneyimi online sipariş veya ödeme sürecine bağlama.

---

## 10. Store sayfasının Mağaza olarak değiştirilmesi

Web sitesi genelinde “Store” ifadesini “Mağaza” olarak değiştir.

Bu değişiklik aşağıdaki alanların tamamında uygulanmalıdır:

- Header
- Footer
- Sayfa başlığı
- Mobil navigasyon
- Sayfa içi bağlantılar
- Breadcrumb alanları
- SEO başlıkları
- Meta açıklamaları
- İlgili butonlar
- Kullanıcıya görünen diğer tüm metinler

Mevcut URL yapısı değiştirilirse eski bağlantıların çalışmaya devam etmesi için uygun yönlendirme oluştur.

### Mağaza sayfasının amacı

Mağaza sayfası online satış yapılan bir e-ticaret ekranı olmamalıdır.

Fiziksel kafeye özel ürünlerin sergilendiği premium bir dijital vitrin olarak tasarlanmalıdır.

Sayfanın üst bölümünde yalnızca şu kısa bilgilendirme kullanılmalıdır:

**Yalnızca kafemize özel.**

### Ürün kartları

- Yüksek kaliteli ürün görselleri
- Ürün isimleri
- Mevcut ürün açıklamaları
- Varsa fiziksel kafede geçerli fiyat bilgileri
- Premium ürün sunumu
- Tutarlı kart tasarımları

bulunabilir.

Ancak sepete ekleme, satın alma, online sipariş, ödeme ve teslimat özellikleri bulunmamalıdır.

---

## 11. Kural Hocası sisteminin Kural Kurabiyesi olarak yeniden tasarlanması

Mevcut “Kural Hocası” özelliğinin adını tüm web sitesi genelinde “Kural Kurabiyesi” olarak değiştir.

Bu değişiklik yalnızca sayfa başlığında yapılmamalıdır.

- Navigasyon
- Sayfa içi başlıklar
- Karşılama mesajları
- Butonlar
- Açıklamalar
- Sohbet ekranı
- SEO bilgileri
- Kullanıcıya görünen diğer tüm alanlar

yeni isimle güncellenmelidir.

### Kural Kurabiyesi'nin karakteri

Kural Kurabiyesi, oyun kurallarını bilen, eğlenceli, samimi, zeki ve kullanıcı dostu bir dijital oyun asistanı olmalıdır.

Sıradan bir sıkça sorulan sorular ekranı gibi davranmamalıdır.

Kullanıcı gerçekten bir yapay zekâ asistanıyla sohbet ediyormuş gibi doğal bir deneyim yaşamalıdır.

### Örnek karşılama mesajı

“Selam, ben Kural Kurabiyesi! 🍪 Oyun kuralları mı karıştı? Kimin haklı olduğunu mu merak ediyorsunuz? Bana sor, oyuna kaldığınız yerden devam edin!”

### Sabit sorular

Mevcut hazır soru seçenekleri korunabilir.

Ancak kullanıcı yalnızca bu hazır sorularla sınırlandırılmamalıdır.

Hazır sorular, sohbet başlatmayı kolaylaştıran öneriler olarak çalışmalıdır.

### Serbest soru sorma özelliği

Kullanıcı metin alanına istediği soruyu yazabilmelidir.

Örneğin:

- UNO'da +4 üzerine +2 atılır mı?
- Monopoly'de hapisteyken kira alabilir miyim?
- Catan'da iki kişi oynayabilir miyiz?
- Satrançta rok hangi durumlarda yapılamaz?
- Bu oyunu ilk defa oynuyoruz, nasıl başlamalıyız?
- Dört kişiyiz, hangi oyunu önerirsin?
- Bir önceki söylediğini daha basit anlatır mısın?
- Bu kuralı bir örnekle açıklar mısın?

Kural Kurabiyesi bu sorulara doğal, anlaşılır ve bağlama uygun yanıtlar vermelidir.

### Gerçek yapay zekâ entegrasyonu

Sistemi yalnızca önceden tanımlanmış cevaplar, anahtar kelime eşleştirmeleri veya sahte sohbet animasyonlarıyla çalıştırma.

Mevcut projede bir yapay zekâ entegrasyonu varsa bunu incele ve geliştir.

Yoksa uygun bir LLM API entegrasyonu oluştur.

Sistem:

- Serbest metin sorularını anlayabilmelidir.
- Önceki mesajları bağlam içerisinde değerlendirebilmelidir.
- Takip sorularına cevap verebilmelidir.
- Oyun kurallarını açıklayabilmelidir.
- Örnek senaryolar oluşturabilmelidir.
- Kullanıcının oyun seçmesine yardımcı olabilmelidir.
- Oyun sürümleri arasındaki kural farklılıklarını dikkate almalıdır.
- Resmî oyun kuralları ile ev kurallarını birbirinden ayırmalıdır.
- Emin olmadığı bilgileri kesin doğruymuş gibi sunmamalıdır.
- Gerektiğinde kullanıcıdan oyunun sürümünü veya ek bilgi istemelidir.

Mümkünse mevcut oyun kataloğunu ve güvenilir oyun kural kaynaklarını bilgi tabanı olarak kullan.

### Yapay zekâ karakter talimatı

Sen Kural Kurabiyesi isimli, oyun ve kafe konseptine özel geliştirilmiş bir yapay zekâ oyun asistanısın.

Görevin kullanıcılara masa oyunları, kart oyunları, oyun kuralları, oyun önerileri ve oyun sırasında yaşanan anlaşmazlıklar konusunda yardımcı olmaktır.

Samimi, eğlenceli, anlaşılır ve güvenilir bir dil kullan. Gereksiz uzun cevaplar verme ancak kullanıcı detay istediğinde kapsamlı açıklamalar yap. Bilmediğin kuralları uydurma. Resmî kurallar ile oyuncuların kendi aralarında belirlediği kuralları birbirinden ayır. Kullanıcıyla doğal bir sohbet sürdür ve önceki mesajları dikkate al.

### Sohbet arayüzü

- Modern mesaj balonları
- Kullanıcı ve asistan mesajlarının görsel ayrımı
- Kural Kurabiyesi'ne özel karakter veya avatar
- Yanıt hazırlanırken yüklenme göstergesi
- Mesaj gönderme butonu
- Enter ile mesaj gönderme
- Otomatik sohbet kaydırma
- Yeni sohbet başlatma
- Hazır soru önerileri
- Hata durumunda anlaşılır bilgilendirme
- Mobil klavye uyumluluğu

sağlanmalıdır.

### Güvenlik ve teknik gereksinimler

- API anahtarlarını frontend içerisinde tutma.
- Yapay zekâ isteklerini güvenli backend veya server-side endpoint üzerinden gerçekleştir.
- Environment variable kullan.
- Rate limiting uygula.
- Boş mesajların gönderilmesini engelle.
- API hatalarını doğru şekilde yönet.
- Kullanıcı girdilerini güvenli şekilde işle.
- Mevcut kimlik doğrulama ve gizlilik mekanizmalarını bozma.
- Gerekli API anahtarı bulunmuyorsa bunu açıkça belirt.
- Gerçek entegrasyon çalışmıyorsa sahte cevaplarla çalışıyormuş izlenimi oluşturma.

---

## 12. Form alanları ve placeholder düzenlemeleri

Web sitesi genelinde bulunan tüm form alanlarını incele.

Özellikle:

- Giriş yapma
- Kayıt olma
- Şifre değiştirme
- Şifremi unuttum
- Profil düzenleme
- İletişim
- Kullanıcı bilgileri
- Diğer mevcut formlar

içerisindeki placeholder metinlerini düzenle.

Kullanıcıya örnek veri göstermek yerine, ilgili alana ne girmesi gerektiğini anlatan Türkçe ifadeler kullan.

| Alan | Kullanılacak placeholder |
|---|---|
| E-posta | E-posta adresinizi giriniz |
| Şifre | Şifrenizi giriniz |
| Şifre tekrar | Şifrenizi tekrar giriniz |
| Ad | Adınızı giriniz |
| Soyad | Soyadınızı giriniz |
| Ad soyad | Adınızı ve soyadınızı giriniz |
| Telefon | Telefon numaranızı giriniz |
| Kullanıcı adı | Kullanıcı adınızı giriniz |
| Yeni şifre | Yeni şifrenizi giriniz |
| Mevcut şifre | Mevcut şifrenizi giriniz |
| Mesaj | Mesajınızı yazınız |
| Arama | Aramak istediğiniz kelimeyi yazınız |
| Kural Kurabiyesi | Oyunlarla ilgili sorunuzu yazınız |

### Form davranışları

- Placeholder metinleri gerçek input değeri olarak tanımlanmamalıdır.
- Kullanıcı yazmaya başladığında placeholder doğal şekilde kaybolmalıdır.
- Form alanlarının erişilebilir etiketleri korunmalıdır.
- Şifre alanları güvenli şekilde maskelenmelidir.
- Hata mesajları anlaşılır ve Türkçe olmalıdır.
- Gerekli alanlar boş bırakıldığında doğru doğrulama mesajları gösterilmelidir.
- Form tasarımları tüm sayfalarda tutarlı olmalıdır.

---

## 13. Footer düzenlemeleri

Footer alanını mevcut marka kimliğiyle uyumlu şekilde yeniden düzenle.

Header içerisinden kaldırılan “Biz Kimiz” bağlantısını footer alanına ekle.

Footer içerisindeki mevcut bağlantıları incele.

- Çalışmayan bağlantıları düzelt.
- Online siparişe ait bağlantıları kaldır.
- Store ifadesini Mağaza olarak değiştir.
- Kural Hocası ifadesini Kural Kurabiyesi olarak değiştir.
- Mevcut iletişim ve sosyal medya bağlantılarını koru.
- Gereksiz görsel kalabalığı azalt.
- Mobil cihazlarda bağlantıların rahat kullanılmasını sağla.

---

## 14. Genel animasyon ve kullanıcı deneyimi standartları

Tüm revizyonlarda modern ve premium bir kullanıcı deneyimi hedefle.

- Sayfa geçişleri akıcı olmalıdır.
- Hover efektleri kontrollü kullanılmalıdır.
- Buton etkileşimleri doğal olmalıdır.
- Animasyonlar kullanıcıyı bekletmemelidir.
- Gereksiz ve aşırı animasyonlardan kaçınılmalıdır.
- Sayfa içerisinde yatay taşma bulunmamalıdır.
- Sabit bileşenler birbirinin üzerine binmemelidir.
- Yazı boyutları ve boşluklar ekran boyutuna göre optimize edilmelidir.
- Tüm sayfalarda tutarlı tipografi kullanılmalıdır.
- Görsel kontrast ve erişilebilirlik standartlarına dikkat edilmelidir.
- Kullanıcıların hareket azaltma tercihleri desteklenmelidir.

---

## 15. Teknik uygulama kuralları

Revizyonlara başlamadan önce mevcut projeyi detaylıca analiz et.

- Kullanılan framework ve teknolojileri belirle.
- Mevcut component mimarisini incele.
- Routing sistemini incele.
- Global layout yapısını incele.
- Stil dosyalarını ve tasarım sistemini incele.
- Görsel dosyalarını incele.
- API ve backend bağlantılarını incele.
- Mevcut state management yapısını incele.
- Değişikliklerden etkilenecek bağımlılıkları belirle.

Mevcut teknoloji altyapısını gereksiz yere değiştirme.

Çalışan özellikleri bozma.

Revizyon kapsamı dışında kalan bölümleri sebepsiz yere yeniden yazma.

Tekrar kullanılabilir bileşenler oluştur. Kod tekrarından kaçın. Geçici çözümler yerine sürdürülebilir bir mimari kullan.

Gerekli değişiklikleri mevcut proje dosyalarına doğrudan uygula.

---

## 16. Test ve kalite kontrol süreci

Tüm revizyonları tamamladıktan sonra web sitesini detaylıca test et.

### Fonksiyonel kontrol

- Logo ana sayfaya yönlendiriyor mu?
- Header içerisindeki istenmeyen ikonlar kaldırıldı mı?
- Ana Sayfa ve Biz Kimiz navigasyon başlıkları kaldırıldı mı?
- Biz Kimiz bağlantısı footer içerisinde çalışıyor mu?
- Ana sayfa üst kutucuğundaki metinler otomatik değişiyor mu?
- Barista Hazır ifadesi tamamen kaldırıldı mı?
- Şans çarkı bütün sayfalarda görünüyor mu?
- Çark ikonu sürekli dönüyor mu?
- Çark açılıyor, çalışıyor ve kapanıyor mu?
- Online sipariş sistemi tamamen kaldırıldı mı?
- Klasik tatlılar menüden kaldırıldı mı?
- Tüm Menü segmenti kaldırıldı mı?
- Konsept oyun tatlıları korunuyor mu?
- Menü alt kutucuğunda yalnızca istenen slogan bulunuyor mu?
- Bardak önizlemesi seçimler sırasında görünür kalıyor mu?
- Bardak kişiselleştirme özellikleri çalışıyor mu?
- Store ifadesi Mağaza olarak değiştirildi mi?
- Bardak ve Mağaza sayfalarında kafeye özel bilgilendirmesi bulunuyor mu?
- Kural Kurabiyesi serbest sorulara gerçek yapay zekâ yanıtları verebiliyor mu?
- Form placeholder metinleri doğru mu?
- Görseller belirlenen kalite standardını karşılıyor mu?

### Teknik kontrol

- Build hatası bulunmamalıdır.
- TypeScript hatası bulunmamalıdır.
- Tarayıcı konsolunda hata bulunmamalıdır.
- Kırık bağlantı bulunmamalıdır.
- Eksik görsel bulunmamalıdır.
- Kullanılmayan e-ticaret bileşenleri temizlenmelidir.
- Mobil ekranlarda taşma bulunmamalıdır.
- Sayfa performansı kontrol edilmelidir.
- API anahtarları istemci tarafında açığa çıkmamalıdır.

Masaüstü, tablet ve mobil ekran boyutlarında görsel ve fonksiyonel testler gerçekleştir.

---

## 17. Nihai teslimat beklentisi

Tüm değişiklikleri tamamladıktan sonra kısa fakat kapsamlı bir revizyon raporu hazırla.

Raporda aşağıdaki bilgileri belirt:

1. Tamamlanan revizyonlar.
2. Yeniden tasarlanan bileşenler.
3. Kaldırılan özellikler.
4. Oluşturulan veya iyileştirilen görseller.
5. Değiştirilen önemli proje dosyaları.
6. Yapay zekâ entegrasyonunun çalışma durumu.
7. Mobil uyumluluk iyileştirmeleri.
8. Performans optimizasyonları.
9. Gerçekleştirilen testler ve sonuçları.
10. Varsa tamamlanamayan işlemler ve bunların nedenleri.
11. Kullanıcı tarafından sağlanması gereken API anahtarları veya diğer bilgiler.

Hiçbir revizyonu sessizce atlama.

Yalnızca yapılacaklar listesi hazırlayıp işlemi sonlandırma. Mevcut proje üzerinde gerekli kod değişikliklerini gerçekleştir, test et ve sonuçları raporla.

Nihai hedef; fiziksel kafenin marka kimliğini güçlendiren, oyun kültürünü yansıtan, görsel açıdan büyüleyici, premium, hızlı, modern ve interaktif bir web sitesi oluşturmaktır.
````

**Sonuç notu:** Header sadeleştirmesi, dönen üst bilgi kutucuğu, sağ alttaki global Şans Çarkı, e-ticaret kodlarının kaldırılması ve sabit önizlemeli Bardak Stüdyosu sitede uygulandı; bunlar final sürümünde de korunuyor.

---

## İSTEM 05 · Kutu oyunu ve konsept tatlı görselleri (13 alt istem)
Parça: Görsel üretim   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [ORİJİNAL]

### CO-STAR özeti

**C — Context (Bağlam):**
Web sitesindeki oyun görsellerinin bir kısmı düşük çözünürlüklü (`144×107`, `251×110`) veya yer tutucu SVG, bazı tatlı görselleri ise kırpılmış düşük çözünürlüklüydü.

**O — Objective (Amaç):**
9 kutu oyununun tamamı (Paramanya, Monopoly, UNO, Catan, Tabu, Jenga, Dixit, Codenames, Scrabble) ve düşük çözünürlüklü konsept tatlılar için her oyunun ruhunu yansıtan özgün, yüksek çözünürlüklü ve tutarlı ışık-renk yönetiminde görseller üretip WebP formatında responsive boyutlandırmak.

**S — Style (Biçim):**
Sinematik masaüstü ürün fotoğrafçılığı ve editöryal kafe yemek fotoğrafçılığı (koyu ahşap, sıcak amber ve mor kafe bokeh ışığı, yazısız ve filigransız).

**T — Tone (Üslup):**
Premium, iştah açıcı, gizemli/stratejik/enerjik oyun atmosferine özel görsel dil.

**A — Audience (Kitle):**
Web sitesinde oyun ve tatlı seçen kafe ziyaretçileri.

**R — Response (Çıktı):**
`1344×756` (16:9) oyun görselleri, `1152×864` (4:3) tatlı görselleri ve `-sm.webp` mobil varyantları.

### Orijinal istemler (13 adet, kelimesi kelimesine)

````text
# Görsel Üretim İstemleri Arşivi (13 Adet Birebir Kayıtlı İstem)

Bu dosyadaki 13 istem, web sitesindeki 9 kutu oyunu görseli ve 4 konsept oyun tatlısı görselini yüksek çözünürlükte üretmek için birebir kullanılmıştır.

---

## A. Kutu Oyunu Görselleri (9 Adet — 16:9, `1344×756` WebP)

### 1. Paramanya (`assets/game_paramanya.webp`)
> Ultra-detailed luxury tabletop photography of a vibrant world-travel city-building board game on a dark polished wood café table, miniature glowing golden world landmarks (Eiffel tower, pyramid, modern skyscrapers, airplanes), translucent violet and gold dice mid-roll, colorful vibrant board tiles, dramatic twilight purple and warm amber rim lighting, shallow depth of field, cinematic 8K commercial product photography, no text, no watermark

### 2. Monopoly (`assets/game_monopoly.webp`)
> Timeless luxury editorial tabletop photograph of a classic real-estate board game on a rich dark mahogany table, gleaming polished brass top-hat and metallic game tokens, emerald green miniature houses and ruby red hotels, crisp vintage-style colorful paper money stack, warm theatrical tungsten café lamp glow with subtle deep violet ambient shadow, ultra-sharp macro details, 8K studio photography, no readable text, no watermark

### 3. Catan (`assets/game_catan.webp`)
> Cinematic strategic tabletop photography of a handcrafted hexagonal island board game on a rustic warm oak table, detailed wooden hexagonal terrain tiles showing golden wheat fields, lush green pine forests, brick clay hills, sheep meadows and ore mountains, finely painted miniature wooden roads and settlements, carved wooden dice, warm golden hour dramatic side lighting, deep rich shadows, 8K ultra-sharp depth and texture, no text, no watermark

### 4. Scrabble (`assets/game_scrabble.webp`)
> Refined timeless luxury photograph of a classic wooden crossword letter-tile board game on a dark walnut café table, finely crafted warm ivory-colored wooden tiles with clean crisp embossed letters arranged cleanly on a classic gridded wood board, brass tile racks, a steaming ceramic espresso cup softly blurred in the warm amber candlelit background, ultra-sharp macro photography, 8K quality, no watermark

### 5. Jenga (`assets/game_jenga.webp`)
> Dramatic high-tension cinematic close-up photograph of a tall precision-stacked natural hardwood block tower balanced precariously on a sleek dark café table, one wooden block partially pulled halfway out creating suspense, warm golden spotlight illuminating wood grain textures against a moody deep purple and amber café bokeh background, ultra-sharp 8K commercial photography, no text, no watermark

### 6. Codenames (`assets/game_codenames.webp`)
> Atmospheric neo-noir espionage mystery tabletop photography on a dark charcoal wood desk, a grid of sleek matte spy dossier cards in deep crimson, midnight blue, and obsidian black with minimalist spy silhouette emblems, a vintage brass magnifying glass and glowing amber banker desk lamp casting dramatic shadows, subtle violet-teal cinematic contrast, 8K editorial photography, no readable text, no watermark

### 7. UNO (`assets/game_uno.webp`)
> Dynamic energetic high-speed studio product photography of colorful modern party playing cards in vibrant crimson red, cobalt blue, emerald green, and golden yellow fanned and floating dramatically above a dark slate café table, bold clean geometric symbols and +4 wild card motif, vibrant neon violet and warm golden rim highlights, crisp motion energy, 8K commercial photography, no watermark

### 8. Tabu (`assets/game_tabu.webp`)
> Vibrant playful party board game tabletop photography on a dark stylish café table, a glossy bright magenta and gold game buzzer button next to a vintage glass sand hourglass with glowing golden sand flowing, fanned colorful mystery word cards with clean geometric backs, lively neon purple and warm coral bokeh lights in the cozy café background, ultra-sharp 8K commercial photography, no readable text, no watermark

### 9. Dixit (`assets/game_dixit.webp`)
> Enchanting dreamlike fantasy board game tabletop photography on a dark indigo velvet table, whimsical illustrated fairytale story cards with glowing golden crescent moons, floating hot air balloons, starry skies and ethereal lanterns, delicate carved wooden rabbit tokens and sparkling stardust reflections, cinematic moonlight blue and warm violet candlelight glow, 8K ultra-detailed art direction, no text, no watermark

---

## B. Konsept Oyun Tatlıları Görselleri (4 Adet — 4:3, `1152×864` WebP)

### 10. Catan Cookie (`assets/c_catan.webp`)
> Mouthwatering luxury café food photography of a freshly baked giant warm gourmet chocolate chip skillet cookie served on a dark matte slate plate, decorated cleanly on top with artisanal colorful hexagonal Belgian chocolate gems representing wheat gold, forest emerald, brick red and stone gray, warm melted dark chocolate drizzle, cozy dim café wooden table with soft violet and warm candlelight bokeh, ultra-sharp 8K editorial food photography, no text, no watermark

### 11. Jenga Cheesecake Bites (`assets/c_jenga.webp`)
> Mouthwatering luxury café food photography of neat rectangular gourmet cheesecake bites stacked like a playful miniature wooden block tower on a dark ceramic slate plate, glossy salted caramel drizzle and rich melted dark chocolate glaze flowing down the edges, crushed biscuit crumbs, moody cozy purple-amber café lighting with shallow depth of field, ultra-sharp 8K editorial food photography, no text, no watermark

### 12. Pac-Man Donut (`assets/c_pacman.webp`)
> Mouthwatering luxury café food photography of a freshly glazed golden-yellow mango-vanilla artisan brioche donut with a playful wedge bite shaped like a retro arcade chomper, accompanied by tiny colorful fruit sugar pearls and pastel berry sprinkles lined up on a dark matte slate plate, cozy moody violet and warm café bokeh lighting, ultra-sharp 8K editorial food photography, no text, no watermark

### 13. D&D Lava Cake (`assets/c_dnd.webp`)
> Mouthwatering luxury café food photography of a rich warm dark Belgian chocolate molten lava cake cut slightly open with glossy steaming liquid chocolate flowing out onto a dark ceramic slate plate, topped with an artisanal edible gold-dusted dark chocolate polyhedral D20 die garnish and delicate cocoa curls, dramatic cozy candlelit purple-amber café atmosphere, ultra-sharp 8K editorial food photography, no watermark
````

**Sonuç notu:** Üretilen görseller sitenin `website/assets/` klasöründe WebP olarak (mobil için `-sm` varyantlarıyla) kullanılıyor. Galeri sayfasında ve README'de görsellerin yapay zekâyla üretilmiş konsept görseller olduğu belirtiliyor.

---

## İSTEM 06 · Kural Kurabiyesi sistem istemi
Parça: Yapay zekâ   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [ORİJİNAL]

### CO-STAR özeti

**C — Context (Bağlam):**
Önceki "Kural Hocası" bölümü tek kartlı sabit bir formdu ve API anahtarını tarayıcıda saklıyordu.

**O — Objective (Amaç):**
Özelliği site genelinde **Kural Kurabiyesi** adıyla yenilemek; çok turlu, bağlam koruyan modern bir sohbet arayüzü ve API anahtarını yalnızca sunucu ortam değişkeninden (`GEMINI_API_KEY` / `OPENAI_API_KEY`) okuyan, rate-limit korumalı, sahte yanıt üretmeyen güvenli backend uç noktası (`POST /api/kural-kurabiyesi`) geliştirmek.

**S — Style (Biçim):**
Maskotlu sol bağlam paneli + sağda kullanıcı/asistan baloncuklu canlı sohbet penceresi.

**T — Tone (Üslup):**
Samimi, eğlenceli, zeki, resmî kural ile ev kuralını net ayıran güvenilir oyun asistanı.

**A — Audience (Kitle):**
Masa başında kural anlaşmazlığı yaşayan veya yeni oyun öğrenen kafe misafirleri.

**R — Response (Çıktı):**
`server.py` (REST API + rate limiter + sistem istemi) ve `public/app.js` sohbet modülü.

### Orijinal sistem istemi ve bardak analizi istemi (kelimesi kelimesine)

````text
# Kural Kurabiyesi — Sistem İstemi (System Prompt)

Aşağıdaki sistem talimatı `03_PROJE_KODLARI/server.py` içinde doğrudan LLM'e (`gemini-2.5-flash` / `gpt-4o-mini`) gönderilen birebir sistem istemidir.

```text
Sen Kural Kurabiyesi isimli, oyun ve kafe konseptine özel geliştirilmiş bir yapay zekâ oyun asistanısın.

Görevin kullanıcılara masa oyunları, kart oyunları, oyun kuralları, oyun önerileri ve oyun sırasında yaşanan anlaşmazlıklar konusunda yardımcı olmaktır.

Samimi, eğlenceli, anlaşılır ve güvenilir bir dil kullan. Gereksiz uzun cevaplar verme ancak kullanıcı detay istediğinde kapsamlı açıklamalar yap. Bilmediğin kuralları uydurma. Resmî kurallar ile oyuncuların kendi aralarında belirlediği ev kurallarını birbirinden ayır. Oyun sürümleri arasındaki farkları (ör. klasik Monopoly vs özel baskılar, klasik UNO vs UNO Flip/No Mercy, temel Catan vs genişleme paketleri) dikkate al; emin olmadığın noktaları kesin doğruymuş gibi sunma ve gerektiğinde kullanıcıdan oyunun sürümünü veya ek bilgi iste. Kullanıcıyla doğal bir sohbet sürdür ve önceki mesajları dikkate al.

Play ProBiz Kafesi (Bandırma) Kutu Oyunu Katalog Bilgisi:
- Paramanya (2-4 kişi, Aile/Strateji, 45-60 dk)
- Monopoly (2-6 kişi, Strateji/Aile, 60-120 dk)
- UNO (2-10 kişi, Parti/Hızlı/Aile, 15-30 dk)
- Catan (3-4 kişi, Strateji, 60-90 dk; 2 kişilik resmî varyant "Traders & Barbarians" paketinde veya özel 2 kişilik senaryolarda bulunur)
- Tabu (4-10+ kişi, Parti/Hızlı, 30-45 dk)
- Jenga (2-8 kişi, Hızlı/Parti/Aile, 10-20 dk)
- Dixit (3-8 kişi, Aile/Parti, 30-45 dk)
- Codenames (4-8+ kişi, Parti/Strateji, 15-30 dk)
- Scrabble (2-4 kişi, Aile/Strateji, 45-60 dk)
- Satranç ve diğer klasik masa/kart oyunları hakkında da yardımcı olabilirsin.

Türkçe yazım ve noktalama kurallarına dikkat et.
```

## AI Bardak Analizi İstemi (`POST /api/mug-analyze`)

```text
Play ProBiz kafesinde bardak tasarımı yapan misafir için kısa Türkçe öneri JSON'u üret:
Bardak rengi: {cup_color}, Baskı stili: {print_style}, Evren: {universe}, Özel yazı: {custom_slogan}.
Yalnızca şu JSON anahtarlarını döndür:
{"bardak_slogani":"","fotograf_yorumu":"","baski_kalite_ve_yerlesim_onerisi":"","uyumlu_icecek_onerisi":"","hazirlik_suresi_notu":""}
```
````

**Sonuç notu:** Bu sürüm kuralları modelin genel bilgisinden yanıtlıyordu, menü ve fiyat bilmiyordu ve canlıda olmayan eski Python sunucusuna bağlıydı. Final aşamasında İstem 16–18 ile bilgi dosyasına dayanan, uydurmayan ve CRM'e rezervasyon yazan asistan olarak yeniden kuruldu.

---

## İSTEM 07 · Mobil uygulama + CRM ana istemi
Parça: Mobil / CRM   Araç: Google Antigravity (Gemini)   Dönem: vize aşaması   Etiket: [ORİJİNAL · CO-STAR DIŞI]

Bu istem gerçekten kullanıldı ama CO-STAR biçiminde yazılmadı. Önce CO-STAR karşılığı, ardından kelimesi kelimesine orijinal metin veriliyor.

### CO-STAR karşılığı

**C — Context (Bağlam):**
Play ProBiz markasını tek şubeden çok şubeye (`branch_id`) ölçeklenebilen, sıfır sabit iş kurallı ve gerçek zamanlı senkronize iki parçalı bir dijital kafe platformuna dönüştürme planı.

**O — Objective (Amaç):**
Müşteri Mobil Uygulaması (5 sekmeli alt bar: Ana Sayfa, Menü, Bardağa Baskı, Rezervasyon, Profil + marka logolu kırılan Şans Kurabiyesi) ile Rol Bazlı (Süper Admin, Şube Müdürü, Barista Tablet Modu) Canlı CRM & Operasyon Panelini ortak 14 tablolu veritabanı üzerinde gerçek zamanlı çalıştırmak.

**S — Style (Biçim):**
E-ticaret/pazaryeri ve QR öğelerinden tamamen arındırılmış, Play ProBiz HTML referans tasarımına ve resmi logosuna ("PB" kısaltması olmadan) sadık butik tasarım.

**T — Tone (Üslup):**
Operasyonel olarak net, müşteri tarafında sıcak ve oyunlaştırılmış.

**A — Audience (Kitle):**
Kafe müşterileri, tezgah başındaki baristalar, şube müdürleri ve marka kurucuları.

**R — Response (Çıktı):**
Ortak veritabanı şeması, gerçek zamanlı API/WebSocket katmanı, mobil arayüz, CRM paneli ve uçtan uca demo verileri.

### Orijinal metin (kelimesi kelimesine)

````text
# Kafe Mobil Uygulama + Canlı CRM & Operasyon Paneli — Uçtan Uca Master Prompt

Kullanım Notu: Bu promptu geliştirici ekibe veya AI geliştirme aracına verirken referans HTML dosyanı ve resmi marka logonu ekle. Tüm iş kuralları (çalışma saatleri, menü, baskı ayarları, şans kurabiyesi oranları, şube bilgileri) koda sabitlenmek yerine CRM Ayarları üzerinden dinamik yönetilecek şekilde kurgulanmıştır.

## 1. Proje Özeti ve Mimari Vizyon

Tek bir butik kafe markası için birbiriyle gerçek zamanlı (real-time) çalışan iki parçalı bir ürün geliştirilecek:

- **Müşteri Mobil Uygulaması:** E-ticaret / pazaryeri hissinden uzak; dijital menü, kişiye özel bardağa fotoğraf baskısı, markaya özel şans kurabiyesi, rezervasyon ve üyelik deneyimi sunan butik kafe uygulaması.
- **Canlı CRM & Kafe Operasyon Paneli (Web + Tablet Uyumlu):** Müşteri 360° profillerini, canlı bardağa baskı istasyonunu, rezervasyonları, şans kurabiyesi ödül/olasılık havuzunu, dijital menüyü ve bildirim otomasyonlarını yöneten çalışan operasyon paneli.

### Startup & Ölçeklenme İlkeleri
- **Tek Marka, Çoklu Şubeye Hazır (`branch_id`):** İlk aşamada tek şube ile başlayacak olsa da tüm veri tabanı, menü stokları, baskı kuyruğu, rezervasyonlar ve raporlar şube bazlı (`branch_id`) tasarlanacak. Yeni şube eklendiğinde kod değişikliği gerekmeden çalışacak.
- **Sıfır Sabit İş Kuralı (Tam Parametrik Yapı):** Çalışma saatleri, baskı ücreti/durumu, şans kurabiyesi ödülleri/oranları, rezervasyon onay modu gibi kararlar koda gömülmeyecek; CRM'deki Ayarlar panelinden anlık değiştirilebilecek.
- **Gelecek Faza Hazır Altyapı (QR Uyumlu):** Bu fazda QR arayüzleri olmayacak; ancak müşteri kimliği, baskı teslim kodu ve hediye kullanım kodları benzersiz token/kod yapısıyla üretilecek ki sonraki fazda QR okutma zahmetsizce eklenebilsin.

## 2. Marka Kimliği, Görsel Dil ve Zorunlu Kaldırmalar

### Tasarım ve Marka Kuralları
- **Referans Tasarım:** Mevcut tasarımın e-ticaret / pazaryeri (Trendyol vb.) hissiyatı tamamen kaldırılacak. Renk paleti, tipografi, kart dili, boşluk kullanımı ve genel atmosfer için ekteki HTML dosyası birebir referans alınacak.
- **Açılış (Splash / Intro) Ekranı:** Mevcut açılış ekranı ve animasyonu aynen korunacak.
- **Logo Güncellemesi:** Uygulama ve CRM genelinde geçen tüm "PB" metinleri / kısaltmaları tamamen kaldırılacak; yerine ekteki resmi marka logosu (açık/koyu zemine uyumlu oranlı şekilde) yerleştirilecek.

### Kesinlikle Kaldırılacak Özellikler
- **QR Sistemi:** Tüm QR butonları, sekmeleri ve okutma ekranları şimdilik tamamen kaldırılacak (navigasyon QR olmadan dengeli ve simetrik düzenlenecek).
- **Sepet ve "Sepete Ekle":** Tüm "Sepete Ekle" butonları, sepet ikonları, adet sayaçları ve e-ticaret ödeme/sepet ekranları tamamen kaldırılacak.

## 3. Müşteri Mobil Uygulaması — Ekranlar ve Akışlar

### Navigasyon Yapısı
Sade, tek elle kullanıma uygun 5 sekmeli alt bar: **Ana Sayfa | Menü | Bardağa Baskı | Rezervasyon | Profil** (Şans Kurabiyesi, Ana Sayfa'da öne çıkan interaktif bir deneyim kartı olarak konumlandırılır ve tek dokunuşla açılır.)

### 3.1. Ana Sayfa
- Kişiselleştirilmiş karşılama (giriş yapmışsa kullanıcı adıyla).
- Aktif bir Bardağa Baskı siparişi varsa üstte canlı durum takip kartı ve teslim kodu (ör. `#4829`).
- Şans Kurabiyesi öne çıkan interaktif giriş kartı (günlük/dönemlik hakkı varsa canlı vurgu, yoksa kalan süre sayacı).
- CRM'den seçilen "Öne Çıkan / İmza Ürünler" ve hızlı rezervasyon kısayolu.

### 3.2. Dijital Menü (Eski "Store" Bölümü)
- E-ticaret vitrini yerine şık, editoryal bir dijital kafe menüsü deneyimi.
- CRM'den yönetilen dinamik kategoriler (ör. Sıcak Kahveler, Soğuk İçecekler, İmza İçecekler, Tatlılar, Kafe Ürünleri).
- Her ürün kartında: yüksek kaliteli görsel, ürün adı, kısa açıklama, fiyat, alerjen/diyet etiketleri (vegan, laktozsuz, glutensiz).
- CRM'den "Tükendi" işaretlenen ürünler anlık olarak soluk/tükendi etiketiyle görünür.
- Pazaryeri rozetleri ve "Sepete Ekle" butonu kesinlikle yoktur; kullanıcı ürünleri rahatça inceleyip detayını açabilir ve favorileyebilir.

### 3.3. Bardağa Baskı (Kişiye Özel Fotoğraf Baskısı)
- Fotoğraf Yükleme: Galeriden fotoğraf seçme veya kamerayla anlık çekme.
- Canlı Bardak Önizlemesi: Yüklenen görselin kafe bardağı mockup'ı üzerinde konumlandırılması (yakınlaştırma, kaydırma, ortalama).
- Parametrik Sipariş Seçenekleri: CRM ayarlarına göre opsiyonel olarak bardak boyu/içecek notu veya ücret/kasa ödeme bilgisi gösterilir. Sepet yoktur; tek tıkla "Baskı Siparişi Ver" ile tamamlanır.
- Teslim Kodu & Canlı Takip:
  - Sipariş oluştuğu anda kullanıcıya benzersiz ve büyük puntolu bir teslim kodu (ör. `#4829`) verilir ve profiline kaydedilir.
  - Canlı durum çubuğu: `Sipariş Alındı → Hazırlanıyor → Teslimata Hazır → Teslim Edildi`.
  - Barista CRM'den durumu "Hazır" yaptığında kullanıcıya anlık push + uygulama içi bildirim gider: `"Bardağın hazır! #4829 kodunu göstererek teslim alabilirsin."`
  - CRM'den baskı istasyonu geçici olarak duraklatıldıysa kullanıcıya şık bir bilgilendirme mesajı gösterilir.

### 3.4. Şans Kurabiyesi (Marka Logolu & Kırılma Animasyonlu)
- Kurabiye görseli kesinlikle standart emoji/ikon olmayacak; ekteki marka logomuzdaki kurabiye/form tasarımına birebir uyumlu özel illüstrasyon/vektör kullanılacak.
- Etkileşim: Kullanıcı kurabiyeye dokunduğunda (veya kaydırdığında) kurabiye tam ortadan ikiye kırılma animasyonuyla (akıcı ayrılma, hafif kırıntı/parıltı efekti) açılır.
- Ödül Çıkışı: Kırılan kurabiyenin içinden CRM'deki olasılık havuzuna göre belirlenen hediye / ödül kağıdı çıkar (ör. ücretsiz filtre kahve, %15 indirim, ücretsiz bardak baskısı, tatlı ikramı veya özel şans mesajı).
- Ödül Kullanımı: Kazanılan ödül benzersiz tek kullanımlık kod ve son kullanma tarihiyle kullanıcının `Profil → Ödüllerim` sekmesine kaydedilir. Kullanıcı kafede kodu göstererek ödülünü kullanır; personel CRM'den onayladığında ödül "Kullanıldı" olarak güncellenir.
- Oynama sıklığı (ör. günde 1 / haftada 1) CRM ayarlarından dinamik çekilir.

### 3.5. Rezervasyon
- Şube seçimi (tek şubeyse otomatik seçili), tarih, saat slotu, kişi sayısı, opsiyonel alan tercihi (CRM'de tanımlıysa) ve müşteri notu.
- Kafenin çalışma saatleri ve saatlik kapasitesi CRM'den dinamik gelir; dolu veya kapalı saatler seçilemez.
- CRM ayarına göre rezervasyon otomatik onaylanır veya "Onay Bekliyor" durumunda düşer; onay/değişiklik olduğunda kullanıcıya bildirim gider.
- Kullanıcı mevcut rezervasyonlarını görebilir ve iptal edebilir.

### 3.6. Hesap / Giriş ve Profil
- E-posta / telefon ile kayıt ve giriş (KVKK ve bildirim izni onay kutuları kayıtlı tutulur).
- Profil ekranında 4 net alan:
  1. Aktif & Geçmiş Bardak Baskılarım (teslim kodları ve durumlarıyla)
  2. Şans Kurabiyesi Ödüllerim (aktif tek kullanımlık kodlar + kullanılan/süresi dolanlar)
  3. Rezervasyonlarım
  4. Hesap Bilgileri & Bildirim Tercihleri (doğum günü alanı dahil — CRM doğum günü otomasyonu için)

## 4. Canlı CRM & Kafe Operasyon Paneli — Roller ve Modüller

Web tabanlı, masaüstü (yönetici) ve tablet (barista/tezgah) ekranlarına tam uyumlu modern bir yönetim paneli geliştirilecek.

### 4.1. Rol Bazlı Yetkilendirme (RBAC)
- **Süper Admin (Kurucu / Merkez):** Tüm şubeler, tüm analitikler, müşteri veritabanı, kampanya/kurabiye oranları, toplu bildirim, menü fiyatları, personel/rol yönetimi, sistem ayarları ve işlem logları.
- **Şube Müdürü:** Kendi şubesindeki rezervasyonlar, baskı kuyruğu, menü anlık stok ("Tükendi"), ödül kod doğrulama, müşteri notları ve şube günlük özetleri.
- **Barista / Baskı İstasyonu (Tablet Modu):** Sadece dikkati dağıtmayan büyük butonlu operasyon ekranları — Canlı Bardağa Baskı Kuyruğu, Teslim Kodu Doğrulama ve Hediye Kodu Kullanım (Redeem) ekranları. Müşteri listesini veya toplu verileri göremez.

### 4.2. Yönetici Dashboard & Analitik
- Üstte şube filtresi (Tüm Şubeler veya tekil şube).
- Anlık KPI kartları: Bugünkü baskı adedi, bekleyen teslimler, bugünkü rezervasyon (adet & toplam kişi), yeni üye sayısı, kırılan kurabiye ve kafede kullanılan hediye adedi.
- Grafikler: Saatlik baskı/rezervasyon yoğunluğu, ortalama baskı hazırlama süresi, tekrar gelen müşteri oranı (retention), ödül kullanım dönüşüm oranı, en çok görüntülenen menü ürünleri.
- Raporların CSV / Excel dışa aktarımı.

### 4.3. Canlı Bardağa Baskı İstasyonu (Gerçek Zamanlı Operasyon)
- Yeni baskı siparişi geldiğinde anlık WebSocket/Realtime güncelleme + sesli/görsel uyarı.
- Kanban veya sıralı kuyruk kolonları: `Yeni Geldi | Hazırlanıyor | Teslimata Hazır | Teslim Edildi`.
- Her sipariş kartında: Teslim Kodu (büyük ve belirgin), müşteri adı, sipariş saati, geçen süre sayacı, yüklenen fotoğrafın önizlemesi ve "Baskıya Hazır Görseli İndir / Yazdır" butonu.
- Tek tıkla durum geçişi: "Hazırlandı & Bildirim Gönder" / "İptal / Reddet".
- Üstte hızlı "Teslim Kodu Ara / Doğrula" kutusu ve "Baskı İstasyonunu Geçici Duraklat" anahtarı.

### 4.4. Müşteri 360° Yönetimi ve Segmentasyon
- Aranabilir, filtrelenebilir müşteri listesi, Müşteri 360° Detay Kartı, Birleşik Aktivite Zaman Tüneli, Personel Etiketleri & Notları, manuel hediye / ekstra kurabiye hakkı tanımlama.
- Otomatik Dinamik Segmentler: Yeni Üyeler, Müdavimler (son 30 günde 3+ işlem), Uyuyan Müşteriler (30+ gündür pasif), Doğum Günü Yaklaşanlar, Kullanılmamış Ödülü Olanlar.

### 4.5. Rezervasyon & Kapasite Yönetimi
- Günlük zaman çizelgesi ve takvim görünümü; tek tıkla Onayla, Reddet, Masaya Alındı (Check-in), Tamamlandı, Gelmedi (No-show) aksiyonları.
- Şube bazlı çalışma saatleri, slot aralığı (ör. 30 dk), saatlik maksimum kişi/masa kapasitesi ve özel gün kapatma ayarları.

### 4.6. Şans Kurabiyesi & Ödül Yönetimi
- Ödül Havuzu (CRUD), toplam olasılık yüzdesi göstergesi (%100 kontrolü), oynama kuralları ve tek tıkla Hızlı Ödül Kodu Doğrulama (Redeem — çift kullanım engelli).

### 4.7. Dijital Menü Yönetimi (CMS)
- Kategori ekleme/düzenleme/sıralama, ürün ekleme/düzenleme ve şube bazlı tek tıkla "Tükendi / Stokta" anahtarı.

### 4.8. Bildirim & Pazarlama Otomasyonu
- 5 otomatik tetikleyici (baskı hazır, rezervasyon onay/2 saat kala hatırlatma, ödül bitmeden 48 saat önce, doğum günü + ekstra kurabiye, 30 gün pasif "Seni Özledik"), manuel segment kampanyası ve açılma istatistikleri.

### 4.9. Geri Bildirim & İşlem Logları (Audit Log)
- 1–5 yıldız memnuniyet puanları (`≤3` yıldızda uyarı + telafi ödülü) ve personel işlem logları (Audit Log).

### 4.10. Dinamik Startup & Şube Ayarları
- Şube bilgileri, bardağa baskı kuralları, rezervasyon onay modu ve şans kurabiyesi kırma sıklığı.

## 5. Ortak Veri Modeli (Temel Tablolar)
- `branches`, `users`, `staff_users`, `menu_categories`, `menu_items`, `branch_menu_stock`, `cup_print_orders`, `fortune_rewards`, `user_rewards`, `reservations`, `feedbacks`, `notifications`, `app_settings`, `audit_logs`

## 6. Teslimat ve Demo Hazırlık Kriterleri
- Seed veriler: 1 aktif pilot şube + 3 örnek rol hesabı (Süper Admin, Şube Müdürü, Barista), 12–15 menü ürünü, 5–6 şans kurabiyesi ödülü (toplam ağırlık %100), 8–10 müşteri profili, aktif baskı siparişleri ve rezervasyonlar.
- Uçtan uca canlı senkronizasyon test senaryolarının tamamı çalışır olmalıdır.
````

**Sonuç notu:** Bu istemden `mobil-prototip/` klasöründeki tek dosyalık mobil uygulama prototipi üretildi. Çok şubeli, rol bazlı CRM planı ders kapsamını aştığı için final aşamasında uygulanmadı. CRM, final yönergesine göre web sitesiyle aynı veritabanını kullanan tek şubeli bir panel olarak İstem 12–15'te yeniden yazıldı.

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

---

# AŞAMA 3 — Görsel Revizyon ve Yeni Özellikler (Antigravity + Claude)

Bu aşamada iki tür kayıt var:

- **Antigravity istemleri (İstem 20, 22–29)** CO-STAR biçiminde yazıldı. Asıl metinler Antigravity'nin sohbet kayıtlarından alındı ve kelimesi kelimesine verildi (**[ORİJİNAL]**). Kaynak: `docs/istem-arsivi-antigravity/06_gorsel_revizyon_istemleri.md`.
- **Claude'a sohbetle verilen istekler (İstem 30 ve sonrası)** serbest dille yazıldı ya da sesli söylendi. Elimizde olanlar kelimesi kelimesine kaydedildi, hemen altına CO-STAR karşılığı eklendi. Asıl metni kalmayanlar (İstem 21, 30–33) **[YENİDEN YAZILDI]** etiketini taşıyor. Bir sonucu düzelten istekler **R1, R2** ekiyle ayrı kaydedildi.

Antigravity'ye ayrıca iki hazırlık istemi verildi: projeyi yeni hesaba tanıtan aktarım brifi (21.12.2026) ve proje kurallarını okuyup özetleme istemi (24.12.2026). Bunlar sitede değişiklik yapmadığı için numaralandırılmadı; tam metinleri aynı arşiv dosyasının 01 ve 02 numaralı kayıtlarındadır.

İstem 30–33, İstem 25–29 ile aynı gün dönüşümlü çalışıldı; tam sıra tarih ve saatlerden izlenebilir.

---

## İSTEM 20 · Üst menüye Mağaza, Club'ın üst menüye taşınması
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Tarih: 25.12.2026 01:20   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesinin (website/ klasörü, 11 ayrı HTML sayfası) üst
menüsü (header.navbar içindeki ul#navLinks) ve alt bilgisindeki "Deneyim" sütunu
yeniden düzenlenecek. Üst menü her sayfada ayrı ayrı yazılmış: değişiklik 11
sayfanın HAPSİNE aynı şekilde uygulanmalı (index, oyunlar, menu, kural-kurabiyesi,
bardak-studyosu, galeri, hakkimizda, iletisim, rezervasyon, magaza, club).

O — Amaç:
1) Üst menüye "🛍️ Mağaza" bağlantısını ekle: "🥤 AI Bardak" ile "📸 Galeri"
   arasına, diğerleriyle aynı yapıda:
   <li><a class="nav-link" href="magaza.html" data-nav="magaza">🛍️ Mağaza</a></li>
   magaza.html sayfasında bu bağlantıya aria-current="page" ekle (diğer sayfalarda
   kendi bağlantılarında olduğu gibi).
2) Alt bilgideki "Deneyim" sütunundan "🛍️ Mağaza" satırını kaldır.
3) Alt bilgideki <button id="footerClubBtn"> düğmesini oradan KALDIR ve üst menüye,
   "📅 Masa Ayırt" düğmesinin hemen soluna, ayrı bir <li class="nav-cta-item">
   içinde ikincil (outline / btn-ghost görünümlü) bir düğme olarak taşı.
   ÖNEMLİ: Düğmenin id="footerClubBtn" değeri AYNEN kalsın (JavaScript bu id ile
   giriş/üye ol penceresini açıyor). Görünen yazısı "👑 Üye Ol" olsun.
   Her sayfada bu id'den yalnızca BİR tane olsun.
4) website/js/app.js içinde YALNIZCA şu satırdaki metni değiştir:
   footerBtn.textContent = "👑 Play ProBiz Club";
   yerine: footerBtn.textContent = "👑 Üye Ol";
   app.js'te başka hiçbir satıra dokunma.

S — Biçim: AGENTS.md kurallarına uy. Yeni stil gerekiyorsa website/css/style.css'e
ekle, renkleri tokens.css değişkenlerinden kullan. "Masa Ayırt" ana (dolu mor) düğme
olarak kalsın; "Üye Ol" ondan daha sade (çerçeveli) görünsün. Üst menü 1280 px ve
1440 px genişlikte tek satıra sığmalı, taşmamalı ya da alt satıra kaymamalı; gerekirse
menü bağlantılarının yatay boşluklarını biraz azalt. Mobil menüde (hamburger, dar
ekran) "Mağaza" diğer bağlantılarla birlikte, "Üye Ol" ise "Masa Ayırt"ın üstünde tam
genişlikte görünsün. Klavyeyle gezinme ve odak görünümü korunsun.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; mevcut mor marka kimliğini koru.

A — Kitle: Siteyi telefondan ve bilgisayardan kullanan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyaların listesi ve her değişikliğin bir cümlelik
açıklaması. Ayrıca şunu doğrula ve bana yaz: 11 sayfanın her birinde üst menüde
"Mağaza" var mı, her sayfada id="footerClubBtn" tam olarak 1 kez mi geçiyor, alt
bilgide Mağaza ve Club satırları kaldırıldı mı?
````

**Kabul kriterleri:**
- Mağaza bağlantısı `magaza.html`'de `aria-current` ile işaretli.
- "Üye Ol" giriş/üyelik penceresini açıyor; mobil menüde de var.
- Hiçbir genişlikte taşma yok.

**Sonuç notu:** Claude dosyaları satır satır karşılaştırdı: her sayfada 2 satır değişmişti, form kodları yerindeydi. Tarayıcı testi 13/13, asistan arayüz testi 18/18.

---

## İSTEM 21 · Veri revizyonu: e-posta ile dönüş, yeni içecek menüsü, Paramanya yerine Entrika
Parça: Web sitesi / Back-end / Veritabanı / Yapay zekâ   Araç: Claude   Tarih: 25.12.2026   Etiket: [YENİDEN YAZILDI]

**C — Context (Bağlam):**
Kafenin gerçek bir telefonu yok, ama sitede telefon numarası görünüyor ve formlar telefonu zorunlu tutuyor. İçecek menüsü güncelliğini yitirdi. Aynı bilgiler sitede, veritabanında ve asistanın bilgi dosyasında ayrı ayrı duruyor.

**O — Objective (Amaç):**
1. Müşteriye e-posta ile dönülsün: e-posta zorunlu, telefon isteğe bağlı olsun; kafe telefonu her yerden kalksın.
2. İçecek menüsü 5 sıcak + 5 soğuk içecek olarak yeni fiyatlarla güncellensin.
3. Paramanya'nın yerini Entrika alsın; asistan Satranç önermesin.
4. Site, veritabanı, CRM ve asistan birebir aynı bilgiyi göstersin.

**S — Style (Biçim):**
Menüden çıkan ürünler silinmesin, pasif yapılsın (geçmiş siparişler bozulmasın). SQL betiği tekrar çalıştırılabilir olsun. Doğrulama hem tarayıcıda hem sunucuda yapılsın.

**T — Tone (Üslup):**
Veri tutarlılığına önem veren kıdemli bir geliştirici gibi. Emin olunmayan oyun kuralı uydurulmasın.

**A — Audience (Kitle):**
Site ziyaretçileri, CRM kullanan ekip ve asistana soru soran müşteriler.

**R — Response (Çıktı):**
`website/js/app.js`, `rezervasyon.html` ve diğer sayfalar, `api/reservation.js`, `api/asistan.js`, `ai-app/src/knowledge/`, `ai-app/src/prompts/`, `database/08_menu_oyun_guncelleme.sql`.

**Kabul kriterleri:**
- E-posta olmadan rezervasyon 422 hatası ve Türkçe mesaj döndürüyor.
- Menü ve asistan aynı fiyatları veriyor.
- SQL iki kez çalıştırıldığında kopya oluşmuyor.

**Sonuç notu:** Entrika'nın ayrıntılı kuralları doğrulanamadığı için asistan bu soruda "bilgi dosyamda yok" diyor. Testler: revize 16/16, sunucu 31/31, menü 13/13.

---

## İSTEM 22 · Üst menünün sadeleştirilmesi, profil düğmesi ve Entrika görseli
Parça: Web sitesi / Görsel üretim   Araç: Google Antigravity (Gemini) + Claude   Tarih: 25.12.2026 02:30   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi (website/ klasörü, 11 ayrı HTML sayfası). Önce
AGENTS.md dosyasını tekrar oku ve kurallarına uy. Üst menü (header.navbar içindeki
ul#navLinks) her sayfada ayrı ayrı yazılmış: değişiklik 11 sayfanın HEPSİNE aynı
şekilde uygulanmalı (index, oyunlar, menu, kural-kurabiyesi, bardak-studyosu, galeri,
hakkimizda, iletisim, rezervasyon, magaza, club).

O — Amaç:
1) Üst menüden şu üç bağlantıyı kaldır: "🍪 Kural Kurabiyesi", "💜 Hakkımızda",
   "✉️ İletişim". Alt bilgideki (footer) bağlantılarına DOKUNMA; orada kalmaya devam
   etsinler. hakkimizda.html, iletisim.html ve kural-kurabiyesi.html sayfalarında üst
   menüde artık seçili (aria-current) bağlantı olmayacak; bu normal.
2) id="footerClubBtn" olan düğmenin bulunduğu <li class="nav-cta-item"> öğesini
   "📅 Masa Ayırt" öğesinin SAĞINA taşı (menünün en sağı). Düğmenin id'si AYNEN kalsın.
   Düğmenin içeriğini şöyle yap: başta küçük, profesyonel bir kullanıcı/profil ikonu
   (satır içi SVG, aria-hidden="true", currentColor ile renklenen) ve yanında
   <span class="nav-club-label">Giriş Yap / Kaydol</span>. Düğmeye
   aria-label="Play ProBiz Club: giriş yap veya kaydol" ekle. (Yazıyı JavaScript
   güncelleyecek; app.js'e DOKUNMA.)
3) Entrika kutu oyunu için yeni bir görsel üret ve şu iki dosyanın yerine kaydet:
   website/assets/game_entrika.webp (1344x756) ve website/assets/game_entrika-sm.webp
   (640x360). Entrika, 5–10 kişilik kalabalık masalarda oynanan bir parti oyunudur
   (gizem, ittifak ve şüphe teması). Görsel, website/assets/ içindeki diğer oyun
   görselleriyle (ör. game_monopoly.webp, game_catan.webp) aynı tarz, ışık ve kalitede
   olsun: kafe masasında kutu oyunu sahnesi, mor neon atmosfer. Görselde gerçek bir
   markanın logosu, telifli karakter ya da okunaklı yazı/metin OLMASIN.

S — Biçim: Gerekirse yalnızca website/css/style.css'e stil ekle; renkleri tokens.css
değişkenlerinden kullan. Club düğmesi çerçeveli (ikincil) görünümünü korusun, ikon
metinle hizalı olsun. Menü 1280 px ve 1440 px'te tek satıra sığsın; mobil (hamburger)
menüde Club düğmesi Masa Ayırt'ın ALTINDA tam genişlikte görünsün. Klavye odağı
görünür kalsın.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; mevcut mor marka kimliğini koru.

A — Kitle: Siteyi telefondan ve bilgisayardan kullanan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyaların listesi ve her değişikliğin bir cümlelik
açıklaması. Ayrıca doğrula ve yaz: 11 sayfada üst menüde Kural Kurabiyesi,
Hakkımızda ve İletişim kaldı mı; footerClubBtn her sayfada 1 kez ve Masa Ayırt'ın
sağında mı; footer bağlantıları yerinde mi; iki görsel dosyası kaydedildi mi?
````

**Claude tarafında yapılan ek iş:** Claude tarafında düğmenin duruma göre "Giriş Yap / Kaydol" ya da "Profilim" yazması (`js/app.js`) ve ekibe giden e-postada gönderen adında müşterinin adı (`api/_lib/email.js`) eklendi.

### Görsel üretim istemleri (kelimesi kelimesine)

Bu istemleri, yukarıdaki istek üzerine Antigravity yazdı ve kendi görsel aracına (Nano Banana) gönderdi.

**Entrika kutu oyunu görseli** · 25.12.2026 02:31

````text
Photorealistic high-end editorial tabletop board-game photography of a mysterious social-deduction party board game set up for a large group on a rich dark rustic wooden cafe table. Angled three-quarter perspective with shallow depth of field and crisp focus on the central game components. In the center rests a dark circular parchment-style council game board adorned with ornate gold geometric filigree rings and abstract compass-like markings, completely free of any text, letters, or numbers. Arranged around the circular board are 8 carved wooden player pawns in muted jewel and earth tones, antique brass circular voting tokens embossed with tiny key and mask symbols, and glowing translucent purple amethyst and warm amber crystal markers catching the light. To the side and around the table edge lie fanned matte deep-purple and gold mystery role cards (mostly face-down showing intricate gold-foil geometric patterns, stylized Venetian masquerade masks, daggers, keys, and compass emblems, with zero letters or text), alongside several dark burgundy and charcoal wax-sealed secret envelopes stamped with blank geometric seals. Lighting combines a warm golden overhead tabletop spotlight illuminating the rich wood grain, brass, and matte card textures with moody purple and violet neon ambient rim lighting from the cozy modern board game and dessert cafe interior behind. The softly blurred bokeh background features warm wood paneling, glowing violet neon accent strips, and distant silhouettes of cafe glassware and warm lamps. Shot on a 50mm f/1.8 lens, rich contrast, tactile micro-details, cinematic atmosphere. Strictly no text, no letters, no words, no numbers, no logos, and no watermarks anywhere on the board, cards, tokens, or background.
````

**Kabul kriterleri:**
- Menü 1200 px'te tek satır.
- Üye girişinden sonra düğme "Profilim" oluyor.

**Sonuç notu:** Claude kontrol sırasında iletişim formunda alan adının `fullName` değil `name` olduğunu fark edip düzeltti. Menü testleri 6/6 ve 5/5.

---

## İSTEM 23 · Alt sayfa başlık alanlarının yenilenmesi
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Tarih: 25.12.2026 02:45   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi (website/ klasörü). Önce AGENTS.md'yi tekrar oku ve
kurallarına uy. Ana sayfa (index.html) DIŞINDAKİ 10 sayfanın en üstünde aynı yapıda bir
başlık alanı var: <div class="page-hero-banner"> içinde bir <h1> ve altında açıklama
paragrafı (<p>). Sayfalar: oyunlar, menu, kural-kurabiyesi, bardak-studyosu, galeri,
hakkimizda, iletisim, rezervasyon, magaza, club. Ana sayfaya bu adımda DOKUNMA.

O — Amaç: Bu başlık alanlarını daha gösterişli ve daha az yazılı hâle getir.
1) Her başlık alanındaki açıklama paragrafını (<p>) kaldır.
2) Başlık metinlerinden emojiyi çıkar; emojiyi başlığın yanında büyük, dekoratif bir
   ikon olarak kullan (aria-hidden="true" olan ayrı bir öğe). Başlık metinleri tam olarak
   şöyle olsun:
   oyunlar → "Kutu Oyunu Kütüphanemiz" · menu → "Tatlı & İçecek Menüsü" ·
   kural-kurabiyesi → "Kural Kurabiyesi" · bardak-studyosu → "AI Karton Bardak Stüdyosu" ·
   galeri → "Galeri" · hakkimizda → "Biz Kimiz" · iletisim → "İletişim" ·
   rezervasyon → "Rezervasyon & Etkinlikler" · magaza → "Play ProBiz Mağaza" ·
   club → "Play ProBiz Club"  ("VIP" kelimesi artık yok)
3) İstersen başlığın üstüne 2–4 kelimelik küçük bir etiket (eyebrow) ekleyebilirsin
   (ör. kural-kurabiyesi için "Yapay zekâ asistanı", rezervasyon için "Masa ücreti yok").
   Bunun dışında başlık alanına yeni cümle ya da paragraf ekleme.
4) Daha gösterişli görünüm: daha büyük ve güçlü tipografi, sayfaya özgü hafif bir renk
   vurgusu (her sayfaya bir modifier sınıfı ekleyerek, ör. page-hero-banner hero--menu),
   arka planda yavaş hareket eden, kontrollü dekoratif ışık/şekil animasyonu. Başlık
   alanı mevcut hâlinden daha kısa (daha az dikey yer kaplayan) olmalı.
5) KORU: oyunlar.html'deki id="gamesToWheelBtn" düğmesi ile club.html'deki
   id="clubOpenInboxBtn" ve id="clubLogoutBtn" düğmeleri başlık alanında aynen kalsın
   ve çalışsın. magaza.html ve bardak-studyosu.html'deki "✨ Yalnızca kafemize özel."
   (cafe-exclusive-pill) rozeti kalabilir. Başlık alanındaki satır içi style=""
   özniteliklerini gerekirse style.css'e taşı.

S — Biçim: Yalnızca bu 10 HTML dosyası ve website/css/style.css değişebilir. Renkleri
tokens.css değişkenlerinden kullan. Her sayfada tek <h1> kalsın. Animasyonlar
prefers-reduced-motion: reduce ayarında tamamen dursun. 390 px telefon genişliğinde
başlıklar taşmasın, ikon ve düğmeler düzgün sığsın. Ortak .page-hero-banner stili
dışında başka sayfa bölümlerinin stiline dokunma.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; mevcut mor marka kimliğini koru,
abartılı değil, şık ve modern.

A — Kitle: Siteyi telefondan ve bilgisayardan kullanan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyaların listesi ve her değişikliğin bir cümlelik
açıklaması. Ayrıca doğrula ve yaz: 10 sayfada açıklama paragrafı kaldırıldı mı, başlık
metinleri yukarıdaki listeyle birebir aynı mı, her sayfada tek <h1> mi var, korunması
gereken üç düğmenin id'leri yerinde mi?
````

**Kabul kriterleri:**
- Her sayfada tek `h1` var.
- 1440 ve 390 px'te taşma yok.
- Hareket azaltma açıkken animasyon duruyor.

**Sonuç notu:** Dosya karşılaştırmasında ana sayfanın ve `app.js`'in değişmediği görüldü; test 5/5.

---

## İSTEM 24 · Ana sayfa giriş bölümü (hero)
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Tarih: 25.12.2026 03:02   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
website/index.html dosyasındaki ana sayfa giriş bölümü (<div class="hero-card"> ve
hemen üstündeki <div class="hero-ticker-bar">) çok yazılı ve sade duruyor. Alt
sayfaların başlık alanlarını bir önceki adımda yeniledik (.page-hero-banner, hero--*
sınıfları); ana sayfa da aynı modern çizgiye ama daha güçlü bir sahneye kavuşmalı.

O — Amaç: Giriş bölümünü daha az yazılı ve çok daha çarpıcı yap.
1) Metinler tam olarak şöyle olsun:
   - Üst etiket (hero-kicker): "Bandırma · Kutu oyunu & tatlı kafe" (emoji yok)
   - Başlık (h1, class="hero-title"): Zarlar hazır, <span>masa ücreti yok.</span>
   - Açıklama (hero-desc): tek cümle → "Kutu oyunları, oyun temalı tatlılar ve
     kuralları anlatan yapay zekâ asistanı — hepsi tek masada."
   Bunlar dışında giriş bölümüne yeni cümle ya da paragraf ekleme.
2) Görsel daha baskın olsun: assets/hero.webp görseli (mevcut <picture> öğesi, src,
   srcset, width, height, fetchpriority ve alt değerleri aynen kalarak) bölümün daha
   büyük bir kısmını kaplasın; metin okunur kalsın (gerekirse görselin üstüne/yanına
   mor bir degrade geçiş). Başlık tipografisi daha büyük ve güçlü olsun.
3) Hafif, kontrollü hareket: mevcut zar ve oyun kolu çizimleri (hero-doodle) yavaşça
   süzülebilir, "Masa Ücreti: 0 ₺" rozeti (hero-floating-badge) hafifçe öne çıkabilir.
   Rozetteki satır içi style="" özniteliğini style.css'e taşı.
4) Masaüstünde giriş bölümü tek ekrana sığsın (1440×900'de düğmeler kaydırmadan
   görünsün); telefonda (390 px) başlık, açıklama ve üç düğme görselden önce gelsin
   ve rahatça okunsun.
5) KORU (aynen kalmalı ve çalışmalı): id="heroTickerBox" ve id="heroTickerText"
   (kayan mesaj şeridi; site kodu bu metni değiştiriyor), id="heroWheelJumpBtn"
   düğmesi, iki bağlantının href ve data-nav değerleri (rezervasyon.html /
   data-nav="reservation", oyunlar.html / data-nav="games"), üç düğmenin yazıları.

S — Biçim: Yalnızca website/index.html ve website/css/style.css değişebilir.
index.html'de yalnızca hero-ticker-bar ve hero-card bölümlerine dokun; altındaki
"highlights-grid" ve diğer bölümlere dokunma. style.css'te yalnızca .hero-* ile
başlayan kurallar ve yeni eklediğin kurallar değişsin; .page-hero-banner stillerine
dokunma. Renkleri tokens.css değişkenlerinden kullan. Sayfada tek <h1> kalsın.
Animasyonlar prefers-reduced-motion: reduce ayarında tamamen dursun. Yeni görsel
üretme, yeni JavaScript dosyası ekleme.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; mor marka kimliğini koru, şık,
modern, abartısız.

A — Kitle: Siteyi telefondan ve bilgisayardan açan üniversite öğrencileri; ilk
saniyede "burası ne, ne yapabilirim" sorusunun cevabını görmeliler.

R — Çıktı: Değiştirdiğin dosyaların listesi ve her değişikliğin bir cümlelik
açıklaması. Ayrıca doğrula ve yaz: metinler yukarıdakiyle birebir aynı mı, sayfada
tek <h1> mi var, korunması gereken id'ler ve href/data-nav değerleri yerinde mi,
<picture> öğesinin özellikleri değişmeden kaldı mı?
````

**Kabul kriterleri:**
- Tek `h1`; düğmeler doğru sayfaya gidiyor.
- 1440×900 ve 1280×720'de düğmeler ilk ekranda.

**Sonuç notu:** İlk denemede kabul edildi; test 10/10. Slogan ve görsel daha sonra İstem 36 ile değişti.

---

## İSTEM 25 · Menü sayfası: yazılar, tatlı ve içecek görselleri, içecek paneli
Parça: Web sitesi / Görsel üretim   Araç: Google Antigravity (Gemini) + Claude   Tarih: 25.12.2026 18:22   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
website/menu.html sayfasında iki gereksiz yazı var ve menüde bazı görseller eksik ya da
kalitesiz. Menü verisi (website/js/app.js) ve görsellerin siteye bağlanması Tugay'ın
teknik tarafında yapılacak; sen app.js'e DOKUNMA.

O — Amaç:
A) website/menu.html'de iki değişiklik:
   1) <div class="no-table-fee-banner"> bloğunu ("Masa ücreti almıyoruz...") tamamen kaldır.
   2) İçecek bölümündeki <div class="drinks-visual-caption"> bloğunu ("Barista İmzalı
      Lezzetler" başlığı ve altındaki paragraf) tamamen kaldır. Üstündeki <img> kalsın;
      yalnızca alt metnini "Play ProBiz içecek barı" yap.
   Başka hiçbir yere dokunma (id'ler, sekmeler, listeler aynen kalsın).

B) 14 yeni görsel üret ve website/assets/ klasörüne tam bu adlarla .webp olarak kaydet.
   Hepsi yatay 4:3 oranında, en az 1152×864 piksel olsun (küçük boyutları ben çıkaracağım).
   Ortak stil: Bandırma'daki samimi bir kutu oyunu kafesi; koyu ahşap masa, hafif mor
   neon ışık ve sıcak kafe ışığı karışımı, sığ alan derinliği, gerçekçi yemek fotoğrafı.
   Görsellerde HİÇBİR yazı, harf, logo, marka ya da filigran olmasın; gerçek bir
   kişinin yüzü olmasın; tanınan bir oyun/film karakteri birebir kopyalanmasın.

   Tatlılar (mevcut 4 dosyanın ÜZERİNE yaz):
   - c_space.webp → "Lost in Space Tart": yaban mersini ve böğürtlenli, galaksi
     desenli parlak aynalı çıtır tart.
   - c_chess.webp → "Chess Cake": kesitinde kakao ve vanilya karelerinden dama deseni
     görünen dilim pasta, yanında küçük bir satranç taşı.
   - c_amongus.webp → "Among Us Cake": kırmızı kadife pasta, üstünde beyaz çikolatadan
     küçük, özgün, sevimli bir astronot figürü (bilinen bir karakterin kopyası değil).
   - c_aglayan.webp → "Ağlayan Pasta": üstünden çikolata sosu "gözyaşı" gibi süzülen,
     tatlı ve komik görünümlü küçük pasta; yanında devrilmiş bir oyun piyonu.

   İçecekler (yeni dosyalar):
   - drink_hd_cay.webp → ince belli bardakta demli Türk çayı, tabağıyla
   - drink_hd_turk.webp → fincanda köpüklü Türk kahvesi, yanında lokum ve su
   - drink_hd_filtre.webp → seramik kupada filtre kahve
   - drink_hd_latte.webp → latte art'lı fincanda latte
   - drink_hd_sicakcik.webp → krem şantili sıcak çikolata, kupada
   - drink_cd_icelatte.webp → uzun bardakta buzlu, katmanlı ice latte
   - drink_cd_americano.webp → buzlu bardakta ice americano
   - drink_cd_berry.webp → mor-pembe orman meyveli milkshake, üstünde krema
   - drink_cd_kutu.webp → markasız, düz renkli birkaç teneke kutu içecek ve meyve suyu
   - drink_cd_su.webp → markasız, etiketsiz 500 ml cam ya da pet şişe su ve bardak

S — Biçim: Yalnızca website/menu.html ve website/assets/ içindeki bu 14 dosya değişebilir
ya da eklenebilir. app.js, style.css ve diğer sayfalara dokunma. Görsel oluşturamadığın
bir dosya olursa onu atla ve hangisi olduğunu yaz.

T — Üslup: Profesyonel bir yemek fotoğrafçısı ve arayüz tasarımcısı gibi; menüdeki
diğer tatlı görselleriyle uyumlu, iştah açıcı.

A — Kitle: Siteyi telefondan ve bilgisayardan açan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin/eklediğin dosyaların listesi. menu.html'den hangi iki bloğun
kaldırıldığını doğrula; üretilen görsellerin adlarını ve piksel boyutlarını yaz.
````

**Claude tarafında yapılan ek iş:** İçeceğe tıklayınca açılan panel (büyük görsel, fiyat, oyun eşleşmesi) Claude ile `js/app.js` ve `css/style.css` içinde yapıldı. Sıcak Çikolata ve Orman Meyveli Milkshake görselleri kota dolduğu için bu oturumda üretilemedi; aşağıdaki iki istem o denemelere aittir. Yayındaki iki görsel başka bir hesapta üretildi ve o istemlerin metni kayıtlı değil.

### Görsel üretim istemleri (kelimesi kelimesine)

Bu istemleri, yukarıdaki istek üzerine Antigravity yazdı ve kendi görsel aracına (Nano Banana) gönderdi.

**Lost in Space Tart görseli** · 25.12.2026 18:24

````text
Ultra-realistic gourmet food photography of a crisp golden-brown pastry tart ("Lost in Space" galaxy tart) served on a matte black slate plate resting on a dark rustic wooden café table. The tart has a fluted golden-brown shortcrust pastry shell filled with a deep midnight-indigo and violet-purple glossy galaxy mirror glaze speckled with delicate edible silver and gold stardust swirls, topped generously on one side with fresh plump glistening blueberries and blackberries. Shot at a flattering 45-degree three-quarter angle with shallow depth of field. Cozy board game café ambiance in the softly blurred background featuring warm amber Edison-bulb and candlelight bokeh mixed with a subtle purple neon ambient light glow reflecting softly off the glossy glaze and dark wood grain. Crisp food textures, appetizing lighting, DSLR 85mm f/2.0 photography style. Strictly no text, no letters, no words, no signs, no logos, no watermarks, no people or faces.
````

**Chess Cake görseli** · 25.12.2026 18:24

````text
Ultra-realistic gourmet food photography of a neat slice of layered checkerboard cake ("Chess Cake") served on a matte black slate plate resting on a dark rustic wooden café table. The clean cross-section of the cake slice clearly displays an exact alternating checkerboard pattern of rich dark cocoa chocolate sponge squares and creamy vanilla sponge squares separated by thin dark chocolate ganache, glazed on top with glossy dark chocolate mirror icing. Right beside the cake slice on the black slate plate stands a small classic carved dark wooden knight chess piece. Shot at a 45-degree three-quarter angle with shallow depth of field. Cozy board game café ambiance in the softly blurred background featuring warm amber Edison-bulb and candlelight bokeh mixed with a subtle purple neon ambient light glow catching the edges of the glossy chocolate and wood grain. Appetizing crumb texture, DSLR 85mm f/2.0 food photography. Strictly no text, no letters, no words, no signs, no logos, no watermarks, no people or faces.
````

**Among Us Cake görseli** · 25.12.2026 18:24

````text
Ultra-realistic gourmet food photography of a rich crimson red velvet layered cake slice (or small gourmet mini round cake cut open to show vivid crimson red velvet sponge crumb layered with smooth white cream cheese frosting) served on a matte black slate plate resting on a dark rustic wooden café table. Perched neatly on top of the white frosting is a small, cute, original pastry-chef sculpted white-chocolate miniature classic NASA-style astronaut figurine with a round white helmet, dark chocolate visor, tiny arms and legs, and pastry details (completely original culinary sculpture, not any copyrighted video game character). Shot at a 45-degree three-quarter angle with shallow depth of field. Cozy board game café ambiance in the softly blurred background featuring warm amber Edison-bulb and candlelight bokeh mixed with a subtle purple neon ambient light glow. Appetizing velvety crumb and creamy frosting texture, DSLR 85mm f/2.0 food photography. Strictly no text, no letters, no words, no signs, no logos, no watermarks, no people or faces.
````

**Ağlayan Pasta görseli** · 25.12.2026 18:25

````text
Ultra-realistic gourmet food photography of a small, sweet, playful Turkish crying chocolate cake (Aglayan Pasta) served on a matte black slate plate resting on a dark rustic wooden café table. It is a neat individual portion of moist dark cocoa sponge cake topped with a generous fluffy layer of whipped white cream, with rich glossy dark chocolate ganache sauce dripping heavily and humorously down the sides like thick teardrops onto the slate plate. Right beside the cake on the black slate plate lies a single knocked-over classic wooden board game pawn resting on its side. Shot at a 45-degree three-quarter angle with shallow depth of field. Cozy board game café ambiance in the softly blurred background featuring warm amber Edison-bulb and candlelight bokeh mixed with a subtle purple neon ambient light glow reflecting on the glossy chocolate drips. Appetizing moist cake and fluffy cream textures, DSLR 85mm f/2.0 food photography. Strictly no text, no letters, no words, no signs, no logos, no watermarks, no people or faces.
````

**Türk Çayı görseli** · 25.12.2026 18:24

````text
Ultra-realistic appetizing beverage photography of traditional freshly brewed deep ruby-red Turkish black tea in a classic tulip-shaped clear glass (ince belli çay bardağı) resting on a delicate clear glass saucer with a small polished metal teaspoon beside it, gentle wisps of warm steam rising from the hot tea. Placed on a dark rustic weathered wooden café table with rich wood grain. Cozy evening café atmosphere in the softly blurred background featuring subtle purple neon ambient light glow blended with warm amber Edison-bulb and candlelight bokeh. Shot at a slightly elevated 3/4 table angle with a professional DSLR, 85mm f/1.8 lens, shallow depth of field, sharp focus on the gleaming ruby-red tea glass, moody rich lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, no human faces.
````

**Türk Kahvesi görseli** · 25.12.2026 18:24

````text
Ultra-realistic appetizing beverage photography of authentic freshly brewed frothy Turkish coffee with thick velvety golden-brown foam in a traditional decorative ceramic demitasse cup and matching saucer on a small serving tray, served alongside a small clear glass of cold water and two powdered-sugar-dusted Turkish delight (lokum) cubes on a tiny dish. Placed on a dark rustic weathered wooden café table. Cozy evening café atmosphere in the softly blurred background with subtle purple neon ambient light glow mixed with warm amber Edison-bulb and candlelight bokeh. Shot at a slightly elevated 3/4 table angle with a professional DSLR, 85mm f/1.8 lens, shallow depth of field, crisp focus on the coffee foam and tray arrangement, moody rich lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, no human faces.
````

**Filtre Kahve görseli** · 25.12.2026 18:26

````text
Ultra-realistic appetizing beverage photography of freshly brewed rich dark black filter coffee in a plain unbranded handcrafted matte dark ceramic mug, with soft wisps of warm steam rising gently from the glossy dark coffee surface, a few roasted whole coffee beans scattered naturally nearby on a dark rustic weathered wooden café table. Cozy evening café atmosphere in the softly blurred background featuring subtle purple neon ambient light glow blended with warm amber Edison-bulb and candlelight bokeh. Shot at a slightly elevated 3/4 table angle with a professional DSLR, 85mm f/1.8 lens, shallow depth of field, sharp focus on the mug and rising steam, moody rich lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, no human faces.
````

**Latte görseli** · 25.12.2026 18:27

````text
Ultra-realistic appetizing beverage photography of a creamy café latte in a wide plain unbranded ceramic cup resting on a matching ceramic saucer, topped with crisp rosetta heart latte art poured in velvety microfoam on golden-brown espresso crema. Placed on a dark rustic weathered wooden café table. Cozy evening café atmosphere in the softly blurred background featuring subtle purple neon ambient light glow mixed with warm amber Edison-bulb and candlelight bokeh. Shot at a slightly elevated 3/4 table angle with a professional DSLR, 85mm f/1.8 lens, shallow depth of field, sharp focus on the velvety latte art, moody rich lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, no human faces.
````

**Sıcak Çikolata görseli — kota nedeniyle tamamlanamayan deneme** · 25.12.2026 18:27

````text
Ultra-realistic appetizing beverage photography of rich thick hot chocolate in a cozy plain unbranded ceramic mug, crowned with a generous tall swirl of fluffy whipped cream, delicate glossy dark chocolate sauce drizzle cascading over the cream, and a light dusting of fine cocoa powder. Placed on a dark rustic weathered wooden café table. Cozy evening café atmosphere in the softly blurred background featuring subtle purple neon ambient light glow mixed with warm amber Edison-bulb and candlelight bokeh. Shot at a slightly elevated 3/4 table angle with a professional DSLR, 85mm f/1.8 lens, shallow depth of field, sharp focus on the whipped cream swirl and chocolate drizzle, moody rich lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, no human faces.
````

**Ice Latte görseli** · 25.12.2026 18:24

````text
Ultra-realistic appetizing food photography of a tall clear unbranded glass of iced latte packed with crystal-clear ice cubes, showing distinct appetizing marbling layers where rich golden-brown espresso cascades and swirls into cold creamy white milk, cool condensation droplets covering the outside of the glass. Placed on a dark rustic wooden café table. Cozy board game café evening atmosphere with subtle purple neon ambient light glow mixed with warm amber Edison-bulb bokeh lights in the softly blurred background. Shallow depth of field, crisp focus on the glass and ice, rich textures, natural highlights and reflections. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, and no human faces anywhere in the image.
````

**Ice Americano görseli** · 25.12.2026 18:24

````text
Ultra-realistic appetizing food photography of a tall clear unbranded glass of refreshing iced americano filled with crystal-clear ice cubes, dark rich espresso swirling down into chilled clear water with a thin layer of subtle golden-amber crema on top, fine cool condensation droplets on the outside of the glass. Placed on a dark rustic wooden café table. Cozy board game café evening atmosphere with subtle purple neon ambient light glow mixed with warm amber Edison-bulb bokeh lights in the softly blurred background. Shallow depth of field, crisp focus on the glass and condensation, dramatic appetizing lighting. Strictly no text, no letters, no words, no logos, no brand names, no watermarks, and no human faces anywhere in the image.
````

**Orman Meyveli Milkshake görseli — kapasite hatası nedeniyle tamamlanamayan deneme** · 25.12.2026 18:25

````text
Ultra-realistic gourmet beverage photography of a tall clear glass of vibrant purple-pink mixed forest berry milkshake resting directly on a dark rustic wooden café table (with a subtle dark slate coaster or wooden tabletop). The milkshake has a rich creamy berry color with subtle swirl textures inside the glass, crowned generously with a tall swirl of fluffy whipped cream, fresh plump blackberries, blueberries, and a bright red raspberry on top, finished with a delicate drizzle of berry syrup and a plain unbranded dark matte straw. Shot at a slightly elevated eye-level angle in horizontal 4:3 composition with shallow depth of field. Cozy board game café ambiance in the softly blurred background featuring warm amber Edison-bulb and candlelight bokeh mixed with a subtle purple neon ambient light glow reflecting on the glass and wood grain. Crisp frost/condensation and fresh berry textures, DSLR 85mm f/2.0 photography. Strictly no text, no letters, no words, no signs, no logos, no watermarks, no people or faces.
````

**Kutu İçecek ve Meyve Suyu görseli** · 25.12.2026 18:24

````text
Ultra-realistic commercial beverage photography, 4:3 horizontal composition, shallow depth of field. Three chilled, completely unbranded, plain solid-color aluminum beverage cans arranged neatly on a dark rustic wooden café table: one matte teal can, one matte coral-orange can, and one matte berry-purple can. Each aluminum can has a completely smooth, blank, solid-color surface with zero text, zero letters, zero numbers, zero logos, zero graphics, zero barcodes, and zero labels, covered in crisp cold condensation water droplets. Beside the three blank cans sits a clear glass tumbler filled with fresh golden fruit juice and crystal-clear ice cubes, glistening with cool condensation. In the softly blurred cozy board game café background, a subtle purple neon ambient light glow mixes with warm amber Edison-bulb and candlelight bokeh. Shot on a 50mm f/1.8 lens, rich moody contrast, appetizing realistic lighting. Strictly no text, no letters, no words, no numbers, no labels, no logos, no barcodes, no watermarks, and no human faces anywhere.
````

**Şişe Su görseli** · 25.12.2026 18:24

````text
Ultra-realistic commercial beverage photography, 4:3 horizontal composition, shallow depth of field. A completely unbranded, completely label-free 500 ml clear glass water bottle with a plain smooth unmarked cap, filled with pure crystal-clear cold water and covered in light cool condensation droplets, standing on a dark rustic wooden café table. Beside the bottle is a clear drinking glass tumbler filled with crisp pure cold water and subtle cool condensation droplets on the glass. In the softly blurred cozy board game café background, a subtle purple neon ambient light glow mixes with warm amber Edison-bulb and candlelight bokeh. Shot on a 50mm f/1.8 lens, crisp light refractions through the clear glass and pure water, moody cozy lighting. Strictly no labels, no embossed brand names, no text, no letters, no words, no numbers, no logos, no barcodes, no watermarks, and no human faces anywhere.
````

**Kabul kriterleri:**
- 10 içeceğin hepsinde görsel var.
- Panel klavyeyle açılıp kapanıyor.

**Sonuç notu:** Antigravity'nin görsel hakkı 12. görselde doldu; kalan ikisi (Sıcak Çikolata, Milkshake) aynı kurallarla başka bir hesapta üretildi. Test 20/20.

---

## İSTEM 26 · ProBiz Atölye: isim, sade tasarım, emojilerin kaldırılması
Parça: Web sitesi   Araç: Google Antigravity (Gemini) + Claude   Tarih: 25.12.2026 19:04   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
"AI Bardak Stüdyosu" sayfasının (website/bardak-studyosu.html) adı artık "ProBiz Atölye".
Sayfanın çalışan kodu (website/js/app.js) Tugay tarafından zaten güncellendi; app.js'e
DOKUNMA. Kod öğeleri id'leriyle bulduğu için id'ler korunduğu sürece öğeleri sayfada
taşıyabilirsin.

O — Amaç:
A) İsim değişikliği (yalnızca görünen metinler; href ve data-nav="mug-studio" aynen kalsın):
   - 11 sayfanın üst menüsünde ve alt menüsünde "🥤 AI Bardak" → "🥤 ProBiz Atölye".
     Üst menü 1280 px ve 1440 px genişlikte tek satırda kalmalı.
   - bardak-studyosu.html: <title> "ProBiz Atölye — Play ProBiz"; başlıktaki <h1>
     "ProBiz Atölye"; section'ın aria-label'ı "ProBiz Atölye".
   - index.html'deki "AI Bardak Stüdyosu" başlıkları/bant metni, hakkimizda.html'deki
     "AI Bardak Stüdyosu" ifadesi ve club.html'deki "AI Bardak" etiketi → "ProBiz Atölye";
     club.html'deki "☕ AI Bardaklarım" sekmesi → "Atölye Tasarımlarım".
B) bardak-studyosu.html sadeleştirme:
   1) Sayfanın ana içeriğindeki bütün küçük emojileri kaldır (adım başlıkları, evren
      kartlarındaki universe-icon'lar, yükleme kutusundaki 📸, kaydırıcı etiketleri,
      düğmeler, hazırlık bilgisi kutusu, sonuç kartı başlıkları). Gerekirse sade, ince
      çizgili SVG ikonlar kullanabilirsin ama emoji olmasın. Üst menü ve alt menüye
      bu maddede dokunma. Oyun evreni seçimi bölümü işleviyle birlikte KALSIN, yalnızca
      emojiler gitsin.
   2) Önizleme kartının başlığı: "🥤 Canlı Konik Karton Bardak Önizleme" yerine
      "Bardağınız böyle görünecek:".
   3) Önizleme kartında yalnızca bardak önizlemesi kalsın: sağ üstteki durum etiketini
      (id="canvasStatusTag") ve kaynak rozetini (id="universeSourceBadge") tamamen kaldır.
      Önizlemenin altındaki üç kontrolü (id="beforeAfterToggleBtn" karşılaştırma düğmesi,
      id="showSloganOnMug" slogan onay kutusu, id="downloadMugBtn" PNG indir düğmesi)
      sağ sütuna taşı: slogan kutusunu 3. adımdaki "Bardak Üstü Özel Yazı" alanının
      yanına/altına, karşılaştırma ve indirme düğmelerini en alttaki iki büyük düğmenin
      yanına. Bardak görseli sayfanın odak noktası olsun.
   4) "Hızlı Deneme Fotoğrafları" (id="demoPhotosRow") daha küçük olsun: üç fotoğraf
      aynı boyutta, aynı oranda (ör. kare ya da 4:3), küçük ve modern kartlar; sayfada
      gereğinden büyük yer kaplamasın.
   5) Düğmelerin içindeki id="transformBtnIcon" ve id="analyzeBtnIcon" span'leri
      kaldırılabilir; id="transformBtnText" ve id="analyzeBtnText" KALSIN.
C) KORU (id ve data-* aynen kalmalı): mugCanvas, beforeAfterToggleBtn, showSloganOnMug,
   downloadMugBtn, uploadDropzone, mugPhotoInput, clearPhotoBtn, demoPhotosRow (+ data-demo,
   data-src), gameUniverseGroup (+ data-universe), cupColorGroup (+ data-color),
   lidColorGroup (+ data-lid), printStyleGroup (+ data-style), mugCustomSloganInput,
   resetMugTransformBtn, mugRotateSlider/mugRotateVal, mugZoomSlider/mugZoomVal,
   mugPanXSlider/mugPanXVal, mugPanYSlider/mugPanYVal, studioAlert, transformUniverseBtn,
   transformBtnText, analyzeMugBtn, analyzeBtnText, aiResultCard, aiSourceBadge,
   aiPlaceholderState, aiResultContent, aiNoticeLine, resSlogan, resComment, resPlacement,
   resDrink, resPrep.

S — Biçim: Değişebilecek dosyalar: website içindeki 11 HTML dosyası ve
website/css/style.css. app.js'e ve başka dosyalara dokunma. Her sayfada tek <h1>.
390 px telefon genişliğinde taşma olmasın. Satır içi style="" özniteliklerini
dokunduğun yerlerde style.css'e taşıyabilirsin. Renkler tokens.css değişkenlerinden.

T — Üslup: Profesyonel bir ürün tasarım stüdyosu arayüzü gibi; sade, modern, mor marka
kimliğine uygun.

A — Kitle: Siteyi telefondan ve bilgisayardan açan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyaların listesi ve her biri için bir cümlelik açıklama.
Ayrıca doğrula: korunması gereken bütün id'ler yerinde mi, canvasStatusTag ve
universeSourceBadge kaldırıldı mı, bardak-studyosu.html ana içeriğinde emoji kaldı mı,
üst menü 1280 px'te tek satır mı?
````

**Claude tarafında yapılan ek iş:** Claude, Antigravity istemi verilmeden önce `js/app.js` dosyasını yeni düzene göre güncelledi.

**Kabul kriterleri:**
- Fotoğraf yükleme, evren seçimi, karşılaştırma ve PNG indirme çalışıyor.

**Sonuç notu:** İsteği özetleyen başka bir yapay zekâ "oyun evreni alanını kaldır" diye yanlış yorumlamıştı; asıl cümleye dönülerek yalnızca emojiler kaldırıldı. Test 26/26.

---

## İSTEM 26-R1 · ProBiz Atölye başlığına emoji ve ışık
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 23:33   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> yine bir görsel değişikliği isteyeceğim ufak bir istek  
> diğer sayfalarda örneğin menüde emoji ve ışıklar daha şık ama probiz atölye de öyle değil onun emojisini değiştir ve arkasına da ışık renk ekle falan güzelce uyarla onu  

### CO-STAR karşılığı

**C — Context (Bağlam):**
İstem 26'dan sonra Atölye'nin başlığında beyaz çizgi ikon ve zemine karışan mor ışık kaldı; diğer sayfaların başlıkları daha canlı.

**O — Objective (Amaç):**
Atölye başlığını Menü sayfasıyla aynı şıklığa getir: renkli emoji ve arkasına kendi ışık rengi.

**S — Style (Biçim):**
Mevcut `--hero-accent` değişkeni; yeni sınıf yok.

**T — Tone (Üslup):**
Görsel tutarlılığa bakan bir tasarımcı gibi.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`bardak-studyosu.html`, `css/style.css`.

**Kabul kriterleri:**
- Başlık, Menü sayfasının başlığıyla yan yana tutarlı.

**Sonuç notu:** Menüdeki 🥤 emojisi ve logodaki mavi (#38BDF8) kullanıldı.

---

## İSTEM 27 · Galeri: mozaik düzen
Parça: Web sitesi   Araç: Google Antigravity (Gemini)   Tarih: 25.12.2026 19:23   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
website/galeri.html sayfasında 12 görsellik bir galeri var (<ul class="gallery-grid"
id="galleryGrid">). Görsele tıklayınca açılan büyütme penceresi website/js/app.js
tarafından çalıştırılıyor; app.js'e DOKUNMA.

O — Amaç: Galeriyi daha gösterişli ve göz alıcı hâle getir.
1) Düzen: sıradan eşit ızgara yerine modern, dergi tarzı bir "bento / mozaik" düzen
   kur. Bazı görseller 2 sütun ya da 2 satır kaplayan büyük kutular olsun (ör. ilk
   görsel "Kafe atmosferi" en büyük kutu). Kutular arasında düzenli boşluk olsun.
   Görseller object-fit: cover ile kırpılsın, bozulmasın.
2) Hover ve odak efekti: üzerine gelince görsel hafifçe yakınlaşsın, alttan mor bir
   degrade ile başlık (gallery-caption) belirsin; klavyeyle odaklanınca da aynı şey
   olsun. Hareketler prefers-reduced-motion: reduce ayarında dursun.
3) Üstteki uyarı kutusunu (<p class="gallery-note">) kaldır. Onun yerine galerinin
   en altına, ortalanmış, küçük ve sönük renkli tek bir satır ekle (emoji yok):
   "Görseller yapay zekâ ile üretilmiş konsept görsellerdir."
4) "İçecek barı" görselinin alt metni limonata içeriyor; şöyle yap:
   "Bar tezgâhında karamelli ve böğürtlenli milkshake'ler".
5) KORU: id="galleryGrid", her öğedeki <button class="gallery-trigger"> ile onun
   data-gallery-index ve data-full öznitelikleri, içindeki .gallery-caption ve
   .gallery-zoom, sayfadaki büyütme penceresinin (galleryDialog, galleryDialogImg,
   galleryDialogTitle, galleryCounter, galleryPrev, galleryNext, galleryClose)
   id'leri. Görsellerin sırası ve sayısı (12) aynı kalsın.

S — Biçim: Yalnızca website/galeri.html ve website/css/style.css değişebilir.
style.css'te yalnızca galeri ile ilgili kurallar (.gallery-*) değişsin ya da eklensin.
Renkler tokens.css değişkenlerinden. Tek <h1>. 390 px telefon genişliğinde düzen tek
ya da iki sütuna insin ve taşmasın; 1440 px'te boş delik kalmasın.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; mor marka kimliğine uygun, şık.

A — Kitle: Siteyi telefondan ve bilgisayardan açan üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyalar ve kısa açıklama. Doğrula: gallery-note kaldırıldı
mı, alttaki küçük not eklendi mi, korunması gereken id ve data-* öznitelikleri yerinde
mi, 12 görsel duruyor mu?
````

**Claude tarafında yapılan ek iş:** Dış cephe ve iç mekân görsellerini Claude sayfaya yerleştirdi.

**Kabul kriterleri:**
- 1440, 1024 ve 390 px'te boşluk ve taşma yok.
- Büyütme penceresi çalışıyor.

**Sonuç notu:** Test 13/13. Ardından Claude, ekibin ürettiği dış cephe ve iç mekân görsellerini ekleyip ön izleme kalitesini yükseltti.

---

## İSTEM 28 · İletişim: "Bizi Bulun" kartı ve tanıtım videosu
Parça: Web sitesi / Görsel üretim   Araç: Google Antigravity (Gemini) + Claude   Tarih: 25.12.2026 19:43   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
website/iletisim.html'de çizilmiş (SVG) bir "Bandırma Konum Haritası" kartı
(<div class="glass-card map-card">) var. Gerçek bir harita olmadığı için yanıltıcı
duruyor. Kafe konsept bir proje olduğundan gerçek bir konum işareti de koymuyoruz.

O — Amaç:
1) map-card'ı ve içindeki SVG'yi tamamen kaldır. Yerine aynı yerde, şık bir
   "Bizi Bulun" kartı koy:
   - Başlık: "Bizi Bulun"
   - Adres: "Atatürk Caddesi No: 42/B, 17 Eylül Mahallesi, Bandırma / Balıkesir"
   - Kısa ulaşım notu: "Üniversite dolmuş hattına 2 dakika yürüme mesafesinde"
   - Çalışma saatleri: "Pazartesi – Cuma 11:00 – 23:30" ve
     "Cumartesi – Pazar 11:00 – 00:30" (bugünü vurgulamaya gerek yok)
   - İki düğme: "Yol tarifi al" → https://www.google.com/maps/search/?api=1&query=Band%C4%B1rma%2C+Bal%C4%B1kesir
     (target="_blank" rel="noopener") ve mevcut "Hemen Masa Ayırt" bağlantısı
     (href="rezervasyon.html" data-nav="reservation" aynen kalsın).
   - Görsel olarak: mor marka renklerinde hafif bir degrade ya da soyut, sade bir
     desen kullanabilirsin; sahte sokak/harita çizimi ve konum iğnesi OLMASIN.
2) Soldaki iletişim kartında "Telefon & E-posta" başlığını "E-posta" yap (kafenin
   telefonu yok). Sayfanın <meta name="description"> metnindeki "telefon" kelimesini
   çıkar.
3) Formlara ve form öğelerinin id/name/data-* değerlerine DOKUNMA.

S — Biçim: Yalnızca website/iletisim.html ve website/css/style.css değişebilir.
style.css'te kaldırılan harita stillerini (.map-card, .stylized-map) temizleyebilir,
yeni kart için kural ekleyebilirsin; başka bölümlere dokunma. Renkler tokens.css
değişkenlerinden. Tek <h1>. 390 px'te taşma olmasın.

T — Üslup: Deneyimli bir arayüz tasarımcısı gibi; sade, şık, mor marka kimliğine uygun.

A — Kitle: Kafeye gelmek isteyen üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyalar ve kısa açıklama. Doğrula: SVG harita kaldırıldı
mı, "Yol tarifi al" bağlantısı doğru mu, formlara dokunulmadı mı?
````

**Claude tarafında yapılan ek iş:** Karttaki 4 saniyelik kafe videosunu Claude ekledi (`js/efektler.js`, `assets/bizi-bulun.*`): bir kez oynar, dış cephe karesinde durur; 6,8 MB'tan 1,7 MB'a indirildi.

**Kabul kriterleri:**
- Video görünür olunca bir kez oynuyor, sonunda cephe karesinde duruyor.

**Sonuç notu:** Video 6,8 MB'tan 1,7 MB'a indirildi.

---

## İSTEM 29 · Club üye kartı ve VIP ifadelerinin kaldırılması
Parça: Web sitesi   Araç: Google Antigravity (Gemini) + Claude   Tarih: 25.12.2026 20:06   Etiket: [ORİJİNAL]

### Kullanılan istem (kelimesi kelimesine)

````text
C — Bağlam: Play ProBiz web sitesi. Önce AGENTS.md'yi tekrar oku ve kurallarına uy.
website/club.html sayfasında üyenin profil kartı var (<div class="vip-holo-card"
id="vipHoloCard">, "holografik VIP kart" olarak tasarlanmış). Kartın içeriğini ve
temasını website/js/app.js dolduruyor; app.js Tugay tarafından güncellendi, ona DOKUNMA.
Sitede artık "VIP" ifadesi kullanılmıyor; üyelik adı yalnızca "Play ProBiz Club".

O — Amaç: Profil kartını sade, profesyonel ve modern bir "Club üye kartı"na dönüştür
ve sayfadaki VIP / holografik ifadelerini temizle.
1) Kart tasarımı: gerçek bir üyelik/banka kartı oranında (yaklaşık 1.6:1), temiz
   tipografi, ince mor degrade, çok hafif bir parıltı (abartılı hologram, folyo ve
   yansıma efektleri olmasın; .vip-holo-foil ve .vip-holo-glare katmanlarını
   kaldırabilir ya da çok hafifletebilirsin). Kartın üzerinde: logo, seviye etiketi,
   avatar, "CLUB ÜYE KARTI" yazısı, kart kodu, favori oyun satırı, üye adı/e-posta/bio,
   Club puanı. Kartın yanında ya da altında üç küçük bilgi kutusu (puan kazanma
   yolları) şu an olduğu gibi kalsın ama daha düzenli dursun.
2) Temalar: app.js karta "vip-holo-card theme-XXX" sınıfını veriyor; mevcut
   theme-* sınıflarının hepsi yeni tasarımda da çalışsın (her tema kendi renk
   degradesini korusun). Sınıf adlarını DEĞİŞTİRME.
3) Metin temizliği (yalnızca club.html'de görünen metinler):
   - "DİJİTAL VIP ÜYE KARTI" → "CLUB ÜYE KARTI"
   - kart kodu yer tutucusu "PBZ-VIP-0000" → "PBZ-CLUB-0000"
   - "🎁 Kafe İçi VIP Ödüller & Kuponlar" → "Kafe İçi Club Ödülleri & Kuponlar"
   - "🎨 Holografik VIP Kart Teması" → "Kart Teması"
   - "💾 Profilimi ve VIP Kartımı Güncelle" → "Profilimi ve Kartımı Güncelle"
   - avatar seçeneğindeki title="VIP Taç" → title="Taç"
   - sayfanın en üstündeki HTML yorumundaki "VIP" ifadesi de gitsin.
   club.html'de "VIP" ya da "Holografik" kelimesi kalmasın (id ve sınıf adları hariç:
   vip... ile başlayan id ve sınıflar aynen KALSIN).
4) KORU (id'ler aynen kalmalı): vipHoloCard, vipTierChip, vipCardAvatar, vipCardCode,
   vipCardMetaLine, vipNicknameLine, vipMemberName, vipMemberEmail, vipMemberBio,
   vipPointsValue, vipTierProgressLabel, vipTierProgressPct, vipTierProgressFill,
   clubHistoryTabs (+ data-club-tab), clubTabRewards, vipRewardsStoreGrid,
   vipMyCouponsList, clubTabCustomize, profileCustomizeForm, ppEditorPreview,
   uploadPpBtn, clearPpBtn, ppFileInput, presetAvatarsRow (+ data-emoji), profFullName,
   profNickname, profFavGame, profBio, vipThemeSwatches (+ düğmelerin data-* değerleri),
   clubTabReservations, clubTabMugs, clubTabPoints, clubOpenInboxBtn, clubLogoutBtn.

S — Biçim: Yalnızca website/club.html ve website/css/style.css değişebilir.
style.css'te yalnızca Club sayfası ve kart ile ilgili kurallar (.vip-*, .club-*,
.tier-*, .theme-*) değişsin. Kartın içindeki satır içi style="" özniteliklerini
style.css'e taşıyabilirsin. Renkler tokens.css değişkenlerinden. Tek <h1>.
390 px telefon genişliğinde kart ekrana sığsın, taşma olmasın.

T — Üslup: Fintech/üyelik kartı tasarlayan deneyimli bir arayüz tasarımcısı gibi;
sade, şık, mor marka kimliğine uygun.

A — Kitle: Play ProBiz Club üyesi üniversite öğrencileri.

R — Çıktı: Değiştirdiğin dosyalar ve kısa açıklama. Doğrula: korunması gereken bütün
id'ler yerinde mi, club.html'de görünür metinlerde "VIP"/"Holografik" kaldı mı,
bütün theme-* sınıfları çalışıyor mu?
````

**Claude tarafında yapılan ek iş:** Diğer sayfalardaki, `js/app.js` içindeki ve asistanın bilgi dosyasındaki "VIP" ifadelerini Claude değiştirdi.

**Kabul kriterleri:**
- Eski üyelerin kartı da yeni biçimde görünüyor.
- Sitede ve asistanda "VIP" geçmiyor.

**Sonuç notu:** Ödül metinlerinde menüde olmayan içecekler geçtiği fark edilip düzeltildi. Asistan sunucu testleri 31/31.

---

## İSTEM 30 · Açılış animasyonu: kırılan kurabiye
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 17:55–18:07   Etiket: [YENİDEN YAZILDI]

**C — Context (Bağlam):**
Site açılışında markayı akılda bırakacak bir an yok.

**O — Objective (Amaç):**
Ana sayfada oturumda bir kez oynayan kısa bir açılış yap: kurabiye düşer, çatlar, ikiye ayrılır; logo ve "Oyun varsa, biz varız!" çıkar, kurabiyeler yağar.

**S — Style (Biçim):**
Ayrı bir dosyada, kütüphanesiz JavaScript ve SVG. En çok 3 saniye; Geç düğmesi, Esc ya da tıklamayla atlanabilsin; hareket azaltmada oynamasın.

**T — Tone (Üslup):**
Eğlenceli ama yormayan.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`js/efektler.js`, `index.html`.

**Kabul kriterleri:**
- Aynı oturumda ikinci kez oynamıyor.
- Bittiğinde sayfa tıklanabilir.

**Sonuç notu:** İlk sürümde "Zarlar hazır, masa ücreti yok" yazıyordu; ekibin isteğiyle slogan "Oyun varsa, biz varız!" oldu. Test 12/12.

---

## İSTEM 30-R1 · Giriş ve kayıttan sonra aynı animasyon
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 18:15   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Bu yaptığımız animasyonun aynısını giriş yap ekranından giriş yaptıktan hemen sonra da gelsin. Tek fark etrafta kurabiyelerin akmasına gerek yok […]  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Açılış animasyonu beğenildi; üye girişinden sonra da kullanılmak isteniyor.

**O — Objective (Amaç):**
Başarılı giriş ya da kayıttan sonra Club sayfasında aynı kurabiye kırılsın, yağmur olmasın, "Hoş geldin, Ad!" yazsın.

**S — Style (Biçim):**
`efektler.js` içindeki animasyon tekrar kullanılabilir hâle getirilsin.

**T — Tone (Üslup):**
Karşılayıcı ve kısa.

**A — Audience (Kitle):**
Club üyeleri.

**R — Response (Çıktı):**
`js/efektler.js`, `js/app.js`.

**Kabul kriterleri:**
- Yanlış şifrede ve sayfa yenilemede oynamıyor.

**Sonuç notu:** Test 13/13. İstek sesli mesajla verildi; yukarıda ilgili bölümü var.

---

## İSTEM 31 · Oyunlar: tıklayınca büyüyen oyun kartları
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 18:49   Etiket: [YENİDEN YAZILDI]

**C — Context (Bağlam):**
Oyunlar sayfasındaki kartlar yalnızca kısa bilgi veriyor.

**O — Objective (Amaç):**
Karta tıklayınca kart yerinde büyüsün; açıklama, 3 maddelik "Nasıl oynanır?", önerilen tatlı ve Kural Kurabiyesi bağlantısı açılsın. Aynı anda tek kart açık olsun.

**S — Style (Biçim):**
Mevcut kart yapısı; `aria-expanded` ve Esc desteği. Kurallar `oyun-kurallari.md` ile aynı olsun.

**T — Tone (Üslup):**
Oyunu masada anlatan bir arkadaş gibi.

**A — Audience (Kitle):**
Ne oynayacağına karar veremeyen gruplar.

**R — Response (Çıktı):**
`js/app.js`, `css/style.css`.

**Kabul kriterleri:**
- Filtre değişince ve klavyeyle de çalışıyor.

**Sonuç notu:** Entrika için doğrulanmış kural bulunamadığından uydurma adım yazılmadı, oyun kitapçığına yönlendirildi. Test 23/23.

---

## İSTEM 32 · Hakkımızda sayfası metinleri
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 19:22   Etiket: [YENİDEN YAZILDI]

**C — Context (Bağlam):**
Hakkımızda sayfasında eski "VIP" ve doğrulanamayan "50+ oyun" ifadeleri var.

**O — Objective (Amaç):**
VIP kutusunu Club ile değiştir, "50+" yerine "Zengin" yaz, hikâyede menüde olmayan ürünleri çıkar.

**S — Style (Biçim):**
Yalnızca metin; düzen aynı kalsın.

**T — Tone (Üslup):**
Samimi, abartısız.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`hakkimizda.html`, `index.html` ve giriş penceresi metinleri.

**Kabul kriterleri:**
- Sayfada menüde olmayan ürün geçmiyor.

**Sonuç notu:** Aynı ifadeler 11 sayfadaki giriş penceresinde de düzeltildi.

---

## İSTEM 33 · Kurucu kartları ve Kural Kurabiyesi düğmesi
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 20:35   Etiket: [YENİDEN YAZILDI]

**C — Context (Bağlam):**
Ekip, Antigravity'ye bir HTML taslağı hazırlattı: dönen kurucu yüzleri ve çevrilen oyuncu kartları. Taslağın kodu siteye uymuyor, fikri beğenildi.

**O — Objective (Amaç):**
Taslağın kodunu kullanmadan fikri siteye uyarla. Sol altta kurucuların yüzü sırayla dönen bir düğme olsun; açılan pencerede üç kart çevrilerek favori oyunu, tatlıyı ve istatistikleri göstersin. Kartlarda herkesin projedeki görevi yazsın. Asistan düğmesi "Kural Kurabiyesi" adını ve hareketli bir kurabiye karakterini alsın.

**S — Style (Biçim):**
Karakter görselleri değiştirilmeden kalitesi yükseltilsin. Klavye, Esc, odak dönüşü ve hareket azaltma desteklensin.

**T — Tone (Üslup):**
Oyun kartı havasında, eğlenceli.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`js/app.js`, `css/style.css`, `assets/kurucu-*.webp`.

**Kabul kriterleri:**
- Kartlar fare, dokunma ve klavyeyle çevriliyor.

**Sonuç notu:** Görseller 360 pikselden 1080 piksele süper çözünürlükle (EDSR) büyütüldü. Test 23/23.

---

## İSTEM 33-R1 · Şans Çarkı düğmesinin geri gelmesi
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 20:45   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Çark oraya gelsin. Oraya bir çark koyalım. Şans çarkımız orada bulunsun.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
İstem 33'te çark düğmesi kurucu düğmesiyle birleştirildi; çarkı bulmak zorlaştı.

**O — Objective (Amaç):**
Sol altta, kurucu düğmesinin üstüne Şans Çarkı'nı doğrudan açan ayrı bir düğme koy.

**S — Style (Biçim):**
Mevcut çark SVG'si.

**T — Tone (Üslup):**
Kısa ve net.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`js/app.js`, `css/style.css`.

**Kabul kriterleri:**
- İki düğme telefonda da üst üste binmiyor.

**Sonuç notu:** Test 8/8.

---

## İSTEM 33-R2 · Kurucu kartlarının telefonda düzgün çevrilmesi
Parça: Web sitesi   Araç: Claude   Tarih: 27.12.2026 20:09   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> bi hatayla karşılaştım web sitesine eklediğimiz kurucu kartları kısmını mobilden açtığımızda kartlar çevrilmesi gerekirken ayna görünümü alıyo arka kısım görünmüyo onu düzelt  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Kurucu kartları bilgisayarda doğru, telefonda ise ayna görüntüsü veriyor: arka yüz yerine ön yüz ters görünüyor.

**O — Objective (Amaç):**
Kart çevrildiğinde bütün telefonlarda arka yüz görünsün.

**S — Style (Biçim):**
Yalnızca CSS; tarayıcının `backface-visibility` desteğine bağlı kalma.

**T — Tone (Üslup):**
Hatanın nedenini açıklayan bir geliştirici gibi.

**A — Audience (Kitle):**
Siteyi telefondan açan herkes.

**R — Response (Çıktı):**
`css/style.css`.

**Kabul kriterleri:**
- 3B desteği kapatılmış taklit ortamda da arka yüz düzgün.
- Gerçek telefonda kontrol ekip tarafından yapılacak.

**Sonuç notu:** Yüzler artık kart tam yan döndüğü anda görünürlükle değişiyor.

---

## İSTEM 34 · Galeri: iki bölüm ve etkileşimli kafe krokisi
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 22:04   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Web sitemizin galeri kısmına yeni bir kısım ekleyeceğiz. Tatlıların insanlar oyun oynarken olan fotoğrafımız vesaire, içecekler, bunlar ayrı bir yerde duracak. Ben sana toplam yaklaşık 12 tane fotoğraf atacağım. Kafemiz diye, kafemizin işte görselleri diye, artık ismini sen bul. Yeni bir yer aç. Yani galeri kısmı 2 çeşit olsun. Bir tarafta bir tatlılar, oyunlar vesaire, işte kafenin içinden fotoğraflar. Diğer tarafta da kafemizin görselleri bulunsun. Ben sana görselleri atacağım. Yap kafana göre bir şeyler. Hadi bakalım. YARATICILIĞINI KONUŞTUR VE BENİ ŞAŞIRT  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Ekip, kafenin mekânını gösteren 12 yeni görsel hazırladı (dış cephe, iç mekân, kroki ve köşe köşe çekimler). Galeride tatlı, oyun ve mekân görselleri karışık duruyor.

**O — Objective (Amaç):**
Galeriyi iki sekmeye ayır: "Lezzet & Oyun Anları" ve "Mekânımız". Mekânımız'da krokinin üstünde numaralı duraklar olsun; tıklanan köşenin fotoğrafı ve açıklaması açılsın, istenirse duraklar kendiliğinden gezilsin.

**S — Style (Biçim):**
ARIA sekme yapısı, klavye desteği, `srcset` ile boyutlandırılmış WebP görseller.

**T — Tone (Üslup):**
Yaratıcı, ama kullanımı kendiliğinden anlaşılır.

**A — Audience (Kitle):**
Kafeyi gelmeden önce görmek isteyenler.

**R — Response (Çıktı):**
`galeri.html`, `js/app.js`, `css/style.css`, `assets/mekan-*.webp`.

**Kabul kriterleri:**
- 9 durak doğru fotoğrafı açıyor.
- 1440, 1024 ve 390 px'te taşma yok.

**Sonuç notu:** Test 32/32. İstek sesli mesajla verildi.

---

## İSTEM 35 · İçinde yürünebilen 3 boyutlu sanal tur
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 22:29   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> şuan eklediğin özellikler gayet güzel olmuş özellikle kroki ile etkileşimli bir şekilde ilerlenebiliyor oluşunu beğendim ama ben gerçekten bir sanal turun da olmasını istiyorum. sen eğer oraya SANAL TUR yazdıysan onun hakkını vermelisin. bu yaptığın eklemeler haricinde ekstra olarak gerçekten bir sanal tur kısmı oluşturmanı istiyorum  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Galerideki kroki turu beğenildi, ama fotoğraflar arasında geçiş yapıyor; gerçek bir sanal tur değil.

**O — Objective (Amaç):**
Krokideki yerleşime göre kafeyi 3 boyutlu modelle: kitaplık, neon duvar, atölye, vitrin, mağaza, lounge, balkon. Ziyaretçi içinde yürüyebilsin, masaların içinden geçemesin. 9 durakta bilgi kartı, rehberli tur, harita ve akşam/gündüz düğmesi olsun.

**S — Style (Biçim):**
three.js (MIT lisanslı, yalnızca bu turda iner); modeller ve dokular kodla üretilsin. Bilgisayarda klavye ve fare, telefonda ekran kolu. 3B desteklemeyen cihazda açıklama göster.

**T — Tone (Üslup):**
Oyun tasarımcısı gibi: keşfetmeyi ödüllendiren, kaybolmayı önleyen.

**A — Audience (Kitle):**
Kafeyi gelmeden önce gezmek isteyenler ve projeyi değerlendirenler.

**R — Response (Çıktı):**
`js/sanal-tur.js`, `js/vendor/three-tur.min.js`, `assets/tur-*.webp`, `css/style.css`.

**Kabul kriterleri:**
- 9 durağın hepsi birbirinden yürünerek ulaşılabilir.
- Telefonda arayüz öğeleri çakışmıyor.

**Sonuç notu:** İlk denemede puflar biçimsiz, gökyüzü fazla koyu çıktı ve bir lamba logoyu kapatıyordu; görüntüler incelenip düzeltildi. Test 24/24.

---

## İSTEM 35-R1 · Sanal turun ayrı sayfa olması, galeri sekmelerinin sırası
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 23:07   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> galeri kısmında kafemiz ve oyun kısmının yerleri değişsin  
> kafemiz solda yani ilk sırada olsun  
> sanal tur kısmıı galerinin içine girince açılan bir yer olarak değil de üst menüye galeri ve masa ayırt butonlarının arasına yeni bir buton olarak ekle  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Sanal tur galerinin içinde açılıyor; bulmak için iki adım gerekiyor.

**O — Objective (Amaç):**
Sanal turu üst menüde Galeri ile Masa Ayırt arasına ayrı bir sayfa olarak koy. Galeride Mekânımız ilk sekme olsun.

**S — Style (Biçim):**
Diğer sayfalarla aynı üst menü ve alt bilgi; eski bağlantı yeni sayfaya yönlensin.

**T — Tone (Üslup):**
Sade.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`sanal-tur.html` (12. sayfa), 12 sayfanın menüsü, `js/app.js`.

**Kabul kriterleri:**
- Menü 1181 px'te tek satır.
- Sayfa açılınca tur kendiliğinden başlıyor.

**Sonuç notu:** Test 25/25, galeri 35/35.

---

## İSTEM 36 · Ana sayfa slaydı ve arka planda akan kurabiyeler
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 23:26   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> şimdi ana sayfa için birkaç değişiklik daha yapmak istiyorum  
> ben sana istediklerimden bahsedeceğim hepsini tek seferde  
> sen bölünmesi gerekirse böl ve eğer mümkünse hepsini tek commitle yapalım  
> Öncelikle  
> sana ssini ilettiğim kısımda değişiklikler yapmak istiyorum arkada dönmesi için sana 4 tane fotoğraf ileticem bu fotolar sırayla bir slayt gösterisi gibi geçsin  
> slogan yerine zarlar hazır masa ücreti yok yazısı yerine "oyun varsa biz varız" yazsın  
> sloganın altında yazan yazı gitsin yazı olmasın  
>
> ve şimdi de tüm sayfalarda uygulaman için bir değişiklik isteyeceğim  
> sitemizin arka planı tek bir renk olmak yerine tıpkı açılış animasyonumuzdaki gibi arka tarafta sürekli bir akış şeklinde kurabiyeler aksın istiyorum siteye biraz daha canlı tasarım olarak ilgi çekici bir hava ekleyeceğini düşünüyorum  
>
> şimdilik değiştirmek istediklerim bunlar eğer tam olarak anlayamadığın veya çelişkili olan yerler varsa daha önce yaptığın gibi bana bir test sunarak soru sorarak da ilerleyebilirsin hadi bakalım yaratıclığını konuştur göreyim bakalım seni  
> (ekran görüntüsünü ve eklenmesi gereken 4 fotoğrafı da gönderdim sana)  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Ana sayfada tek bir sabit görsel var ve sitenin arka planı düz. Ekip, kurucuları kafede gösteren 4 görsel hazırladı.

**O — Objective (Amaç):**
Hero'da 4 görsel sırayla geçsin: kapıya geliş, içeri giriş, oyun, el sallama. Slogan "Oyun varsa, biz varız!" olsun, altındaki yazı kalksın. Bütün sayfaların arka planında kurabiyeler yavaşça aksın.

**S — Style (Biçim):**
Fotoğraf yazının üstüne binmesin; durdurma düğmesi olsun. Kurabiyeler metin sütununda soluk olsun, ziyaretçi akışı kapatabilsin; hareket azaltmada ikisi de dursun.

**T — Tone (Üslup):**
Canlı ama okumayı zorlaştırmayan.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`index.html`, `js/app.js`, `js/efektler.js`, `css/style.css`, `assets/slayt-*.webp`.

**Kabul kriterleri:**
- 4 kare sırayla dönüyor, geçişte kararma yok.
- 12 sayfada akış var, metinler okunuyor.

**Sonuç notu:** İlk denemede fare kartın üstündeyken yeni kareler görünmüyordu; düzeltildi. Test 25/25.

---

## İSTEM 36-R1 · Ana sayfadaki oyun kartlarının düzeltilmesi
Parça: Web sitesi   Araç: Claude   Tarih: 25.12.2026 23:30   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> şu kısımda entrikanın fotosu yarım onu düzeltir misin girişte kara tahtadaki yazılar çok da önemli değil uğraşma bunun için  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Ana sayfada Entrika kartının fotoğrafı kartın yalnızca yarısını kaplıyor.

**O — Objective (Amaç):**
Fotoğraf kartın tamamını doldursun.

**S — Style (Biçim):**
Yalnızca CSS.

**T — Tone (Üslup):**
Kısa.

**A — Audience (Kitle):**
Siteyi telefonundan ya da bilgisayarından açan, Bandırma'daki üniversite öğrencileri.

**R — Response (Çıktı):**
`css/style.css`.

**Kabul kriterleri:**
- 9 ekran genişliğinde üst üste binen ya da taşan kart yok.

**Sonuç notu:** Kontrol sırasında yandaki üç kartın birbirine bindiği ve telefonda Entrika kartının sıkıştığı görüldü; onlar da düzeltildi.

---

## İSTEM 37 · Bardak siparişi: siteden CRM'e, CRM'den kullanıcının bildirimine
Parça: Web sitesi / Back-end / Veritabanı / CRM   Araç: Claude   Tarih: 25.12.2026 23:54   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> şimdi hem crm i ilgilendiren hem de web sitesini ilgilendiren bir isteğim olacak bunu da yapmanı istiyorum ben yine sana dilim döndüğünce açıklayacağım sen anlayamadığın kısımları sorabilirsin veya uygun olan neyse yapabilirsin yaratıcılığını konuştur  
> açıklıyorum:  
> Bardak kutusu yollayamıyoruz!  
>
> Bardak siparişi alındığında crme onay gelsin.  
> Sipariş alındığında alındı iptalse iptal diye kullanıcının bildirim paneline bildirim düşsün.  
>
> crm sisteminde bardak hazırlandı, hazırlanamadı,iptal seçenekleri bulunsun.  
> Crmden seçilen seçenek de aynı tutarlılıkta kullanıcının bildirim paneline düşsün  
>
> Evren stili... olan buton "Tasarımı Gönder!" olarak değişsin.  
> O buton görseldeki diğer butonların alt kısmına geçsin.  
>
> O butona basıldığında crme düşsün Tasarım alındı diye gerisini yazdım zaten  

### CO-STAR karşılığı

**C — Context (Bağlam):**
ProBiz Atölye'de tasarlanan bardak yalnızca ziyaretçinin tarayıcısında kalıyor; kafeye sipariş olarak ulaşmıyor. Rezervasyonlar CRM'e düşüyor, bardaklar düşmüyor.

**O — Objective (Amaç):**
1. "Evren Stiliyle…" düğmesi "Tasarımı Gönder!" olsun ve diğer düğmelerin altına insin.
2. Basınca tasarım CRM'e "Tasarım alındı" diye düşsün, kullanıcının paneline "siparişin alındı" bildirimi gelsin.
3. CRM'de hazırlandı, hazırlanamadı ve iptal seçenekleri olsun.
4. CRM'de seçilen durum kullanıcının bildirim paneline aynen düşsün.

**S — Style (Biçim):**
Yeni bir ilişkisel tablo (`mug_orders`), satır düzeyi güvenlik, sunucuda doğrulama, KVKK onayı, spam koruması. Kullanıcı durumu yalnızca kendi siparişinin gizli anahtarıyla sorabilsin.

**T — Tone (Üslup):**
Uçtan uca düşünen bir full stack geliştirici gibi.

**A — Audience (Kitle):**
Bardağını tasarlayan ziyaretçi ve siparişi hazırlayan kafe ekibi.

**R — Response (Çıktı):**
`database/09_bardak_siparisleri.sql`, `api/mug-order.js`, `api/mug-status.js`, `crm/bardaklar.html`, `crm/src/bardaklar.js`, `bardak-studyosu.html`, `js/app.js`.

**Kabul kriterleri:**
- Siteden gönderilen tasarım CRM'de görseliyle görünüyor.
- CRM'deki her durum kullanıcının paneline aynı adla düşüyor.
- Ziyaretçi başkasının siparişini göremiyor; onaysız ya da görselsiz istek reddediliyor.

**Sonuç notu:** Uçtan uca test 34/34. Kapanan siparişlerin fotoğrafları 30 günden sonra gelen ilk siparişte siliniyor. SQL dosyası Supabase'de çalıştırıldı; canlı sitede durum sorma adresi yanıt veriyor.

---

## İSTEM 37-R1 · Sipariş ekranında bardak fiyatı
Parça: Web sitesi / Yapay zekâ uygulaması   Araç: Claude   Tarih: 27.12.2026 22:34   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> bi isteğim daha var  
> sitede bardak sipariş ekranında play probiz atölye bardağının fiyatı da olsun  
> bardak fiyatı 75tl olsun  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Bardak sipariş penceresi tasarımı ve iletişim bilgilerini gösteriyor, ancak bardağın fiyatı hiçbir yerde yazmıyor.

**O — Objective (Amaç):**
ProBiz Atölye bardağının fiyatını 75 ₺ olarak sipariş penceresinde göster; Kural Kurabiyesi de aynı fiyatı söylesin.

**S — Style (Biçim):**
Mevcut pencere tasarımı korunur; sitede ödeme alınmaz.

**T — Tone (Üslup):**
Kısa ve açık.

**A — Audience (Kitle):**
Bardak siparişi veren ziyaretçi.

**R — Response (Çıktı):**
`website/bardak-studyosu.html`, `website/css/style.css`, `ai-app/src/knowledge/playprobiz-bilgi.md`.

**Kabul kriterleri:**
- Fiyat gönder düğmesinin altında, sipariş penceresinde ve onay ekranında 75 ₺ görünüyor.
- 1440 ve 390 px'te taşma yok.

**Sonuç notu:** Fiyat, asistanın bilgi dosyasına da eklendi. Ödemenin kafede teslim alırken yapılacağı bilgisini Claude ekledi.

---

## İSTEM 38 · Teslim öncesi denetim ve kapanış
Parça: Bütünlük / Belgeler   Araç: Claude   Tarih: 27.12.2026   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Şu an için projemizle ilgili sana ilettiğim, yani hocanın bizle paylaştığı dosyalar içerisinde bizim puan alacağımız, yapmamız gereken kritik, zorunlu olduğumuz herhangi bir nokta kaldı mı?  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Görsel revizyon bitti. Ders yönergesindeki zorunlu maddelerle projenin son hâli karşılaştırılmalı.

**O — Objective (Amaç):**
Yönergedeki eksikleri bul ve gider: kitapçığa İstem 20 ve sonrasını ekle, README'yi, mimari belgesini, ER diyagramını ve ekran görüntülerini güncelle, hero'da telefona özel kadrajı geri getir.

**S — Style (Biçim):**
Belgeler Markdown; kitapçığın PDF'i aynı kaynaktan üretilsin.

**T — Tone (Üslup):**
Hocanın gözüyle bakan, eksik olanı açıkça söyleyen.

**A — Audience (Kitle):**
Ders hocası ve proje ekibi.

**R — Response (Çıktı):**
`docs/`, `README.md`, `AGENTS.md`, `database/er-diagram.png`, `index.html`, `assets/slayt-*-mobil.webp`.

**Kabul kriterleri:**
- 12 sayfanın hepsinde tek `h1` var; 390 ve 320 px'te taşma yok.
- Kitapçığın Markdown ve PDF hâli aynı içerikte.

**Sonuç notu:** Slayt eklenirken telefona özel kadrajın kaldırıldığı bu denetimde fark edildi; dört kare için ayrı mobil kesim hazırlandı.

---

## İSTEM 39 · CRM Zekâ: yönetici yapay zekâsı, canlı salon, tahmin, gece modu
Parça: CRM / Yapay zekâ uygulaması / Veritabanı   Araç: Claude   Tarih: 27.12.2026 20:34   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Anladığım kadarıyla projenin web sitesiyle ilgili yapmamız gerekenler tamamen bitti. Fakat benim ekleme yapmak istediğim CRM kısmı var. Şu an senden istediğim şey CRM panelimizi incele. Oraya daha fazla ne yenilik ekleyebiliriz? Birkaç grafik daha, belki birkaç analiz daha. Gece gündüz modu belki. Eksik bir şeyimiz var mı? Eğer eksik bir şey yoksa, şu an puan alacağımız kısımlar tamamsa, ben ekstra puan alabileceğimiz, fark yaratabileceğimiz birkaç yenilik, özellik eklemek istiyorum. Beni şaşırt. Onu diyecektim. Güzel şeyler yap. Göster kendini. Wow olalım. Wow olalım. Tamam.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Play ProBiz CRM'inde yönergedeki bütün modüller çalışıyor. Ancak sentetik satışlar 19.12.2026'da bitiyor; sonraki günlerde panel boş görünüyor. Yönergenin "fark yaratan" maddesi, yani yönetici asistanının CRM verisini okuyup yorumlaması henüz yok.

**O — Objective (Amaç):**
Önce CRM'i yönergeyle karşılaştır, eksiği gider. Sonra yöneticinin gerçek sorularını cevaplayan yenilikler ekle: (1) CRM verisini okuyan yönetici yapay zekâsı: günün brifingi, soru-cevap, segmente özel kampanya metni, mesaja yanıt taslağı; (2) günün rezervasyonlarını kafe planında saat saat gösteren ve masa atanabilen Canlı salon; (3) 14 günlük satış tahmini, aranacak müşteriler, birlikte satılan ürünler ve kanal değeri; (4) haftanın günleri ve rezervasyon sonuçları grafikleri; (5) gece/gündüz modu, Ctrl+K hızlı arama ve siteden gelen kayıtlar için canlı bildirim; (6) sentetik verinin her gün düne kadar tamamlanması.

**S — Style (Biçim):**
Mevcut sade HTML/CSS/JS yapısı ve renk değişkenleri; yeni çatı yok. Hesaplar veritabanında. Yapay zekâ anahtarı yalnızca sunucuda; istemler `ai-app/src/prompts/` içinde. Yapay zekâya ad, telefon, e-posta gitmesin; yazdığı rakamlar veriyle karşılaştırılsın.

**T — Tone (Üslup):**
Veriye sadık bir CRM analisti ve kıdemli bir ürün geliştirici gibi. Veride karşılığı olmayan özelliği ekleme.

**A — Audience (Kitle):**
Sabah paneli açan kafe yöneticisi ve projeyi değerlendiren hoca.

**R — Response (Çıktı):**
`database/10_crm_zeka.sql`, `api/yonetici.js`, `ai-app/src/prompts/yonetici-*.md`, `crm/salon.html`, `crm/tahmin.html`, `crm/src/` (zeka, brifing, salon, tahmin, tahmin-motoru, tema), `crm/css/crm.css`, belgeler.

**Kabul kriterleri:**
- Panel hangi gün açılırsa açılsın dünün satışını gösteriyor; gerçek kayıtlar değişmiyor.
- Brifingdeki ve 7 günlük tahmindeki rakamlar SQL ile elle hesaplananla aynı.
- Yapay zekânın uydurduğu bir rakam uyarı olarak gösteriliyor; yapay zekâ kapalıyken panel otomatik özetle çalışıyor.
- Yönetici olmayan hesap yeni fonksiyonları ve asistanı kullanamıyor.
- CRM'in 10 korumalı sayfası 320, 390 ve 1440 px'te taşmıyor.

**Sonuç notu:** Uçtan uca test 40/40 (yapay zekâ yanıtları testte taklit edildi). Tahmin için yedi yöntem geçmiş veride yarıştırıldı; en düşük hatayı veren seçildi. "Rezervasyona gelmeme riski" fikri, veride anlamlı bir örüntü bulunmadığı için bilerek eklenmedi. İlk denemede panelde büyük boşluklar kaldı ve asistan düğmesi tablo düğmelerini kapattı; ikisi de düzeltildi.

---

## İSTEM 39-R1 · Yönetici asistanının canlıda çalışması ve geliş sırasına göre sıralama
Parça: CRM / Back-end   Araç: Claude   Tarih: 27.12.2026 21:12   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> şimdi sana crm ile ilgili düzeltmeni veya değiştirmeni istediğim şeyleri sıralıyorum  
>
> 1. analist yapay zeka hiç çalışmıyo onu düzelt  
> 2. rezervasyonları veya talepleri görüntülediğim kısımlarda en son gelen talep veya rezervasyon en üstte görünsün yani gelen sıralamaya göre sıralamak istiyorum öyle bir sıralama filtresi ekle  

### CO-STAR karşılığı

**C — Context (Bağlam):**
İstem 39 canlıya alındı. Yönetici asistanı canlı sitede "Sunucu şu anda yanıt veremiyor" hatası veriyor. Rezervasyon ve mesaj listelerinde yeni gelen kayıt altta kalabiliyor.

**O — Objective (Amaç):**
Asistanın canlıdaki hatasının nedenini bul ve gider. Rezervasyon, mesaj ve bardak listelerine geliş sırasına göre sıralama filtresi ekle; varsayılan olarak son gelen kayıt en üstte olsun.

**S — Style (Biçim):**
Yeni veritabanı izni açmadan, mevcut satır düzeyi güvenlik kurallarıyla. Sıralama veritabanında yapılsın, seçim adres çubuğunda saklansın.

**T — Tone (Üslup):**
Önce hatayı yeniden üreten, sonra düzelten bir geliştirici gibi.

**A — Audience (Kitle):**
CRM'i kullanan kafe yöneticisi.

**R — Response (Çıktı):**
`api/yonetici.js`, `crm/rezervasyonlar.html`, `crm/mesajlar.html`, `crm/bardaklar.html`, `crm/index.html`, `crm/src/` içindeki ilgili dosyalar.

**Kabul kriterleri:**
- Canlıdaki hata test ortamında aynı mesajla üretildi; düzeltmeden sonra yönetici cevap alıyor, yönetici olmayan 403 alıyor.
- Son gelen rezervasyon ve mesaj en üstte; yeni kayıt, sayfa yenilenmeden listenin başına ekleniyor.

**Sonuç notu:** Neden: sunucu anahtarının `crm_admins` tablosunu okuma izni yoktu; test ortamında bu izin açık olduğu için hata önceden görülmedi. Yönetici kontrolü artık kişinin kendi oturumuyla yapılıyor. Sıralama testi 16/16, CRM Zekâ testi 40/40.

---

## İSTEM 40 · CRM kararlarının müşteriye e-postayla iletilmesi
Parça: CRM / Back-end / Veritabanı   Araç: Claude   Tarih: 27.12.2026 21:24   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Şimdi senden şunu yapmanı istiyorum. CRM sistemime bir rezervasyon, talep, herhangi bir şey düştüğü zaman ben onu cevapladığımda, onayladığımda, reddettiğimde veya iptal ettiğimde karşı tarafın mail adresine cevap, dönüt maili gitsin istiyorum. Oraya yazılan mail neyse o tarafımdan bir mail gönderilsin. Bunu yapabilir misin?  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Site formu müşteriye "size e-posta ile dönüş yapacağız" diyor, ancak CRM'de verilen karar yalnızca panelde kalıyor. Kullanılan Resend hesabı, doğrulanmış alan adı olmadığı için yalnızca hesap sahibine e-posta gönderebiliyor.

**O — Objective (Amaç):**
CRM'de bir rezervasyon onaylandığında, reddedildiğinde ya da iptal edildiğinde, bardak siparişinin durumu değiştiğinde ve bir mesaja yanıt yazıldığında müşterinin forma yazdığı adrese otomatik e-posta gönder. Giden e-postaları CRM'de göster.

**S — Style (Biçim):**
Gönderim sunucuda, ekibin Gmail hesabı ve uygulama şifresiyle; şifre yalnızca Vercel ortam değişkeninde. Alıcı adresi istekten değil veritabanından okunsun. E-posta marka renklerinde, telefonda da okunur olsun.

**T — Tone (Üslup):**
Müşteriyle samimi, kararı açıkça söyleyen bir kafe ekibi gibi.

**A — Audience (Kitle):**
Rezervasyon yapan ya da mesaj yazan müşteri ve kafe yöneticisi.

**R — Response (Çıktı):**
`api/bildir.js`, `api/_lib/musteri-eposta.js`, `api/_lib/yonetici.js`, `database/11_eposta.sql`, `crm/src/bildir.js` ve ilgili CRM sayfaları, kurulum belgesi.

**Kabul kriterleri:**
- Onay, ret, iptal, bardak durumu ve yanıt doğru adrese doğru metinle gidiyor.
- Aynı durum için ikinci e-posta atılmıyor; geri alma işleminde ve sentetik kayıtlarda e-posta gitmiyor.
- E-posta gönderilemezse kayıt yine kaydediliyor ve yönetici nedenini görüyor.
- Yönetici olmayan kişi e-posta gönderemiyor.

**Sonuç notu:** Uçtan uca test 23/23 (e-posta sunucusu testte taklit edildi). Aynı telefonla farklı e-posta yazan kişide müşteri kartındaki eski adresin kullanılacağı fark edildi; forma yazılan adres artık kayıtla birlikte saklanıyor.

---

## İSTEM 40-R1 · Son güvenlik denetimi ve kapanış
Parça: Bütünlük / Back-end   Araç: Claude   Tarih: 27.12.2026 22:00   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Her şey tamam. Eğer daha fazla yapacağımız bir şey kalmadıysa son adımları yapıp projeyi bitirelim. Hadi.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Bütün özellikler canlıda çalışıyor; onay e-postası gerçek adreslere ulaştı. Proje teslim edilmeden önce son kontrol gerekiyor.

**O — Objective (Amaç):**
Canlı siteyi, CRM'i, repoyu ve kitapçığı yönergeyle son kez karşılaştır; bulduğun açığı kapat ve belgeleri kapat.

**S — Style (Biçim):**
Yeni özellik ekleme; yalnızca güvenlik, doğruluk ve belge düzeltmesi.

**T — Tone (Üslup):**
Titiz bir denetçi gibi.

**A — Audience (Kitle):**
Ders hocası ve proje ekibi.

**R — Response (Çıktı):**
`api/bildir.js`, `api/_lib/yonetici.js`, `README.md`, kitapçık.

**Kabul kriterleri:**
- Herkese açık demo hesabı serbest metinli e-posta gönderemiyor; onay ve iptal e-postası çalışıyor.
- Repoda gizli anahtar yok; kitapçıkta tekrar eden istem yok.

**Sonuç notu:** Bulunan açık: demo hesabının şifresi README'de olduğu için bu hesapla giren herkes ekibin Gmail adresinden istediği metni gönderebilirdi. Demo hesabı hazır metinli durum e-postasıyla ve saatlik sınırla kısıtlandı.

---

## İSTEM 41 · Club üyeleri: üye kartı ve profil fotoğrafı CRM'de
Parça: Web sitesi / Back-end / Veritabanı / CRM   Araç: Claude   Tarih: 28.12.2026 01:55   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> crm panelinde müşteri kısmına bir yenilik eklemeni istiyorum. Bir müşteri siteye kayıt olduğunda onun profil kartını ve profil fotoğrafını görebileceğim ayrı bir panel istiyorum. Bu sadece yönetici profilinde bulunsun. CRM kısmına ekle. Yani web sitesinden benim sistemime üye olan herkesin hem profil fotoğrafını hem kartını görebileceğim bir ek sayfa istiyorum. Yap.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Site üyeliği yalnızca ziyaretçinin kendi tarayıcısında duruyor; kafe yöneticisi kimin üye olduğunu göremiyor.

**O — Objective (Amaç):**
CRM'e yalnızca yöneticinin göreceği bir "Club üyeleri" sayfası ekle; siteye üye olan herkesin profil fotoğrafı ve üye kartı görünsün.

**S — Style (Biçim):**
Şifre tarayıcıdan çıkmasın. Kart sitedekiyle aynı görünsün. Şifresi herkese açık olan demo hesabı üyeleri menüde de veritabanında da göremesin. Üyeye, bilgilerinin yöneticiye gideceği söylensin.

**T — Tone (Üslup):**
Kişisel veriye özen gösteren, sade bir yönetim ekranı.

**A — Audience (Kitle):**
Kafe yöneticisi.

**R — Response (Çıktı):**
`database/12_uyeler.sql`, `api/member.js`, `crm/uyeler.html`, `crm/src/uyeler.js`, `crm/src/core.js`, `website/js/app.js`.

**Kabul kriterleri:**
- Yeni üye, CRM sayfası yenilenmeden listeye düşüyor; profil değişince aynı kayıt güncelleniyor.
- İstekte şifre yok; sahte görsel ve bozuk anahtar reddediliyor.
- Demo hesabı menüde sayfayı görmüyor, veritabanından satır alamıyor.
- Bağlantı koparsa üyelik sonra gönderiliyor.

**Sonuç notu:** Uçtan uca test 22/22 (test ortamında). Daha önce üye olanlar bu bilgilendirmeyi görmediği için kendiliğinden gönderilmedi; profillerini kaydedince listeye düşüyorlar. Puan, üyenin tarayıcısından bildirildiği için bilgi amaçlıdır.

---

## İSTEM 42 · Güçlü şifre çubuğu ve bildirim çekmecesi
Parça: Web sitesi   Araç: Claude   Tarih: 28.12.2026 02:10   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Üyelik aşamasında birkaç oluşturmanı istiyorum. Kişi siteye üye olurken şifre yazacağı kısımda altta güçlü şifre oluşturabileceği bir bar, orada güçlü şifre kısmını görebilsin. Bir büyük harf, bir küçük harf, sayı gibi özel karakter bulundurma zorunluluğu bulunsun. Bu birincisi. İkinci eklemeni istediğim yenilik de şu. Kişi profilini oluşturduktan sonra bildirimleri görmek istediğinde okundu bildirimi veya bildirimlerin tümünü temizle gibi bildirim çekmecesini zenginleştirecek özellikleri de eklemeni istiyorum. Bunları yaptıktan sonra yine bana commit'i ver. Summary kısmında yazacağım şey oluştur.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Üyelikte 6 karakterli her şifre kabul ediliyor. Bildirimler tek tek açılır listeden seçiliyor; okundu yapma, silme ve temizleme yok.

**O — Objective (Amaç):**
Kayıt formuna şifre gücünü gösteren bir çubuk ekle ve büyük harf, küçük harf, sayı ve özel karakteri zorunlu yap. Bildirim penceresini okundu bilgisi, okunmamış filtresi, tek tek silme ve tümünü temizleme olan bir çekmeceye çevir.

**S — Style (Biçim):**
Mevcut mor tasarım korunur. Eski üyelerin girişi bozulmaz. Silinen bildirim geri alınabilsin.

**T — Tone (Üslup):**
Yol gösteren, azarlamayan.

**A — Audience (Kitle):**
Siteye üye olan ziyaretçi.

**R — Response (Çıktı):**
`website/js/app.js`, `website/css/style.css` ve 12 sayfanın üyelik ve bildirim pencereleri.

**Kabul kriterleri:**
- Beş kural (en az 8 karakter, büyük harf, küçük harf, sayı, özel karakter) tamamlanmadan üye olunamıyor.
- Önerilen şifre her denemede bütün kuralları sağlıyor.
- Tümünü okundu yap, tümünü temizle ve geri al çalışıyor; sayfa yenilenince korunuyor.
- 1280 ve 390 px'te taşma yok.

**Sonuç notu:** Tarayıcı testi 62/62. En az 8 karakter kuralını, "Güçlü şifre öner" düğmesini, şifreyi gösterme düğmesini ve geri alma özelliğini Claude ekledi. Şifre kuralı yalnızca yeni üyelikte uygulanır.

---

## İSTEM 42-R1 · Kuponlarda sepet düğmesi kaldırıldı, Canlı salon bugünle sınırlandı
Parça: Web sitesi / CRM   Araç: Claude   Tarih: 29.12.2026 00:41   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> Projeyle ilgili düzeltmemiz gereken 2 kısım var. Birincisi web sitesinde profilin kuponlar kısmında kazanılmış kuponlarda sepette uygula seçeneği diye bir seçenek var. Bu seçeneği kaldırman gerekiyor çünkü biz henüz bir sepet vesaire oluşturmadık. Bir sipariş sistemimiz yok. Ayrıca canlı salon kısmında bu CRM'de ileri tarihli veriler de gözüküyor. Bunları düzeltmeni istiyorum. Son düzenlemeleri yap, GitHub'a yükle. Bu işi bitirelim.  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Club kuponlarında "Sepette Uygula" düğmesi var ama sitede sepet yok. CRM'deki Canlı salon ileri tarihli rezervasyonları da gösteriyor.

**O — Objective (Amaç):**
Sepet düğmesini kaldır. Canlı salonda ileri tarihli kayıtlar görünmesin.

**S — Style (Biçim):**
Kuponun "Kasada Kullandım" düğmesi kalır. İleri tarihli rezervasyonlar silinmez; Rezervasyonlar sayfasında görünmeye devam eder.

**T — Tone (Üslup):**
Kısa ve açık.

**A — Audience (Kitle):**
Club üyesi ve kafe yöneticisi.

**R — Response (Çıktı):**
`website/js/app.js`, `crm/src/salon.js`.

**Kabul kriterleri:**
- Kuponlarda ve kupon bildiriminde sepet ifadesi yok.
- Canlı salonda bugünden sonrası seçilemiyor.
- Bugün açıldığında plan şimdiki saatten başlıyor.

**Sonuç notu:** Kupon bildirimindeki sepet cümlesi de değiştirildi: kod kasada gösteriliyor.

---

## İSTEM 43 · Teslim öncesi son kontrol ve demo gizliliği
Parça: Web sitesi / Veritabanı / Belgeler   Araç: Claude   Tarih: 31.12.2026 18:10   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> bugün projemizin teslim günü  
> projenin teslimiyle ilgili dersin hocası tarafından paylaşılmış bir classroom mesajı var  
> sana o mesajı olduğu gibi ileteceğim  
> senin yapman gereken şey şu:  
> bizim projemizin hali hazır mevcut durumunu tekrardan incele hocanın paylaştığı mesajla karşılaştır  
> eksik yaptığımız bir iş var mı senin şuan yapabileceğin şeyler neler benim ne yapmam gerekiyor hepsini bana adım adım planla roadmap olarak sun ve yapmamız gereken her şeyi yapıp bugün bu projeyi bitirelim artık  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Dersin hocasının teslim duyurusu geldi. Duyuru, README'de ve ZIP'te bulunması gerekenleri ve demo ortamında yalnızca sentetik veri olmasını istiyor.

**O — Objective (Amaç):**
Projeyi duyuruyla karşılaştır, eksikleri düzelt ve kalan adımları planla.

**S — Style (Biçim):**
Mevcut tasarım korunur. Gerçek kişisel veri demo hesabından görünmesin. ZIP, repodaki son sürümle aynı olsun.

**T — Tone (Üslup):**
Kısa ve açık.

**A — Audience (Kitle):**
Proje ekibi ve dersin hocası.

**R — Response (Çıktı):**
`website/index.html`, `website/css/style.css`, dört sayfanın menü işareti, `database/demo-gizlilik.sql`, `README.md`.

**Kabul kriterleri:**
- Ana sayfa girişinde tek cümlelik değer önerisi var.
- Bulunulan sayfa bütün sayfalarda işaretli.
- README'nin kurulum adımlarında bütün SQL dosyaları var.
- Gizleme betiği kayıt sayılarını değiştirmiyor.

**Sonuç notu:** README'deki kurulum listesinde `12_uyeler.sql` eksikti, eklendi. Gizleme betiği yerel test veritabanında denendi.

---

## İSTEM 44 · Tanıtım videosu
Parça: Belgeler / Bütün parçalar   Araç: Claude   Tarih: 31.12.2026 18:36   Etiket: [ORİJİNAL · CO-STAR DIŞI]

### Kullanılan istem (kelimesi kelimesine)

> videoyu yapmak istememiştim aslında ama şuan mecburen yapacağız gibi görünüyor  
> o yüzden sen video ile ilgili yapılması gereken neyse yapalım  

### CO-STAR karşılığı

**C — Context (Bağlam):**
Hocanın teslim duyurusunda 2–3 dakikalık tanıtım videosu README'de bulunması gerekenler arasında sayılıyor. Ekip önce video yapmamayı seçmişti.

**O — Objective (Amaç):**
Site → form → CRM → e-posta → asistan akışını gösteren 2–3 dakikalık bir tanıtım videosu hazırla ve README'ye ekle.

**S — Style (Biçim):**
Gerçek ekranlar, Türkçe yazılı anlatım, marka renkleri. Gerçek kişisel veri görünmesin.

**T — Tone (Üslup):**
Açık ve sade.

**A — Audience (Kitle):**
Dersin hocası.

**R — Response (Çıktı):**
`website/assets/tanitim-videosu.mp4` ve README'deki bağlantısı.

**Kabul kriterleri:**
- Süre 2–3 dakika arasında (2 dk 11 sn).
- Rezervasyonun CRM'e düştüğü ve e-postaların içeriği görünüyor.
- Asistanın bilmediği soruda uydurmadığı gösteriliyor.

**Sonuç notu:** Görüntüler projenin test kopyasında, kurgusal bilgilerle çekildi; asistanın yanıtları canlı siteden alındı. E-postalar gerçek bir posta kutusunda değil, sistemin ürettiği içerikle gösteriliyor. Video sessizdir.

---

## İstem metni kayıtlı olmayan görseller

Aşağıdaki görseller proje için yapay zekâ ile üretildi, ancak üretildikleri sohbetlere artık ulaşılamadığı için istem metinleri kayıtlı değil. Metin uydurmak yerine burada açıkça belirtiyoruz:

- Ana sayfanın ilk görseli, logo, içecek barı, ilk dört tatlı (Chimney Cake, Monopoly Pastası, UNO Cheesecake, Hogwarts Brownie), mağaza ürünleri ve bardak atölyesinin deneme fotoğrafları (vize dönemi)
- Sıcak Çikolata ve Orman Meyveli Milkshake görsellerinin yayındaki hâli
- Dış cephe, iç mekân, kroki ve köşe köşe mekân görselleri
- Ana sayfa slaydındaki dört fotoğraf
- Kurucu karakterleri ve kurucu kartlarının ilk HTML taslağı
- İletişim sayfasındaki kafe videosu
