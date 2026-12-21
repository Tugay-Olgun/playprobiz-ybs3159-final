-- =============================================================================
-- Play ProBiz — 04 · CRM analiz katmanı (İstem 12)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01_schema.sql → 02_katalog.sql → seed/03_sentetik_veri.sql → 04_crm_analitik.sql
-- Tekrar çalıştırılabilir (create or replace).
--
-- İçerik
--   1. CRM yöneticisinin (authenticated + crm_admins) tablo yetkileri — RLS yine geçerli
--   2. v_customer_rfm      : RFM puanları ve 7 segment
--   3. v_customer_list     : müşteri listesi (metrikler + segment + e-posta izni)
--   4. v_campaign_stats    : kampanya hunisi ve dönüşüm
--   5. crm_dashboard()     : KPI kartları, grafik serileri, canlı akış (tek çağrı)
--   6. crm_cohort()        : ilk sipariş ayına göre geri dönme (kohort) tablosu
--   7. crm_campaign_audience() / crm_create_campaign() : segmente bağlı kampanya
--   8. Destek kaydı değişiklik günlüğü (tetikleyici)
-- KPI tanımları: docs/kpi-tanimlari.md
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. YETKİLER
--    Ziyaretçi (anon) hiçbir CRM verisine erişemez. Giriş yapmış kullanıcının yetkisi
--    tablo düzeyinde açılır, ama her tablodaki RLS kuralı (crm_admin_all) yalnızca
--    crm_admins tablosundaki kullanıcıya satır gösterir.
-- ---------------------------------------------------------------------------
grant usage on schema public to authenticated;
grant select on public.customers, public.products, public.games, public.campaigns, public.reservations,
                public.orders, public.order_items, public.tickets, public.ticket_activities,
                public.interactions, public.campaign_events, public.consents, public.crm_admins
  to authenticated;
grant insert, update on public.customers, public.campaigns, public.reservations, public.tickets,
                        public.orders, public.order_items
  to authenticated;
grant insert on public.ticket_activities, public.interactions, public.campaign_events, public.consents
  to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant select on public.v_order_totals, public.v_current_consents, public.v_customer_metrics to authenticated;
grant execute on function public.is_crm_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- 2. RFM
--    R: son tamamlanmış siparişten bu yana geçen gün (az = iyi), F: tamamlanmış sipariş
--    sayısı, M: net harcama. Her biri tamamlanmış siparişi olan müşteriler arasında 1–5
--    puan (5 en iyi). İptal ve iade siparişler sayılmaz.
-- ---------------------------------------------------------------------------
create or replace view public.v_customer_rfm with (security_invoker = true) as
with base as (
  select m.customer_id, m.order_count, m.revenue_kurus, m.last_order_at,
         ((now() at time zone 'Europe/Istanbul')::date - (m.last_order_at at time zone 'Europe/Istanbul')::date) as recency_days
    from public.v_customer_metrics m
   where m.order_count > 0
), scored as (
  select b.*,
         ntile(5) over (order by b.last_order_at asc)                  as r_score,
         ntile(5) over (order by b.order_count asc, b.revenue_kurus)   as f_score,
         ntile(5) over (order by b.revenue_kurus asc)                  as m_score
    from base b
)
select c.id as customer_id,
       s.recency_days, coalesce(s.order_count, 0) as order_count, coalesce(s.revenue_kurus, 0) as revenue_kurus,
       s.r_score, s.f_score, s.m_score,
       case when s.customer_id is null                 then 'Sipariş Yok'
            when s.r_score >= 4 and s.f_score >= 4     then 'Şampiyonlar'
            when s.r_score <= 2 and s.f_score >= 3     then 'Kaybedilmek Üzere'
            when s.f_score >= 4                        then 'Sadık Müşteriler'
            when s.r_score >= 4 and s.f_score >= 2     then 'Potansiyel Sadıklar'
            when s.r_score >= 4                        then 'Yeni Müşteriler'
            when s.r_score = 3                         then 'İlgi Bekleyenler'
            else 'Uykuda' end as segment
  from public.customers c
  left join scored s on s.customer_id = c.id;
comment on view public.v_customer_rfm is 'RFM puanları (1–5) ve segment. Kurallar docs/kpi-tanimlari.md içinde.';

