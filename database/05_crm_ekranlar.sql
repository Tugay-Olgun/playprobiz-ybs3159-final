-- =============================================================================
-- Play ProBiz — 05 · CRM ekran görünümleri (İstem 13)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01 → 02 → seed/03 → 04 → 05. Tekrar çalıştırılabilir.
-- CRM'in Rezervasyonlar ve Mesajlar ekranları bu görünümleri okur; güncelleme
-- doğrudan reservations / tickets tablolarına yapılır (RLS: yalnızca crm_admins).
-- =============================================================================

create or replace view public.v_reservation_list with (security_invoker = true) as
select r.id, r.code, r.reservation_type, r.reservation_at, r.party_size, r.preferred_game, r.event_type,
       r.group_name, r.souvenir_mug, r.notes, r.status, r.channel, r.assignee, r.source, r.is_synthetic,
       r.created_at, r.updated_at,
       c.id as customer_id, c.code as customer_code, c.full_name as customer_name,
       c.email as customer_email, c.phone as customer_phone, c.customer_type
  from public.reservations r
  join public.customers c on c.id = r.customer_id;
comment on view public.v_reservation_list is 'CRM rezervasyon listesi: rezervasyon + müşteri adı, kodu ve iletişim bilgisi.';

create or replace view public.v_ticket_list with (security_invoker = true) as
select t.id, t.code, t.ticket_type, t.category, t.subject, t.message, t.priority, t.status, t.channel,
       t.assignee, t.first_response_at, t.resolved_at, t.resolution_note, t.source, t.is_synthetic,
       t.created_at, t.updated_at,
       c.id as customer_id, c.code as customer_code, c.full_name as customer_name,
       c.email as customer_email, c.phone as customer_phone,
       o.code as order_code
  from public.tickets t
  join public.customers c on c.id = t.customer_id
  left join public.orders o on o.id = t.related_order_id;
comment on view public.v_ticket_list is 'CRM gelen mesajlar / destek kayıtları: kayıt + müşteri + ilgili sipariş kodu.';

grant select on public.v_reservation_list, public.v_ticket_list to authenticated;
revoke all on public.v_reservation_list, public.v_ticket_list from anon;

-- Bitti. Kontrol: select count(*) from public.v_reservation_list;  (SQL Editor'da bütün satırlar görünür)
