# Crumb & Co. — Homepage Information Architecture & Wireframe

Status: Frontend implementasyon kaynağı  
Kod kapsamı: Bu belge JSX, CSS veya Tailwind uygulaması içermez.  
Dayanak: `AGENTS.md`, `DESIGN_RESEARCH.md`, `DESIGN.md`

## 1. Homepage objective

Crumb & Co. ana sayfası, ziyaretçinin üç sorusunu hızlı ve güvenilir biçimde yanıtlamalıdır:

1. **Burası nasıl bir marka?** — Eyüp'te, sıcak ve editoryal karakterli bir Patisserie & Cafe.
2. **Ne sunuyor?** — Pastane seçkisi, pasta atölyesi, İstanbul içi ücretli teslimat ve kredi kartı ile ödeme.
3. **Nasıl iletişim kurarım?** — Gerçek bilgiler eklendiğinde WhatsApp ve Instagram; şimdilik açık placeholder durumu.

Sayfa bir e-ticaret kataloğu gibi değil, ürünleri keşfetmeye ve marka karakterini anlamaya yarayan görsel bir vitrin olarak çalışır. Dönüşüm hedefi doğrudan satın alma değil, sipariş/iletişim niyetidir.

## 2. Content truth model

### Known — gerçek içerik

| Alan | Değer |
|---|---|
| Marka | Crumb & Co. |
| Alt marka | Patisserie & Cafe |
| Konum | Eyüp / İstanbul |
| İşletme türü | Pastane |
| Üretim bağlamı | Pasta Atölyesi |
| Teslimat | İstanbul içi ücretli teslimat |
| Ödeme | Kredi kartı ile ödeme |

### Unknown — placeholder olarak kalacak

| Alan | Görünür placeholder / davranış |
|---|---|
| Telefon / WhatsApp | `İletişim numarası eklenecek.`; aktif `wa.me` linki yok. |
| Açık adres | `Detaylı adres bilgisi yakında eklenecek.` |
| Çalışma saatleri | Arayüzde satır açılmaz; veri gelene kadar tamamen atlanır. |
| Instagram URL | `Instagram bağlantısı eklenecek.`; sahte link yok. |
| Ürün isimleri | `İmza Ürün 01–03`; final isim gibi sunulmaz. |
| Ürün fiyatları | Hiç gösterilmez. |
| Menü kategorileri | Demo/draft veri olarak işaretlenir; final taksonomi değildir. |
| Marka geçmişi | Kuruluş yılı, aile/şef geçmişi ve gelenek iddiası yok. |
| Sayılar ve başarılar | Müşteri sayısı, ödül, sertifika veya basın iddiası yok. |

### Copy principle

Copy kısa, konuşma diline yakın ve kendinden emin olmalıdır. Bir cümlenin doğrulanabilir bilgi mi, marka tonu mu, placeholder mı olduğu içerik verisinde açıkça ayrılır.

## 3. Final section order

1. `SiteHeader` — kompakt masthead ve navigasyon
2. `EditorialHero` — marka algısı, güçlü ürün görseli ve doğrulanmış metadata
3. `SignatureFolio` — üç placeholder imza ürün için asimetrik görsel sunum
4. `CategoryIndex` — draft kategori yönlerini editoryal indeks olarak gösterme
5. `BrandStatement` — Crumb & Co. kimliğini kısa ve gerçek bilgilerle kurma
6. `AtelierFeature` — Pasta Atölyesi'ni üretim/hazırlık bağlamında anlatma
7. `EditorialGallery` — ürün, atölye ve cafe atmosferini değişken oranlarla birleştirme
8. `LocationLedger` — Eyüp ve doğrulanmış servis bilgilerini sade kayıt düzeninde sunma
9. `ContactClose` — sipariş/iletişim için sakin ve güçlü kapanış
10. `SiteFooter` — wordmark, kısa navigasyon ve doğrulanmış marka bilgileri

Akışta ayrı bir “özellikler”, “istatistikler”, “yorumlar” veya “ödüller” bölümü yoktur. Bu sayede bölüm sayısı artmaz ve doğrulanmamış veri üretilmez.

## 4. Page-level rhythm

| Bölüm | Ritmik rol | Baskın öğe | Yoğunluk |
|---|---|---|---|
| Header + Hero | Immersive opening | Masthead + büyük ürün fotoğrafı | Orta/yüksek |
| Signature | Product-led | Bir büyük ürün + iki detay | Yüksek |
| Categories | Structured editorial | Numaralı kategori indeksi | Orta |
| Story | Intimate pause | Kısa büyük serif metin | Düşük/orta |
| Atelier | Image-led craft | Hazırlık fotoğrafı | Orta/yüksek |
| Gallery | Visual crescendo | Değişken oranlı görsel akış | Yüksek |
| Location | Information-led | Tipografik bilgi kayıtları | Orta |
| Contact | Minimal closing | Tek mesaj + iki eylem | Düşük |
| Footer | Quiet utility | Wordmark + kısa linkler | Düşük |

