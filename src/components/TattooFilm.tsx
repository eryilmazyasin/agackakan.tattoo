"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { artworks } from "@/content/site";
import { FilmBrush } from "./FilmBrush";
import { useParallax } from "./OpeningMotion/useParallax";

const photographs = artworks.filter(({ id }) => id === "tamkol" || id === "maske");
const sceneNames = ["Dövme filmi", ...photographs.map(({ title }) => title)];
const stillDuration = 6500;

export function TattooFilm() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const elapsed = useRef(0);
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  useParallax(section);

  useEffect(() => {
    const element = video.current;
    const root = section.current;
    if (!element || !root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const track = root.querySelector<HTMLElement>(".film-track");
    if (scene === 0 && element.ended) element.currentTime = 0;
    track?.style.setProperty("--scene-progress", String(scene === 0 && element.duration ? element.currentTime / element.duration : elapsed.current / stillDuration));
    let visible = false;
    let frame = 0;
    let last = 0;
    let videoUnavailable = false;
    let request = 0;

    function advance(now: number) {
      if (last) elapsed.current += now - last;
      last = now;
      // The first chapter runs the entire original film. Stills use a fixed camera beat.
      const useVideoClock = scene === 0 && Number.isFinite(element!.duration) && element!.duration > 0 && !element!.error && !videoUnavailable;
      const progress = useVideoClock ? element!.currentTime / element!.duration : elapsed.current / stillDuration;
      track?.style.setProperty("--scene-progress", String(Math.min(1, progress)));
      if (progress >= 1 || (scene === 0 && element!.ended)) {
        elapsed.current = 0;
        setScene((scene + 1) % sceneNames.length);
        return;
      }
      frame = requestAnimationFrame(advance);
    }

    // Only play while the hero is visible and motion is welcome.
    // The film now lives below the hero; visibility follows this video's own bounds.
    function updatePlayback() {
      const playbackRequest = ++request;
      cancelAnimationFrame(frame);
      last = 0;
      const active = visible && !document.hidden && !preference.matches && !paused;
      setPlaying(active);
      if (active) {
        if (scene === 0) {
          void element!.play().then(() => {
            if (request === playbackRequest) videoUnavailable = false;
          }, () => {
            if (request === playbackRequest) videoUnavailable = true;
          });
        }
        frame = requestAnimationFrame(advance);
      }
      if (!active || scene !== 0) element!.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .15;
      updatePlayback();
    }, { threshold: 0.15 });
    observer.observe(root);
    preference.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      request++;
      observer.disconnect();
      preference.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      cancelAnimationFrame(frame);
      element.pause();
    };
  }, [paused, scene]);

  function selectScene(index: number) {
    elapsed.current = 0;
    if (video.current) video.current.currentTime = 0;
    if (scene === index) {
      section.current?.querySelector<HTMLElement>(".film-track")?.style.setProperty("--scene-progress", "0");
      return;
    }
    setScene(index);
  }

  return (
    <section id="film" ref={section} className="tattoo-film-section" aria-labelledby="tattoo-film-title" data-film-playing={playing}>
      <div className="tattoo-film-frame" aria-hidden="true">
        <div className="film-camera" data-parallax="65">
          <div className={`film-shot${scene === 0 ? " is-active" : ""}`}>
            <Image className="film-poster" src={photographs[0].src} alt="" fill sizes="100vw" style={{ objectPosition: photographs[0].focalPoint }} />
            <video ref={video} muted playsInline disablePictureInPicture preload="metadata" tabIndex={-1}>
              <source src="/images/hero-tattoo-film.mp4" type="video/mp4" />
            </video>
          </div>
          {photographs.map((artwork, index) => <div key={artwork.id} className={`film-shot${scene === index + 1 ? " is-active" : ""}`}>
            <Image src={artwork.src} alt="" fill sizes="100vw" style={{ objectPosition: artwork.detailPoint }} />
          </div>)}
        </div>
        <FilmBrush />
      </div>
      <div className="tattoo-film-copy">
        <h2 id="tattoo-film-title" data-reveal><span className="reveal-line"><span>Omuzdan</span></span><br /><span className="reveal-line"><span>bileğe.</span></span></h2>
        <p>Ejderha, samuray, kaplan ve portreyi aynı tasarımda buluşturan bir tam kol çalışması.</p>
        <a className="text-link" href="#eserler">Eserleri keşfet</a>
        <div className="film-track" role="group" aria-label="Vitrin sahneleri">
          {sceneNames.map((name, index) => <button key={name} className="film-segment" type="button" aria-label={name} aria-current={scene === index ? "step" : undefined} data-complete={index < scene} onClick={() => selectScene(index)}><span /></button>)}
        </div>
        <button className="film-control" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Otomatik oynatmayı aç" : "Otomatik oynatmayı kapat"}<span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span></button>
      </div>
    </section>
  );
}
