-- =============================================================================
-- Play ProBiz — 11 · Müşteriye e-posta: forma yazılan adres ve gönderim kaydı
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: … → 10 → 11. Tekrar çalıştırılabilir. Var olan kayıtları değiştirmez.
-- =============================================================================

-- 1. Forma yazılan adres. Aynı telefonla daha önce başka e-posta kullanmış bir müşteride
--    müşteri kartındaki eski adres korunur; cevap ise bu kayıtta yazılan adrese gider.
alter table public.reservations add column if not exists contact_email text;
alter table public.tickets      add column if not exists contact_email text;
alter table public.mug_orders   add column if not exists contact_email text;
comment on column public.reservations.contact_email is 'Forma yazılan e-posta. Boşsa müşteri kartındaki adres kullanılır.';
grant select (contact_email) on public.mug_orders to authenticated;

create or replace function public.kayit_eposta(p_code text, p_email text) returns void
language plpgsql security definer set search_path = public as $$
declare v text := lower(btrim(coalesce(p_email, '')));
begin
  if public._err_email(v, true) is not null then return; end if;
  if    p_code like 'RZV-%' then update public.reservations set contact_email = v where code = p_code and contact_email is null;
  elsif p_code like 'TLP-%' then update public.tickets      set contact_email = v where code = p_code and contact_email is null;
  elsif p_code like 'BRD-%' then update public.mug_orders   set contact_email = v where code = p_code and contact_email is null;
  end if;
end $$;
revoke all on function public.kayit_eposta(text, text) from public, anon, authenticated;
grant execute on function public.kayit_eposta(text, text) to service_role;

-- 2. Gönderim kaydı: kime, ne zaman, ne gönderildi. Aynı durum için ikinci e-postayı da bu engeller.
create table if not exists public.outbound_emails (
  id          uuid primary key default gen_random_uuid(),
  record_code text not null check (record_code ~ '^(RZV|TLP|BRD)-[0-9]{6,}$'),
  kind        text not null check (kind in ('durum', 'yanit')),
  status_key  text check (status_key is null or char_length(status_key) <= 20),
  to_email    text not null,
  subject     text not null check (char_length(subject) <= 200),
  body        text not null check (char_length(body) <= 5000),
  actor       text,
  sent_at     timestamptz not null default now()
);
create index if not exists outbound_emails_record_idx on public.outbound_emails (record_code, sent_at desc);
comment on table public.outbound_emails is 'CRM''den müşteriye gönderilen e-postaların kaydı. Yalnızca eklenir; değiştirilemez.';

alter table public.outbound_emails enable row level security;
drop policy if exists crm_admin_read on public.outbound_emails;
create policy crm_admin_read on public.outbound_emails for select to authenticated using ((select public.is_crm_admin()));
drop policy if exists crm_admin_insert on public.outbound_emails;
create policy crm_admin_insert on public.outbound_emails for insert to authenticated with check ((select public.is_crm_admin()));
revoke all on public.outbound_emails from public, anon, authenticated;
grant select, insert on public.outbound_emails to authenticated;

-- Bitti. Kontrol: Table Editor'da outbound_emails tablosu (15. tablo) görünmeli.