Ardışık iki bölüm aynı başlık, grid veya görsel oranını kullanmaz.

## 5. Desktop wireframe — 1440/1920

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ EYÜP / İSTANBUL          CRUMB & CO. / PATISSERIE & CAFE          SİPARİŞ   │
├──────────────────────────────────────────────────────────────────────────────┤
│ ANA SAYFA      ÜRÜNLER      HAKKIMIZDA      GALERİ      İLETİŞİM             │
├──────────────────────────────────────────────────────────────────────────────┤
│ PASTANEDEN ÇIKAN                                                           │
│ GÜZEL ŞEYLER.                         [small editorial note]                 │
│                                                                              │
│ ┌──────────────────────────── HERO IMAGE 16:10 ────────────────────────────┐ │
│ │        large pastry / cake / tart, warm editorial light                 │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│ EYÜP / İSTANBUL │ İSTANBUL İÇİ ÜCRETLİ TESLİMAT │ KREDİ KARTI │ CTA       │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────── SIGNATURE FOLIO ─────────────────────────────────┐
│ 01 + heading      ┌────────────── 4:5 PRIMARY ──────────────┐  ┌── 1:1 ──┐ │
│ short placeholder│                                        │  └─────────┘ │
│                   │                                        │  ┌── 3:2 ──┐ │
│                   └────────────────────────────────────────┘  └─────────┘ │
│ ─────────────────────────────────────────────────────────────────────────── │
│ 02 record / detail                                       03 record / detail │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────── CATEGORY INDEX ──────────────────────────────────┐
│ 01 PASTALAR                 02 TATLILAR              [portrait image]        │
│ ─────────────────────────────────────────────────────────────────────────── │
│ [wide image]               03 ÖZEL GÜNLER          04 GÜNLÜK SEÇKİ          │
│                                                     05 ATÖLYE                │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────── BRAND STATEMENT ─────────────────────────────────┐
│ CRUMB & CO.                 “Pastane vitrini, atölye düzeni.”                │
│ short factual copy                                   [small portrait 4:5]    │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────── ATELIER FEATURE ─────────────────────────────────┐
│ ┌──────────────────────── 3:2 PREPARATION IMAGE ────────────────────────┐    │
│ └────────────────────────────────────────────────────────────────────────┘    │
│ [1:1 detail]            PASTA ATÖLYESİ / text / editorial link               │
└──────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────── EDITORIAL GALLERY ─────────────────────────────────┐
│ [4:5 product]     [1:1 detail]                 [3:2 coffee + dessert]         │
│                   [4:5 workshop]   [1:1 texture]          [3:4 display]       │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────── LOCATION LEDGER ─────────────────────────────────┐
│ EYÜP / İSTANBUL                 TESLİMAT / ÖDEME / ADRES / İLETİŞİM          │
│ oversized serif location        ruled editorial information rows             │
└──────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────── CONTACT CLOSE ─────────────────────────────────┐
│ BİR PASTA İÇİN KONUŞALIM.                    WHATSAPP*     INSTAGRAM*         │
│ * gerçek bağlantılar eklendiğinde aktif                                         │
└──────────────────────────────────────────────────────────────────────────────┘
┌────────────────────────────────── FOOTER ─────────────────────────────────────┐
│ CRUMB & CO. / PATISSERIE & CAFE       short links       EYÜP / İSTANBUL      │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 6. Mobile wireframe — 375/430

```text
┌──────────────────────────────┐
│ CRUMB & CO.           MENÜ   │
│ PATISSERIE & CAFE             │
├──────────────────────────────┤
│ EYÜP / İSTANBUL              │
│ Pastaneden çıkan             │
│ güzel şeyler.                │
│ ┌──────────────────────────┐ │
│ │       HERO 4:5           │ │
│ └──────────────────────────┘ │
│ teslimat / ödeme             │
│ [Sipariş için iletişim]      │
├──────────────────────────────┤
│ İMZA SEÇKİSİ                 │
│ ┌──────── PRIMARY 4:5 ─────┐ │
│ └──────────────────────────┘ │
│ 01 İmza Ürün 01             │
│ ┌────────┐  ┌─────────────┐ │
│ │  1:1   │  │     3:2     │ │
│ └────────┘  └─────────────┘ │
│ 02 record                    │
│ 03 record                    │
├──────────────────────────────┤
│ KATEGORİ İNDEKSİ             │
│ 01 Pastalar          →       │
│ 02 Tatlılar          →       │
│ [category image 4:5]         │
│ 03 Özel Günler       →       │
│ 04 Günlük Seçki      →       │
│ 05 Atölye            →       │
├──────────────────────────────┤
│ STORY text                   │
│ [portrait 3:4]               │
├──────────────────────────────┤
│ ATELIER text                 │
│ [preparation 4:5]            │
│ [detail 1:1]                 │
├──────────────────────────────┤
│ GALLERY: 4:5 / 1:1 / 4:5    │
│ alternating, no 3x2 grid     │
├──────────────────────────────┤
│ EYÜP / İSTANBUL              │
│ ruled information rows       │
├──────────────────────────────┤
│ Bir pasta için konuşalım.    │
│ [WhatsApp*]  [Instagram*]    │
├──────────────────────────────┤
│ WORDMARK / LINKS / LOCATION  │
└──────────────────────────────┘
```

