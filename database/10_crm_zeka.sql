-- =============================================================================
-- Play ProBiz — 10 · CRM Zekâ: canlı salon, tahmin, arama listesi, yönetici asistanı
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01 → 02 → seed/03 → 04 → … → 09 → 10. Tekrar çalıştırılabilir.
-- Hiçbir gerçek kayıt değiştirilmez ya da silinmez. Bütün fonksiyonlar yalnızca
-- crm_admins tablosundaki yönetici tarafından çağrılabilir (RLS ayrıca devrededir).
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. CANLI SALON — rezervasyonun oturacağı masa (ör. 'S4' ya da birleştirilmiş 'S1+S2')
-- ---------------------------------------------------------------------------
alter table public.reservations add column if not exists masa text;
alter table public.reservations drop constraint if exists reservations_masa_bicim;
alter table public.reservations add constraint reservations_masa_bicim
  check (masa is null or masa ~ '^[A-Z][0-9]{1,2}(\+[A-Z][0-9]{1,2}){0,29}$');
comment on column public.reservations.masa is 'CRM Canlı Salon ekranında atanan masa(lar). Boşsa ekran uygun masayı önerir. Örnek: S4 veya S1+S2.';

create or replace view public.v_reservation_list with (security_invoker = true) as
select r.id, r.code, r.reservation_type, r.reservation_at, r.party_size, r.preferred_game, r.event_type,
       r.group_name, r.souvenir_mug, r.notes, r.status, r.channel, r.assignee, r.source, r.is_synthetic,
       r.created_at, r.updated_at,
       c.id as customer_id, c.code as customer_code, c.full_name as customer_name,
       c.email as customer_email, c.phone as customer_phone, c.customer_type,
       r.masa
  from public.reservations r
  join public.customers c on c.id = r.customer_id;
comment on view public.v_reservation_list is 'CRM rezervasyon listesi: rezervasyon + müşteri adı, kodu, iletişim bilgisi ve atanan masa.';

-- ---------------------------------------------------------------------------
-- 2. SENTETİK VERİYİ BUGÜNE TAŞIMA
--    Sentetik satışlar sabit bir günde bitiyordu; "dün ne oldu?" sorusu zamanla boş kalıyordu.
--    Bu fonksiyon eksik günleri, aynı haftanın gününe denk gelen 3–6 hafta önceki örüntüden
--    tamamlar. Eklenen her satır is_synthetic = true ve source = 'seed' olarak işaretlenir.
--    Panel açılınca kendiliğinden çağrılır; eksik gün yoksa hiçbir şey yapmaz.
-- ---------------------------------------------------------------------------
create or replace function public.crm_sentetik_guncelle(p_en_fazla_gun int default 30)
returns jsonb
language plpgsql set search_path = public as $$
declare
  v_tz    constant text := 'Europe/Istanbul';
  v_today date := (now() at time zone v_tz)::date;
  v_last  date;
  v_to    date;
  v_no    int;
  d       date;
  s       date;
  v_shift interval;
  v_cust  uuid;
  v_order uuid;
  v_eksik int;
  n_sip   int := 0;
  n_mus   int := 0;
  n_rez   int := 0;
  n_x     int;
  o       record;
