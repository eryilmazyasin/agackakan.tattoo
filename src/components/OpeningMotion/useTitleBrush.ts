"use client";

import { useEffect } from "react";
import type { RefObject } from "react";

export function useTitleBrush(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const opening = root.current;
    const title = opening?.querySelector<HTMLElement>(".hero-title");
    const brush = title?.querySelector<HTMLElement>(".hero-title-brush");
    const period = title?.querySelector<HTMLElement>(".hero-period");
    if (!opening || !title || !brush || !period) return;
    const film = opening.closest("#acilis")?.nextElementSibling;

    const letters = [...title.querySelectorAll<HTMLElement>(".hero-ink-letter")];
    const measureDots = () => {
      const fontSize = parseFloat(getComputedStyle(title).fontSize);
      // Layout offsets stay stable while the opening scales and shakes the headline.
      const dots = letters.map((letter) => ({ x: letter.offsetLeft + letter.offsetWidth / 2, y: letter.offsetTop }));
      const [first, second, third] = dots;
      if (!first || !second || !third) return;

      const speed = Math.max(.42, fontSize * .005);
      const firstHit = Math.min(490, Math.max(280, Math.hypot(first.x + innerWidth * .24, first.y + fontSize * 2.02) / speed));
      const secondHit = firstHit + Math.hypot(second.x - first.x, second.y - first.y) / speed;
      const thirdHit = secondHit + Math.hypot(third.x - second.x, third.y - second.y) / speed;
      const arrivals = [firstHit, secondHit, thirdHit];

      dots.forEach(({ x, y }, index) => {
        brush.style.setProperty(`--dot-${index + 1}-x`, `${x}px`);
        brush.style.setProperty(`--dot-${index + 1}-y`, `${y}px`);
        letters[index].style.setProperty("--ink-hit-at", `${arrivals[index]}ms`);
      });
      title.style.setProperty("--brush-approach", `${firstHit}ms`);
      title.style.setProperty("--brush-hop-first", `${secondHit - firstHit}ms`);
      title.style.setProperty("--brush-hop-second", `${thirdHit - secondHit}ms`);

      let periodTop = period.offsetTop;
      let periodLeft = period.offsetLeft + period.offsetWidth / 2 + fontSize * .0125;
      for (let ancestor = period.offsetParent; ancestor instanceof HTMLElement && ancestor !== opening; ancestor = ancestor.offsetParent) {
        periodTop += ancestor.offsetTop;
        periodLeft += ancestor.offsetLeft;
        periodLeft += ancestor.clientLeft;
      }
      // The final translation puts the scaled brush tip on the section seam.
      title.style.setProperty("--brush-ground", `${Math.max(0, opening.clientHeight - periodTop - fontSize * (.94 + .86 * .52))}px`);
      if (film instanceof HTMLElement && film.id === "film") {
        const contact = Math.max(230, innerHeight * .47, film.getBoundingClientRect().top + scrollY - innerHeight * .53);
        const contactScroll = `${contact}px`;
        title.style.setProperty("--brush-contact-scroll", contactScroll);
        film.style.setProperty("--brush-contact-scroll", contactScroll);
        film.style.setProperty("--film-brush-x", `${periodLeft / film.clientWidth * 100}%`);
        film.dataset.brushContact = "";
      }
      title.dataset.brushReady = "";
    };

    const observer = new ResizeObserver(measureDots);
    observer.observe(title);
    observer.observe(opening);
    window.addEventListener("resize", measureDots);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureDots);
      delete title.dataset.brushReady;
      if (film instanceof HTMLElement && film.id === "film") {
        delete film.dataset.brushContact;
        film.style.removeProperty("--brush-contact-scroll");
        film.style.removeProperty("--film-brush-x");
      }
    };
  }, [root]);
}
