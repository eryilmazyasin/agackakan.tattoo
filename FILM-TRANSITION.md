# Hero’dan dövme filmine geçiş

1. **Genişleyen kadraj.** Gabriel Contassot’un portföyünde kaydırma, görüntünün kırpılması ve iç ölçeği birlikte değiştiriyor. Dövme filminde kadrajı ilk anda ana detaya yakın tutup kısa bir aralıkta tam genişliğe açıyoruz. [Portföy incelemesi](https://tympanus.net/codrops/2024/04/24/case-study-gabriel-contassots-portfolio-2024/)
2. **Yakın plandan bütüne.** Motion ile ölçek veya kamera konumu kaydırma ilerlemesine bağlanabilir. Tek başına yakınlaştırma, iki bölüm arasındaki sınırı belirsiz bırakabilir. [Motion useScroll](https://motion.dev/docs/react-use-scroll)
3. **Sabit sahnede üç plan.** Detay, çalışma ve sonuç, bölüm görüş alanında sabitken sırayla oynatılabilir. Montaj için uyumlu çekimler ve daha uzun bir kaydırma aralığı gerekir. [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
4. **Eskizden sonuca eşleşmeli geçiş.** Eskiz ve bitmiş dövmenin kadrajları hizalanarak bir görüntüden diğerine geçilebilir. MERSI örneğinde aynı görüntünün iki yerleşimi arasında süreklilik korunuyor. Dövmede benzer süreklilik için aynı açıdan üretilmiş iki kaynak gerekir. [MERSI incelemesi](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/)
5. **Karanlık odada beliren görüntü.** Doku ve ışıkla görüntünün parçaları ortaya çıkar. Yoğun gren veya shader, dövmenin ince çizgileriyle görsel olarak yarışabilir. [WebGL galeri incelemesi](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/)

Genişleyen kadraj mevcut tek videoyla çalışıyor. Başlık ayrı katmanda kalıyor. Mobilde başlangıç kadrajı daha geniş. Bölüm sabitlenmeden ilerliyor. Tarayıcı kaydırma zaman çizelgesini desteklediğinde kadraj bölümün görünme oranına bağlanıyor. Desteği olmayan tarayıcılar tam kadrajı, azaltılmış hareket seçeneği ise tam kadrajlı posteri gösteriyor. [CSS kaydırma zaman çizelgeleri](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines)

## Önceki fırça denemesinin uygulama notları

```tsx
// Soften coarse mouse-wheel steps while keeping the reveal tied to scroll position.
// Roll the grip around the planted needle during the first left-hand return.
// Playback follows first contact, including reverse scroll and restored scroll positions.
// Connected shading passes stay on the image side of the desktop headline.
// Start at the hero contact, then sweep the full frame in overlapping rows.
// Reach full coverage by the first turn, even on a short approach.
{/* Black strokes erase the veil and expose the live footage underneath. */}
```