-- ---------------------------------------------------------------------------
-- 3. MÜŞTERİ LİSTESİ
-- ---------------------------------------------------------------------------
create or replace view public.v_customer_list with (security_invoker = true) as
select c.id, c.code, c.full_name, c.email, c.phone, c.customer_type, c.acquisition_channel, c.university,
       c.status, c.source, c.is_synthetic, c.created_at,
       m.order_count, m.revenue_kurus, m.first_order_at, m.last_order_at, m.reservation_count, m.no_show_count,
       r.recency_days, r.r_score, r.f_score, r.m_score, r.segment,
       coalesce(ce.status, 'yok') as email_consent,
       coalesce(cs.status, 'yok') as sms_consent,
       (select count(*) from public.tickets t where t.customer_id = c.id and t.status in ('yeni', 'islemde')) as open_ticket_count,
       greatest(m.last_order_at,
                (select max(r2.created_at) from public.reservations r2 where r2.customer_id = c.id),
                (select max(t2.created_at) from public.tickets t2 where t2.customer_id = c.id),
                c.created_at) as last_activity_at
  from public.customers c
  join public.v_customer_metrics m on m.customer_id = c.id
  join public.v_customer_rfm r on r.customer_id = c.id
  left join public.v_current_consents ce on ce.customer_id = c.id and ce.channel = 'e-posta'
  left join public.v_current_consents cs on cs.customer_id = c.id and cs.channel = 'sms';
comment on view public.v_customer_list is 'CRM müşteri listesi: iletişim, metrikler, RFM segmenti, izinler, son etkinlik.';

-- ---------------------------------------------------------------------------
-- 4. KAMPANYA PERFORMANSI
-- ---------------------------------------------------------------------------
create or replace view public.v_campaign_stats with (security_invoker = true) as
select k.id, k.code, k.name, k.description, k.channel, k.target_segment, k.discount_pct, k.budget_kurus,
       k.start_date, k.end_date, k.is_synthetic,
       case when (now() at time zone 'Europe/Istanbul')::date < k.start_date then 'planlandi'
            when (now() at time zone 'Europe/Istanbul')::date > k.end_date then 'tamamlandi'
            else 'aktif' end as status,
       count(*) filter (where e.event_type = 'hedeflendi')    as targeted,
       count(*) filter (where e.event_type = 'gonderildi')    as sent,
       count(*) filter (where e.event_type = 'acildi')        as opened,
       count(*) filter (where e.event_type = 'tiklandi')      as clicked,
       count(*) filter (where e.event_type = 'izinden-cikti') as unsubscribed,
       (select count(*) from public.orders o where o.campaign_id = k.id and o.status = 'tamamlandi')                    as order_count,
       (select count(distinct o.customer_id) from public.orders o where o.campaign_id = k.id and o.status = 'tamamlandi') as converted_customers,
       (select coalesce(sum(t.net_kurus), 0) from public.v_order_totals t join public.orders o on o.id = t.order_id
         where o.campaign_id = k.id and o.status = 'tamamlandi')::bigint                                                as revenue_kurus,
       (select coalesce(sum(t.discount_kurus), 0) from public.v_order_totals t join public.orders o on o.id = t.order_id
         where o.campaign_id = k.id and o.status = 'tamamlandi')::bigint                                                as discount_kurus
  from public.campaigns k
  left join public.campaign_events e on e.campaign_id = k.id
 group by k.id;
comment on view public.v_campaign_stats is 'Kampanya hunisi (hedeflendi → gönderildi → açıldı → tıklandı), dönüşüm ve ciro.';

grant select on public.v_customer_rfm, public.v_customer_list, public.v_campaign_stats to authenticated;
revoke all on public.v_customer_rfm, public.v_customer_list, public.v_campaign_stats from anon;

-- ---------------------------------------------------------------------------
-- Yardımcı: yetki kontrolü
-- ---------------------------------------------------------------------------
create or replace function public._require_crm_admin() returns void
language plpgsql stable set search_path = public as $$
begin
  if not public.is_crm_admin() then
    raise exception 'Bu işlem için CRM yöneticisi olarak giriş yapmalısınız.' using errcode = '42501';
  end if;
end;
$$;

-- ---------------------------------------------------------------------------
-- 5. DASHBOARD — tek çağrıda bütün kartlar ve grafikler
--    p_from / p_to: İstanbul saatine göre tarih aralığı (ikisi dahil).
-- ---------------------------------------------------------------------------
create or replace function public.crm_dashboard(p_from date, p_to date)
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz      constant text := 'Europe/Istanbul';
  v_today   date := (now() at time zone v_tz)::date;
  v_days    int;
  v_pfrom   date;
  v_pto     date;
  v_from_ts timestamptz;
  v_to_ts   timestamptz;
  v_pf_ts   timestamptz;
  v_pt_ts   timestamptz;
  v_result  jsonb;
