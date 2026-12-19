# Play ProBiz — CO-STAR Biçiminde Kitapçık İstem Arşivi

Bu belge, proje kitapçığında her özelliğin isteminin belgelenmesi amacıyla hazırlanmıştır.
- **Durum Etiketi — [ORİJİNAL KAYITLI]:** Bu oturumda doğrudan kullanılan orijinal istemin CO-STAR şablonuna özetlenmiş halidir (tam metinleri aynı klasördeki `01_`, `02_`, `03_`, `04_` dosyalarındadır).
- **Durum Etiketi — [YENİDEN YAPILANDIRILMIŞ CO-STAR TASLAĞI]:** Önceki sohbetlerde üretilmiş olup ham istem metni kaybolan ilk aşama bileşenleri için Claude ile kitapçığa eklenmek üzere yeniden yapılandırılmış CO-STAR taslaklarıdır.

---

## 1. Web Sitesi Temel Marka Mimarisi, Ana Sayfa & Kurumsal Yapı `[YENİDEN YAPILANDIRILMIŞ CO-STAR TASLAĞI]`
- **Context (Bağlam):** Bandırma'da üniversite öğrencilerine ve arkadaş gruplarına masa ücreti olmadan (0 ₺) kutu oyunu, oyun temalı konsept tatlılar ve kahve deneyimi sunan Play ProBiz kafesinin resmi web sitesi geliştiriliyor.
- **Objective (Amaç):** Neon mor ve sıcak amber tonlarında, tek sayfa geçişli (SPA), masaüstü/tablet/mobil uyumlu marka web sitesi iskeletini; Ana Sayfa, Oyunlar, Menü, AI Bardak Stüdyosu, Kural Kurabiyesi, Mağaza, Rezervasyon & Etkinlik, Biz Kimiz ve Play ProBiz Club sayfalarıyla birlikte kurmak.
- **Style (Stil):** Modern, koyu mor temalı, cam dokulu (glassmorphism), mikro animasyonlu ve sıradan şablonlardan uzak butik marka tasarımı.
- **Tone (Ton):** Samimi, genç, enerjik ve davetkâr Türkçe marka dili.
- **Audience (Hedef Kitle):** Bandırma'daki üniversite öğrencileri, kutu oyunu toplulukları ve arkadaş grupları.
- **Response (Çıktı):** Semantik HTML5, CSS3 tasarım sistemi değişkenleri, vanilla JavaScript sayfa yönlendirme ve erişilebilir responsive arayüz.

---

## 2. Kapsamlı Web Revizyonu (Header, Dinamik Ticker, Global Şans Çarkı, E-Ticaret Temizliği, Menü, Sticky Bardak, Mağaza) `[ORİJİNAL KAYITLI — Bkz. 01_web_revizyon_istemi_orijinal.md]`
- **Context:** Mevcut Play ProBiz web sitesi (`play_probiz_preview (4).html`) e-ticaret hissiyatından arındırılıp fiziksel kafeyi ve oyun kültürünü öne çıkaran premium bir marka deneyimine dönüştürülecek.
- **Objective:** Header'ı sadeleştirip yardımcı ikonları, "Ana Sayfa" ve "Biz Kimiz" linklerini kaldırmak ("Biz Kimiz"i footer'a taşımak); "Barista Hazır" yerine 4–5 sn'de değişen sıfır-CLS dinamik üst kutucuk yapmak; Şans Çarkı'nı sağ altta sürekli dönen global ikona ve modal deneyimine dönüştürmek; tüm sepet/checkout/online sipariş kodlarını kaldırmak; Menü'den "Tüm Menü" ve "Klasik Tatlılar"ı silip alt slogana yalnızca *"Tatlılar oyunun en güzel bahanesi 🎲"* yazmak; AI Bardak Stüdyosu'nu solda sabit (sticky) önizleme + sağda kayan seçenekler (mobilde üstte kompakt sabit önizleme) olacak şekilde yenilemek; "Store"u "Mağaza"ya çevirmek ve tüm form placeholder'larını standart Türkçe yönergelerle güncellemek.
- **Style:** Mevcut marka kimliği ve logosu korunarak yüksek kontrastlı, tutarlı tipografili, `prefers-reduced-motion` destekli premium arayüz.
- **Tone:** Net, akıcı, Türkçe yazım kurallarına tam uyumlu.
- **Audience:** Fiziksel kafeyi ziyaret etmeden önce menüyü, oyunları, bardak deneyimini ve rezervasyonu inceleyen misafirler.
- **Response:** Temizlenmiş `public/index.html`, `public/styles.css`, `public/app.js`, optimize WebP görseller ve test edilmiş responsive uygulama.

---

## 3. Kutu Oyunu & Konsept Tatlı Görsel Sanat Yönetimi `[ORİJİNAL KAYITLI — Bkz. 03_gorsel_uretim_istemleri_13_adet.md]`
- **Context:** Web sitesindeki oyun görsellerinin bir kısmı düşük çözünürlüklü (`144×107`, `251×110`) veya yer tutucu SVG, bazı tatlı görselleri ise kırpılmış düşük çözünürlüklüydü.
- **Objective:** 9 kutu oyununun tamamı (Paramanya, Monopoly, UNO, Catan, Tabu, Jenga, Dixit, Codenames, Scrabble) ve düşük çözünürlüklü konsept tatlılar için her oyunun ruhunu yansıtan özgün, yüksek çözünürlüklü ve tutarlı ışık-renk yönetiminde görseller üretip WebP formatında responsive boyutlandırmak.
- **Style:** Sinematik masaüstü ürün fotoğrafçılığı ve editöryal kafe yemek fotoğrafçılığı (koyu ahşap, sıcak amber ve mor kafe bokeh ışığı, yazısız ve filigransız).
- **Tone:** Premium, iştah açıcı, gizemli/stratejik/enerjik oyun atmosferine özel görsel dil.
- **Audience:** Web sitesinde oyun ve tatlı seçen kafe ziyaretçileri.
- **Response:** `1344×756` (16:9) oyun görselleri, `1152×864` (4:3) tatlı görselleri ve `-sm.webp` mobil varyantları.

