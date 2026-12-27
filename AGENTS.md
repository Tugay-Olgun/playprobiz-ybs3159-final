# Yapay zekâ ajanları için proje rehberi (Antigravity, Claude vb.)

> **Bu dosyayı her oturumun başında oku ve buradaki kurallara uy.** Bu proje canlıda çalışıyor ve ders kapsamında puanlanıyor. Görevin **yalnızca görsel iyileştirme** yapmaktır. Sistemin çalışan kısımlarını bozmamak her şeyden önemlidir.

## Proje nedir?

**Play ProBiz**, Bandırma'da üniversite öğrencilerine masa ücreti olmadan kutu oyunu ve oyun temalı konsept tatlılar sunan kurgusal bir kafe girişimidir (YBS3159 Üretici Yapay Zekâ dersi final projesi, Team ProBiz: Ayça Bekçi, Tugay Olgun, Buse Naz Yürek).

Proje üç parçadan oluşur ve **canlıda çalışır**:

| Parça | Klasör | Canlı adres |
|---|---|---|
| Web sitesi (12 ayrı HTML sayfası) | `website/` | https://playprobiz.vercel.app |
| CRM yönetici paneli (11 sayfa) | `crm/` | https://playprobiz-crm.vercel.app |
| Yapay zekâ asistanı "Kural Kurabiyesi" | `ai-app/` + `api/asistan.js` | sitedeki "Kural Kurabiyesi" düğmesi |
| Yönetici asistanı "Kurabiye Analist" | `api/yonetici.js` + `crm/src/zeka.js` | CRM'de "Analiste sor" |

Nasıl çalışır: Dosyalar GitHub'a gönderilince (push) **Vercel siteyi kendiliğinden yeniden yayınlar**. Formlar `api/` klasöründeki sunucu fonksiyonlarıyla **Supabase** veritabanına yazar ve e-posta gönderir. CRM aynı veritabanını okur. Asistan Google Gemini'yi sunucu üzerinden çağırır.

## ✅ Değiştirebileceğin dosyalar (görsel iyileştirme)

- `website/*.html`: sayfaların görsel yapısı, metinler, görseller, sınıf adları (aşağıdaki yasaklara uyarak)
- `website/css/style.css`: stiller
- `website/css/tokens.css`: renk, yazı tipi, boşluk değişkenleri. Renk ve yazı tipi değişiklikleri **buradan** yapılır; sayfalara sabit renk kodu yazma.
- `website/assets/`: yeni görseller (WebP tercih et; mobil için küçük `-sm.webp` sürümü ekle)
- `crm/*.html` ve `crm/css/crm.css`: CRM'in yalnızca görünümü

## ⛔ ASLA dokunma

- `api/`: sunucu fonksiyonları (formlar, asistan)
- `database/`: veritabanı şeması ve verisi
- `ai-app/`: asistanın bilgi dosyaları, istemleri, arayüzü ve masaüstü uygulaması
- `crm/src/`: CRM'in çalışan kodu (giriş, veri okuma ve yazma)
- `vercel.json`, `package.json`, `package-lock.json`, `.github/`, `.gitignore`
- `.env`, `.env.example` ve herhangi bir anahtar, şifre ya da token. **Koda asla anahtar yazma.**
- `website/js/app.js` içindeki **form gönderme, `fetch` ve asistan** kodları. Bu dosyada yalnızca açıkça görsel olan küçük şeyler değişebilir (ör. bir animasyon süresi). Emin değilsen dokunma, kullanıcıya sor.
- Formlardaki alanların `id` ve `name` değerleri, form ve düğme `id`'leri, `data-*` öznitelikleri. JavaScript bunlara bağlıdır; değişirse formlar çalışmaz.

## 📏 Uyulması zorunlu kurallar (ders yönergesi)

1. **Çok sayfalı yapı korunur.** Her sayfa ayrı bir `.html` dosyasıdır. Siteyi tek sayfaya (SPA) çevirme, sayfaları birleştirme, yeni bir framework (React vb.) ekleme.
2. Her sayfada **tek bir `<h1>`** olur.
3. **Erişilebilirlik bozulmaz:** görsellerde anlamlı `alt` metni, yeterli renk kontrastı, klavyeyle gezinme, `prefers-reduced-motion` desteği.
4. **Mobil uyum:** Her değişiklik 390 px genişlikte (telefon) de düzgün görünmeli.
5. Sayfa yapısı (ortak üst menü, alt bilgi) tüm sayfalarda tutarlı kalır.
6. Görseller yapay zekâyla üretildiyse bu kurgusal bir proje olduğu için sorun yok; ancak gerçek bir markanın logosunu ya da telifli bir karakteri kullanma.
7. **Tek seferde tek konu:** Büyük değişiklikleri parçalara böl. Her parçadan sonra hangi dosyaları değiştirdiğini listele.

## 🎲 Menü ve oyun verisi: değiştirme, haber ver

Oyun listesi, menü ürünleri ve fiyatlar **birden fazla yerde** birbirine bağlıdır: sitede (`website/js/app.js`), veritabanında (Supabase), CRM'de ve asistanın bilgi dosyalarında (`ai-app/src/knowledge/`). Yalnızca birini değiştirirsen site, CRM ve asistan birbirini tutmaz.

**Bu yüzden oyun ekleme, çıkarma, ürün ekleme ya da fiyat değiştirme işlerini yapma.** Kullanıcı böyle bir şey isterse, ona bunun "veri değişikliği" olduğunu ve Tugay'a iletilmesi gerektiğini söyle. Görsel değişiklik yaparken mevcut ürün adlarını, fiyatları ve oyun bilgilerini olduğu gibi koru.

## 🧪 Her değişiklikten sonra

1. Değiştirdiğin dosyaların listesini ve her değişikliğin bir cümlelik açıklamasını yaz.
2. Kullanıcıya kontrol etmesini hatırlat:
   - ilgili sayfayı bilgisayarda ve telefon genişliğinde açsın,
   - menü bağlantılarının çalıştığına baksın,
   - rezervasyon ya da iletişim sayfasını değiştirdiysen formun hâlâ göründüğünü ve düğmenin çalıştığını kontrol etsin.
3. Git işlemlerini (commit, push) kullanıcı GitHub Desktop'ta kendisi yapar; sen yapma.

## 📝 İstem kaydı

Ders, kullanılan **bütün istemlerin** CO-STAR biçiminde (Context, Objective, Style, Tone, Audience, Response) bir kitapçıkta (`docs/istem-kitapcigi.md`) kayıtlı olmasını istiyor. Bu dosyayı **sen düzenleme**. Kullanıcı istemlerini ayrıca not alıyor; sonradan kitapçığa eklenecek.

## Daha fazla bilgi

- Genel bakış: `README.md`
- Parçalar nasıl bağlı: `docs/mimari.md`
- CRM: `crm/README.md` · Asistan: `ai-app/README.md`
