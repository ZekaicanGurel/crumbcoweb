# Crumb & Co. — Design System

Status: Ana görsel sistem  
Marka: Crumb & Co. — Patisserie & Cafe  
Konum: Eyüp / İstanbul

Bu belge, sonraki `HOMEPAGE.md` ve frontend aşamalarındaki tasarım kararlarının kaynağıdır. Referans sitelerden yalnızca prensip alınır; bileşen, layout, metin veya marka öğesi kopyalanmaz.

## 1. Brand idea

### Core statement

**Eyüp'te çağdaş bir pastane defteri.**

Crumb & Co. dijitalde şu dört karakterin dengesi olmalıdır:

- artisan patisserie: ürün dokusu, hazırlık ve el emeği;
- European cafe: sakin, zamansız ve kendinden emin sunum;
- editorial food magazine: güçlü hiyerarşi, kağıt hissi ve değişken görsel ritim;
- warm boutique bakery: ulaşılabilir, yerel ve samimi ton.

### Brand attributes

- Sıcak, zarif, butik, iştah açıcı
- Premium fakat gösterişsiz
- Klasik fakat nostalji dekoruna dönüşmeyen
- Modern fakat trend bağımlısı olmayan
- Samimi fakat gündelik/ucuz görünmeyen

### Avoided signals

- SaaS landing page, glassmorphism, gradient ve blob
- Siyah-altın luxury kodları
- Pastel pembe “tatlı” klişesi
- Turuncu/kahverengi jenerik cafe template'i
- Düğün/fashion hissi veren aşırı ince ve süslü serif
- Sürekli kart grid'i ve pill buton

## 2. Logo and wordmark

### Primary header solution

Header'da tipografik wordmark kullanılacak:

```text
CRUMB & CO.
PATISSERIE & CAFE
```

- `CRUMB & CO.`: Newsreader, 600, uppercase, `0.035em` tracking.
- Alt ifade: Manrope, 600, uppercase, `0.18em` tracking.
- Wordmark yeniden çizilmiş bir logo değildir; mevcut marka adının tipografik dizimidir.
- Desktop'ta yatay veya iki satırlı kompakt masthead; mobilde iki satır.

### Existing round logo

Mevcut yuvarlak logo değiştirilmeden ve yeniden çizilmeden şu alanlarda kullanılabilir:

- favicon/app icon için sağlanan gerçek dosyanın uygun export'u;
- footer'da küçük marka mührü;
- about/story bölümünde kaynak kimlik öğesi.

Logo dosyası bulunana kadar sahte arma, monogram veya yeniden üretilmiş çizim kullanılmaz.

## 3. Color system

The Daily Crumb referansında ölçülen ana zemin `#F2EFE6` ve sıcak gri çizgi/metin yaklaşık `#827F74` idi. Crumb & Co. paleti bu kağıt/ink ilişkisinden türetilmiş, daha pasta-bej ve espresso ağırlıklı özgün bir sistemdir.

| Token | HEX | Kullanım | Seçim nedeni |
|---|---:|---|---|
| `--background` | `#F3EFE5` | Ana sayfa zemini | Mat, sıcak kağıt hissi; parlak beyazı engeller. |
| `--background-secondary` | `#E9E1D3` | Bölüm geçişleri, lokasyon ve bilgi bantları | Zeminden yeterince ayrılan pastry-beige katman. |
| `--paper` | `#F9F5EC` | Masthead, metin üstü sakin yüzeyler, form alanları | En açık yüzey; saf beyaz kullanmadan okunurluk sağlar. |
| `--surface` | `#DED3C3` | Seçili bilgi hücresi, görsel caption zemini, pasif kontrol | Kart çoğaltmadan katman hissi verir. |
| `--text-primary` | `#241F1A` | Ana başlıklar, body, navigasyon | Saf siyahtan daha sıcak espresso/ink; yüksek kontrast. |
| `--text-secondary` | `#6B6259` | Açıklamalar, metadata, caption | Sıcak kahve-gri; zeminle okunabilir ama ikincil. |
| `--border` | `#BDB1A2` | 1 px kurallar, input çizgileri, ayrımlar | Eski baskı çizgisi hissi; siyah kadar sert değil. |
| `--accent` | `#7A3038` | Ana CTA, küçük editorial işaret, aktif link | Kontrollü muted burgundy; siyah-beyaz logoyla uyumlu. |
| `--accent-hover` | `#5E232A` | Accent hover/active | Daha koyu, doygunluğu artırmadan net geri bildirim. |
| `--dark-surface` | `#2D231F` | Footer, tekil craft bandı veya özel görsel sahne | Siyah yerine koyu cocoa; kullanım oranı sınırlı. |

