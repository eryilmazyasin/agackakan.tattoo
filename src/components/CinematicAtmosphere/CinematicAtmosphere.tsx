"use client";

import { useEffect, useRef } from "react";
import { drawInk } from "./drawInk";

const chapters = [
  ["acilis", "Giriş"],
  ["film", "Vitrin"],
  ["eserler", "Eserler"],
  ["sanatci", "Sanatçı"],
  ["iletisim", "İletişim"],
];

export function CinematicAtmosphere() {
  const chrome = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLCanvasElement>(null);
  const rail = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = chrome.current?.parentElement;
    const axis = rail.current;
    const reticle = cursor.current;
    if (!page || !axis || !reticle || !ink.current) return;

    const texture = document.createElement("canvas");
    texture.width = texture.height = 128;
    const context = texture.getContext("2d");
    if (context) {
      const pixels = context.createImageData(128, 128);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const tone = Math.floor(Math.random() * 256);
        pixels.data.set([tone, tone, tone, 255], i);
      }
      context.putImageData(pixels, 0, 0);
      page.style.setProperty("--film-grain-image", `url(${texture.toDataURL()})`);
    }

    const stopInk = drawInk(ink.current);
    const reveals = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("is-revealed");
        reveals.unobserve(target);
      });
    }, { threshold: 0.12 });
    page.querySelectorAll("[data-reveal]").forEach((element) => reveals.observe(element));
    page.classList.add("cinematic-ready");

    const sections = chapters.map(([id]) => document.getElementById(id));
    const links = Array.from(axis.querySelectorAll("a"));
    let current = -1;
    let frame = 0;

    function updateAxis() {
      frame = 0;
      const travel = document.documentElement.scrollHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
      axis!.style.setProperty("--film-progress", String(progress));
      const active = progress >= .998 ? sections.length - 1 : sections.reduce((index, section, i) =>
        section && section.getBoundingClientRect().top <= innerHeight * .48 ? i : index, 0);
      if (active === current) return;
      links[current]?.removeAttribute("aria-current");
      links[active]?.setAttribute("aria-current", "location");
      current = active;
    }

    function scheduleAxis() {
      if (!frame) frame = requestAnimationFrame(updateAxis);
    }

    const sizeObserver = new ResizeObserver(scheduleAxis);
    sizeObserver.observe(page);
    scheduleAxis();
    window.addEventListener("scroll", scheduleAxis, { passive: true });
    window.addEventListener("resize", scheduleAxis);

    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let magnet: HTMLElement | null = null;
    let magnetBounds: DOMRect | undefined;

    function releaseMagnet() {
      magnet?.style.removeProperty("transform");
      magnet = null;
      magnetBounds = undefined;
    }

    function hideCursor() {
      releaseMagnet();
      page!.classList.remove("has-cinematic-cursor");
    }

    function moveCursor(event: PointerEvent) {
      const target = event.target;
      if (event.pointerType !== "mouse" || !(target instanceof Element) || target.closest("dialog, .chapter-axis")) {
        hideCursor();
        return;
      }
      const nextMagnet = motion.matches ? target.closest<HTMLElement>("[data-magnetic]") : null;
      if (nextMagnet !== magnet) {
        releaseMagnet();
        magnet = nextMagnet;
        magnetBounds = magnet?.getBoundingClientRect();
      }
      if (magnet && magnetBounds) {
        const { left, top, width, height } = magnetBounds;
        const x = Math.max(-8, Math.min(8, (event.clientX - left - width / 2) * .19));
        const y = Math.max(-6, Math.min(6, (event.clientY - top - height / 2) * .26));
        magnet.style.transform = `translate3d(${x}px,${y}px,0)`;
      }
      page!.classList.add("has-cinematic-cursor");
      reticle!.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      reticle!.dataset.label = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      reticle!.classList.toggle("cursor-left", event.clientX > window.innerWidth - 110);
    }

    motion.addEventListener("change", releaseMagnet);
    window.addEventListener("scroll", releaseMagnet, { passive: true });
    page.addEventListener("pointermove", moveCursor);
    page.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    return () => {
      stopInk();
      reveals.disconnect();
      sizeObserver.disconnect();
      cancelAnimationFrame(frame);
      hideCursor();
      page.classList.remove("cinematic-ready");
      page.style.removeProperty("--film-grain-image");
      motion.removeEventListener("change", releaseMagnet);
      window.removeEventListener("scroll", releaseMagnet);
      page.removeEventListener("pointermove", moveCursor);
      page.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      window.removeEventListener("scroll", scheduleAxis);
      window.removeEventListener("resize", scheduleAxis);
    };
  }, []);

  return (
    <div ref={chrome} className="cinematic-chrome">
      <canvas className="ink-field" ref={ink} aria-hidden="true" />
      <nav className="chapter-axis" aria-label="Sahne ekseni" ref={rail}>
        {chapters.map(([id, title], index) => <a key={id} href={`#${id}`} aria-label={`0${index + 1} ${title}`}><span>{`0${index + 1}`}</span><span>{title}</span></a>)}
      </nav>
      <div ref={cursor} className="cinematic-cursor" aria-hidden="true"><i /></div>
    </div>
  );
}
