# Kural Kurabiyesi 🍪 — Play ProBiz yapay zekâ asistanı

Final yönergesinin **3. parçası**. Play ProBiz'e özel bilgiyle çalışan, iki yerden açılan bir asistan:

- **Web sitesi:** Her sayfanın sağ altındaki **"🍪 Asistan"** düğmesi paneli açar; `kural-kurabiyesi.html` sayfasında asistan gömülüdür.
- **Masaüstü:** Windows'a kurulan **Kural Kurabiyesi** uygulaması (Electron), masaüstündeki kendi ikonundan açılır.
  İndir: https://github.com/Tugay-Olgun/playprobiz-ybs3159-final/releases/latest/download/Kural-Kurabiyesi-Kurulum.exe

İki arayüz de aynı kaynak koddan (`src/renderer/`) ve aynı sunucu fonksiyonundan (`/api/asistan`) beslenir.

## Üç LLM görevi

| Sekme | Görev | Çıktı | Sunucu doğrulaması |
|---|---|---|---|
| 💬 Soru sor | Soru yanıtlama + **sınıflandırma** (konu, yönlendirme, "biliniyor mu?") | `{cevap, biliniyor, konu, yonlendirme, odak_oyun}` | Bilinmeyen soruda iletişim bilgisi eklenir; geçersiz etiketler temizlenir |
| 🎲 Bana öner | Oyun + tatlı + içecek **önerisi** | `{oyun_slug, tatlilar[], icecekler[], …}` | Katalog dışı ürün/oyun atılır, kişi sayısına uymayan oyun değiştirilir, **fiyat ve toplam katalogdan hesaplanır** |
| 📅 Masa ayırt | Doğal dilden **bilgi çıkarma** (tarih, saat, kişi, oyun) | `{tur, tarih, saat, kisi, oyun, eksik[]}` | Geçmiş tarih, 90 gün sınırı, çalışma saatleri, kişi aralıkları kontrol edilir |

Rezervasyon taslağını kullanıcı onaylayınca (ad, telefon/e-posta ve KVKK onayı formdan, sohbetten değil) talep `/api/reservation` uç noktasına **`channel: "ai-asistan"`** ile gider ve **CRM'in Rezervasyonlar ekranına "AI asistan" kanalıyla düşer**.

## Bilgi kaynağı: uydurmama kuralı

Asistan işletme bilgisini modelin genel bilgisinden değil, şu dosyalardan alır (her istekte sistem istemine eklenir):

- `src/knowledge/playprobiz-bilgi.md`: adres, saatler, rezervasyon kuralları, Club, deneyimler, **bilmediklerimiz listesi** (alerjen, ödeme yöntemi, Wi-Fi…) ve marka dili
- `src/knowledge/katalog.json`: menü (22 ürün, kuruş cinsinden fiyat), 9 oyun, mağaza, Club ödülleri. Sitenin verisinden ve `database/02_katalog.sql`'den üretildi.
- `src/knowledge/oyun-kurallari.md`: oyun kuralı özetleri, resmî kural ve ev kuralı ayrımı

Bu dosyalarda olmayan bir soru gelince yanıt **"Bunu bilmiyorum"** ile başlar ve kullanıcı **+90 (266) 714 00 42 / Bize Ulaşın** formuna yönlendirilir. İstemler `src/prompts/` klasöründedir (`sistem-istemi.md`, `gorev-sohbet.md`, `gorev-oneri.md`, `gorev-rezervasyon.md`).

## Güvenlik

- **API anahtarı uygulamada ve GitHub'da yok.** `GEMINI_API_KEY` yalnızca Vercel ortam değişkenidir; masaüstü uygulaması da isteği Play ProBiz sunucusuna gönderir.
- Electron: `contextIsolation`, `sandbox`, `nodeIntegration: false`; arayüz yalnızca iki izinli uç noktaya (`/api/asistan`, `/api/reservation`) istek atabilir; pencere başka sayfaya gidemez.
- Sunucu: IP başına 10 dakikada 30 istek, mesaj başına 600 karakter, en fazla son 10 mesaj; model JSON şemasıyla yanıt verir ve çıktı sunucuda doğrulanır.
- Model: `gemini-3.5-flash-lite` (değiştirmek için `GEMINI_MODEL`); bulunamazsa `gemini-3.8-flash`.

## Klasör yapısı

```
ai-app/
├── main.js, preload.js        Electron ana süreç + dar köprü
├── package.json               electron-builder ayarları (NSIS kurulum, masaüstü kısayolu)
├── build/icon.ico, icon.png   uygulama ikonu
├── scripts/site-kopyala.mjs   Vercel derlemesinde arayüzü website/asistan/ altına kopyalar
└── src/
    ├── knowledge/             bilgi dosyaları
    ├── prompts/               sistem istemi + 3 görev istemi
    └── renderer/              arayüz (HTML/CSS/JS), site ve masaüstü ortak
api/asistan.js, api/_lib/gemini.js, api/_lib/bilgi.js   sunucu tarafı
.github/workflows/ai-app-windows.yml                    Windows kurulum dosyasını üretip Releases'e yükler
```

## Kurulum dosyası nasıl üretiliyor?

`ai-app/` klasörüne her push'ta GitHub Actions, Windows sunucusunda `electron-builder` çalıştırır ve `Kural-Kurabiyesi-Kurulum.exe` dosyasını **Releases** bölümüne yükler. Elle çalıştırmak için GitHub → Actions → "Kural Kurabiyesi · Windows kurulum dosyası" → **Run workflow**.

Yerelde denemek için (Node 22+): `cd ai-app && npm ci && npm start`.

## Ekran görüntüleri

| Masaüstü ikonu | Açık uygulama |
|---|---|
| _(eklenecek: `docs/ekran-goruntuleri/kural-kurabiyesi-ikon.png`)_ | _(eklenecek: `docs/ekran-goruntuleri/kural-kurabiyesi-uygulama.png`)_ |