begin
  perform public._require_crm_admin();
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 800 then
    raise exception 'Geçersiz tarih aralığı.' using errcode = '22023';
  end if;
  v_days    := p_to - p_from + 1;
  v_pto     := p_from - 1;
  v_pfrom   := v_pto - v_days + 1;
  v_from_ts := p_from::timestamp at time zone v_tz;
  v_to_ts   := (p_to + 1)::timestamp at time zone v_tz;
  v_pf_ts   := v_pfrom::timestamp at time zone v_tz;
  v_pt_ts   := (v_pto + 1)::timestamp at time zone v_tz;

  with
  ord as (
    select t.order_id, t.customer_id, t.order_at, t.net_kurus, t.discount_kurus
      from public.v_order_totals t
     where t.status = 'tamamlandi' and t.order_at >= v_pf_ts and t.order_at < v_to_ts
  ),
  cur as (select * from ord where order_at >= v_from_ts),
  prev as (select * from ord where order_at < v_pt_ts),
  kpi as (
    select
      (select coalesce(sum(net_kurus), 0) from cur)                                   as net_sales,
      (select coalesce(sum(net_kurus), 0) from prev)                                  as net_sales_prev,
      (select count(*) from cur)                                                      as orders,
      (select count(*) from prev)                                                     as orders_prev,
      (select count(*) from public.customers c where c.created_at >= v_from_ts and c.created_at < v_to_ts) as new_customers,
      (select count(*) from public.customers c where c.created_at >= v_pf_ts and c.created_at < v_pt_ts)   as new_customers_prev,
      (select count(distinct x.customer_id) from (
          select o.customer_id from public.orders o
           where o.status = 'tamamlandi' and o.order_at >= v_to_ts - interval '90 days' and o.order_at < v_to_ts
          union
          select r.customer_id from public.reservations r
           where r.status = 'geldi' and r.reservation_at >= v_to_ts - interval '90 days' and r.reservation_at < v_to_ts
        ) x)                                                                          as active_customers,
      (select count(*) from public.reservations r
        where (r.reservation_at at time zone v_tz)::date = v_today and r.status <> 'iptal')             as reservations_today,
      (select count(*) from public.reservations r
        where (r.reservation_at at time zone v_tz)::date between v_today and v_today + 6
          and r.status in ('beklemede', 'onaylandi', 'geldi'))                                          as reservations_week,
      (select count(*) from public.reservations r where r.status = 'beklemede')                         as pending_reservations,
      (select count(*) from public.tickets t where t.status in ('yeni', 'islemde'))                     as open_tickets,
      (select count(*) from public.tickets t where t.status in ('yeni', 'islemde') and t.priority = 'yuksek') as open_tickets_high,
      (select count(*) from public.reservations r
        where r.reservation_at >= v_from_ts and r.reservation_at < v_to_ts and r.status in ('geldi', 'gelmedi')) as res_closed,
      (select count(*) from public.reservations r
        where r.reservation_at >= v_from_ts and r.reservation_at < v_to_ts and r.status = 'gelmedi')            as res_no_show
  )
  select jsonb_build_object(
    'range', jsonb_build_object('from', p_from, 'to', p_to, 'prevFrom', v_pfrom, 'prevTo', v_pto, 'today', v_today),
    'kpis', (select jsonb_build_object(
               'netSalesKurus', net_sales, 'netSalesPrevKurus', net_sales_prev,
               'orders', orders, 'ordersPrev', orders_prev,
               'avgBasketKurus', case when orders > 0 then round(net_sales::numeric / orders) else 0 end,
               'avgBasketPrevKurus', case when orders_prev > 0 then round(net_sales_prev::numeric / orders_prev) else 0 end,
               'newCustomers', new_customers, 'newCustomersPrev', new_customers_prev,
               'activeCustomers', active_customers,
               'reservationsToday', reservations_today, 'reservationsWeek', reservations_week,
               'pendingReservations', pending_reservations,
               'openTickets', open_tickets, 'openTicketsHigh', open_tickets_high,
               'noShowRate', case when res_closed > 0 then round(res_no_show::numeric * 100 / res_closed, 1) else 0 end)
             from kpi),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d.day, 'netKurus', coalesce(s.net, 0), 'orders', coalesce(s.cnt, 0)) order by d.day), '[]')
                from generate_series(p_from, p_to, interval '1 day') as d0(dd)
                cross join lateral (select d0.dd::date as day) d
                left join (select (order_at at time zone v_tz)::date as day, sum(net_kurus) as net, count(*) as cnt
                             from cur group by 1) s on s.day = d.day),
    'categories', (select coalesce(jsonb_agg(jsonb_build_object('category', x.category, 'netKurus', x.net, 'qty', x.qty) order by x.net desc), '[]')
                     from (select p.category, sum(i.quantity * i.unit_price_at_sale_kurus - i.discount_kurus) as net, sum(i.quantity) as qty
                             from cur o join public.order_items i on i.order_id = o.order_id
                             join public.products p on p.id = i.product_id group by p.category) x),
    'topProducts', (select coalesce(jsonb_agg(jsonb_build_object('name', x.name, 'category', x.category, 'qty', x.qty, 'netKurus', x.net) order by x.qty desc), '[]')
                      from (select p.name, p.category, sum(i.quantity) as qty, sum(i.quantity * i.unit_price_at_sale_kurus - i.discount_kurus) as net
                              from cur o join public.order_items i on i.order_id = o.order_id
                              join public.products p on p.id = i.product_id
                             group by p.name, p.category order by qty desc limit 8) x),
    'heatmap', (select coalesce(jsonb_agg(jsonb_build_object('dow', x.dow, 'hour', x.hr, 'orders', x.cnt)), '[]')
                  from (select extract(isodow from order_at at time zone v_tz)::int as dow,
                               extract(hour from order_at at time zone v_tz)::int as hr, count(*) as cnt
                          from cur group by 1, 2) x),
    'reservationStatus', (select coalesce(jsonb_object_agg(x.status, x.cnt), '{}')
                            from (select r.status, count(*) as cnt from public.reservations r
                                   where r.reservation_at >= v_from_ts and r.reservation_at < v_to_ts group by 1) x),
    'segments', (select coalesce(jsonb_object_agg(x.segment, x.cnt), '{}')
                   from (select segment, count(*) as cnt from public.v_customer_rfm group by 1) x),
    'liveFeed', (select coalesce(jsonb_agg(f order by (f ->> 'at') desc), '[]') from (
                   select * from (
                     select jsonb_build_object('kind', 'rezervasyon', 'code', r.code, 'at', r.created_at, 'status', r.status,
                                               'customer', c.full_name, 'customerCode', c.code, 'isSynthetic', r.is_synthetic,
                                               'detail', format('%s kişi · %s', r.party_size, to_char(r.reservation_at at time zone v_tz, 'DD.MM.YYYY HH24:MI'))) as f
                       from public.reservations r join public.customers c on c.id = r.customer_id
                      where r.source = 'web' order by r.created_at desc limit 8) a
                   union all
                   select * from (
                     select jsonb_build_object('kind', 'mesaj', 'code', t.code, 'at', t.created_at, 'status', t.status,
                                               'customer', c.full_name, 'customerCode', c.code, 'isSynthetic', t.is_synthetic,
                                               'detail', coalesce(t.subject, t.ticket_type)) as f
                       from public.tickets t join public.customers c on c.id = t.customer_id
                      where t.source = 'web' order by t.created_at desc limit 8) b
                 ) z)
  ) into v_result;

  return v_result;
