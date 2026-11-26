"use client";

import { useRef, useState } from "react";
import { useParallax } from "../OpeningMotion/useParallax";
import { ArtworkViewer } from "./ArtworkViewer";
import type { PortfolioExperienceProps, SelectedArtwork } from "./PortfolioExperience.types";

const filters = [
  ["all", "Tümü"],
  ["tam-kol", "Tam Kol"],
  ["ön-kol", "Ön Kol"],
  ["black-grey", "Black & Grey"],
  ["realistic", "Realistik"],
  ["geometric", "Geometric"],
] as const;

export function PortfolioExperience({ children, featured, artworks }: PortfolioExperienceProps) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  const [selected, setSelected] = useState<SelectedArtwork | null>(null);

  // One brief pause lets the eye follow the full sleeve into its geometric details.
  // The previous pinned sequence now follows natural scrolling without stopping the page.
  // Alternating lateral entrances underline the different scales of the selected works.
  // The same rhythm now comes from alternating parallax depths rather than entrance offsets.
  useParallax(root);

  function openArtwork(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("button[data-artwork-id]");
    if (!button || !root.current?.contains(button)) return;
    const artwork = artworks.find((item) => item.id === button.dataset.artworkId);
    const sourceElement = button.querySelector<HTMLElement>("[data-artwork-image]") ?? root.current.querySelector<HTMLElement>(`.work-button[data-artwork-id="${button.dataset.artworkId}"] [data-artwork-image]`);
    if (artwork && sourceElement) setSelected({ artwork, sourceElement, sourceButton: button });
  }

  function aimSpotlight(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
    const card = event.target.closest<HTMLElement>(".featured-artwork .work-image");
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div ref={root} className="portfolio-experience" data-filter={filter} onClickCapture={openArtwork} onPointerMove={aimSpotlight}>
      {featured}
      <div className="gallery-filters" role="group" aria-label="Eser kategorileri">
        {filters.map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} aria-controls="works-gallery" onClick={() => setFilter(value)}>{label}</button>)}
      </div>
      {children}
      {selected && <ArtworkViewer key={selected.artwork.id} {...selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
