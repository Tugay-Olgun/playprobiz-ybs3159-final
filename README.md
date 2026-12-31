<p align="center">
  <img src="website/assets/logo.webp" alt="Play ProBiz logosu" width="180">
</p>

# Play ProBiz — Board Game & Dessert Café

**Bandırma'da üniversite öğrencilerine masa ücreti olmadan kutu oyunu, oyun temalı konsept tatlılar ve yapay zekâ destekli bir kafe deneyimi sunan kurgusal bir girişim.**

YBS3159 Üretici Yapay Zekâ dersi final projesi · **Team ProBiz** (Ayça Bekçi, Tugay Olgun, Buse Naz Yürek)

---

## 1. Bağlantılar

| | Adres |
|---|---|
| 🌐 **Canlı site** | https://playprobiz.vercel.app |
| 📊 **CRM paneli** | https://playprobiz-crm.vercel.app (giriş bilgisi: [5. bölüm](#5-test-için-crm-giriş-bilgisi)) |
| 🎬 **Tanıtım videosu** | https://playprobiz.vercel.app/assets/tanitim-videosu.mp4 (2 dk 11 sn, yazılı anlatım) · repodaki dosya: [`website/assets/tanitim-videosu.mp4`](website/assets/tanitim-videosu.mp4) |
| 🍪 **Yapay zekâ asistanı** | Sitedeki her sayfanın sağ altında **"Kural Kurabiyesi"** düğmesi · ayrı sayfa: https://playprobiz.vercel.app/kural-kurabiyesi.html |
| 💻 **Asistanı masaüstüne kur** | Chrome / Edge / Brave ile https://playprobiz.vercel.app/asistan/index.html?yukle=1 → **📲 Yükle** *(önerilen)* · Windows kurulum dosyası (Electron): [Kural-Kurabiyesi-Kurulum.exe](https://github.com/Tugay-Olgun/playprobiz-ybs3159-final/releases/latest/download/Kural-Kurabiyesi-Kurulum.exe) |

## 2. Ekran görüntüleri

**Ana sayfa:** masaüstü ve mobil (390 px)

| Masaüstü | Mobil |
|---|---|
| <img src="docs/ekran-goruntuleri/ana-sayfa-masaustu.jpg" alt="Ana sayfa, masaüstü" width="620"> | <img src="docs/ekran-goruntuleri/ana-sayfa-mobil.jpg" alt="Ana sayfa, mobil" width="230"> |

**CRM paneli:** yönetici paneli, rezervasyonlar (siteden ve asistandan gelen kayıtlar "Gerçek" rozetiyle sentetik kayıtlardan ayrılıyor) ve RFM analizi

| Yönetici paneli | Rezervasyonlar | Analitik (RFM) |
|---|---|---|
| ![CRM yönetici paneli](docs/ekran-goruntuleri/crm-yonetici-paneli.png) | ![CRM rezervasyonlar](docs/ekran-goruntuleri/crm-rezervasyonlar.png) | ![CRM analitik](docs/ekran-goruntuleri/crm-analitik.png) |

**Bardak siparişi:** ProBiz Atölye'de tasarlanan bardak CRM'e düşer; CRM'de seçilen durum kullanıcının bildirim paneline gider

| CRM · Bardak siparişleri | 3 boyutlu sanal tur |
|---|---|
| ![CRM bardak siparişleri](docs/ekran-goruntuleri/crm-bardak-siparisleri.png) | ![3B sanal tur](docs/ekran-goruntuleri/sanal-tur.jpg) |

**CRM Zekâ:** yönetici yapay zekâsı, canlı salon planı ve satış tahmini

| Kurabiye Analist: canlı sistemde günün brifingi | Canlı salon (gece modu) | Tahmin ve fırsatlar |
|---|---|---|
| ![Yapay zekânın CRM verisinden yazdığı günün brifingi](docs/ekran-goruntuleri/crm-analist.jpg) | ![Rezervasyonlar kafe planında](docs/ekran-goruntuleri/crm-canli-salon.png) | ![14 günlük satış tahmini ve arama listesi](docs/ekran-goruntuleri/crm-tahmin.png) |

**Yapay zekâ uygulaması "Kural Kurabiyesi":** masaüstünde kendi ikonuyla, kendi penceresinde