begin
  perform public._require_crm_admin();
  perform pg_advisory_xact_lock(20261227); -- iki sekme aynı anda açılırsa ikincisi bekler

  select max((order_at at time zone v_tz)::date) into v_last from public.orders where is_synthetic;
  if v_last is null then
    return jsonb_build_object('siparis', 0, 'musteri', 0, 'rezervasyon', 0, 'kalanGun', 0);
  end if;
  v_to := least(v_today - 1, v_last + greatest(1, least(p_en_fazla_gun, 60)));

  select coalesce(max(substring(full_name from '^Müşteri ([0-9]+)$')::int), 0) into v_no
    from public.customers where is_synthetic;

  -- Siparişler: dünün sonuna kadar
  for d in select g::date from generate_series(v_last + 1, v_to, interval '1 day') g loop
    s := d - 7 * (3 + abs(hashtext(d::text)) % 4);
    v_shift := make_interval(days => d - s);
    for o in
      select x.*, not exists (select 1 from public.orders e where e.customer_id = x.customer_id and e.order_at < x.order_at) as ilk
        from public.orders x
       where x.is_synthetic
         and x.order_at >= s::timestamp at time zone v_tz and x.order_at < (s + 1)::timestamp at time zone v_tz
       order by x.order_at
    loop
      v_cust := o.customer_id;
      if o.ilk then -- örnek günde ilk kez gelen biri → bugün de yeni bir müşteri
        v_no := v_no + 1;
        insert into public.customers (full_name, email, customer_type, acquisition_channel, university, notes, source, is_synthetic, created_at)
        select 'Müşteri ' || lpad(v_no::text, 4, '0'), 'musteri' || lpad(v_no::text, 4, '0') || '@ornek.com',
               customer_type, acquisition_channel, university, notes, 'seed', true, (d + time '10:00') at time zone v_tz
          from public.customers where id = o.customer_id
        returning id into v_cust;
        insert into public.consents (customer_id, channel, status, recorded_via, recorded_at, is_synthetic)
        select v_cust, channel, status, recorded_via, (d + time '10:00') at time zone v_tz, true
          from public.v_current_consents where customer_id = o.customer_id and channel = 'e-posta';
        n_mus := n_mus + 1;
      end if;
      insert into public.orders (customer_id, order_at, status, channel, source, is_synthetic, created_at)
      values (v_cust, o.order_at + v_shift, o.status, o.channel, 'seed', true, o.order_at + v_shift)
      returning id into v_order;
      insert into public.order_items (order_id, product_id, quantity, unit_price_at_sale_kurus, discount_kurus, is_synthetic)
      select v_order, product_id, quantity, unit_price_at_sale_kurus, discount_kurus, true
        from public.order_items where order_id = o.id;
      n_sip := n_sip + 1;
    end loop;
  end loop;

  -- Günü geçmiş sentetik rezervasyonlar sonuçlanır (gerçek kayıtlara dokunulmaz)
  update public.reservations
     set status = case when status = 'beklemede' and abs(hashtext(code)) % 9 = 0 then 'iptal'
                       when abs(hashtext(code)) % 17 = 0 then 'gelmedi' else 'geldi' end
   where is_synthetic and status in ('beklemede', 'onaylandi')
     and reservation_at < v_today::timestamp at time zone v_tz;

  -- Rezervasyonlar: eksik geçmiş günler + önümüzdeki bir hafta
  for d in select g::date from generate_series(greatest(v_last + 1, v_today - 60), v_today + 6, interval '1 day') g loop
    s := d - 7 * (3 + abs(hashtext(d::text)) % 4);
    v_shift := make_interval(days => d - s);
    select (select count(*) from public.reservations where is_synthetic and reservation_at >= s::timestamp at time zone v_tz and reservation_at < (s + 1)::timestamp at time zone v_tz)
         - (select count(*) from public.reservations where is_synthetic and reservation_at >= d::timestamp at time zone v_tz and reservation_at < (d + 1)::timestamp at time zone v_tz)
      into v_eksik;
    if v_eksik > 0 then
      insert into public.reservations (customer_id, reservation_type, reservation_at, party_size, preferred_game, event_type, group_name,
                                       souvenir_mug, notes, status, channel, source, is_synthetic, created_at, updated_at)
      select customer_id, reservation_type, reservation_at + v_shift, party_size, preferred_game, event_type, group_name, souvenir_mug, notes,
             case when d < v_today then case when status in ('beklemede', 'onaylandi') then 'geldi' else status end
                  when abs(hashtext(code || d::text)) % 10 < 3 then 'beklemede' else 'onaylandi' end,
             channel, 'seed', true, least(created_at + v_shift, now() - interval '1 hour'), least(created_at + v_shift, now() - interval '1 hour')
        from public.reservations
       where is_synthetic and reservation_at >= s::timestamp at time zone v_tz and reservation_at < (s + 1)::timestamp at time zone v_tz
       order by code limit v_eksik;
      get diagnostics n_x = row_count;
      n_rez := n_rez + n_x;
    end if;
  end loop;

  return jsonb_build_object('siparis', n_sip, 'musteri', n_mus, 'rezervasyon', n_rez, 'kalanGun', greatest(0, v_today - 1 - greatest(v_to, v_last)));
