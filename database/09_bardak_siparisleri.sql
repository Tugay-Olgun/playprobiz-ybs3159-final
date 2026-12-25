-- ============================================================================
-- Play ProBiz — 09 · Bardak siparişleri (ProBiz Atölye → CRM → kullanıcı bildirimi)
-- 08_menu_oyun_guncelleme.sql'den SONRA, Supabase SQL Editor'da bir kez çalıştırın.
-- Tekrar çalıştırılırsa hata vermez, var olan siparişleri silmez (idempotent).
--
-- Akış
--   1) Ziyaretçi Atölye'de "Tasarımı Gönder!" der → create_mug_order → durum: alindi
--   2) CRM'de yönetici durumu seçer: hazirlandi · hazirlanamadi · iptal
--   3) Site, siparişin gizli takip anahtarıyla durumu sorar (mug_order_status) ve
--      kullanıcının bildirim paneline aynı durumu düşürür.
--
-- Güvenlik
--   • Yazma ve durum sorma fonksiyonlarını yalnızca sunucu (service_role) çağırabilir.
--   • CRM yöneticisi yalnızca durum, açıklama ve sorumlu alanlarını değiştirebilir.
--   • Takip anahtarı (track_token) CRM'de bile okunamaz.
-- ============================================================================

begin;

create sequence if not exists public.mug_orders_code_seq;

create table if not exists public.mug_orders (
  id                uuid primary key default gen_random_uuid(),
  code              text not null unique default ('BRD-' || lpad(nextval('public.mug_orders_code_seq')::text, 6, '0')),
  track_token       text not null default (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '')),
  customer_id       uuid not null references public.customers (id) on delete restrict,
  universe          text not null check (char_length(universe) between 1 and 60),
  cup_color         text not null check (char_length(cup_color) between 1 and 40),
  lid_color         text not null check (char_length(lid_color) between 1 and 40),
  print_style       text not null check (char_length(print_style) between 1 and 40),
  slogan            text check (slogan is null or char_length(slogan) <= 60),
  customer_note     text check (customer_note is null or char_length(customer_note) <= 300),
  design_image      text check (design_image is null or (design_image ~ '^data:image/(jpeg|png|webp);base64,' and char_length(design_image) <= 900000)),
  photo_image       text check (photo_image is null or (photo_image ~ '^data:image/(jpeg|png|webp);base64,' and char_length(photo_image) <= 900000)),
  status            text not null default 'alindi' check (status in ('alindi', 'hazirlandi', 'hazirlanamadi', 'iptal')),
  status_note       text check (status_note is null or char_length(status_note) <= 200),
  status_changed_at timestamptz not null default now(),
  assignee          text,
  source            text not null default 'web' check (source in ('web', 'crm', 'ai-app', 'mobil', 'seed')),
  is_synthetic      boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists mug_orders_customer_idx on public.mug_orders (customer_id);
create index if not exists mug_orders_status_idx on public.mug_orders (status, created_at desc);
comment on table public.mug_orders is 'ProBiz Atölye''den gönderilen kişiye özel bardak tasarımları. Teslim kafede yapılır (kargo yok). Durum CRM''den değişir, kullanıcının bildirim paneline düşer.';
comment on column public.mug_orders.track_token is 'Siparişi veren tarayıcının durum sorabilmesi için gizli anahtar. CRM rolüne kapalıdır.';

create or replace function public.tg_mug_orders_touch() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if new.status is distinct from old.status then
    new.status_changed_at := now();
    if new.status in ('alindi', 'hazirlandi') then new.status_note := null; end if;
  end if;
  return new;
end $$;
drop trigger if exists mug_orders_touch on public.mug_orders;
create trigger mug_orders_touch before update on public.mug_orders
  for each row execute function public.tg_mug_orders_touch();