| Masaüstü ikonu | Açık uygulama |
|---|---|
| ![Masaüstündeki Kural Kurabiyesi ikonu](docs/ekran-goruntuleri/kural-kurabiyesi-masaustu-ikon.png) | ![Kural Kurabiyesi uygulaması](docs/ekran-goruntuleri/kural-kurabiyesi-uygulama.png) |

## 3. Proje parçaları ve klasör yapısı

```
playprobiz-ybs3159-final/
├── website/            PARÇA 1 · Front-end: 12 ayrı HTML sayfası, tek token dosyası (css/tokens.css)
├── api/                PARÇA 1 · Back-end: Vercel sunucu fonksiyonları
│   ├── reservation.js      rezervasyon formu → Supabase + ekibe e-posta
│   ├── contact.js          Bize Ulaşın formu → Supabase + ekibe e-posta
│   ├── mug-order.js        bardak tasarımı → Supabase (CRM: "Tasarım alındı") + ekibe e-posta
│   ├── member.js           Club üyeliği ve profil fotoğrafı → CRM "Club üyeleri" sayfası
│   ├── mug-status.js       kullanıcının bardağının durumu → bildirim paneli
│   ├── yonetici.js         Kurabiye Analist: CRM verisini okuyup yorumlayan yönetici asistanı (Gemini)
│   ├── bildir.js           CRM'deki onay, iptal ve yanıtı müşteriye e-postayla gönderir (Gmail)
│   └── asistan.js          yapay zekâ asistanı (Gemini) → bilgi dosyası + sunucuda doğrulama
├── database/           Ortak veritabanı (Supabase / PostgreSQL)
│   ├── 01_schema.sql … 12_uyeler.sql     tablolar, ilişkiler, RLS, CRM görünümleri, bardak siparişleri, tahmin, özet, e-posta kaydı, Club üyeleri
│   └── seed/03_sentetik_veri.sql            sabit seed'li sentetik veri
├── crm/                PARÇA 2 · CRM paneli (12 sayfa, ayrı Vercel projesi)
├── ai-app/             PARÇA 3 · Yapay zekâ uygulaması "Kural Kurabiyesi"
│   ├── src/knowledge/      start-up bilgi dosyası (menü, fiyatlar, saatler, kurallar, SSS)
│   ├── src/prompts/        sistem istemi ve görev istemleri
│   ├── src/renderer/       arayüz (site paneli, PWA ve masaüstü ortak)
│   └── main.js, preload.js Electron masaüstü uygulaması
├── docs/               Belgeler
│   ├── istem-kitapcigi.md  bütün CO-STAR istemleri, sırasıyla (İstem 01–44) + PDF hâli
│   ├── kpi-tanimlari.md    her metriğin tanımı ve formülü
│   ├── mimari.md           parçalar birbirine nasıl bağlı?
│   ├── er-diyagrami.md     varlık-ilişki diyagramı
│   └── ekran-goruntuleri/  README'deki görseller
├── backend/legacy-python/  vize dönemindeki Antigravity sunucusu (arşiv, karşılaştırma için)
├── mobil-prototip/         tek dosyalık mobil uygulama prototipi
├── .github/workflows/      Windows kurulum dosyasını üreten GitHub Actions iş akışı
├── .env.example            gizli değişkenlerin BOŞ şablonu (gerçek .env repoda yok)
└── vercel.json             web sitesi yayın ayarları
```

Ayrıntılar: [`docs/mimari.md`](docs/mimari.md) · [`crm/README.md`](crm/README.md) · [`ai-app/README.md`](ai-app/README.md) · [`database/README.md`](database/README.md)

**Bir kayıt nasıl akıyor?** Sitede ya da asistanda yapılan rezervasyon → `/api/reservation` → Supabase'e "gerçek" kayıt olarak yazılır ve ekibe e-posta gider → CRM sayfası yenilenince kayıt **Beklemede** olarak görünür ve onaylanabilir.

**Müşteriye dönüş:** CRM'de onay, ret, iptal ya da yanıt → `/api/bildir` → müşterinin forma yazdığı adrese ekibin Gmail hesabından e-posta → gönderim kaydı CRM'de. Sentetik kayıtlara e-posta gitmez.

**Yönetici asistanı:** CRM'deki **Kurabiye Analist** → `/api/yonetici` → oturum ve yönetici kontrolü → veritabanındaki özet (ad, telefon, e-posta olmadan) → Gemini → yazdığı her rakam veriyle karşılaştırılarak panele döner.

