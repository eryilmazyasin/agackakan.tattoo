"use client";

import { useState } from "react";

export function ArtistBlueprint() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div className="artist-blueprint" id="artist-blueprint" aria-hidden="true" data-visible={visible}>
        <span>Çizgi</span>
        <span>Kompozisyon</span>
        <i /><i /><i />
      </div>
      <button className="blueprint-control" type="button" aria-controls="artist-blueprint" aria-pressed={visible} onClick={() => setVisible(!visible)}>Çizim katmanı <span aria-hidden="true">{visible ? "−" : "+"}</span></button>
    </>
  );
}
