"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { site } from "@/content/site";

export function StencilComparison() {
  const { artwork } = site.images;
  // The close-up fills up to 82vw or 540px, then crops up to 1.9× into the artwork.
  const artworkSizes = "min(156vw, 162vh, 1026px)";
  const comparison = useRef<HTMLDivElement>(null);
  const [signed, setSigned] = useState(false);
  const [position, setPosition] = useState(100);


  useEffect(() => {
    const opening = comparison.current?.closest(".opening");
    const panel = comparison.current;
    if (!opening || !panel) return;
    let tick = 0;
    const stop = () => {
      cancelAnimationFrame(tick);
      delete panel.dataset.inkReveal;
    };
    const reveal = () => {
      if (panel.dataset.manual) return;
      const start = performance.now();
      const wipe = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 720));
        const spread = t * t * (3 - 2 * t);
        panel.style.setProperty("--ink-spread", `${.1 + spread * 145}%`);
        panel.style.setProperty("--ink-rise", `${.1 + t * 88}%`);
        setPosition(Math.round(100 * (1 - spread)));
        if (t < 1) tick = requestAnimationFrame(wipe);
        else {
          delete panel.dataset.inkReveal;
          setSigned(true);
        }
      };
      stop();
      panel.style.setProperty("--ink-spread", ".1%");
      panel.style.setProperty("--ink-rise", ".1%");
      panel.dataset.inkReveal = "";
      tick = requestAnimationFrame(wipe);
    };
    opening.addEventListener("hero-artwork-reveal", reveal);
    opening.addEventListener("hero-artwork-stop", stop);
    return () => {
      stop();
      opening.removeEventListener("hero-artwork-reveal", reveal);
      opening.removeEventListener("hero-artwork-stop", stop);
    };
  }, []);

  return (
    <div ref={comparison} data-signed={signed && position < 80 || undefined} className="stencil-comparison" style={{ "--stencil-position": `${position}%` } as CSSProperties}>
      <div className="stencil-photograph"><Image src={artwork.src} alt={artwork.alt} fill sizes={artworkSizes} style={{ objectPosition: artwork.focalPoint }} /></div>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <defs>
          <filter id="hero-pencil-study" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" result="gray" />
            <feGaussianBlur stdDeviation="1.8" result="soft" />
            <feComposite in="gray" in2="soft" operator="arithmetic" k2="4" k3="-4" k4=".89" />
          </filter>
        </defs>
      </svg>
      <div className="stencil-layer"><Image src={artwork.src} alt="Melek dövmesinin fotoğrafından çıkarılan çizgi etüdü" fill sizes={artworkSizes} style={{ objectPosition: artwork.focalPoint }} /></div>
      <Image className="stencil-signature" src={site.logo} alt="" width={42} height={42} />
      <span className="stencil-labels" aria-hidden="true"><span hidden={position === 0}>Eskiz</span><span hidden={position === 100}>Bitmiş</span></span>
      <span className="stencil-needle" data-edge={position === 0 ? "left" : position === 100 ? "right" : undefined} aria-hidden="true">
        <i>
          <svg width="16" height="8" viewBox="0 0 16 8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <path d="M1 4h14M4 1 1 4l3 3m8-6 3 3-3 3" />
          </svg>
        </i>
      </span>
      <input type="range" min="0" max="100" value={position} aria-label="Eskiz ve bitmiş dövme karşılaştırması" aria-valuetext={`Eskiz yüzde ${position}`} data-cursor="SÜRÜKLE" onChange={(event) => {
        if (comparison.current) comparison.current.dataset.manual = "true";
        setPosition(event.currentTarget.valueAsNumber);
      }} />
    </div>
  );
}
