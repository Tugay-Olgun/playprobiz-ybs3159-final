-- =============================================================================
-- Play ProBiz — 03 · Sentetik veri üreticisi (İstem 12)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: 01_schema.sql → 02_katalog.sql → seed/03_sentetik_veri.sql
--                    → 04_crm_analitik.sql
-- Sabit seed : setseed(0.20261120)  → her çalıştırmada aynı veri üretilir.
-- Zaman aralığı: 15.09.2025 (açılış) – 19.12.2026 (geçmiş), 21.12.2026 – 10.01.2027
--               arası yalnızca ileri tarihli rezervasyonlar.
-- Bütün kayıtlar is_synthetic = true, source = 'seed'. Müşteriler "Müşteri 0001" gibi
-- adlandırılır. Siteden gelen gerçek kayıtlara (is_synthetic = false) dokunulmaz.
-- Betik tekrar çalıştırılırsa sentetik veri zaten var diye hiçbir şey yapmaz.
--
-- Tutarlılık kuralları:
--   * Müşterinin ilk siparişi/rezervasyonu kayıt tarihinden (created_at) önce olamaz.
--   * İptal edilen veya gelinmeyen rezervasyonun siparişi yoktur.
--   * Sipariş saatleri çalışma saatleri içindedir (hafta içi 11:00–22:30, hafta sonu 11:00–23:30).
--   * Tutarlar pozitif; indirim satır tutarını aşmaz. Satış fiyatı, 01.03.2026'daki
--     zamdan önce güncel fiyatın %85'idir (satış anındaki fiyat saklanır).
--   * Kampanya indirimi yalnızca kampanya tarihlerinde, e-posta izni olan ve kampanya
--     e-postasına tıklayan müşterinin siparişine uygulanır.
-- =============================================================================

do $seed$
declare
  c_anchor      constant date := date '2026-12-20';           -- "bugün" (veri üretim tarihi)
  c_open        constant date := date '2025-09-15';           -- kafenin açılışı
  c_price_hike  constant date := date '2026-03-01';           -- menü zammı
  c_tz          constant text := 'Europe/Istanbul';
  c_staff       constant text[] := array['Ayça Bekçi', 'Tugay Olgun', 'Buse Naz Yürek'];
  c_unis        constant text[] := array['Bandırma Onyedi Eylül Üniversitesi', 'Bandırma Onyedi Eylül Üniversitesi',
                                         'Bandırma Onyedi Eylül Üniversitesi', 'Bandırma Onyedi Eylül Üniversitesi',
                                         'Balıkesir Üniversitesi', 'Anadolu Üniversitesi (AÖF)'];
  c_games       constant text[] := array['Catan', 'Monopoly', 'UNO', 'Tabu', 'Jenga', 'Dixit', 'Codenames', 'Paramanya', 'Scrabble'];
  c_events      constant text[] := array['Kutu Oyunu Turnuvası', 'Dönem Başı Tanışma Gecesi', 'Doğum Günü Kutlaması',
                                         'Kulüp Toplantısı', 'Mezuniyet Buluşması', 'Quiz Gecesi'];

  v_n           int := 0;
  v_persona     text;
  v_r           double precision;
  v_join        date;
  v_end         date;
  v_gap         double precision;
  v_maxv        int;
  v_day         date;
  v_first       boolean;
  v_cnt         int;
  v_hour        int;
  v_min         int;
  v_at          timestamptz;
  v_party       int;
  v_has_res     boolean;
  v_res_status  text;
  v_cust        record;
  v_vis         record;
  v_order_id    uuid;
  v_res_id      uuid;
  v_camp        record;
  v_camp_id     uuid;
  v_pct         int;
  v_k           int;
  v_q           int;
  v_left        int;
  v_pid         uuid;
  v_price       int;
  v_used        uuid[];
  v_drinks_hot  uuid[];
  v_drinks_cold uuid[];
  v_desserts    uuid[];
  v_merch       uuid[];
  v_price_map   jsonb;
  v_tid         uuid;
  v_created     timestamptz;
  v_type        text;
  v_cat         text;
  v_msg         text;
  v_status      text;