## 7. Section blueprints

### 7.1 SiteHeader — compact editorial masthead

1. **Amaç:** Marka adını ilk anda kurmak, sayfa içi bölümlere erişim vermek ve sipariş niyetini görünür tutmak.
2. **Content:** Wordmark `CRUMB & CO.` + `PATISSERIE & CAFE`; Ana Sayfa, Ürünler, Hakkımızda, Galeri, İletişim; kısa CTA `Sipariş / İletişim`.
3. **Desktop layout:** İki ince yatay kural arasında iki satırlı masthead. Üst satırda solda `EYÜP / İSTANBUL`, merkezde wordmark, sağda CTA; alt satırda 5 link eşit olmayan fakat dengeli aralıkla. Toplam hedef yükseklik 112–132 px.
4. **Tablet layout:** 768–1023 px'de wordmark solda; nav 3 temel link + menu trigger'a sadeleşebilir. CTA menü içinde de erişilebilir.
5. **Mobile layout:** 72–84 px yüksekliğinde wordmark + `Menü` düğmesi. Alt marka satırı wordmark altında. Açılır panel kağıt zeminli, tam genişlik ve içerik yüksekliğinde; tam ekran teatral overlay yok.
6. **Imagery:** Header'da görsel yok. Gerçek yuvarlak logo dosyası geldiğinde header'a zorunlu eklenmez.
7. **Spacing:** Desktop yatay gutter grid ile aynı; dikey 18–24 px. Mobil yatay 16–20 px.
8. **Background:** `--paper`; rule `--border`; text `--text-primary`.
9. **Interaction:** Anchor navigation; aktif/hover durumda alt çizgi veya accent metin. Menu trigger en az 44×44 px, `aria-expanded` ve odak yönetimi.
10. **Section transition:** Alt rule doğrudan hero'nun editorial label satırına bağlanır; gölge kullanılmaz.

### 7.2 EditorialHero — “Pastaneden çıkan güzel şeyler.”

1. **Amaç:** Crumb & Co.'nun sıcak, premium ve ürün odaklı karakterini ilk ekran içinde göstermek; konum ve hizmetleri gizlemeden iletişim aksiyonuna bağlamak.
2. **Content:** Eyebrow `EYÜP / İSTANBUL`; H1 `Pastaneden çıkan güzel şeyler.`; destek `Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi.`; primary CTA `Sipariş için iletişime geç`; secondary anchor `İmza seçkisine bak`; metadata: `İstanbul içi ücretli teslimat`, `Kredi kartı ile ödeme`.
3. **Desktop layout:** H1 grid'in 9–10 kolonunu kullanır; sağ üstte kısa destek metni 2–3 kolon. Altında 16:10 geniş hero görseli. Görselden sonra 4 hücreli rule-based metadata satırı: konum, teslimat, ödeme, CTA. Standart split hero yok.
4. **Tablet layout:** H1 8 kolon boyunca; destek metni başlığın altında. Görsel 3:2 veya 16:10. Metadata 2×2 rule grid'e dönüşür.
5. **Mobile layout:** Wordmark/header → eyebrow → H1 → kısa destek → 4:5 görsel → iki bilgi satırı → primary CTA → text link. Metin fotoğraf üzerine bindirilmez. İlk 844 px'de H1, görselin anlamlı bölümü ve CTA görünür.
6. **Imagery:** Tek güçlü ürün: tart, pasta veya croissant close-up; sıcak doğal ışık; ürün merkezli, prop kalabalığı yok. Desktop ve mobile için ayrı crop/object-position tanımı.
7. **Spacing:** Header sonrası 32–56 px; H1–görsel 28–48 px; görsel–metadata 0 px (rule ile bağlı); bölüm altı 96–128 px desktop, 64–80 px mobile. `100vh` yok.
8. **Background:** `--background`; metadata satırı `--paper` veya aynı zemin üzerinde rule.
9. **Interaction:** CTA gerçek kanal eklenene kadar link gibi davranmaz; görünür `yakında aktif`/placeholder durumu ve `aria-disabled`. Secondary anchor Signature bölümüne yumuşak olmayan normal/erişilebilir scroll.
10. **Section transition:** Son metadata rule'u Signature bölümünün üst sınırına bağlanır; zemin tonu değişmeden görsel ölçek değişimiyle ritim kurulur.

### 7.3 SignatureFolio — asymmetrical product showcase

