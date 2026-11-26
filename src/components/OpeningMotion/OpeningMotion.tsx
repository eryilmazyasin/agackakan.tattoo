"use client";

import { useEffect, useRef } from "react";
import { useParallax } from "./useParallax";
import { useHeroCamera } from "./useHeroCamera";
import { useTitleBrush } from "./useTitleBrush";
import type { OpeningMotionProps } from "./OpeningMotion.types";

export function OpeningMotion({ children, variant }: OpeningMotionProps) {
  const root = useRef<HTMLDivElement>(null);
  // Photography stays visible from the first frame; type follows the visual hierarchy.
  useParallax(root);
  useTitleBrush(root);
  useHeroCamera(root);
  useEffect(() => {
    const opening = root.current;
    if (!opening || variant !== "artist") return;
    const panel = opening.querySelector<HTMLElement>(".artist-photo");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    function aim(event: PointerEvent) {
      if (!finePointer.matches || event.pointerType !== "mouse" || !panel) return;
      const bounds = opening!.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      panel.style.transform = `perspective(1000px) translate3d(${x * 15}px,${y * 12}px,0) rotateX(${-y * 3}deg) rotateY(${x * 5}deg)`;
    }

    function resetAim() {
      panel?.style.removeProperty("transform");
    }

    opening.addEventListener("pointermove", aim);
    opening.addEventListener("pointerleave", resetAim);
    finePointer.addEventListener("change", resetAim);
    return () => {
      opening.removeEventListener("pointermove", aim);
      opening.removeEventListener("pointerleave", resetAim);
      finePointer.removeEventListener("change", resetAim);
    };
  }, [variant]);

  return <div ref={root} className={`opening opening-${variant}${variant === "artist" ? " scene-playing" : ""}`}>{children}</div>;
}