-- Siteden gelen tasarım. Dönüş: {"ok":true,"code":"BRD-000001","token":"…","status":"alindi","changedAt":"…"}
create or replace function public.create_mug_order(payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  errs       jsonb := '{}'::jsonb;
  v_err      text;
  v_email    text := lower(btrim(coalesce(payload->>'email', '')));
  v_customer uuid;
  v_row      public.mug_orders;
begin
  v_err := public._err_name(payload->>'fullName');  if v_err is not null then errs := errs || jsonb_build_object('fullName', v_err); end if;
  v_err := public._err_email(v_email, true);        if v_err is not null then errs := errs || jsonb_build_object('email', v_err); end if;
  if coalesce((payload->>'kvkkConsent')::boolean, false) is not true then
    errs := errs || jsonb_build_object('kvkk', 'Devam etmek için KVKK Aydınlatma Metni''ni onaylayın.');
  end if;
  if coalesce(payload->>'designImage', '') = '' then
    errs := errs || jsonb_build_object('design', 'Bardak tasarımı alınamadı. Sayfayı yenileyip tekrar deneyin.');
  end if;
  if errs <> '{}'::jsonb then return jsonb_build_object('ok', false, 'errors', errs); end if;

  -- Aynı kişi en fazla 5 bekleyen siparişe sahip olabilir (yanlışlıkla art arda gönderim ve spam)
  if (select count(*) from public.mug_orders m join public.customers c on c.id = m.customer_id
       where lower(c.email) = v_email and m.status = 'alindi') >= 5 then
    return jsonb_build_object('ok', false, 'errors', jsonb_build_object('email', 'Bu e-posta ile hazırlanmayı bekleyen 5 bardak var. Biri tamamlanınca yenisini gönderebilirsiniz.'));
  end if;

  -- Kapanan siparişlerin görselleri 30 gün sonra silinir (kişisel fotoğraf gereğinden uzun saklanmaz)
  update public.mug_orders set design_image = null, photo_image = null
   where status <> 'alindi' and status_changed_at < now() - interval '30 days'
     and (design_image is not null or photo_image is not null);

  v_customer := public.find_or_create_customer(payload->>'fullName', v_email, null, 'web-sitesi', 'web', 'bireysel');

  insert into public.mug_orders (customer_id, universe, cup_color, lid_color, print_style, slogan, customer_note, design_image, photo_image)
  values (v_customer, payload->>'universe', payload->>'cupColor', payload->>'lidColor', payload->>'printStyle',
          nullif(btrim(coalesce(payload->>'slogan', '')), ''), nullif(btrim(coalesce(payload->>'note', '')), ''),
          payload->>'designImage', nullif(payload->>'photoImage', ''))
  returning * into v_row;

  return jsonb_build_object('ok', true, 'code', v_row.code, 'token', v_row.track_token, 'status', v_row.status, 'changedAt', v_row.status_changed_at);
end $$;

-- Site durum sorar: [{"code":"BRD-000001","token":"…"}] → yalnızca anahtarı doğru olan siparişler döner
create or replace function public.mug_order_status(items jsonb) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('code', m.code, 'status', m.status, 'note', m.status_note, 'changedAt', m.status_changed_at)), '[]'::jsonb)
    from public.mug_orders m
    join (select distinct x->>'code' as code, x->>'token' as token from jsonb_array_elements(items) x limit 20) q
      on q.code = m.code and q.token = m.track_token;
$$;

-- CRM listesi (görseller büyük olduğu için ayrı istenir)
create or replace view public.v_mug_order_list with (security_invoker = true) as
select m.id, m.code, m.universe, m.cup_color, m.lid_color, m.print_style, m.slogan, m.customer_note,
       m.status, m.status_note, m.status_changed_at, m.assignee, m.source, m.is_synthetic, m.created_at, m.updated_at,
       c.code as customer_code, c.full_name as customer_name, c.email as customer_email, c.phone as customer_phone
  from public.mug_orders m
  join public.customers c on c.id = m.customer_id;
comment on view public.v_mug_order_list is 'CRM bardak siparişleri listesi: sipariş + müşteri bilgisi (görsel ve takip anahtarı hariç).';

-- Yetkiler
alter table public.mug_orders enable row level security;
drop policy if exists crm_admin_all on public.mug_orders;
create policy crm_admin_all on public.mug_orders for all to authenticated
  using ((select public.is_crm_admin())) with check ((select public.is_crm_admin()));

revoke all on public.mug_orders from public, anon, authenticated;
grant select (id, code, customer_id, universe, cup_color, lid_color, print_style, slogan, customer_note, design_image, photo_image,
              status, status_note, status_changed_at, assignee, source, is_synthetic, created_at, updated_at)
  on public.mug_orders to authenticated;
grant update (status, status_note, assignee) on public.mug_orders to authenticated;
revoke all on public.v_mug_order_list from public, anon, authenticated;
grant select on public.v_mug_order_list to authenticated;

revoke all on function public.create_mug_order(jsonb) from public, anon, authenticated;
revoke all on function public.mug_order_status(jsonb) from public, anon, authenticated;
grant execute on function public.create_mug_order(jsonb) to service_role;
grant execute on function public.mug_order_status(jsonb) to service_role;

commit;

-- Supabase API'sinin yeni tabloyu hemen görmesi için
notify pgrst, 'reload schema';

-- Kontrol: aşağıdaki satır "bardak siparişleri hazır" ve 0 (ya da mevcut sipariş sayısı) göstermeli
select 'bardak siparişleri hazır' as sonuc, count(*) as siparis_sayisi from public.mug_orders;
