"use client";

import type { MouseEvent } from "react";
import type { SectionLinkProps } from "./SectionLink.types";

export function scrollToSection(section: HTMLElement) {
  if (section.tabIndex < 0 && !section.hasAttribute("tabindex")) section.tabIndex = -1;
  section.focus({ preventScroll: true });
  section.scrollIntoView();
}

export function SectionLink({ href, ...props }: SectionLinkProps) {
  function followSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.currentTarget;
    if (link.origin !== window.location.origin || link.pathname !== window.location.pathname || !link.hash) return;

    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    // Keep the native link as a fallback and handle same-page jumps without a history entry.
    event.preventDefault();
    if (window.location.search || window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname);
    }
    scrollToSection(section);
  }

  return <a {...props} href={href} onClick={followSection} />;
}