### Color usage ratios

- %65–75 `--background` / `--paper`
- %15–20 `--background-secondary` / `--surface`
- %8–12 `--text-primary` / `--dark-surface`
- En fazla %3–5 `--accent`

### Rules

- Büyük alanlarda saf `#FFFFFF` veya `#000000` kullanılmaz; gerçek siyah-beyaz logo dosyası istisnadır.
- Accent arka arkaya birden fazla bölümde büyük yüzey olarak kullanılmaz.
- Fotoğraftaki doğal meyve/çikolata renkleri UI accent'i sayılmaz; görselin kendi rengi olarak kalır.
- Border çoğunlukla 1 px; kart çevreleyen dört kenar yerine yatay/vertical kural olarak tercih edilir.
- `--text-secondary`, küçük metinlerde daha açık bir tona düşürülmez.

## 4. Typography

### Font families

**Display: Newsreader**  
Google Fonts üzerinde ücretsiz, editoryal ve sıcak bir serif. Playfair Display'i kopyalamadan basılı yayın karakteri verir. Düşük kontrastlı küçük metinde değil, başlık/wordmark ve kısa vurgularda kullanılır. İtalik yalnızca tek kelimelik editorial vurgu için ve seyrek kullanılabilir.

**Body: Manrope**  
Google Fonts üzerinde ücretsiz, modern ve açık bir sans-serif. Türkçe karakter desteği, küçük uppercase label okunurluğu ve çağdaş denge sağlar. UI, body, navigasyon ve metadata için kullanılır.

Fallback:

```text
Display: "Newsreader", Georgia, "Times New Roman", serif
Body: "Manrope", "Helvetica Neue", Arial, sans-serif
```

### Type scale

| Style | Family | Size | Weight | Line-height | Letter-spacing | Kullanım |
|---|---|---|---:|---:|---:|---|
| Display XL | Newsreader | `clamp(3.75rem, 8.6vw, 8.75rem)` | 500 | `0.86` | `-0.035em` | Hero marka/ana ifade; en fazla 2–3 satır. |
| H1 | Newsreader | `clamp(3rem, 6.2vw, 6.25rem)` | 500 | `0.92` | `-0.028em` | Ana sayfa H1 ve güçlü bölüm açılışı. |
| H2 | Newsreader | `clamp(2.25rem, 4.3vw, 4.5rem)` | 500 | `0.98` | `-0.022em` | Bölüm başlıkları. |
| H3 | Newsreader | `clamp(1.65rem, 2.3vw, 2.5rem)` | 500 | `1.08` | `-0.014em` | Ürün/alt bölüm başlığı. |
| Body Large | Manrope | `clamp(1.125rem, 1.35vw, 1.375rem)` | 400 | `1.55` | `-0.008em` | Hero destek ve marka hikâyesi. |
| Body | Manrope | `1rem` | 400 | `1.65` | `-0.005em` | Genel metin. |
| Small | Manrope | `0.875rem` | 400 | `1.55` | `0` | Caption ve ikincil bilgi. |
| Label | Manrope | `0.75rem` | 600 | `1.2` | `0.16em` | Uppercase eyebrow, ürün no, konum meta. |
| Button | Manrope | `0.875rem` | 600 | `1.1` | `0.075em` | CTA ve navigasyon eylemi. |

