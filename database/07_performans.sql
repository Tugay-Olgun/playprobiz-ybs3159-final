-- =============================================================================
-- Play ProBiz — 07 · CRM performans düzeltmesi (İstem 15)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01 → 02 → seed/03 → 04 → 05 → 06 → 07. Tekrar çalıştırılabilir.
--
-- Sorun: Canlı CRM'de Kampanyalar sayfası "canceling statement due to statement
-- timeout" verdi. Supabase, giriş yapmış kullanıcının sorgusunu 8 saniyede keser.
-- Sebep iki parçalıydı:
--   1. RLS kuralı `using (public.is_crm_admin())` satır başına bir kez çalışıyordu;
--      v_campaign_stats tek başına 55.000'den fazla yetki kontrolü yaptırıyordu.
--   2. v_campaign_stats her kampanya için bütün siparişleri ve kalemleri baştan
--      tarıyordu.
-- Çözüm:
--   1. Supabase'in önerdiği biçim: `using ((select public.is_crm_admin()))`.
--      Alt sorgu içindeki fonksiyon sorgu başına BİR kez çalışır (initPlan), sonuç
--      bütün satırlarda kullanılır. Güvenlik kuralı değişmez.
--   2. v_campaign_stats yalnızca kampanyalı siparişleri tek seferde toplar.
--   3. Eksik indeksler: kampanyalı sipariş ve müşteri başına kampanya olayı.
-- =============================================================================

-- 1. RLS kurallarını sorgu başına tek kontrol yapacak şekilde yeniden kur
do $$
declare t text;
begin
  foreach t in array array['customers', 'products', 'games', 'campaigns', 'reservations', 'orders', 'order_items',
                           'tickets', 'ticket_activities', 'interactions', 'campaign_events', 'consents']
  loop
    execute format('drop policy if exists crm_admin_all on public.%I', t);
    execute format('create policy crm_admin_all on public.%I for all to authenticated using ((select public.is_crm_admin())) with check ((select public.is_crm_admin()))', t);
  end loop;
end $$;

drop policy if exists crm_admin_self on public.crm_admins;
create policy crm_admin_self on public.crm_admins for select to authenticated using (user_id = (select auth.uid()));

-- 2. İndeksler
create index if not exists orders_campaign_idx on public.orders (campaign_id) where campaign_id is not null;
create index if not exists campaign_events_customer_idx on public.campaign_events (customer_id, campaign_id);
create index if not exists orders_reservation_idx on public.orders (reservation_id) where reservation_id is not null;

-- 3. Kampanya istatistikleri: sütunlar ve türler aynı, hesap tek geçişte
create or replace view public.v_campaign_stats with (security_invoker = true) as
with ev as (
  select campaign_id,
         count(*) filter (where event_type = 'hedeflendi')    as targeted,
         count(*) filter (where event_type = 'gonderildi')    as sent,
         count(*) filter (where event_type = 'acildi')        as opened,
         count(*) filter (where event_type = 'tiklandi')      as clicked,
         count(*) filter (where event_type = 'izinden-cikti') as unsubscribed
    from public.campaign_events
   group by campaign_id
), ord as (
  select o.campaign_id,
         count(distinct o.id)                                                         as order_count,
         count(distinct o.customer_id)                                                as converted_customers,
         sum(i.quantity * i.unit_price_at_sale_kurus - i.discount_kurus)::bigint     as revenue_kurus,
         sum(i.discount_kurus)::bigint                                                as discount_kurus
    from public.orders o
    join public.order_items i on i.order_id = o.id
   where o.campaign_id is not null and o.status = 'tamamlandi'
   group by o.campaign_id
)
select k.id, k.code, k.name, k.description, k.channel, k.target_segment, k.discount_pct, k.budget_kurus,
       k.start_date, k.end_date, k.is_synthetic,
       case when (now() at time zone 'Europe/Istanbul')::date < k.start_date then 'planlandi'
            when (now() at time zone 'Europe/Istanbul')::date > k.end_date then 'tamamlandi'
            else 'aktif' end as status,
       coalesce(ev.targeted, 0)::bigint            as targeted,
       coalesce(ev.sent, 0)::bigint                as sent,
       coalesce(ev.opened, 0)::bigint              as opened,
       coalesce(ev.clicked, 0)::bigint             as clicked,
       coalesce(ev.unsubscribed, 0)::bigint        as unsubscribed,
       coalesce(ord.order_count, 0)::bigint        as order_count,
       coalesce(ord.converted_customers, 0)::bigint as converted_customers,
       coalesce(ord.revenue_kurus, 0)::bigint      as revenue_kurus,
       coalesce(ord.discount_kurus, 0)::bigint     as discount_kurus
  from public.campaigns k
  left join ev on ev.campaign_id = k.id
  left join ord on ord.campaign_id = k.id;
comment on view public.v_campaign_stats is 'Kampanya hunisi (hedeflendi → gönderildi → açıldı → tıklandı), dönüşüm ve ciro. İstem 15: tek geçişte hesaplanır.';

grant select on public.v_campaign_stats to authenticated;
revoke all on public.v_campaign_stats from anon;

-- Bitti.
