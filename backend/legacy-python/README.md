# Eski Python Sunucusu (Antigravity sürümü)

Bu klasör, projenin ilk aşamasında **Google Antigravity (Gemini)** ile üretilen sunucu kodunu olduğu gibi saklar.

- `server.py` — Python 3.12 standart kütüphanesiyle yazılmış sunucu. `/api/health`, `/api/kural-kurabiyesi`, `/api/mug-analyze`, `/api/wheel/spin` uç noktalarını ve `website/` klasörünü sunar.
- `API_SOZLESMESI.md` — Bu uç noktaların giriş/çıkış JSON şeması.
- `build_standalone.py`, `assets_manifest.json` — Antigravity'nin tek dosyalık önizleme üretmek için kullandığı yardımcı dosyalar (içindeki dosya yolları Antigravity ortamına aittir).

**Repoya alınırken yapılan tek değişiklik:** `server.py` içindeki `PUBLIC_DIR` yolu, yeni klasör düzenine uyması için `website/` klasörünü gösterecek şekilde güncellendi.

**Plan:** Bu uç noktalar, Supabase ve Resend ile birlikte çalışacak Vercel sunucusuz fonksiyonlarına taşınacaktır. Taşıma tamamlandığında bu klasör yalnızca arşiv olarak kalacaktır.

## Yerelde çalıştırma (Windows PowerShell)

```powershell
cd backend\legacy-python
$env:GEMINI_API_KEY="anahtarınız"   # anahtar asla koda veya repoya yazılmaz
python server.py
```

Ardından tarayıcıda `http://127.0.0.1:8080` adresini açın.