1. **Amaç:** Ürün fotoğrafını sayfanın başrolü yapmak ve gerçek menü gelmeden demo içeriğin statüsünü dürüstçe göstermek.
2. **Content:** Label `İMZA SEÇKİSİ`; H2 `Seçkinin başrolü ürünlerde.`; `İmza Ürün 01`, `02`, `03`; her biri için `[Ürün adı ve kısa açıklaması doğrulanacak]`; fiyat yok.
3. **Desktop layout:** 12 kolonda primary ürün 7 kolon genişlikte 4:5. Sağ tarafta üstte 1:1 doku detayı, altta 3:2 kesit görseli. Ürün 01 kaydı primary görselin sol/alt rule satırında; 02 ve 03 iki ayrı editoryal kayıt olarak 5 kolonluk alanda. Eşit kart yok.
4. **Tablet layout:** Primary 5 kolon, detay alanı 3 kolon. Ürün kayıtları iki sütunlu alt satıra geçer. Görsellerin kendi oranı korunur.
5. **Mobile layout:** Primary görsel tam genişlik 4:5; hemen altında 01 kaydı. İki detay görseli 2 kolonlu kısa satır veya 375 px'de ardışık. 02 ve 03 çizgilerle ayrılan doğal akış kayıtlarıdır; carousel yok.
6. **Imagery:** Primary tam ürün/servis anı; detail 1 katman/krema/çikolata; detail 2 kesilmiş ürün veya dekorasyon. Aynı ürünün üç anlamsız kopyası değil, birbirini tamamlayan görüşler.
7. **Spacing:** Üst 112–144 px, alt 104–136 px desktop; mobil üst/alt 72–88 px. Başlık ile spread 40–64 px.
8. **Background:** `--paper`; görsel caption çizgileri `--border`; küçük product number `--accent`.
9. **Interaction:** Hover/focus'ta görsel crop içinde en fazla 1.02 scale, product number accent ve descriptor reveal. Ürün detail sayfası yoksa kart tıklanabilir yapılmaz.
10. **Section transition:** Son product record rule'undan sonra zemin `--background-secondary`ye geçerek görsel yoğunluktan yapısal kategori indeksine sakinleşir.

### 7.4 CategoryIndex — draft editorial menu index

1. **Amaç:** Ziyaretçinin potansiyel ürün alanlarını hızlı taramasını sağlamak; kategorilerin henüz doğrulanmadığını veri katmanında açık tutmak.
2. **Content:** Draft labels: `Pastalar`, `Tatlılar`, `Özel Günler`, `Günlük Seçki`, `Atölye`. Üst not: `[Kategori yapısı gerçek menü ile güncellenecek]` yalnızca demo/preview modunda görünür.
3. **Desktop layout:** İki görsel anı ile beş numaralı kayıt. Sol blokta 01–02 + 3:4 görsel; orta geniş 3:2 görsel; sağ blokta 03–05. Her satır ince divider, numara, kategori adı ve küçük yön oku içerir. Eşit card yok.
4. **Tablet layout:** 8 kolonda kategori kayıtları 5 kolon, tek 3 kolon portrait görsel; ikinci görsel alt satıra tam genişlik geçer.
5. **Mobile layout:** 01–05 tam genişlik editoryal liste. İlk iki kayıttan sonra 4:5 görsel, kalan üç kayıt sonra. Küçük yan yana kart veya yatay scroll yok.
6. **Imagery:** Bir vitrin/ürün grubu 3:4; bir pasta/dessert close-up 3:2. Görseller herhangi bir draft kategorinin gerçek ürün garantisi gibi caption'lanmaz.
7. **Spacing:** Üst/alt 88–120 px desktop; 64–80 px mobile. Kategori satırları 20–28 px dikey padding.
8. **Background:** `--background-secondary`; kayıt hover'ında yalnızca `--surface` veya text accent, tüm satır yuvarlak kutuya dönüşmez.
9. **Interaction:** Gerçek kategori sayfaları oluşana kadar kayıtlar button/link değildir. Implementasyonda draft status veriden gelir; sahte `href="#"` yok.
10. **Section transition:** Alt rule'dan sonra Story `--background` üzerine geçer; kategori yoğunluğu büyük, sakin serif statement ile kesilir.

### 7.5 BrandStatement — “Pastane vitrini, atölye düzeni.”

