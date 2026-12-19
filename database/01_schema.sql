-- ============================================================================
-- Play ProBiz — Veritabanı Şeması (İstem 10)
-- Hedef: Supabase (PostgreSQL 15+). SQL Editor'a yapıştırıp "Run" ile çalıştırılır.
-- Betik tekrar çalıştırılabilir (idempotent): var olan tablo ve veriler silinmez.
--
-- Temel kurallar
--   • Para: kuruş cinsinden tamsayı (*_kurus). 185,00 ₺ = 18500.
--   • Zaman: timestamptz (UTC saklanır, Europe/Istanbul gösterilir).
--   • Sipariş tutarı saklanmaz; kalemlerden hesaplanır (v_order_totals).
--   • İletişim izni geçmişi güncellenmez; her değişiklik yeni satırdır.
--   • is_synthetic = true → CRM gösterimi için üretilmiş kurgusal kayıt.
--   • Web formları tablolara doğrudan değil, doğrulayan fonksiyonlarla yazar:
--       create_web_reservation · create_web_contact · subscribe_newsletter
--     Bu fonksiyonları yalnızca sunucu (service_role) çağırabilir.
-- ============================================================================

set check_function_bodies = off;

-- ---------------------------------------------------------------------------
-- 0. Okunabilir kayıt numaraları için sıralar (MUS-000001, RZV-000001 …)
-- ---------------------------------------------------------------------------
create sequence if not exists customers_code_seq;
create sequence if not exists orders_code_seq;
create sequence if not exists reservations_code_seq;
create sequence if not exists tickets_code_seq;
create sequence if not exists campaigns_code_seq;

