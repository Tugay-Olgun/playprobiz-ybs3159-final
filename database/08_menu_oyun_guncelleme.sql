-- ============================================================================
-- Play ProBiz — Menü ve oyun güncellemesi (Revize · 25.12.2026)
-- 07_performans.sql'den SONRA, Supabase SQL Editor'da bir kez çalıştırın.
-- Tekrar çalıştırılırsa hata vermez, kopya oluşturmaz (idempotent).
--
-- Ne yapar?
--   1) İçecek menüsünü yeni listeye günceller (5 sıcak + 5 soğuk içecek).
--      Menüden çıkan içecekler SİLİNMEZ, pasif yapılır (active = false):
--      geçmiş siparişler bu ürünlere bağlı olduğu için silmek geçmişi bozar.
--   2) Paramanya oyunu pasif yapılır, yerine Entrika eklenir.
--   3) Tatlı eşleşmelerindeki "Paramanya" ifadeleri "Entrika" olur.
-- Geçmiş siparişlerin fiyatları değişmez (sipariş kalemi satış anındaki fiyatı saklar).
-- ============================================================================

begin;

-- 1) İçecekler: mevcut ürünlerin adı ve fiyatı güncellenir, yeni ürünler eklenir
insert into public.products (slug, name, category, current_price_kurus, game_pairing, active) values
  ('hd_cay',       'Çay',            'sicak-icecek',  4500, 'Tüm Kutu Oyunları',      true),
  ('hd_turk',      'Türk Kahvesi',   'sicak-icecek', 11000, 'Scrabble veya Monopoly', true),
  ('hd_filtre',    'Filtre Kahve',   'sicak-icecek', 13000, 'Strateji Oyunları',      true),
  ('hd_latte',     'Latte',          'sicak-icecek', 14500, 'Catan veya Dixit',       true),
  ('hd_sicakcik',  'Sıcak Çikolata', 'sicak-icecek', 14500, 'Hogwarts Brownie ile',   true),
  ('cd_icelatte',  'Ice Latte',      'soguk-icecek', 15000, 'Monopoly veya Entrika',  true),
  ('cd_americano', 'Ice Americano',  'soguk-icecek', 13500, 'Codenames veya Catan',   true),
  ('cd_berry',     'Milkshake',      'soguk-icecek', 17500, 'UNO veya Tabu',          true),
  ('cd_kutu',      'Kutu İçecekler', 'soguk-icecek',  7500, 'Tüm Kutu Oyunları',      true),
  ('cd_su',        'Su (500 ml)',    'soguk-icecek',  2500, 'Tüm Kutu Oyunları',      true)
on conflict (slug) do update set name = excluded.name, category = excluded.category,
  current_price_kurus = excluded.current_price_kurus, game_pairing = excluded.game_pairing,
  active = true;

-- Menüden çıkan içecekler: pasif (geçmiş siparişler korunur)
update public.products set active = false
where slug in ('cd_limonata', 'cd_hibiscus', 'cd_mocha');

-- 3) Tatlı ve içecek eşleşmelerinde Paramanya → Entrika
update public.products
set game_pairing = replace(game_pairing, 'Paramanya', 'Entrika')
where game_pairing like '%Paramanya%';

-- 2) Oyunlar: Paramanya pasif, Entrika aktif
insert into public.games (slug, name, min_players, max_players, player_label, categories, duration_label, active) values
  ('entrika', 'Entrika', 5, 10, '5-10 Kişi', array['Parti'], '15-30 dk', true)
on conflict (slug) do update set name = excluded.name, min_players = excluded.min_players,
  max_players = excluded.max_players, player_label = excluded.player_label,
  categories = excluded.categories, duration_label = excluded.duration_label, active = true;

update public.games set active = false where slug = 'paramanya';

commit;

-- Kontrol: aktif içecekler (10 satır) ve aktif oyunlar (9 satır)
select category, name, current_price_kurus / 100 as fiyat_tl
from public.products
where active and category in ('sicak-icecek', 'soguk-icecek')
order by category, current_price_kurus;

select name, player_label, duration_label from public.games where active order by name;