1. **Amaç:** Marka karakterini uydurma tarihçe olmadan; pastane, Patisserie & Cafe ve Pasta Atölyesi kimlikleri üzerinden anlatmak.
2. **Content:** Label `CRUMB & CO.`; H2 `Pastane vitrini, atölye düzeni.`; body `Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi kimliğiyle çalışıyor. Ürün, hazırlık ve sunum aynı bütünün parçaları.`; quiet link `Crumb & Co.'yu tanı` ancak Hakkımızda sayfası oluştuğunda aktif.
3. **Desktop layout:** 12 kolon; küçük marka label/copy 3 kolon solda, büyük serif statement 6 kolon merkez/sağda, 4:5 küçük mekân/ürün detayı 3 kolon kenarda. Signature spread'i tekrar etmeyen metin ağırlıklı kompozisyon.
4. **Tablet layout:** Statement 5 kolon, body 3 kolon; görsel aşağıda 4 kolon genişlikte asimetrik hizalanır.
5. **Mobile layout:** Label → statement → body → 3:4 görsel. Görsel metnin arasına girmeden kapanışta.
6. **Imagery:** Gerçek vitrin, ambalaj, tezgâh veya marka detay fotoğrafı. Gerçek mekân yoksa bu görsel slotu kaldırılır; stock interior kullanılmaz.
7. **Spacing:** Üst/alt 104–144 px desktop; 72–88 px mobile. Metinler arası 20–32 px.
8. **Background:** `--background`; text `--text-primary`; body `--text-secondary`.
9. **Interaction:** Bu bölüm temelde statik. Quiet link varsa underline motion 180–220 ms; link hedefi yoksa hiç render edilmez.
10. **Section transition:** Görselin alt kenarı Atelier'nin koyu veya tonal bandına yaklaşır; sectionlar üst üste binmez, 1 px rule ile net geçer.

### 7.6 AtelierFeature — craft in progress

1. **Amaç:** “Pasta Atölyesi” ifadesini eğitim/kurs olarak değil, ürün hazırlığı ve el işçiliği bağlamında somutlaştırmak.
2. **Content:** Label `PASTA ATÖLYESİ`; H2 `Son dokunuş, tezgahta.`; body `Krema uygulamasından pasta dekorasyonuna, bu alan Crumb & Co.'nun hazırlık sürecine ayrılır.`; editorial link `Pasta siparişi için iletişime geç` placeholder durumda.
3. **Desktop layout:** Üstte 9–10 kolon genişliğinde 3:2 hazırlık görseli, sağ/alt tarafta 2–3 kolon metin. Alt satırda sol 1:1 detay görseli; metin bu küçük görselin karşısında. Story'deki portrait + statement düzenini tekrar etmez.
4. **Tablet layout:** 3:2 ana görsel tam 8 kolon; altında 3 kolon detail + 5 kolon text.
5. **Mobile layout:** Label/H2 → 4:5 yeniden kadrajlanmış hazırlık görseli → body/link → 1:1 detay. Atölye metni görsel overlay değildir.
6. **Imagery:** Piping cream, pasta süsleme, katman hazırlığı, el ve gereç detayı. Yüz göstermek zorunlu değil; eller doğal ve gerçek çalışma anında.
7. **Spacing:** Üst 96–128 px, alt 112–144 px desktop; mobil 72–88 px. Ana görsel ile alt satır 24–40 px.
8. **Background:** `--dark-surface` yalnızca ana görsel/text bandında kontrollü kullanılabilir; text `--paper`. Alternatif olarak `--paper` + koyu caption bandı. Sayfanın tamamına siyah luxury hissi yayılmaz.
9. **Interaction:** Viewport'a girişte yumuşak image mask reveal; hover zorunlu değil. Reduced motion'da görsel doğrudan görünür.
10. **Section transition:** Koyu bandın ardından Gallery tekrar `--background`a açılır; tonal kontrast görsel doruğa geçişi işaretler.

### 7.7 EditorialGallery — visual crescendo

1. **Amaç:** Ürün, atölye ve cafe atmosferini klasik Instagram grid'i olmadan zengin bir editoryal akışta göstermek.
2. **Content:** Label `TEZGAHTAN NOTLAR`; H2 `Yakından bakınca.`; 6–7 görsel; caption yalnızca bilgi taşıyorsa. Instagram linki gerçek URL geldiğinde `Instagram'da Crumb & Co.`.
3. **Desktop layout:** 12 kolon, iki ritmik satır. Satır 1: 4:5 ürün 4 kolon, 1:1 detay 3 kolon, 3:2 kahve+tatlı 5 kolon. Satır 2: 4:5 atölye 3 kolon, 1:1 doku 3 kolon, 3:4 vitrin/mekân 4 kolon; kalan alan başlık/caption için. Kenarlar bilinçli fakat dead-space yaratmayacak şekilde kırılır.
4. **Tablet layout:** 8 kolon; 4:5 + 1:1 yan yana, geniş 3:2 alt satır; diğerleri 3+5 veya tam genişlik.
5. **Mobile layout:** Büyük 4:5 → iki 1:1 görsel → 4:5 → geniş 3:2 şeklinde değişen akış. Altı eşit kare ve 3×2 grid yok. Görseller arasında 12–16 px.
6. **Imagery:** Ürün close-up, pasta detayı, atölye, kahve+tatlı, vitrin, gerçek mekân ve cream/chocolate/fruit texture. Aynı sahneden seri tekrar yok.
7. **Spacing:** Üst 112–144 px, alt 104–136 px desktop; mobil 72–88 px. Başlık ile ilk görsel 32–48 px.
8. **Background:** `--background`; bazı caption yüzeyleri `--paper`; görsel çevresinde shadow veya rounded card yok.
9. **Interaction:** Görseller link değilse zoom cursor yok. Gerçek galeri route'u gelirse keyboard-focus ile caption; hover'da 1.01–1.02 crop. Otomatik carousel/marquee yok.
10. **Section transition:** Son yatay görsel, Location'ın üst rule'una yaklaşır; görsel yoğunluk bir anda değil, caption ve boşlukla bilgi alanına sakinleşir.

