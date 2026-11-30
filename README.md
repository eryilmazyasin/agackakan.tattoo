# Ağaçkakan Tattoo

Seçilen B sanat yönüyle üç bölümlü parallax prototipi: açılış, seçilmiş eserler, sanatçı ve çalışma süreci. Ana sayfa ve `/b` bu prototipi gösterir. İlk aşamadaki A açılışı `/a` adresinde saklanır.

## Çalıştırma

`npm install` ardından `npm run dev`. Yerel önizleme için sunucunun gösterdiği adresi kullanın. Üretim kontrolü: `npm run build`, ardından `npm run start -- --port 3002`.

## Sanat yönü

Ten Üzerinde Heykel. Karanlık tek tema, nötr palet, keskin köşeler, yerel Barlow Condensed başlıklar. DESIGN_VARIANCE: 9, MOTION_INTENSITY: 6, VISUAL_DENSITY: 3. Özel CSS ve Next.js kullanılır. Kaydırmaya bağlı hareket native CSS view timeline ile, desteklemeyen tarayıcılarda görünür öğeleri izleyen hafif bir DOM güncellemesiyle sağlanır.

## Sahne akışı

- Açılış: gerçek çalışma fotoğrafı ilk kareden görünür. Başlık ve destek metni kısa bir girişle yerleşir.
- Geometrik tam kol: tam fotoğrafı korunarak doğal kaydırma içinde hafifçe hareket eder. Hiçbir sahne sabitlenmez. Mobilde hareket azalır; hareket azaltma tercihinde kapatılır.
- Eser inceleme: fotoğraf önizlemeden büyük görünüme aynı oranı koruyarak taşınır. Fotoğraf, görünüm seçimi olmadan bütünüyle sunulur. Kapatırken seçilen esere geri döner. Escape ve klavye odağı desteklenir.
- Sanatçı: çalışma portresi, stencil yerleşimi ve ellerin yakın planı ayrı görsel ölçeklerde sunulur.

## İçerik değişimi

Görsel yolları, gerçek boyutlar, açıklamalar, kaynak bağlantıları, odak noktaları ve yakınlaşma sınırları `src/content/site.ts` dosyasında tutulur. Yeni malzeme geldiğinde bu kayıtları değiştirin. Logolar orijinaldir. Sanatçı fotoğrafları etkinlik çekimleridir; stüdyo iç mekânı olarak sunulmaz.

Galeri, kullanıcının sağladığı dokuz orijinal eser fotoğrafından oluşur. CSS ile koyu siyah-beyaz sunum uygulanır; hover ve klavye odağında orijinal renk katmanı açılır. İnceleme görünümü her zaman gerçek renkleri gösterir. Görsel dosyaları değiştirilmez. Detay ölçekleri fotoğraf çözünürlüğüne göre 1.10-1.25 aralığındadır. Yeni fotoğraflara doğrulanmamış Instagram gönderi bağlantıları eklenmez.

Randevu bağlantıları doğrulanmış Instagram profiline gider. Mobilde sabit randevu erişimi vardır. Önizleme arama motorlarına kapalıdır; yayınlama öncesinde metadata güncellenmelidir.

## Doğrulama

Masaüstü ve mobil ekran görüntüleri `output/playwright/` klasöründedir. Kullanıcının isteği doğrultusunda bu aşamada Lighthouse ölçümü yapılmaz; odak kompozisyon, çalışan etkileşim, kaydırma ve erişilebilirliktir.
# agackakan.tattoo


## SEO ve yayın yapılandırması

Next.js Metadata API ile başlık, açıklama, canonical, Open Graph ve Twitter kartları sunucuda üretilir. `/opengraph-image` stüdyo görsellerinden 1200 × 630 paylaşım kartı oluşturur. Ana sayfanın LocalBusiness JSON-LD verisi stüdyo adresini, telefonu, hizmetleri, sanatçıyı ve eser görsellerini tanımlar. Sitemap ana sayfayı, hizmet sayfalarını, sekiz rehber yazısını, liste sayfalarını ve ilgili eser görsellerini içerir. Tasarım alternatifleri `/a` ve `/b` her ortamda `noindex` kullanır.

### Yayın öncesi

`.env.example` dosyasını temel alarak ortam değişkenlerini ayarlayın.

