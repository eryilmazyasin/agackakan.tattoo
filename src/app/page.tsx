import { CinematicAtmosphere } from "@/components/CinematicAtmosphere/CinematicAtmosphere";
import { ArtistHero } from "@/components/ArtistHero";
import { IntroOverlay } from "@/components/IntroOverlay/IntroOverlay";
import { TattooFilm } from "@/components/TattooFilm";
import { SiteFooter } from "@/components/SiteFooter";
import { Portfolio } from "@/components/Portfolio/Portfolio";
import { SectionLink } from "@/components/SectionLink";
import { ArtistProcess } from "@/components/ArtistProcess/ArtistProcess";
import { artworks, prototypeLayers, site } from "@/content/site";
import { structuredData } from "@/content/seo";

export default function TattooPortfolio() {
  return (
    <IntroOverlay>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <SectionLink className="skip-link" href="#eserler" style={{ zIndex: prototypeLayers.skipLink }}>Eserlere geç</SectionLink>
      <CinematicAtmosphere />
      <main>
        <ArtistHero />
        <TattooFilm />
        <Portfolio artworks={artworks} />
        <ArtistProcess />
      </main>
      <SiteFooter cinematic />
      <nav className="mobile-contact-dock" aria-label="Hızlı erişim" style={{ zIndex: prototypeLayers.contactDock }}>
        <SectionLink href="#eserler">Eserler</SectionLink><a href={site.appointment} target="_blank" rel="noopener noreferrer">Randevu için yaz</a>
      </nav>
    </IntroOverlay>
  );
}