-- ---------------------------------------------------------------------------
-- 1. ANA VERİ: müşteriler, ürünler, oyunlar
-- ---------------------------------------------------------------------------
create table if not exists public.customers (
  id                  uuid primary key default gen_random_uuid(),
  code                text not null unique default ('MUS-' || lpad(nextval('customers_code_seq')::text, 6, '0')),
  full_name           text check (full_name is null or char_length(btrim(full_name)) between 2 and 80),
  email               text check (email is null or email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  phone               text check (phone is null or phone ~ '^[0-9+()\s-]{10,20}$'),
  phone_digits        text generated always as (nullif(regexp_replace(coalesce(phone, ''), '\D', '', 'g'), '')) stored,
  customer_type       text not null default 'bireysel' check (customer_type in ('bireysel', 'topluluk')),
  acquisition_channel text not null default 'web-sitesi'
                      check (acquisition_channel in ('web-sitesi', 'instagram', 'yerinde', 'tavsiye',
                                                     'universite-toplulugu', 'ai-asistan', 'mobil-uygulama')),
  university          text check (university is null or char_length(university) <= 80),
  status              text not null default 'aktif' check (status in ('aktif', 'arsiv')),
  notes               text check (notes is null or char_length(notes) <= 1000),
  source              text not null default 'web' check (source in ('web', 'crm', 'ai-app', 'mobil', 'seed')),
  is_synthetic        boolean not null default false,
  created_at          timestamptz not null default now(),
  constraint customers_contact_required check (email is not null or phone is not null)
);
create unique index if not exists customers_email_uq on public.customers (lower(email)) where email is not null;
create index if not exists customers_phone_idx on public.customers (phone_digits);
create index if not exists customers_created_idx on public.customers (created_at);
comment on table public.customers is 'Rezervasyon, sipariş, mesaj ve izinlerin sahibi olan kişi veya öğrenci topluluğu. Davranışsal durum (segment, sadakat) saklanmaz; hesaplanır.';
comment on column public.customers.code is 'İnsanların okuyabileceği müşteri numarası (MUS-000001).';
comment on column public.customers.customer_type is 'bireysel: tek kişi · topluluk: üniversite öğrenci topluluğu/kulübü (B2B).';
comment on column public.customers.is_synthetic is 'true ise CRM gösterimi için üretilmiş kurgusal kayıttır.';

create table if not exists public.products (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique,
  name                text not null unique check (char_length(name) between 2 and 80),
  category            text not null check (category in ('konsept-tatli', 'sicak-icecek', 'soguk-icecek', 'magaza')),
  current_price_kurus integer not null check (current_price_kurus > 0),
  game_pairing        text,
  active              boolean not null default true,
  created_at          timestamptz not null default now()
);
comment on table public.products is 'Menüdeki ve mağazadaki ürünler. Fiyat değişikliği geçmiş siparişleri etkilemez (sipariş kalemi satış anındaki fiyatı saklar).';

create table if not exists public.games (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  name            text not null unique,
  min_players     smallint not null check (min_players >= 1),
  max_players     smallint not null check (max_players >= min_players),
  player_label    text not null,
  categories      text[] not null default '{}',
  duration_label  text not null,
  active          boolean not null default true,
  created_at      timestamptz not null default now()
);
comment on table public.games is 'Kafedeki kutu oyunu kütüphanesi (atölye modeline ek). Rezervasyonlardaki oyun tercihleri ve yapay zekâ asistanının oyun önerileri bu listeye dayanır.';

-- ---------------------------------------------------------------------------
-- 2. KAMPANYALAR (siparişler kampanyaya bağlanabildiği için önce oluşturulur)
-- ---------------------------------------------------------------------------
create table if not exists public.campaigns (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique default ('KMP-' || lpad(nextval('campaigns_code_seq')::text, 3, '0')),
  name            text not null unique check (char_length(name) between 3 and 80),
  description     text,
  start_date      date not null,
  end_date        date not null,
  channel         text not null check (channel in ('e-posta', 'sms', 'whatsapp', 'instagram', 'salon', 'universite-toplulugu')),
  target_segment  text,
  discount_pct    smallint not null default 0 check (discount_pct between 0 and 100),
  budget_kurus    integer not null default 0 check (budget_kurus >= 0),
  is_synthetic    boolean not null default false,
  created_at      timestamptz not null default now(),
  constraint campaigns_dates_ok check (end_date >= start_date)
);
comment on table public.campaigns is 'Belirli tarihlerde belirli kanaldan sunulan teklif. Durumu (yaklaşan/aktif/bitti) tarihlerden hesaplanır.';

-- ---------------------------------------------------------------------------
-- 3. REZERVASYONLAR (masa ve etkinlik)
-- ---------------------------------------------------------------------------
create table if not exists public.reservations (
  id               uuid primary key default gen_random_uuid(),
  code             text not null unique default ('RZV-' || lpad(nextval('reservations_code_seq')::text, 6, '0')),
  customer_id      uuid not null references public.customers (id) on delete restrict,
  reservation_type text not null default 'masa' check (reservation_type in ('masa', 'etkinlik')),
  reservation_at   timestamptz not null,
  party_size       smallint not null check (party_size between 1 and 80),
  preferred_game   text check (preferred_game is null or char_length(preferred_game) <= 80),
  event_type       text check (event_type is null or char_length(event_type) <= 80),
  group_name       text check (group_name is null or char_length(group_name) <= 100),
  souvenir_mug     boolean not null default false,
  notes            text check (notes is null or char_length(notes) <= 1000),
  status           text not null default 'beklemede' check (status in ('beklemede', 'onaylandi', 'geldi', 'gelmedi', 'iptal')),
  channel          text not null default 'web-sitesi'
                   check (channel in ('web-sitesi', 'telefon', 'whatsapp', 'yerinde', 'ai-asistan', 'mobil-uygulama')),
  assignee         text,
  source           text not null default 'web' check (source in ('web', 'crm', 'ai-app', 'mobil', 'seed')),
  is_synthetic     boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint reservations_party_by_type check (
    (reservation_type = 'masa' and party_size between 1 and 14) or
    (reservation_type = 'etkinlik' and party_size between 6 and 80)
  )
);
create index if not exists reservations_customer_idx on public.reservations (customer_id);
create index if not exists reservations_at_idx on public.reservations (reservation_at);
create index if not exists reservations_status_idx on public.reservations (status);
comment on table public.reservations is 'Masa ve etkinlik rezervasyonları. Web sitesi formu bu tabloya "beklemede" durumuyla yazar; CRM durumu onaylandı/geldi/gelmedi/iptal olarak günceller.';

-- ---------------------------------------------------------------------------
-- 4. SİPARİŞLER ve KALEMLER
-- ---------------------------------------------------------------------------
create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique default ('SIP-' || lpad(nextval('orders_code_seq')::text, 6, '0')),
  customer_id     uuid not null references public.customers (id) on delete restrict,
  reservation_id  uuid references public.reservations (id) on delete set null,
  campaign_id     uuid references public.campaigns (id) on delete set null,
  order_at        timestamptz not null default now(),
  status          text not null default 'tamamlandi' check (status in ('acik', 'tamamlandi', 'iptal', 'iade')),
  channel         text not null default 'masa' check (channel in ('masa', 'gel-al', 'etkinlik', 'magaza')),
  source          text not null default 'crm' check (source in ('web', 'crm', 'ai-app', 'mobil', 'seed')),
  is_synthetic    boolean not null default false,
  created_at      timestamptz not null default now()
);
create index if not exists orders_customer_idx on public.orders (customer_id);
create index if not exists orders_at_idx on public.orders (order_at);
comment on table public.orders is 'Bir müşterinin tek seferde verdiği sipariş. Masa ücreti olmadığı için gelirin tamamı siparişlerden gelir. Tutar saklanmaz; v_order_totals görünümünden okunur.';

