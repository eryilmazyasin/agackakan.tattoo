"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { FilmBrush } from "./FilmBrush";
import { SectionLink } from "./SectionLink";

export function TattooFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    // Only play while the hero is visible and motion is welcome.
    // The film now lives below the hero; visibility follows this video's own bounds.
    const updatePlayback = () => {
      if (visible && !document.hidden && !preference.matches && !paused) {
        void element.play().catch(() => {
          // Leave the poster or current frame visible when playback is unavailable.
        });
      } else {
        element.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .15;
      updatePlayback();
    }, { threshold: .15 });
    observer.observe(element);
    preference.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      element.pause();
    };
  }, [paused]);

  function aimColorBrush(event: PointerEvent<HTMLElement>) {
    const layer = frame.current;
    if (!layer || event.pointerType !== "mouse") return;
    const bounds = layer.getBoundingClientRect();
    layer.style.setProperty("--color-brush-x", `${event.clientX - bounds.left}px`);
    layer.style.setProperty("--color-brush-y", `${event.clientY - bounds.top}px`);
    layer.dataset.colorBrush = "";
  }

  function clearColorBrush() {
    if (frame.current) delete frame.current.dataset.colorBrush;
  }

  return (
    <section
      id="film"
      className="tattoo-film-section"
      aria-labelledby="tattoo-film-title"
      onPointerMove={aimColorBrush}
      onPointerLeave={clearColorBrush}
      onPointerCancel={clearColorBrush}
    >
      <div ref={frame} className="tattoo-film-frame" aria-hidden="true">
        {/* Previous scene timing:
            The first chapter runs the entire original film. Stills use a fixed camera beat.
            The original film now loops alongside a static photograph. */}
        <video
          ref={video}
          className="tattoo-film-video"
          width={720}
          height={1280}
          poster="/images/hero-tattoo-film-poster.jpg"
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
        >
          <source src="/images/hero-tattoo-film.mp4" type="video/mp4" />
        </video>
      </div>
      <FilmBrush />
      <div className="tattoo-film-copy">
        <h2 id="tattoo-film-title" data-reveal><span className="reveal-line"><span>Omuzdan</span></span><br /><span className="reveal-line"><span>bileğe.</span></span></h2>
        <p>Ejderha, samuray, kaplan ve portreyi aynı tasarımda buluşturan bir tam kol çalışması.</p>
        <SectionLink className="text-link" href="#eserler">Eserleri keşfet</SectionLink>
        <button className="film-control" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Otomatik oynatmayı aç" : "Otomatik oynatmayı kapat"}<span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span></button>
      </div>
    </section>
  );
}
