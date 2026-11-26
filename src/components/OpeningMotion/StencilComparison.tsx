"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";
import { site } from "@/content/site";

export function StencilComparison() {
  const { stencil, artwork } = site.images;
  const [position, setPosition] = useState(50);

  return (
    <div className="stencil-comparison" style={{ "--stencil-position": `${position}%` } as CSSProperties}>
      <Image src={artwork.src} alt={artwork.alt} fill sizes="(max-width: 767px) 34vw, 210px" style={{ objectPosition: artwork.focalPoint }} />
      <div className="stencil-layer"><Image src={stencil.src} alt={stencil.alt} fill sizes="(max-width: 767px) 34vw, 210px" style={{ objectPosition: stencil.focalPoint }} /></div>
      <span className="stencil-labels" aria-hidden="true"><span>Şablon</span><span>Bitmiş</span></span>
      <span className="stencil-needle" aria-hidden="true"><i>↔</i></span>
      <input type="range" min="0" max="100" value={position} aria-label="Şablon ve bitmiş dövme karşılaştırması" aria-valuetext={`Şablon yüzde ${position}`} data-cursor="SÜRÜKLE" onChange={(event) => setPosition(event.currentTarget.valueAsNumber)} />
    </div>
  );
}
