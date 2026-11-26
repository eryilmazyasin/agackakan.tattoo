"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { PropsWithChildren } from "react";
import { scrollToSection } from "@/components/SectionLink";
import { site } from "@/content/site";

import styles from "./IntroOverlay.module.css";

const replaySelector = "button[data-replay-intro]";

export function IntroOverlay({ children }: PropsWithChildren) {
  const [isPlaying, setIsPlaying] = useState(true);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const replayButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!isPlaying) {
      replayButton.current?.focus({ preventScroll: true });
      replayButton.current = null;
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

    page.inert = true;
    overlay.focus({ preventScroll: true });
    return () => { page.inert = false; };
  }, [isPlaying]);

  return (
    <>
      {isPlaying && (
        <div
          ref={curtain}
          className={styles.overlay}
          data-intro-curtain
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
            <p className={styles.signature}>{site.artist}<span aria-hidden="true">·</span>İstanbul</p>
          </div>
          <button className={styles.skip} type="button" onClick={() => setIsPlaying(false)}>
            İntroyu Geç <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
      <div
        ref={content}
        className={`prototype ${styles.content}`}
        onClick={(event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const button = target.closest<HTMLButtonElement>(replaySelector);
          if (!button) return;
          replayButton.current = button;
          setIsPlaying(true);
        }}
      >
        {children}
      </div>
    </>
  );
}
