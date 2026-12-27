# Play ProBiz — Varlık-İlişki (ER) Diyagramı

> Görsel (PNG) hâli: [`database/er-diagram.png`](../database/er-diagram.png). Aşağıdaki Mermaid kodundan üretilmiştir; GitHub bu kodu sayfada da çizer.

Kaynak: `database/01_schema.sql` (İstem 10), `database/09_bardak_siparisleri.sql` (İstem 37) ve `database/10_crm_zeka.sql` (İstem 39), `database/11_eposta.sql` (İstem 40), `database/12_uyeler.sql` (İstem 41). GitHub bu diyagramı otomatik olarak çizer.

```mermaid
erDiagram
    customers ||--o{ reservations : "yapar"
    customers ||--o{ orders : "verir"
    customers ||--o{ tickets : "açar"
    customers ||--o{ interactions : "temas"
    customers ||--o{ consents : "izin geçmişi"
    customers ||--o{ campaign_events : "kampanya olayı"
    customers ||--o{ mug_orders : "bardak siparişi"
    reservations |o--o{ orders : "masada açılan sipariş"
    campaigns |o--o{ orders : "kampanyalı sipariş"
    campaigns ||--o{ campaign_events : "olaylar"
    orders ||--|{ order_items : "kalemler"
    products ||--o{ order_items : "satılan ürün"
    orders |o--o{ tickets : "ilgili sipariş"
    tickets ||--o{ ticket_activities : "işlem geçmişi"

    customers {
        uuid id PK
        text code "MUS-000001"
        text full_name
        text email "tekil"
        text phone
        text customer_type "bireysel | topluluk"
        text acquisition_channel
        bool is_synthetic
        timestamptz created_at
    }
    products {
        uuid id PK
        text slug "tekil"
        text name
        text category "konsept-tatli | sicak-icecek | soguk-icecek | magaza"
        int current_price_kurus
        text game_pairing
        bool active
    }
    games {
        uuid id PK
        text slug "tekil"
        text name
        int min_players
        int max_players
        text_array categories
        text duration_label
    }
    campaigns {
        uuid id PK
        text code "KMP-001"
        text name
        date start_date
        date end_date
        text channel
        int discount_pct
        int budget_kurus
        bool is_synthetic
    }
    reservations {
        uuid id PK
        text code "RZV-000001"
        uuid customer_id FK
        text reservation_type "masa | etkinlik"
        timestamptz reservation_at
        int party_size
        text preferred_game
        text masa "S4 | S1+S2"
        text status "beklemede | onaylandi | geldi | gelmedi | iptal"
        text channel
        bool is_synthetic
    }
    orders {
        uuid id PK
        text code "SIP-000001"
        uuid customer_id FK
        uuid reservation_id FK
        uuid campaign_id FK
        timestamptz order_at
        text status "acik | tamamlandi | iptal | iade"
        text channel "masa | gel-al | etkinlik | magaza"
        bool is_synthetic
    }
    order_items {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        int quantity
        int unit_price_at_sale_kurus
        int discount_kurus
    }
    tickets {
        uuid id PK
        text code "TLP-000001"
        uuid customer_id FK
        uuid related_order_id FK
        text ticket_type "soru | talep | oneri | sikayet | tesekkur | is-birligi"
        text message
        text priority "dusuk | orta | yuksek"
        text status "yeni | islemde | cozuldu | kapandi"
        text assignee
        timestamptz resolved_at
    }
    ticket_activities {
        uuid id PK
        uuid ticket_id FK
        timestamptz at
        text activity_type
        text from_value
        text to_value
        text note
    }
    interactions {
        uuid id PK
        uuid customer_id FK
        timestamptz interaction_at
        text channel
        text interaction_type
        text notes
    }
    campaign_events {
        uuid id PK
        uuid campaign_id FK
        uuid customer_id FK
        timestamptz event_at
        text event_type "hedeflendi | gonderildi | acildi | tiklandi | izinden-cikti"
    }
    consents {
        uuid id PK
        uuid customer_id FK
        text channel "e-posta | sms | whatsapp | telefon"
        text status "izinli | reddetti | geri-cekti"
        text recorded_via
        timestamptz recorded_at
    }
    mug_orders {
        uuid id PK
        text code "BRD-000001"
        uuid customer_id FK
        text track_token "gizli, CRM'e kapalı"
        text universe
        text cup_color
        text design_image
        text status "alindi | hazirlandi | hazirlanamadi | iptal"
        text status_note
        timestamptz status_changed_at
        bool is_synthetic
    }
    outbound_emails {
        uuid id PK
        text record_code "RZV | TLP | BRD kodu"
        text kind "durum | yanit"
        text status_key
        text to_email
        text subject
        text body
        text actor
        timestamptz sent_at
    }
    crm_admins {
        uuid user_id PK "auth.users"
        text full_name
        text role "yonetici | personel"
    }
```

`outbound_emails`, kaydı koduyla (`RZV-…`, `TLP-…`, `BRD-…`) gösterir; üç farklı tabloya işaret edebildiği için yabancı anahtarı yoktur.

`members` (Club üyeleri: `member_code`, `full_name`, `email`, `nickname`, `favorite_game`, `card_theme`, `bio`, `avatar`, `points`) bağımsız bir tablodur; diyagramda çizilmemiştir. Üyenin e-postası doğrulanmadığı için `customers` tablosuna yabancı anahtarla bağlanmaz.

`crm_admins` tablosu Supabase Authentication'daki `auth.users` tablosuna bağlıdır. İş verisiyle ilişkisi yoktur; yalnızca CRM erişimini belirler.

## Hesaplanan görünümler

| Görünüm | Kaynak tablolar | Kullanım |
|---|---|---|
| `v_order_totals` | orders + order_items | Sipariş tutarları, ciro KPI'ları |
| `v_current_consents` | consents | Kampanya hedeflemesinde geçerli izin |
| `v_customer_metrics` | customers + v_order_totals + reservations | RFM, 360° müşteri profili |
| `v_customer_rfm` | v_customer_metrics | RFM puanı ve segment (İstem 12) |
| `v_customer_list` | customers + v_customer_metrics + v_customer_rfm + v_current_consents | CRM müşteri listesi (İstem 12) |
| `v_campaign_stats` | campaigns + campaign_events + orders | Kampanya hunisi ve dönüşüm (İstem 12) |
| `v_reservation_list`, `v_ticket_list` | reservations / tickets + customers (+ orders) | CRM listeleri (İstem 13) |
| `v_mug_order_list` | mug_orders + customers | CRM bardak siparişleri (İstem 37) |
| `v_rfm_summary`, `v_rfm_grid` | v_customer_rfm | Analitik sayfası (İstem 14) |
| `v_campaign_targets` | campaign_events + customers + v_customer_rfm | Kampanya hedef kitlesi (İstem 14) |

## Analiz fonksiyonları (İstem 12–14)

`crm_dashboard(başlangıç, bitiş)`, `crm_cohort(ay)`, `crm_campaign_audience(segment, kanal)`, `crm_create_campaign(payload)` , `crm_customer_360(kod)`, `crm_ozet()`, `crm_gunluk(gün)`, `crm_arama_listesi(adet)`, `crm_sepet(gün, adet)`, `crm_kanal()` ve `crm_sentetik_guncelle(gün)` yalnızca CRM yöneticisi tarafından çağrılabilir. Tanımlar: [`kpi-tanimlari.md`](kpi-tanimlari.md).