end;
$$;
comment on function public.crm_dashboard(date, date) is 'CRM dashboard: KPI kartları (önceki dönemle karşılaştırmalı), günlük satış, kategori, en çok satanlar, yoğunluk haritası, canlı web akışı.';

-- ---------------------------------------------------------------------------
-- 6. KOHORT — ilk tamamlanmış sipariş ayına göre, sonraki aylarda tekrar gelenlerin oranı
-- ---------------------------------------------------------------------------
create or replace function public.crm_cohort(p_months int default 12)
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz constant text := 'Europe/Istanbul';
  v_result jsonb;
begin
  perform public._require_crm_admin();
  with o as (
    select customer_id, date_trunc('month', order_at at time zone v_tz)::date as m
      from public.orders where status = 'tamamlandi'
     group by 1, 2
  ), first as (
    select customer_id, min(m) as cohort from o group by 1
  ), grid as (
    select f.cohort, ((extract(year from o.m) - extract(year from f.cohort)) * 12
                      + extract(month from o.m) - extract(month from f.cohort))::int as k,
           count(distinct o.customer_id) as cnt
      from first f join o on o.customer_id = f.customer_id
     group by 1, 2
  ), sizes as (
    select cohort, count(*) as size from first group by 1
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'cohort', to_char(s.cohort, 'YYYY-MM'),
           'size', s.size,
           'retention', (select jsonb_agg(case when s.cohort + make_interval(months => k.k) > date_trunc('month', now() at time zone v_tz)::date
                                               then null
                                               else round(coalesce(g.cnt, 0)::numeric * 100 / s.size, 1) end order by k.k)
                           from generate_series(0, least(p_months, 24)) as k(k)
                           left join grid g on g.cohort = s.cohort and g.k = k.k)
         ) order by s.cohort), '[]')
    into v_result
    from sizes s;
  return v_result;
