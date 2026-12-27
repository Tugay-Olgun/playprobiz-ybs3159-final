-- =============================================================================
-- Play ProBiz — 12 · Club üyeleri (site üyeliği → CRM "Club üyeleri" sayfası)
-- -----------------------------------------------------------------------------
-- Çalıştırma sırası: … → 11 → 12. Tekrar çalıştırılabilir. Var olan kayıtları değiştirmez.
--
-- Güvenlik
--   • Yazmayı yalnızca sunucu (service_role) yapar. Şifre hiçbir zaman gönderilmez.
--   • Üye, kaydını yalnızca kendi tarayıcısındaki gizli anahtarla güncelleyebilir.
--     Veritabanında anahtarın kendisi değil özeti (SHA-256) durur; CRM'e de kapalıdır.
--   • Üyeleri yalnızca "yonetici" rolündeki ekip hesabı görür. Şifresi README'de
--     herkese açık olan demo hesabı bu tabloda hiçbir satır göremez.
-- =============================================================================
begin;

create table if not exists public.members (
  id            uuid primary key default gen_random_uuid(),
  key_hash      text not null unique check (key_hash ~ '^[0-9a-f]{64}$'),
  member_code   text not null check (member_code ~ '^PBZ-CLUB-[0-9]{4}$'),
  full_name     text not null check (char_length(full_name) between 2 and 80),
  email         text not null check (char_length(email) <= 120),
  nickname      text check (nickname is null or char_length(nickname) <= 40),
  favorite_game text not null default 'Catan' check (char_length(favorite_game) <= 40),
  card_theme    text not null default 'purple' check (card_theme in ('purple', 'gold', 'cosmic', 'cyber')),
  bio           text check (bio is null or char_length(bio) <= 80),
  avatar        text check (avatar is null or char_length(avatar) <= 8
                  or (avatar ~ '^data:image/(jpeg|png|webp);base64,' and char_length(avatar) <= 60000)),
  points        integer not null default 50 check (points between 0 and 1000000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists members_created_idx on public.members (created_at desc);
comment on table public.members is 'Sitedeki Play ProBiz Club üyeleri: üye kartı ve profil fotoğrafı. Puan, üyenin tarayıcısından bildirilir.';
comment on column public.members.key_hash is 'Üyenin tarayıcısındaki gizli anahtarın özeti. CRM rolüne kapalıdır.';

-- Ekip yöneticisi mi? (demo hesabı değil)
create or replace function public.is_crm_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.crm_admins a join auth.users u on u.id = a.user_id
     where a.user_id = auth.uid() and a.role = 'yonetici' and lower(u.email) <> 'demo@playprobiz.com');
$$;
revoke all on function public.is_crm_owner() from public, anon;
grant execute on function public.is_crm_owner() to authenticated;

-- Üye kaydı ya da profil güncellemesi: anahtar yeniyse ekler, biliniyorsa günceller.
create or replace function public.save_member(payload jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(btrim(coalesce(payload->>'email', '')));
  v_hash  text;
  v_new   boolean;
begin
  if coalesce(payload->>'key', '') !~ '^[0-9a-f]{64}$'
     or public._err_name(payload->>'fullName') is not null
     or public._err_email(v_email, true) is not null then
    return jsonb_build_object('ok', false);
  end if;
  v_hash := encode(sha256(convert_to(payload->>'key', 'UTF8')), 'hex');
  insert into public.members as m (key_hash, member_code, full_name, email, nickname, favorite_game, card_theme, bio, avatar, points)
  values (v_hash, payload->>'memberCode', btrim(payload->>'fullName'), v_email, nullif(payload->>'nickname', ''),
          coalesce(nullif(payload->>'favoriteGame', ''), 'Catan'), coalesce(nullif(payload->>'cardTheme', ''), 'purple'),
          nullif(payload->>'bio', ''), nullif(payload->>'avatar', ''), coalesce((payload->>'points')::integer, 50))
  on conflict (key_hash) do update
    set full_name = excluded.full_name, nickname = excluded.nickname, favorite_game = excluded.favorite_game,
        card_theme = excluded.card_theme, bio = excluded.bio, avatar = excluded.avatar, points = excluded.points, updated_at = now()
  returning (m.xmax = 0) into v_new;
  return jsonb_build_object('ok', true, 'new', v_new);
end $$;
revoke all on function public.save_member(jsonb) from public, anon, authenticated;
grant execute on function public.save_member(jsonb) to service_role;

alter table public.members enable row level security;
drop policy if exists crm_owner_read on public.members;
create policy crm_owner_read on public.members for select to authenticated using ((select public.is_crm_owner()));
revoke all on public.members from public, anon, authenticated;
grant select (id, member_code, full_name, email, nickname, favorite_game, card_theme, bio, avatar, points, created_at, updated_at)
  on public.members to authenticated;

commit;
notify pgrst, 'reload schema';

-- Kontrol: "club üyeleri hazır" yazmalı
select 'club üyeleri hazır' as sonuc, count(*) as uye_sayisi from public.members;