create table if not exists public.order_items (
  id                       uuid primary key default gen_random_uuid(),
  order_id                 uuid not null references public.orders (id) on delete cascade,
  product_id               uuid not null references public.products (id) on delete restrict,
  quantity                 smallint not null check (quantity between 1 and 99),
  unit_price_at_sale_kurus integer not null check (unit_price_at_sale_kurus > 0),
  discount_kurus           integer not null default 0 check (discount_kurus >= 0),
  is_synthetic             boolean not null default false,
  constraint order_items_unique_product unique (order_id, product_id),
  constraint order_items_discount_le_total check (discount_kurus <= quantity * unit_price_at_sale_kurus)
);
create index if not exists order_items_order_idx on public.order_items (order_id);
comment on table public.order_items is 'Siparişteki her ürün satırı; sipariş tutarlarının tek kaynağı.';

-- ---------------------------------------------------------------------------
-- 5. İLETİŞİM MESAJLARI / DESTEK KAYITLARI ve İŞLEM GEÇMİŞİ
-- ---------------------------------------------------------------------------
create table if not exists public.tickets (
  id                uuid primary key default gen_random_uuid(),
  code              text not null unique default ('TLP-' || lpad(nextval('tickets_code_seq')::text, 6, '0')),
  customer_id       uuid not null references public.customers (id) on delete restrict,
  related_order_id  uuid references public.orders (id) on delete set null,
  ticket_type       text not null check (ticket_type in ('soru', 'talep', 'oneri', 'sikayet', 'tesekkur', 'is-birligi')),
  category          text not null default 'genel'
                    check (category in ('genel', 'rezervasyon', 'etkinlik', 'menu-lezzet', 'servis', 'oyun', 'fiyat-odeme', 'diger')),
  subject           text check (subject is null or char_length(subject) <= 120),
  message           text not null check (char_length(btrim(message)) between 10 and 2000),
  priority          text not null default 'orta' check (priority in ('dusuk', 'orta', 'yuksek')),
  status            text not null default 'yeni' check (status in ('yeni', 'islemde', 'cozuldu', 'kapandi')),
  channel           text not null default 'web-formu' check (channel in ('web-formu', 'telefon', 'instagram', 'yerinde', 'ai-asistan', 'mobil-uygulama')),
  assignee          text,
  first_response_at timestamptz,
  resolved_at       timestamptz,
  resolution_note   text check (resolution_note is null or char_length(resolution_note) <= 1000),
  source            text not null default 'web' check (source in ('web', 'crm', 'ai-app', 'mobil', 'seed')),
  is_synthetic      boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  constraint tickets_resolved_has_time check (status not in ('cozuldu', 'kapandi') or resolved_at is not null)
);
create index if not exists tickets_customer_idx on public.tickets (customer_id);
create index if not exists tickets_status_idx on public.tickets (status);
comment on table public.tickets is '"Bize Ulaşın" formundan gelen mesajlar ve CRM''de açılan destek kayıtları (soru, öneri, şikâyet, iş birliği…).';

create table if not exists public.ticket_activities (
  id            uuid primary key default gen_random_uuid(),
  ticket_id     uuid not null references public.tickets (id) on delete cascade,
  at            timestamptz not null default now(),
  activity_type text not null check (activity_type in ('olusturuldu', 'durum', 'atama', 'oncelik', 'not', 'yanit')),
  from_value    text,
  to_value      text,
  note          text check (note is null or char_length(note) <= 1000),
  actor         text,
  is_synthetic  boolean not null default false
);
create index if not exists ticket_activities_ticket_idx on public.ticket_activities (ticket_id, at);
comment on table public.ticket_activities is 'Destek kaydında yapılan her işlemin geçmişi (atölye modeline ek). Yalnızca eklenir.';

-- ---------------------------------------------------------------------------
-- 6. ETKİLEŞİMLER
-- ---------------------------------------------------------------------------
create table if not exists public.interactions (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references public.customers (id) on delete restrict,
  interaction_at   timestamptz not null default now(),
  channel          text not null check (channel in ('telefon', 'whatsapp', 'instagram', 'e-posta', 'yerinde', 'web-sitesi', 'ai-asistan')),
  interaction_type text not null check (interaction_type in ('bilgi-talebi', 'rezervasyon', 'geri-bildirim', 'takip', 'oyun-rehberligi', 'diger')),
  notes            text check (notes is null or char_length(notes) <= 1000),
  actor            text,
  is_synthetic     boolean not null default false,
  created_at       timestamptz not null default now()
);
create index if not exists interactions_customer_idx on public.interactions (customer_id, interaction_at);
comment on table public.interactions is 'Müşteriyle yapılan her temasın kaydı (telefon, mesaj, yüz yüze, yapay zekâ asistanı). Not alanına telefon/e-posta yazılmaz.';