end;
$$;
comment on function public.crm_sentetik_guncelle(int) is 'Sentetik satış ve rezervasyonları bugüne kadar tamamlar (aynı hafta günü, 3–6 hafta önceki örüntü). Gerçek kayıtlara dokunmaz.';

-- ---------------------------------------------------------------------------
-- 3. GÜNLÜK SATIŞ SERİSİ — tahmin motorunun girdisi (dün dahil, bugün hariç)
-- ---------------------------------------------------------------------------
create or replace function public.crm_gunluk(p_gun int default 182)
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz    constant text := 'Europe/Istanbul';
  v_today date := (now() at time zone v_tz)::date;
  v_from  date := v_today - greatest(28, least(p_gun, 400));
begin
  perform public._require_crm_admin();
  return (
    with t as (
      select (order_at at time zone v_tz)::date as g, sum(net_kurus) as net, count(*) as adet
        from public.v_order_totals
       where status = 'tamamlandi' and order_at >= v_from::timestamp at time zone v_tz and order_at < v_today::timestamp at time zone v_tz
       group by 1)
    select jsonb_agg(jsonb_build_object('gun', d::date, 'net', coalesce(t.net, 0), 'siparis', coalesce(t.adet, 0)) order by d)
      from generate_series(v_from, v_today - 1, interval '1 day') d left join t on t.g = d::date);
end;
$$;

-- ---------------------------------------------------------------------------
-- 4. ARAMA LİSTESİ — "bugün kimi aramalıyım?"
--    Her müşterinin KENDİ geliş ritmi hesaplanır: en az 4 ayrı ziyaret günü olan müşterinin
--    ziyaretleri arasındaki ortalama gün. Ritminin 1,5 katından uzun süredir gelmeyen ama
--    120 günü aşmamış müşteriler, aylık değerine göre sıralanır. Yaklaşan rezervasyonu olan ya da
--    son 7 günde aranmış (interactions: takip) müşteriler listeye girmez.
-- ---------------------------------------------------------------------------
create or replace function public.crm_arama_listesi(p_limit int default 10)
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz    constant text := 'Europe/Istanbul';
  v_today date := (now() at time zone v_tz)::date;
begin
  perform public._require_crm_admin();
  return (
    with g as (
      select customer_id, (order_at at time zone v_tz)::date as gun, sum(net_kurus) as net
        from public.v_order_totals where status = 'tamamlandi' group by 1, 2
    ), m as (
      select customer_id, count(*) as ziyaret, max(gun) as son, sum(net) as ciro,
             (max(gun) - min(gun))::numeric / (count(*) - 1) as ritim, sum(net) / count(*) as ort
        from g group by 1 having count(*) >= 4
    ), aday as (
      select m.*, v_today - m.son as gecen, round(m.ort * 30 / greatest(m.ritim, 1)) as aylik
        from m
       where m.ritim >= 2 and v_today - m.son > greatest(m.ritim * 1.5, 7) and v_today - m.son <= 120
         and not exists (select 1 from public.reservations r where r.customer_id = m.customer_id
                          and r.status in ('beklemede', 'onaylandi') and r.reservation_at >= now())
         and not exists (select 1 from public.interactions n where n.customer_id = m.customer_id
                          and n.interaction_type = 'takip' and n.interaction_at >= now() - interval '7 days')
       order by aylik desc limit greatest(1, least(p_limit, 50))
    )
    select coalesce(jsonb_agg(jsonb_build_object(
             'kod', c.code, 'ad', c.full_name, 'telefon', c.phone, 'eposta', c.email, 'sentetik', c.is_synthetic,
             'ziyaret', a.ziyaret, 'ritimGun', round(a.ritim), 'gecenGun', a.gecen, 'sonGun', a.son,
             'aylikKurus', a.aylik, 'ciroKurus', a.ciro,
             'izinler', (select coalesce(jsonb_agg(k.channel order by k.channel), '[]') from public.v_current_consents k where k.customer_id = c.id and k.status = 'izinli'),
             'favori', (select p.name from public.orders o join public.order_items i on i.order_id = o.id join public.products p on p.id = i.product_id
                         where o.customer_id = c.id and o.status = 'tamamlandi' group by p.name order by sum(i.quantity) desc, p.name limit 1)
           ) order by a.aylik desc), '[]')
      from aday a join public.customers c on c.id = a.customer_id and c.status = 'aktif');
