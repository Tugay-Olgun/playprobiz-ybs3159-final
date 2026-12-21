-- =============================================================================
-- Play ProBiz — 06 · Müşteri 360°, RFM özeti, kampanya hedef kitlesi (İstem 14)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01 → 02 → seed/03 → 04 → 05 → 06. Tekrar çalıştırılabilir.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. RFM ÖZETİ — segment başına kişi, ortalama R/F/M, toplam ciro payı
-- ---------------------------------------------------------------------------
create or replace view public.v_rfm_summary with (security_invoker = true) as
select segment,
       count(*)                                     as customers,
       round(avg(recency_days))::int                as avg_recency_days,
       round(avg(order_count), 1)                   as avg_orders,
       round(avg(revenue_kurus))::bigint            as avg_revenue_kurus,
       sum(revenue_kurus)::bigint                   as revenue_kurus,
       round(avg(r_score), 1)                       as avg_r,
       round(avg(f_score), 1)                       as avg_f,
       round(avg(m_score), 1)                       as avg_m
  from public.v_customer_rfm
 group by segment;
comment on view public.v_rfm_summary is 'Segment başına müşteri sayısı, ortalama son sipariş günü / sipariş / harcama ve toplam ciro.';

-- R × F ızgarası (5 × 5): her hücrede kaç müşteri var
create or replace view public.v_rfm_grid with (security_invoker = true) as
select r_score, f_score, count(*) as customers, sum(revenue_kurus)::bigint as revenue_kurus
  from public.v_customer_rfm
 where r_score is not null
 group by r_score, f_score;
comment on view public.v_rfm_grid is 'RFM ızgarası: R puanı × F puanı başına müşteri sayısı.';

-- ---------------------------------------------------------------------------
-- 2. KAMPANYA HEDEF KİTLESİ — kampanya × müşteri, huni adımları ve dönüşüm
-- ---------------------------------------------------------------------------
create or replace view public.v_campaign_targets with (security_invoker = true) as
select e.campaign_id, c.id as customer_id, c.code as customer_code, c.full_name as customer_name, c.is_synthetic,
       r.segment,
       min(e.event_at) filter (where e.event_type = 'hedeflendi')    as targeted_at,
       bool_or(e.event_type = 'gonderildi')                          as sent,
       bool_or(e.event_type = 'acildi')                              as opened,
       bool_or(e.event_type = 'tiklandi')                            as clicked,
       bool_or(e.event_type = 'izinden-cikti')                       as unsubscribed,
       (select count(*) from public.orders o where o.campaign_id = e.campaign_id and o.customer_id = c.id and o.status = 'tamamlandi') as orders
  from public.campaign_events e
  join public.customers c on c.id = e.customer_id
  join public.v_customer_rfm r on r.customer_id = c.id
 group by e.campaign_id, c.id, c.code, c.full_name, c.is_synthetic, r.segment;
comment on view public.v_campaign_targets is 'Kampanyanın gittiği müşteriler ve her birinin huni adımları.';

grant select on public.v_rfm_summary, public.v_rfm_grid, public.v_campaign_targets to authenticated;
revoke all on public.v_rfm_summary, public.v_rfm_grid, public.v_campaign_targets from anon;

-- ---------------------------------------------------------------------------
-- 3. MÜŞTERİ 360° — tek çağrıda bütün geçmiş
-- ---------------------------------------------------------------------------
create or replace function public.crm_customer_360(p_code text)
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz constant text := 'Europe/Istanbul';
  v_id uuid;
  v_result jsonb;