### 7.8 LocationLedger — verified place and service facts

1. **Amaç:** Eyüp konumunu ve doğrulanmış hizmet bilgilerini sade, güvenilir ve taranabilir biçimde göstermek.
2. **Content:** H2 `Eyüp / İstanbul`; `İstanbul içi ücretli teslimat`; `Kredi kartı ile ödeme`; adres placeholder; Instagram placeholder; telefon/WhatsApp placeholder. Çalışma saatleri gösterilmez.
3. **Desktop layout:** Sol 5 kolonda büyük serif location; sağ 7 kolonda ledger satırları. Her satır label + değer olarak 1 px kurallarla ayrılır. Kart veya ikon kutusu yok.
4. **Tablet layout:** Location başlığı üst 8 kolon; kayıtlar altında iki sütun. Placeholder alanları görsel olarak ikincil.
5. **Mobile layout:** H2 tam genişlik; tüm kayıtlar tek kolon rule listesi. Label üstte, value altında. CTA'lar ayrı Contact bölümünde kalır.
6. **Imagery:** Gerçek Eyüp/mağaza fotoğrafı doğrulanmadığı sürece yok. Harita, sahte pin veya stock İstanbul görüntüsü kullanılmaz.
7. **Spacing:** Üst/alt 96–128 px desktop; 72–88 px mobile. Ledger satırları 20–28 px.
8. **Background:** `--background-secondary`; rule `--border`; location başlığı `--text-primary`.
9. **Interaction:** Placeholder değerler tıklanamaz ve sahte link görünmez. Gerçek adres gelince directions link; gerçek telefon gelince tel/WhatsApp eylemleri eklenir.
10. **Section transition:** Alt rule doğrudan koyu ContactClose'a bağlanır; location'ın son satırı ile CTA arasında 64–96 px kontrollü nefes.

### 7.9 ContactClose — quiet conversion

1. **Amaç:** Sayfayı tek net iletişim niyetiyle kapatmak; ziyaretçiyi gerçek kanal eklendiğinde WhatsApp veya Instagram'a yönlendirmek.
2. **Content:** Label `SİPARİŞ / İLETİŞİM`; H2 `Bir pasta için konuşalım.`; body `Sipariş ve detaylar için bizimle iletişime geç.`; primary `WhatsApp ile iletişim`; secondary `Instagram`.
3. **Desktop layout:** 12 kolonda H2 7–8 kolon; body ve eylemler sağ/alt 4 kolon. Büyük marketing card değil, sayfa genişliğinde koyu editorial kapanış.
4. **Tablet layout:** H2 üstte; body + eylemler iki kolonlu alt satır.
5. **Mobile layout:** Label → H2 → body → full-width primary → text-style secondary. CTA'lar 44–48 px minimum yüksekliğinde.
6. **Imagery:** Varsayılan olarak yok; Gallery'nin ardından sakinleşme sağlar. Gelecekte kullanılacaksa yalnızca küçük gerçek ürün detayı ve H2'yi bastırmadan.
7. **Spacing:** Üst/alt 88–120 px desktop; mobil 64–80 px. H2 ile body 24–32 px; eylemler 24 px.
8. **Background:** `--dark-surface`; text `--paper`; accent yalnızca primary CTA veya küçük label çizgisi.
9. **Interaction:** Telefon ve Instagram URL'si gelene kadar kontroller `aria-disabled` ve açıklayıcı placeholder durumunda; sahte `href` yok. Hover/focus gerçek link eklendiğinde aktif.
10. **Section transition:** Footer aynı dark surface üzerinde 1 px sıcak açık rule ile ayrılır; keskin yeni kart yüzeyi oluşturulmaz.

### 7.10 SiteFooter — compact brand close

1. **Amaç:** Marka, kısa navigasyon, konum ve servis bilgisini tekrar ederek sayfayı düzenli kapatmak.
2. **Content:** Wordmark; Ana Sayfa, Ürünler, Hakkımızda, Galeri, İletişim; Eyüp / İstanbul; Instagram, WhatsApp placeholder; İstanbul içi ücretli teslimat; yasal/copyright metni gerçek yıl uygulama tarafından üretilebilir.
3. **Desktop layout:** 12 kolon; wordmark 5 kolon, iki kısa link grubu toplam 4 kolon, konum/servis 3 kolon. Beş kolonlu SaaS sitemap yok.
4. **Tablet layout:** Wordmark üst satır; navigasyon ve konum iki sütun alt satır.
5. **Mobile layout:** Wordmark → kısa nav listesi → konum/teslimat → sosyal placeholder. Linkler dokunma hedeflerine uygun, accordion yok.
6. **Imagery:** Gerçek yuvarlak logo dosyası varsa 48–72 px kontrollü mühür olarak kullanılabilir. Yoksa sahte monogram üretilmez.
7. **Spacing:** Desktop üst 56–72 px, alt 32–48 px; mobil üst 48–64 px, alt 28–36 px.
8. **Background:** `--dark-surface`; text primary `--paper`, secondary sıcak açık ton; rule `--border`ın koyu yüzey uyarlaması.
9. **Interaction:** Standard link focus states; placeholder sosyal/WhatsApp linkleri aktif render edilmez. `Ana Sayfa` current state semantik olarak belirtilir.
10. **Section transition:** Sayfanın doğal sonu. Ek dekoratif boş viewport, floating CTA veya post-footer banner yok.