### Typography rules

- Türkçe başlıklarda yapay headline case kullanılmaz; doğal cümle biçimi tercih edilir.
- Label'lar uppercase olabilir; 16–18 karakteri geçen uzun label'larda tracking azaltılır.
- Body metin satır uzunluğu `48–68ch`; marka hikâyesi `42–58ch`.
- Büyük serif metin fotoğraf üzerinde kullanılacaksa yüz/ürün merkezini kapatmaz ve kontrast katmanı gerektirir.
- Bir viewport'ta en fazla iki serif ölçek ve iki sans ölçek görünür; tipografi gürültüsü oluşturulmaz.
- Uzun copy yerine kısa, doğrulanabilir ve doğal Türkçe kullanılır.

## 5. Layout system

### Grid

- 375–767 px: 4 kolon, 16–20 px dış gutter, 12 px gap.
- 768–1023 px: 8 kolon, 32–48 px dış gutter, 16 px gap.
- 1024–1439 px: 12 kolon, 48–64 px dış gutter, 20 px gap.
- 1440–1919 px: 12 kolon, 72–88 px dış gutter, 24 px gap.
- 1920 px: 12 kolon, 96 px dış gutter, 24–32 px gap; içerik yaklaşık 1728 px'e kadar genişleyebilir.

Ana içerik küçük bir `1200px` adaya kilitlenmez. Metin kolonları okunabilirlik için daralırken görsel ve kurallar geniş grid'i kullanır.

