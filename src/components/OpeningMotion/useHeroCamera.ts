"use client";

import { useEffect, type RefObject } from "react";

export function useHeroCamera(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const opening = root.current;
    const frame = opening?.querySelector<HTMLElement>(".hero-title-frame");
    const portrait = opening?.querySelector<HTMLElement>(".artist-photo");
    const blackout = opening?.querySelector<HTMLElement>(".hero-camera-blackout");
    const panel = opening?.querySelector<HTMLElement>(".stencil-comparison");
    if (!opening || !frame || !portrait || !panel || !blackout) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
    const hero = opening.closest("#acilis");
    let animations: Animation[] = [];
    const brush = opening.querySelector<HTMLElement>(".hero-card-brush");
    const reset = () => {
      opening.dispatchEvent(new Event("hero-artwork-stop"));
      animations.forEach(animation => animation.cancel());
      animations = [];
      delete frame.dataset.cameraActive;
      delete panel.dataset.closeup;
    };

    const enter = (event: AnimationEvent) => {
      // The brush's rest cue starts at the measured third contact, including after intro replay.
      if (event.animationName !== "hero-brush-rest" || !(event.target instanceof HTMLElement)) return;
      if (panel.dataset.manual || !motion.matches || !event.target.matches(".hero-title-brush")) return;
      if (hero && hero.getBoundingClientRect().bottom <= innerHeight * .7) return;
      reset();
      const letter = frame.querySelector<HTMLElement>("[data-title-line]:last-child .hero-ink-letter");
      if (!letter) return;
      const glyph = letter.getBoundingClientRect();
      const dotX = glyph.left + glyph.width / 2;
      const dotY = glyph.top + parseFloat(getComputedStyle(letter, "::after").top);
      const box = frame.getBoundingClientRect();
      const x = dotX - box.x;
      const y = dotY - box.y;
      const origin = `${x}px ${y}px`;

      const card = panel.getBoundingClientRect();
      if (!card.width) return;
      frame.style.setProperty("--camera-x", `${x}px`);
      frame.style.setProperty("--camera-y", `${y}px`);
      frame.dataset.cameraActive = "";
      const closeupWidth = Math.min(innerWidth * .82, innerHeight * .85, 540);
      panel.style.setProperty("--closeup-width", `${closeupWidth}px`);
      panel.dataset.closeup = "";
      // Lay out the filtered images at the final size so the zoom never magnifies the small card's raster.
      const closeup = panel.getBoundingClientRect();
      // The temple curl sits at (47%, 41%) in the photograph's landscape crop.
      const curlX = .47;
      const curlY = .41;
      const { width: enlargedWidth, height: enlargedHeight } = closeup;
      const left = (innerWidth - enlargedWidth) / 2;
      const top = (innerHeight - enlargedHeight) / 2;
      const travelX = left + enlargedWidth * curlX - dotX;
      const travelY = top + enlargedHeight * curlY - dotY;
      const radius = Math.hypot(enlargedWidth * (1 - curlX), enlargedHeight * (1 - curlY));
      // Alternating the same camera path keeps the aperture registered to the letter on the way out.
      const timing: KeyframeAnimationOptions = { duration: 1510, iterations: 2, direction: "alternate" };
      const easing = "cubic-bezier(.45,0,.22,1)";
      // The forward zoom peaks at 31% of the full out-and-back sequence.
      const titleMotion = frame.animate([
        { transform: "translate(0, 0) scale(1)", transformOrigin: origin, easing },
        { transform: `translate(${travelX}px, ${travelY}px) scale(7)`, transformOrigin: origin, offset: .62 },
        { transform: `translate(${travelX}px, ${travelY}px) scale(7)`, transformOrigin: origin }
      ], timing);
      animations = [titleMotion, portrait.animate([
        { scale: "1", easing }, { scale: "1.14", offset: .62 }, { scale: "1.14" }
      ], timing)];
      animations.push(blackout.animate([
        { opacity: 0, easing }, { opacity: .94, offset: .62 }, { opacity: .94 }
      ], timing));
      // Draw once during the close-up, then carry the finished mark back into the dot.
      // Scaling about the curl keeps the exposed pixels on the same path as the enlarged dot.
      const imageOrigin = `${curlX * 100}% ${curlY * 100}%`;
      const startX = dotX - closeup.left - enlargedWidth * curlX;
      const startY = dotY - closeup.top - enlargedHeight * curlY;
      const entry = `translate(${startX}px, ${startY}px) scale(.16)`;
      const pose = `translate(${startX + travelX}px, ${startY + travelY}px) scale(1)`;
      const open = { transformOrigin: imageOrigin, transform: pose, clipPath: `circle(${radius}px at ${imageOrigin})` };
      animations.push(panel.animate([
        { transformOrigin: imageOrigin, transform: entry, clipPath: `circle(0px at ${imageOrigin})`, easing },
        { ...open, offset: .62 },
        open
      ], timing));
      // Start the comparison wipe as the blackout lifts on the return journey.
      titleMotion.onfinish = () => {
        reset();
        if (!brush || panel.dataset.manual || !motion.matches) return;
        const bounds = brush.getBoundingClientRect();
        const target = panel.getBoundingClientRect();
        const restingGlyph = letter.getBoundingClientRect();
        const sourceX = restingGlyph.left + restingGlyph.width / 2;
        const sourceY = restingGlyph.top + parseFloat(getComputedStyle(letter, "::after").top);
        const fromX = sourceX - bounds.left - bounds.width / 2;
        const fromY = sourceY - bounds.bottom;
        const dx = target.right - sourceX;
        const dy = target.top + target.height / 2 - sourceY;
        const bend = Math.min(80, Math.hypot(dx, dy) * .12);

        // Previous choreography:
        // Each landing sets up a shorter hop. The brush tip ends on the slider's right edge.
        // Keep the tip on one continuous arc and settle the handle before making contact.
        const path = Array.from({ length: 25 }, (_, index) => {
          const t = index / 24;
          const x = fromX + dx * t;
          const y = fromY + dy * t - 4 * bend * t * (1 - t);
          const pressure = Math.sin(Math.PI * t);
          const angle = Math.atan2(dy - 4 * bend * (1 - 2 * t), dx) * 180 / Math.PI - 90;
          return {
            offset: t,
            opacity: Math.min(1, t * 10),
            transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${.65 + t * .35}, ${.55 + pressure * .95})`
          };
        });
        const approach = brush.animate(path, {
          duration: Math.min(480, Math.max(320, Math.hypot(dx, dy) * .52)),
          easing: "cubic-bezier(.2,.55,.35,1)",
          fill: "forwards"
        });
        animations = [approach];
        approach.onfinish = () => {
          opening.dispatchEvent(new Event("hero-artwork-reveal"));
          // Match the slider's smoothstep while the bristles pull away from the paper.
          const impact = `translate(${fromX + dx}px, ${fromY + dy}px)`;
          const angle = Math.atan2(dy + 4 * bend, dx) * 180 / Math.PI - 90;
          // The moving pigment compresses into its contact point as the paper takes up the ink.
          const release = brush.animate([
            { opacity: 1, transform: `${impact} rotate(${angle}deg) scale(1, .55)` },
            { opacity: 0, transform: `${impact} rotate(${angle}deg) scale(1.2, .06)` }
          ], { duration: 150, easing: "ease-out" });
          approach.cancel();
          animations = [release];
        };
      };
    };

    function releaseCameraOnScroll() {
      // Return to the resting title before the light needs to meet the film seam.
      if (animations.length && hero && hero.getBoundingClientRect().bottom <= innerHeight * .7) reset();
    }

    opening.addEventListener("animationstart", enter);
    opening.addEventListener("pointerdown", reset);
    opening.addEventListener("keydown", reset);
    window.addEventListener("resize", reset);
    window.addEventListener("scroll", releaseCameraOnScroll, { passive: true });
    motion.addEventListener("change", reset);
    return () => {
      reset();
      opening.removeEventListener("animationstart", enter);
      opening.removeEventListener("pointerdown", reset);
      opening.removeEventListener("keydown", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("scroll", releaseCameraOnScroll);
      motion.removeEventListener("change", reset);
    };
  }, [root]);
}
