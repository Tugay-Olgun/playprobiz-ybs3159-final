<!-- Kaynak: Bu oturumda kullanılan birebir orijinal kullanıcı istemi -->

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