end;
$$;
comment on function public.crm_cohort(int) is 'Kohort: ilk sipariş ayı → 0..N ay sonra tekrar sipariş veren müşteri yüzdesi. Gelecek aylar null.';

-- ---------------------------------------------------------------------------
-- 7. SEGMENTE BAĞLI KAMPANYA
--    Hedef kitle: seçilen RFM segmentinde olan, seçilen kanalda geçerli izni 'izinli'
--    olan, aktif müşteriler. İzinsiz kişiye kampanya gitmez (KVKK / İYS).
-- ---------------------------------------------------------------------------
create or replace function public.crm_campaign_audience(p_segment text, p_channel text)
returns int
language plpgsql stable set search_path = public as $$
declare v_n int;
begin
  perform public._require_crm_admin();
  select count(*) into v_n
    from public.v_customer_rfm r
    join public.customers c on c.id = r.customer_id and c.status = 'aktif'
    join public.v_current_consents ce on ce.customer_id = r.customer_id and ce.status = 'izinli'
                                       and ce.channel = case when p_channel = 'sms' then 'sms' else 'e-posta' end
   where (p_segment = 'Tüm izinli müşteriler' or r.segment = p_segment);
  return v_n;
end;
$$;

create or replace function public.crm_create_campaign(payload jsonb)
returns jsonb
language plpgsql volatile set search_path = public as $$
declare
  v_name    text := btrim(coalesce(payload ->> 'name', ''));
  v_desc    text := nullif(btrim(coalesce(payload ->> 'description', '')), '');
  v_segment text := coalesce(payload ->> 'segment', '');
  v_channel text := coalesce(payload ->> 'channel', '');
  v_pct     int;
  v_budget  int;
  v_start   date;
  v_end     date;
  v_errors  jsonb := '{}';
  v_id      uuid;
  v_code    text;
  v_n       int;
begin
  perform public._require_crm_admin();
  begin v_pct := (payload ->> 'discountPct')::int; exception when others then v_pct := null; end;
  begin v_budget := round((payload ->> 'budgetTl')::numeric * 100)::int; exception when others then v_budget := null; end;
  begin v_start := (payload ->> 'startDate')::date; exception when others then v_start := null; end;
  begin v_end := (payload ->> 'endDate')::date; exception when others then v_end := null; end;

  if char_length(v_name) not between 3 and 80 then v_errors := v_errors || '{"name": "Kampanya adı 3–80 karakter olmalı."}'; end if;
  if exists (select 1 from public.campaigns where lower(name) = lower(v_name)) then v_errors := v_errors || '{"name": "Bu adla bir kampanya zaten var."}'; end if;
  if v_segment not in ('Tüm izinli müşteriler', 'Şampiyonlar', 'Sadık Müşteriler', 'Potansiyel Sadıklar', 'Yeni Müşteriler',
                       'İlgi Bekleyenler', 'Kaybedilmek Üzere', 'Uykuda') then
    v_errors := v_errors || '{"segment": "Geçerli bir hedef segment seçin."}';
  end if;
  if v_channel not in ('e-posta', 'sms', 'whatsapp') then v_errors := v_errors || '{"channel": "Kanal e-posta, SMS ya da WhatsApp olmalı."}'; end if;
  if v_pct is null or v_pct not between 0 and 50 then v_errors := v_errors || '{"discountPct": "İndirim %0–50 arasında olmalı."}'; end if;
  if v_budget is null or v_budget < 0 or v_budget > 10000000 then v_errors := v_errors || '{"budgetTl": "Bütçe 0–100.000 TL arasında olmalı."}'; end if;
  if v_start is null then v_errors := v_errors || '{"startDate": "Başlangıç tarihi seçin."}';
  elsif v_start < (now() at time zone 'Europe/Istanbul')::date then v_errors := v_errors || '{"startDate": "Başlangıç bugünden önce olamaz."}'; end if;
  if v_end is null or (v_start is not null and v_end < v_start) then v_errors := v_errors || '{"endDate": "Bitiş, başlangıçtan önce olamaz."}'; end if;
  if v_errors <> '{}' then return jsonb_build_object('ok', false, 'errors', v_errors); end if;

  insert into public.campaigns (name, description, start_date, end_date, channel, target_segment, discount_pct, budget_kurus, is_synthetic)
  values (v_name, v_desc, v_start, v_end, v_channel, v_segment, v_pct, v_budget, false)
  returning id, code into v_id, v_code;

  insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
  select v_id, r.customer_id, now(), 'hedeflendi', false
    from public.v_customer_rfm r
    join public.customers c on c.id = r.customer_id and c.status = 'aktif'
    join public.v_current_consents ce on ce.customer_id = r.customer_id and ce.status = 'izinli'
                                       and ce.channel = case when v_channel = 'sms' then 'sms' else 'e-posta' end
   where (v_segment = 'Tüm izinli müşteriler' or r.segment = v_segment);
  get diagnostics v_n = row_count;

  return jsonb_build_object('ok', true, 'code', v_code, 'id', v_id, 'targeted', v_n);
