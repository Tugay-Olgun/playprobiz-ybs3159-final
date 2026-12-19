-- ============================================================================
-- Play ProBiz — Ürün ve Oyun Kataloğu (İstem 10)
-- Kaynak: web sitesindeki menü, mağaza ve oyun kütüphanesi verisi (website/js/app.js).
-- 01_schema.sql'den SONRA çalıştırın. Tekrar çalıştırılırsa fiyatları günceller, kopya oluşturmaz.
-- ============================================================================

insert into public.products (slug, name, category, current_price_kurus, game_pairing) values
  ('c_chimney', 'Chimney Cake', 'konsept-tatli', 15500, 'Tabu veya Paramanya'),
  ('c_monopoly', 'Monopoly Pastası', 'konsept-tatli', 18500, 'Monopoly'),
  ('c_uno', 'UNO Cheesecake', 'konsept-tatli', 17500, 'UNO'),
  ('c_hogwarts', 'Hogwarts Brownie', 'konsept-tatli', 16500, 'Dixit'),
  ('c_catan', 'Catan Cookie', 'konsept-tatli', 13500, 'Catan'),
  ('c_jenga', 'Jenga Cheesecake Bites', 'konsept-tatli', 17000, 'Jenga'),
  ('c_pacman', 'Pac-Man Donut', 'konsept-tatli', 12500, 'UNO veya Codenames'),
  ('c_dnd', 'D&D Lava Cake', 'konsept-tatli', 17500, 'Paramanya veya Catan'),
  ('c_space', 'Lost in Space Tart', 'konsept-tatli', 16500, 'Dixit'),
  ('c_chess', 'Chess Cake', 'konsept-tatli', 18000, 'Scrabble veya Strateji Oyunları'),
  ('c_amongus', 'Among Us Cake', 'konsept-tatli', 17000, 'Codenames veya Tabu'),
  ('c_aglayan', 'Ağlayan Pasta', 'konsept-tatli', 15500, 'Rövanş Maçı Öncesi Her Oyun'),
  ('hd_turk', 'Türk Kahvesi', 'sicak-icecek', 7500, 'Scrabble veya Monopoly'),
  ('hd_latte', 'Latte / Cappuccino', 'sicak-icecek', 10500, 'Catan veya Dixit'),
  ('hd_filtre', 'Filtre Kahve', 'sicak-icecek', 9000, 'Strateji Oyunları'),
  ('hd_sicakcik', 'Sıcak Çikolata', 'sicak-icecek', 11500, 'Hogwarts Brownie ile'),
  ('hd_cay', 'Demleme Rize Çayı', 'sicak-icecek', 4500, 'Tüm Kutu Oyunları'),
  ('cd_icelatte', 'Buzlu Karamel Latte', 'soguk-icecek', 12000, 'Monopoly veya Paramanya'),
  ('cd_berry', 'Mor Neon Berry Milkshake', 'soguk-icecek', 13500, 'UNO veya Tabu'),
  ('cd_limonata', 'Ev Yapımı Naneli Limonata', 'soguk-icecek', 9500, 'Jenga veya Codenames'),
  ('cd_hibiscus', 'Soğuk Hibiskus Çayı', 'soguk-icecek', 10000, 'Dixit'),
  ('cd_mocha', 'Iced White Mocha', 'soguk-icecek', 12500, 'Catan'),
  ('pbz-tshirt', 'Play ProBiz Oversize Tişört', 'magaza', 54900, null),
  ('pbz-cap', 'Play ProBiz Neon Şapka (Cap)', 'magaza', 32900, null),
  ('pbz-notebook', 'Kutu Oyunu Skor & Not Defteri (Sert Kapak)', 'magaza', 21900, null),
  ('pbz-pens', 'Play ProBiz Özel Kalem Seti (3''lü)', 'magaza', 17900, null),
  ('pbz-tote', '"Masa Ücreti Yok" Bez Tote Çanta', 'magaza', 24900, null),
  ('pbz-stickers', 'Play ProBiz Oyun Gecesi Sticker Paketi', 'magaza', 11900, null)
on conflict (slug) do update set name = excluded.name, category = excluded.category,
  current_price_kurus = excluded.current_price_kurus, game_pairing = excluded.game_pairing;

insert into public.games (slug, name, min_players, max_players, player_label, categories, duration_label) values
  ('paramanya', 'Paramanya', 2, 4, '2-4 Kişi', array['Aile', 'Strateji'], '45-60 dk'),
  ('monopoly', 'Monopoly', 2, 6, '2-6 Kişi', array['Strateji', 'Aile'], '60-120 dk'),
  ('uno', 'UNO', 2, 10, '2-10 Kişi', array['Parti', 'Hızlı', 'Aile'], '15-30 dk'),
  ('catan', 'Catan', 3, 4, '3-4 Kişi', array['Strateji'], '60-90 dk'),
  ('tabu', 'Tabu', 4, 12, '4-10+ Kişi', array['Parti', 'Hızlı'], '30-45 dk'),
  ('jenga', 'Jenga', 2, 8, '2-8 Kişi', array['Hızlı', 'Parti', 'Aile'], '10-20 dk'),
  ('dixit', 'Dixit', 3, 8, '3-8 Kişi', array['Aile', 'Parti'], '30-45 dk'),
  ('codenames', 'Codenames', 4, 12, '4-8+ Kişi', array['Parti', 'Strateji'], '15-30 dk'),
  ('scrabble', 'Scrabble', 2, 4, '2-4 Kişi', array['Aile', 'Strateji'], '45-60 dk')
on conflict (slug) do update set name = excluded.name, min_players = excluded.min_players, max_players = excluded.max_players,
  player_label = excluded.player_label, categories = excluded.categories, duration_label = excluded.duration_label;

-- Kontrol: aşağıdaki sorgu 28 ürün ve 9 oyun döndürmeli.
-- select (select count(*) from products) as urun, (select count(*) from games) as oyun;