begin
  if exists (select 1 from public.customers where is_synthetic) then
    raise notice 'Sentetik veri zaten yüklü; betik hiçbir şey yapmadı.';
    return;
  end if;
  if (select count(*) from public.products) < 28 then
    raise exception 'Önce 02_katalog.sql çalıştırılmalı (ürün kataloğu eksik).';
  end if;

  perform setseed(0.20261120);

  -- Ürün listeleri (sabit sıralı, seed ile birlikte belirleyici)
  select array_agg(id order by slug) into v_drinks_hot  from public.products where category = 'sicak-icecek';
  select array_agg(id order by slug) into v_drinks_cold from public.products where category = 'soguk-icecek';
  select array_agg(id order by slug) into v_desserts    from public.products where category = 'konsept-tatli';
  select array_agg(id order by slug) into v_merch       from public.products where category = 'magaza';
  select jsonb_object_agg(id::text, current_price_kurus) into v_price_map from public.products;

  -- ---------------------------------------------------------------------------
  -- 1. KAMPANYALAR
  -- ---------------------------------------------------------------------------
  insert into public.campaigns (name, description, start_date, end_date, channel, target_segment, discount_pct, budget_kurus, is_synthetic) values
    ('Hoş Geldin Dönemi', 'Açılışın ilk haftalarında gelen öğrencilere tatlı + içecekte indirim.', '2025-10-06', '2025-10-26', 'e-posta', 'Yeni Müşteriler', 10, 150000, true),
    ('Vize Haftası Kahve + Tatlı', 'Vize haftasında ders çalışan öğrencilere kahve ve tatlı indirimi.', '2025-11-10', '2025-11-23', 'e-posta', 'Tüm izinli müşteriler', 15, 120000, true),
    ('Final Maratonu Gece Kartı', 'Final döneminde akşam 20:00 sonrası sıcak içecek indirimi.', '2026-01-05', '2026-01-25', 'sms', 'Sadık Müşteriler', 15, 90000, true),
    ('Sevgililer Günü Duo Masa', 'İki kişilik masalara iki tatlı + iki içecek paketi.', '2026-02-09', '2026-02-15', 'e-posta', 'Tüm izinli müşteriler', 20, 80000, true),
    ('Bahar Turnuvası', 'Üniversite toplulukları arası UNO ve Catan turnuvası.', '2026-03-16', '2026-04-05', 'universite-toplulugu', 'Topluluklar', 10, 200000, true),
    ('Final Haftası Soğuk Kahve', 'Sıcak final haftasında soğuk içeceklerde indirim.', '2026-06-01', '2026-06-21', 'e-posta', 'Tüm izinli müşteriler', 15, 100000, true),
    ('Yeni Dönem Geri Dönüş', 'Bir süredir gelmeyen öğrencilere yeni dönem davet indirimi.', '2026-09-21', '2026-10-11', 'e-posta', 'Kaybedilmek Üzere', 20, 130000, true),
    ('Yılbaşı Oyun Gecesi', 'Yılbaşı haftalarında grup masalarına tatlı ikramı.', '2026-12-01', '2026-12-31', 'e-posta', 'Şampiyonlar', 10, 110000, true);

  -- ---------------------------------------------------------------------------
  -- 2. MÜŞTERİ PERSONALARI (geçici tablo)
  --    sadik-oyuncu %15 · hafta-sonu-grubu %25 · sinav-donemi %20 · kesifci %25 · kayip %15
  --    + 20 üniversite topluluğu
  -- ---------------------------------------------------------------------------
  create temp table s_cust (
    n int primary key, persona text, ctype text, join_d date, end_d date, gap double precision, maxv int,
    email text, phone text, channel text, university text, consent_email boolean, consent_sms boolean,
    cid uuid
  ) on commit drop;

  for i in 1..420 loop
    v_r := random();
    if i > 400 then
      v_persona := 'topluluk';
    elsif v_r < 0.15 then v_persona := 'sadik-oyuncu';
    elsif v_r < 0.40 then v_persona := 'hafta-sonu-grubu';
    elsif v_r < 0.60 then v_persona := 'sinav-donemi';
    elsif v_r < 0.85 then v_persona := 'kesifci';
    else v_persona := 'kayip';
    end if;

    -- Bitiş tarihi (kayıp müşteriler 4–9 ay önce gelmeyi bırakır)
    if v_persona = 'kayip' then
      v_end := c_anchor - (120 + floor(random() * 150))::int;
    else
      v_end := c_anchor - 1;
    end if;

    -- Katılım tarihi: dönem başlarında (Eyl–Eki, Şub–Mar) daha yoğun; yazın seyrek
    loop
      v_join := c_open + floor(random() * ((v_end - 14) - c_open + 1))::int;
      v_r := case extract(month from v_join)::int
               when 9 then 1.0 when 10 then 1.0 when 2 then 0.9 when 3 then 0.9
               when 11 then 0.6 when 12 then 0.5 when 1 then 0.5 when 4 then 0.6 when 5 then 0.5
               when 6 then 0.4 else 0.15 end;
      exit when random() < v_r;
    end loop;
    if v_persona = 'kayip' and v_join > v_end - 60 then
      v_join := greatest(c_open, v_end - 60 - floor(random() * 90)::int);
    end if;

    insert into s_cust values (
      i, v_persona,
      case when v_persona = 'topluluk' then 'topluluk' else 'bireysel' end,
      v_join, v_end,
      case v_persona when 'sadik-oyuncu' then 6 when 'hafta-sonu-grubu' then 12 when 'sinav-donemi' then 8
                     when 'kesifci' then 40 when 'kayip' then 8 else 40 end,
      case v_persona when 'kesifci' then 1 + floor(random() * 3)::int else 500 end,
      null, null,
      case when v_persona = 'topluluk' then 'universite-toplulugu'
           else (array['instagram', 'instagram', 'instagram', 'yerinde', 'yerinde', 'tavsiye', 'tavsiye',
                       'web-sitesi', 'web-sitesi', 'universite-toplulugu'])[1 + floor(random() * 10)::int] end,
      c_unis[1 + floor(random() * array_length(c_unis, 1))::int],
      random() < 0.62, random() < 0.35,
      null
    );
  end loop;

  -- İletişim bilgisi: %85 e-posta, %70 telefon, en az biri mutlaka var
  update s_cust set
    email = case when ctype = 'topluluk' or random() < 0.85
                 then case when ctype = 'topluluk' then format('topluluk%s@ogrenci.ornek.edu.tr', lpad((n - 400)::text, 2, '0'))
                           else format('musteri%s@ornek.com', lpad(n::text, 4, '0')) end end,
    phone = case when random() < 0.70 then format('05%s %s %s %s', 30 + floor(random() * 30)::int,
                                                  lpad(floor(random() * 1000)::int::text, 3, '0'),
                                                  lpad(floor(random() * 100)::int::text, 2, '0'),
                                                  lpad(floor(random() * 100)::int::text, 2, '0')) end;
  update s_cust set phone = format('0555 %s %s %s', lpad((n % 1000)::text, 3, '0'), lpad((n % 97)::text, 2, '0'), lpad((n % 89)::text, 2, '0'))
   where email is null and phone is null;
  update s_cust set consent_email = false where email is null;
  update s_cust set consent_sms = false where phone is null;

  -- Müşterileri katılım tarihine göre sırayla ekle (MUS- kodları kronolojik olsun)
  for v_cust in select * from s_cust order by join_d, n loop
    insert into public.customers (full_name, email, phone, customer_type, acquisition_channel, university,
                                  status, notes, source, is_synthetic, created_at)
    values (
      case when v_cust.ctype = 'topluluk' then format('Topluluk %s', lpad((v_cust.n - 400)::text, 2, '0'))
           else format('Müşteri %s', lpad(v_cust.n::text, 4, '0')) end,
      v_cust.email, v_cust.phone, v_cust.ctype, v_cust.channel, v_cust.university,
      'aktif', format('Sentetik persona: %s', v_cust.persona), 'seed', true,
      (greatest(c_open, v_cust.join_d - floor(random() * 4)::int)::timestamp + time '10:00') at time zone c_tz
    )
    returning id into v_order_id;
    update s_cust set cid = v_order_id where n = v_cust.n;
  end loop;

  -- ---------------------------------------------------------------------------
  -- 3. İLETİŞİM İZİNLERİ (kayıt anında; bir kısmı sonra geri çekilir)
  -- ---------------------------------------------------------------------------
  insert into public.consents (customer_id, channel, status, recorded_via, recorded_at, is_synthetic)
  select z.cid, 'e-posta', case when z.consent_email then 'izinli' else 'reddetti' end,
         (array['web-formu', 'web-rezervasyon', 'yerinde', 'crm'])[1 + floor(random() * 4)::int],
         z.created_at + interval '5 minutes', true
    from (select c.cid, c.consent_email, cu.created_at from s_cust c join public.customers cu on cu.id = c.cid
           where c.email is not null order by c.n) z;
  insert into public.consents (customer_id, channel, status, recorded_via, recorded_at, is_synthetic)
  select z.cid, 'sms', case when z.consent_sms then 'izinli' else 'reddetti' end,
         (array['yerinde', 'crm', 'web-rezervasyon'])[1 + floor(random() * 3)::int],
         z.created_at + interval '6 minutes', true
    from (select c.cid, c.consent_sms, cu.created_at from s_cust c join public.customers cu on cu.id = c.cid
           where c.phone is not null order by c.n) z;

  -- ---------------------------------------------------------------------------
  -- 4. KAMPANYA OLAYLARI (e-posta / SMS / topluluk kampanyaları) — siparişlerden ÖNCE üretilir
  --    Hedef: kampanya başlamadan önce kayıtlı, o kanalda izinli (topluluk kampanyasında
  --    üniversite toplulukları), hâlâ gelen müşterilerin ~%70'i.
  --    Zincir: hedeflendi → gönderildi (%97) → açıldı (%52) → tıklandı (%38).
  --    Açıp tıklamayanların ~%2'si izinden çıkar; izni geri çekilir ve sonraki kampanyalarda hedeflenmez.
  -- ---------------------------------------------------------------------------
  -- Not: rastgele seçimler her zaman müşteri numarasına (n) göre sıralı listede yapılır;
  -- uuid sırasına göre yapılsaydı aynı seed farklı veri üretirdi.
  for v_camp in select * from public.campaigns where is_synthetic and channel in ('e-posta', 'sms', 'universite-toplulugu') order by start_date loop
    insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
    select v_camp.id, z.cid, (v_camp.start_date - 2)::timestamp at time zone c_tz + interval '10 hours', 'hedeflendi', true
      from (select c.cid, c.n
              from s_cust c join public.customers cu on cu.id = c.cid
             where cu.created_at < ((v_camp.start_date - 2)::timestamp at time zone c_tz)
               and c.end_d >= v_camp.start_date - 30
               and (case v_camp.channel when 'sms' then c.consent_sms
                                        when 'universite-toplulugu' then c.ctype = 'topluluk'
                                        else c.consent_email end)
               and not exists (select 1 from public.campaign_events u where u.customer_id = c.cid and u.event_type = 'izinden-cikti')
             order by c.n) z
     where random() < 0.70;
    insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
    select v_camp.id, z.customer_id, (v_camp.start_date - 1)::timestamp at time zone c_tz + interval '11 hours', 'gonderildi', true
      from (select e.customer_id from public.campaign_events e join s_cust c on c.cid = e.customer_id
             where e.campaign_id = v_camp.id and e.event_type = 'hedeflendi' order by c.n) z
     where random() < 0.97;
    insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
    select v_camp.id, z.customer_id, z.event_at + make_interval(hours => 1 + floor(random() * 60)::int), 'acildi', true
      from (select e.customer_id, e.event_at from public.campaign_events e join s_cust c on c.cid = e.customer_id
             where e.campaign_id = v_camp.id and e.event_type = 'gonderildi' order by c.n) z
     where random() < 0.52;
    insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
    select v_camp.id, z.customer_id, z.event_at + make_interval(mins => 1 + floor(random() * 120)::int), 'tiklandi', true
      from (select e.customer_id, e.event_at from public.campaign_events e join s_cust c on c.cid = e.customer_id
             where e.campaign_id = v_camp.id and e.event_type = 'acildi' order by c.n) z
     where random() < 0.38;
    with cikan as (
      select z.customer_id, z.event_at + interval '5 minutes' as at
        from (select e.customer_id, e.event_at from public.campaign_events e join s_cust c on c.cid = e.customer_id
               where e.campaign_id = v_camp.id and e.event_type = 'acildi'
                 and not exists (select 1 from public.campaign_events t where t.campaign_id = v_camp.id
                                   and t.customer_id = e.customer_id and t.event_type = 'tiklandi')
               order by c.n) z
       where random() < 0.02
    ), ins as (
      insert into public.campaign_events (campaign_id, customer_id, event_at, event_type, is_synthetic)
      select v_camp.id, customer_id, at, 'izinden-cikti', true from cikan
      returning customer_id, event_at
    )
    insert into public.consents (customer_id, channel, status, recorded_via, recorded_at, is_synthetic)
    select customer_id, case when v_camp.channel = 'sms' then 'sms' else 'e-posta' end, 'geri-cekti', 'web-bulten', event_at, true from ins;
  end loop;

  -- ---------------------------------------------------------------------------
  -- 5. ZİYARETLER → rezervasyon + sipariş + sipariş kalemleri
  -- ---------------------------------------------------------------------------
  create temp table s_visit (
    vid serial primary key, n int, cid uuid, persona text, at timestamptz, party int,
    has_res boolean, res_status text, res_type text
  ) on commit drop;

  for v_cust in select * from s_cust order by n loop
    v_day := v_cust.join_d;
    v_first := true;
    v_cnt := 0;
    loop
      if not v_first then
        v_day := v_day + greatest(1, round(-ln(1 - random()) * v_cust.gap))::int;
      end if;
      exit when v_day > v_cust.end_d or v_cnt >= v_cust.maxv;

      if not v_first then
        -- Yaz tatili: öğrencilerin çoğu şehirde değil
        continue when extract(month from v_day) in (7, 8) and random() < 0.75;
        -- Sınav dönemi personası yalnızca vize/final aylarında yoğun
        continue when v_cust.persona = 'sinav-donemi' and extract(month from v_day) not in (11, 12, 1, 4, 5, 6) and random() < 0.7;
        -- Hafta sonu grubu: ziyaret günü cumartesi/pazara kayar
        if v_cust.persona in ('hafta-sonu-grubu', 'topluluk') and extract(isodow from v_day) < 6 then
          v_day := v_day + (6 - extract(isodow from v_day)::int) + (case when random() < 0.4 then 1 else 0 end);
          exit when v_day > v_cust.end_d;
        end if;
      end if;
      v_first := false;

      -- Saat: personaya göre; çalışma saatleri içinde
      v_hour := case v_cust.persona
                  when 'sinav-donemi' then 11 + floor(random() * 9)::int
                  when 'hafta-sonu-grubu' then 13 + floor(random() * 10)::int
                  when 'topluluk' then 17 + floor(random() * 5)::int
                  else 14 + floor(random() * 9)::int end;
      v_min := floor(random() * 60)::int;
      if v_hour >= 22 then
        if extract(isodow from v_day) < 6 then v_hour := 22; v_min := least(v_min, 30);
        else v_min := least(v_min, 59); end if;
      end if;
      v_at := (v_day::timestamp + make_time(v_hour, v_min, 0)) at time zone c_tz;

      v_party := case v_cust.persona
                   when 'sinav-donemi' then 1 + floor(random() * 2)::int
                   when 'hafta-sonu-grubu' then 3 + floor(random() * 5)::int
                   when 'sadik-oyuncu' then 1 + floor(random() * 4)::int
                   when 'topluluk' then 8 + floor(random() * 33)::int
                   else 2 + floor(random() * 3)::int end;

      v_has_res := case v_cust.persona
                     when 'topluluk' then true
                     when 'hafta-sonu-grubu' then random() < 0.6
                     when 'sadik-oyuncu' then random() < 0.3
                     else random() < 0.1 end;
      v_res_status := null;
      if v_has_res then
        v_r := random();
        v_res_status := case when v_r < 0.05 then 'gelmedi' when v_r < 0.11 then 'iptal' else 'geldi' end;
      end if;

      insert into s_visit (n, cid, persona, at, party, has_res, res_status, res_type)
      values (v_cust.n, v_cust.cid, v_cust.persona, v_at, v_party, v_has_res, v_res_status,
              case when v_cust.persona = 'topluluk' then 'etkinlik' else 'masa' end);
      v_cnt := v_cnt + 1;
    end loop;
  end loop;

  -- İleri tarihli rezervasyonlar (21.12.2026 – 10.01.2027): beklemede / onaylandı
  insert into s_visit (n, cid, persona, at, party, has_res, res_status, res_type)
  select c.n, c.cid, c.persona,
         ((c_anchor + 1 + floor(random() * 21)::int)::timestamp + make_time(17 + floor(random() * 5)::int, (array[0, 30])[1 + floor(random() * 2)::int], 0)) at time zone c_tz,
         case when c.persona = 'topluluk' then 10 + floor(random() * 30)::int else 2 + floor(random() * 5)::int end,
         true, case when random() < 0.55 then 'beklemede' else 'onaylandi' end,
         case when c.persona = 'topluluk' then 'etkinlik' else 'masa' end
    from (select * from s_cust where persona in ('sadik-oyuncu', 'hafta-sonu-grubu', 'topluluk') order by n) c
   where random() < 0.35;

  -- Ziyaretleri tarih sırasıyla işle (RZV- ve SIP- kodları kronolojik olsun)
  for v_vis in select * from s_visit order by at, vid loop
    v_res_id := null;
    if v_vis.has_res then
      -- Talep, ziyaretten 2–72 saat önce (ileri tarihli olanlar son 10 gün içinde) oluşturulur
      select greatest(cu.created_at,
                      case when v_vis.at >= (c_anchor::timestamp at time zone c_tz)
                           then (c_anchor::timestamp at time zone c_tz) - make_interval(hours => 1 + floor(random() * 240)::int)
                           else v_vis.at - make_interval(hours => 2 + floor(random() * 70)::int) end)
        into v_created from public.customers cu where cu.id = v_vis.cid;
      insert into public.reservations (customer_id, reservation_type, reservation_at, party_size, preferred_game,
                                       event_type, group_name, souvenir_mug, notes, status, channel, assignee,
                                       source, is_synthetic, created_at, updated_at)
      select v_vis.cid, v_vis.res_type,
             date_trunc('hour', v_vis.at) + case when extract(minute from v_vis.at) >= 30 then interval '30 minutes' else interval '0' end,
             case when v_vis.res_type = 'masa' then least(v_vis.party, 14) else greatest(6, least(v_vis.party, 80)) end,
             case when random() < 0.7 then c_games[1 + floor(random() * array_length(c_games, 1))::int] end,
             case when v_vis.res_type = 'etkinlik' then c_events[1 + floor(random() * array_length(c_events, 1))::int] end,
             case when v_vis.res_type = 'etkinlik' then format('%s Etkinlik Grubu', cu.full_name) end,
             v_vis.res_type = 'etkinlik' and random() < 0.4,
             null, v_vis.res_status,
             (array['web-sitesi', 'web-sitesi', 'web-sitesi', 'web-sitesi', 'telefon', 'telefon', 'whatsapp', 'whatsapp', 'yerinde', 'mobil-uygulama'])[1 + floor(random() * 10)::int],
             case when v_vis.res_status <> 'beklemede' then c_staff[1 + floor(random() * 3)::int] end,
             'seed', true,
             v_created, case when v_vis.res_status in ('beklemede', 'onaylandi') then v_created else v_vis.at + interval '2 hours' end
        from public.customers cu where cu.id = v_vis.cid
      returning id into v_res_id;
    end if;

    -- Sipariş yalnızca gerçekleşen ziyaretlerde (geldi ya da rezervasyonsuz), geçmiş tarihlerde
    continue when v_vis.at >= (c_anchor::timestamp at time zone c_tz);
    continue when v_vis.has_res and v_vis.res_status <> 'geldi';

    -- Kampanya indirimi: ziyaret tarihi kampanya aralığında ve müşteri o kampanyanın
    -- e-postasına/SMS'ine ziyaretten ÖNCE tıklamışsa %90 olasılıkla uygulanır.
    v_camp_id := null;
    v_pct := 0;
    select k.id, k.discount_pct into v_camp_id, v_pct
      from public.campaigns k
      join public.campaign_events e on e.campaign_id = k.id and e.customer_id = v_vis.cid
                                   and e.event_type = 'tiklandi' and e.event_at < v_vis.at
     where k.is_synthetic
       and (v_vis.at at time zone c_tz)::date between k.start_date and k.end_date
     order by k.start_date limit 1;
    if v_camp_id is null or random() >= 0.90 then
      v_camp_id := null;
      v_pct := 0;
    end if;

    v_r := random();
    insert into public.orders (customer_id, reservation_id, campaign_id, order_at, status, channel, source, is_synthetic, created_at)
    values (v_vis.cid, v_res_id, v_camp_id, v_vis.at,
            case when v_r < 0.965 then 'tamamlandi' when v_r < 0.99 then 'iptal' else 'iade' end,
            case when v_vis.res_type = 'etkinlik' and v_vis.has_res then 'etkinlik'
                 when random() < 0.08 then 'gel-al' else 'masa' end,
            'seed', true, v_vis.at)
    returning id into v_order_id;

    -- Kalemler: kişi başı bir içecek (yazın soğuk ağırlıklı), tatlılar, ara sıra mağaza ürünü
    v_used := '{}';
    v_left := v_vis.party;
    v_k := 0;
    while v_left > 0 and v_k < 3 loop
      if extract(month from (v_vis.at at time zone c_tz)) between 5 and 9 then
        v_pid := case when random() < 0.65 then v_drinks_cold[1 + floor(random() * array_length(v_drinks_cold, 1))::int]
                      else v_drinks_hot[1 + floor(random() * array_length(v_drinks_hot, 1))::int] end;
      else
        v_pid := case when random() < 0.75 then v_drinks_hot[1 + floor(random() * array_length(v_drinks_hot, 1))::int]
                      else v_drinks_cold[1 + floor(random() * array_length(v_drinks_cold, 1))::int] end;
      end if;
      v_k := v_k + 1;
      continue when v_pid = any (v_used);
      v_q := case when v_k = 3 then v_left else 1 + floor(random() * v_left)::int end;
      v_used := v_used || v_pid;
      v_left := v_left - v_q;
      v_price := (v_price_map ->> v_pid::text)::int;
      if (v_vis.at at time zone c_tz)::date < c_price_hike then v_price := round(v_price * 0.85 / 500.0)::int * 500; end if;
      insert into public.order_items (order_id, product_id, quantity, unit_price_at_sale_kurus, discount_kurus, is_synthetic)
      values (v_order_id, v_pid, least(v_q, 99), v_price, round(least(v_q, 99) * v_price * v_pct / 100.0)::int, true);
    end loop;

    v_q := case when v_vis.persona = 'sinav-donemi' then (case when random() < 0.45 then 1 else 0 end)
                else greatest(1, ceil(v_vis.party * (0.4 + random() * 0.5))::int) end;
    v_k := 0;
    while v_q > 0 and v_k < 4 loop
      v_pid := v_desserts[1 + floor(random() * array_length(v_desserts, 1))::int];
      v_k := v_k + 1;
      continue when v_pid = any (v_used);
      v_left := case when v_k >= 3 then v_q else 1 + floor(random() * v_q)::int end;
      v_used := v_used || v_pid;
      v_q := v_q - v_left;
      v_price := (v_price_map ->> v_pid::text)::int;
      if (v_vis.at at time zone c_tz)::date < c_price_hike then v_price := round(v_price * 0.85 / 500.0)::int * 500; end if;
      insert into public.order_items (order_id, product_id, quantity, unit_price_at_sale_kurus, discount_kurus, is_synthetic)
      values (v_order_id, v_pid, least(v_left, 99), v_price, round(least(v_left, 99) * v_price * v_pct / 100.0)::int, true);
    end loop;

    if random() < (case when v_vis.res_type = 'etkinlik' then 0.35 else 0.04 end) then
      v_pid := v_merch[1 + floor(random() * array_length(v_merch, 1))::int];
      if not v_pid = any (v_used) then
        v_q := case when v_vis.res_type = 'etkinlik' then 2 + floor(random() * 10)::int else 1 end;
        v_price := (v_price_map ->> v_pid::text)::int;
        if (v_vis.at at time zone c_tz)::date < c_price_hike then v_price := round(v_price * 0.85 / 500.0)::int * 500; end if;
        insert into public.order_items (order_id, product_id, quantity, unit_price_at_sale_kurus, discount_kurus, is_synthetic)
        values (v_order_id, v_pid, v_q, v_price, 0, true);
      end if;
    end if;
  end loop;

  -- ---------------------------------------------------------------------------
  -- 6. DESTEK KAYITLARI (mesajlar) + işlem geçmişi
  -- ---------------------------------------------------------------------------
  for v_vis in
    select v.* from s_visit v
     where v.at < (c_anchor::timestamp at time zone c_tz)
       and random() < (case when v.at > (c_anchor::timestamp at time zone c_tz) - interval '30 days' then 0.12 else 0.03 end)
     order by v.at, v.vid
  loop
    v_r := random();
    v_type := case when v_vis.persona = 'topluluk' and v_r < 0.5 then 'is-birligi'
                   when v_r < 0.28 then 'soru' when v_r < 0.46 then 'talep' when v_r < 0.60 then 'oneri'
                   when v_r < 0.78 then 'sikayet' else 'tesekkur' end;
    v_k := 1 + floor(random() * 4)::int;
    select cat, msg into v_cat, v_msg from (values
      ('soru', 1, 'rezervasyon', 'Cumartesi akşamı 6 kişi için yer ayırtabilir miyiz? Masa ücreti gerçekten yok mu?'),
      ('soru', 2, 'oyun', 'Catan''ın genişleme paketi var mı? Arkadaşlarla 5 kişi oynamak istiyoruz.'),
      ('soru', 3, 'menu-lezzet', 'UNO Cheesecake glutensiz yapılabiliyor mu? Bir arkadaşım çölyak.'),
      ('soru', 4, 'fiyat-odeme', 'Öğrenci kartıyla ek indirim uyguluyor musunuz, yoksa sadece kampanyalarda mı?'),
      ('talep', 1, 'etkinlik', 'Doğum günü için masayı süslememize izin verir misiniz? Pastayı sizden alacağız.'),
      ('talep', 2, 'rezervasyon', 'Rezervasyon saatimizi 19:00''dan 20:30''a almak istiyoruz, mümkün mü?'),
      ('talep', 3, 'oyun', 'Codenames''in Türkçe sürümünü de alabilir misiniz? İngilizcesi grupta zorlanıyor.'),
      ('talep', 4, 'menu-lezzet', 'Laktozsuz süt seçeneği eklenirse latte''yi daha sık içeriz.'),
      ('oneri', 1, 'oyun', 'Dixit çok seviliyor, ikinci bir kutu olursa bekleme olmaz diye düşünüyorum.'),
      ('oneri', 2, 'menu-lezzet', 'Sınav haftasında gece geç saate kadar açık kalmanız harika olurdu.'),
      ('oneri', 3, 'servis', 'Masalara oyun kurallarının kısa özetini koymak yeni gelenlere çok yardımcı olur.'),
      ('oneri', 4, 'genel', 'Instagram''da haftalık turnuva duyurusu yaparsanız topluluk olarak katılırız.'),
      ('sikayet', 1, 'servis', 'Cumartesi akşamı siparişimiz 35 dakika gecikti, masada uzun süre bekledik.'),
      ('sikayet', 2, 'oyun', 'Monopoly kutusunda birkaç kart eksikti, oyun yarıda kaldı.'),
      ('sikayet', 3, 'menu-lezzet', 'Hogwarts Brownie bu sefer çok kuruydu, önceki gelişimizdeki gibi değildi.'),
      ('sikayet', 4, 'rezervasyon', 'Rezervasyonumuz sistemde görünmüyordu, masa bulmamız 15 dakika sürdü.'),
      ('tesekkur', 1, 'servis', 'Doğum günü sürprizi için ekibe çok teşekkürler, herkes çok mutlu ayrıldı.'),
      ('tesekkur', 2, 'oyun', 'Oyun anlatımı yapan arkadaşınız çok sabırlıydı, Catan''ı ilk kez bitirdik!'),
      ('tesekkur', 3, 'menu-lezzet', 'Chimney Cake efsaneydi, final haftasında moral oldu.'),
      ('tesekkur', 4, 'genel', 'Masa ücreti almamanız öğrenciler için gerçekten fark yaratıyor, teşekkürler.'),
      ('is-birligi', 1, 'etkinlik', 'Topluluk olarak her ay bir oyun gecesi düzenlemek istiyoruz, iş birliği yapabilir miyiz?'),
      ('is-birligi', 2, 'etkinlik', 'Kulüp tanıtım haftası için 40 kişilik bir turnuva planlıyoruz, sponsor olur musunuz?'),
      ('is-birligi', 3, 'etkinlik', 'Bölüm mezuniyet buluşmamızı sizde yapmak istiyoruz, grup menüsü hazırlayabilir misiniz?'),
      ('is-birligi', 4, 'etkinlik', 'Kariyer topluluğu olarak oyunlaştırılmış bir networking akşamı düşünüyoruz.')
    ) t(typ, k, cat, msg) where t.typ = v_type and t.k = v_k;

    v_created := v_vis.at + make_interval(hours => 1 + floor(random() * 40)::int);
    continue when v_created >= (c_anchor::timestamp at time zone c_tz);
    -- Son 3 haftadaki kayıtların çoğu hâlâ açık (yeni / işlemde)
    v_status := case when v_created < (c_anchor::timestamp at time zone c_tz) - interval '21 days'
                     then (case when random() < 0.7 then 'cozuldu' else 'kapandi' end)
                     when random() < 0.35 then 'cozuldu'
                     when random() < 0.5 then 'islemde' else 'yeni' end;

    insert into public.tickets (customer_id, related_order_id, ticket_type, category, subject, message, priority, status,
                                channel, assignee, first_response_at, resolved_at, resolution_note, source, is_synthetic,
                                created_at, updated_at)
    select v_vis.cid,
           case when v_type = 'sikayet' and v_cat in ('servis', 'menu-lezzet')
                then (select o.id from public.orders o where o.customer_id = v_vis.cid and o.order_at <= v_created order by o.order_at desc limit 1) end,
           v_type, v_cat,
           case v_type when 'soru' then 'Bilgi talebi' when 'talep' then 'Talep' when 'oneri' then 'Öneri'
                       when 'sikayet' then 'Şikâyet' when 'tesekkur' then 'Teşekkür' else 'İş birliği önerisi' end,
           v_msg,
           case when v_type = 'sikayet' then 'yuksek' when v_type in ('talep', 'is-birligi') then 'orta'
                when random() < 0.5 then 'dusuk' else 'orta' end,
           v_status,
           (array['web-formu', 'web-formu', 'web-formu', 'instagram', 'telefon', 'yerinde'])[1 + floor(random() * 6)::int],
           case when v_status <> 'yeni' then c_staff[1 + floor(random() * 3)::int] end,
           case when v_status <> 'yeni' then v_created + make_interval(mins => 20 + floor(random() * 600)::int) end,
           case when v_status in ('cozuldu', 'kapandi') then v_created + make_interval(hours => 12 + floor(random() * 60)::int) end,
           case when v_status in ('cozuldu', 'kapandi') then
                (case v_type when 'sikayet' then 'Müşteri arandı, özür dilendi; bir sonraki ziyarette tatlı ikram edildi.'
                             when 'soru' then 'Soru telefonla/e-postayla yanıtlandı.'
                             when 'talep' then 'Talep değerlendirildi, müşteriye bilgi verildi.'
                             when 'is-birligi' then 'Topluluk temsilcisiyle görüşüldü, etkinlik takvime eklendi.'
                             else 'Teşekkür edildi, ekiple paylaşıldı.' end) end,
           'seed', true, v_created,
           coalesce(case when v_status in ('cozuldu', 'kapandi') then v_created + make_interval(hours => 12 + floor(random() * 60)::int) end, v_created)
    returning id into v_tid;

    insert into public.ticket_activities (ticket_id, at, activity_type, from_value, to_value, note, actor, is_synthetic)
    select v_tid, t.created_at, 'olusturuldu', null, 'yeni', null, 'sistem', true from public.tickets t where t.id = v_tid;
    insert into public.ticket_activities (ticket_id, at, activity_type, from_value, to_value, note, actor, is_synthetic)
    select v_tid, t.first_response_at, 'atama', null, t.assignee, null, t.assignee, true
      from public.tickets t where t.id = v_tid and t.assignee is not null;
    insert into public.ticket_activities (ticket_id, at, activity_type, from_value, to_value, note, actor, is_synthetic)
    select v_tid, t.first_response_at + interval '1 minute', 'durum', 'yeni', 'islemde', null, t.assignee, true
      from public.tickets t where t.id = v_tid and t.status <> 'yeni';
    insert into public.ticket_activities (ticket_id, at, activity_type, from_value, to_value, note, actor, is_synthetic)
    select v_tid, t.resolved_at, 'durum', 'islemde', t.status, t.resolution_note, t.assignee, true
      from public.tickets t where t.id = v_tid and t.status in ('cozuldu', 'kapandi');
  end loop;

  -- ---------------------------------------------------------------------------
  -- 7. ETKİLEŞİMLER (telefon, WhatsApp, Instagram, yerinde notlar)
  -- ---------------------------------------------------------------------------
  insert into public.interactions (customer_id, interaction_at, channel, interaction_type, notes, actor, is_synthetic, created_at)
  select v.cid, x.at, x.channel, x.itype, x.note, c_staff[1 + (v.vid % 3)], true, x.at
    from s_visit v
    cross join lateral (
      select v.at - make_interval(hours => 1 + floor(random() * 30)::int) as at,
             (array['telefon', 'whatsapp', 'instagram', 'yerinde', 'yerinde', 'e-posta'])[1 + floor(random() * 6)::int] as channel,
             it.itype, it.note
        from (select floor(random() * 6)::int as k) r
        join (values
          (0, 'bilgi-talebi', 'Hafta sonu yoğunluğu ve boş masa durumu soruldu.'),
          (1, 'rezervasyon', 'Rezervasyon saati ve kişi sayısı teyit edildi.'),
          (2, 'oyun-rehberligi', 'Grup için yeni oyun önerisi yapıldı; Dixit denenecek.'),
          (3, 'geri-bildirim', 'Yeni tatlı hakkında olumlu geri bildirim alındı.'),
          (4, 'takip', 'Önceki şikâyet sonrası memnuniyet takibi yapıldı.'),
          (5, 'oyun-rehberligi', 'Catan kuralları masada anlatıldı, grup ilk kez oynadı.')
        ) it(k, itype, note) on it.k = r.k
    ) x
   where v.at < (c_anchor::timestamp at time zone c_tz) and random() < 0.09
     and x.at >= (select cu.created_at from public.customers cu where cu.id = v.cid)
   order by v.at, v.vid;

  raise notice 'Sentetik veri yüklendi: % müşteri, % sipariş, % kalem, % rezervasyon, % destek kaydı, % etkileşim, % kampanya olayı.',
    (select count(*) from public.customers where is_synthetic),
    (select count(*) from public.orders where is_synthetic),
    (select count(*) from public.order_items where is_synthetic),
    (select count(*) from public.reservations where is_synthetic),
    (select count(*) from public.tickets where is_synthetic),
    (select count(*) from public.interactions where is_synthetic),
    (select count(*) from public.campaign_events where is_synthetic);
end
$seed$;