begin
  perform public._require_crm_admin();
  select id into v_id from public.customers where code = upper(btrim(p_code));
  if v_id is null then
    return jsonb_build_object('ok', false, 'message', 'Bu koda sahip müşteri bulunamadı.');
  end if;

  select jsonb_build_object(
    'ok', true,
    'customer', (select to_jsonb(l) || jsonb_build_object('notes', c.notes)
                   from public.v_customer_list l join public.customers c on c.id = l.id where l.id = v_id),
    'consentHistory', (select coalesce(jsonb_agg(jsonb_build_object('channel', channel, 'status', status, 'via', recorded_via, 'at', recorded_at)
                                                 order by recorded_at desc), '[]')
                         from public.consents where customer_id = v_id),
    'reservations', (select coalesce(jsonb_agg(jsonb_build_object(
                         'id', id, 'code', code, 'type', reservation_type, 'at', reservation_at, 'party', party_size,
                         'game', preferred_game, 'eventType', event_type, 'groupName', group_name, 'status', status,
                         'channel', channel, 'notes', notes, 'createdAt', created_at, 'isSynthetic', is_synthetic, 'source', source)
                       order by reservation_at desc), '[]')
                       from public.reservations where customer_id = v_id),
    'orders', (select coalesce(jsonb_agg(x.o order by x.at desc), '[]') from (
                 select o.order_at as at, jsonb_build_object(
                          'code', o.code, 'at', o.order_at, 'status', o.status, 'channel', o.channel,
                          'netKurus', t.net_kurus, 'discountKurus', t.discount_kurus, 'itemCount', t.item_count,
                          'campaign', k.name, 'reservation', r.code,
                          'items', (select string_agg(i.quantity || '× ' || p.name, ', ' order by p.category, p.name)
                                      from public.order_items i join public.products p on p.id = i.product_id where i.order_id = o.id)) as o
                   from public.orders o
                   join public.v_order_totals t on t.order_id = o.id
                   left join public.campaigns k on k.id = o.campaign_id
                   left join public.reservations r on r.id = o.reservation_id
                  where o.customer_id = v_id
                  order by o.order_at desc limit 200) x),
    'tickets', (select coalesce(jsonb_agg(jsonb_build_object(
                    'code', code, 'type', ticket_type, 'category', category, 'subject', subject, 'message', message,
                    'priority', priority, 'status', status, 'assignee', assignee, 'createdAt', created_at,
                    'resolvedAt', resolved_at, 'resolutionNote', resolution_note, 'isSynthetic', is_synthetic) order by created_at desc), '[]')
                  from public.tickets where customer_id = v_id),
    'interactions', (select coalesce(jsonb_agg(jsonb_build_object(
                         'at', interaction_at, 'channel', channel, 'type', interaction_type, 'notes', notes, 'actor', actor)
                       order by interaction_at desc), '[]')
                       from public.interactions where customer_id = v_id),
    'campaigns', (select coalesce(jsonb_agg(jsonb_build_object(
                      'code', k.code, 'name', k.name, 'channel', k.channel, 'start', k.start_date, 'end', k.end_date,
                      'sent', e.sent, 'opened', e.opened, 'clicked', e.clicked, 'unsubscribed', e.unsub,
                      'orders', (select count(*) from public.orders o where o.campaign_id = k.id and o.customer_id = v_id and o.status = 'tamamlandi'),
                      'targetedAt', e.targeted_at) order by k.start_date desc), '[]')
                    from (select campaign_id,
                                 min(event_at) filter (where event_type = 'hedeflendi') as targeted_at,
                                 bool_or(event_type = 'gonderildi') as sent, bool_or(event_type = 'acildi') as opened,
                                 bool_or(event_type = 'tiklandi') as clicked, bool_or(event_type = 'izinden-cikti') as unsub
                            from public.campaign_events where customer_id = v_id group by campaign_id) e
                    join public.campaigns k on k.id = e.campaign_id),
    'favorites', (select coalesce(jsonb_agg(jsonb_build_object('name', x.name, 'category', x.category, 'qty', x.qty) order by x.qty desc), '[]')
                    from (select p.name, p.category, sum(i.quantity) as qty
                            from public.orders o join public.order_items i on i.order_id = o.id
                            join public.products p on p.id = i.product_id
                           where o.customer_id = v_id and o.status = 'tamamlandi'
                           group by p.name, p.category order by qty desc limit 5) x),
    'monthly', (select coalesce(jsonb_agg(jsonb_build_object('month', m.month, 'netKurus', coalesce(s.net, 0), 'orders', coalesce(s.cnt, 0)) order by m.month), '[]')
                  from (select to_char(d, 'YYYY-MM') as month
                          from generate_series(date_trunc('month', now() at time zone v_tz) - interval '11 months',
                                               date_trunc('month', now() at time zone v_tz), interval '1 month') d) m
                  left join (select to_char(t.order_at at time zone v_tz, 'YYYY-MM') as month, sum(t.net_kurus) as net, count(*) as cnt
                               from public.v_order_totals t where t.customer_id = v_id and t.status = 'tamamlandi' group by 1) s
                    on s.month = m.month)
  ) into v_result;
  return v_result;
end;
$$;
comment on function public.crm_customer_360(text) is 'Müşteri 360°: profil, metrikler, RFM, izin geçmişi, rezervasyonlar, siparişler (kalemleriyle), mesajlar, notlar, kampanyalar, favori ürünler, son 12 ay harcaması.';

revoke all on function public.crm_customer_360(text) from public, anon;
grant execute on function public.crm_customer_360(text) to authenticated;

-- Bitti. Kontrol (SQL Editor'da yönetici olmadığınız için hata verir, beklenen): select public.crm_customer_360('MUS-000001');