---

## 4. Kural Kurabiyesi — Gerçek Yapay Zekâ Oyun Asistanı & Güvenli Sunucu `[ORİJİNAL KAYITLI — Bkz. 01_ ve 04_]`
- **Context:** Önceki "Kural Hocası" bölümü tek kartlı sabit bir formdu ve API anahtarını tarayıcıda saklıyordu.
- **Objective:** Özelliği site genelinde **Kural Kurabiyesi** adıyla yenilemek; çok turlu, bağlam koruyan modern bir sohbet arayüzü ve API anahtarını yalnızca sunucu ortam değişkeninden (`GEMINI_API_KEY` / `OPENAI_API_KEY`) okuyan, rate-limit korumalı, sahte yanıt üretmeyen güvenli backend uç noktası (`POST /api/kural-kurabiyesi`) geliştirmek.
- **Style:** Maskotlu sol bağlam paneli + sağda kullanıcı/asistan baloncuklu canlı sohbet penceresi.
- **Tone:** Samimi, eğlenceli, zeki, resmî kural ile ev kuralını net ayıran güvenilir oyun asistanı.
- **Audience:** Masa başında kural anlaşmazlığı yaşayan veya yeni oyun öğrenen kafe misafirleri.
- **Response:** `server.py` (REST API + rate limiter + sistem istemi) ve `public/app.js` sohbet modülü.

---

## 5. AI Karton Bardak Stüdyosu (3D Canvas Önizleme) `[YENİDEN YAPILANDIRILMIŞ CO-STAR TASLAĞI]`
- **Context:** Misafirlerin yalnızca fiziksel kafede hazırlanacak hatıra karton bardaklarını önceden deneyimleyebilmesi gerekiyor.
- **Objective:** Fotoğraf yükleme, 6 oyun evreni filtresi, bardak/kapak rengi, baskı stili, özel kavisli slogan ve 3D döndürme/yakınlaştırma/kaydırma özelliklerini gerçek zamanlı HTML5 Canvas üzerinde sunan ve PNG indirme imkânı veren interaktif bardak stüdyosu oluşturmak.
- **Style:** Masaüstünde solda sabit, mobilde üstte kompakt sabit önizleme ile canlı tasarım aracı deneyimi.
- **Tone:** Yaratıcı, keşif odaklı, "Yalnızca kafemize özel" vurgulu.
- **Audience:** Oyun gecesini hatıraya dönüştürmek isteyen kafe ziyaretçileri.
- **Response:** HTML5 Canvas konik karton bardak motoru, canlı kontrol paneli ve `/api/mug-analyze` entegrasyonu.

---

## 6. Masa & Topluluk Etkinlik Rezervasyonu + Play ProBiz Club VIP `[YENİDEN YAPILANDIRILMIŞ CO-STAR TASLAĞI]`
- **Context:** Arkadaş gruplarının ve Bandırma üniversite topluluklarının ücretsiz masa/etkinlik ayırtabilmesi ve sadakat puanı kazanabilmesi gerekiyor.
- **Objective:** Standart masa ve 15+ kişilik etkinlik rezervasyon formlarını (KVKK onaylı), anlık onay özetini ve PBKDF2 hash korumalı Play ProBiz Club VIP holografik dijital üye kartı ile profil kişiselleştirme ekranını geliştirmek.
- **Style:** Cam efektli form kartları, 3D eğimli holografik VIP kart ve temiz Türkçe doğrulama mesajları.
- **Tone:** Güven veren, pratik ve topluluk odaklı.
- **Audience:** Kafe müdavimleri ve üniversite öğrenci kulüpleri.
- **Response:** Doğrulamalı rezervasyon modülü, Club VIP profil ve ödül takip ekranı.

---

## 7. Müşteri Mobil Uygulaması + Canlı CRM & Operasyon Paneli (Sonraki Faz) `[ORİJİNAL KAYITLI — Bkz. 02_mobil_ve_crm_master_istemi_orijinal.md]`
- **Context:** Play ProBiz markasını tek şubeden çok şubeye (`branch_id`) ölçeklenebilen, sıfır sabit iş kurallı ve gerçek zamanlı senkronize iki parçalı bir dijital kafe platformuna dönüştürme planı.
- **Objective:** Müşteri Mobil Uygulaması (5 sekmeli alt bar: Ana Sayfa, Menü, Bardağa Baskı, Rezervasyon, Profil + marka logolu kırılan Şans Kurabiyesi) ile Rol Bazlı (Süper Admin, Şube Müdürü, Barista Tablet Modu) Canlı CRM & Operasyon Panelini ortak 14 tablolu veritabanı üzerinde gerçek zamanlı çalıştırmak.
- **Style:** E-ticaret/pazaryeri ve QR öğelerinden tamamen arındırılmış, Play ProBiz HTML referans tasarımına ve resmi logosuna ("PB" kısaltması olmadan) sadık butik tasarım.
- **Tone:** Operasyonel olarak net, müşteri tarafında sıcak ve oyunlaştırılmış.
- **Audience:** Kafe müşterileri, tezgah başındaki baristalar, şube müdürleri ve marka kurucuları.
- **Response:** Ortak veritabanı şeması, gerçek zamanlı API/WebSocket katmanı, mobil arayüz, CRM paneli ve uçtan uca demo verileri.