## 8. Copy deck

### Hero

- Eyebrow: `EYÜP / İSTANBUL`
- H1: `Pastaneden çıkan güzel şeyler.`
- Supporting: `Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi.`
- Primary CTA: `Sipariş için iletişime geç`
- Secondary: `İmza seçkisine bak`

### Signature

- Label: `İMZA SEÇKİSİ`
- H2: `Seçkinin başrolü ürünlerde.`
- Product labels: `İmza Ürün 01`, `İmza Ürün 02`, `İmza Ürün 03`
- Placeholder: `[Ürün adı ve kısa açıklaması doğrulanacak]`

### Categories

- Label: `SEÇKİ`
- H2: `Neye bakmak istersiniz?`
- Demo labels: `Pastalar`, `Tatlılar`, `Özel Günler`, `Günlük Seçki`, `Atölye`

### Brand

- Label: `CRUMB & CO.`
- H2: `Pastane vitrini, atölye düzeni.`
- Body: `Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi kimliğiyle çalışıyor. Ürün, hazırlık ve sunum aynı bütünün parçaları.`

### Atelier

- Label: `PASTA ATÖLYESİ`
- H2: `Son dokunuş, tezgahta.`
- Body: `Krema uygulamasından pasta dekorasyonuna, bu alan Crumb & Co.'nun hazırlık sürecine ayrılır.`

### Gallery

- Label: `TEZGAHTAN NOTLAR`
- H2: `Yakından bakınca.`

### Location

- H2: `Eyüp / İstanbul`
- Address placeholder: `Detaylı adres bilgisi yakında eklenecek.`
- Contact placeholder: `İletişim numarası eklenecek.`
- Instagram placeholder: `Instagram bağlantısı eklenecek.`

### Contact close

- Label: `SİPARİŞ / İLETİŞİM`
- H2: `Bir pasta için konuşalım.`
- Body: `Sipariş ve detaylar için bizimle iletişime geç.`
- Primary: `WhatsApp ile iletişim`
- Secondary: `Instagram`

## 9. Responsive master rules

### 375 px

- 4 kolon, 16 px gutter, 12 px gap.
- H1 en fazla 3 satır; ürün görseli 4:5.
- Signature detayları gerekirse tek kolon; hiçbir öğe 160 px'in altına sıkıştırılmaz.
- Category ve Location listeleri tek kolon.
- Gallery sırası 4:5 → iki 1:1 → 4:5 → 3:2.

### 430 px

- 20 px gutter; detay görselleri 2 kolon olabilir.
- CTA primary full width olmak zorunda değil fakat 44 px touch hedefi korunur.
- Mobile menu aynı bilgi sırasını korur.

### 768 px

- 8 kolon, 32–48 px gutter.
- Hero metadata 2×2; signature 5+3 kolon.
- Category tek görsel + liste; Gallery 2 kolon varyasyonları.

### 1024 px

- 12 kolon, 48–64 px gutter.
- Desktop masthead ve asimetrik kompozisyonların kontrollü başlangıcı.
- Büyük overlap ancak content collision testini geçerse.

### 1440 px

- Ana tasarım referans boyutu; 72–88 px gutter.
- Hero H1, görsel ve metadata ilk 900–1000 px içinde anlamlı bir bütün oluşturur.
- İçerik 1200 px'lik küçük adaya kapanmaz.

### 1920 px

- 96 px gutter, yaklaşık 1728 px aktif grid.
- Metin kolonları `ch` sınırını korur; görseller genişler.
- Section padding büyüse bile viewport başına içerik yoğunluğu korunur; dead-space yok.

## 10. Interaction and motion map

| Alan | Davranış | Süre | Reduced motion |
|---|---|---:|---|
| Header links | underline/color | 180–220 ms | Aynı, anlık olabilir |
| Mobile menu | opacity + 8 px translate | 220–300 ms | Translate kaldırılır |
| Hero typography | opacity + 10 px rise | 420–520 ms | Doğrudan görünür |
| Hero image | clip reveal | 550–700 ms | Doğrudan görünür |
| Signature image | mask reveal, hover max 1.02 | 450–650 ms | Scale/reveal yok |
| Category row | text/accent + arrow 4 px | 180–240 ms | Arrow hareketi yok |
| Gallery | küçük stagger 60–80 ms | 450–600 ms | Hepsi doğrudan görünür |
| CTA | color/border | 180–220 ms | Aynı, anlık olabilir |