-- ---------------------------------------------------------------------------
-- 7. KAMPANYA OLAYLARI ve İLETİŞİM İZİNLERİ
-- ---------------------------------------------------------------------------
create table if not exists public.campaign_events (
  id           uuid primary key default gen_random_uuid(),
  campaign_id  uuid not null references public.campaigns (id) on delete cascade,
  customer_id  uuid not null references public.customers (id) on delete cascade,
  event_at     timestamptz not null default now(),
  event_type   text not null check (event_type in ('hedeflendi', 'gonderildi', 'acildi', 'tiklandi', 'izinden-cikti')),
  is_synthetic boolean not null default false,
  constraint campaign_events_unique unique (campaign_id, customer_id, event_type)
);
create index if not exists campaign_events_campaign_idx on public.campaign_events (campaign_id);
comment on table public.campaign_events is 'Müşterinin bir kampanyayla yaşadığı olaylar. Dönüşüm saklanmaz; kampanya dönemindeki siparişlerden hesaplanır.';

create table if not exists public.consents (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid not null references public.customers (id) on delete cascade,
  channel      text not null check (channel in ('e-posta', 'sms', 'whatsapp', 'telefon')),
  status       text not null check (status in ('izinli', 'reddetti', 'geri-cekti')),
  recorded_via text not null default 'web-formu'
               check (recorded_via in ('web-formu', 'web-rezervasyon', 'web-bulten', 'crm', 'yerinde', 'ai-asistan', 'mobil-uygulama')),
  recorded_at  timestamptz not null default now(),
  is_synthetic boolean not null default false
);
create index if not exists consents_customer_idx on public.consents (customer_id, channel, recorded_at desc);
comment on table public.consents is 'Kanal bazında ticari ileti izni geçmişi (KVKK/İYS mantığı). Güncellenmez; geçerli izin = en son satır (v_current_consents).';

-- ---------------------------------------------------------------------------
-- 8. CRM YÖNETİCİLERİ (Supabase Auth kullanıcılarıyla eşleşir)
-- ---------------------------------------------------------------------------
create table if not exists public.crm_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  full_name  text not null,
  role       text not null default 'yonetici' check (role in ('yonetici', 'personel')),
  created_at timestamptz not null default now()
);
comment on table public.crm_admins is 'CRM paneline girebilecek kullanıcılar. Supabase Authentication''da açılan kullanıcı buraya eklenmedikçe hiçbir veriyi göremez.';

-- ---------------------------------------------------------------------------
-- 9. TETİKLEYİCİLER: updated_at, izin geçmişinin korunması
-- ---------------------------------------------------------------------------
create or replace function public.tg_set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists reservations_updated_at on public.reservations;
create trigger reservations_updated_at before update on public.reservations
  for each row execute function public.tg_set_updated_at();
drop trigger if exists tickets_updated_at on public.tickets;
create trigger tickets_updated_at before update on public.tickets
  for each row execute function public.tg_set_updated_at();

create or replace function public.tg_consents_append_only() returns trigger
language plpgsql as $$
begin
  if tg_op = 'UPDATE' then
    raise exception 'İzin kayıtları güncellenemez; yeni durum için yeni satır ekleyin.';
  elsif tg_op = 'DELETE' and not old.is_synthetic then
    raise exception 'Gerçek izin kayıtları silinemez (yalnızca sentetik kayıtlar temizlenebilir).';
  end if;
  return coalesce(new, old);
end $$;
drop trigger if exists consents_append_only on public.consents;
create trigger consents_append_only before update or delete on public.consents
  for each row execute function public.tg_consents_append_only();

