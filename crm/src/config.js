// Play ProBiz CRM — bağlantı ayarları
// Bu iki değer GİZLİ DEĞİLDİR: Project URL ve "publishable" anahtar tarayıcıda zaten görünür.
// Veriyi koruyan şey veritabanındaki satır düzeyi güvenlik (RLS) kurallarıdır: yalnızca
// crm_admins tablosundaki kullanıcı veri görebilir. "secret" / service_role anahtarı ASLA buraya yazılmaz.
window.PP_CONFIG = {
  SUPABASE_URL: "https://nnrwqxxilxcgpknaorcs.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "BURAYA_PUBLISHABLE_KEY",
  SITE_URL: "https://playprobiz.vercel.app",
  TEAM: ["Ayça Bekçi", "Tugay Olgun", "Buse Naz Yürek"]
};