**Bardak siparişi:** ProBiz Atölye'de **Tasarımı Gönder!** → `/api/mug-order` → CRM'de **Tasarım alındı** → yöneticinin seçtiği durum (hazırlandı, hazırlanamadı, iptal) sitede kullanıcının bildirim paneline düşer.

**Club üyeliği:** Sitede üye olunca ya da profil kaydedilince → `/api/member` → CRM'deki **Club üyeleri** sayfasında üye kartı ve profil fotoğrafı. Şifre gönderilmez. Kişisel fotoğraf içerdiği için bu sayfa demo hesabında görünmez; yalnızca ekip yöneticisi görür.

## 4. Kullanılan teknolojiler ve neden seçildikleri

| Teknoloji | Ne için? | Neden? |
|---|---|---|
| HTML, CSS, JavaScript (framework'süz) | Web sitesi, CRM, asistan arayüzü | Yönerge her sayfanın ayrı bir dosya olmasını istiyor; framework'e gerek kalmadan site hızlı ve sade kaldı. |
| Vercel (+ sunucusuz fonksiyonlar) | Siteyi, CRM'i ve API'yi yayınlamak | Ücretsiz; GitHub'a her push'ta otomatik yayınlıyor, API anahtarlarını kodda değil ortam değişkeninde tutuyor. |
| Supabase (PostgreSQL + Auth + RLS) | Ortak veritabanı ve CRM girişi | Site, CRM ve asistan aynı veritabanını kullanıyor; satır düzeyi güvenlik sayesinde CRM verisini yalnızca giriş yapmış yönetici görüyor. |
| Resend | Form e-postaları | Ücretsiz planı ve basit API'siyle "Bize Ulaşın" ve rezervasyon bildirimlerini ekibin posta kutusuna düşürüyor. |
| Gmail + nodemailer | Müşteriye dönüş e-postaları | Resend alan adı doğrulamadan müşteriye gönderemiyor; Gmail uygulama şifresiyle ücretsiz gönderilebiliyor. |
| Google Gemini API | Yapay zekâ asistanı | Ücretsiz katmanı var ve yanıtı JSON şemasıyla verebiliyor; böylece fiyatları ve rezervasyon bilgilerini sunucuda doğrulayabiliyoruz. |
| PWA + Electron | Asistanı masaüstüne kurmak | PWA, Windows'un imzasız uygulama engeline takılmadan kendi ikonuyla kuruluyor; Electron sürümü klasik bir Windows kurulum dosyası sunuyor. |
| three.js (MIT) | 3 boyutlu sanal tur | Kafeyi tarayıcıda, ek kurulum olmadan gezdirebiliyor; yalnızca Sanal Tur sayfasında iniyor. |
| GitHub Actions | Windows kurulum dosyasını üretmek | Ekipte derleme aracı kurmaya gerek kalmadan kurulum dosyası her değişiklikte GitHub'ın Windows sunucusunda aynı biçimde üretiliyor. |
| Claude (Anthropic) | Kodun ve belgelerin yazılması | Final aşamasındaki kodu CO-STAR istemleriyle Claude'a yazdırdık (İstem 08–19 ve 30–44); vize aşamasında (İstem 01–07) ve görsel revizyonda (İstem 20–29) Google Antigravity de kullandık. |

## 5. Test için CRM giriş bilgisi

Bu hesap **yalnızca bu proje için oluşturulmuş bir demo hesabıdır**; ekip üyelerinin gerçek şifreleri değildir.

| | |
|---|---|
| Adres | https://playprobiz-crm.vercel.app |
| E-posta | `demo@playprobiz.com` |
| Şifre | `ProBiz-Demo-2026` |

Önerilen deneme: sitede ya da asistanda bir rezervasyon yapın → CRM'de **Rezervasyonlar** sayfasını yenileyin → kayıt "Gerçek" rozetiyle listede görünür → **Onayla**'ya basın; onay kalıcıdır ve formda yazdığınız adrese onay e-postası gelir (Spam klasörüne de bakın). Ardından **Analiste sor**'dan "Dün nasıl geçti?" diye sorun.

Demo hesabının şifresi herkese açık olduğu için bu hesapla mesajlara serbest metinli yanıt gönderilemez ve ret/iptal açıklaması e-postaya eklenmez. Bu özellikler ekip hesabında çalışır.

> CRM'deki müşterilerin çoğu sentetiktir ("Müşteri 0001" gibi, "Sentetik" rozetiyle). Gerçek kişilere ait veri kullanılmamıştır; "Gerçek" rozetli kayıtlar ekibin deneme kayıtlarıdır; adları, telefonları, e-postaları ve mesajları gizlenmiştir (`database/demo-gizlilik.sql`).
>
> ⚠️ Demo hesabının şifresi herkese açıktır. Siteyi denerken gerçek ad ya da telefon yazmayın; yazdığınız e-posta adresi de bu hesapla girenlere görünür.

## 6. Projeyi bilgisayarda çalıştırma

Gerekenler: [Node.js 24](https://nodejs.org) ve ücretsiz [Supabase](https://supabase.com), [Vercel](https://vercel.com), [Resend](https://resend.com), [Google AI Studio](https://aistudio.google.com/apikey) hesapları.

1. **Repoyu indirin:** GitHub'da **Code → Open with GitHub Desktop** (ya da `git clone https://github.com/Tugay-Olgun/playprobiz-ybs3159-final.git`).
2. **Veritabanını kurun:** Supabase'de yeni bir proje açın. **SQL Editor**'da `database/` klasöründeki dosyaları sırayla çalıştırın: `01_schema.sql`, `02_katalog.sql`, `seed/03_sentetik_veri.sql`, `04_crm_analitik.sql`, `05_crm_ekranlar.sql`, `06_crm_musteri.sql`, `07_performans.sql`, `08_menu_oyun_guncelleme.sql`, `09_bardak_siparisleri.sql`, `10_crm_zeka.sql`, `11_eposta.sql`, `12_uyeler.sql`. Yönetici hesabı açma adımları: [`database/README.md`](database/README.md).
3. **Gizli bilgileri ekleyin:** `.env.example` dosyasının bir kopyasını `.env` adıyla oluşturun ve değerleri doldurun (Supabase URL ve secret key, Resend anahtarı, ekip e-postası, Gemini anahtarı). `.env` GitHub'a **yüklenmez**.
4. **Paketleri kurun:** Proje klasöründe terminal açıp `npm install` yazın.
5. **Asistan arayüzünü siteye kopyalayın:** `node ai-app/scripts/site-kopyala.mjs` (Vercel bunu yayında kendisi yapar).
6. **Siteyi ve API'yi başlatın:** `npx vercel dev` → tarayıcıda http://localhost:3000 adresini açın.
7. **CRM'i başlatın:** `crm/src/config.js` dosyasına kendi Supabase Project URL'nizi ve publishable anahtarınızı yazın, sonra `npx serve crm` komutunun verdiği adresi açıp yönetici hesabıyla girin.
8. **Masaüstü uygulaması (isteğe bağlı):** `cd ai-app` → `npm ci` → `npm start`. Uygulama, yanıtlar için canlı sitedeki `/api/asistan` adresine bağlanır.

Canlı yayın kurulumu adım adım: [`docs/kurulum-vercel-resend.md`](docs/kurulum-vercel-resend.md).

## 7. Ekip ve iş bölümü

| Üye | Rol | Projede yaptıkları |
|---|---|---|
| **Ayça Bekçi** | Kurucu ortak · Menü, Etkinlik & Topluluk | Genel görsel iyileştirmeler; yapay zekâ araçlarına verilen istemlerin (CO-STAR) hazırlanması |
| **Tugay Olgun** | Kurucu ortak · Operasyon & Teknoloji | Teknik altyapı: veritabanı (Supabase), CRM paneli, sunucu fonksiyonları, yapay zekâ asistanının yayını, GitHub ve Vercel kurulumu |
| **Buse Naz Yürek** | Kurucu ortak · Marka & Deneyim Tasarımı | Web sitesinin arayüzü ve genel tasarımı |

Bütün istemler (İstem 01–44, CO-STAR), sonuç notları ve canlı test sonuçları: [`docs/istem-kitapcigi.md`](docs/istem-kitapcigi.md) · PDF hâli: [`docs/istem-kitapcigi.pdf`](docs/istem-kitapcigi.pdf)

---

_Not: Projedeki işletme, müşteri kayıtları ve görseller kurgusaldır. Yapay zekâ ile üretilen mekân ve ürün görselleri konsept görsellerdir._
