-- =============================================================================
-- Play ProBiz — Demo ortamında kişisel verileri gizleme
-- -----------------------------------------------------------------------------
-- Kurulum adımı DEĞİLDİR. Siteyi denerken yazılan gerçek ad, telefon, e-posta, mesaj ve
-- fotoğrafları gizler. Kayıtlar, tarihler, durumlar ve grafikler kalır; sentetik veriye dokunmaz.
-- Geri alınamaz. İstenildiği kadar tekrar çalıştırılabilir.
-- =============================================================================
begin;
update public.customers
   set full_name = 'Deneme Müşterisi ' || right(code, 4), phone = null, notes = null,
       email = 'deneme-' || lower(code) || '@example.com'
 where not is_synthetic;
update public.reservations
   set contact_email = null, notes = null,
       group_name = case when group_name is not null then 'Deneme Topluluğu' end
 where not is_synthetic;
update public.tickets
   set contact_email = null, subject = 'Deneme mesajı', message = 'Deneme mesajı. İçeriği gizlilik için kaldırıldı.', resolution_note = null
 where not is_synthetic;
update public.ticket_activities a set note = null
  from public.tickets t where t.id = a.ticket_id and not t.is_synthetic;
update public.interactions set notes = null where not is_synthetic;
update public.mug_orders
   set contact_email = null, slogan = null, customer_note = null, status_note = null, design_image = null, photo_image = null
 where not is_synthetic;
update public.outbound_emails
   set to_email = 'gizlendi@example.com', subject = 'Deneme e-postası', body = 'İçerik gizlilik için kaldırıldı.';
commit;

-- Kontrol: "kişisel veriler gizlendi" ve 0 yazmalı
select 'kişisel veriler gizlendi' as sonuc, count(*) as kalan
  from public.customers where not is_synthetic and (phone is not null or email not like '%@example.com');