### Spacing scale

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128, 160`

- Bölüm içi küçük ilişki: 8–24 px.
- Başlık ile ana içerik: 24–48 px.
- Bölümler arası dikey boşluk: `clamp(4rem, 8vw, 9rem)`.
- Hero üst/alt boşluğu içeriğe göre; otomatik `100vh` veya `min-h-screen` yok.
- Mobil section padding çoğunlukla 64–88 px; masaüstünde 96–144 px. İçerik azsa büyük padding ile sahte premium alan yaratılmaz.

### Borders and surfaces

- Varsayılan radius: `0`.
- Görsel radius: `0–4px`, yalnızca mevcut marka materyalinde yumuşaklık gerekiyorsa.
- Kompakt CTA radius: `2px`; pill yok.
- Shadow varsayılan olarak yok. Gerekirse yalnızca sticky header ayrımında çok hafif tonal shadow.
- Bölümleme için yüzey kutusundan önce 1 px rule tercih edilir.

## 6. Imagery system

### Art direction

Görseller doğal ışık, sıcak gölge, gerçek ürün dokusu ve çalışma anı taşımalı:

- croissant katmanları ve kırıntı;
- pasta dilimi, tart, çikolata ve krema dokusu;
- meyveli pastalar, pudra şekeri, piping ve dekorasyon;
- tereyağı, un, hamur ve hazırlık yüzeyi;
- artisan eller, vitrin, sıcak cafe ayrıntısı;
- kahve + tatlı eşleşmesi;
- atölye hazırlığı ve pasta bitirme anı.

### Avoid

- Dizüstü bilgisayarlı stock cafe müşterisi
- Aşırı steril stüdyo beyazı
- Sahte AI ürün geometrisi, kusursuz tekrar eden kırıntı/doku
- Yoğun prop styling ve ürünle ilgisiz çiçek/dekor
- Ağır turuncu preset, HDR ve aşırı saturation
- Görselin üzerine okunurluğu bozan uzun copy

### Image ratios

| Kullanım | Desktop | Mobile | Amaç |
|---|---|---|---|
| Hero | `16:10` veya kontrollü `3:2` | `4:5` | Tek güçlü ürün/mekân sahnesi; mobilde yeniden crop. |
| Signature primary | `4:5` | `4:5` | Baskın imza ürün portresi. |
| Signature detail | `1:1` + `3:2` | `1:1` veya `3:2` | Katman, krema, meyve, kesit ayrıntısı. |
| Category | Karışık `3:4`, `4:5`, `1:1` | `4:5` | Eşit kart hissini kırmak. |
| Gallery | `4:5`, `1:1`, `3:2` karışık | `4:5`, `1:1` | Editoryal ritim; feed kopyası değil. |
| About / Brand | `4:5` | `3:4` | İnsan, vitrin veya mekân detayı. |
| Craft / Atelier | `3:2` ana + `1:1` detay | `4:5` ana + `1:1` detay | Üretim akışını göstermek. |
| Location | `3:2` | `4:3` | Gerçek cephe/mekân mevcutsa; yoksa görsel kullanılmaz. |

### Cropping rules

- Ürünün en iştah açıcı kesiti, mobil ve masaüstü için ayrı `object-position` ile korunur.
- İnsan eli/yüzü kadraj kenarında kesilmez.
- Aynı fotoğraf farklı bölümlerde tekrarlanmaz.
- Görsel kaynağı ve kullanım hakkı doğrulanmadan production asset kabul edilmez.
- Alt metin ürünün/mekânın gerçek içeriğini söyler; “image” gibi anlamsız alt text kullanılmaz.

## 7. Homepage composition direction

Nihai sıra `HOMEPAGE.md` aşamasında kesinleşecek. Başlangıç hikâyesi:

1. Navbar / masthead
2. Hero
3. Signature products
4. Değiştirilebilir product categories
5. Brand story / Crumb & Co.
6. Craft / Pasta Atölyesi
7. Editorial gallery
8. Location / Eyüp
9. WhatsApp / order contact CTA
10. Footer

Her bölüm farklı bir kompozisyon mantığı kullanır. Aynı başlık + açıklama + kart grid kalıbı tekrarlanmaz.

### Recommended hero — “The first page”

Standart sol metin / sağ fotoğraf split'i kullanılmaz.

**Desktop:**

- Üstte ince kurallarla ayrılmış kompakt masthead: label, tipografik wordmark ve 3–4 kısa nav bağlantısı.
- H1, kağıt zeminde geniş bir editoryal satır olarak açılır; ürün fotoğrafını kapatmaz.
- H1'in hemen altında geniş `16:10` hero fotoğrafı; ürün kadrajı sağ/merkez ağırlıklı, doğal doku görünür.
- Görselin bir kenarında küçük metadata rayı: `PATISSERIE & CAFE`, `EYÜP / İSTANBUL`, `İSTANBUL İÇİ ÜCRETLİ TESLİMAT`.
- CTA, görsel üstüne dev pill olarak değil, fotoğraf altındaki rule-based bilgi satırında: “Pasta siparişi için iletişime geç”. Gerçek numara gelene kadar tıklanabilir `wa.me` yok.

**Mobile:**

- Wordmark → kısa label/H1 → `4:5` yeniden kadrajlanmış ürün görseli → metadata → CTA.
- Absolute overlap minimum; tipografi ürünün üzerine zorla bindirilmez.
- İlk 844 px içinde wordmark, H1'in anlamlı bölümü, ürün görselinin büyük kısmı ve birincil CTA görünmelidir.

### Signature products — “Editorial product folio”

- Dört eşit kart yok.
- Bir büyük `4:5` ürün görseli 7–8 kolon; iki küçük detay görseli kalan kolonda farklı oranlarla.
- Büyük görselin yanında ürün numarası, gerçek adı doğrulanana kadar `İmza Ürün 01`, kısa içerik placeholder'ı ve içerik durumu etiketi.
- İkinci/üçüncü ürün, görsel detay ve numaralı editoryal kayıt olarak takip eder; fiyat gösterilmez.
- Hover'da yalnızca görsel maskesi/reveal, kısa descriptor veya ince accent çizgisi; büyük scale yok.
- Mobilde büyük ürün tam genişlik, ardından iki detay 2 kolon veya tek tek; metin görsellerin altına doğal akışla gelir.

### Categories

Potansiyel çalışma başlıkları `Pastalar`, `Tatlılar`, `Günlük Seçkiler`, `Atölye`, `Özel Günler` yalnızca doğrulanacak içerik etiketleridir.

- Masaüstünde farklı yükseklikli görsel indeks veya 2+1 editorial spread.
- Mobilde sıralı görsel kayıtları; yatay küçük kart carousel zorunlu değil.
- Kategori kesinleşmeden kullanıcıya gerçek menü taksonomisi gibi sunulmaz.

### Brand story

- Tarihçe veya “yıllardır” iddiası yok.
- Doğrulanmış kimlikten hareketle: Crumb & Co., Patisserie & Cafe, Pastane, Pasta Atölyesi, Eyüp.
- Ton kısa ve doğal: ürün, hazırlık ve günlük özen etrafında.
- Büyük serif alıntı + tek gerçek mekân/ürün detayı düşünülebilir; sahte founder hikâyesi yok.

### Craft / Pasta Atölyesi

- “Atölye” üretim/hazırlık alanıdır; kurs veya eğitim iddiası değildir.
- Bir `3:2` hazırlık sahnesi + `1:1` piping/dekorasyon detayı + kısa süreç metni.
- CTA: “Pasta siparişi için iletişime geç” veya doğrulanmış özel üretim sürecine yönlendirme.

### Location

- Kesin başlık: `EYÜP / İSTANBUL`.
- Açık adres doğrulanana kadar “Detaylı adres bilgisi yakında eklenecek.”
- Çalışma saatleri veya harita pini uydurulmaz.
- Gerçek cephe/mekân fotoğrafı yoksa dekoratif stock location görseli kullanılmaz; tipografik bilgi bölümü yeterlidir.

### Contact / WhatsApp

- Gerçek telefon numarası gelene kadar `wa.me` bağlantısı oluşturulmaz.
- Görünen CTA metni kullanılabilir fakat disabled/placeholder statüsü açık olmalıdır.
- İstanbul içi ücretli teslimat ve kredi kartı ile ödeme doğrulanmış servis bilgisi olarak küçük metadata'da yer alabilir.

## 8. Navigation and CTA system

### Navigation

- Desktop: ince kurallarla ayrılmış masthead; 3–5 kısa link.
- Mobile: wordmark + erişilebilir “Menü” kontrolü; tam ekran gösterişli transition yok.
- Active state: accent çizgi veya text-primary; dolu pill yok.
- Sticky davranış ancak içerik başladıktan sonra değer sağlıyorsa kullanılacak; varsayılan değil.

### CTA hierarchy

1. **Primary:** `--accent` zemin, `--paper` metin, 2 px radius, kompakt yükseklik 44–48 px.
2. **Editorial link:** text-primary, alt border, küçük arrow; içerik içi ana tercih.
3. **Quiet action:** şeffaf zemin, 1 px alt/çevre çizgisi; ikincil eylem.

Buttons 44 px minimum touch target sağlar. Arrow hareketi 4 px'i geçmez.

## 9. Responsive behavior

### 375 / 430

- 4 kolon; tipografi ve görseller doğal akışta.
- Hero, signature ve gallery masaüstü overlap'lerinden bağımsız yeniden sıralanır.
- Product metadata görsel altında; çok küçük overlay metni yok.
- Footer tek kolon veya iki kısa grup; gereksiz accordion yok.
- Bölüm başına anlamlı içerik görünür; 100vh alan yok.

### 768

- 8 kolon; bazı görsel çiftleri yan yana gelebilir.
- Hero metadata rayı iki yatay hücreye bölünebilir.
- Signature primary 5 kolon + detail 3 kolon.

### 1024

- 12 kolon sistemi başlar; nav tam sürüme geçebilir.
- Görsel ve metin asimetrisi korunur, fakat desktop overlap'leri yalnızca çakışma riski yoksa açılır.

### 1440

- Ana editorial kompozisyon hedefi.
- H1 ve hero fotoğrafı birlikte ilk viewport'ta güçlü oran kurar; içerik küçük merkez adaya sıkışmaz.
- Sectionlar içerik yüksekliğinde; 96–144 px kontrollü dikey boşluk.

### 1920

- Grid yaklaşık 1728 px'e kadar genişler; dış boşluk 96 px civarında.
- Ürün fotoğrafları yüksek çözünürlüklü kaynakla genişler; metin kolonları `ch` sınırını korur.
- Küçük 1200 px canvas ortada yüzmez; rules, görseller ve background katmanları geniş alanı kullanır.

## 10. Motion direction

### Allowed

- Image reveal: opacity + clip/mask, 450–700 ms.
- Typography entrance: opacity + `translateY(8–14px)`, 350–550 ms.
- Small stagger: 50–90 ms.
- Navigation transition: opacity, border veya color, 180–260 ms.
- Product hover: image crop içinde en fazla `scale(1.02)` ve caption reveal.

### Easing

- Entrance: `[0.22, 1, 0.36, 1]`
- Exit/quick UI: `[0.4, 0, 0.2, 1]`

### Forbidden

- Bounce, spring overshoot, sürekli floating
- Büyük parallax ve scroll-jacking
- `scale(1.1+)` ürün hover
- Metin okunmasını bekleten page transition
- Otomatik kayan, durdurulamayan marquee

`prefers-reduced-motion: reduce` durumunda reveal'lar anlık hale gelir; içerik gizli başlangıç durumunda bırakılmaz.

## 11. Content and placeholder policy

### May be stated as fact

- Crumb & Co.
- Patisserie & Cafe
- Pastane
- Pasta Atölyesi
- Eyüp / İstanbul
- İstanbul içi ücretli teslimat
- Kredi kartı ile ödeme

### Must remain placeholder until verified

- Telefon / WhatsApp numarası
- Açık adres ve harita konumu
- Çalışma saatleri
- Ürün adları, içerikleri ve fiyatları
- Kategorilerin nihai listesi
- Marka tarihi, kurucu, kuruluş yılı
- Müşteri/üretim sayıları
- Ödül, sertifika, basın veya kalite iddiası

### Placeholder syntax

- `İmza Ürün 01`
- `[Ürün açıklaması doğrulanacak]`
- `Detaylı adres bilgisi yakında eklenecek.`
- `İletişim numarası eklenecek.`

Placeholder, final metinmiş gibi şiirselleştirilmez ve fiyat/sayı üretmez.

## 12. Accessibility and quality

- Metin kontrastı WCAG AA hedefler; secondary text küçük puntoda daha açık yapılmaz.
- Keyboard focus 2 px accent outline + 3 px offset.
- Tüm ikon kontrollerinde metinsel accessible name bulunur.
- Food images doğru alt metin; dekoratif kırpım ise boş alt text.
- Heading sırası semantik; görsel büyüklük için heading level atlanmaz.
- Hover bilgisi focus/touch ile de erişilebilir.
- Animasyon bilgiye erişimin ön koşulu olamaz.
- 375, 430, 768, 1024, 1440 ve 1920 px'de taşma, kırpılma ve ölü alan kontrol edilir.

## 13. Design acceptance checklist

- [ ] Sayfa warm paper / espresso / sınırlı burgundy sistemini koruyor.
- [ ] Referanslardan ayırt edici layout veya copy kopyalanmadı.
- [ ] Her bölümün farklı ama tutarlı kompozisyon mantığı var.
- [ ] Eşit kart grid'i kolaycı çözüm olarak kullanılmadı.
- [ ] Görsel gerçek ürün/mekân/atölye anlatısına hizmet ediyor.
- [ ] Bilinmeyen işletme verisi uydurulmadı.
- [ ] Mobile layout bağımsız olarak tasarlandı.
- [ ] 100vh/min-h-screen yalnızca gerçek bir gerekçe varsa kullanıldı.
- [ ] CTA'lar kompakt ve editoryal; dev pill yok.
- [ ] Motion sade ve reduced-motion uyumlu.
- [ ] Desktop geniş ekran küçük bir içerik adası gibi görünmüyor.