- `SITE_URL`: varsayılan yayın adresi `https://agackakantattoo.com`. Ortam değişkeni bu değeri değiştirebilir; alt yol, sorgu veya fragment içermemeli. Değişiklik **üretim derlemesinden önce** yapılmalıdır.
- `SEO_INDEXABLE=false`: test/staging ortamlarını indekslemeye kapatır. Yerel adresler ve Vercel preview ortamları otomatik olarak kapalıdır. Üretimde gerçek `SITE_URL` ile bu değer `true` olmalıdır.
- `GOOGLE_SITE_VERIFICATION` ve `BING_SITE_VERIFICATION`: isteğe bağlı site sahipliği doğrulama kodları; HTML etiketinin tamamını değil, content değerini kullanın.

Değişkenler güncellendiğinde yeniden `npm run build` çalıştırın. Yerel üretim derlemesinde `/robots.txt` taramaya izin verir, OAI-SearchBot dahil. Geliştirme ve indekslemeye kapalı önizlemelerde tarama engellenir ve sayfalar `noindex` kullanır. Adres, telefon veya eser değişikliklerini `src/content/site.ts` ve `src/content/seo.ts` içinde tutarlı güncelleyin. Yapılandırılmış veriye doğrulanmış işletme bilgileri ekleyin.

### Alan adı alındıktan sonra

1. Ana alan adını ve `www` adresini barındırma hizmetine bağlayın. HTTPS’yi etkinleştirin ve `www` adresinin aynı yolu koruyarak ana alan adına yönlendiğini doğrulayın.
2. Search Console’da alan adı mülkiyetini açıp Google’ın verdiği DNS kaydıyla sahipliği doğrulayın. Site yayına açıldığında `https://agackakantattoo.com/sitemap.xml` adresini gönderin ve ana sayfa ile bir hizmet sayfasını URL Denetleme ile kontrol edin.
3. Yayındaki `robots.txt` ve `sitemap.xml` yanıtlarını, canonical adresleri ve LocalBusiness verisini kontrol edin. Barındırma veya CDN tarafında OAI-SearchBot için erişim kuralı varsa canlı erişimi de doğrulayın.
4. Mobilde ana sayfa ve bir hizmet sayfasında yükleme performansını ölçün.

## Dövme hizmetleri

`/hizmetler` minimal, fine line, renkli ve Old School dahil dövme tarzlarını, kişiye özel tasarımı ve kapatma görüşmesini listeler. Hizmet sayfaları Esenler’deki stüdyonun adresini, WhatsApp bağlantısını ve ilgili rehberi sunar. İçerik `src/content/services.ts` dosyasından güncellenir.

## Dövme Rehberi

`/rehber` ayrı bir içerik alanıdır; ana menüden ve footer bağlantısından erişilir. Minimal dövme modelleri ve fine line yerleşimi dahil sekiz özgün yazı `src/content/guides.ts` içinde tutulur. Yazılarda konuya özgü metadata, paylaşım görseli, BlogPosting ve BreadcrumbList JSON-LD, içindekiler ve ilgili yazı bağlantıları bulunur. Yayın tarihleri editoryal tarihtir; derleme sırasında değiştirilmez. Araştırma ve doğrulama notları `output/verification/guide-editorial-notes.md` dosyasındadır.

## Alan adı ve sosyal paylaşım

Canonical alan adı `https://agackakantattoo.com`. `www.agackakantattoo.com` istekleri yol korunarak 308 ile bu adrese yönlendirilir. Her iki alan adı barındırma hizmetine bağlanmalı ve HTTPS sertifikaları etkin olmalıdır; uygulama ayarları DNS/sertifika kurulumu yapmaz. Önizleme ortamında `SEO_INDEXABLE=false` kullanın.

Ana sayfa ve rehber listesi markalı 1200 × 630 PNG paylaşım kartını, yazılar kendi başlık/görsel kartını kullanır. Open Graph ve X/Twitter `summary_large_image` etiketleri aynı HTTPS kaynağına bağlanır. Yayından sonra Facebook Sharing Debugger / LinkedIn Post Inspector ile gerçek URL ve kart önbelleği kontrol edilebilir. Paylaşım botlarının sayfalara ve görsel yollarına giriş yapmadan erişebilmesi gerekir.
