"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { PropsWithChildren } from "react";
import { scrollToSection } from "@/components/SectionLink";
import { site } from "@/content/site";

import styles from "./IntroOverlay.module.css";

export function IntroOverlay({ children }: PropsWithChildren) {
  const [isPlaying, setIsPlaying] = useState(true);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);


  useLayoutEffect(() => {
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const reloading = navigation?.type === "reload";
    if (reloading) {
      // Browsers can restore the saved offset after hydration; reset again as the curtain lifts.
      if (window.location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (!isPlaying) {
      const { pathname, search, hash } = window.location;
      if (search || hash) {
        // Old links still reach their section once the intro releases focus and scrolling.
        const section = document.getElementById(hash.slice(1));
        window.history.replaceState(window.history.state, "", pathname);
        if (section) scrollToSection(section);
      }
      return;
    }

    const overlay = curtain.current;
    const page = content.current;
    if (!overlay || !page) return;

    // CSS starts at first paint, so the curtain can finish before hydration on a slow load.
    if (getComputedStyle(overlay).visibility === "hidden") {
      setIsPlaying(false);
      return;
    }

    const restoration = history.scrollRestoration;
    if (reloading) history.scrollRestoration = "manual";
    page.inert = true;
    overlay.focus({ preventScroll: true });
    return () => {
      page.inert = false;
      if (reloading) history.scrollRestoration = restoration;
    };
  }, [isPlaying]);

  return (
    <>
      {/* Keep the curtain mounted so dismissing it leaves the server-rendered subtree in place. */}
      <div
        ref={curtain}
        className={isPlaying ? styles.overlay : undefined}
        data-intro-curtain={isPlaying ? "" : undefined}
        hidden={!isPlaying}
        role="dialog"
        aria-modal="true"
        aria-label="Sinematik giriş"
        tabIndex={-1}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setIsPlaying(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsPlaying(false);
          if (event.key === "Tab") {
            event.preventDefault();
            event.currentTarget.querySelector("button")?.focus({ preventScroll: true });
          }
        }}
      >
        <div className={styles.smoke} aria-hidden="true" />
        <div className={styles.scene}>
          <i className={styles.needle} aria-hidden="true" />
          <div className={styles.identity}>
            <Image className={styles.logo} src={site.logo} alt={site.name} width={128} height={129} sizes="clamp(78px, 16vmin, 128px)" loading="eager" fetchPriority="high" />
            <p className={styles.signature}>{site.artist}<span aria-hidden="true">·</span>İstanbul</p>
          </div>
        </div>
        <button className={styles.skip} type="button" onClick={() => setIsPlaying(false)}>
          İntroyu Geç <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div ref={content} className={`prototype ${styles.content}`}>
        {children}
      </div>
    </>
  );
}