end;
$$;
comment on function public.crm_arama_listesi(int) is 'Kendi geliş ritmini 1,5 kattan fazla aşmış düzenli müşteriler; aylık değere göre sıralı.';

-- ---------------------------------------------------------------------------
-- 5. SEPET BİRLİKTELİĞİ — aynı siparişte beklenenden sık görülen ürün ikilileri
--    lift = ikilinin gerçek oranı / ürünler birbirinden bağımsız seçilseydi beklenen oran
-- ---------------------------------------------------------------------------
create or replace function public.crm_sepet(p_gun int default 180, p_limit int default 8)
returns jsonb
language plpgsql stable set search_path = public as $$
begin
  perform public._require_crm_admin();
  return (
    with b as materialized (
      select i.order_id, i.product_id from public.order_items i join public.orders o on o.id = i.order_id
       where o.status = 'tamamlandi' and o.order_at >= now() - make_interval(days => greatest(30, least(p_gun, 730)))
    ), n as (select count(distinct order_id)::numeric as t from b),
    s as (select product_id, count(*)::numeric as c from b group by 1),
    ikili as (
      select x.product_id as a, y.product_id as b, count(*)::numeric as c
        from b x join b y on y.order_id = x.order_id and x.product_id < y.product_id group by 1, 2
    )
    select coalesce(jsonb_agg(z.j order by z.lift desc), '[]') from (
      select i.c * n.t / (sa.c * sb.c) as lift,
             jsonb_build_object('a', pa.name, 'b', pb.name, 'siparis', i.c, 'toplam', n.t,
                                'lift', round(i.c * n.t / (sa.c * sb.c), 2),
                                'tutarKurus', pa.current_price_kurus + pb.current_price_kurus) as j
        from ikili i cross join n
        join s sa on sa.product_id = i.a join s sb on sb.product_id = i.b
        join public.products pa on pa.id = i.a join public.products pb on pb.id = i.b
       where i.c >= greatest(20, n.t * 0.01) and i.c * n.t / (sa.c * sb.c) > 1.05
         and pa.category <> pb.category and pa.active and pb.active
       order by 1 desc limit greatest(1, least(p_limit, 30))) z);
end;
$$;

-- ---------------------------------------------------------------------------
-- 6. KAZANIM KANALI — hangi kanaldan gelen müşteri daha değerli?
-- ---------------------------------------------------------------------------
create or replace function public.crm_kanal()
returns jsonb
language plpgsql stable set search_path = public as $$
begin
  perform public._require_crm_admin();
  return (
    select coalesce(jsonb_agg(jsonb_build_object('kanal', kanal, 'musteri', musteri, 'alisveris', alan, 'tekrar', tekrar, 'ciroKurus', ciro,
                                                 'kisiBasiKurus', case when alan > 0 then round(ciro / alan) else 0 end) order by ciro desc), '[]')
      from (select c.acquisition_channel as kanal, count(*) as musteri,
                   count(*) filter (where m.order_count > 0) as alan, count(*) filter (where m.order_count > 1) as tekrar,
                   coalesce(sum(m.revenue_kurus), 0) as ciro
              from public.customers c left join public.v_customer_metrics m on m.customer_id = c.id group by 1) z);
