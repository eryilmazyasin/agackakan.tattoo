"use client";

import { useEffect, useRef } from "react";
import { useParallax } from "../OpeningMotion/useParallax";
import type { ArtistMotionProps } from "./ArtistMotion.types";

export function ArtistMotion({ children }: ArtistMotionProps) {
  const root = useRef<HTMLDivElement>(null);
  // The name enters first; the real working portrait stays visible throughout.
  useParallax(root);
  useEffect(() => {
    const title = root.current?.querySelector(".artist-name");
    if (!title) return;

    function onFillBoundary(event: Event) {
      if (!(event instanceof AnimationEvent) || event.animationName !== "artist-ink-fill") return;
      const word = event.target;
      if (!(word instanceof HTMLElement)) return;
      // A scroll timeline also fires boundaries in reverse. Only a completed fill lands.
      if (event.type === "animationstart") delete word.dataset.landed;
      else if (event.elapsedTime > 0) word.dataset.landed = "";
    }

    title.addEventListener("animationstart", onFillBoundary);
    title.addEventListener("animationend", onFillBoundary);
    return () => {
      title.removeEventListener("animationstart", onFillBoundary);
      title.removeEventListener("animationend", onFillBoundary);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