end;
$$;
comment on function public.crm_create_campaign(jsonb) is 'CRM: kampanya oluşturur ve seçilen segmentteki izinli müşterileri "hedeflendi" olarak işaretler.';

-- ---------------------------------------------------------------------------
-- 8. DESTEK KAYDI DEĞİŞİKLİK GÜNLÜĞÜ
--    CRM'de durum, sorumlu veya öncelik değişince ticket_activities'e otomatik satır.
--    Çözüldü/kapandı durumuna geçince resolved_at, ilk yanıtta first_response_at dolar.
-- ---------------------------------------------------------------------------
create or replace function public.tickets_before_update() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.status in ('cozuldu', 'kapandi') and new.resolved_at is null then new.resolved_at := now(); end if;
  if new.status in ('yeni', 'islemde') then new.resolved_at := null; end if;
  if new.status <> 'yeni' and new.first_response_at is null then new.first_response_at := now(); end if;
  return new;
end;
$$;
drop trigger if exists tickets_before_update on public.tickets;
create trigger tickets_before_update before update on public.tickets
  for each row execute function public.tickets_before_update();

create or replace function public.tickets_log_changes() returns trigger
language plpgsql set search_path = public as $$
declare v_actor text;
begin
  select full_name into v_actor from public.crm_admins where user_id = auth.uid();
  v_actor := coalesce(v_actor, 'sistem');
  if new.status is distinct from old.status then
    insert into public.ticket_activities (ticket_id, activity_type, from_value, to_value, note, actor)
    values (new.id, 'durum', old.status, new.status,
            case when new.status in ('cozuldu', 'kapandi') then new.resolution_note end, v_actor);
  end if;
  if new.assignee is distinct from old.assignee then
    insert into public.ticket_activities (ticket_id, activity_type, from_value, to_value, actor)
    values (new.id, 'atama', old.assignee, new.assignee, v_actor);
  end if;
  if new.priority is distinct from old.priority then
    insert into public.ticket_activities (ticket_id, activity_type, from_value, to_value, actor)
    values (new.id, 'oncelik', old.priority, new.priority, v_actor);
  end if;
  return new;
end;
$$;
drop trigger if exists tickets_log_changes on public.tickets;
create trigger tickets_log_changes after update on public.tickets
  for each row execute function public.tickets_log_changes();

-- ---------------------------------------------------------------------------
-- Fonksiyon yetkileri: yalnızca giriş yapmış kullanıcı çağırabilir (içeride yönetici kontrolü var)
-- ---------------------------------------------------------------------------
revoke all on function public._require_crm_admin() from public, anon;
revoke all on function public.crm_dashboard(date, date) from public, anon;
revoke all on function public.crm_cohort(int) from public, anon;
revoke all on function public.crm_campaign_audience(text, text) from public, anon;
revoke all on function public.crm_create_campaign(jsonb) from public, anon;
grant execute on function public._require_crm_admin() to authenticated;
grant execute on function public.crm_dashboard(date, date) to authenticated, service_role;
grant execute on function public.crm_cohort(int) to authenticated, service_role;
grant execute on function public.crm_campaign_audience(text, text) to authenticated, service_role;
grant execute on function public.crm_create_campaign(jsonb) to authenticated;

-- Bitti. Kontrol: select public.crm_dashboard(current_date - 29, current_date) → yönetici değilseniz hata verir (beklenen).