-- ---------------------------------------------------------------------------
-- 10. GÖRÜNÜMLER (hesaplanan değerler — RLS'e tabi: security_invoker)
-- ---------------------------------------------------------------------------
create or replace view public.v_order_totals with (security_invoker = true) as
select o.id as order_id,
       o.customer_id,
       o.order_at,
       o.status,
       o.is_synthetic,
       count(oi.id)::int                                                     as item_count,
       coalesce(sum(oi.quantity * oi.unit_price_at_sale_kurus), 0)::bigint   as gross_kurus,
       coalesce(sum(oi.discount_kurus), 0)::bigint                           as discount_kurus,
       coalesce(sum(oi.quantity * oi.unit_price_at_sale_kurus - oi.discount_kurus), 0)::bigint as net_kurus
from public.orders o
left join public.order_items oi on oi.order_id = o.id
group by o.id;
comment on view public.v_order_totals is 'Sipariş başına brüt, indirim ve net tutar (kuruş). İptal/iade filtrelemesi raporda yapılır.';

create or replace view public.v_current_consents with (security_invoker = true) as
select distinct on (customer_id, channel)
       customer_id, channel, status, recorded_via, recorded_at
from public.consents
order by customer_id, channel, recorded_at desc;
comment on view public.v_current_consents is 'Her müşteri ve kanal için geçerli (en son) izin durumu.';

create or replace view public.v_customer_metrics with (security_invoker = true) as
select c.id as customer_id,
       c.code,
       c.is_synthetic,
       count(t.order_id) filter (where t.status = 'tamamlandi')                 as order_count,
       coalesce(sum(t.net_kurus) filter (where t.status = 'tamamlandi'), 0)::bigint as revenue_kurus,
       min(t.order_at) filter (where t.status = 'tamamlandi')                   as first_order_at,
       max(t.order_at) filter (where t.status = 'tamamlandi')                   as last_order_at,
       (select count(*) from public.reservations r where r.customer_id = c.id)                          as reservation_count,
       (select count(*) from public.reservations r where r.customer_id = c.id and r.status = 'gelmedi') as no_show_count
from public.customers c
left join public.v_order_totals t on t.customer_id = c.id
group by c.id;
comment on view public.v_customer_metrics is 'Müşteri başına sipariş sayısı, ciro, ilk/son sipariş ve rezervasyon sayıları — RFM ve 360° profil için temel.';

-- ---------------------------------------------------------------------------
-- 11. YARDIMCI FONKSİYONLAR
-- ---------------------------------------------------------------------------
create or replace function public.is_crm_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.crm_admins where user_id = auth.uid());
$$;
comment on function public.is_crm_admin() is 'Giriş yapmış kullanıcı crm_admins tablosunda kayıtlı mı?';

-- Müşteriyi e-posta, yoksa telefona göre bulur; bulamazsa oluşturur. Var olan bilgileri ezmez, eksikleri tamamlar.
create or replace function public.find_or_create_customer(
  p_full_name text, p_email text, p_phone text,
  p_channel text default 'web-sitesi', p_source text default 'web', p_customer_type text default 'bireysel'
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_id uuid;
  v_email text := nullif(lower(btrim(coalesce(p_email, ''))), '');
  v_phone text := nullif(btrim(coalesce(p_phone, '')), '');
  v_digits text := nullif(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), '');
begin
  if v_email is not null then
    select id into v_id from public.customers where lower(email) = v_email limit 1;
  end if;
  if v_id is null and v_digits is not null then
    select id into v_id from public.customers where phone_digits = v_digits order by created_at limit 1;
  end if;

  if v_id is null then
    insert into public.customers (full_name, email, phone, acquisition_channel, source, customer_type)
    values (nullif(btrim(coalesce(p_full_name, '')), ''), v_email, v_phone, p_channel, p_source, p_customer_type)
    returning id into v_id;
  else
    update public.customers
       set full_name = coalesce(full_name, nullif(btrim(coalesce(p_full_name, '')), '')),
           email     = coalesce(email, v_email),
           phone     = coalesce(phone, v_phone),
           customer_type = case when p_customer_type = 'topluluk' then 'topluluk' else customer_type end
     where id = v_id;
  end if;
  return v_id;
end $$;

-- Ortak alan doğrulayıcıları: hata metni döndürür, geçerliyse null
create or replace function public._err_name(p text) returns text language sql immutable as $$
  select case when p is null or char_length(btrim(p)) < 2 then 'Lütfen adınızı ve soyadınızı yazın.'
              when char_length(btrim(p)) > 80 then 'Ad soyad en fazla 80 karakter olabilir.' end;
$$;
create or replace function public._err_email(p text, p_required boolean) returns text language sql immutable as $$
  select case when nullif(btrim(coalesce(p, '')), '') is null then
                case when p_required then 'Lütfen e-posta adresinizi yazın.' end
              when btrim(p) !~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' then 'E-posta adresi geçerli görünmüyor (ör. ad@ornek.com).' end;
$$;
create or replace function public._err_phone(p text) returns text language sql immutable as $$
  select case when nullif(btrim(coalesce(p, '')), '') is not null and btrim(p) !~ '^[0-9+()\s-]{10,20}$'
              then 'Telefon numarası geçerli görünmüyor (ör. 0532 123 45 67).' end;
$$;

