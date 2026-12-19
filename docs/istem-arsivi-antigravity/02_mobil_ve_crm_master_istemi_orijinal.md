<!-- Kaynak: Bu oturumda kullanılan birebir orijinal kullanıcı istemi -->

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