Scroll-jacking, bounce, otomatik marquee, ağır parallax ve büyük page transition kullanılmaz.

## 11. Semantic and accessibility plan

- Tek `h1`: Hero başlığı.
- Her ana bölüm `section` + görünür `h2` veya erişilebilir isim.
- Header `header`, nav `nav`, footer `footer`; Location bilgileri `address` ancak gerçek iletişim/adres verisi geldiğinde.
- Placeholder kontroller sahte link olmaz. `aria-disabled` kullanılıyorsa nedenini anlatan yardımcı metin görünür/erişilebilir olmalıdır.
- Mobile menu açıldığında focus menüye taşınır, Escape ile kapanır ve focus trigger'a döner.
- Image alt text gerçek görüntüye göre yazılır; asset gelmeden final alt text üretilmez.
- Hover ile açılan bilgi focus ve touch ile de görünür.
- İnce border tek başına durum taşımaz; text/shape değişimi eşlik eder.

## 12. Content/data architecture

Frontend aşamasında veri iki katmana ayrılmalıdır:

### `src/data/site.ts`

- marka adı ve alt ifade
- doğrulanmış konum
- teslimat ve ödeme bilgisi
- navigation labels/anchors
- contact fields ve `status: "placeholder" | "verified"`
- sosyal linkler ve status

### `src/data/homepage.ts`

- hero copy
- signature placeholder records
- draft categories ve `isDraft: true`
- brand/craft copy
- gallery asset metadata
- section order/config yalnızca gerçekten gerekiyorsa

Bir alan doğrulanmadan `verified` olamaz. Component içinde telefon, fiyat veya ürün adı hard-code edilmez.

## 13. Component architecture

Önerilen component sınırları:

```text
src/
  components/
    common/
      Wordmark
      EditorialLink
      ResponsiveImage
    layout/
      PageShell
      SiteHeader
      MobileMenu
      SiteFooter
    ui/
      EditorialRule
      SectionLabel
  sections/
    EditorialHero
    SignatureFolio
    CategoryIndex
    BrandStatement
    AtelierFeature
    EditorialGallery
    LocationLedger
    ContactClose
  pages/
    HomePage
  data/
    site
    homepage
```

### Abstraction guardrails

- Her bölüm kendi kompozisyonunu korur; tek bir generic `Section` bileşenine zorlanmaz.
- Yalnızca gerçek tekrar varsa `EditorialRule`, `SectionLabel`, `EditorialLink` ayrıştırılır.
- Görsel oranları tek bir “card” API'sine sıkıştırılmaz.
- Motion wrapper her öğeye uygulanmaz; bölüm içinde gerekli yerde tanımlanır.
- İlk implementasyon tek route ve bu on görünür yüzeyle sınırlıdır.

## 14. Image asset checklist for implementation

Frontend başlamadan önce tercih edilen minimum gerçek/güvenilir görsel seti:

1. Hero ürün close-up — desktop 16:10 ve mobile 4:5 crop destekli
2. Signature primary — 4:5
3. Signature detail A — 1:1
4. Signature detail B — 3:2
5. Category/vitrin — 3:4
6. Category/product group — 3:2
7. Brand detail — 4:5 veya slot kaldırılır
8. Atelier preparation — 3:2, mobile 4:5 crop
9. Atelier detail — 1:1
10. Gallery için 5–7 farklı sahne ve oran

Gerçek mekân/logo dosyası yoksa bunların yerine uydurma marka görseli yapılmaz. Demo görsellerin kaynak ve kullanım statüsü ayrıca kaydedilir.

## 15. Implementation acceptance criteria

- [ ] Final sıra bu belgedeki on yüzeyi koruyor; gereksiz section eklenmedi.
- [ ] Hero standart sol metin / sağ görsel split'ine dönüşmedi.
- [ ] Signature ve Categories eşit card grid kullanmıyor.
- [ ] Story ve Atelier farklı kompozisyon mantığı taşıyor.
- [ ] Gallery 3×2 Instagram grid değil.
- [ ] Sadece doğrulanmış işletme bilgileri gerçek veri gibi görünüyor.
- [ ] WhatsApp/Instagram gerçek URL gelmeden aktif link değil.
- [ ] Çalışma saati, fiyat, açık adres, ürün adı veya geçmiş uydurulmadı.
- [ ] Her section içerik yüksekliğinde; varsayılan `100vh/min-h-screen` yok.
- [ ] 375, 430, 768, 1024, 1440 ve 1920 px düzenleri ayrı ayrı doğrulandı.
- [ ] Desktop 1920 px'de içerik küçük merkez adaya sıkışmıyor.
- [ ] Motion reduced-motion koşulunda içerik erişimini engellemiyor.