-- ---------------------------------------------------------------------------
-- 12. WEB FORMU FONKSİYONLARI (yalnızca sunucu çağırır)
--     Dönüş: {"ok": true, "code": "RZV-000001"}  veya  {"ok": false, "errors": {"alan": "mesaj"}}
-- ---------------------------------------------------------------------------
create or replace function public.create_web_reservation(payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  errs        jsonb := '{}'::jsonb;
  v_type      text := coalesce(nullif(payload->>'reservationType', ''), 'masa');
  v_name      text := payload->>'fullName';
  v_email     text := payload->>'email';
  v_phone     text := payload->>'phone';
  v_guests    int;
  v_date      date;
  v_time      time;
  v_at        timestamptz;
  v_local     timestamp;
  v_dow       int;
  v_minutes   int;
  v_channel   text := coalesce(nullif(payload->>'channel', ''), 'web-sitesi');
  v_source    text := coalesce(nullif(payload->>'source', ''), 'web');
  v_customer  uuid;
  v_code      text;
  v_err       text;
begin
  if coalesce(payload->>'website', '') <> '' then
    return jsonb_build_object('ok', false, 'spam', true, 'errors', '{}'::jsonb);
  end if;
  if v_type not in ('masa', 'etkinlik') then
    errs := errs || jsonb_build_object('reservationType', 'Geçersiz rezervasyon türü.');
  end if;

  v_err := public._err_name(v_name);              if v_err is not null then errs := errs || jsonb_build_object('fullName', v_err); end if;
  v_err := public._err_email(v_email, false);     if v_err is not null then errs := errs || jsonb_build_object('email', v_err); end if;
  v_err := public._err_phone(v_phone);            if v_err is not null then errs := errs || jsonb_build_object('phone', v_err); end if;
  if nullif(btrim(coalesce(v_email, '')), '') is null and nullif(btrim(coalesce(v_phone, '')), '') is null then
    errs := errs || jsonb_build_object('email', 'Size ulaşabilmemiz için e-posta veya telefondan en az birini yazın.');
  end if;

  begin v_guests := (payload->>'guests')::int; exception when others then v_guests := null; end;
  if v_guests is null then
    errs := errs || jsonb_build_object('guests', 'Lütfen kişi sayısını yazın.');
  elsif v_type = 'masa' and (v_guests < 1 or v_guests > 14) then
    errs := errs || jsonb_build_object('guests', 'Masa rezervasyonu 1–14 kişi içindir; daha kalabalık gruplar için Etkinlik sekmesini kullanın.');
  elsif v_type = 'etkinlik' and (v_guests < 6 or v_guests > 80) then
    errs := errs || jsonb_build_object('guests', 'Etkinlik rezervasyonu 6–80 kişi içindir.');
  end if;

  begin v_date := (payload->>'date')::date; exception when others then v_date := null; end;
  begin v_time := (payload->>'time')::time; exception when others then v_time := null; end;
  if v_date is null then errs := errs || jsonb_build_object('date', 'Lütfen bir tarih seçin.'); end if;
  if v_time is null then errs := errs || jsonb_build_object('time', 'Lütfen bir saat seçin.'); end if;

  if v_date is not null and v_time is not null then
    v_local := v_date + v_time;
    v_at := v_local at time zone 'Europe/Istanbul';
    v_dow := extract(isodow from v_local);            -- 1 = Pazartesi … 7 = Pazar
    v_minutes := extract(hour from v_time) * 60 + extract(minute from v_time);
    if v_at < now() + interval '1 hour' then
      errs := errs || jsonb_build_object('date', 'Rezervasyon en az 1 saat sonrası için yapılabilir.');
    elsif v_at > now() + interval '90 days' then
      errs := errs || jsonb_build_object('date', 'Rezervasyonlar en fazla 90 gün sonrası için alınır.');
    end if;
    -- Çalışma saatleri: Hafta içi 11:00–23:30, hafta sonu 11:00–00:30. Son giriş kapanıştan 1 saat önce.
    if v_minutes < 11 * 60 or v_minutes > (case when v_dow in (6, 7) then 23 * 60 + 30 else 22 * 60 + 30 end) then
      errs := errs || jsonb_build_object('time',
        case when v_dow in (6, 7) then 'Hafta sonu rezervasyon saatleri 11:00–23:30 arasıdır.'
             else 'Hafta içi rezervasyon saatleri 11:00–22:30 arasıdır.' end);
    end if;
  end if;

  if v_type = 'etkinlik' and nullif(btrim(coalesce(payload->>'groupName', '')), '') is null then
    errs := errs || jsonb_build_object('groupName', 'Lütfen topluluk veya grup adını yazın.');
  end if;
  if char_length(coalesce(payload->>'notes', '')) > 1000 then
    errs := errs || jsonb_build_object('notes', 'Not en fazla 1000 karakter olabilir.');
  end if;
  if coalesce((payload->>'kvkkConsent')::boolean, false) is not true then
    errs := errs || jsonb_build_object('kvkk', 'Rezervasyon için KVKK Aydınlatma Metni''ni onaylamanız gerekiyor.');
  end if;

  if errs <> '{}'::jsonb then
    return jsonb_build_object('ok', false, 'errors', errs);
  end if;

  v_customer := public.find_or_create_customer(
    v_name, v_email, v_phone,
    case v_channel when 'ai-asistan' then 'ai-asistan' when 'mobil-uygulama' then 'mobil-uygulama' else 'web-sitesi' end,
    v_source,
    case when v_type = 'etkinlik' then 'topluluk' else 'bireysel' end);

  insert into public.reservations (customer_id, reservation_type, reservation_at, party_size, preferred_game,
                                   event_type, group_name, souvenir_mug, notes, channel, source)
  values (v_customer, v_type, v_at, v_guests,
          nullif(btrim(coalesce(payload->>'game', '')), ''),
          nullif(btrim(coalesce(payload->>'eventType', '')), ''),
          nullif(btrim(coalesce(payload->>'groupName', '')), ''),
          coalesce((payload->>'souvenirMug')::boolean, false),
          nullif(btrim(coalesce(payload->>'notes', '')), ''),
          v_channel, v_source)
  returning code into v_code;

  if coalesce((payload->>'marketingConsent')::boolean, false) and nullif(btrim(coalesce(v_email, '')), '') is not null then
    insert into public.consents (customer_id, channel, status, recorded_via)
    values (v_customer, 'e-posta', 'izinli', 'web-rezervasyon');
  end if;

  return jsonb_build_object('ok', true, 'code', v_code, 'reservationAt', v_at);
end $$;
comment on function public.create_web_reservation(jsonb) is 'Web/mobil/AI formundan gelen masa veya etkinlik rezervasyonunu doğrular ve "beklemede" durumuyla kaydeder.';

create or replace function public.create_web_contact(payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  errs       jsonb := '{}'::jsonb;
  v_subject  text := coalesce(payload->>'subject', '');
  v_message  text := btrim(coalesce(payload->>'message', ''));
  v_type     text;
  v_category text;
  v_priority text := 'orta';
  v_customer uuid;
  v_ticket   uuid;
  v_code     text;
  v_err      text;
begin
  if coalesce(payload->>'website', '') <> '' then
    return jsonb_build_object('ok', false, 'spam', true, 'errors', '{}'::jsonb);
  end if;
  v_err := public._err_name(payload->>'name');          if v_err is not null then errs := errs || jsonb_build_object('name', v_err); end if;
  v_err := public._err_email(payload->>'email', true);  if v_err is not null then errs := errs || jsonb_build_object('email', v_err); end if;
  v_err := public._err_phone(payload->>'phone');        if v_err is not null then errs := errs || jsonb_build_object('phone', v_err); end if;
  if v_subject not in ('genel', 'rezervasyon', 'etkinlik', 'oneri', 'sikayet', 'diger') then
    errs := errs || jsonb_build_object('subject', 'Lütfen bir konu seçin.');
  end if;
  if char_length(v_message) < 10 then
    errs := errs || jsonb_build_object('message', 'Mesajınız en az 10 karakter olmalı.');
  elsif char_length(v_message) > 2000 then
    errs := errs || jsonb_build_object('message', 'Mesajınız en fazla 2000 karakter olabilir.');
  end if;
  if coalesce((payload->>'kvkkConsent')::boolean, false) is not true then
    errs := errs || jsonb_build_object('kvkk', 'Mesaj gönderebilmek için KVKK Aydınlatma Metni''ni onaylamanız gerekiyor.');
  end if;
  if errs <> '{}'::jsonb then
    return jsonb_build_object('ok', false, 'errors', errs);
  end if;

  select t, c into v_type, v_category from (values
    ('genel', 'soru', 'genel'), ('rezervasyon', 'talep', 'rezervasyon'), ('etkinlik', 'is-birligi', 'etkinlik'),
    ('oneri', 'oneri', 'genel'), ('sikayet', 'sikayet', 'servis'), ('diger', 'soru', 'diger')
  ) as m(s, t, c) where m.s = v_subject;
  if v_subject = 'sikayet' then v_priority := 'yuksek'; end if;

  v_customer := public.find_or_create_customer(payload->>'name', payload->>'email', payload->>'phone',
                                               'web-sitesi', coalesce(nullif(payload->>'source', ''), 'web'));

  insert into public.tickets (customer_id, ticket_type, category, subject, message, priority, channel, source)
  values (v_customer, v_type, v_category,
          (select label from (values ('genel', 'Genel soru'), ('rezervasyon', 'Rezervasyon'), ('etkinlik', 'Etkinlik / topluluk iş birliği'),
                                     ('oneri', 'Öneri'), ('sikayet', 'Şikâyet'), ('diger', 'Diğer')) as l(k, label) where k = v_subject),
          v_message, v_priority,
          case when payload->>'source' = 'mobil' then 'mobil-uygulama' when payload->>'source' = 'ai-app' then 'ai-asistan' else 'web-formu' end,
          coalesce(nullif(payload->>'source', ''), 'web'))
  returning id, code into v_ticket, v_code;

  insert into public.ticket_activities (ticket_id, activity_type, to_value, actor)
  values (v_ticket, 'olusturuldu', 'yeni', 'web-formu');

  if coalesce((payload->>'marketingConsent')::boolean, false) then
    insert into public.consents (customer_id, channel, status, recorded_via)
    values (v_customer, 'e-posta', 'izinli', 'web-formu');
  end if;

  return jsonb_build_object('ok', true, 'code', v_code);
end $$;
comment on function public.create_web_contact(jsonb) is '"Bize Ulaşın" formunu doğrular, müşteriyi bulur/oluşturur ve "yeni" durumlu destek kaydı açar.';

create or replace function public.subscribe_newsletter(payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_err text;
  v_customer uuid;
  v_current text;
begin
  if coalesce(payload->>'website', '') <> '' then
    return jsonb_build_object('ok', false, 'spam', true, 'errors', '{}'::jsonb);
  end if;
  v_err := public._err_email(payload->>'email', true);
  if v_err is not null then
    return jsonb_build_object('ok', false, 'errors', jsonb_build_object('email', v_err));
  end if;
  if coalesce((payload->>'kvkkConsent')::boolean, false) is not true then
    return jsonb_build_object('ok', false, 'errors', jsonb_build_object('kvkk', 'Bülten için KVKK Aydınlatma Metni''ni onaylamanız gerekiyor.'));
  end if;
  v_customer := public.find_or_create_customer(payload->>'name', payload->>'email', null, 'web-sitesi', 'web');
  select status into v_current from public.v_current_consents where customer_id = v_customer and channel = 'e-posta';
  if v_current is distinct from 'izinli' then
    insert into public.consents (customer_id, channel, status, recorded_via) values (v_customer, 'e-posta', 'izinli', 'web-bulten');
  end if;
  return jsonb_build_object('ok', true, 'alreadySubscribed', coalesce(v_current = 'izinli', false));
end $$;
comment on function public.subscribe_newsletter(jsonb) is 'Bülten aboneliği: müşteriyi bulur/oluşturur, e-posta iznini "izinli" olarak kaydeder.';

-- ---------------------------------------------------------------------------
-- 13. SATIR DÜZEYİ GÜVENLİK (RLS) ve YETKİLER
-- ---------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['customers', 'products', 'games', 'campaigns', 'reservations', 'orders', 'order_items',
                           'tickets', 'ticket_activities', 'interactions', 'campaign_events', 'consents', 'crm_admins']
  loop
    execute format('alter table public.%I enable row level security', t);
    if t <> 'crm_admins' then
      execute format('drop policy if exists crm_admin_all on public.%I', t);
      execute format('create policy crm_admin_all on public.%I for all to authenticated using (public.is_crm_admin()) with check (public.is_crm_admin())', t);
    end if;
  end loop;
end $$;

-- Ziyaretçiler yalnızca aktif menüyü ve oyun listesini okuyabilir (kişisel veri içermez)
drop policy if exists public_read_active on public.products;
create policy public_read_active on public.products for select to anon, authenticated using (active);
drop policy if exists public_read_active on public.games;
create policy public_read_active on public.games for select to anon, authenticated using (active);

-- Yönetici kendi yönetici kaydını görebilir (CRM'de "giriş yapan kim?" kontrolü için)
drop policy if exists crm_admin_self on public.crm_admins;
create policy crm_admin_self on public.crm_admins for select to authenticated using (user_id = auth.uid());

-- Yazma fonksiyonlarını yalnızca sunucu (service_role) çağırabilir
revoke all on function public.create_web_reservation(jsonb) from public, anon, authenticated;
revoke all on function public.create_web_contact(jsonb) from public, anon, authenticated;
revoke all on function public.subscribe_newsletter(jsonb) from public, anon, authenticated;
revoke all on function public.find_or_create_customer(text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.create_web_reservation(jsonb) to service_role;
grant execute on function public.create_web_contact(jsonb) to service_role;
grant execute on function public.subscribe_newsletter(jsonb) to service_role;
grant execute on function public.find_or_create_customer(text, text, text, text, text, text) to service_role;

-- Ziyaretçi rolü görünümleri hiç okuyamaz
revoke all on public.v_order_totals, public.v_current_consents, public.v_customer_metrics from anon;

-- Bitti. Kontrol: Table Editor'da 13 tablo görünmeli.