end;
$$;

-- ---------------------------------------------------------------------------
-- 7. GÜNÜN ÖZETİ — brifing ve yönetici asistanının okuduğu TEK veri kaynağı
--    Yapay zekâya giden veride ad, telefon ve e-posta YOKTUR; müşteriler yalnızca koduyla geçer.
-- ---------------------------------------------------------------------------
create or replace function public.crm_ozet()
returns jsonb
language plpgsql stable set search_path = public as $$
declare
  v_tz    constant text := 'Europe/Istanbul';
  v_today date := (now() at time zone v_tz)::date;
  v_t0    timestamptz := v_today::timestamp at time zone v_tz;
  r       jsonb;
begin
  perform public._require_crm_admin();
  with ord as materialized (
    select order_id, net_kurus as net, (order_at at time zone v_tz)::date as gun, extract(hour from order_at at time zone v_tz)::int as saat
      from public.v_order_totals where status = 'tamamlandi' and order_at >= v_t0 - interval '61 days' and order_at < v_t0
  ), kalem as materialized (
    select o.gun, p.name, p.category, i.quantity as adet, i.quantity * i.unit_price_at_sale_kurus - i.discount_kurus as net
      from ord o join public.order_items i on i.order_id = o.order_id join public.products p on p.id = i.product_id
  ), urun as (
    select p.name, coalesce(sum(k.adet) filter (where k.gun >= v_today - 30), 0) as adet,
           coalesce(sum(k.adet) filter (where k.gun < v_today - 30 and k.gun >= v_today - 60), 0) as onceki,
           coalesce(sum(k.net) filter (where k.gun >= v_today - 30), 0) as net
      from public.products p left join kalem k on k.name = p.name where p.active and p.category <> 'magaza' group by p.name
  ), rez as materialized (
    select code, reservation_at, party_size, status, reservation_type, (reservation_at at time zone v_tz)::date as gun
      from public.reservations where reservation_at >= v_t0 and status in ('beklemede', 'onaylandi', 'geldi')
  )
  select jsonb_build_object(
    'bugun', v_today,
    'dun', (select jsonb_build_object('netKurus', coalesce(sum(net), 0), 'siparis', count(*)) from ord where gun = v_today - 1),
    'dunBeklenen', (select jsonb_build_object('netKurus', round(coalesce(sum(net), 0) / 4.0), 'siparis', round(count(*) / 4.0, 1))
                      from ord where gun in (v_today - 8, v_today - 15, v_today - 22, v_today - 29)),
    'son7', (select jsonb_build_object('netKurus', coalesce(sum(net), 0), 'siparis', count(*)) from ord where gun >= v_today - 7),
    'onceki7', (select jsonb_build_object('netKurus', coalesce(sum(net), 0), 'siparis', count(*)) from ord where gun < v_today - 7 and gun >= v_today - 14),
    'son30', (select jsonb_build_object('netKurus', coalesce(sum(net), 0), 'siparis', count(*)) from ord where gun >= v_today - 30),
    'onceki30', (select jsonb_build_object('netKurus', coalesce(sum(net), 0), 'siparis', count(*)) from ord where gun < v_today - 30 and gun >= v_today - 60),
    'yeniMusteri7', (select count(*) from public.customers where created_at >= v_t0 - interval '7 days'),
    'gunluk', (select coalesce(jsonb_agg(jsonb_build_object('gun', d::date, 'netKurus', coalesce(x.net, 0), 'siparis', coalesce(x.adet, 0)) order by d), '[]')
                 from generate_series(v_today - 14, v_today - 1, interval '1 day') d
                 left join (select gun, sum(net) as net, count(*) as adet from ord group by 1) x on x.gun = d::date),
    'haftaninGunleri', (select coalesce(jsonb_agg(jsonb_build_object('gun', z.dow, 'ortNetKurus', round(z.net / 8.0)) order by z.dow), '[]')
                          from (select extract(isodow from gun)::int as dow, sum(net) as net from ord where gun >= v_today - 56 group by 1) z),
    'saatler', (select coalesce(jsonb_agg(jsonb_build_object('saat', z.saat, 'siparis', z.adet) order by z.saat), '[]')
                  from (select saat, count(*) as adet from ord where gun >= v_today - 30 group by 1) z),
    'kategoriler', (select coalesce(jsonb_agg(jsonb_build_object('kategori', z.category, 'netKurus', z.net, 'adet', z.adet) order by z.net desc), '[]')
                      from (select category, sum(net) as net, sum(adet) as adet from kalem where gun >= v_today - 30 group by 1) z),
    'cokSatan', (select coalesce(jsonb_agg(to_jsonb(z) order by z.adet desc, z.name), '[]') from (select * from urun order by adet desc, name limit 8) z),
    'azSatan', (select coalesce(jsonb_agg(to_jsonb(z) order by z.adet, z.name), '[]') from (select * from urun where adet > 0 order by adet, name limit 5) z),
    'segmentler', (select coalesce(jsonb_object_agg(segment, adet), '{}') from (select segment, count(*) as adet from public.v_customer_rfm group by 1) z),
    'kanallar', public.crm_kanal(),
    'rezervasyon', jsonb_build_object(
      'bugun', (select jsonb_build_object('adet', count(*), 'kisi', coalesce(sum(party_size), 0)) from rez where gun = v_today),
      'yarin', (select jsonb_build_object('adet', count(*), 'kisi', coalesce(sum(party_size), 0)) from rez where gun = v_today + 1),
      'hafta', (select jsonb_build_object('adet', count(*), 'kisi', coalesce(sum(party_size), 0)) from rez where gun < v_today + 7),
      'onayBekleyen', (select count(*) from rez where status = 'beklemede' and reservation_at >= now()),
      'siradaki', (select coalesce(jsonb_agg(to_jsonb(z) order by z.zaman), '[]') from (
                     select code as kod, reservation_at as zaman, party_size as kisi, status as durum, reservation_type as tur
                       from rez where reservation_at >= now() and status <> 'geldi' order by reservation_at limit 8) z)),
    'mesaj', (select jsonb_build_object('acik', count(*), 'yuksek', count(*) filter (where priority = 'yuksek'),
                                        'sikayet', count(*) filter (where ticket_type = 'sikayet'),
                                        'enEskiGun', coalesce(v_today - min((created_at at time zone v_tz)::date), 0))
                from public.tickets where status in ('yeni', 'islemde')),
    'bardak', (select count(*) from public.mug_orders where status = 'alindi'),
    'kampanyalar', (select coalesce(jsonb_agg(jsonb_build_object('ad', z.name, 'durum', z.status, 'segment', z.target_segment, 'kanal', z.channel,
                             'indirim', z.discount_pct, 'hedef', z.targeted, 'acilan', z.opened, 'siparis', z.order_count, 'ciroKurus', z.revenue_kurus)), '[]')
                      from (select * from public.v_campaign_stats order by start_date desc limit 6) z),
    'arama', (select coalesce(jsonb_agg(x - 'ad' - 'telefon' - 'eposta'), '[]') from jsonb_array_elements(public.crm_arama_listesi(8)) x),
    'sepet', public.crm_sepet(180, 5)
  ) into r;
  return r;
end;
$$;
comment on function public.crm_ozet() is 'Günün özeti: brifing ve yönetici asistanı bu veriyi okur. Kişisel veri (ad, telefon, e-posta) içermez.';

-- ---------------------------------------------------------------------------
-- 8. YETKİLER
-- ---------------------------------------------------------------------------
do $$
declare f text;
begin
  foreach f in array array['crm_sentetik_guncelle(int)', 'crm_gunluk(int)', 'crm_arama_listesi(int)', 'crm_sepet(int, int)', 'crm_kanal()', 'crm_ozet()'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- Bitti. Kontrol: CRM panelini açın; "Net satış" grafiği düne kadar dolmalı.
