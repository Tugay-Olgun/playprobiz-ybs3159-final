/* ==========================================================================
   Play ProBiz — Kapsamlı Revizyon İstemci Uygulaması
   Sıfır e-ticaret, global şans çarkı, dinamik üst kutucuk, sticky AI bardak,
   gerçek sunucu tabanlı Kural Kurabiyesi AI sohbeti & responsive WebP varlıklar
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_RESERVATIONS = "play_probiz_reservations_v2";
  const STORAGE_USERS = "play_probiz_club_users_v1";
  const STORAGE_ACTIVE_EMAIL = "play_probiz_club_active_email_v1";
  const STORAGE_INBOX = "play_probiz_email_inbox_v1";
  const STORAGE_MUG_ORDERS = "play_probiz_mug_orders_v1";
  const STORAGE_WHEEL = "play_probiz_wheel_state_v1";

  const PAGE_ORDER = [
    "home",
    "games",
    "menu",
    "mug-studio",
    "kural-kurabiyesi",
    "magaza",
    "reservation",
    "about",
    "club",
    "gallery",
    "sanal-tur",
    "contact"
  ];

  // Eski URL / hash yönlendirmeleri (#store -> #magaza, #rule-referee -> #kural-kurabiyesi)
  const ROUTE_ALIASES = {
    store: "magaza",
    "rule-referee": "kural-kurabiyesi",
    "kural-hocasi": "kural-kurabiyesi"
  };

  const PAGE_TITLES = {
    home: "Play ProBiz — Oyun ve Eğlencenin Yeni Adresi!",
    games: "Oyunlar — Play ProBiz Kutu Oyunu Kütüphanesi",
    menu: "Menü — Play ProBiz Konsept Oyun Tatlıları & İçecekler",
    "mug-studio": "ProBiz Atölye — Play ProBiz (Yalnızca Kafemize Özel)",
    "kural-kurabiyesi": "Kural Kurabiyesi — Play ProBiz Yapay Zekâ Oyun Asistanı",
    magaza: "Mağaza — Play ProBiz (Yalnızca Kafemize Özel)",
    reservation: "Rezervasyon & Etkinlikler — Play ProBiz",
    about: "Hakkımızda — Play ProBiz",
    gallery: "Galeri — Play ProBiz",
    "sanal-tur": "Sanal Tur — Play ProBiz",
    contact: "İletişim — Play ProBiz",
    club: "Hesabım — Play ProBiz Club"
  };

  // İSTEM 08: Çok sayfalı yapı — her bölüm kendi .html dosyasında
  const PAGE_FILES = {
    home: "index.html",
    games: "oyunlar.html",
    menu: "menu.html",
    "mug-studio": "bardak-studyosu.html",
    "kural-kurabiyesi": "kural-kurabiyesi.html",
    magaza: "magaza.html",
    reservation: "rezervasyon.html",
    about: "hakkimizda.html",
    club: "club.html",
    gallery: "galeri.html",
    "sanal-tur": "sanal-tur.html",
    contact: "iletisim.html"
  };
  const CURRENT_PAGE = (document.body && document.body.dataset.page) || "home";

  // 3. Ana Sayfa Üst Bilgilendirme Kutucuğu — Merkezi Veri Yapısı
  const HERO_TICKER_MESSAGES = [
    "Zarlar hazır, sıra sende! 🎲",
    "Bir kahve, bir oyun, bin anı.",
    "Bugün hangi oyunun kahramanısın?",
    "Kahveni kap, oyuna katıl!",
    "Her masada yeni bir macera.",
    "En güzel rekabet kahveyle başlar.",
    "Oyun başlasın, kahveler gelsin!",
    "Bir tur daha?"
  ];

  // 6. Kutu Oyunları Kataloğu (Özgün Sanat Yönetimli 1344x756 WebP Görseller)
  const GAMES_DATA = [
    {
      id: "entrika",
      name: "Entrika",
      mood: "Kalabalık Masa Partisi",
      players: ["5+"],
      playerLabel: "5-10 Kişi",
      categories: ["Parti"],
      duration: "15-30 dk",
      image: "assets/game_entrika.webp",
      imageSm: "assets/game_entrika-sm.webp",
      desc: "5–10 kişilik kalabalık masalar için tempolu bir parti oyunu: kim kiminle, kim kime karşı? Sohbet, tahmin ve bol kahkaha!"
    },
    {
      id: "monopoly",
      name: "Monopoly",
      mood: "Zamansız Klasik",
      players: ["2", "3-4", "5+"],
      playerLabel: "2-6 Kişi",
      categories: ["Strateji", "Aile"],
      duration: "60-120 dk",
      image: "assets/game_monopoly.webp",
      imageSm: "assets/game_monopoly-sm.webp",
      desc: "Klasik emlak ticaretinin kralı! Arsaları topla, otellerini dik ve masadaki en büyük yatırımcı ol."
    },
    {
      id: "uno",
      name: "UNO",
      mood: "Yüksek Enerji",
      players: ["2", "3-4", "5+"],
      playerLabel: "2-10 Kişi",
      categories: ["Parti", "Hızlı", "Aile"],
      duration: "15-30 dk",
      image: "assets/game_uno.webp",
      imageSm: "assets/game_uno-sm.webp",
      desc: "+4 kartlarıyla dostlukları test eden, yüksek tempolu ve kahkaha garantili klasik kart oyunu!"
    },
    {
      id: "catan",
      name: "Catan",
      mood: "Derin Strateji",
      players: ["3-4"],
      playerLabel: "3-4 Kişi",
      categories: ["Strateji"],
      duration: "60-90 dk",
      image: "assets/game_catan.webp",
      imageSm: "assets/game_catan-sm.webp",
      desc: "Kaynak topla, ticaret pazarlıkları yap, yollar ve şehirler kurarak Catan adasının lideri ol."
    },
    {
      id: "tabu",
      name: "Tabu",
      mood: "Parti & Kahkaha",
      players: ["5+"],
      playerLabel: "4-10+ Kişi",
      categories: ["Parti", "Hızlı"],
      duration: "30-45 dk",
      image: "assets/game_tabu.webp",
      imageSm: "assets/game_tabu-sm.webp",
      desc: "Yasaklı 5 kelimeyi ağzından kaçırmadan takımına en çok kelimeyi anlat; süre daralırken heyecan tavan!"
    },
    {
      id: "jenga",
      name: "Jenga",
      mood: "Denge & Gerilim",
      players: ["2", "3-4", "5+"],
      playerLabel: "2-8 Kişi",
      categories: ["Hızlı", "Parti", "Aile"],
      duration: "10-20 dk",
      image: "assets/game_jenga.webp",
      imageSm: "assets/game_jenga-sm.webp",
      desc: "Nefesini tut, tahta bloku tek elle çek ve kuleyi devirmeden en üste yerleştir. Gerilim dorukta!"
    },
    {
      id: "dixit",
      name: "Dixit",
      mood: "Fantastik Masal",
      players: ["3-4", "5+"],
      playerLabel: "3-8 Kişi",
      categories: ["Aile", "Parti"],
      duration: "30-45 dk",
      image: "assets/game_dixit.webp",
      imageSm: "assets/game_dixit-sm.webp",
      desc: "Masalsı illüstrasyonlarla hayal gücünü konuştur; ne çok kolay ne çok zor ipuçlarıyla puanları topla."
    },
    {
      id: "codenames",
      name: "Codenames",
      mood: "Gizem & Zekâ",
      players: ["5+"],
      playerLabel: "4-8+ Kişi",
      categories: ["Parti", "Strateji"],
      duration: "15-30 dk",
      image: "assets/game_codenames.webp",
      imageSm: "assets/game_codenames-sm.webp",
      desc: "Tek bir kelime ipucuyla masadaki kendi ajanlarını bul; siyah suikastçı kelimesinden uzak dur!"
    },
    {
      id: "scrabble",
      name: "Scrabble",
      mood: "Klasik Kelime",
      players: ["2", "3-4"],
      playerLabel: "2-4 Kişi",
      categories: ["Aile", "Strateji"],
      duration: "45-60 dk",
      image: "assets/game_scrabble.webp",
      imageSm: "assets/game_scrabble-sm.webp",
      desc: "Harf taşlarını tahtadaki katlama karelerine akıllıca yerleştirerek kelime hazineni yarıştır."
    }
  ];

  // 8. Menü — Yalnızca Konsept Oyun Tatlıları (Klasik Tatlılar tamamen kaldırıldı)
  // Oyun kartı açılınca gösterilen kısa "Nasıl oynanır?" maddeleri
  // (ai-app/src/knowledge/oyun-kurallari.md ile uyumlu; Entrika'nın ayrıntılı kuralı bilgi dosyasında yok)
  const GAME_HOWTO = {
    uno: [
      "Herkese 7 kart dağıtılır; açık karta renk, sayı ya da sembolle uyan bir kart atarsın.",
      "Atamazsan desteden kart çekersin; +2, +4, Engelle ve Yön Değiştir kartları oyunu karıştırır.",
      "Sondan bir önceki kartında \u201cUNO!\u201d demeyi unutma; elini ilk bitiren kazanır."
    ],
    monopoly: [
      "Zar at, piyonunu ilerlet; sahipsiz mülkü satın alabilir ya da açık artırmaya çıkarabilirsin.",
      "Bir renk grubunun tamamını toplayınca ev ve otel kurup kirayı yükseltirsin.",
      "Rakiplerini iflas ettiren son yatırımcı kazanır."
    ],
    catan: [
      "Köy ve yollarını kur; zarda çıkan sayıya komşu araziler sana kaynak verir.",
      "Kaynaklarını takas edip yol, köy ve şehir inşa edersin; 7 gelirse haydut devreye girer.",
      "İlk 10 zafer puanına ulaşan kazanır."
    ],
    tabu: [
      "İki takıma ayrılın; anlatıcı süre bitene kadar takımına kelime anlatır.",
      "Kartın altındaki yasaklı kelimeleri söylemek, işaret ya da ses taklidi yapmak yasak.",
      "Doğru tahminler takıma puan kazandırır; ihlalde zil çalınır."
    ],
    jenga: [
      "Bloklardan 18 katlı kule kurulur.",
      "Sırası gelen tek elle bir blok çekip kulenin en üstüne yerleştirir.",
      "Kuleyi deviren kaybeder."
    ],
    dixit: [
      "Anlatıcı elindeki bir kart için bir kelime, cümle ya da ses söyler.",
      "Diğerleri ipucuna uyan kendi kartını verir; kartlar karıştırılıp açılır ve anlatıcının kartı tahmin edilir.",
      "Puan tablosunda 30 puana ilk ulaşan kazanır."
    ],
    codenames: [
      "İki takım; her takımın casus şefi tek kelime ve bir sayıdan oluşan ipucu verir.",
      "Takım, masadaki 25 kelimeden kendi ajanlarını bulmaya çalışır.",
      "Suikastçı kartını seçen takım anında kaybeder; ajanlarını ilk bulan kazanır."
    ],
    scrabble: [
      "Herkes torbadan 7 harf çeker; ilk kelime ortadaki yıldızdan geçer.",
      "Yeni kelimeler tahtadakilere bağlanır; katlama kareleri puanı büyütür.",
      "Bir hamlede 7 taşın hepsini kullanırsan 50 bonus puan kazanırsın."
    ]
  };

  const CONCEPT_DESSERTS = [
    {
      id: "c_chimney",
      name: "Chimney Cake",
      ribbon: "Dışı çıtır, içi yumuşak",
      price: "155 ₺",
      hot: true,
      pairing: "Tabu veya Entrika",
      image: "assets/c_chimney.webp",
      desc: "Sıcak, çıtır dışı ve yumuşacık içiyle klasikleşmiş bir lezzet; taze tarçın, vanilyalı krema ve akışkan çikolata sosla."
    },
    {
      id: "c_monopoly",
      name: "Monopoly Pastası",
      ribbon: "Tüm mülkler senin olsun!",
      price: "185 ₺",
      hot: false,
      pairing: "Monopoly",
      image: "assets/c_monopoly.webp",
      desc: "Yalnızca kazananlar için değil, her oyuncu için özel yoğun Belçika çikolatalı ve ganajlı kutlama pastası."
    },
    {
      id: "c_uno",
      name: "UNO Cheesecake",
      ribbon: "Bir dilim daha!",
      price: "175 ₺",
      hot: false,
      pairing: "UNO",
      image: "assets/c_uno.webp",
      desc: "Renkli makaronlar ve orman meyveli sosuyla kartlar kadar eğlenceli, kremsi ve hafif imza cheesecake."
    },
    {
      id: "c_hogwarts",
      name: "Hogwarts Brownie",
      ribbon: "Hogwarts'tan daha tatlı bir yer yok!",
      price: "165 ₺",
      hot: true,
      pairing: "Dixit",
      image: "assets/c_hogwarts.webp",
      desc: "Büyülü sıcak bitter çikolata, kat kat yoğun brownie dokusu, altın kanat süslemesi ve ılık özel sos."
    },
    {
      id: "c_catan",
      name: "Catan Cookie",
      ribbon: "Hayat bir strateji oyunu!",
      price: "135 ₺",
      hot: true,
      pairing: "Catan",
      image: "assets/c_catan.webp",
      imageSm: "assets/c_catan-sm.webp",
      desc: "Kıtalar, kaynaklar ve bol çikolata bir arada; altıgen süslemeli fırından yeni çıkmış dev sıcak kurabiye."
    },
    {
      id: "c_jenga",
      name: "Jenga Cheesecake Bites",
      ribbon: "Dikkat! Yıkılabilir lezzet!",
      price: "170 ₺",
      hot: false,
      pairing: "Jenga",
      image: "assets/c_jenga.webp",
      imageSm: "assets/c_jenga-sm.webp",
      desc: "Kat kat mutluluk, her lokmada denge senin elinde; karamel ve çikolata soslu paylaşmalık cheesecake kulesi."
    },
    {
      id: "c_pacman",
      name: "Pac-Man Donut",
      ribbon: "Puanlar tatlıyla tamamlanır!",
      price: "125 ₺",
      hot: false,
      pairing: "UNO veya Codenames",
      image: "assets/c_pacman.webp",
      imageSm: "assets/c_pacman-sm.webp",
      desc: "Retro oyunun ruhunda, mango-vanilya glazürlü ve renkli süslemeli günlük taze donut."
    },
    {
      id: "c_dnd",
      name: "D&D Lava Cake",
      ribbon: "Critical hit!",
      price: "175 ₺",
      hot: true,
      pairing: "Entrika veya Catan",
      image: "assets/c_dnd.webp",
      imageSm: "assets/c_dnd-sm.webp",
      desc: "Zorlu bir macera, tatlı bir ödül; kaşığı daldırdığında akan sıcak akışkan bitter çikolata volkanı."
    },
    {
      id: "c_space",
      name: "Lost in Space Tart",
      ribbon: "Uzayda da tatlılar var!",
      price: "165 ₺",
      hot: false,
      pairing: "Dixit",
      image: "assets/c_space.webp",
      imageSm: "assets/c_space-sm.webp",
      desc: "Galaksinin en tatlı yolculuğu; yaban mersini, böğürtlen ve parlak galaksi aynalı çıtır tart."
    },
    {
      id: "c_chess",
      name: "Chess Cake",
      ribbon: "Her hamle lezzetli!",
      price: "180 ₺",
      hot: false,
      pairing: "Scrabble veya Strateji Oyunları",
      image: "assets/c_chess.webp",
      imageSm: "assets/c_chess-sm.webp",
      desc: "Strateji, sabır ve çikolatanın mükemmel dengesi; dama desenli kakao-vanilya şöleni."
    },
    {
      id: "c_amongus",
      name: "Among Us Cake",
      ribbon: "Tatlı impostor olma!",
      price: "170 ₺",
      hot: false,
      pairing: "Codenames veya Tabu",
      image: "assets/c_amongus.webp",
      imageSm: "assets/c_amongus-sm.webp",
      desc: "Kimin impostor olduğunu kimse bilemez... Kırmızı kadife dokulu ve beyaz çikolatalı sürpriz pasta."
    },
    {
      id: "c_aglayan",
      name: "Ağlayan Pasta",
      ribbon: "Ağlamak yok, yeniden dene!",
      price: "155 ₺",
      hot: false,
      pairing: "Rövanş Maçı Öncesi Her Oyun",
      image: "assets/c_aglayan.webp",
      imageSm: "assets/c_aglayan-sm.webp",
      desc: "Oyun kaybedenler için özel. Çünkü her kayıp, yeni bir oyuna ve yeni bir tatlıya başlamaktır."
    }
  ];

  const HOT_DRINKS = [
    { id: "hd_cay", image: "assets/drink_hd_cay.webp", imageSm: "assets/drink_hd_cay-sm.webp", name: "Çay", desc: "Taze demlenmiş çay, ince belli bardakta sohbetin eşlikçisi", price: "45 ₺", pairing: "Tüm Kutu Oyunları" },
    { id: "hd_turk", image: "assets/drink_hd_turk.webp", imageSm: "assets/drink_hd_turk-sm.webp", name: "Türk Kahvesi", desc: "Geleneksel cezvede pişirilir, lokum eşliğinde servis edilir", price: "110 ₺", pairing: "Scrabble veya Monopoly" },
    { id: "hd_filtre", image: "assets/drink_hd_filtre.webp", imageSm: "assets/drink_hd_filtre-sm.webp", name: "Filtre Kahve", desc: "Günlük taze demlenen aromatik kahve", price: "130 ₺", pairing: "Strateji Oyunları" },
    { id: "hd_latte", image: "assets/drink_hd_latte.webp", imageSm: "assets/drink_hd_latte-sm.webp", name: "Latte", desc: "Espresso ve kadifemsi taze süt köpüğü", price: "145 ₺", pairing: "Catan veya Dixit" },
    { id: "hd_sicakcik", image: "assets/drink_hd_sicakcik.webp", imageSm: "assets/drink_hd_sicakcik-sm.webp", name: "Sıcak Çikolata", desc: "Yoğun bitter çikolata ve krem şanti", price: "145 ₺", pairing: "Hogwarts Brownie ile" }
  ];

  const COLD_DRINKS = [
    { id: "cd_icelatte", image: "assets/drink_cd_icelatte.webp", imageSm: "assets/drink_cd_icelatte-sm.webp", name: "Ice Latte", desc: "Espresso, soğuk süt ve buz", price: "150 ₺", pairing: "Monopoly veya Entrika" },
    { id: "cd_americano", image: "assets/drink_cd_americano.webp", imageSm: "assets/drink_cd_americano-sm.webp", name: "Ice Americano", desc: "Espresso, soğuk su ve buz; sade ve ferahlatıcı", price: "135 ₺", pairing: "Codenames veya Catan" },
    { id: "cd_berry", image: "assets/drink_cd_berry.webp", imageSm: "assets/drink_cd_berry-sm.webp", name: "Milkshake", desc: "Dondurma ve süt ile hazırlanan yoğun kıvamlı milkshake", price: "175 ₺", pairing: "UNO veya Tabu" },
    { id: "cd_kutu", image: "assets/drink_cd_kutu.webp", imageSm: "assets/drink_cd_kutu-sm.webp", name: "Kutu İçecekler", desc: "Gazlı içecekler, meyve suları ve soğuk çay seçenekleri", price: "75 ₺", pairing: "Tüm Kutu Oyunları" },
    { id: "cd_su", image: "assets/drink_cd_su.webp", imageSm: "assets/drink_cd_su-sm.webp", name: "Su (500 ml)", desc: "Soğuk içme suyu", price: "25 ₺", pairing: "Tüm Kutu Oyunları" }
  ];

  // 10. Mağaza Ürünleri (Yalnızca Kafeye Özel Fiziksel Vitrin — Online Satış Yok)
  const MAGAZA_PRODUCTS = [
    {
      id: "pbz-tshirt",
      name: "Play ProBiz Oversize Tişört",
      category: "Giyim",
      price: 549,
      badge: "KAFE KOLEKSİYONU",
      colors: ["Siyah", "Mor Neon"],
      sizes: ["S", "M", "L", "XL"],
      image: "assets/store_tshirt.webp",
      desc: "%100 ağır gramaj pamuk, göğüste mor neon kurabiye & zar amblemli rahat oversize sokak stili kesim."
    },
    {
      id: "pbz-cap",
      name: "Play ProBiz Neon Şapka (Cap)",
      category: "Aksesuar",
      price: 329,
      badge: "YENİ SEZON",
      colors: ["Siyah Mat"],
      sizes: ["Standart"],
      image: "assets/store_cap.webp",
      desc: "Ayarlanabilir metal tokalı, ön paneli yüksek yoğunluklu mor zar & kurabiye nakışlı şapka."
    },
    {
      id: "pbz-notebook",
      name: "Kutu Oyunu Skor & Not Defteri (Sert Kapak)",
      category: "Kırtasiye",
      price: 219,
      badge: "STRATEJİST",
      colors: ["Mor Neon"],
      sizes: ["A5 Sert Kapak"],
      image: "assets/store_notebook.webp",
      desc: "120 sayfa noktalı & hazır skor tablolu, altın varaklı zar desenli lüks sert kapak oyun defteri."
    },
    {
      id: "pbz-pens",
      name: "Play ProBiz Özel Kalem Seti (3'lü)",
      category: "Kırtasiye",
      price: 179,
      badge: "KOLEKSİYON",
      colors: ["Siyah-Mor-Altın"],
      sizes: ["3'lü Set"],
      image: "assets/store_pens.webp",
      desc: "Mat siyah, metalik mor ve fırçalanmış altın gövdeli, klipsinde mini D20 zar detaylı 0.5mm jel kalem seti."
    },
    {
      id: "pbz-tote",
      name: '"Masa Ücreti Yok" Bez Tote Çanta',
      category: "Aksesuar",
      price: 249,
      badge: "KAFE İKONU",
      colors: ["Antrasit Siyah"],
      sizes: ["40x45 cm"],
      image: "assets/store_tote.webp",
      desc: "Kutu oyunlarını ve defterlerini rahatça taşıyan kalın kanvas kumaş, neon mor kurabiye-zar baskılı bez çanta."
    },
    {
      id: "pbz-stickers",
      name: "Play ProBiz Oyun Gecesi Sticker Paketi",
      category: "Koleksiyon",
      price: 119,
      badge: "HOLOGRAFİK",
      colors: ["Holografik"],
      sizes: ["10'lu Paket"],
      image: "assets/store_stickers.webp",
      desc: "Laptop, telefon ve matara için suya dayanıklı holografik D20 zar, kurabiye, neon bardak ve meeple stickerları."
    }
  ];

  // 4. Şans Çarkı (Mevcut 8 Oyun + Konsept Tatlı Kombini Korundu)
  const WHEEL_COMBOS = [
    { label: "Catan", sub: "Catan Cookie", game: "Catan", dessert: "Catan Cookie", color: "#5B21B6", desc: "Strateji masasında altıgen kurabiye ve kaynak pazarlığı!" },
    { label: "Monopoly", sub: "Monopoly Pastası", game: "Monopoly", dessert: "Monopoly Pastası", color: "#7E22CE", desc: "Tüm mülkler senin olsun — zaferini çikolatalı pastayla kutla!" },
    { label: "UNO", sub: "UNO Cheesecake", game: "UNO", dessert: "UNO Cheesecake", color: "#BE185D", desc: "+4 kartı çeksen bile bu renkli cheesecake yüzünü güldürecek!" },
    { label: "Tabu", sub: "Chimney Cake", game: "Tabu", dessert: "Chimney Cake", color: "#6D28D9", desc: "Süre daralırken çıtır sıcak baca tatlısıyla enerji topla!" },
    { label: "Jenga", sub: "Jenga Bites", game: "Jenga", dessert: "Jenga Cheesecake Bites", color: "#86198F", desc: "Dikkat! Hem kule hem tatlı lokmaları yıkılabilir!" },
    { label: "Dixit", sub: "Hogwarts Brownie", game: "Dixit", dessert: "Hogwarts Brownie", color: "#4C1D95", desc: "Masalsı kartlar ve sıcak altın kanatlı çikolata büyüsü!" },
    { label: "Entrika", sub: "D&D Lava Cake", game: "Entrika", dessert: "D&D Lava Cake", color: "#A21CAF", desc: "Masadaki entrikayı çözerken sıcak akan lava cake ile Critical Hit!" },
    { label: "Scrabble", sub: "Chess Cake", game: "Scrabble", dessert: "Chess Cake", color: "#3B0764", desc: "Zihin açıcı kelimeler ve dama desenli kusursuz çikolata!" }
  ];

  const WHEEL_DAILY_LIMIT = 5;

  const KURAL_WELCOME_MESSAGE =
    "Selam, ben Kural Kurabiyesi! 🍪 Oyun kuralları mı karıştı? Kimin haklı olduğunu mu merak ediyorsunuz? Bana sor, oyuna kaldığınız yerden devam edin!";

  const LEGAL_CONTENT = {
    kvkk: {
      title: "KVKK Aydınlatma Metni (6698 Sayılı Kanun)",
      html: `
        <p><strong>Veri Sorumlusu:</strong> Play ProBiz Kutu Oyunu &amp; Konsept Tatlı Kafesi (Bandırma / Balıkesir).</p>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında; Play ProBiz Club üyeliği ve masa/etkinlik rezervasyonu sırasında paylaştığınız verileriniz aşağıdaki ilkelerle işlenmektedir:</p>
        <ul>
          <li><strong>İşlenen Veriler:</strong> Ad-soyad, e-posta, telefon (isteğe bağlı), Club üye kartı bilgileri (kullanıcı adı, favori oyun, motto, puan), eklerseniz profil fotoğrafı ve rezervasyon detayları. Parolanızın yalnızca tek yönlü özeti (PBKDF2) tutulur; bu özet tarayıcınızdan çıkmaz.</li>
          <li><strong>İşleme Amacı:</strong> Üyelik puan takibi ve fiziksel kafe masa/etkinlik rezervasyon planlaması.</li>
          <li><strong>Güvenlik:</strong> Tüm yapay zekâ entegrasyonları sunucu tarafında güvenli ortam değişkenleriyle yönetilir; istemci tarafında API anahtarı tutulmaz.</li>
          <li><strong>Haklarınız:</strong> KVKK Madde 11 kapsamındaki talepleriniz için: <em>merhaba@playprobiz.com</em></li>
        </ul>
      `
    },
    privacy: {
      title: "Gizlilik Politikası",
      html: `
        <p>Play ProBiz olarak misafirlerimizin gizliliğine en üst düzeyde özen gösteriyoruz:</p>
        <ul>
          <li><strong>Güvenli Mimari:</strong> Yapay zekâ API anahtarları hiçbir zaman tarayıcı koduna gömülmez veya istemci tarafında saklanmaz.</li>
          <li><strong>Şifre Koruması:</strong> Üyelik parolaları rastgele 16-byte tuz (salt) ve 200.000 tekrarlı <code>PBKDF2-HMAC-SHA256</code> ile şifrelenir.</li>
          <li><strong>Club Üyeliği:</strong> Üye olduğunuzda ya da profilinizi kaydettiğinizde üye kartınız ve profil fotoğrafınız kafemizin yönetim paneline iletilir ve yalnızca yetkili yöneticimiz görür. Silinmesini istediğinizde bize yazmanız yeterlidir.</li>
          <li><strong>Bardak Önizleme Gizliliği:</strong> ProBiz Atölye'ye yüklediğiniz fotoğraflar önizleme sırasında yalnızca tarayıcınızda işlenir. “Tasarımı Gönder!” düğmesine basıp onay verirseniz tasarımınız ve fotoğrafınız, bardağınız hazırlanmak üzere kafemizin sipariş sistemine iletilir ve yalnızca yetkili ekibimiz görür.</li>
        </ul>
      `
    },
    cookies: {
      title: "Çerez & Yerel Depolama Politikası",
      html: `
        <p>Play ProBiz reklam veya üçüncü taraf izleme çerezi kullanmaz.</p>
        <ul>
          <li><strong>Yerel Depolama:</strong> Yalnızca üyelik oturumu, rezervasyon özeti ve Şans Çarkı günlük kullanım takibi için tarayıcınızın <code>localStorage</code> alanı kullanılır.</li>
        </ul>
      `
    }
  };

  const REWARD_CATALOG = [
    {
      id: "free_drink",
      title: "Ücretsiz Türk Kahvesi veya Latte",
      icon: "☕",
      cost_points: 100,
      discount_type: "fixed",
      discount_value: 90,
      desc: "Kafemizde masanda keyifle yudumlayacağın 1 adet Türk Kahvesi veya Latte bizden!"
    },
    {
      id: "dessert_15",
      title: "Konsept Tatlılarda %15 Kafe İndirimi",
      icon: "🍰",
      cost_points: 200,
      discount_type: "percent",
      discount_value: 15,
      desc: "Konsept oyun tatlılarımızda Bandırma kafemizde geçerli %15 Club üye indirimi!"
    },
    {
      id: "bill_25",
      title: "Kafe Hesabında %25 İndirim",
      icon: "🎂",
      cost_points: 350,
      discount_type: "percent",
      discount_value: 25,
      desc: "Arkadaş grubunla kafemizde geçerli %25 Club üye indirimi!"
    },
    {
      id: "free_mug",
      title: "Ücretsiz Fotoğraf Baskılı Hatıra Bardağı",
      icon: "✨",
      cost_points: 500,
      discount_type: "gift",
      discount_value: 0,
      desc: "ProBiz Atölye'de tasarladığın 1 adet kişiye özel fotoğraf baskılı bardak kafemizde hediye!"
    }
  ];

  /* ------------------------------------------------------------------------
     UYGULAMA DURUMU (STATE) — E-TİCARET & SEPET STATE'LERİ TAMAMEN TEMİZLENDİ
     ------------------------------------------------------------------------ */
  const state = {
    currentPage: CURRENT_PAGE,
    currentPageIndex: Math.max(0, PAGE_ORDER.indexOf(CURRENT_PAGE)),
    filterPlayer: "all",
    filterCategory: "all",
    filterQuery: "",
    expandedGameId: null,
    menuTab: "concept",
    detailItem: null,
    currentUser: null,
    draftAvatar: "",
    draftTheme: "purple",
    inbox: [],
    backend: {
      available: false,
      aiConfigured: false,
      provider: null,
      model: null
    },
    wheel: {
      angle: 0,
      spinning: false,
      lastWinner: null,
      ledTick: 0,
      pointerBounce: 0
    },
    mug: {
      photoImg: null,
      photoDataUrl: "",
      demoTag: "",
      cupColor: "neon-purple",
      lidColor: "black",
      printStyle: "framed",
      gameUniverse: "original",
      aiTransformedImg: null,
      aiTransformedUniverse: "",
      imageSource: "original",
      showBeforeOriginal: false,
      rotationDeg: 0,
      zoomPct: 100,
      panX: 0,
      panY: 0,
      slogan: "",
      showSlogan: true,
      analyzing: false,
      ambientTick: 0,
      ambientRaf: null
    },
    magaza: {
      category: "all"
    }
  };

  function isPyWebView() {
    return typeof window.pywebview !== "undefined" && window.pywebview && window.pywebview.api;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3800);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Konfeti Motoru (prefers-reduced-motion uyumlu)
  let confettiParticles = [];
  let confettiRaf = null;
  function launchNeonConfetti(count = 90) {
    if (prefersReducedMotion()) return;
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#9D4EDD", "#E040FB", "#FBBF24", "#6EE7B7", "#C77DFF", "#F472B6"];

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      confettiParticles.push({
        x: fromLeft ? canvas.width * 0.16 : canvas.width * 0.84,
        y: canvas.height * 0.56,
        vx: (fromLeft ? 1 : -1) * (3.5 + Math.random() * 8),
        vy: -(8 + Math.random() * 10),
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        life: 110 + Math.random() * 50
      });
    }

    if (!confettiRaf) {
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.28;
          p.rot += p.vrot;
          p.life -= 1;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 45));
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        });
        confettiParticles = confettiParticles.filter((p) => p.life > 0 && p.y < canvas.height + 40);
        if (confettiParticles.length > 0) {
          confettiRaf = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          confettiRaf = null;
        }
      };
      confettiRaf = requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     3. ANA SAYFA DİNAMİK ÜST BİLGİLENDİRME KUTUCUĞU (4.5 SN FADE+SLIDE)
     ------------------------------------------------------------------------ */
  let heroTickerIdx = 0;
  let heroTickerInterval = null;

  function initHeroTicker() {
    const textEl = document.getElementById("heroTickerText");
    if (!textEl || HERO_TICKER_MESSAGES.length === 0) return;

    textEl.textContent = HERO_TICKER_MESSAGES[0];
    if (heroTickerInterval) clearInterval(heroTickerInterval);

    heroTickerInterval = setInterval(() => {
      heroTickerIdx = (heroTickerIdx + 1) % HERO_TICKER_MESSAGES.length;
      const nextMsg = HERO_TICKER_MESSAGES[heroTickerIdx];

      if (prefersReducedMotion()) {
        textEl.textContent = nextMsg;
        return;
      }

      textEl.classList.add("is-leaving");
      setTimeout(() => {
        textEl.classList.remove("is-leaving");
        textEl.classList.add("is-entering");
        textEl.textContent = nextMsg;
        void textEl.offsetWidth;
        textEl.classList.remove("is-entering");
      }, 340);
    }, 4500);
  }

  /* ------------------------------------------------------------------------
     SAYFA YÖNLENDİRME (LEGACY HASH YÖNLENDİRMELİ + DİNAMİK SEO BAŞLIĞI)
     ------------------------------------------------------------------------ */
  function resolveRoute(rawId) {
    const clean = String(rawId || "").replace(/^#/, "").trim().toLowerCase();
    const mapped = ROUTE_ALIASES[clean] || clean;
    return PAGE_ORDER.includes(mapped) ? mapped : "home";
  }

  /**
   * Sayfalar arası geçiş (İstem 08).
   * Her bölüm artık ayrı bir .html dosyası olduğu için geçiş gerçek sayfa yüklemesiyle yapılır.
   * options.prefill: rezervasyon formuna taşınacak bilgiler ({ game, notes, tab }) — URL parametresi olarak gönderilir.
   */
  function navigateTo(pageId, options = {}) {
    pageId = resolveRoute(pageId);
    closeMobileNav();

    if (pageId === "club" && !state.currentUser) {
      openModal("authModal");
      return;
    }

    if (pageId === state.currentPage) {
      if (pageId === "club") renderClubProfile();
      if (pageId === "reservation" && options.prefill) applyReservationPrefill(options.prefill);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }

    let url = PAGE_FILES[pageId] || "index.html";
    if (options.prefill) {
      const q = new URLSearchParams();
      if (options.prefill.game) q.set("oyun", options.prefill.game);
      if (options.prefill.notes) q.set("not", options.prefill.notes);
      if (options.prefill.tab) q.set("sekme", options.prefill.tab);
      const qs = q.toString();
      if (qs) url += "?" + qs;
    }
    window.location.href = url;
  }

  /** Rezervasyon formunu (URL parametresinden veya aynı sayfadan) önceden doldurur. */
  function applyReservationPrefill(prefill) {
    if (!prefill) return;
    switchReservationTab(prefill.tab === "event" ? "event" : "standard");
    const sel = document.getElementById("stdGame");
    const notes = document.getElementById("stdNotes");
    if (sel && prefill.game) {
      const exists = Array.from(sel.options).some((o) => o.value === prefill.game);
      if (exists) sel.value = prefill.game;
    }
    if (notes && prefill.notes) notes.value = prefill.notes;
    if (prefill.game || prefill.notes) showToast("🎲 Seçimin rezervasyon formuna aktarıldı!");
  }

  function readReservationPrefillFromUrl() {
    const q = new URLSearchParams(window.location.search);
    const prefill = { game: q.get("oyun") || "", notes: q.get("not") || "", tab: q.get("sekme") || "" };
    return prefill.game || prefill.notes || prefill.tab ? prefill : null;
  }

  function closeMobileNav(returnFocus = false) {
    const mobileNav = document.getElementById("navLinks");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (mobileNav) mobileNav.classList.remove("open");
    if (mobileBtn) {
      mobileBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) mobileBtn.focus();
    }
  }

  /* ------------------------------------------------------------------------
     4. GLOBAL ŞANS ÇARKI (SAĞ ALT SABİT İKON + MERKEZİ MODAL + LİMİT KORUMA)
     ------------------------------------------------------------------------ */
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadWheelUsage() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_WHEEL) || "{}");
      if (parsed.date === getTodayKey()) {
        return {
          date: parsed.date,
          count: Number(parsed.count || 0),
          lastWinner: parsed.lastWinner || null
        };
      }
    } catch (_) {}
    return { date: getTodayKey(), count: 0, lastWinner: null };
  }

  function saveWheelUsage(usage) {
    try {
      localStorage.setItem(STORAGE_WHEEL, JSON.stringify(usage));
    } catch (_) {}
  }

  function updateWheelLimitUI(remainingOverride = null) {
    const metaEl = document.getElementById("wheelLimitMeta");
    const spinBtn = document.getElementById("spinWheelBtn");
    const usage = loadWheelUsage();
    const remaining = remainingOverride !== null ? remainingOverride : Math.max(0, WHEEL_DAILY_LIMIT - usage.count);

    if (metaEl) {
      metaEl.textContent =
        remaining > 0
          ? `🎟️ Bugün kalan çevirme hakkın: ${remaining} / ${WHEEL_DAILY_LIMIT}`
          : `⏳ Bugünkü ${WHEEL_DAILY_LIMIT} çevirme hakkını tamamladın. Yarın tekrar çevirebilirsin!`;
    }
    if (spinBtn && !state.wheel.spinning) {
      spinBtn.disabled = remaining <= 0;
      spinBtn.textContent = remaining <= 0 ? "⏳ Günlük Hak Doldu" : usage.lastWinner ? "🎡 Tekrar Çevir!" : "🎡 Çarkı Çevir!";
    }
  }

  function drawLuckyWheel() {
    const canvas = document.getElementById("luckyWheelCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const radius = 312;
    const sliceAngle = (Math.PI * 2) / WHEEL_COMBOS.length;

    ctx.clearRect(0, 0, W, H);

    // Metalik altın & mor dış çerçeve + derin gölge
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 34, 0, Math.PI * 2);
    const outerGrad = ctx.createLinearGradient(0, 0, W, H);
    outerGrad.addColorStop(0, "#FDE68A");
    outerGrad.addColorStop(0.32, "#B45309");
    outerGrad.addColorStop(0.65, "#9D4EDD");
    outerGrad.addColorStop(1, "#FBBF24");
    ctx.fillStyle = "#160830";
    ctx.fill();
    ctx.lineWidth = 12;
    ctx.strokeStyle = outerGrad;
    ctx.stroke();

    // İç metalik ince hat
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(253, 230, 138, 0.45)";
    ctx.stroke();

    // Parlayan çember ışıkları (16 adet)
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const lx = cx + Math.cos(a) * (radius + 21);
      const ly = cy + Math.sin(a) * (radius + 21);
      const lit = (i + state.wheel.ledTick) % 2 === 0;
      ctx.beginPath();
      ctx.arc(lx, ly, lit ? 7.5 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = lit ? "#FEF08A" : "#C084FC";
      ctx.shadowColor = lit ? "#FBBF24" : "#A855F7";
      ctx.shadowBlur = lit ? 16 : 6;
      ctx.fill();
    }
    ctx.restore();

    // Dilimler
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.wheel.angle);

    WHEEL_COMBOS.forEach((item, idx) => {
      const start = idx * sliceAngle;
      const end = start + sliceAngle;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, start, end);
      ctx.closePath();

      const sliceGrad = ctx.createRadialGradient(0, 0, 48, 0, 0, radius);
      sliceGrad.addColorStop(0, "#1E0C42");
      sliceGrad.addColorStop(0.42, item.color);
      sliceGrad.addColorStop(1, item.color);
      ctx.fillStyle = sliceGrad;
      ctx.fill();

      ctx.strokeStyle = "rgba(253, 230, 138, 0.34)";
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Net okunabilir dilim yazıları
      ctx.save();
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 6;
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 26px 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
      ctx.fillText(item.label, radius - 28, -4);
      ctx.fillStyle = "#FDE68A";
      ctx.font = "700 18px 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
      ctx.fillText(item.sub, radius - 28, 22);
      ctx.restore();
    });
    ctx.restore();

    // Merkez metalik zar/marka göbeği
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 66, 0, Math.PI * 2);
    const hubGrad = ctx.createRadialGradient(cx - 14, cy - 14, 8, cx, cy, 66);
    hubGrad.addColorStop(0, "#FEF08A");
    hubGrad.addColorStop(0.26, "#9D4EDD");
    hubGrad.addColorStop(0.75, "#2B105E");
    hubGrad.addColorStop(1, "#12062A");
    ctx.fillStyle = hubGrad;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#FDE68A";
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 20px 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PROBİZ", cx, cy + 7);
    ctx.restore();

    // Üst altın ibre (hafif titreşimli)
    ctx.save();
    ctx.translate(cx, cy - radius - 24);
    ctx.rotate(state.wheel.pointerBounce);
    ctx.beginPath();
    ctx.moveTo(0, 52);
    ctx.lineTo(-24, -14);
    ctx.lineTo(0, -4);
    ctx.lineTo(24, -14);
    ctx.closePath();
    ctx.fillStyle = "#FBBF24";
    ctx.shadowColor = "rgba(251, 191, 36, 0.85)";
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.restore();
  }

  function openLuckyWheelModal() {
    const usage = loadWheelUsage();
    if (usage.lastWinner) {
      state.wheel.lastWinner = usage.lastWinner;
      document.getElementById("wheelResultTitle").textContent = `🎉 ${usage.lastWinner.game} + ${usage.lastWinner.dessert}!`;
      document.getElementById("wheelResultDesc").textContent = usage.lastWinner.desc;
      const resBtn = document.getElementById("wheelReserveBtn");
      if (resBtn) resBtn.style.display = "inline-flex";
    }
    openModal("luckyWheelModal");
    drawLuckyWheel();
    updateWheelLimitUI();
  }

  async function spinLuckyWheel() {
    if (state.wheel.spinning) return;

    const usage = loadWheelUsage();
    if (usage.count >= WHEEL_DAILY_LIMIT) {
      updateWheelLimitUI(0);
      showToast("⏳ Bugünkü Şans Çarkı kullanım hakkınız doldu!");
      return;
    }

    state.wheel.spinning = true;
    const spinBtn = document.getElementById("spinWheelBtn");
    const resBox = document.getElementById("wheelResultBox");
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.textContent = "🎡 Çark Dönüyor...";
    }
    if (resBox) resBox.classList.remove("winner-glow");

    // Sunucu aktifse sonucu ve kullanım limitini sunucu tarafında doğrula
    let serverWinnerIdx = null;
    let serverRemaining = null;
    if (state.backend.available) {
      try {
        const resp = await fetch("/api/wheel/spin", { method: "POST" });
        const data = await resp.json();
        if (!resp.ok || !data.ok) {
          state.wheel.spinning = false;
          if (typeof data.remaining === "number") updateWheelLimitUI(data.remaining);
          showToast("⚠️ " + (data.message || "Çark çevirme limiti doldu."));
          return;
        }
        serverWinnerIdx = data.winner_index;
        serverRemaining = data.remaining;
      } catch (_) {}
    }

    const sliceAngle = (Math.PI * 2) / WHEEL_COMBOS.length;
    const chosenIdx = serverWinnerIdx !== null ? serverWinnerIdx : Math.floor(Math.random() * WHEEL_COMBOS.length);
    const startAngle = state.wheel.angle;

    // Hedef dilimi üst ibrenin (-PI/2 => 1.5*PI) tam merkezine hizala (hafif doğal sapma ile)
    const sliceCenter = (chosenIdx + 0.5 + (Math.random() - 0.5) * 0.45) * sliceAngle;
    const desiredMod = ((Math.PI * 1.5 - sliceCenter) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const currentMod = ((startAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const deltaToTarget = ((desiredMod - currentMod) + Math.PI * 2) % (Math.PI * 2);
    const fullTurns = Math.PI * 2 * (6 + Math.floor(Math.random() * 2));
    const targetAngle = startAngle + fullTurns + deltaToTarget;

    const duration = prefersReducedMotion() ? 350 : 4400;
    const startTime = performance.now();
    let prevSliceStep = -1;

    const finishSpin = () => {
      state.wheel.spinning = false;
      state.wheel.angle = targetAngle % (Math.PI * 2);
      state.wheel.pointerBounce = 0;
      drawLuckyWheel();

      const winner = WHEEL_COMBOS[chosenIdx];
      state.wheel.lastWinner = winner;

      const updated = loadWheelUsage();
      updated.count += 1;
      updated.lastWinner = winner;
      saveWheelUsage(updated);

      document.getElementById("wheelResultTitle").textContent = `🎉 ${winner.game} + ${winner.dessert}!`;
      document.getElementById("wheelResultDesc").textContent = winner.desc;
      if (resBox) resBox.classList.add("winner-glow");
      const reserveBtn = document.getElementById("wheelReserveBtn");
      if (reserveBtn) reserveBtn.style.display = "inline-flex";

      updateWheelLimitUI(serverRemaining);
      launchNeonConfetti(90);
      showToast(`🎡 Şanslı Kombin: ${winner.game} + ${winner.dessert}!`);
    };

    const animate = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Gerçekçi hızlanma + sürtünmeli yavaşlama eğrisi (easeInOut -> quartic out)
      const eased = t < 0.14
        ? 0.08 * Math.pow(t / 0.14, 2)
        : 0.08 + 0.92 * (1 - Math.pow(1 - (t - 0.14) / 0.86, 3.6));

      state.wheel.angle = startAngle + (targetAngle - startAngle) * eased;
      state.wheel.ledTick = Math.floor(elapsed / 110);

      const curSliceStep = Math.floor(state.wheel.angle / sliceAngle);
      if (curSliceStep !== prevSliceStep) {
        prevSliceStep = curSliceStep;
        state.wheel.pointerBounce = -0.18 * (1 - t * 0.6);
      } else {
        state.wheel.pointerBounce *= 0.82;
      }

      drawLuckyWheel();
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        finishSpin();
      }
    };
    requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     6. OYUNLAR KÜTÜPHANESİ (YENİDEN TASARLANMIŞ KOLEKSİYON KARTLARI)
     ------------------------------------------------------------------------ */
  function renderGames() {
    const grid = document.getElementById("gamesGrid");
    const countLabel = document.getElementById("gamesCountLabel");
    if (!grid) return;

    const q = state.filterQuery.trim().toLocaleLowerCase("tr-TR");
    const filtered = GAMES_DATA.filter((g) => {
      const matchPlayer = state.filterPlayer === "all" || g.players.includes(state.filterPlayer);
      const matchCat = state.filterCategory === "all" || g.categories.includes(state.filterCategory);
      const matchQ =
        !q ||
        g.name.toLocaleLowerCase("tr-TR").includes(q) ||
        g.desc.toLocaleLowerCase("tr-TR").includes(q) ||
        g.mood.toLocaleLowerCase("tr-TR").includes(q) ||
        g.categories.some((c) => c.toLocaleLowerCase("tr-TR").includes(q));
      return matchPlayer && matchCat && matchQ;
    });

    if (countLabel) countLabel.textContent = `${filtered.length} oyun listeleniyor`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div style="font-size:2.4rem; margin-bottom:10px;">🎲</div>
          <h3 style="margin-bottom:6px;">Seçtiğin filtrelere uygun oyun bulunamadı</h3>
          <p style="color:var(--text-muted); margin-bottom:16px;">Farklı bir kişi sayısı veya oyun türü deneyerek kütüphanemizi keşfedebilirsin.</p>
          <button type="button" class="btn btn-primary btn-sm" id="inlineResetGamesBtn">Filtreleri Sıfırla</button>
        </div>
      `;
      document.getElementById("inlineResetGamesBtn")?.addEventListener("click", resetGameFilters);
      return;
    }

    grid.innerHTML = filtered
      .map(
        (g) => `
        <article class="game-card" data-game-id="${escapeHtml(g.id)}">
          <div class="game-card-img-wrap">
            <img
              src="${g.image}"
              ${g.imageSm ? `srcset="${g.imageSm} 640w, ${g.image} 1344w" sizes="(max-width: 620px) 100vw, (max-width: 920px) 50vw, 33vw"` : ""}
              width="1344"
              height="756"
              alt="${escapeHtml(g.name)} kutu oyunu"
              loading="lazy"
              decoding="async"
            />
            <span class="game-mood-chip">${escapeHtml(g.mood)}</span>
            <span class="game-duration-chip">⏱️ ${escapeHtml(g.duration)}</span>
            <div class="game-card-title-overlay">
              <h3>${escapeHtml(g.name)}</h3>
            </div>
          </div>
          <div class="game-card-body">
            <div class="game-tags">
              <span class="tag tag-players">👥 ${escapeHtml(g.playerLabel)}</span>
              ${g.categories.map((c) => `<span class="tag">${escapeHtml(c)}</span>`).join("")}
            </div>
            <div class="game-card-details" id="gameDetails-${escapeHtml(g.id)}">
              <p class="game-desc">${escapeHtml(g.desc)}</p>
              ${renderGameExtras(g)}
            </div>
            <div class="game-card-footer">
              <button type="button" class="game-expand-btn" aria-expanded="false" aria-controls="gameDetails-${escapeHtml(g.id)}">
                <span class="game-expand-label">Ayrıntılar</span><span class="game-expand-caret" aria-hidden="true">▾</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm reserve-game-btn" data-game="${escapeHtml(g.name)}">
                📅 Masa Ayırt
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll(".reserve-game-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gameName = btn.dataset.game;
        navigateTo("reservation", { prefill: { game: gameName, tab: "standard" } });
      });
    });

    // Karta (ya da "Ayrıntılar" düğmesine) tıklayınca kart büyür, açıklama altında açılır.
    grid.querySelectorAll(".game-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, .reserve-game-btn")) return;
        toggleGameCard(card);
      });
    });
    if (state.expandedGameId) {
      const again = grid.querySelector(`.game-card[data-game-id="${CSS.escape(state.expandedGameId)}"]`);
      if (again) toggleGameCard(again, { open: true, scroll: false });
      else state.expandedGameId = null;
    }
    if (!grid.dataset.escBound) {
      grid.dataset.escBound = "1";
      document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        const open = document.querySelector("#gamesGrid .game-card.is-expanded");
        if (open && !document.querySelector(".modal-backdrop.open")) toggleGameCard(open, { open: false });
      });
    }
  }

  function renderGameExtras(g) {
    const steps = GAME_HOWTO[g.id];
    const howTo = steps
      ? `<ol class="game-howto">${steps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ol>`
      : `<p class="game-howto-note">Ayrıntılı kurallar kutudaki kitapçıkta; masada personelimiz de yardımcı olur.</p>`;
    const dessert = CONCEPT_DESSERTS.find((d) => String(d.pairing || "").toLocaleLowerCase("tr-TR").includes(g.name.toLocaleLowerCase("tr-TR")));
    const pair = dessert
      ? `<a class="game-pair" href="menu.html" data-nav="menu">
           <img src="${escapeHtml(dessert.imageSm || dessert.image)}" width="96" height="72" loading="lazy" decoding="async" alt="" />
           <span><small>Yanına önerilen tatlı</small><strong>${escapeHtml(dessert.name)}</strong></span>
         </a>`
      : "";
    return `
      <div class="game-extras">
        <div class="game-extras-col">
          <h4 class="game-extras-title">Nasıl oynanır?</h4>
          ${howTo}
        </div>
        <div class="game-extras-col">
          ${pair}
          <a class="btn btn-ghost btn-sm game-ask-btn" href="kural-kurabiyesi.html" data-nav="kural-kurabiyesi">🍪 Kuralları Kural Kurabiyesi'ne sor</a>
        </div>
      </div>`;
  }

  function toggleGameCard(card, opts = {}) {
    const willOpen = typeof opts.open === "boolean" ? opts.open : !card.classList.contains("is-expanded");
    document.querySelectorAll("#gamesGrid .game-card.is-expanded").forEach((c) => {
      if (c === card && willOpen) return;
      c.classList.remove("is-expanded");
      const b = c.querySelector(".game-expand-btn");
      if (b) {
        b.setAttribute("aria-expanded", "false");
        b.querySelector(".game-expand-label").textContent = "Ayrıntılar";
      }
    });
    card.classList.toggle("is-expanded", willOpen);
    const btn = card.querySelector(".game-expand-btn");
    if (btn) {
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      btn.querySelector(".game-expand-label").textContent = willOpen ? "Kapat" : "Ayrıntılar";
    }
    state.expandedGameId = willOpen ? card.dataset.gameId : null;
    if (willOpen && opts.scroll !== false) {
      requestAnimationFrame(() => {
        const top = card.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height"), 10) || 76) - 16;
        window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }
  }

  function resetGameFilters() {
    state.filterPlayer = "all";
    state.filterCategory = "all";
    state.filterQuery = "";
    const input = document.getElementById("gameSearchInput");
    if (input) input.value = "";
    document.querySelectorAll("#playerFilterGroup .filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.player === "all");
    });
    document.querySelectorAll("#categoryFilterGroup .filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.category === "all");
    });
    renderGames();
  }

  /* ------------------------------------------------------------------------
     8. MENÜ SAYFASI (YALNIZCA KONSEPT OYUN TATLILARI & İÇECEKLER — SEPET YOK)
     ------------------------------------------------------------------------ */
  function attach3DTilt(cardEl) {
    if (prefersReducedMotion()) return;
    cardEl.addEventListener("mousemove", (e) => {
      const rect = cardEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -10;
      const ry = ((x / rect.width) - 0.5) * 10;
      cardEl.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      cardEl.style.setProperty("--my", `${(y / rect.height) * 100}%`);
      cardEl.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px) scale(1.012)`;
    });
    cardEl.addEventListener("mouseleave", () => {
      cardEl.style.transform = "";
    });
  }

  function renderDessertCard(item, categoryLabel) {
    const steamHtml = item.hot
      ? `<span class="hot-badge">🔥 Sıcak Servis</span>
         <div class="hot-steam-layer" aria-hidden="true">
           <span class="steam-wisp w1"></span><span class="steam-wisp w2"></span><span class="steam-wisp w3"></span>
           <span class="sparkle-dot s1"></span><span class="sparkle-dot s2"></span>
         </div>`
      : `<div class="hot-steam-layer" aria-hidden="true"><span class="sparkle-dot s1"></span></div>`;

    return `
      <article class="menu-card tilt-card" data-menu-id="${escapeHtml(item.id)}" data-menu-cat="${escapeHtml(categoryLabel)}" tabindex="0" role="button" aria-label="${escapeHtml(item.name)} — Yakından incele">
        <div class="menu-card-media">
          <img
            src="${item.image}"
            ${item.imageSm ? `srcset="${item.imageSm} 540w, ${item.image} 1152w" sizes="(max-width: 620px) 100vw, 33vw"` : ""}
            alt="${escapeHtml(item.name)}"
            loading="lazy"
            decoding="async"
          />
          ${steamHtml}
          <span class="menu-ribbon">${escapeHtml(item.ribbon)}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3>${escapeHtml(item.name)}</h3>
            <span class="price-tag">${escapeHtml(item.price)}</span>
          </div>
          <p>${escapeHtml(item.desc)}</p>
          <div class="menu-inspect-hint">
            <span>🔍 Yakından İncele</span>
            <span>🎲 ${escapeHtml(item.pairing)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function openMenuDetailModal(item, categoryLabel) {
    state.detailItem = { ...item, categoryLabel };
    document.getElementById("dessertDetailTitle").textContent = item.name;
    document.getElementById("detailImg").src = item.image || "assets/drinks_bar.webp";
    document.getElementById("detailImg").alt = item.name;
    document.getElementById("detailRibbon").textContent = item.ribbon || categoryLabel;
    document.getElementById("detailCategoryBadge").textContent = categoryLabel;
    document.getElementById("detailPrice").textContent = item.price;
    document.getElementById("detailDesc").textContent = item.desc;
    document.getElementById("detailPairing").textContent = item.pairing || "Tüm Kutu Oyunları";
    openModal("dessertDetailModal");
  }

  /* ------------------------------------------------------------------------
     İÇECEK AYRINTI PANELİ — bir içeceğe tıklayınca sağdan kayarak açılır
     (telefonda alttan). Esc, kapat düğmesi ya da karartılmış alana tıklama kapatır.
     ------------------------------------------------------------------------ */
  const DRINK_FALLBACK = "assets/drinks_bar.webp";
  const DRINK_FALLBACK_SM = "assets/drinks_bar-sm.webp";
  let drinkDrawerReturnFocus = null;

  function ensureDrinkDrawer() {
    let el = document.getElementById("drinkDrawer");
    if (el) return el;
    el = document.createElement("div");
    el.id = "drinkDrawer";
    el.className = "drink-drawer";
    el.hidden = true;
    el.innerHTML = `
      <div class="drink-drawer-backdrop" data-drawer-close></div>
      <aside class="drink-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drinkDrawerTitle">
        <button type="button" class="drink-drawer-close" data-drawer-close aria-label="Paneli kapat">✕</button>
        <div class="drink-drawer-media"><img id="drinkDrawerImg" src="" width="1152" height="864" alt="" /></div>
        <div class="drink-drawer-body">
          <span class="drink-drawer-badge" id="drinkDrawerBadge"></span>
          <h2 class="drink-drawer-title" id="drinkDrawerTitle"></h2>
          <p class="drink-drawer-price" id="drinkDrawerPrice"></p>
          <p class="drink-drawer-desc" id="drinkDrawerDesc"></p>
          <div class="drink-drawer-pair">
            <span aria-hidden="true">🎲</span>
            <div><small>Önerilen eşleşme</small><strong id="drinkDrawerPairing"></strong></div>
          </div>
          <a class="btn btn-primary drink-drawer-cta" href="rezervasyon.html">📅 Masa Ayırt</a>
        </div>
      </aside>`;
    document.body.appendChild(el);
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-drawer-close]")) closeDrinkDrawer();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrinkDrawer();
        return;
      }
      if (e.key !== "Tab") return;
      const f = [...el.querySelectorAll("button, a[href]")].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    return el;
  }

  function openDrinkDrawer(drink, catLabel, trigger) {
    const el = ensureDrinkDrawer();
    drinkDrawerReturnFocus = trigger || document.activeElement;
    const img = document.getElementById("drinkDrawerImg");
    img.src = drink.image || DRINK_FALLBACK;
    img.srcset = drink.image && drink.imageSm ? `${drink.imageSm} 540w, ${drink.image} 1152w` : "";
    img.sizes = "(max-width: 640px) 100vw, 420px";
    img.alt = drink.name;
    document.getElementById("drinkDrawerBadge").textContent = catLabel;
    document.getElementById("drinkDrawerTitle").textContent = drink.name;
    document.getElementById("drinkDrawerPrice").textContent = drink.price;
    document.getElementById("drinkDrawerDesc").textContent = drink.desc;
    document.getElementById("drinkDrawerPairing").textContent = drink.pairing || "Tüm Kutu Oyunları";
    document.querySelectorAll(".clickable-drink.is-selected").forEach((n) => n.classList.remove("is-selected"));
    if (trigger) trigger.classList.add("is-selected");
    el.hidden = false;
    document.documentElement.classList.add("drink-drawer-lock");
    requestAnimationFrame(() => {
      el.classList.add("open");
      el.querySelector(".drink-drawer-close").focus({ preventScroll: true });
    });
  }

  function closeDrinkDrawer() {
    const el = document.getElementById("drinkDrawer");
    if (!el || el.hidden) return;
    el.classList.remove("open");
    document.documentElement.classList.remove("drink-drawer-lock");
    document.querySelectorAll(".clickable-drink.is-selected").forEach((n) => n.classList.remove("is-selected"));
    const done = () => { el.hidden = true; };
    if (prefersReducedMotion()) done(); else setTimeout(done, 320);
    if (drinkDrawerReturnFocus && drinkDrawerReturnFocus.focus) drinkDrawerReturnFocus.focus({ preventScroll: true });
  }

  function renderMenu() {
    const conceptGrid = document.getElementById("conceptDessertsGrid");
    const hotList = document.getElementById("hotDrinksList");
    const coldList = document.getElementById("coldDrinksList");

    if (conceptGrid) {
      conceptGrid.innerHTML = CONCEPT_DESSERTS.map((i) => renderDessertCard(i, "Konsept Oyun Tatlısı")).join("");
    }

    document.querySelectorAll("#conceptDessertsGrid .menu-card.tilt-card").forEach((card) => {
      attach3DTilt(card);
      const triggerOpen = () => {
        const found = CONCEPT_DESSERTS.find((d) => d.id === card.dataset.menuId);
        if (found) openMenuDetailModal(found, card.dataset.menuCat);
      };
      card.addEventListener("click", triggerOpen);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen();
        }
      });
    });

    const renderDrinks = (listEl, items, catLabel) => {
      if (!listEl) return;
      listEl.innerHTML = items
        .map(
          (d) => `
          <li class="drink-item clickable-drink" data-drink-id="${escapeHtml(d.id)}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${escapeHtml(d.name)}, ${escapeHtml(d.price)}: ayrıntıları aç">
            <img class="drink-thumb" src="${escapeHtml(d.imageSm || DRINK_FALLBACK_SM)}" width="72" height="54" loading="lazy" decoding="async" alt="" />
            <div class="drink-item-text">
              <strong>${escapeHtml(d.name)}</strong>
              <small>${escapeHtml(d.desc)}</small>
            </div>
            <span class="price-tag">${escapeHtml(d.price)}</span>
          </li>
        `
        )
        .join("");

      listEl.querySelectorAll(".clickable-drink").forEach((li) => {
        const triggerOpen = () => {
          const found = items.find((x) => x.id === li.dataset.drinkId);
          if (found) openDrinkDrawer(found, catLabel, li);
        };
        li.addEventListener("click", triggerOpen);
        li.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerOpen();
          }
        });
      });
    };

    renderDrinks(hotList, HOT_DRINKS, "Sıcak İçecek");
    renderDrinks(coldList, COLD_DRINKS, "Soğuk İçecek");
    applyMenuTab(state.menuTab);
  }

  function applyMenuTab(tab) {
    state.menuTab = tab === "drinks" ? "drinks" : "concept";
    document.querySelectorAll("#menuTabs .menu-tab").forEach((btn) => {
      const active = btn.dataset.menuTab === state.menuTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll("[data-menu-section]").forEach((sec) => {
      const key = sec.getAttribute("data-menu-section");
      sec.style.display = key === state.menuTab ? "block" : "none";
    });
  }

  /* ------------------------------------------------------------------------
     9. BARDAK STÜDYOSU — 3D KONİK KARTON BARDAK CANVAS MOTORU (KORUNDU)
     ------------------------------------------------------------------------ */

  const COLOR_LABELS = {
    "matte-black": "Siyah Mat",
    "kraft-white": "Kraft/Beyaz",
    "neon-purple": "Mor Neon",
    black: "Siyah Mat",
    white: "Kraft/Beyaz"
  };
  const LID_LABELS = {
    black: "Siyah Kapak",
    white: "Beyaz Kapak"
  };
  const STYLE_LABELS = { classic: "Klasik", framed: "Çerçeveli", minimal: "Minimal" };

  const GAME_UNIVERSES = {
    original: {
      name: "Orijinal (Temasız)",
      short: "Orijinal",
      auraColors: ["#9D4EDD", "#E0AAFF"],
      particleType: "sparkle",
      prompt: "",
      slogan: "Play ProBiz Anıları Her Yudumda!",
      drink: "Ice Latte veya Latte"
    },
    hogwarts: {
      name: "Büyücü Okulu (Hogwarts) Evreni",
      short: "Hogwarts",
      auraColors: ["#F59E0B", "#A855F7", "#FDE68A"],
      particleType: "magic",
      prompt:
        "Strictly preserve the exact facial features, facial identity, hair silhouette and expression of the person/people in the uploaded photo, while COMPLETELY transforming their clothing, background, lighting, and rendering style into a cinematic 3D animated fantasy movie character (Pixar/Disney-level 3D stylized character art). Dress the subject in a detailed dark velvet wizard school robe with purple-gold scarf accents holding a glowing magic wand emitting warm golden sparks. Replace the entire background with an enchanted grand castle hall filled with hundreds of floating glowing candles, magical floating spellbooks, and warm violet-gold starlight. Do NOT just add a border or frame — fully transform the character, outfit, and world seamlessly for printing on a takeaway coffee cup. No text or watermarks.",
      slogan: "Asanı Kaldır, Kahven Büyülensin!",
      drink: "Sıcak Çikolata & Hogwarts Brownie"
    },
    monopoly: {
      name: "Monopoly Emlak Kralı Evreni",
      short: "Monopoly",
      auraColors: ["#10B981", "#FBBF24", "#FDE68A"],
      particleType: "gold",
      prompt:
        "Strictly preserve the exact facial features, identity and expression of the person/people in the uploaded photo, while COMPLETELY transforming their outfit, background, lighting, and art style into a vibrant 3D stylized animated real-estate tycoon character. Dress them in a classy tailored tuxedo jacket with a sleek vintage top hat and emerald-gold bowtie. Replace the entire background with a dazzling glowing nighttime luxury metropolis skyline featuring iconic miniature red hotels, sparkling emerald skyscrapers, golden dice, and fluttering stylized banknotes swirling in cinematic golden-emerald light. Do NOT just add a frame — fully re-render the person, costume, and environment seamlessly. No messy text or watermarks.",
      slogan: "Tüm Mülkler Senin, Kahven Bizden!",
      drink: "Ice Latte & Monopoly Pastası"
    },
    uno: {
      name: "UNO Neon Aksiyon Evreni",
      short: "UNO",
      auraColors: ["#EF4444", "#FACC15", "#3B82F6", "#22C55E"],
      particleType: "neon",
      prompt:
        "Strictly preserve the exact facial features, identity and expression of the person/people in the uploaded photo, while COMPLETELY transforming their clothing, background, lighting, and style into a hyper-energetic 3D comic-animation (Spider-Verse inspired) character portrait. Dress them in stylish futuristic neon streetwear hoodie with vibrant red, yellow, electric blue, and neon green accents. Replace the entire background with an explosive neon arcade energy vortex filled with floating glowing +4 wild action cards, electric lightning arcs, and glossy halftone comic highlights. Do NOT just add a frame — completely transform outfit, background, and stylized shading. No messy gibberish text or watermarks.",
      slogan: "+4 Enerji, Sınırsız Kahkaha!",
      drink: "Milkshake & UNO Cheesecake"
    },
    catan: {
      name: "Catan Ada Kaşifi Evreni",
      short: "Catan",
      auraColors: ["#F59E0B", "#FDE047", "#FB923C"],
      particleType: "sunset",
      prompt:
        "Strictly preserve the exact facial features, identity and expression of the person/people in the uploaded photo, while COMPLETELY transforming their outfit, background, lighting, and art style into a rich painterly 3D animated adventure explorer character. Dress them in a detailed leather-trimmed island explorer cloak with a brass compass pendant. Replace the entire background with a breathtaking golden-hour sunset island landscape featuring lush golden wheat fields, rolling pine hills, distant hexagonal coastal cliffs, cozy wooden settlements, and tiny sailboats on a shimmering sea. Do NOT just add a border — fully transform costume, scenery, and warm sunset lighting. No text or watermarks.",
      slogan: "Altın Buğday, Kazanan Strateji!",
      drink: "Filtre Kahve & Catan Cookie"
    },
    space: {
      name: "Uzay / Among Us Evreni",
      short: "Uzay",
      auraColors: ["#A855F7", "#38BDF8", "#F472B6"],
      particleType: "stars",
      prompt:
        "Strictly preserve the exact facial features, identity and expression of the person/people in the uploaded photo, while COMPLETELY transforming their outfit, background, lighting, and style into a polished 3D animated sci-fi character. Dress them in a sleek glowing purple neon space-explorer astronaut suit with an open/clear glowing glass helmet visor so their face stays completely recognizable and crisp. Replace the entire background with a colorful deep-space cosmic nebula, glowing galaxy stars, cute floating crewmate silhouettes, and a futuristic purple-lit orbital space station window. Do NOT just add a border — completely transform suit, cosmic lighting, and space station world. No text or watermarks.",
      slogan: "Galaksideki En İyi Hamle Senin!",
      drink: "Milkshake & Lost in Space Tart"
    },
    dnd: {
      name: "D&D Fantastik Macera Evreni",
      short: "D&D",
      auraColors: ["#C026D3", "#7C3AED", "#F59E0B"],
      particleType: "arcane",
      prompt:
        "Strictly preserve the exact facial features, identity and expression of the person/people in the uploaded photo, while COMPLETELY transforming their clothing, background, lighting, and style into an epic 3D stylized tabletop RPG fantasy hero illustration. Dress them in an ornate mystical adventurer cloak with glowing purple runes and silver pauldrons, with a luminous levitating crystalline purple D20 polyhedral die radiating arcane sparks beside them. Replace the entire background with an enchanting torch-lit fantasy tavern and mystical glowing crystal cavern horizon. Do NOT just add a frame — fully re-render the character costume, arcane lighting, and fantasy environment seamlessly. No text or watermarks.",
      slogan: "Kritik 20 Geldi, Macera Başladı!",
      drink: "Sıcak Çikolata & D&D Lava Cake"
    }
  };

  const AMBIENT_PARTICLES = Array.from({ length: 22 }, (_, i) => ({
    angle: (i / 22) * Math.PI * 2,
    radiusX: 145 + (i % 5) * 26,
    radiusY: 118 + ((i * 3) % 5) * 26,
    speed: 0.004 + (i % 4) * 0.0022,
    size: 2.2 + (i % 4) * 1.35,
    phase: i * 0.72
  }));

  function startMugAmbientLoop() {
    if (state.mug.ambientRaf || prefersReducedMotion()) return;
    let lastTs = 0;
    const step = (ts) => {
      if (state.currentPage !== "mug-studio") {
        state.mug.ambientRaf = null;
        return;
      }
      if (ts - lastTs >= 42) {
        lastTs = ts;
        state.mug.ambientTick += 0.055;
        drawMugCanvas();
      }
      state.mug.ambientRaf = requestAnimationFrame(step);
    };
    state.mug.ambientRaf = requestAnimationFrame(step);
  }

  function stopMugAmbientLoop() {
    if (state.mug.ambientRaf) {
      cancelAnimationFrame(state.mug.ambientRaf);
      state.mug.ambientRaf = null;
    }
  }

  function updateUniverseBadgeUI() {
    const badge = document.getElementById("universeSourceBadge");
    const toggleBtn = document.getElementById("beforeAfterToggleBtn");
    const uni = GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original;

    if (toggleBtn) {
      toggleBtn.classList.toggle("showing-original", state.mug.showBeforeOriginal);
      toggleBtn.textContent = state.mug.showBeforeOriginal
        ? "Şu an: Orijinal — Evren stilini göster"
        : "Orijinal ile karşılaştır";
    }

    if (!badge) return;
    if (state.mug.showBeforeOriginal || state.mug.gameUniverse === "original") {
      badge.className = "source-badge source-cache";
      badge.textContent = state.mug.showBeforeOriginal ? "Orijinal (öncesi)" : "Orijinal görünüm";
      return;
    }

    const hasLive =
      state.mug.aiTransformedImg && state.mug.aiTransformedUniverse === state.mug.gameUniverse;
    if (hasLive) {
      badge.className = "source-badge source-live";
      badge.textContent = `Gemini AI evren stili (${uni.short})`;
    } else if (state.mug.imageSource === "canvas_fallback") {
      badge.className = "source-badge source-fallback";
      badge.textContent = `Stilize evren önizlemesi (${uni.short})`;
    } else {
      badge.className = "source-badge source-cache";
      badge.textContent = `Evren hazır — AI dönüşümü bekliyor (${uni.short})`;
    }
  }

  function drawUniverseOverlay(ctx, px, py, pw, ph, uniKey, isAiImage) {
    ctx.save();
    const alphaScale = isAiImage ? 0.45 : 1;

    if (uniKey === "monopoly") {
      // Zümrüt & Altın Emlak Kralı atmosferi + Tapu Kartı Çerçevesi + Otel siluetleri
      const wash = ctx.createLinearGradient(px, py, px, py + ph);
      wash.addColorStop(0, `rgba(6, 95, 70, ${0.26 * alphaScale})`);
      wash.addColorStop(0.55, "rgba(251, 191, 36, 0.08)");
      wash.addColorStop(1, `rgba(6, 78, 59, ${0.48 * alphaScale})`);
      ctx.fillStyle = wash;
      ctx.fillRect(px, py, pw, ph);

      // Altın tapu çift çerçeve
      ctx.strokeStyle = "#FBBF24";
      ctx.lineWidth = 3;
      ctx.strokeRect(px + 3, py + 3, pw - 6, ph - 6);
      ctx.strokeStyle = "rgba(253, 230, 138, 0.75)";
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 7, py + 7, pw - 14, ph - 14);

      // Üst Zümrüt Tapu Şeridi
      ctx.fillStyle = "rgba(6, 95, 70, 0.92)";
      ctx.fillRect(px + 8, py + 8, pw - 16, 17);
      ctx.fillStyle = "#FDE68A";
      ctx.font = "900 8.5px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🎩 MONOPOLY • TAPU SENEDİ", px + pw / 2, py + 19.5);

      // Alt köşede kırmızı otel & altın zar siluetleri
      ctx.fillStyle = "#DC2626";
      ctx.fillRect(px + 12, py + ph - 20, 11, 11);
      ctx.fillStyle = "#10B981";
      ctx.fillRect(px + 26, py + ph - 17, 9, 8);
      ctx.fillStyle = "#FBBF24";
      ctx.font = "800 9px 'Segoe UI', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("★ ₺200", px + pw - 11, py + ph - 11);
    } else if (uniKey === "uno") {
      // Kırmızı / Sarı / Mavi / Yeşil Neon Enerji Patlamaları & +4 Aksiyon Kartı Çerçevesi
      const glow = ctx.createRadialGradient(px + pw / 2, py + ph / 2, pw * 0.15, px + pw / 2, py + ph / 2, pw * 0.72);
      glow.addColorStop(0, "rgba(255,255,255,0)");
      glow.addColorStop(0.75, `rgba(239, 68, 68, ${0.28 * alphaScale})`);
      glow.addColorStop(1, `rgba(59, 130, 246, ${0.42 * alphaScale})`);
      ctx.fillStyle = glow;
      ctx.fillRect(px, py, pw, ph);

      // 4 renkli neon kenar çerçevesi
      const borderGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
      borderGrad.addColorStop(0, "#EF4444");
      borderGrad.addColorStop(0.35, "#FACC15");
      borderGrad.addColorStop(0.68, "#22C55E");
      borderGrad.addColorStop(1, "#3B82F6");
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 5;
      ctx.strokeRect(px + 3, py + 3, pw - 6, ph - 6);

      // Köşe +4 rozeti (sol üst & sağ alt)
      ctx.fillStyle = "#EF4444";
      drawRoundedRect(ctx, px + 8, py + 8, 28, 20, 6);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#FEF08A";
      ctx.font = "900 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("+4", px + 22, py + 22);

      ctx.fillStyle = "#2563EB";
      drawRoundedRect(ctx, px + pw - 42, py + ph - 26, 34, 18, 6);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 9px 'Segoe UI', sans-serif";
      ctx.fillText("UNO!", px + pw - 25, py + ph - 14);
    } else if (uniKey === "catan") {
      // Gün batımı altın buğday ışığı + Altıgen Ada Çerçevesi
      const sun = ctx.createLinearGradient(px, py, px, py + ph);
      sun.addColorStop(0, `rgba(245, 158, 11, ${0.30 * alphaScale})`);
      sun.addColorStop(0.5, "rgba(251, 191, 36, 0.06)");
      sun.addColorStop(1, `rgba(120, 53, 15, ${0.42 * alphaScale})`);
      ctx.fillStyle = sun;
      ctx.fillRect(px, py, pw, ph);

      // Altıgen petek kenar desenleri
      ctx.strokeStyle = "rgba(253, 224, 71, 0.58)";
      ctx.lineWidth = 1.6;
      const drawHex = (cx, cy, r) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i - Math.PI / 6;
          const hx = cx + Math.cos(a) * r;
          const hy = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.stroke();
      };
      drawHex(px + 18, py + 18, 12);
      drawHex(px + pw - 18, py + 18, 12);
      drawHex(px + 18, py + ph - 26, 11);
      drawHex(px + pw - 18, py + ph - 26, 11);

      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 3;
      ctx.strokeRect(px + 2, py + 2, pw - 4, ph - 4);

      ctx.fillStyle = "rgba(120, 53, 15, 0.88)";
      ctx.fillRect(px + 6, py + ph - 20, pw - 12, 15);
      ctx.fillStyle = "#FEF3C7";
      ctx.font = "800 8px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🌾 CATAN ADASI • STRATEJİ KAŞİFİ", px + pw / 2, py + ph - 9.5);
    } else if (uniKey === "paramanya") {
      // Mor-Turkuaz Neon Pasaport Stili + Şans Zarları
      const neon = ctx.createLinearGradient(px, py, px + pw, py + ph);
      neon.addColorStop(0, `rgba(123, 44, 191, ${0.34 * alphaScale})`);
      neon.addColorStop(0.5, "rgba(6, 182, 212, 0.08)");
      neon.addColorStop(1, `rgba(6, 182, 212, ${0.38 * alphaScale})`);
      ctx.fillStyle = neon;
      ctx.fillRect(px, py, pw, ph);

      ctx.strokeStyle = "#22D3EE";
      ctx.setLineDash([7, 4]);
      ctx.lineWidth = 2.6;
      ctx.strokeRect(px + 4, py + 4, pw - 8, ph - 8);
      ctx.setLineDash([]);

      // Pasaport damgası (sağ üst)
      ctx.save();
      ctx.translate(px + pw - 26, py + 22);
      ctx.rotate(-0.22);
      ctx.strokeStyle = "#22D3EE";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#A5F3FC";
      ctx.font = "900 7px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("DÜNYA", 0, -1);
      ctx.fillText("TURU", 0, 7);
      ctx.restore();

      ctx.fillStyle = "rgba(18, 8, 38, 0.86)";
      ctx.fillRect(px + 6, py + ph - 20, pw - 12, 15);
      ctx.fillStyle = "#67E8F9";
      ctx.font = "800 8px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("PLAY PROBIZ • PASAPORT", px + pw / 2, py + ph - 9.5);
    } else if (uniKey === "dixit") {
      // Masalsı Galaksi Bulutları, Pastel Yıldız Tozları & Sürreal İllüstrasyon Çerçevesi
      const dream = ctx.createRadialGradient(px + pw * 0.25, py + ph * 0.2, 10, px + pw * 0.5, py + ph * 0.5, pw * 0.8);
      dream.addColorStop(0, `rgba(244, 114, 182, ${0.32 * alphaScale})`);
      dream.addColorStop(0.55, `rgba(124, 58, 237, ${0.18 * alphaScale})`);
      dream.addColorStop(1, `rgba(30, 27, 75, ${0.46 * alphaScale})`);
      ctx.fillStyle = dream;
      ctx.fillRect(px, py, pw, ph);

      // Yıldız tozları & hilal
      const stars = [
        [0.14, 0.16, 2.3], [0.84, 0.18, 2.6], [0.22, 0.82, 2.0],
        [0.78, 0.78, 2.4], [0.5, 0.11, 2.1], [0.88, 0.48, 1.8]
      ];
      ctx.fillStyle = "#FEF08A";
      stars.forEach(([rx, ry, sr]) => {
        ctx.beginPath();
        ctx.arc(px + pw * rx, py + ph * ry, sr, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = "#F5D0FE";
      ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, px + 4, py + 4, pw - 8, ph - 8, 10);
      ctx.stroke();

      ctx.fillStyle = "#FEF08A";
      ctx.font = "700 10px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText("🌙", px + 9, py + 20);
      ctx.textAlign = "center";
      ctx.font = "italic 700 9px Georgia, serif";
      ctx.fillStyle = "#F5D0FE";
      ctx.fillText("✦ DIXIT RÜYA EVRENİ ✦", px + pw / 2, py + ph - 9);
    } else if (uniKey === "jenga") {
      // Sıcak Ahşap Blok Çerçevesi, Dramatik Spot Işığı & "DİKKAT YIKILABİLİR!" Şeridi
      const spot = ctx.createRadialGradient(px + pw / 2, py + ph * 0.25, 12, px + pw / 2, py + ph * 0.5, pw * 0.75);
      spot.addColorStop(0, "rgba(253, 230, 138, 0.16)");
      spot.addColorStop(0.65, "rgba(0, 0, 0, 0.08)");
      spot.addColorStop(1, `rgba(28, 16, 6, ${0.58 * alphaScale})`);
      ctx.fillStyle = spot;
      ctx.fillRect(px, py, pw, ph);

      // Sol ve sağ ahşap blok çerçevesi
      ctx.fillStyle = "#D97706";
      ctx.strokeStyle = "#78350F";
      ctx.lineWidth = 1;
      for (let y = py + 2; y < py + ph - 22; y += 14) {
        ctx.fillRect(px + 2, y, 8, 12);
        ctx.strokeRect(px + 2, y, 8, 12);
        ctx.fillRect(px + pw - 10, y, 8, 12);
        ctx.strokeRect(px + pw - 10, y, 8, 12);
      }

      // Alt Sarı-Siyah "DİKKAT YIKILABİLİR!" şeridi
      const bandY = py + ph - 19;
      ctx.fillStyle = "#FACC15";
      ctx.fillRect(px + 2, bandY, pw - 4, 17);
      ctx.fillStyle = "#111827";
      for (let sx = px - 10; sx < px + pw + 10; sx += 16) {
        ctx.beginPath();
        ctx.moveTo(sx, bandY);
        ctx.lineTo(sx + 6, bandY);
        ctx.lineTo(sx + 1, bandY + 17);
        ctx.lineTo(sx - 5, bandY + 17);
        ctx.closePath();
        ctx.globalAlpha = 0.22;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#111827";
      ctx.font = "900 8px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("⚠️ DİKKAT YIKILABİLİR!", px + pw / 2, bandY + 11.5);
    }

    ctx.restore();
  }

  function drawStylizedUniversePreview(ctx, pw, ph, uniKey) {
    ctx.save();
    if (uniKey === "hogwarts") {
      const grad = ctx.createRadialGradient(pw * 0.5, ph * 0.35, pw * 0.12, pw * 0.5, ph * 0.5, pw * 0.78);
      grad.addColorStop(0, "rgba(253, 230, 138, 0.10)");
      grad.addColorStop(0.65, "rgba(88, 28, 135, 0.32)");
      grad.addColorStop(1, "rgba(30, 10, 58, 0.62)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
      [[0.15, 0.16], [0.84, 0.19], [0.22, 0.82], [0.80, 0.78], [0.5, 0.12]].forEach(([rx, ry]) => {
        const g = ctx.createRadialGradient(pw * rx, ph * ry, 1, pw * rx, ph * ry, 18);
        g.addColorStop(0, "rgba(254, 243, 199, 0.95)");
        g.addColorStop(0.35, "rgba(245, 158, 11, 0.52)");
        g.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pw * rx, ph * ry, 18, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (uniKey === "monopoly") {
      const grad = ctx.createLinearGradient(0, 0, 0, ph);
      grad.addColorStop(0, "rgba(6, 95, 70, 0.36)");
      grad.addColorStop(0.5, "rgba(251, 191, 36, 0.10)");
      grad.addColorStop(1, "rgba(6, 78, 59, 0.56)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
      [[0.16, 0.24], [0.84, 0.22], [0.76, 0.82], [0.24, 0.84]].forEach(([rx, ry]) => {
        const g = ctx.createRadialGradient(pw * rx, ph * ry, 1, pw * rx, ph * ry, 16);
        g.addColorStop(0, "rgba(253, 230, 138, 0.9)");
        g.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pw * rx, ph * ry, 16, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (uniKey === "uno") {
      const grad = ctx.createRadialGradient(pw * 0.5, ph * 0.5, pw * 0.2, pw * 0.5, ph * 0.5, pw * 0.78);
      grad.addColorStop(0, "rgba(255, 255, 255, 0)");
      grad.addColorStop(0.7, "rgba(239, 68, 68, 0.34)");
      grad.addColorStop(1, "rgba(37, 99, 235, 0.52)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
    } else if (uniKey === "catan") {
      const grad = ctx.createLinearGradient(0, 0, 0, ph);
      grad.addColorStop(0, "rgba(245, 158, 11, 0.36)");
      grad.addColorStop(0.45, "rgba(253, 224, 71, 0.08)");
      grad.addColorStop(1, "rgba(120, 53, 15, 0.52)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
    } else if (uniKey === "space") {
      const grad = ctx.createRadialGradient(pw * 0.5, ph * 0.45, pw * 0.18, pw * 0.5, ph * 0.5, pw * 0.78);
      grad.addColorStop(0, "rgba(56, 189, 248, 0.06)");
      grad.addColorStop(0.68, "rgba(124, 58, 237, 0.38)");
      grad.addColorStop(1, "rgba(15, 23, 42, 0.68)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
      [[0.12, 0.15], [0.88, 0.2], [0.18, 0.76], [0.85, 0.8], [0.46, 0.1], [0.68, 0.14]].forEach(([rx, ry]) => {
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.beginPath();
        ctx.arc(pw * rx, ph * ry, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (uniKey === "dnd") {
      const grad = ctx.createRadialGradient(pw * 0.5, ph * 0.42, pw * 0.16, pw * 0.5, ph * 0.5, pw * 0.78);
      grad.addColorStop(0, "rgba(192, 38, 211, 0.08)");
      grad.addColorStop(0.65, "rgba(91, 33, 182, 0.38)");
      grad.addColorStop(1, "rgba(24, 9, 44, 0.68)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
    }
    ctx.restore();
  }

  function updateCanvasStatusTag() {
    const tag = document.getElementById("canvasStatusTag");
    if (tag) {
      const sign = state.mug.rotationDeg > 0 ? "+" : "";
      const uniShort = (GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original).short;
      const colorLabel = COLOR_LABELS[state.mug.cupColor] || "Mor Neon";
      const lidLabel = LID_LABELS[state.mug.lidColor] || "Siyah Kapak";
      tag.textContent = `${uniShort} • ${colorLabel} • ${lidLabel} • ${STYLE_LABELS[state.mug.printStyle]} • ${sign}${state.mug.rotationDeg}°`;
    }
    updateUniverseBadgeUI();
  }

  function showStudioAlert(message, type = "warn") {
    const el = document.getElementById("studioAlert");
    if (!el) return;
    if (!message) {
      el.className = "studio-alert";
      el.textContent = "";
      return;
    }
    el.className = `studio-alert show ${type}`;
    el.textContent = message;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawCurvedMugText(ctx, text, centerX, baselineY, curveDepth, maxHalfWidth, font, fillColor) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = fillColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalWidth = widths.reduce((a, b) => a + b, 0);
    const scale = totalWidth > maxHalfWidth * 2 ? (maxHalfWidth * 2) / totalWidth : 1;

    let cursor = -((totalWidth * scale) / 2);
    for (let i = 0; i < chars.length; i++) {
      const cw = widths[i] * scale;
      const charMid = cursor + cw / 2;
      const norm = charMid / Math.max(1, maxHalfWidth);
      const yOffset = (1 - norm * norm) * curveDepth;
      const tiltAngle = -norm * 0.14;

      ctx.save();
      ctx.translate(centerX + charMid, baselineY + yOffset);
      ctx.rotate(tiltAngle);
      ctx.scale(scale, 1);
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
      cursor += cw;
    }
    ctx.restore();
  }

  function drawAmbientUniverseAura(ctx, cx, cy, uniKey, tick) {
    const uni = GAME_UNIVERSES[uniKey] || GAME_UNIVERSES.original;
    const colors = uni.auraColors || ["#9D4EDD", "#E0AAFF"];
    ctx.save();

    const aura = ctx.createRadialGradient(cx, cy, 40, cx, cy, 220);
    aura.addColorStop(0, `${colors[0]}38`);
    aura.addColorStop(0.55, `${colors[1] || colors[0]}18`);
    aura.addColorStop(1, "rgba(13, 5, 29, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    AMBIENT_PARTICLES.forEach((p, idx) => {
      const a = p.angle + tick * p.speed * 14;
      const px = cx + Math.cos(a) * p.radiusX;
      const py = cy + Math.sin(a * 0.9) * p.radiusY - Math.sin(tick + p.phase) * 8;
      if (Math.abs(px - cx) < 95 && py > 85 && py < 395) return;

      const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * 1.9 + p.phase));
      const col = colors[idx % colors.length];
      ctx.globalAlpha = uniKey === "original" ? pulse * 0.42 : pulse * 0.85;
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 10;

      if (uni.particleType === "stars" || uni.particleType === "magic" || uni.particleType === "arcane") {
        const s = p.size * 1.65;
        ctx.beginPath();
        ctx.moveTo(px, py - s);
        ctx.quadraticCurveTo(px, py, px + s, py);
        ctx.quadraticCurveTo(px, py, px, py + s);
        ctx.quadraticCurveTo(px, py, px - s, py);
        ctx.quadraticCurveTo(px, py, px, py - s);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  }

  function drawMugCanvas() {
    const canvas = document.getElementById("mugCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const rotDeg = state.mug.rotationDeg;
    const rotRad = (rotDeg * Math.PI) / 180;
    const rotShiftX = Math.sin(rotRad) * 52;
    const foreshorten = Math.max(0.78, Math.cos(rotRad * 0.88));
    const cx = W / 2;

    const activeUniverse = state.mug.showBeforeOriginal ? "original" : state.mug.gameUniverse;
    const hasLiveAiForUniverse =
      !state.mug.showBeforeOriginal &&
      state.mug.aiTransformedImg &&
      state.mug.aiTransformedUniverse === state.mug.gameUniverse &&
      state.mug.gameUniverse !== "original";

    // 1. Stüdyo Arka Planı + Canlı Evren Partikülleri
    const bgGrad = ctx.createRadialGradient(cx, H * 0.46, 30, cx, H * 0.5, W * 0.66);
    bgGrad.addColorStop(0, "rgba(48, 22, 102, 0.78)");
    bgGrad.addColorStop(0.6, "rgba(20, 9, 44, 0.94)");
    bgGrad.addColorStop(1, "rgba(10, 4, 22, 1)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    drawAmbientUniverseAura(ctx, cx, H * 0.48, activeUniverse, state.mug.ambientTick);

    // 2. Zemin Gölgesi (Konik karton bardak tabanı)
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.56)";
    ctx.beginPath();
    ctx.ellipse(cx, 412, 118, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    if (state.mug.cupColor === "neon-purple") {
      ctx.fillStyle = "rgba(157, 78, 221, 0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, 414, 140, 23, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const bodyKey =
      state.mug.cupColor === "black"
        ? "matte-black"
        : state.mug.cupColor === "white"
        ? "kraft-white"
        : state.mug.cupColor;

    const bodyPalette =
      bodyKey === "kraft-white"
        ? {
            left: "#CBB8A0", mid: "#FAF6F0", mid2: "#EFE5D8", right: "#B9A288",
            accentText: "#4C1D95", paperGrain: "rgba(120, 80, 40, 0.04)"
          }
        : bodyKey === "matte-black"
        ? {
            left: "#0A0A0F", mid: "#262632", mid2: "#181822", right: "#08080D",
            accentText: "#E0AAFF", paperGrain: "rgba(255, 255, 255, 0.02)"
          }
        : {
            left: "#3B0E6B", mid: "#9D4EDD", mid2: "#7B2CBF", right: "#360A63",
            accentText: "#FFFFFF", paperGrain: "rgba(255, 255, 255, 0.03)"
          };

    // Konik karton kahve bardağı geometrisi (KULP YOK! Üst geniş, alt konik dar)
    const cupTopY = 104;
    const cupBotY = 402;
    const cupH = cupBotY - cupTopY;
    const topHalfW = 108;
    const botHalfW = 76;

    const halfWidthAtY = (y) => {
      const t = Math.max(0, Math.min(1, (y - cupTopY) / cupH));
      return topHalfW + (botHalfW - topHalfW) * t;
    };

    // 3. KONİK KARTON BARDAK GÖVDESİ
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - topHalfW, cupTopY);
    ctx.lineTo(cx - botHalfW, cupBotY - 12);
    ctx.quadraticCurveTo(cx, cupBotY + 18, cx + botHalfW, cupBotY - 12);
    ctx.lineTo(cx + topHalfW, cupTopY);
    ctx.closePath();

    const cupGrad = ctx.createLinearGradient(cx - topHalfW, 0, cx + topHalfW, 0);
    cupGrad.addColorStop(0, bodyPalette.left);
    cupGrad.addColorStop(0.28, bodyPalette.mid);
    cupGrad.addColorStop(0.56, bodyPalette.mid2);
    cupGrad.addColorStop(1, bodyPalette.right);
    ctx.fillStyle = cupGrad;
    ctx.fill();

    if (bodyKey === "neon-purple") {
      ctx.strokeStyle = "rgba(224, 170, 255, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.clip();

    ctx.fillStyle = bodyPalette.paperGrain;
    for (let x = cx - topHalfW; x < cx + topHalfW; x += 6) {
      ctx.fillRect(x, cupTopY, 2, cupH + 20);
    }

    // 4. KONİK PERSPEKTİFLİ GÖRSEL BASKI ALANI
    const style = state.mug.printStyle;
    const printTopY = style === "minimal" ? cupTopY + 56 : style === "classic" ? cupTopY + 34 : cupTopY + 42;
    const printH = style === "minimal" ? 142 : style === "classic" ? 186 : 162;
    const widthScale = style === "minimal" ? 0.68 : style === "classic" ? 0.90 : 0.78;
    const printBotY = printTopY + printH;

    const topPrintHalf = halfWidthAtY(printTopY) * widthScale * foreshorten;
    const botPrintHalf = halfWidthAtY(printBotY) * widthScale * foreshorten;
    const printCenterX = cx + rotShiftX;

    if (style === "framed") {
      const padT = 10;
      const padB = 30;
      const padX = 9 * foreshorten;
      const fTopW = halfWidthAtY(printTopY - padT) * widthScale * foreshorten + padX;
      const fBotW = halfWidthAtY(printBotY + padB) * widthScale * foreshorten + padX;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(printCenterX - fTopW, printTopY - padT);
      ctx.quadraticCurveTo(printCenterX, printTopY - padT + 7, printCenterX + fTopW, printTopY - padT);
      ctx.lineTo(printCenterX + fBotW, printBotY + padB);
      ctx.quadraticCurveTo(printCenterX, printBotY + padB + 9, printCenterX - fBotW, printBotY + padB);
      ctx.closePath();
      ctx.fillStyle = bodyKey === "kraft-white" ? "#1B0E3C" : "#FAF6FF";
      ctx.shadowColor = "rgba(0,0,0,0.34)";
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.strokeStyle = "#C77DFF";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      drawCurvedMugText(
        ctx,
        "PLAY PROBİZ • BANDIRMA",
        printCenterX,
        printBotY + 16,
        5.5,
        fBotW - 10,
        "800 8.5px 'Plus Jakarta Sans', 'Segoe UI', sans-serif",
        bodyKey === "kraft-white" ? "#E0AAFF" : "#5B21B6"
      );
    }

    const activeImg = hasLiveAiForUniverse ? state.mug.aiTransformedImg : state.mug.photoImg;
    const bufW = 280;
    const bufH = Math.round((printH / Math.max(1, topPrintHalf * 2)) * bufW);
    const artBuf = document.createElement("canvas");
    artBuf.width = bufW;
    artBuf.height = Math.max(160, bufH);
    const bctx = artBuf.getContext("2d");

    if (activeImg) {
      const imgRatio = activeImg.width / activeImg.height;
      const boxRatio = artBuf.width / artBuf.height;
      let drawW, drawH;
      if (imgRatio > boxRatio) {
        drawH = artBuf.height;
        drawW = artBuf.height * imgRatio;
      } else {
        drawW = artBuf.width;
        drawH = artBuf.width / imgRatio;
      }
      const zoom = state.mug.zoomPct / 100;
      drawW *= zoom;
      drawH *= zoom;
      const dx = (artBuf.width - drawW) / 2 + state.mug.panX * 1.6;
      const dy = (artBuf.height - drawH) / 2 + state.mug.panY * 1.6;

      if (!hasLiveAiForUniverse && activeUniverse !== "original") {
        const filters = {
          hogwarts: "contrast(1.16) saturate(1.22) sepia(0.16) hue-rotate(-8deg)",
          monopoly: "contrast(1.14) saturate(1.20) sepia(0.15)",
          uno: "contrast(1.24) saturate(1.42)",
          catan: "contrast(1.10) saturate(1.28) sepia(0.24) brightness(1.04)",
          space: "contrast(1.18) saturate(1.32) hue-rotate(16deg)",
          dnd: "contrast(1.20) saturate(1.25) hue-rotate(-14deg)"
        };
        bctx.filter = filters[activeUniverse] || "none";
      }
      bctx.drawImage(activeImg, dx, dy, drawW, drawH);
      bctx.filter = "none";

      if (!hasLiveAiForUniverse && activeUniverse !== "original") {
        drawStylizedUniversePreview(bctx, artBuf.width, artBuf.height, activeUniverse);
      }
    } else {
      const phGrad = bctx.createLinearGradient(0, 0, artBuf.width, artBuf.height);
      phGrad.addColorStop(0, "rgba(123, 44, 191, 0.55)");
      phGrad.addColorStop(1, "rgba(18, 8, 38, 0.88)");
      bctx.fillStyle = phGrad;
      bctx.fillRect(0, 0, artBuf.width, artBuf.height);

      bctx.strokeStyle = "rgba(224, 170, 255, 0.65)";
      bctx.setLineDash([7, 7]);
      bctx.lineWidth = 2.5;
      bctx.strokeRect(10, 10, artBuf.width - 20, artBuf.height - 20);
      bctx.setLineDash([]);

      bctx.fillStyle = "#F3E8FF";
      bctx.font = "800 18px 'Segoe UI', sans-serif";
      bctx.textAlign = "center";
      bctx.fillText("📸 Fotoğraf Bekleniyor", artBuf.width / 2, artBuf.height / 2 - 8);
      bctx.font = "600 13px 'Segoe UI', sans-serif";
      bctx.fillStyle = "#D8B4FE";
      bctx.fillText("Soldan yükle veya demo seç", artBuf.width / 2, artBuf.height / 2 + 18);
    }

    ctx.save();
    if (style === "minimal") {
      const midPrintY = printTopY + printH / 2;
      const midHalf = (topPrintHalf + botPrintHalf) / 2;
      ctx.beginPath();
      ctx.ellipse(printCenterX, midPrintY, midHalf, printH / 2, 0, 0, Math.PI * 2);
      ctx.closePath();
    } else {
      ctx.beginPath();
      ctx.moveTo(printCenterX - topPrintHalf, printTopY);
      ctx.quadraticCurveTo(printCenterX, printTopY + 8, printCenterX + topPrintHalf, printTopY);
      ctx.lineTo(printCenterX + botPrintHalf, printBotY);
      ctx.quadraticCurveTo(printCenterX, printBotY + 10, printCenterX - botPrintHalf, printBotY);
      ctx.closePath();
    }
    ctx.clip();

    const strips = 42;
    const srcStripH = artBuf.height / strips;
    const dstStripH = (printH + 12) / strips;
    for (let s = 0; s < strips; s++) {
      const t = s / strips;
      const curY = printTopY + t * printH;
      const curHalfW = topPrintHalf + (botPrintHalf - topPrintHalf) * t;
      ctx.drawImage(
        artBuf,
        0,
        s * srcStripH,
        artBuf.width,
        srcStripH + 1,
        printCenterX - curHalfW,
        curY,
        curHalfW * 2,
        dstStripH + 1
      );
    }
    ctx.restore();

    if (style === "minimal") {
      const midPrintY = printTopY + printH / 2;
      const midHalf = (topPrintHalf + botPrintHalf) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(printCenterX, midPrintY, midHalf + 3, printH / 2 + 3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = bodyKey === "kraft-white" ? "rgba(91,33,182,0.55)" : "rgba(255,255,255,0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 5. KAVİSLİ AI SLOGANI
    if (state.mug.showSlogan && state.mug.slogan) {
      const sloganY = style === "framed" ? cupBotY - 38 : cupBotY - 46;
      const txt = state.mug.slogan.length > 34 ? state.mug.slogan.slice(0, 33) + "…" : state.mug.slogan;
      drawCurvedMugText(
        ctx,
        `“${txt}”`,
        printCenterX,
        sloganY,
        8.5,
        halfWidthAtY(sloganY) * 0.84 * foreshorten,
        "800 11.5px 'Plus Jakarta Sans', 'Segoe UI', sans-serif",
        bodyPalette.accentText
      );
    } else if (style !== "framed") {
      drawCurvedMugText(
        ctx,
        "PLAY PROBİZ • TAKEAWAY HATIRA",
        printCenterX,
        cupBotY - 42,
        6.5,
        halfWidthAtY(cupBotY - 42) * 0.82 * foreshorten,
        "700 9.5px 'Segoe UI', sans-serif",
        bodyPalette.accentText
      );
    }

    // 6. SİLİNDİRİK KONİK IŞIK-GÖLGE & KAĞIT PARLAMASI
    const lightShift = Math.max(0.18, Math.min(0.45, 0.27 - rotDeg * 0.002));
    const cylShade = ctx.createLinearGradient(cx - topHalfW, 0, cx + topHalfW, 0);
    cylShade.addColorStop(0, "rgba(0, 0, 0, 0.44)");
    cylShade.addColorStop(0.14, "rgba(0, 0, 0, 0.10)");
    cylShade.addColorStop(lightShift, "rgba(255, 255, 255, 0.22)");
    cylShade.addColorStop(lightShift + 0.12, "rgba(255, 255, 255, 0.03)");
    cylShade.addColorStop(0.78, "rgba(0, 0, 0, 0.08)");
    cylShade.addColorStop(1, "rgba(0, 0, 0, 0.46)");
    ctx.fillStyle = cylShade;
    ctx.fillRect(cx - topHalfW - 4, cupTopY, topHalfW * 2 + 8, cupH + 24);

    const lidShadow = ctx.createLinearGradient(0, cupTopY, 0, cupTopY + 26);
    lidShadow.addColorStop(0, "rgba(0, 0, 0, 0.45)");
    lidShadow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lidShadow;
    ctx.fillRect(cx - topHalfW, cupTopY, topHalfW * 2, 26);

    ctx.beginPath();
    ctx.moveTo(cx - botHalfW - 4, cupBotY - 14);
    ctx.quadraticCurveTo(cx, cupBotY + 12, cx + botHalfW + 4, cupBotY - 14);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();

    // 7. GERÇEKÇİ PLASTİK KAHVE BARDAĞI KAPAĞI (Siyah veya Beyaz Kapak!)
    const isWhiteLid = state.mug.lidColor === "white";
    const lidPal = isWhiteLid
      ? {
          skirtLeft: "#C8C4D4", skirtMid: "#FFFFFF", skirtRight: "#B9B3C7",
          domeLeft: "#DDD9E8", domeMid: "#FFFFFF", domeRight: "#C5BFD4",
          topFill: "#F2EFF9", rimStroke: "#DDD6EC", sipHole: "#372952", gloss: "rgba(255,255,255,0.8)"
        }
      : {
          skirtLeft: "#0B0B10", skirtMid: "#2E2E3B", skirtRight: "#0A0A0F",
          domeLeft: "#12121A", domeMid: "#3A3A4A", domeRight: "#111118",
          topFill: "#1C1C26", rimStroke: "#4B4B5E", sipHole: "#050508", gloss: "rgba(255,255,255,0.28)"
        };

    ctx.save();
    const lidW = topHalfW + 12;
    const skirtGrad = ctx.createLinearGradient(cx - lidW, 0, cx + lidW, 0);
    skirtGrad.addColorStop(0, lidPal.skirtLeft);
    skirtGrad.addColorStop(0.32, lidPal.skirtMid);
    skirtGrad.addColorStop(1, lidPal.skirtRight);

    ctx.beginPath();
    ctx.moveTo(cx - lidW, cupTopY - 10);
    ctx.lineTo(cx - lidW, cupTopY + 7);
    ctx.quadraticCurveTo(cx, cupTopY + 23, cx + lidW, cupTopY + 7);
    ctx.lineTo(cx + lidW, cupTopY - 10);
    ctx.quadraticCurveTo(cx, cupTopY + 5, cx - lidW, cupTopY - 10);
    ctx.closePath();
    ctx.fillStyle = skirtGrad;
    ctx.fill();
    ctx.strokeStyle = lidPal.rimStroke;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const domeW = topHalfW + 3;
    const domeTopY = cupTopY - 30;
    const domeGrad = ctx.createLinearGradient(cx - domeW, 0, cx + domeW, 0);
    domeGrad.addColorStop(0, lidPal.domeLeft);
    domeGrad.addColorStop(0.34, lidPal.domeMid);
    domeGrad.addColorStop(1, lidPal.domeRight);

    ctx.beginPath();
    ctx.moveTo(cx - domeW, cupTopY - 9);
    ctx.lineTo(cx - domeW + 10, domeTopY);
    ctx.quadraticCurveTo(cx, domeTopY + 12, cx + domeW - 10, domeTopY);
    ctx.lineTo(cx + domeW, cupTopY - 9);
    ctx.quadraticCurveTo(cx, cupTopY + 5, cx - domeW, cupTopY - 9);
    ctx.closePath();
    ctx.fillStyle = domeGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, domeTopY, domeW - 10, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = lidPal.topFill;
    ctx.fill();
    ctx.strokeStyle = lidPal.rimStroke;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, domeTopY + 1, domeW - 26, 8.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isWhiteLid ? "rgba(120,110,150,0.35)" : "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const sipX = cx + 48 * foreshorten + rotShiftX * 0.35;
    ctx.beginPath();
    ctx.ellipse(sipX, domeTopY + 4, 8, 3.2, -0.08, 0, Math.PI * 2);
    ctx.fillStyle = lidPal.sipHole;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx - lidW + 24, cupTopY + 2);
    ctx.quadraticCurveTo(cx - 24, cupTopY + 11, cx + 10, cupTopY + 10);
    ctx.strokeStyle = lidPal.gloss;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();

    // 8. Marka imzası — sayfadaki önizlemede gösterilmez (yalnızca bardak kalsın),
    //    yalnızca indirilen PNG'nin sol altına yazılır.
    if (state.mug.exportMode) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
      ctx.font = "600 11px 'Segoe UI', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("Play ProBiz Atölye", 18, H - 14);
      ctx.restore();
    }
  }

  function captureMugThumbnail() {
    const canvas = document.getElementById("mugCanvas");
    if (!canvas) return "";
    try {
      const thumb = document.createElement("canvas");
      thumb.width = 240;
      thumb.height = 184;
      thumb.getContext("2d").drawImage(canvas, 0, 0, 240, 184);
      return thumb.toDataURL("image/jpeg", 0.72);
    } catch (_) {
      return "";
    }
  }

  function loadImageIntoStudio(src, demoTag = "") {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const off = document.createElement("canvas");
        const maxDim = 960;
        let tw = img.naturalWidth || img.width;
        let th = img.naturalHeight || img.height;
        if (tw > maxDim || th > maxDim) {
          const scale = Math.min(maxDim / tw, maxDim / th);
          tw = Math.round(tw * scale);
          th = Math.round(th * scale);
        }
        off.width = tw;
        off.height = th;
        off.getContext("2d").drawImage(img, 0, 0, tw, th);

        let dataUrl = src;
        try {
          dataUrl = off.toDataURL("image/jpeg", 0.86);
        } catch (_) {
          if (!String(src).startsWith("data:")) dataUrl = "";
        }

        state.mug.photoImg = img;
        state.mug.photoDataUrl = dataUrl;
        state.mug.demoTag = demoTag;
        showStudioAlert("");
        drawMugCanvas();
        resolve();
      };
      img.onerror = () => {
        showStudioAlert("Görsel yüklenemedi. Lütfen geçerli bir JPG veya PNG dosyası seçin.", "warn");
        reject(new Error("IMAGE_LOAD_ERROR"));
      };
      img.src = src;
    });
  }

  function handleUploadedFile(file) {
    if (!file) return;
    if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type)) {
      showStudioAlert("Yalnızca JPG veya PNG formatında fotoğraf yükleyebilirsiniz.", "warn");
      return;
    }
    document.querySelectorAll(".demo-photo-btn").forEach((b) => b.classList.remove("active"));
    const reader = new FileReader();
    reader.onload = (ev) => {
      loadImageIntoStudio(ev.target.result, "").then(() => {
        showToast("Fotoğraf bardak önizlemesine yerleştirildi.");
      });
    };
    reader.readAsDataURL(file);
  }

  /* ------------------------------------------------------------------------
     MOR NEON HTML E-POSTA ŞABLONLARI + GELEN KUTUSU ÖNİZLEME (BROWSER + PYWEBVIEW)
     ------------------------------------------------------------------------ */
  function wrapBrowserEmailHtml(title, subtitle, bodyHtml, badgeText) {
    return `<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8" /></head>
      <body style="margin:0;padding:20px;background:#0e0621;font-family:'Segoe UI',Arial,sans-serif;color:#f8f5ff;">
        <div style="max-width:560px;margin:0 auto;background:linear-gradient(145deg,#1f1147,#120826);border:1px solid #7b2cbf;border-radius:18px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#7b2cbf,#9d4edd);padding:20px 24px;text-align:center;">
            <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(18,8,38,0.45);color:#f3d9ff;font-size:11px;font-weight:700;letter-spacing:1px;margin-bottom:6px;">${escapeHtml(badgeText)}</div>
            <h1 style="margin:0;font-size:22px;color:#fff;">🎲 Play ProBiz</h1>
            <p style="margin:4px 0 0;font-size:13px;color:#f3e8ff;">${escapeHtml(subtitle)}</p>
          </div>
          <div style="padding:22px 24px;color:#e9d5ff;font-size:13.5px;line-height:1.6;">
            <h2 style="margin:0 0 10px;font-size:18px;color:#fff;">${escapeHtml(title)}</h2>
            ${bodyHtml}
          </div>
          <div style="padding:14px 24px;background:rgba(12,5,26,0.8);border-top:1px solid rgba(157,78,221,0.3);text-align:center;font-size:11.5px;color:#a78bfa;">
            <strong>Play ProBiz Bandırma</strong> • 17 Eylül Mah. Atatürk Cd. No: 42/B • Masa Ücreti: 0 ₺<br />PLAY • TAT • TEKRAR OYNA
          </div>
        </div>
      </body></html>`;
  }

  function pushInboxNotification(emailObj, autoOpen = true) {
    if (!emailObj) return;
    if (!isPyWebView()) {
      // Başka sekmede gelen bildirimlerin üzerine yazmamak için önce güncel listeyi al
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_INBOX) || "[]");
        if (Array.isArray(saved)) state.inbox = saved;
      } catch (_) {}
    }
    state.inbox.unshift({ ...emailObj, unread: true, at: Date.now() });
    saveInbox();
    if (autoOpen) {
      openInboxModal(0);
    }
  }

  function updateInboxBadge() {
    const unread = state.inbox.filter((m) => m.unread).length;
    const clubInboxBtn = document.getElementById("clubOpenInboxBtn");
    if (clubInboxBtn) clubInboxBtn.textContent = unread ? `📬 Bildirimlerim (${unread} yeni)` : "📬 Bildirimlerim";
    if (document.getElementById("inboxModal")?.classList.contains("open")) renderInboxList();
    // Üst menüdeki zil: bütün sayfalarda, bildirimi olan ya da üye olan herkese görünür
    const bell = document.getElementById("navBell");
    if (!bell) return;
    bell.hidden = !(state.inbox.length || state.currentUser);
    const count = bell.querySelector(".nav-bell-count");
    count.hidden = !unread;
    count.textContent = unread > 9 ? "9+" : String(unread);
    bell.setAttribute("aria-label", unread ? `Bildirimlerim, ${unread} okunmamış` : "Bildirimlerim");
  }

  function initNavBell() {
    const host = document.querySelector(".nav-actions");
    if (!host || document.getElementById("navBell")) return;
    const bell = document.createElement("button");
    bell.type = "button";
    bell.id = "navBell";
    bell.className = "nav-bell";
    bell.hidden = true;
    bell.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/></svg><span class="nav-bell-count" hidden></span>';
    bell.addEventListener("click", () => openInboxModal());
    host.prepend(bell);
    // Bildirim başka sekmede gelirse buradaki zil de güncellensin
    window.addEventListener("storage", (e) => {
      if (e.key !== STORAGE_INBOX) return;
      try { state.inbox = JSON.parse(e.newValue || "[]") || []; } catch (_) { return; }
      updateInboxBadge();
    });
  }

  function saveInbox() {
    if (!isPyWebView()) try { localStorage.setItem(STORAGE_INBOX, JSON.stringify(state.inbox.slice(0, 20))); } catch (_) {}
    updateInboxBadge();
  }

  const inboxKey = (m) => String(m.id || m.created_at + m.subject);
  const inboxFind = (key) => state.inbox.find((m) => inboxKey(m) === key);

  function inboxTime(m) {
    if (!m.at) return String(m.created_at || "").replace("T", " ").slice(0, 16);   // bu özellikten önce gelen bildirim
    const dk = Math.floor((Date.now() - m.at) / 60000);
    if (dk < 1) return "az önce";
    if (dk < 60) return `${dk} dk önce`;
    if (dk < 1440) return `${Math.floor(dk / 60)} sa önce`;
    return new Date(m.at).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" });
  }

  function renderInboxList() {
    const unread = state.inbox.filter((m) => m.unread).length;
    const onlyUnread = state.inboxFilter === "unread";
    const list = state.inbox.filter((m) => !onlyUnread || m.unread);
    document.querySelectorAll("[data-inbox-filter]").forEach((b) => {
      const isUnread = b.dataset.inboxFilter === "unread";
      b.textContent = isUnread ? `Okunmamış (${unread})` : `Tümü (${state.inbox.length})`;
      b.setAttribute("aria-pressed", String(isUnread === onlyUnread));
    });
    document.getElementById("inboxTools").hidden = !state.inbox.length;
    document.getElementById("inboxReadAllBtn").disabled = !unread;
    document.getElementById("inboxList").innerHTML = list.map((m) => {
      const icon = (String(m.subject).match(/^\p{Extended_Pictographic}\uFE0F?/u) || ["🔔"])[0];
      const title = String(m.subject).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
      const key = escapeHtml(inboxKey(m));
      return `<li class="bildirim${m.unread ? " yeni" : ""}">
        <button type="button" class="bildirim-ac" data-inbox-open="${key}">
          <span class="bildirim-ikon" aria-hidden="true">${icon}</span>
          <span class="bildirim-metin"><strong>${escapeHtml(title)}</strong><small>${m.unread ? "Yeni · " : ""}${escapeHtml(inboxTime(m))}</small></span>
        </button>
        <button type="button" class="bildirim-dugme" data-inbox-toggle="${key}" title="${m.unread ? "Okundu yap" : "Okunmadı yap"}" aria-label="${m.unread ? "Okundu yap" : "Okunmadı yap"}: ${escapeHtml(title)}">${m.unread ? "✓" : "●"}</button>
        <button type="button" class="bildirim-dugme" data-inbox-delete="${key}" title="Sil" aria-label="Sil: ${escapeHtml(title)}">✕</button>
      </li>`;
    }).join("");
    const empty = document.getElementById("inboxEmptyState");
    empty.hidden = list.length > 0;
    empty.textContent = state.inbox.length ? "Okunmamış bildirimin yok, hepsini gördün! 🎉" : "Henüz bildirimin yok. Rezervasyon yapınca, bardak siparişi verince ya da kupon kazanınca burada görünür.";
  }

  function showInboxList() {
    state.inboxOpen = "";
    document.getElementById("inboxViewerWrap").hidden = true;
    document.getElementById("inboxListWrap").hidden = false;
    renderInboxList();
  }

  // Silinenler, çekmece kapanana ya da yeni bir silme yapılana kadar geri alınabilir
  function removeInbox(silinecek, metin) {
    if (!silinecek.length) return;
    const keys = new Set(silinecek.map(inboxKey));
    state.inboxUndo = silinecek;
    state.inbox = state.inbox.filter((m) => !keys.has(inboxKey(m)));
    saveInbox();
    showInboxList();
    document.getElementById("inboxUndoText").textContent = metin;
    document.getElementById("inboxUndo").hidden = false;
    document.getElementById("inboxUndoBtn").focus();
  }

  function initInboxDrawer() {
    const modal = document.getElementById("inboxModal");
    if (!modal) return;
    const on = (id, fn) => document.getElementById(id).addEventListener("click", fn);
    const focusClose = () => modal.querySelector(".modal-close").focus();
    modal.querySelectorAll("[data-inbox-filter]").forEach((b) => b.addEventListener("click", () => { state.inboxFilter = b.dataset.inboxFilter; renderInboxList(); }));
    on("inboxReadAllBtn", () => { state.inbox.forEach((m) => { m.unread = false; }); saveInbox(); focusClose(); });
    on("inboxClearBtn", () => removeInbox([...state.inbox], `${state.inbox.length} bildirim temizlendi.`));
    on("inboxBackBtn", () => { showInboxList(); focusClose(); });
    on("inboxDeleteBtn", () => { const m = inboxFind(state.inboxOpen); if (m) removeInbox([m], "Bildirim silindi."); });
    on("inboxUnreadBtn", () => { const m = inboxFind(state.inboxOpen); if (m) m.unread = true; saveInbox(); showInboxList(); focusClose(); });
    on("inboxUndoBtn", () => {
      const geri = (state.inboxUndo || []).filter((m) => !inboxFind(inboxKey(m)));
      state.inbox = [...state.inbox, ...geri].sort((a, b) => (b.at || 0) - (a.at || 0));
      state.inboxUndo = null;
      document.getElementById("inboxUndo").hidden = true;
      saveInbox();
      focusClose();
    });
    document.getElementById("inboxList").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const { inboxOpen, inboxToggle, inboxDelete } = b.dataset;
      const m = inboxFind(inboxOpen || inboxToggle || inboxDelete);
      if (!m) return;
      if (inboxOpen) { renderInboxEmailAt(state.inbox.indexOf(m)); document.getElementById("inboxBackBtn").focus(); }
      else if (inboxDelete) removeInbox([m], "Bildirim silindi.");
      else {
        m.unread = !m.unread;
        saveInbox();
        const same = [...document.querySelectorAll("[data-inbox-toggle]")].find((x) => x.dataset.inboxToggle === inboxToggle);
        if (same) same.focus(); else focusClose();
      }
    });
  }

  function renderInboxEmailAt(idx) {
    const mail = state.inbox[idx];
    if (!mail) { showInboxList(); return; }
    state.inboxOpen = inboxKey(mail);
    document.getElementById("inboxListWrap").hidden = true;
    document.getElementById("inboxViewerWrap").hidden = false;
    document.getElementById("inboxUndo").hidden = true;
    if (mail.unread) {
      mail.unread = false;
      saveInbox();
    }
    const pill = document.getElementById("inboxStatusPill");
    if (mail.status === "sent") {
      pill.className = "source-badge source-live";
      pill.textContent = "🟢 Gerçek SMTP ile Gönderildi";
    } else if (mail.status === "smtp_error") {
      pill.className = "source-badge source-fallback";
      pill.textContent = "🟠 SMTP Hatası — HTML Önizleme";
    } else if (MUG_STATUS[mail.status]) {
      pill.className = `source-badge ${MUG_STATUS[mail.status].pill}`;
      pill.textContent = `🥤 ${MUG_STATUS[mail.status].label}`;
    } else {
      pill.className = "source-badge source-cache";
      pill.textContent = "📬 Play ProBiz bildirimi";
    }
    document.getElementById("inboxSubject").textContent = mail.subject;
    document.getElementById("inboxRecipient").textContent = mail.recipient || "misafir@playprobiz.com";
    document.getElementById("inboxDate").textContent = inboxTime(mail);
    document.getElementById("inboxNoticeText").textContent = mail.notice || "";
    document.getElementById("emailPreviewFrame").srcdoc = mail.html || "";
  }

  // Sıra numarası verilirse o bildirimi, verilmezse listeyi açar
  function openInboxModal(index = null) {
    document.getElementById("inboxUndo").hidden = true;
    state.inboxUndo = null;
    state.inboxFilter = "all";
    if (index === null) showInboxList(); else renderInboxEmailAt(index);
    openModal("inboxModal");
  }

  /* ------------------------------------------------------------------------
     PLAY PROBİZ CLUB ÜYELİK SİSTEMİ (PYWEBVIEW SQLITE + TARAYICI PBKDF2 YEDEK)
     ------------------------------------------------------------------------ */
  function computeTierJS(points) {
    if (points >= 450) return { name: "ProBiz Efsane", badge: "👑", next_tier: "Maksimum Seviye", next_target: 450, progress_pct: 100 };
    if (points >= 200) return { name: "Neon Stratejist", badge: "⚡", next_tier: "ProBiz Efsane", next_target: 450, progress_pct: Math.min(100, Math.round(((points - 200) / 250) * 100)) };
    return { name: "Mor Başlangıç", badge: "🎲", next_tier: "Neon Stratejist", next_target: 200, progress_pct: Math.min(100, Math.round((points / 200) * 100)) };
  }

  async function browserPbkdf2Hash(password, saltHex) {
    const salt = saltHex || Array.from(crypto.getRandomValues(new Uint8Array(16))).map((b) => b.toString(16).padStart(2, "0")).join("");
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: enc.encode(salt), iterations: 120000, hash: "SHA-256" },
        keyMat,
        256
      );
      const hashHex = Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, "0")).join("");
      return { salt, hashHex };
    }
    // file:// secure context kısıtında hafif salted özeti
    let h = 2166136261;
    const raw = salt + ":" + password;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return { salt, hashHex: (h >>> 0).toString(16).padStart(8, "0") + salt.slice(0, 16) };
  }

  function loadBrowserUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USERS) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveBrowserUsers(map) {
    try {
      localStorage.setItem(STORAGE_USERS, JSON.stringify(map));
    } catch (_) {}
  }

  /* Club üyeliği → CRM "Club üyeleri" sayfası. Üye olurken ve profil kaydedilirken gönderilir; şifre gönderilmez.
     Bağlantı koparsa "crm_bekliyor" işareti kalır ve sonraki sayfada yeniden denenir. */
  async function uyeyiCrmeGonder(email, baslat) {
    if (isPyWebView() || !/^https?:$/.test(location.protocol)) return;
    const users = loadBrowserUsers();
    const u = users[email];
    if (!u || (!baslat && !u.crm_key)) return;   // eski üye, profilini kaydedene kadar gönderilmez
    if (!u.crm_key) u.crm_key = Array.from(crypto.getRandomValues(new Uint8Array(32))).map((b) => b.toString(16).padStart(2, "0")).join("");
    const surum = String(Date.now()) + Math.random();
    u.crm_bekliyor = surum;
    saveBrowserUsers(users);
    if (state.currentUser?.email === email) state.currentUser = u;
    try {
      const res = await fetch("/api/member", {
        method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
        body: JSON.stringify({ key: u.crm_key, memberCode: u.member_code, fullName: u.full_name, email: u.email, nickname: u.nickname || "",
          favoriteGame: u.favorite_game || "Catan", cardTheme: u.card_theme || "purple", bio: u.bio || "", avatar: u.avatar_data_url || "", points: u.points || 0 })
      });
      if (!res.ok && res.status !== 422) return;
      const son = loadBrowserUsers();
      if (son[email]?.crm_bekliyor !== surum) return;   // bu sırada yeni bir değişiklik yapılmış
      delete son[email].crm_bekliyor;
      saveBrowserUsers(son);
      if (state.currentUser?.email === email) state.currentUser = son[email];
    } catch (_) {}
  }

  function awardBrowserPoints(delta, reason) {
    if (!state.currentUser || isPyWebView()) return 0;
    const users = loadBrowserUsers();
    const u = users[state.currentUser.email];
    if (!u) return 0;
    u.points = (u.points || 0) + delta;
    u.points_ledger = u.points_ledger || [];
    u.points_ledger.unshift({ delta, reason, created_at: new Date().toISOString().slice(0, 19) });
    u.tier = computeTierJS(u.points);
    users[u.email] = u;
    saveBrowserUsers(users);
    state.currentUser = u;
    updateClubNavUI();
    uyeyiCrmeGonder(u.email);
    return delta;
  }

  /* Üyelik şifresi: beş kural da zorunludur. Güç çubuğu ve kayıt aynı listeyi kullanır. */
  const PASSWORD_RULES = [
    ["len", "en az 8 karakter", (p) => p.length >= 8],
    ["upper", "büyük harf", (p) => /\p{Lu}/u.test(p)],
    ["lower", "küçük harf", (p) => /\p{Ll}/u.test(p)],
    ["digit", "sayı", (p) => /\d/.test(p)],
    ["special", "özel karakter", (p) => /[^\p{L}\p{N}\s]/u.test(p)]
  ];
  const passwordMissing = (p) => PASSWORD_RULES.filter((r) => !r[2](p)).map((r) => r[1]);

  // Karışan harfler (0/O, 1/l/I) olmadan 14 karakterlik rastgele şifre; her türden en az bir karakter
  function suggestPassword() {
    const pick = (chars) => {   // eşit olasılık için artık değerler atılır
      const limit = 256 - (256 % chars.length);
      for (;;) { const [n] = crypto.getRandomValues(new Uint8Array(1)); if (n < limit) return chars[n % chars.length]; }
    };
    const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnpqrstuvwxyz", "23456789", "!?.*#+-"];
    const out = sets.map(pick);
    while (out.length < 14) out.push(pick(sets.join("")));
    for (let i = out.length - 1; i > 0; i--) {
      const j = Number(pick(Array.from({ length: i + 1 }, (_, n) => String(n))));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out.join("");
  }

  function initPasswordMeter() {
    const pw = document.getElementById("regPassword");
    const confirm = document.getElementById("regPasswordConfirm");
    const meter = document.getElementById("regPwMeter");
    if (!pw || !confirm || !meter) return;
    const show = document.getElementById("regPwShow");
    const match = document.getElementById("regPwMatch");
    const label = document.getElementById("regPwLabel");
    const setVisible = (v) => {
      pw.type = confirm.type = v ? "text" : "password";
      show.textContent = v ? "🙈 Gizle" : "👁️ Göster";
      show.setAttribute("aria-pressed", String(v));
    };
    const update = () => {
      const p = pw.value;
      const ok = PASSWORD_RULES.filter(([id, , test]) => {
        const pass = test(p);
        document.querySelector(`#regPwRules [data-rule="${id}"]`).classList.toggle("tamam", pass);
        return pass;
      }).length;
      const level = !p ? 0 : ok < 4 ? 1 : ok < 5 ? 2 : p.length < 12 ? 3 : 4;
      const text = ["Şifre gücü", "Zayıf", "Orta: eksikleri tamamla", "Güçlü", "Çok güçlü"][level];
      meter.dataset.level = String(level);
      if (label.textContent !== text) label.textContent = text;
      match.hidden = !confirm.value;
      const same = confirm.value === p;
      match.classList.toggle("tamam", same);
      match.textContent = same ? "✓ Şifreler aynı" : "Şifreler henüz aynı değil";
    };
    pw.addEventListener("input", update);
    confirm.addEventListener("input", update);
    show.addEventListener("click", () => setVisible(pw.type === "password"));
    document.getElementById("regPwSuggest").addEventListener("click", () => {
      pw.value = confirm.value = suggestPassword();
      setVisible(true);
      update();
      showToast("🎲 Güçlü şifren hazır. Üye olmadan önce bir yere kaydet!");
    });
    document.getElementById("registerForm").addEventListener("reset", () => setTimeout(() => { setVisible(false); update(); }));
  }

  async function registerMember(fullName, email, password) {
    if (isPyWebView()) {
      const res = await window.pywebview.api.register_member(fullName, email, password);
      if (!res.ok) return res;
      state.currentUser = res.user;
      updateClubNavUI();
      if (res.email_notification) pushInboxNotification(res.email_notification, true);
      return res;
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) return { ok: false, message: "Ad ve soyad en az 2 karakter olmalıdır." };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) return { ok: false, message: "Geçerli bir e-posta adresi girin." };
    const eksik = passwordMissing(password);
    if (eksik.length) return { ok: false, message: `Şifrende şunlar eksik: ${eksik.join(", ")}.` };

    const users = loadBrowserUsers();
    if (users[cleanEmail]) return { ok: false, message: "Bu e-posta ile zaten bir Play ProBiz Club hesabı kayıtlı." };

    const { salt, hashHex } = await browserPbkdf2Hash(password);
    const memberCode = `PBZ-CLUB-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString().slice(0, 19);
    const user = {
      id: Date.now(),
      full_name: cleanName,
      email: cleanEmail,
      password_salt: salt,
      password_hash: hashHex,
      member_code: memberCode,
      points: 50,
      tier: computeTierJS(50),
      created_at: now,
      points_ledger: [{ delta: 50, reason: "Play ProBiz Club Hoş Geldin Bonusu", created_at: now }],
      reservations: [],
      mug_designs: []
    };
    users[cleanEmail] = user;
    saveBrowserUsers(users);
    localStorage.setItem(STORAGE_ACTIVE_EMAIL, cleanEmail);
    state.currentUser = user;
    updateClubNavUI();
    uyeyiCrmeGonder(cleanEmail, true);

    const html = wrapBrowserEmailHtml(
      "Play ProBiz Club Üyeliğin Aktif!",
      "Bandırma Kutu Oyunu & Tatlı Kafesi",
      `<p>Merhaba <strong>${escapeHtml(cleanName)}</strong>, Play ProBiz Club ailesine hoş geldin!</p>
       <div style="margin:14px 0;padding:16px;border-radius:14px;background:rgba(123,44,191,0.35);border:1px solid #c77dff;text-align:center;">
         <div style="font-size:11px;color:#e0aaff;letter-spacing:1.5px;">DİJİTAL CLUB KART KODUN</div>
         <div style="font-size:22px;font-weight:900;color:#fff;letter-spacing:2px;margin:4px 0;">${memberCode}</div>
         <div style="color:#6ee7b7;font-weight:700;">✨ Hoş Geldin Hediyesi: +50 Club Puanı Yüklendi!</div>
       </div>
       <p>Masa rezervasyonlarında <strong>+100 puan</strong>, ProBiz Atölye tasarımlarında <strong>+75 puan</strong> kazanabilirsin.</p>`,
      "PLAY PROBİZ CLUB"
    );
    pushInboxNotification(
      {
        id: `MAIL-${Date.now()}`,
        recipient: cleanEmail,
        subject: `🎉 Play ProBiz Club'a Hoş Geldin ${cleanName}! (+50 Puan)`,
        html,
        created_at: now,
        status: "preview_only",
        notice: "Tarayıcı önizleme modundasınız. Masaüstü .exe sürümünde SMTP girildiğinde bu e-posta gerçek Gmail'den gönderilir."
      },
      true
    );

    return { ok: true, points_awarded: 50, user, message: `Hoş geldin ${cleanName}! +50 Club puanı hesabına yüklendi.` };
  }

  // Giriş/kayıt sonrası kurabiye animasyonu (js/efektler.js). Dosya yoksa sessizce geçer.
  function girisAnimasyonuHazirla(user) {
    const u = user || state.currentUser || {};
    const ad = u.nickname || String(u.full_name || "").trim().split(/\s+/)[0] || "";
    if (typeof window.ppGirisAnimasyonu === "function") window.ppGirisAnimasyonu(ad);
  }

  async function loginMember(email, password) {
    if (isPyWebView()) {
      const res = await window.pywebview.api.login_member(email, password);
      if (res.ok) {
        state.currentUser = res.user;
        updateClubNavUI();
      }
      return res;
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = loadBrowserUsers();
    const u = users[cleanEmail];
    if (!u) return { ok: false, message: "E-posta veya şifre hatalı." };
    const { hashHex } = await browserPbkdf2Hash(password, u.password_salt);
    if (hashHex !== u.password_hash) return { ok: false, message: "E-posta veya şifre hatalı." };

    u.tier = computeTierJS(u.points || 0);
    localStorage.setItem(STORAGE_ACTIVE_EMAIL, cleanEmail);
    state.currentUser = u;
    updateClubNavUI();
    return { ok: true, user: u, message: `Tekrar hoş geldin, ${u.full_name}!` };
  }

  async function logoutMember() {
    if (isPyWebView()) {
      await window.pywebview.api.logout_member();
    } else {
      localStorage.removeItem(STORAGE_ACTIVE_EMAIL);
    }
    state.currentUser = null;
    updateClubNavUI();
    navigateTo("home");
    showToast("Play ProBiz Club oturumunuz kapatıldı.");
  }

  function renderAvatarHtml(avatarVal, fallbackEmoji = "👑", imgClass = "") {
    if (avatarVal && String(avatarVal).startsWith("data:image")) {
      return `<img src="${avatarVal}" alt="Profil Fotoğrafı" class="${imgClass}" />`;
    }
    if (avatarVal && String(avatarVal).length <= 6) {
      return escapeHtml(avatarVal);
    }
    return fallbackEmoji;
  }

  function updateClubNavUI() {
    const footerBtn = document.getElementById("footerClubBtn");
    if (!footerBtn) return;
    // Üst menünün en sağındaki Club düğmesi: giriş yapılmamışsa "Giriş Yap / Kaydol", yapılmışsa "Profilim".
    // Düğmedeki profil ikonu (SVG) korunur; yalnızca .nav-club-label metni değişir.
    const user = state.currentUser;
    const text = user ? "Profilim" : "Giriş Yap / Kaydol";
    const label = footerBtn.querySelector(".nav-club-label");
    if (label) label.textContent = text;
    else footerBtn.textContent = text;
    const name = user ? user.nickname || String(user.full_name || "").split(" ")[0] : "";
    footerBtn.setAttribute(
      "aria-label",
      user ? `Play ProBiz Club: ${name} profilim, ${user.points} puan` : "Play ProBiz Club: giriş yap veya kaydol"
    );
    footerBtn.title = user ? `${name} · ${user.points} Club puanı` : "Play ProBiz Club'a giriş yap ya da kaydol";
    footerBtn.classList.toggle("is-member", Boolean(user));
    updateInboxBadge();
  }

  async function redeemReward(rewardId) {
    if (!state.currentUser) {
      openModal("authModal");
      return;
    }
    let res;
    if (isPyWebView()) {
      res = await window.pywebview.api.redeem_reward(rewardId);
      if (res.ok && res.user) state.currentUser = res.user;
    } else {
      const reward = REWARD_CATALOG.find((r) => r.id === rewardId);
      if (!reward) return;
      const users = loadBrowserUsers();
      const u = users[state.currentUser.email];
      if (!u) return;
      if ((u.points || 0) < reward.cost_points) {
        showToast(`⚠️ Bu ödül için ${reward.cost_points - (u.points || 0)} puan daha gerekli!`);
        return;
      }
      const code = `PBZ-ODL-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const exp = new Date(now.getTime() + 30 * 86400000).toISOString().slice(0, 10);
      const coupon = {
        code,
        reward_id: reward.id,
        title: reward.title,
        discount_type: reward.discount_type,
        discount_value: reward.discount_value,
        cost_points: reward.cost_points,
        status: "active",
        expires_at: exp,
        created_at: now.toISOString().slice(0, 19)
      };
      u.points -= reward.cost_points;
      u.tier = computeTierJS(u.points);
      u.coupons = u.coupons || [];
      u.coupons.unshift(coupon);
      u.points_ledger = u.points_ledger || [];
      u.points_ledger.unshift({
        delta: -reward.cost_points,
        reason: `Club Ödül Kuponu: ${reward.title} (${code})`,
        created_at: coupon.created_at
      });
      users[u.email] = u;
      saveBrowserUsers(users);
      state.currentUser = u;
      uyeyiCrmeGonder(u.email);

      const mailHtml = wrapBrowserEmailHtml(
        "Club Ödül Kuponun Tanımlandı!",
        "Play ProBiz Club Ödül Mağazası",
        `<p>Tebrikler <strong>${escapeHtml(u.full_name)}</strong>! Biriktirdiğin <strong>${reward.cost_points} puan</strong> ile Club ödülünü açtın:</p>
         <div style="margin:14px 0;padding:16px;border-radius:14px;background:rgba(245,158,11,0.18);border:2px dashed #fbbf24;text-align:center;">
           <div style="font-size:11px;color:#fde68a;letter-spacing:1.5px;">CLUB İNDİRİM / HEDİYE KUPONU</div>
           <div style="font-size:17px;font-weight:800;color:#fff;margin:5px 0;">🎁 ${escapeHtml(reward.title)}</div>
           <div style="font-size:22px;font-weight:900;color:#6ee7b7;letter-spacing:2px;margin:6px 0;">${code}</div>
           <div style="font-size:12px;color:#e9d5ff;">Son Kullanma Tarihi: ${exp}</div>
         </div>
         <p>Bu kuponu <strong>Menü → Masa Sipariş Sepeti</strong>nde anında uygulayabilirsin!</p>`,
        "CLUB ÖDÜL KUPONU"
      );
      res = {
        ok: true,
        message: `🎁 Tebrikler! '${reward.title}' kuponun oluşturuldu (${code}).`,
        coupon,
        user: u,
        email_notification: {
          id: `MAIL-${Date.now()}`,
          recipient: u.email,
          subject: `🎁 Play ProBiz Club Kuponun Hazır: ${reward.title} (${code})`,
          html: mailHtml,
          created_at: coupon.created_at,
          status: "preview_only",
          notice: "Club kupon bildirimi Gelen Kutusu'na eklendi."
        }
      };
    }

    if (!res || !res.ok) {
      showToast("⚠️ " + (res?.message || "Kupon alınamadı."));
      return;
    }
    updateClubNavUI();
    renderClubProfile();
    launchNeonConfetti(125);
    showToast(res.message);
    if (res.email_notification) pushInboxNotification(res.email_notification, true);
  }

  async function markCouponUsed(couponCode) {
    if (!state.currentUser) return;
    if (isPyWebView()) {
      const res = await window.pywebview.api.mark_coupon_used(couponCode);
      if (res.ok && res.user) state.currentUser = res.user;
      showToast(res.message || "Güncellendi.");
    } else {
      const users = loadBrowserUsers();
      const u = users[state.currentUser.email];
      if (!u || !Array.isArray(u.coupons)) return;
      const target = u.coupons.find((c) => c.code === couponCode);
      if (target) target.status = "used";
      saveBrowserUsers(users);
      state.currentUser = u;
      if (state.selectedCouponCode === couponCode) state.selectedCouponCode = "";
      showToast(`✅ ${couponCode} kasada kullanıldı olarak işaretlendi.`);
    }
    
    renderClubProfile();
  }

  async function saveProfileCustomization(updates) {
    if (!state.currentUser) return;
    let res;
    if (isPyWebView()) {
      res = await window.pywebview.api.update_member_profile(updates);
      if (res.ok && res.user) state.currentUser = res.user;
    } else {
      const users = loadBrowserUsers();
      const u = users[state.currentUser.email];
      if (!u) return;
      u.full_name = (updates.full_name || u.full_name).trim() || u.full_name;
      u.nickname = (updates.nickname || "").trim();
      u.favorite_game = updates.favorite_game || "Catan";
      u.card_theme = updates.card_theme || "purple";
      u.bio = (updates.bio || "").trim();
      u.avatar_data_url = updates.avatar_data_url !== undefined ? updates.avatar_data_url : (u.avatar_data_url || "");
      users[u.email] = u;
      saveBrowserUsers(users);
      state.currentUser = u;
      uyeyiCrmeGonder(u.email, true);
      res = { ok: true, message: "✨ Profilin ve Club kartın güncellendi!" };
    }
    if (res && res.ok) {
      updateClubNavUI();
      renderClubProfile();
      showToast(res.message);
    } else {
      showToast("⚠️ " + (res?.message || "Profil güncellenemedi."));
    }
  }

  function renderClubProfile() {
    const u = state.currentUser;
    if (!u) return;
    const tier = u.tier || computeTierJS(u.points || 0);
    const theme = u.card_theme || "purple";

    // Club üye kartı (Tema + PP + Takma ad + Favori Oyun + Bio)
    const cardEl = document.getElementById("vipHoloCard");
    if (cardEl) {
      cardEl.className = `vip-holo-card theme-${theme}`;
    }
    document.getElementById("vipCardAvatar").innerHTML = renderAvatarHtml(u.avatar_data_url, tier.badge || "👑");
    document.getElementById("vipTierChip").textContent = `${tier.badge} ${tier.name}`;
    document.getElementById("vipCardCode").textContent = String(u.member_code || "").replace("PBZ-VIP-", "PBZ-CLUB-"); // eski üyelerin kodu da yeni biçimde görünsün
    document.getElementById("vipCardMetaLine").textContent = `🎲 Favori Oyun: ${u.favorite_game || "Catan"}`;
    document.getElementById("vipNicknameLine").textContent = u.nickname ? u.nickname : "ÜYE ADI";
    document.getElementById("vipMemberName").textContent = u.full_name;
    document.getElementById("vipMemberEmail").textContent = u.email;
    document.getElementById("vipMemberBio").textContent = u.bio ? `“${u.bio}”` : "";
    document.getElementById("vipPointsValue").textContent = `${u.points} P`;

    document.getElementById("vipTierProgressLabel").textContent =
      tier.progress_pct >= 100 ? "👑 En üst seviyedesin!" : `Sonraki Seviye: ${tier.next_tier} (${u.points}/${tier.next_target} P)`;
    document.getElementById("vipTierProgressPct").textContent = `${tier.progress_pct}%`;
    document.getElementById("vipTierProgressFill").style.width = `${tier.progress_pct}%`;

    // Profil Kişiselleştirme formunu doldur
    state.draftAvatar = u.avatar_data_url || "";
    state.draftTheme = theme;
    const ppPrev = document.getElementById("ppEditorPreview");
    if (ppPrev) ppPrev.innerHTML = renderAvatarHtml(state.draftAvatar, tier.badge || "👑");
    const fName = document.getElementById("profFullName");
    if (fName) fName.value = u.full_name || "";
    const fNick = document.getElementById("profNickname");
    if (fNick) fNick.value = u.nickname || "";
    const fGame = document.getElementById("profFavGame");
    if (fGame) fGame.value = u.favorite_game || "Catan";
    const fBio = document.getElementById("profBio");
    if (fBio) fBio.value = u.bio || "";
    document.querySelectorAll("#vipThemeSwatches .theme-swatch-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.cardTheme === theme);
    });

    // Tab 1: Club Ödül Mağazası & Dijital Kuponlarım
    const storeGrid = document.getElementById("vipRewardsStoreGrid");
    const catalog = u.reward_catalog || REWARD_CATALOG;
    if (storeGrid) {
      storeGrid.innerHTML = catalog
        .map((r) => {
          const canRedeem = u.points >= r.cost_points;
          const missing = Math.max(0, r.cost_points - u.points);
          return `
            <div class="reward-card ${canRedeem ? "unlocked" : ""}">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <strong style="font-size:0.96rem;">${r.icon} ${escapeHtml(r.title)}</strong>
                <span class="reward-cost-pill">${r.cost_points} P</span>
              </div>
              <p style="font-size:0.82rem; color:var(--text-muted); margin:0;">${escapeHtml(r.desc)}</p>
              <button type="button" class="btn ${canRedeem ? "btn-primary" : "btn-ghost"} btn-sm redeem-reward-btn" data-reward-id="${escapeHtml(r.id)}" ${canRedeem ? "" : "disabled"}>
                ${canRedeem ? "🎁 Kuponu Al & Aktifleştir" : `🔒 ${missing} puan daha gerekli`}
              </button>
            </div>
          `;
        })
        .join("");
      storeGrid.querySelectorAll(".redeem-reward-btn").forEach((btn) => {
        btn.addEventListener("click", () => redeemReward(btn.dataset.rewardId));
      });
    }

    const myCouponsEl = document.getElementById("vipMyCouponsList");
    const coupons = u.coupons || [];
    if (myCouponsEl) {
      myCouponsEl.innerHTML = coupons.length
        ? coupons
            .map(
              (c) => `
            <div class="coupon-ticket ${c.status === "used" ? "used" : ""}">
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                  <span class="coupon-code-badge">${escapeHtml(c.code)}</span>
                  <span class="tag ${c.status === "active" ? "tag-players" : ""}">${c.status === "active" ? "🟢 Aktif Kupon" : "✔️ Kullanıldı"}</span>
                </div>
                <strong style="display:block; font-size:0.95rem;">🎁 ${escapeHtml(c.title)}</strong>
                <small style="color:var(--text-muted);">Son Kullanma: ${escapeHtml(c.expires_at)} • Harcanan: ${c.cost_points} P</small>
              </div>
              ${
                c.status === "active"
                  ? `<div style="display:flex; gap:8px; flex-wrap:wrap;">
                      <button type="button" class="btn btn-primary btn-sm apply-coupon-menu-btn" data-code="${escapeHtml(c.code)}">🛒 Sepette Uygula</button>
                      <button type="button" class="btn btn-ghost btn-sm mark-coupon-used-btn" data-code="${escapeHtml(c.code)}">✅ Kasada Kullandım</button>
                    </div>`
                  : ""
              }
            </div>
          `
            )
            .join("")
        : `<p style="color:var(--text-muted); font-size:0.88rem;">Henüz alınmış kuponun yok. 100 puana ulaştığında ilk ücretsiz içecek veya %15 tatlı indirimi kuponunu hemen alabilirsin!</p>`;

      myCouponsEl.querySelectorAll(".apply-coupon-menu-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedCouponCode = btn.dataset.code;
          
          navigateTo("menu");
          showToast(`🎟️ ${btn.dataset.code} kuponu Masa Sipariş Sepeti için seçildi!`);
        });
      });
      myCouponsEl.querySelectorAll(".mark-coupon-used-btn").forEach((btn) => {
        btn.addEventListener("click", () => markCouponUsed(btn.dataset.code));
      });
    }

    // Rezervasyon geçmişi
    const resEl = document.getElementById("clubTabReservations");
    const resList = u.reservations || [];
    resEl.innerHTML = resList.length
      ? resList
          .map(
            (r) => `
          <div class="recent-res-item" style="margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; gap:8px;">
              <strong>${r.type === "event" ? `🎉 ${escapeHtml(r.group_name)}` : `🎲 ${escapeHtml(r.preferred_game || "Masa")}`}</strong>
              <span style="color:#6EE7B7; font-family:monospace; font-weight:800;">${escapeHtml(r.code)}</span>
            </div>
            <div style="color:var(--text-muted); font-size:0.82rem; margin-top:4px;">
              ${escapeHtml(r.date)} • ${escapeHtml(r.time)} — ${escapeHtml(r.guest_count)} kişi
              ${r.souvenir_mug_requested ? " • ☕ Hatıra Bardağı" : ""}
            </div>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted); font-size:0.9rem;">Henüz profiline bağlı rezervasyon yok. İlk rezervasyonunda <strong>+100 puan</strong> kazan!</p>`;

    // ProBiz Atölye tasarımlarım
    const mugsEl = document.getElementById("clubTabMugs");
    const mugList = u.mug_designs || [];
    mugsEl.innerHTML = mugList.length
      ? `<div class="mug-history-grid">${mugList
          .map(
            (m) => `
          <div class="mug-history-card">
            ${m.thumbnail_data_url ? `<img src="${m.thumbnail_data_url}" alt="Kupa tasarımı" />` : `<div style="width:82px;height:64px;border-radius:10px;background:#261257;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">☕</div>`}
            <div style="min-width:0;">
              <strong style="display:block; font-size:0.9rem;">“${escapeHtml(m.slogan)}”</strong>
              <div style="font-size:0.78rem; color:var(--accent-soft);">${escapeHtml(m.cup_color)} • ${escapeHtml(m.print_style)} (${m.rotation_deg || 0}°)</div>
              <div style="font-size:0.76rem; color:var(--text-muted);">🥤 ${escapeHtml(m.drink_suggestion)}</div>
            </div>
          </div>
        `
          )
          .join("")}</div>`
      : `<p style="color:var(--text-muted); font-size:0.9rem;">Henüz kayıtlı Atölye tasarımın yok. ProBiz Atölye'yi kullan ve <strong>+75 puan</strong> kazan!</p>`;

    // Puan Hareketlerim
    const ptsEl = document.getElementById("clubTabPoints");
    const ledger = u.points_ledger || [];
    ptsEl.innerHTML = ledger.length
      ? ledger
          .map(
            (p) => `
          <div class="recent-res-item" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div>
              <strong>${escapeHtml(p.reason)}</strong>
              <div style="font-size:0.76rem; color:var(--text-dim);">${escapeHtml(p.created_at)}</div>
            </div>
            <span style="color:${p.delta >= 0 ? "#6EE7B7" : "#FBBF24"}; font-weight:900; font-size:1rem;">${p.delta >= 0 ? "+" : ""}${p.delta} P</span>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted);">Puan hareketi bulunamadı.</p>`;
  }

  /* ------------------------------------------------------------------------
     GEMINI VISION ANALİZİ (CANLI + CACHE + RETRY + ÇEVRİMDIŞI YEDEK + +75 PUAN)
     ------------------------------------------------------------------------ */

  /* ------------------------------------------------------------------------
     9B. BARDAK STÜDYOSU — SUNUCU TARAFLI ANALİZ & ANLIK EVREN ÖNİZLEME
     ------------------------------------------------------------------------ */
  function selectGameUniverse(uniKey) {
    state.mug.gameUniverse = GAME_UNIVERSES[uniKey] ? uniKey : "original";
    state.mug.showBeforeOriginal = false;
    document.querySelectorAll("#gameUniverseGroup .universe-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.universe === state.mug.gameUniverse);
    });
    updateUniverseBadgeUI();
    updateCanvasStatusTag();
    drawMugCanvas();
  }

  /* ------------------------------------------------------------------------
     BARDAK SİPARİŞİ — "Tasarımı Gönder!" → /api/mug-order → CRM (Tasarım alındı)
     CRM'de seçilen durum /api/mug-status ile sorulur ve bildirim paneline düşer.
     Durum adları CRM'deki LABELS.mugStatus ve veritabanındaki mug_orders.status ile aynıdır.
     ------------------------------------------------------------------------ */
  const MUG_STATUS = {
    alindi: { label: "Bardak siparişi alındı", pill: "source-cache", subject: "✅ Bardak siparişin alındı", title: "Bardak siparişin alındı!", text: "Tasarımın ekibimize ulaştı. Bardağın hazır olunca buradan haber vereceğiz." },
    hazirlandi: { label: "Bardak hazırlandı", pill: "source-live", subject: "🎉 Bardağın hazırlandı", title: "Bardağın hazır, seni bekliyor!", text: "Kişiye özel bardağın hazırlandı. Kafemize uğrayıp sipariş kodunu söylemen yeterli." },
    hazirlanamadi: { label: "Bardak hazırlanamadı", pill: "source-fallback", subject: "⚠️ Bardağın hazırlanamadı", title: "Bardağını hazırlayamadık", text: "Üzgünüz, bu tasarımla bardağını hazırlayamadık. ProBiz Atölye'den yeni bir tasarım gönderebilirsin." },
    iptal: { label: "Bardak siparişi iptal", pill: "source-fallback", subject: "🚫 Bardak siparişin iptal edildi", title: "Bardak siparişin iptal edildi", text: "Bu bardak siparişi iptal edildi. Dilersen ProBiz Atölye'den yeni bir tasarım gönderebilirsin." }
  };

  function loadMugOrders() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_MUG_ORDERS) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }
  function saveMugOrders(list) {
    try { localStorage.setItem(STORAGE_MUG_ORDERS, JSON.stringify(list.slice(0, 20))); } catch (_) {}
  }

  function notifyMugStatus(order, status, note, reopened) {
    const m = MUG_STATUS[status];
    if (!m) return;
    const title = reopened ? "Siparişin yeniden hazırlık sırasında" : m.title;
    const text = reopened ? "Bardak siparişin yeniden açıldı. Hazır olunca buradan haber vereceğiz." : m.text;
    pushInboxNotification(
      {
        id: `BARDAK-${order.code}-${Date.now()}`,
        recipient: order.email,
        subject: reopened ? `🔄 ${title} · ${order.code}` : `${m.subject} · ${order.code}`,
        html: wrapBrowserEmailHtml(
          title,
          "ProBiz Atölye",
          `<p>${escapeHtml(text)}</p>
           ${note ? `<p style="padding:12px 14px;border-radius:12px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.5);color:#fde68a;"><strong>Kafemizin açıklaması:</strong> ${escapeHtml(note)}</p>` : ""}
           <div style="margin:14px 0;padding:14px;border-radius:14px;background:rgba(123,44,191,0.35);border:1px solid #c77dff;text-align:center;">
             ${order.thumb ? `<img src="${order.thumb}" alt="Bardak tasarımın" width="240" height="184" style="border-radius:10px;max-width:100%;height:auto;" />` : ""}
             <div style="font-size:12px;color:#e0aaff;margin-top:8px;">Sipariş kodun</div>
             <div style="font-size:22px;font-weight:900;color:#fff;letter-spacing:1px;">${escapeHtml(order.code)}</div>
           </div>`,
          m.label
        ),
        created_at: new Date().toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" }),
        status,
        notice: ""
      },
      false
    );
  }

  let mugSyncBusy = false;
  async function syncMugOrders() {
    if (mugSyncBusy || document.hidden) return;
    const mine = loadMugOrders();
    if (!mine.length) return;
    mugSyncBusy = true;
    try {
      const resp = await fetch("/api/mug-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orders: mine.map(({ code, token }) => ({ code, token })) })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) return;
      const list = loadMugOrders();                 // istek sürerken başka sekme güncellemiş olabilir
      const changed = [];
      data.orders.forEach((d) => {
        const o = list.find((x) => x.code === d.code);
        if (!o || !MUG_STATUS[d.status] || !(new Date(d.changedAt) > new Date(o.changedAt))) return;
        if (o.status !== d.status) changed.push([o, d]);
        o.status = d.status;
        o.changedAt = d.changedAt;
      });
      saveMugOrders(list);
      changed.forEach(([o, d]) => {
        notifyMugStatus(o, d.status, d.note, d.status === "alindi");
        showToast(`${d.status === "alindi" ? "🔄 Siparişin yeniden hazırlık sırasında" : MUG_STATUS[d.status].subject} (${o.code})`);
      });
    } catch (_) {
      /* bağlantı yoksa bir sonraki denemede güncellenir */
    } finally {
      mugSyncBusy = false;
    }
  }

  // Sayfa açılınca ve sekmeye dönünce bir kez; son 24 saatte hareket gören sipariş varsa 15 sn'de bir sorulur.
  function initMugOrderSync() {
    syncMugOrders();
    setInterval(() => {
      const active = loadMugOrders().some((o) => o.status === "alindi" || Date.now() - new Date(o.changedAt) < 86400000);
      if (active) syncMugOrders();
    }, 15000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) syncMugOrders(); });
  }

  /** Bardağın görüntüsünü koyu zemin üzerine JPG olarak alır (şeffaf köşeler siyah kalmasın). */
  function captureMugDesign() {
    const canvas = document.getElementById("mugCanvas");
    state.mug.exportMode = true;
    const before = state.mug.showBeforeOriginal;
    state.mug.showBeforeOriginal = false;
    drawMugCanvas();
    const out = document.createElement("canvas");
    out.width = canvas.width;
    out.height = canvas.height;
    const g = out.getContext("2d");
    g.fillStyle = "#1a0d30";
    g.fillRect(0, 0, out.width, out.height);
    g.drawImage(canvas, 0, 0);
    state.mug.exportMode = false;
    state.mug.showBeforeOriginal = before;
    drawMugCanvas();
    return out.toDataURL("image/jpeg", 0.9);
  }

  const mugOrder = { design: "", thumb: "", sending: false };

  function openMugOrder() {
    if (!state.mug.photoImg) {
      showStudioAlert("Göndermeden önce fotoğraf yükleyin veya hazır örneklerden birini seçin.", "warn");
      return;
    }
    showStudioAlert("");
    try {
      mugOrder.design = captureMugDesign();
      mugOrder.thumb = captureMugThumbnail();
    } catch (_) {
      showStudioAlert("Tasarımın görüntüsü alınamadı. Başka bir fotoğrafla tekrar deneyin.", "warn");
      return;
    }
    const u = GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original;
    document.getElementById("mugOrderPreview").src = mugOrder.design;
    document.getElementById("mugOrderSpec").textContent = [u.name, COLOR_LABELS[state.mug.cupColor], LID_LABELS[state.mug.lidColor], STYLE_LABELS[state.mug.printStyle]].join(" · ");
    const name = document.getElementById("mugOrderName");
    const email = document.getElementById("mugOrderEmail");
    if (state.currentUser) {
      if (!name.value) name.value = state.currentUser.full_name || "";
      if (!email.value) email.value = state.currentUser.email || "";
    }
    document.getElementById("mugOrderForm").hidden = false;
    document.getElementById("mugOrderDone").hidden = true;
    showMugOrderErrors({});
    openModal("mugOrderModal");
    (name.value ? document.getElementById("mugOrderKvkk") : name).focus();
  }

  function showMugOrderErrors(errors, general) {
    const map = { fullName: "Name", email: "Email", kvkk: "Kvkk" };
    let first = null;
    Object.entries(map).forEach(([key, id]) => {
      const input = document.getElementById(`mugOrder${id}`);
      const err = document.getElementById(`mugOrder${id}Err`);
      err.textContent = errors[key] || "";
      err.hidden = !errors[key];
      input.setAttribute("aria-invalid", errors[key] ? "true" : "false");
      if (errors[key] && !first) first = input;
    });
    const box = document.getElementById("mugOrderError");
    const msg = errors.design || general || "";
    box.textContent = msg;
    box.hidden = !msg;
    first?.focus();
  }

  async function submitMugOrder(ev) {
    ev.preventDefault();
    if (mugOrder.sending) return;
    const val = (id) => document.getElementById(id).value.trim();
    const fullName = val("mugOrderName");
    const email = val("mugOrderEmail").toLowerCase();
    const kvkk = document.getElementById("mugOrderKvkk").checked;
    const errors = {};
    if (fullName.length < 2) errors.fullName = "Lütfen adınızı ve soyadınızı yazın.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) errors.email = "Lütfen geçerli bir e-posta adresi yazın (ör. ad@ornek.com).";
    if (!kvkk) errors.kvkk = "Devam etmek için KVKK Aydınlatma Metni'ni onaylayın.";
    showMugOrderErrors(errors);
    if (Object.keys(errors).length) return;

    const btn = document.getElementById("mugOrderSubmit");
    mugOrder.sending = true;
    btn.disabled = true;
    btn.textContent = "Gönderiliyor…";
    try {
      const resp = await fetch("/api/mug-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName, email, kvkkConsent: kvkk, note: val("mugOrderNote"), website: val("mugOrderWebsite"),
          universe: state.mug.gameUniverse,
          cupColor: { black: "matte-black", white: "kraft-white" }[state.mug.cupColor] || state.mug.cupColor,
          lidColor: state.mug.lidColor,
          printStyle: state.mug.printStyle,
          slogan: state.mug.showSlogan ? state.mug.slogan : "",
          designImage: mugOrder.design,
          photoImage: state.mug.photoDataUrl
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok || !data.code) {
        showMugOrderErrors(data.errors || {}, data.errors && Object.keys(data.errors).length ? "" : data.message || "Tasarım gönderilemedi. Lütfen biraz sonra tekrar deneyin.");
        return;
      }
      const order = { code: data.code, token: data.token, status: data.status, changedAt: data.changedAt, email, thumb: mugOrder.thumb };
      saveMugOrders([order, ...loadMugOrders()]);
      notifyMugStatus(order, "alindi");
      rememberMugDesign();
      document.getElementById("mugOrderCode").textContent = data.code;
      document.getElementById("mugOrderForm").hidden = true;
      document.getElementById("mugOrderDone").hidden = false;
      document.getElementById("mugOrderNote").value = "";
      document.getElementById("mugOrderInboxBtn").focus();
    } catch (_) {
      showMugOrderErrors({}, "Bağlantı kurulamadı. Tasarımın ekranda duruyor, internetini kontrol edip tekrar dene.");
    } finally {
      mugOrder.sending = false;
      btn.disabled = false;
      btn.textContent = "Siparişi gönder";
    }
  }

  // Club üyesiyse tasarım "Atölye tasarımlarım" sekmesine eklenir ve +75 puan yazılır.
  function rememberMugDesign() {
    if (!state.currentUser || isPyWebView()) return;
    const users = loadBrowserUsers();
    const u = users[state.currentUser.email];
    if (!u) return;
    const uni = GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original;
    u.mug_designs = [
      {
        slogan: state.mug.slogan || uni.name,
        cup_color: COLOR_LABELS[state.mug.cupColor] || "",
        print_style: STYLE_LABELS[state.mug.printStyle] || "",
        rotation_deg: state.mug.rotationDeg,
        drink_suggestion: uni.drink || "",
        thumbnail_data_url: mugOrder.thumb
      },
      ...(u.mug_designs || [])
    ].slice(0, 12);
    saveBrowserUsers(users);
    state.currentUser = u;
    awardBrowserPoints(75, "ProBiz Atölye Bardak Siparişi");
  }

  async function runMugAnalysis() {
    if (!state.mug.photoDataUrl) {
      showStudioAlert("Lütfen önce fotoğraf yükleyin veya hazır örneklerden birini seçin.", "warn");
      return;
    }
    if (state.mug.analyzing) return;
    state.mug.analyzing = true;
    const btn = document.getElementById("analyzeMugBtn");
    const btnTxt = document.getElementById("analyzeBtnText");
    if (btn) btn.disabled = true;
    if (btnTxt) btnTxt.textContent = "Tasarım Yorumlanıyor...";

    try {
      if (state.backend.available && state.backend.aiConfigured) {
        const resp = await fetch("/api/mug-analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cup_color: COLOR_LABELS[state.mug.cupColor] || state.mug.cupColor,
            print_style: STYLE_LABELS[state.mug.printStyle] || state.mug.printStyle,
            universe: (GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original).name,
            custom_slogan: state.mug.slogan || ""
          })
        });
        const data = await resp.json();
        if (resp.ok && data.ok && data.result) {
          renderMugAiResult(data.result, "Canlı Yapay Zekâ", "source-live");
          return;
        }
      }

      // Tarayıcıda hazırlanan yerel öneri (eski /api/mug-analyze uç noktası canlı sitede yok)
      const u = GAME_UNIVERSES[state.mug.gameUniverse] || GAME_UNIVERSES.original;
      renderMugAiResult(
        {
          bardak_slogani: state.mug.slogan || u.slogan,
          fotograf_yorumu:
            "Fotoğrafın seçtiğin bardak rengi, kapak ve evren filtresiyle önizlemede canlı olarak uygulanıyor. Baskıdan önce ekibimiz görseli kontrol edip en iyi yerleşimi birlikte ayarlar.",
          baski_kalite_ve_yerlesim_onerisi:
            `${STYLE_LABELS[state.mug.printStyle]} baskı stili ve ${COLOR_LABELS[state.mug.cupColor]} gövde ile fotoğrafınızı 3D kaydırıcılarla hizalayabilirsiniz.`,
          uyumlu_icecek_onerisi: u.drink,
          hazirlik_suresi_notu: "Kişiye özel baskılı bardaklar yalnızca Bandırma kafemizde ortalama +20–30 dakikada hazırlanır."
        },
        "Yerel Tasarım Önizleme",
        "source-fallback"
      );
    } finally {
      state.mug.analyzing = false;
      if (btn) btn.disabled = false;
      if (btnTxt) btnTxt.textContent = "Tasarım Yorumu & Slogan Önerisi Al";
    }
  }

  function renderMugAiResult(d, badgeText, badgeCls) {
    document.getElementById("aiPlaceholderState").style.display = "none";
    document.getElementById("aiResultContent").style.display = "flex";
    const badge = document.getElementById("aiSourceBadge");
    if (badge) {
      badge.className = `source-badge ${badgeCls}`;
      badge.textContent = badgeText;
    }
    document.getElementById("resSlogan").textContent = d.bardak_slogani || "";
    document.getElementById("resComment").textContent = d.fotograf_yorumu || "";
    document.getElementById("resPlacement").textContent = d.baski_kalite_ve_yerlesim_onerisi || "";
    document.getElementById("resDrink").textContent = d.uyumlu_icecek_onerisi || "";
    document.getElementById("resPrep").textContent = d.hazirlik_suresi_notu || "";

    if (d.bardak_slogani && !document.getElementById("mugCustomSloganInput")?.value.trim()) {
      state.mug.slogan = d.bardak_slogani;
      drawMugCanvas();
    }
  }

  /* ------------------------------------------------------------------------
     10. MAĞAZA SAYFASI (FİZİKSEL KAFE DİJİTAL VİTRİNİ — SEPET YOK)
     ------------------------------------------------------------------------ */
  function renderMagazaProducts() {
    const grid = document.getElementById("storeProductsGrid");
    if (!grid) return;

    const filtered = MAGAZA_PRODUCTS.filter(
      (p) => state.magaza.category === "all" || p.category === state.magaza.category
    );

    grid.innerHTML = filtered
      .map((p) => {
        const colorInfo = p.colors
          .map((c) => `<span class="magaza-variant-pill">${escapeHtml(c)}</span>`)
          .join("");
        const sizeInfo = p.sizes
          .map((s) => `<span class="magaza-variant-pill">${escapeHtml(s)}</span>`)
          .join("");

        return `
          <article class="store-card tilt-card">
            <div class="store-card-media">
              <img src="${p.image}" width="560" height="418" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" />
              <span class="store-card-badge">${escapeHtml(p.badge)}</span>
            </div>
            <div class="store-card-body">
              <div class="store-card-title-row">
                <h3 class="store-card-title">${escapeHtml(p.name)}</h3>
                <span class="price-tag">${p.price} ₺</span>
              </div>
              <p class="store-card-desc">${escapeHtml(p.desc)}</p>
              <div class="store-variant-row">
                <span style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">Renk:</span>
                ${colorInfo}
              </div>
              <div class="store-variant-row">
                <span style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">${p.sizes.length > 1 ? "Beden:" : "Özellik:"}</span>
                ${sizeInfo}
              </div>
              <div class="magaza-cafe-footer">
                <span>📍 Yalnızca kafemize özel.</span>
                <span>Bandırma Şubesi</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".store-card.tilt-card").forEach((card) => attach3DTilt(card));
  }

  /* ------------------------------------------------------------------------
     11. KURAL KURABİYESİ — YAPAY ZEKÂ ASİSTANI (site paneli)
     Asistan arayüzü /asistan/ adresinde çalışır (kaynak: ai-app/src/renderer, Vercel derlemesinde kopyalanır).
     Her sayfanın sağ altındaki "🍪 Asistan" düğmesi onu bir panel içinde açar. Arka uç: /api/asistan.
     ------------------------------------------------------------------------ */
  function initAsistanWidget() {
    if (state.currentPage === "kural-kurabiyesi") return; // bu sayfada asistan zaten gömülü
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kk-fab";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    // Hareketli kurabiye karakteri (göz kırpar, hafifçe sallanır; hareket azaltmada durur)
    btn.innerHTML = `
      <svg class="kk-char" viewBox="0 0 64 64" width="34" height="34" aria-hidden="true" focusable="false">
        <defs><radialGradient id="kkDough" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#F3C98F"/><stop offset=".7" stop-color="#D99A58"/><stop offset="1" stop-color="#B8763C"/></radialGradient></defs>
        <circle cx="32" cy="32" r="28" fill="url(#kkDough)" stroke="#8F5726" stroke-width="2"/>
        <ellipse cx="16" cy="40" rx="3.6" ry="2.8" fill="#4A2A14"/><ellipse cx="47" cy="44" rx="3.2" ry="2.6" fill="#4A2A14"/>
        <ellipse cx="44" cy="17" rx="3" ry="2.4" fill="#4A2A14"/><ellipse cx="22" cy="15" rx="2.6" ry="2.1" fill="#4A2A14"/>
        <g class="kk-eyes"><ellipse cx="24" cy="28" rx="3.4" ry="4.2" fill="#2B1607"/><ellipse cx="40" cy="28" rx="3.4" ry="4.2" fill="#2B1607"/>
        <circle cx="25.2" cy="26.6" r="1.2" fill="#fff"/><circle cx="41.2" cy="26.6" r="1.2" fill="#fff"/></g>
        <ellipse cx="18" cy="35" rx="3.2" ry="2" fill="#F08A8A" opacity=".55"/><ellipse cx="46" cy="35" rx="3.2" ry="2" fill="#F08A8A" opacity=".55"/>
        <path d="M25 37 Q32 44 39 37" fill="none" stroke="#2B1607" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
      <span class="kk-fab-label">Kural Kurabiyesi</span>`;
    btn.title = "Kural Kurabiyesi yapay zekâ asistanını aç";

    const panel = document.createElement("div");
    panel.className = "kk-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Kural Kurabiyesi asistanı");
    panel.hidden = true;
    document.body.append(btn, panel);

    let frame = null;
    const open = (sekme) => {
      if (!frame) {
        frame = document.createElement("iframe");
        frame.title = "Kural Kurabiyesi asistanı";
        frame.src = `asistan/index.html?embed=1${sekme ? `&sekme=${encodeURIComponent(sekme)}` : ""}`;
        panel.appendChild(frame);
      }
      panel.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      btn.classList.add("is-open");
      setTimeout(() => frame.focus(), 50);
    };
    const close = () => {
      panel.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("is-open");
      btn.focus();
    };
    btn.addEventListener("click", () => (panel.hidden ? open() : close()));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
    window.addEventListener("message", (e) => {
      if (e.origin === window.location.origin && e.data && e.data.type === "kurabiye:kapat") close();
    });
    // Sayfadaki [data-asistan] bağlantıları paneli ilgili sekmede açar (ör. data-asistan="rezervasyon").
    document.querySelectorAll("[data-asistan]").forEach((el) => {
      el.addEventListener("click", (e) => { e.preventDefault(); open(el.dataset.asistan); });
    });
  }

  /* ------------------------------------------------------------------------
     KURUCU KARTLARI — sol alttaki çark düğmesinin içinde Ayça → Tugay → Buse
     sırayla döner; tıklayınca 3D çevrilen kurucu kartları penceresi açılır.
     Şans Çarkı bu pencerenin içinden açılır.
     ------------------------------------------------------------------------ */
  const KURUCULAR = [
    {
      key: "buse", no: "01", name: "Buse Naz Yürek", accent: "#FB7185",
      role: "Web Arayüzü & Tasarım", badge: "Şifre Ustası",
      game: "Codenames", gameIcon: "🕵️‍♀️", dessert: "Catan Cookie", dessertIcon: "🍪",
      motto: "Tek kelimeyle 4 kartı birden bağlarım — ama Catan Cookie olmadan şifre çözülmez!",
      bubble: "Codenames & Catan Cookie! Ekip kartlarını gör 💜",
      stats: [["🧠 İpucu Zekâsı", 98, "#FB7185", "#E040FB"], ["🎨 Tasarım Gözü", 99, "#9D4EDD", "#C77DFF"], ["🎲 Şans Zarı", 88, "#F59E0B", "#FBBF24"]]
    },
    {
      key: "tugay", no: "02", name: "Tugay Olgun", accent: "#10B981",
      role: "Teknik Altyapı · Veritabanı, CRM & GitHub", badge: "Blöf Ustası",
      game: "Entrika", gameIcon: "🎭", dessert: "Chess Cake", dessertIcon: "♟️",
      motto: "Masada kimseye güvenme — özellikle Chess Cake yerken sakince gülümsüyorsam!",
      bubble: "Entrika & Chess Cake! Kartlarımızı açmak için tıkla 🎲",
      stats: [["🎭 Blöf & Strateji", 99, "#10B981", "#34D399"], ["⚙️ Teknoloji & AI", 96, "#7B2CBF", "#C77DFF"], ["♟️ Poker Yüzü", 94, "#F59E0B", "#FBBF24"]]
    },
    {
      key: "ayca", no: "03", name: "Ayça Bekçi", accent: "#FBBF24",
      role: "Görsel İyileştirme & İstem Tasarımı", badge: "Hayal Büyücüsü",
      game: "Dixit", gameIcon: "🌙", dessert: "Hogwarts Brownie", dessertIcon: "⚡",
      motto: "Dixit kartına bir hikâye, yanına sıcak bir Hogwarts Brownie — oyun gecesi şimdi başladı!",
      bubble: "Dixit + Hogwarts Brownie! Bizi tanımak için tıkla ✨",
      stats: [["🌙 Hayal Gücü", 100, "#F59E0B", "#FBBF24"], ["🍫 Tatlı Gurmesi", 97, "#E040FB", "#FB7185"], ["✨ Topluluk Enerjisi", 95, "#7B2CBF", "#C77DFF"]]
    }
  ];
  const KURUCU_SIRA = ["ayca", "tugay", "buse"]; // düğmedeki dönüş sırası

  function kurucuKartHTML(k) {
    const n = escapeHtml(k.name);
    const stats = k.stats
      .map(([label, pct, c1, c2]) => `
        <div class="kc-stat">
          <div class="kc-stat-meta"><span>${escapeHtml(label)}</span><span>${pct}%</span></div>
          <div class="kc-stat-track"><div class="kc-stat-fill" style="--pct:${pct}%; background:linear-gradient(90deg,${c1},${c2}); color:${c1};"></div></div>
        </div>`)
      .join("");
    return `
      <article class="kc-scene" data-kurucu="${k.key}" tabindex="0" role="button" aria-pressed="false"
               aria-label="${n} oyuncu kartını çevir" style="--kc-accent:${k.accent};">
        <div class="kc-tilt"><div class="kc-inner">
          <div class="kc-face kc-front">
            <div class="kc-art"><img src="assets/kurucu-${k.key}.webp" width="1080" height="1080" alt="${n} — karakter görseli" loading="lazy" decoding="async" /></div>
            <div class="kc-sheen" aria-hidden="true"></div>
            <div class="kc-vignette" aria-hidden="true"></div>
            <div class="kc-topbar">
              <span class="kc-tag"><span class="kc-dot" aria-hidden="true"></span>#${k.no} • KURUCU ORTAK</span>
              <span class="kc-orb" aria-hidden="true">${k.gameIcon}</span>
            </div>
            <div class="kc-bottom">
              <div class="kc-role">${escapeHtml(k.role)}</div>
              <h3 class="kc-name">${n}</h3>
              <div class="kc-pills">
                <span class="kc-pill">${k.gameIcon} ${escapeHtml(k.game)}</span>
                <span class="kc-pill">${k.dessertIcon} ${escapeHtml(k.dessert)}</span>
              </div>
              <span class="kc-cue">↻ Oyuncu Kartını Çevir</span>
            </div>
          </div>
          <div class="kc-face kc-back">
            <div class="kc-back-head">
              <span class="kc-rarity">✦ KURUCU KARTI • #${k.no}</span>
              <span class="kc-class">${k.gameIcon} ${escapeHtml(k.badge)}</span>
            </div>
            <div class="kc-id-row">
              <div class="kc-id">
                <img src="assets/kurucu-${k.key}-sm.webp" width="192" height="192" alt="" loading="lazy" decoding="async" />
                <div><div class="kc-back-name">${n}</div><div class="kc-back-role">${escapeHtml(k.role)}</div></div>
              </div>
              <span class="kc-lvl">LVL 99</span>
            </div>
            <div class="kc-favs">
              <div class="kc-fav"><div class="kc-fav-label">Favori Oyun</div><div class="kc-fav-value">${k.gameIcon} ${escapeHtml(k.game)}</div></div>
              <div class="kc-fav"><div class="kc-fav-label">Favori Tatlı</div><div class="kc-fav-value">${k.dessertIcon} ${escapeHtml(k.dessert)}</div></div>
            </div>
            <p class="kc-motto">“${escapeHtml(k.motto)}”</p>
            <div class="kc-stats">${stats}</div>
            <span class="kc-cue kc-cue-bottom">↺ Ön Yüze Dön</span>
          </div>
        </div></div>
      </article>`;
  }

  function initKurucular() {
    const fab = document.getElementById("globalWheelTrigger");
    if (!fab) return;
    const reduce = prefersReducedMotion();
    const byKey = Object.fromEntries(KURUCULAR.map((k) => [k.key, k]));

    // 0) Şans Çarkı: kurucu düğmesinin hemen üstünde ayrı bir çark düğmesi (çarkı doğrudan açar)
    const carkFab = document.createElement("button");
    carkFab.type = "button";
    carkFab.className = "global-wheel-fab sans-carki-fab";
    carkFab.id = "sansCarkiFab";
    carkFab.setAttribute("aria-label", "Şans Çarkını aç");
    carkFab.setAttribute("aria-haspopup", "dialog");
    carkFab.setAttribute("aria-controls", "luckyWheelModal");
    carkFab.innerHTML = fab.innerHTML; // sitenin mevcut çark çizimi
    carkFab.addEventListener("click", openLuckyWheelModal);
    fab.before(carkFab);

    // 1) Düğme: çark renklerinde halka + içinde dönen kurucu yüzü + konuşma balonu
    fab.classList.add("kurucu-fab");
    fab.setAttribute("aria-label", "Kurucu kartlarını aç");
    fab.setAttribute("aria-controls", "kurucuModal");
    fab.innerHTML = `
      <span class="kurucu-fab-pointer" aria-hidden="true"></span>
      <span class="kurucu-fab-ring" aria-hidden="true"><span class="kurucu-fab-inner">
        <img class="kurucu-fab-img" src="assets/kurucu-ayca-sm.webp" width="192" height="192" alt="" />
      </span></span>
      <span class="kurucu-fab-badge" aria-hidden="true">🌙</span>`;
    const bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "kurucu-bubble";
    bubble.setAttribute("aria-hidden", "true");
    bubble.tabIndex = -1;
    bubble.innerHTML = `<span class="kurucu-bubble-name"></span><span class="kurucu-bubble-text"></span>`;
    fab.after(bubble);
    // Görselleri önceden yükle (değişirken boşluk olmasın)
    KURUCU_SIRA.forEach((key) => { const im = new Image(); im.src = `assets/kurucu-${key}-sm.webp`; });

    const img = fab.querySelector(".kurucu-fab-img");
    const badge = fab.querySelector(".kurucu-fab-badge");
    let idx = 0;
    const firstName = (k) => k.name.split(" ")[0];
    const paint = (k) => {
      fab.style.setProperty("--kurucu-renk", k.accent);
      bubble.style.setProperty("--kurucu-renk", k.accent);
      img.src = `assets/kurucu-${k.key}-sm.webp`;
      badge.textContent = k.gameIcon;
      bubble.querySelector(".kurucu-bubble-name").textContent = `${firstName(k)} • Kurucu Kartları`;
      bubble.querySelector(".kurucu-bubble-text").textContent = k.bubble;
    };
    paint(byKey[KURUCU_SIRA[0]]);
    const next = () => {
      if (document.hidden || modal.classList.contains("open")) return;
      idx = (idx + 1) % KURUCU_SIRA.length;
      const k = byKey[KURUCU_SIRA[idx]];
      if (reduce) { paint(k); return; }
      img.classList.add("is-swapping");
      bubble.classList.add("is-swapping");
      setTimeout(() => {
        paint(k);
        img.classList.remove("is-swapping");
        bubble.classList.remove("is-swapping");
      }, 220);
    };

    // 2) Pencere
    const modal = document.createElement("div");
    modal.className = "modal-backdrop kurucu-modal-backdrop";
    modal.id = "kurucuModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "kurucuModalTitle");
    modal.innerHTML = `
      <div class="modal-dialog kurucu-modal-dialog">
        <div class="kurucu-modal-head">
          <div>
            <span class="kurucu-modal-eyebrow">PLAY PROBİZ • KURUCU EKİP KARTLARI</span>
            <h2 id="kurucuModalTitle">Ekibimizi yakından tanı!</h2>
            <p>Kartlara tıklayıp çevir; favori oyunlarımızı, tatlılarımızı ve oyuncu istatistiklerimizi gör.</p>
          </div>
          <div class="kurucu-modal-actions">
            <button type="button" class="btn btn-primary btn-sm" id="kurucuCarkBtn">🎡 Şans Çarkını Çevir</button>
            <button type="button" class="btn btn-ghost btn-sm" id="kurucuCevirBtn">↻ Tümünü Çevir</button>
            <button type="button" class="modal-close" aria-label="Kurucu kartlarını kapat">✕</button>
          </div>
        </div>
        <div class="kurucu-grid">${KURUCULAR.map(kurucuKartHTML).join("")}</div>
      </div>`;
    document.body.appendChild(modal);
    const cards = [...modal.querySelectorAll(".kc-scene")];
    let returnFocus = null;

    const open = () => {
      returnFocus = document.activeElement;
      const aktif = KURUCU_SIRA[idx];
      cards.forEach((c) => c.classList.toggle("is-spotlight", c.dataset.kurucu === aktif));
      openModal("kurucuModal");
      document.documentElement.classList.add("kurucu-lock");
    };
    const close = () => closeModal("kurucuModal"); // kilit ve odak, aşağıdaki gözcüde geri alınır
    fab.addEventListener("click", open);
    bubble.addEventListener("click", open);
    modal.querySelector(".modal-close").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        const f = [...modal.querySelectorAll("button, [tabindex='0']")].filter((n) => n.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Pencere hangi yolla kapanırsa kapansın (kapat düğmesi, Esc, arka plan, sitenin genel
    // Esc kapatıcısı) kaydırma kilidini kaldır ve odağı açan düğmeye geri ver.
    let wasOpen = false, toWheel = false;
    new MutationObserver(() => {
      const isOpen = modal.classList.contains("open");
      if (wasOpen && !isOpen) {
        document.documentElement.classList.remove("kurucu-lock");
        if (!toWheel && returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
        toWheel = false;
      }
      wasOpen = isOpen;
    }).observe(modal, { attributes: true, attributeFilter: ["class"] });

    modal.querySelector("#kurucuCarkBtn").addEventListener("click", () => {
      toWheel = true;
      closeModal("kurucuModal");
      openLuckyWheelModal();
    });

    // 3) Kartlar: çevir, eğ, kıvılcım
    const sparkle = (card) => {
      if (reduce) return;
      const colors = ["#C77DFF", "#E040FB", "#FBBF24", "#10B981", "#FB7185"];
      const r = card.getBoundingClientRect();
      for (let i = 0; i < 14; i++) {
        const dot = document.createElement("span");
        dot.className = "kc-spark";
        const a = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
        const d = 42 + Math.random() * 68;
        dot.style.left = `${r.width / 2}px`;
        dot.style.top = `${r.height / 2}px`;
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty("--tx", `${Math.cos(a) * d}px`);
        dot.style.setProperty("--ty", `${Math.sin(a) * d}px`);
        card.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
      }
    };
    const flip = (card, force) => {
      const on = card.classList.toggle("is-flipped", force);
      card.setAttribute("aria-pressed", String(on));
      if (on) sparkle(card);
    };
    cards.forEach((card) => {
      card.addEventListener("click", () => flip(card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(card); }
      });
      if (reduce) return;
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--rx", `${((0.5 - py) * 11).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((px - 0.5) * 11).toFixed(2)}deg`);
        card.style.setProperty("--px", `${((0.5 - px) * 12).toFixed(1)}px`);
        card.style.setProperty("--py", `${((0.5 - py) * 10).toFixed(1)}px`);
      });
      card.addEventListener("pointerleave", () => {
        ["--rx", "--ry"].forEach((v) => card.style.setProperty(v, "0deg"));
        ["--px", "--py"].forEach((v) => card.style.setProperty(v, "0px"));
      });
    });
    modal.querySelector("#kurucuCevirBtn").addEventListener("click", () => {
      const hepsiniCevir = cards.some((c) => !c.classList.contains("is-flipped"));
      cards.forEach((c, i) => setTimeout(() => flip(c, hepsiniCevir), reduce ? 0 : i * 140));
    });

    setInterval(next, 3600);
  }

  /* ------------------------------------------------------------------------
     REZERVASYON & MODALLAR (KORUNAN İŞLEVLER + GÜNCEL DOĞRULAMA)
     ------------------------------------------------------------------------ */
  function switchReservationTab(tabName) {
    document.querySelectorAll(".res-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.resTab === tabName);
    });
    document.getElementById("standardResForm").style.display = tabName === "standard" ? "block" : "none";
    document.getElementById("eventResForm").style.display = tabName === "event" ? "block" : "none";
  }

  function populateGameDropdown() {
    const select = document.getElementById("stdGame");
    if (!select) return;
    select.innerHTML =
      `<option value="Masada Seçeceğiz">Henüz karar vermedik (Masada seçeceğiz)</option>` +
      GAMES_DATA.map((g) => `<option value="${escapeHtml(g.name)}">${escapeHtml(g.name)} (${escapeHtml(g.playerLabel)})</option>`).join("");
  }

  function setDefaultDates() {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    ["stdDate", "evtDate"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.min = today;
        if (!el.value) el.value = today;
      }
    });
  }

  /* İSTEM 11 · Rezervasyon artık tarayıcıda değil, sunucuda kaydedilir:
     POST /api/reservation → Supabase create_web_reservation → "beklemede" durumlu RZV- kaydı → ekibe e-posta.
     Tarayıcıda yalnızca bu cihazdan gönderilen taleplerin kısa özeti (kod, tarih, kişi) tutulur. */
  const RES_FIELD_IDS = {
    std: { fullName: "stdFullName", email: "stdEmail", phone: "stdPhone", guests: "stdGuests", date: "stdDate", time: "stdTime", notes: "stdNotes", kvkk: "stdKvkk" },
    evt: {
      fullName: "evtFullName", email: "evtEmail", phone: "evtPhone", guests: "evtGuests", date: "evtDate", time: "evtTime",
      notes: "evtSpecial", kvkk: "evtKvkk", groupName: "evtGroupName"
    }
  };
  const RES_LABELS = {
    fullName: "Ad Soyad", email: "E-posta", phone: "Telefon", guests: "Kişi sayısı", date: "Tarih", time: "Saat",
    notes: "Not", kvkk: "KVKK onayı", groupName: "Topluluk / grup adı"
  };

  function resField(prefix, key) {
    const id = RES_FIELD_IDS[prefix][key];
    if (!id) return [null, null];
    return [document.getElementById(id), document.getElementById(id + "Err")];
  }

  function readReservationForm(prefix) {
    const val = (id) => (document.getElementById(id)?.value || "").trim();
    const checked = (id) => !!document.getElementById(id)?.checked;
    const isEvent = prefix === "evt";
    return {
      reservationType: isEvent ? "etkinlik" : "masa",
      fullName: val(prefix + "FullName"),
      email: val(prefix + "Email"),
      phone: val(prefix + "Phone"),
      guests: Number.parseInt(val(prefix + "Guests"), 10),
      date: val(prefix + "Date"),
      time: val(prefix + "Time"),
      game: isEvent ? "" : val("stdGame"),
      notes: val(isEvent ? "evtSpecial" : "stdNotes"),
      groupName: isEvent ? val("evtGroupName") : "",
      eventType: isEvent ? val("evtType") : "",
      souvenirMug: isEvent ? checked("evtSouvenirMug") : false,
      kvkkConsent: checked(prefix + "Kvkk"),
      marketingConsent: checked(prefix + "Marketing"),
      website: document.getElementById(prefix + "Website")?.value || ""
    };
  }

  // Tarayıcıdaki ön kontrol: hızlı geri bildirim içindir. Asıl doğrulama sunucuda ve veritabanında yapılır.
  function validateReservationClient(prefix, p) {
    const e = {};
    if (p.fullName.length < 2) e.fullName = "Lütfen adınızı ve soyadınızı yazın.";
    if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email)) e.email = "E-posta adresi geçerli görünmüyor (ör. ad@ornek.com).";
    if (!p.email) e.email = "Size e-posta ile dönüş yapacağımız için e-posta adresinizi yazın.";
    if (p.phone && !/^[0-9+()\s-]{10,20}$/.test(p.phone)) e.phone = "Telefon numarası geçerli görünmüyor (ör. 0532 123 45 67).";
    const [min, max] = prefix === "evt" ? [6, 80] : [1, 14];
    if (!Number.isInteger(p.guests) || p.guests < min || p.guests > max) {
      e.guests = prefix === "evt"
        ? "Etkinlik rezervasyonu 6–80 kişi içindir."
        : "Masa rezervasyonu 1–14 kişi içindir; daha kalabalık gruplar için Etkinlik sekmesini kullanın.";
    }
    if (!p.date) e.date = "Lütfen bir tarih seçin.";
    if (!p.time) e.time = "Lütfen bir saat seçin.";
    if (prefix === "evt" && !p.groupName) e.groupName = "Lütfen topluluk veya grup adını yazın.";
    if (!p.kvkkConsent) e.kvkk = "Rezervasyon için KVKK Aydınlatma Metni'ni onaylamanız gerekiyor.";
    return e;
  }

  function showReservationErrors(prefix, errors) {
    Object.keys(RES_FIELD_IDS[prefix]).forEach((key) => {
      const [input, err] = resField(prefix, key);
      setFieldError(input, err, errors[key] || "");
    });
  }

  function showReservationStatus(prefix, type, html) {
    const status = document.getElementById(prefix + "Status");
    if (!status) return;
    status.hidden = false;
    status.className = "form-status form-status-" + type;
    status.innerHTML = html;
  }

  function rememberReservationOnDevice(record) {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_RESERVATIONS) || "[]");
    } catch (_) {}
    list.unshift(record);
    try {
      localStorage.setItem(STORAGE_RESERVATIONS, JSON.stringify(list.slice(0, 10)));
    } catch (_) {}
  }

  function renderConfirmationSummary(res) {
    const mount = document.getElementById("reservationConfirmationMount");
    if (!mount || !res) return;
    mount.innerHTML = `
      <div class="glass-card" style="padding:24px; border-color:rgba(16,185,129,0.5);">
        <span class="source-badge source-live">✅ TALEBİNİZ ALINDI · ONAY BEKLİYOR</span>
        <h3 style="font-size:1.18rem; font-weight:800; margin:10px 0 6px;">${escapeHtml(res.summary_title)}</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:12px;">
          Kod: <strong style="color:#6EE7B7;">${escapeHtml(res.code)}</strong> • ${escapeHtml(res.date)} ${escapeHtml(res.time)} • Masa Ücreti: 0 ₺
        </p>
        <button type="button" class="btn btn-secondary btn-sm" id="openLatestEmailFromConfBtn">📬 Talep Özetini Görüntüle</button>
      </div>
    `;
    document.getElementById("openLatestEmailFromConfBtn")?.addEventListener("click", () => openInboxModal(0));
  }

  function refreshRecentReservations() {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_RESERVATIONS) || "[]");
    } catch (_) {}
    const countEl = document.getElementById("recentResCount");
    const box = document.getElementById("recentReservationsList");
    if (countEl) countEl.textContent = `${list.length} kayıt`;
    if (!box) return;
    if (list.length === 0) {
      box.innerHTML = `<p style="font-size:0.85rem; color:var(--text-dim);">Bu cihazdan henüz bir talep gönderilmedi.</p>`;
      return;
    }
    box.innerHTML = list
      .slice(0, 6)
      .map(
        (r) => `
        <div class="recent-res-item">
          <div>
            <strong>${escapeHtml(r.type === "event" ? `🎉 ${r.group_name}` : `🎲 ${r.full_name}`)}</strong>
            <small>${escapeHtml(r.date)} • ${escapeHtml(r.time)} • ${escapeHtml(String(r.guest_count))} Kişi</small>
          </div>
          <span class="tag">${escapeHtml(r.code)}</span>
        </div>
      `
      )
      .join("");
  }

  async function submitReservation(prefix, formEl) {
    const payload = readReservationForm(prefix);
    const clientErrors = validateReservationClient(prefix, payload);
    showReservationErrors(prefix, clientErrors);
    const errorKeys = Object.keys(clientErrors);
    if (errorKeys.length) {
      showReservationStatus(prefix, "error", `Lütfen işaretli alanları düzeltin: <strong>${errorKeys.map((k) => RES_LABELS[k]).join(", ")}</strong>.`);
      resField(prefix, errorKeys[0])[0]?.focus();
      return;
    }

    const btn = document.getElementById(prefix + "Submit");
    const btnText = btn ? btn.textContent : "";
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Gönderiliyor…";
    }
    try {
      const resp = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));

      if (resp.ok && data.ok) {
        const isEvent = prefix === "evt";
        const record = {
          type: isEvent ? "event" : "standard",
          code: data.code || "—",
          full_name: payload.fullName,
          group_name: payload.groupName,
          date: payload.date,
          time: payload.time,
          guest_count: payload.guests,
          summary_title: isEvent ? `${payload.groupName} — ${payload.eventType}` : `${payload.fullName} — ${payload.guests} Kişilik Masa`
        };
        rememberReservationOnDevice(record);

        if (state.currentUser) {
          awardBrowserPoints(100, `Rezervasyon Talebi (${record.code})`);
          state.currentUser.reservations = state.currentUser.reservations || [];
          state.currentUser.reservations.unshift(record);
          const users = loadBrowserUsers();
          users[state.currentUser.email] = state.currentUser;
          saveBrowserUsers(users);
        }

        pushInboxNotification(
          {
            id: `MAIL-${Date.now()}`,
            recipient: payload.email || state.currentUser?.email || "misafir@playprobiz.com",
            subject: `🎲 Play ProBiz Rezervasyon Talebi — ${record.code}`,
            html: wrapBrowserEmailHtml(
              isEvent ? "Etkinlik Talebiniz Alındı!" : "Masa Rezervasyon Talebiniz Alındı!",
              `Play ProBiz Bandırma • Kod: ${record.code}`,
              `<p>Merhaba <strong>${escapeHtml(payload.fullName)}</strong>, talebiniz ekibimize ulaştı. Onayladığımızda size dönüş yapacağız.</p>
               <p><strong>Tarih &amp; Saat:</strong> ${escapeHtml(payload.date)} • ${escapeHtml(payload.time)}<br/>
               <strong>Kişi Sayısı:</strong> ${escapeHtml(String(payload.guests))}<br/>
               <strong>Masa Ücreti:</strong> 0 ₺</p>`,
              isEvent ? "ETKİNLİK" : "REZERVASYON"
            ),
            created_at: new Date().toISOString().slice(0, 19),
            status: "preview_only",
            notice: "Talep özetiniz bu cihazdaki bildirimlerinize eklendi."
          },
          false
        );

        formEl.reset();
        setDefaultDates();
        showReservationErrors(prefix, {});
        renderConfirmationSummary(record);
        refreshRecentReservations();
        showReservationStatus(
          prefix,
          "success",
          `✅ Talebiniz alındı. Kayıt numaranız: <strong>${escapeHtml(record.code)}</strong>. ${isEvent ? "Etkinliğinizi" : "Masanızı"} onayladığımızda size e-posta ile dönüş yapacağız.`
        );
        launchNeonConfetti(90);
        showToast(`🎉 Rezervasyon talebiniz alındı! Kod: ${record.code}`);
      } else if (data.errors && Object.keys(data.errors).length) {
        showReservationErrors(prefix, data.errors);
        const first = Object.keys(data.errors).find((k) => RES_FIELD_IDS[prefix][k]);
        showReservationStatus(
          prefix,
          "error",
          `Lütfen işaretli alanları düzeltin: <strong>${Object.keys(data.errors).map((k) => RES_LABELS[k] || k).join(", ")}</strong>.`
        );
        if (first) resField(prefix, first)[0]?.focus();
      } else {
        showReservationStatus(prefix, "error", "⚠️ " + escapeHtml(data.message || "Talebiniz şu anda kaydedilemedi. Lütfen biraz sonra tekrar deneyin."));
      }
    } catch (err) {
      showReservationStatus(
        prefix,
        "error",
        `⚠️ Talebiniz şu anda gönderilemedi; sunucuya ulaşılamıyor. Lütfen biraz sonra tekrar deneyin ya da <a href="iletisim.html">Bize Ulaşın</a> formundan e-posta ile yazın.`
      );
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = btnText;
      }
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    const closeBtn = el.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  }

  function openLegalModal(type) {
    const item = LEGAL_CONTENT[type] || LEGAL_CONTENT.kvkk;
    document.getElementById("legalModalTitle").textContent = item.title;
    document.getElementById("legalModalBody").innerHTML = item.html;
    openModal("legalModal");
  }

  function restoreSession() {
    try {
      const savedInbox = JSON.parse(localStorage.getItem(STORAGE_INBOX) || "[]");
      if (Array.isArray(savedInbox)) state.inbox = savedInbox;
      const activeEmail = localStorage.getItem(STORAGE_ACTIVE_EMAIL);
      if (activeEmail) {
        const users = loadBrowserUsers();
        if (users[activeEmail]) state.currentUser = users[activeEmail];
        if (users[activeEmail]?.crm_bekliyor) uyeyiCrmeGonder(activeEmail);
      }
    } catch (_) {}
    initNavBell();
    updateClubNavUI();
    updateInboxBadge();
  }

  /* ------------------------------------------------------------------------
     OLAY BAĞLANTILARI (EVENT BINDING)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Gerçek <a href> bağlantıları tarayıcı tarafından açılır; yalnızca kart gibi
    // bağlantı olmayan öğeler (data-nav taşıyan article vb.) JavaScript ile yönlendirilir.
    document.querySelectorAll("[data-nav]").forEach((el) => {
      if (el.tagName === "A") return;
      if (!el.hasAttribute("tabindex") && el.tagName !== "BUTTON") {
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "link");
      }
      const go = (ev) => {
        ev.preventDefault();
        navigateTo(el.dataset.nav);
      };
      el.addEventListener("click", go);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") go(ev);
      });
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      // Menü dışına tıklayınca kapat
      document.addEventListener("click", (ev) => {
        if (!navLinks.classList.contains("open")) return;
        if (navLinks.contains(ev.target) || mobileBtn.contains(ev.target)) return;
        closeMobileNav();
      });
      // Masaüstü genişliğine dönünce menü durumunu sıfırla
      window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
        if (e.matches) closeMobileNav();
      });
    }

    // Club bağlantısı (üst menü)
    document.getElementById("footerClubBtn")?.addEventListener("click", () => {
      if (state.currentUser) navigateTo("club");
      else openModal("authModal");
    });
    document.getElementById("clubOpenInboxBtn")?.addEventListener("click", () => openInboxModal());
    document.getElementById("clubLogoutBtn")?.addEventListener("click", logoutMember);
    initInboxDrawer();

    // Global Şans Çarkı (Sağ alt sabit ikon + Ana Sayfa & Oyunlar butonları)
    // Sol alttaki çark düğmesi artık kurucu kartlarını açar; çark o pencereden açılır (initKurucular).
    document.getElementById("heroWheelJumpBtn")?.addEventListener("click", openLuckyWheelModal);
    document.getElementById("gamesToWheelBtn")?.addEventListener("click", openLuckyWheelModal);
    document.getElementById("spinWheelBtn")?.addEventListener("click", spinLuckyWheel);
    document.getElementById("wheelReserveBtn")?.addEventListener("click", () => {
      const w = state.wheel.lastWinner;
      if (!w) return;
      closeModal("luckyWheelModal");
      navigateTo("reservation", {
        prefill: { game: w.game, notes: `🎡 Şanslı Masa Çarkı Kombini: ${w.game} + ${w.dessert}`, tab: "standard" }
      });
    });

    // Oyun Filtreleri
    document.querySelectorAll("#playerFilterGroup .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filterPlayer = pill.dataset.player;
        document.querySelectorAll("#playerFilterGroup .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderGames();
      });
    });

    document.querySelectorAll("#categoryFilterGroup .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filterCategory = pill.dataset.category;
        document.querySelectorAll("#categoryFilterGroup .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderGames();
      });
    });

    document.getElementById("gameSearchInput")?.addEventListener("input", (e) => {
      state.filterQuery = e.target.value;
      renderGames();
    });
    document.getElementById("resetGameFiltersBtn")?.addEventListener("click", resetGameFilters);

    // Menü Sekmeleri & Detay Modalı "Masa Ayırt"
    document.querySelectorAll("#menuTabs .menu-tab").forEach((btn) => {
      btn.addEventListener("click", () => applyMenuTab(btn.dataset.menuTab));
    });
    document.getElementById("detailReserveBtn")?.addEventListener("click", () => {
      closeModal("dessertDetailModal");
      const notesText = state.detailItem ? `🍰 Kafede denemek istediğimiz lezzet: ${state.detailItem.name}` : "";
      navigateTo("reservation", { prefill: { notes: notesText, tab: "standard" } });
    });

    // Mağaza Kategori Filtreleri
    document.querySelectorAll("#storeCategoryFilter .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.magaza.category = btn.dataset.storeCat || "all";
        document.querySelectorAll("#storeCategoryFilter .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderMagazaProducts();
      });
    });

    // ProBiz Atölye kontrolleri (anlık canlı güncelleme)
    const dropzone = document.getElementById("uploadDropzone");
    const fileInput = document.getElementById("mugPhotoInput");
    if (dropzone && fileInput) {
      dropzone.addEventListener("click", () => fileInput.click());
      dropzone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fileInput.click();
        }
      });
      dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handleUploadedFile(e.dataTransfer.files[0]);
      });
      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) handleUploadedFile(e.target.files[0]);
      });
    }

    document.querySelectorAll(".demo-photo-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".demo-photo-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const imgEl = btn.querySelector("img");
        loadImageIntoStudio(imgEl ? imgEl.src : btn.dataset.src, btn.dataset.demo || "").then(() => {
          showToast(`🎯 Örnek fotoğraf yüklendi: ${btn.querySelector("span").textContent}`);
        });
      });
    });

    document.getElementById("clearPhotoBtn")?.addEventListener("click", () => {
      state.mug.photoImg = null;
      state.mug.photoDataUrl = "";
      state.mug.aiTransformedImg = null;
      state.mug.aiTransformedUniverse = "";
      state.mug.showBeforeOriginal = false;
      state.mug.demoTag = "";
      if (fileInput) fileInput.value = "";
      document.querySelectorAll(".demo-photo-btn").forEach((b) => b.classList.remove("active"));
      updateCanvasStatusTag();
      drawMugCanvas();
      showStudioAlert("");
      showToast("Fotoğraf kaldırıldı.");
    });

    document.querySelectorAll("#gameUniverseGroup .universe-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectGameUniverse(btn.dataset.universe || "original");
        const u = GAME_UNIVERSES[state.mug.gameUniverse];
        showToast(`🌌 ${u.name} önizlemesi bardağa uygulandı!`);
      });
    });

    document.getElementById("beforeAfterToggleBtn")?.addEventListener("click", () => {
      if (state.mug.gameUniverse === "original") {
        showToast("Öncesi/Sonrası karşılaştırması için önce 6 oyun evreninden birini seçin.");
        return;
      }
      state.mug.showBeforeOriginal = !state.mug.showBeforeOriginal;
      updateUniverseBadgeUI();
      drawMugCanvas();
    });

    document.querySelectorAll("#cupColorGroup .swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mug.cupColor = btn.dataset.color;
        document.querySelectorAll("#cupColorGroup .swatch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateCanvasStatusTag();
        drawMugCanvas();
      });
    });

    document.querySelectorAll("#lidColorGroup .swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mug.lidColor = btn.dataset.lid;
        document.querySelectorAll("#lidColorGroup .swatch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateCanvasStatusTag();
        drawMugCanvas();
      });
    });

    document.querySelectorAll("#printStyleGroup .swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mug.printStyle = btn.dataset.style;
        document.querySelectorAll("#printStyleGroup .swatch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateCanvasStatusTag();
        drawMugCanvas();
      });
    });

    document.getElementById("mugCustomSloganInput")?.addEventListener("input", (e) => {
      state.mug.slogan = e.target.value.trim();
      drawMugCanvas();
    });

    const rotSlider = document.getElementById("mugRotateSlider");
    const zoomSlider = document.getElementById("mugZoomSlider");
    const panXSlider = document.getElementById("mugPanXSlider");
    const panYSlider = document.getElementById("mugPanYSlider");

    rotSlider?.addEventListener("input", () => {
      state.mug.rotationDeg = Number(rotSlider.value);
      document.getElementById("mugRotateVal").textContent = `${state.mug.rotationDeg > 0 ? "+" : ""}${state.mug.rotationDeg}°`;
      updateCanvasStatusTag();
      drawMugCanvas();
    });
    zoomSlider?.addEventListener("input", () => {
      state.mug.zoomPct = Number(zoomSlider.value);
      document.getElementById("mugZoomVal").textContent = `${state.mug.zoomPct}%`;
      drawMugCanvas();
    });
    panXSlider?.addEventListener("input", () => {
      state.mug.panX = Number(panXSlider.value);
      document.getElementById("mugPanXVal").textContent = String(state.mug.panX);
      drawMugCanvas();
    });
    panYSlider?.addEventListener("input", () => {
      state.mug.panY = Number(panYSlider.value);
      document.getElementById("mugPanYVal").textContent = String(state.mug.panY);
      drawMugCanvas();
    });

    document.getElementById("resetMugTransformBtn")?.addEventListener("click", () => {
      state.mug.rotationDeg = 0;
      state.mug.zoomPct = 100;
      state.mug.panX = 0;
      state.mug.panY = 0;
      if (rotSlider) rotSlider.value = "0";
      if (zoomSlider) zoomSlider.value = "100";
      if (panXSlider) panXSlider.value = "0";
      if (panYSlider) panYSlider.value = "0";
      document.getElementById("mugRotateVal").textContent = "0°";
      document.getElementById("mugZoomVal").textContent = "100%";
      document.getElementById("mugPanXVal").textContent = "0";
      document.getElementById("mugPanYVal").textContent = "0";
      updateCanvasStatusTag();
      drawMugCanvas();
    });

    document.getElementById("showSloganOnMug")?.addEventListener("change", (e) => {
      state.mug.showSlogan = e.target.checked;
      drawMugCanvas();
    });

    document.getElementById("downloadMugBtn")?.addEventListener("click", () => {
      const canvas = document.getElementById("mugCanvas");
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `play-probiz-${state.mug.gameUniverse}-${state.mug.cupColor}-${state.mug.printStyle}.png`;
      state.mug.exportMode = true;
      drawMugCanvas();
      link.href = canvas.toDataURL("image/png");
      state.mug.exportMode = false;
      drawMugCanvas();
      link.click();
      showToast("Bardak tasarımınız PNG olarak indirildi.");
    });

    document.getElementById("sendMugBtn")?.addEventListener("click", openMugOrder);
    document.getElementById("mugOrderForm")?.addEventListener("submit", submitMugOrder);
    document.getElementById("mugOrderForm")?.addEventListener("input", (e) => {
      const err = document.getElementById(`${e.target.id}Err`);
      if (err) { err.hidden = true; e.target.setAttribute("aria-invalid", "false"); }
    });
    document.getElementById("mugOrderInboxBtn")?.addEventListener("click", () => {
      closeModal("mugOrderModal");
      openInboxModal(0);
    });
    document.getElementById("analyzeMugBtn")?.addEventListener("click", runMugAnalysis);

    // Rezervasyon Formları
    document.querySelectorAll(".res-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchReservationTab(btn.dataset.resTab));
    });

    document.getElementById("standardResForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      submitReservation("std", e.target);
    });

    document.getElementById("eventResForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      submitReservation("evt", e.target);
    });

    // Club profil & giriş penceresi
    const vipCard = document.getElementById("vipHoloCard");
    if (vipCard && !prefersReducedMotion()) {
      vipCard.addEventListener("mousemove", (e) => {
        const r = vipCard.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        vipCard.style.setProperty("--hx", `${(px * 100).toFixed(1)}%`);
        vipCard.style.setProperty("--hy", `${(py * 100).toFixed(1)}%`);
        vipCard.style.transform = `rotateX(${((py - 0.5) * -14).toFixed(2)}deg) rotateY(${((px - 0.5) * 16).toFixed(2)}deg)`;
      });
      vipCard.addEventListener("mouseleave", () => {
        vipCard.style.transform = "";
      });
    }

    document.querySelectorAll("#clubHistoryTabs .menu-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.clubTab;
        document.querySelectorAll("#clubHistoryTabs .menu-tab").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("clubTabRewards").style.display = tab === "rewards" ? "block" : "none";
        document.getElementById("clubTabCustomize").style.display = tab === "customize" ? "block" : "none";
        document.getElementById("clubTabReservations").style.display = tab === "reservations" ? "block" : "none";
        document.getElementById("clubTabMugs").style.display = tab === "mugs" ? "block" : "none";
        document.getElementById("clubTabPoints").style.display = tab === "points" ? "block" : "none";
      });
    });

    document.querySelectorAll("#authModalTabs .modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.authTab;
        document.querySelectorAll("#authModalTabs .modal-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("registerForm").style.display = tab === "register" ? "block" : "none";
        document.getElementById("loginForm").style.display = tab === "login" ? "block" : "none";
      });
    });

    initPasswordMeter();
    // Bilgilendirme: bağlantıların tıklama olayı aşağıdaki [data-legal] döngüsünde bağlanır
    [["registerForm", "Üye olunca adın, e-postan, Club kartın ve eklersen profil fotoğrafın kafe yöneticisinin panelinde görünür. Şifren gönderilmez."],
      ["profileCustomizeForm", "Kaydettiğinde Club kartın ve profil fotoğrafın kafe yöneticisinin panelinde görünür."]].forEach(([id, metin]) => {
      document.getElementById(id)?.insertAdjacentHTML("beforeend",
        `<p class="uye-bilgi">${metin} <button type="button" class="kvkk-inline-link" data-legal="kvkk">KVKK Aydınlatma Metni</button></p>`);
    });

    document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pw = document.getElementById("regPassword").value;
      const pwConfirm = document.getElementById("regPasswordConfirm").value;
      const eksik = passwordMissing(pw);
      if (eksik.length) {
        showToast(`⚠️ Şifrende şunlar eksik: ${eksik.join(", ")}.`);
        document.getElementById("regPassword").focus();
        return;
      }
      if (pw !== pwConfirm) {
        showToast("⚠️ Girdiğiniz şifreler eşleşmiyor. Lütfen tekrar kontrol edin.");
        return;
      }
      const res = await registerMember(
        document.getElementById("regFullName").value,
        document.getElementById("regEmail").value,
        pw
      );
      if (!res.ok) {
        showToast("⚠️ " + res.message);
        return;
      }
      e.target.reset();
      closeModal("authModal");
      launchNeonConfetti(100);
      showToast("🎉 " + res.message);
      girisAnimasyonuHazirla(res.user);
      navigateTo("club");
    });

    document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const res = await loginMember(
        document.getElementById("loginEmail").value,
        document.getElementById("loginPassword").value
      );
      if (!res.ok) {
        showToast("⚠️ " + res.message);
        return;
      }
      e.target.reset();
      closeModal("authModal");
      showToast("👑 " + res.message);
      girisAnimasyonuHazirla(res.user);
      navigateTo("club");
    });

    const ppFileInput = document.getElementById("ppFileInput");
    document.getElementById("uploadPpBtn")?.addEventListener("click", () => ppFileInput?.click());
    ppFileInput?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = 180;
          c.height = 180;
          const ctx = c.getContext("2d");
          const minSide = Math.min(img.width, img.height);
          ctx.drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, 180, 180);
          state.draftAvatar = c.toDataURL("image/jpeg", 0.82);
          document.getElementById("ppEditorPreview").innerHTML = renderAvatarHtml(state.draftAvatar);
          document.getElementById("vipCardAvatar").innerHTML = renderAvatarHtml(state.draftAvatar);
          showToast("📸 Profil fotoğrafı önizlendi — kaydetmeyi unutma!");
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("clearPpBtn")?.addEventListener("click", () => {
      state.draftAvatar = "";
      if (ppFileInput) ppFileInput.value = "";
      document.getElementById("ppEditorPreview").innerHTML = "👑";
      document.getElementById("vipCardAvatar").innerHTML = "👑";
    });
    document.querySelectorAll("#presetAvatarsRow .preset-avatar-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.draftAvatar = btn.dataset.emoji || "👑";
        document.getElementById("ppEditorPreview").innerHTML = renderAvatarHtml(state.draftAvatar);
        document.getElementById("vipCardAvatar").innerHTML = renderAvatarHtml(state.draftAvatar);
      });
    });
    document.querySelectorAll("#vipThemeSwatches .theme-swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.draftTheme = btn.dataset.cardTheme || "purple";
        document.querySelectorAll("#vipThemeSwatches .theme-swatch-btn").forEach((b) => b.classList.toggle("active", b === btn));
        const card = document.getElementById("vipHoloCard");
        if (card) card.className = `vip-holo-card theme-${state.draftTheme}`;
      });
    });
    document.getElementById("profileCustomizeForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      await saveProfileCustomization({
        full_name: document.getElementById("profFullName").value.trim(),
        nickname: document.getElementById("profNickname").value.trim(),
        favorite_game: document.getElementById("profFavGame").value,
        bio: document.getElementById("profBio").value.trim(),
        card_theme: state.draftTheme,
        avatar_data_url: state.draftAvatar
      });
    });

    // Yasal & Genel Modal Kapatma + Klavye Erişilebilirliği
    document.querySelectorAll("[data-legal]").forEach((btn) => {
      btn.addEventListener("click", () => openLegalModal(btn.dataset.legal));
    });
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
        const mobileNav = document.getElementById("navLinks");
        if (mobileNav && mobileNav.classList.contains("open")) closeMobileNav(true);
      }
    });

  }


  /* ------------------------------------------------------------------------
     İSTEM 09 · GALERİ (yerel <dialog> ile büyük görüntüleme)
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     GALERİ SEKMELERİ + "MEKÂNIMIZ" KROKİ TURU
     Krokideki numaralı noktalara tıklayınca o köşenin fotoğrafı sahnede açılır.
     ------------------------------------------------------------------------ */
  function initGaleriSekmeleri() {
    const tabs = [...document.querySelectorAll(".galeri-sekme")];
    if (!tabs.length) return;
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      const hash = tab.id === "sekmeAnlar" ? "#anlar" : "";
      if (location.hash !== hash) history.replaceState(null, "", location.pathname + location.search + hash);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          select(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true);
        }
      });
    });
    if (location.hash === "#sanal-tur") { location.replace("sanal-tur.html"); return; }   // eski bağlantı
    if (location.hash === "#anlar") select(document.getElementById("sekmeAnlar"));

    // --- Kroki turu ---
    const dataEl = document.getElementById("mekanTurVerisi");
    if (!dataEl) return;
    let duraklar = [];
    try { duraklar = JSON.parse(dataEl.textContent); } catch { return; }
    const pins = [...document.querySelectorAll(".mekan-pin")];
    const img = document.getElementById("mekanSahneImg");
    const durakEl = document.getElementById("mekanSahneDurak");
    const baslikEl = document.getElementById("mekanSahneBaslik");
    const metinEl = document.getElementById("mekanSahneMetin");
    const ilerleme = document.getElementById("mekanIlerleme");
    const oynatBtn = document.getElementById("mekanOynat");
    const reduce = prefersReducedMotion();
    ilerleme.innerHTML = duraklar.map(() => "<span></span>").join("");
    const noktalar = [...ilerleme.children];
    let aktif = 0, zamanlayici = null;

    const goster = (i) => {
      aktif = (i + duraklar.length) % duraklar.length;
      const d = duraklar[aktif];
      const yaz = () => {
        img.srcset = `${d.sm} 800w, ${d.img} 1600w`;
        img.src = d.sm;
        img.alt = d.alt;
        durakEl.textContent = `Durak ${aktif + 1} / ${duraklar.length}`;
        baslikEl.textContent = d.title;
        metinEl.textContent = d.text;
      };
      if (reduce) yaz();
      else {
        img.classList.add("is-changing");
        setTimeout(() => { yaz(); img.onload = () => img.classList.remove("is-changing"); if (img.complete) img.classList.remove("is-changing"); }, 180);
      }
      pins.forEach((p, n) => { p.classList.toggle("is-active", n === aktif); p.setAttribute("aria-pressed", n === aktif ? "true" : "false"); });
      noktalar.forEach((n, k) => n.classList.toggle("is-active", k === aktif));
    };
    const durdur = () => {
      if (!zamanlayici) return;
      clearInterval(zamanlayici);
      zamanlayici = null;
      oynatBtn.setAttribute("aria-pressed", "false");
      oynatBtn.textContent = "▶ Turu otomatik oynat";
    };
    pins.forEach((p, n) => p.addEventListener("click", () => { durdur(); goster(n); }));
    document.getElementById("mekanOnceki").addEventListener("click", () => { durdur(); goster(aktif - 1); });
    document.getElementById("mekanSonraki").addEventListener("click", () => { durdur(); goster(aktif + 1); });
    oynatBtn.addEventListener("click", () => {
      if (zamanlayici) { durdur(); return; }
      oynatBtn.setAttribute("aria-pressed", "true");
      oynatBtn.textContent = "❚❚ Turu durdur";
      goster(aktif + 1);
      zamanlayici = setInterval(() => {
        if (document.getElementById("panelMekan").hidden) { durdur(); return; }
        goster(aktif + 1);
      }, 4200);
    });
    // Sahnedeki fotoğrafa tıklayınca büyütme penceresinde aç (Mekânımız ızgarasından)
    document.getElementById("mekanSahneBuyut").addEventListener("click", () => {
      const d = duraklar[aktif];
      const t = document.querySelector(`#mekanGrid .gallery-trigger[data-full="${d.img}"]`);
      if (t) t.click();
    });
    goster(0);
  }

  /* ANA SAYFA SLAYDI: kapıya geliş → içeri giriş → oyun → el sallama.
     Son üç karenin arka planı aynıdır; yumuşak geçişte karakterler canlanmış gibi görünür. */
  function initHeroSlayt() {
    const kutu = document.getElementById("heroSlayt");
    const kontrol = document.getElementById("heroSlaytKontrol");
    if (!kutu || !kontrol) return;
    const kareler = [...kutu.querySelectorAll("img")];
    const durdurBtn = kontrol.querySelector(".hero-slayt-durdur");
    const SURE = 5000;
    let aktif = 0, zaman = null, oynuyor = !prefersReducedMotion();
    const yukle = (img) => {
      if (!img.dataset.src) return;
      const mobil = img.parentElement.querySelector("source[data-srcset]");   // telefona özel kadraj
      if (mobil) { mobil.srcset = mobil.dataset.srcset; delete mobil.dataset.srcset; }
      img.srcset = img.dataset.srcset; img.src = img.dataset.src;
      delete img.dataset.src; delete img.dataset.srcset;
    };
    const noktalar = kareler.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "hero-slayt-nokta"; b.setAttribute("aria-label", `${i + 1}. kareyi göster`);
      b.innerHTML = "<i></i>";
      b.addEventListener("click", () => goster(i));
      kontrol.append(b); return b;
    });
    kontrol.style.setProperty("--slayt-sure", `${SURE}ms`);
    const kur = () => {
      clearTimeout(zaman);
      kontrol.classList.toggle("is-duruyor", !oynuyor);
      durdurBtn.setAttribute("aria-label", oynuyor ? "Slaytı durdur" : "Slaytı oynat");
      durdurBtn.firstElementChild.textContent = oynuyor ? "❚❚" : "▶";
      if (oynuyor && !document.hidden) zaman = setTimeout(() => goster((aktif + 1) % kareler.length), SURE);
    };
    async function goster(i) {
      clearTimeout(zaman);
      const img = kareler[i];
      yukle(img);
      try { await img.decode(); } catch { /* yüklenemeyen kare atlanır */ }
      if (!img.naturalWidth) { if (oynuyor) zaman = setTimeout(() => goster((i + 1) % kareler.length), SURE); return; }
      aktif = i;
      kareler.forEach((k, n) => { k.classList.toggle("is-aktif", n === i); if (n === i) k.removeAttribute("aria-hidden"); else k.setAttribute("aria-hidden", "true"); });
      noktalar.forEach((b, n) => { b.classList.toggle("is-aktif", n === i); if (n === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      kur();
    }
    durdurBtn.addEventListener("click", () => { oynuyor = !oynuyor; kur(); });
    document.addEventListener("visibilitychange", kur);
    kontrol.hidden = false;
    goster(0);
    const kalanlar = () => kareler.forEach(yukle);      // ilk açılışı yavaşlatmadan
    if (document.readyState === "complete") kalanlar(); else window.addEventListener("load", kalanlar, { once: true });
  }

  /* 3B SANAL TUR sayfası (sanal-tur.html): sayfa açılınca tur kendiliğinden başlar,
     kapatılınca kapaktaki düğmeyle yeniden açılabilir. 3B dosyalar yalnızca bu sayfada iner. */
  function initSanalTur() {
    const turKapak = document.getElementById("turKapak");
    if (!turKapak) return;
    const durum = document.getElementById("turDurum");
    const turAc = async () => {
      if (turKapak.getAttribute("aria-busy") === "true") return;
      durum.textContent = "";
      turKapak.setAttribute("aria-busy", "true");
      try {
        const modul = await import(new URL("js/sanal-tur.js", document.baseURI).href);
        const tur = await modul.ac();
        tur?.dlg.addEventListener("st-kapandi", () => turKapak.focus(), { once: true });
      } catch (err) {
        console.error("Sanal tur açılamadı:", err);
        durum.textContent = "Sanal tur yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.";
      } finally {
        turKapak.removeAttribute("aria-busy");
      }
    };
    turKapak.addEventListener("click", turAc);
    turAc();
  }

  function initGallery() {
    const grid = document.getElementById("galleryGrid");
    const dialog = document.getElementById("galleryDialog");
    if (!grid || !dialog || typeof dialog.showModal !== "function") return;
    // Galeride iki ızgara var (Lezzet & Oyun Anları, Mekânımız); büyütme penceresi
    // tıklanan görselin kendi ızgarasında ileri/geri gider.
    const allTriggers = Array.from(document.querySelectorAll(".gallery-grid .gallery-trigger"));
    let triggers = Array.from(grid.querySelectorAll(".gallery-trigger"));
    const img = document.getElementById("galleryDialogImg");
    const title = document.getElementById("galleryDialogTitle");
    const counter = document.getElementById("galleryCounter");
    let current = 0;
    let opener = null;

    function show(i) {
      current = (i + triggers.length) % triggers.length;
      const t = triggers[current];
      const thumb = t.querySelector("img");
      img.src = t.dataset.full;
      img.alt = thumb ? thumb.alt : "";
      title.textContent = t.querySelector(".gallery-caption")?.textContent || "Görsel";
      counter.textContent = `${current + 1} / ${triggers.length}`;
    }
    allTriggers.forEach((t) =>
      t.addEventListener("click", () => {
        opener = t;
        triggers = Array.from(t.closest(".gallery-grid").querySelectorAll(".gallery-trigger"));
        show(triggers.indexOf(t));
        dialog.showModal();
        document.body.classList.add("dialog-open");
      })
    );
    document.getElementById("galleryPrev")?.addEventListener("click", () => show(current - 1));
    document.getElementById("galleryNext")?.addEventListener("click", () => show(current + 1));
    document.getElementById("galleryClose")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
    });
    // Pencere dışına (backdrop) tıklayınca kapat
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      if (opener) opener.focus();
    });
  }

  /* ------------------------------------------------------------------------
     İSTEM 09 · BİZE ULAŞIN FORMU (tarayıcı doğrulaması + POST /api/contact)
     Sunucu yoksa "gönderildi" denmez; dürüst hata mesajı gösterilir.
     ------------------------------------------------------------------------ */
  const CONTACT_RULES = {
    name: (v) => (v.trim().length < 2 ? "Lütfen adınızı ve soyadınızı yazın." : ""),
    email: (v) =>
      !v.trim()
        ? "Lütfen e-posta adresinizi yazın."
        : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
          ? ""
          : "E-posta adresi geçerli görünmüyor (ör. ad@ornek.com).",
    phone: (v) => (!v.trim() || /^[0-9+()\s-]{10,20}$/.test(v.trim()) ? "" : "Telefon numarası yalnızca rakam içermeli (ör. 0532 123 45 67)."),
    subject: (v) => (v ? "" : "Lütfen bir konu seçin."),
    message: (v) =>
      v.trim().length < 10 ? "Mesajınız en az 10 karakter olmalı." : v.length > 2000 ? "Mesajınız en fazla 2000 karakter olabilir." : "",
    kvkk: (checked) => (checked ? "" : "Mesaj gönderebilmek için KVKK Aydınlatma Metni'ni onaylamanız gerekiyor.")
  };

  function setFieldError(input, errEl, msg) {
    if (!input || !errEl) return;
    errEl.textContent = msg ? "⚠️ " + msg : "";
    errEl.hidden = !msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const fields = {
      name: [document.getElementById("ctName"), document.getElementById("ctNameErr")],
      email: [document.getElementById("ctEmail"), document.getElementById("ctEmailErr")],
      phone: [document.getElementById("ctPhone"), document.getElementById("ctPhoneErr")],
      subject: [document.getElementById("ctSubject"), document.getElementById("ctSubjectErr")],
      message: [document.getElementById("ctMessage"), document.getElementById("ctMessageErr")],
      kvkk: [document.getElementById("ctKvkk"), document.getElementById("ctKvkkErr")]
    };
    const status = document.getElementById("contactStatus");
    const submitBtn = document.getElementById("ctSubmit");
    const msg = fields.message[0];
    const count = document.getElementById("ctMessageCount");
    msg?.addEventListener("input", () => {
      if (count) count.textContent = `${msg.value.length} / 2000`;
    });

    const validateOne = (key) => {
      const [input, err] = fields[key];
      const value = key === "kvkk" ? input.checked : input.value;
      const error = CONTACT_RULES[key](value);
      setFieldError(input, err, error);
      return error;
    };
    Object.keys(fields).forEach((key) => {
      const input = fields[key][0];
      input?.addEventListener(key === "kvkk" || key === "subject" ? "change" : "blur", () => validateOne(key));
    });

    const showStatus = (type, html) => {
      status.hidden = false;
      status.className = "form-status form-status-" + type;
      status.innerHTML = html;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errors = Object.keys(fields).map((k) => [k, validateOne(k)]).filter(([, er]) => er);
      if (errors.length) {
        const labels = { name: "Ad Soyad", email: "E-posta", phone: "Telefon", subject: "Konu", message: "Mesaj", kvkk: "KVKK onayı" };
        showStatus("error", `Lütfen işaretli alanları düzeltin: <strong>${errors.map(([k]) => labels[k]).join(", ")}</strong>.`);
        fields[errors[0][0]][0].focus();
        return;
      }
      const payload = {
        name: fields.name[0].value.trim(),
        email: fields.email[0].value.trim(),
        phone: fields.phone[0].value.trim(),
        subject: fields.subject[0].value,
        message: fields.message[0].value.trim(),
        kvkkConsent: true,
        marketingConsent: !!document.getElementById("ctMarketing")?.checked,
        website: document.getElementById("ctWebsite")?.value || ""
      };
      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor…";
      try {
        const resp = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok) {
          form.reset();
          if (count) count.textContent = "0 / 2000";
          showStatus(
            "success",
            `✅ Mesajın bize ulaştı. Kayıt numaran: <strong>${escapeHtml(data.ticketNo || data.id || "")}</strong>. En geç 1 iş günü içinde e-posta ile dönüş yapacağız.`
          );
        } else if (data.errors) {
          Object.entries(data.errors).forEach(([k, m]) => fields[k] && setFieldError(fields[k][0], fields[k][1], m));
          showStatus("error", escapeHtml(data.message || "Lütfen işaretli alanları düzeltin."));
        } else {
          showStatus("error", "⚠️ " + escapeHtml(data.message || "Mesajın şu anda kaydedilemedi. Lütfen biraz sonra tekrar dene."));
        }
      } catch (err) {
        showStatus(
          "error",
          "⚠️ Mesajın şu anda gönderilemedi; sunucuya ulaşılamıyor. Lütfen biraz sonra tekrar dene ya da <strong>merhaba@playprobiz.com</strong> adresine yaz."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "✉️ Mesajı Gönder";
      }
    });
  }

  function init() {
    restoreSession();
    initHeroTicker();
    renderGames();
    renderMenu();
    renderMagazaProducts();
    populateGameDropdown();
    setDefaultDates();
    updateCanvasStatusTag();
    drawMugCanvas();
    drawLuckyWheel();
    bindEvents();
    refreshRecentReservations();
    initAsistanWidget();
    initKurucular();

    // Eski tek sayfa bağlantıları (ör. index.html#menu) yeni sayfalara yönlendirilir.
    const initialHash = window.location.hash.replace(/^#/, "");
    if (state.currentPage === "home" && initialHash && initialHash !== "ana-icerik") {
      const target = resolveRoute(initialHash);
      if (target !== "home" && PAGE_FILES[target]) {
        window.location.replace(PAGE_FILES[target]);
        return;
      }
    }

    // Sayfaya özel başlatma
    initGallery();
    initGaleriSekmeleri();
    initSanalTur();
    initHeroSlayt();
    initMugOrderSync();
    initContactForm();
    if (state.currentPage === "mug-studio") startMugAmbientLoop();
    if (state.currentPage === "reservation") applyReservationPrefill(readReservationPrefillFromUrl());
    if (state.currentPage === "club") {
      if (state.currentUser) renderClubProfile();
      else openModal("authModal");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
