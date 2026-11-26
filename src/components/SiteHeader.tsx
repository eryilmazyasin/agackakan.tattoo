import Image from "next/image";
import { SectionLink } from "@/components/SectionLink";
import { site } from "@/content/site";

import type { SiteHeaderProps } from "./SiteHeader.types";

export function SiteHeader({ replayScene = false }: SiteHeaderProps) {
  return (
    <header id="sayfa-basi" className="site-header">
      <a href="/" className="brand" aria-label="Ağaçkakan Tattoo, ana sayfa">
        <Image src={site.logo} width={80} height={81} alt="Ağaçkakan Tattoo orijinal logosu" loading="eager" />
      </a>
      <div className="header-links">
        <nav className="site-navigation" aria-label="Ana gezinme">
          <SectionLink href={replayScene ? "#eserler" : "/#eserler"}>Eserler</SectionLink>
          <SectionLink href={replayScene ? "#sanatci" : "/#sanatci"}>Sanatçı</SectionLink>
        </nav>
        {replayScene && <button className="scene-replay" type="button" data-replay-hero data-replay-intro aria-label="Sahne ↻ · Giriş sekansını tekrar oynat">Sahne <span aria-hidden="true">↻</span></button>}
        <a className="appointment" data-cursor="RANDEVU" data-magnetic href={site.appointment} target="_blank" rel="noopener noreferrer">Randevu al</a>
      </div>
    </header>
  );
}
