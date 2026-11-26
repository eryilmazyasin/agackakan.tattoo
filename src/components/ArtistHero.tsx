import Image from "next/image";
import { OpeningMotion } from "@/components/OpeningMotion/OpeningMotion";
import { ImpactBurst } from "@/components/OpeningMotion/ImpactBurst";
import { StencilComparison } from "@/components/OpeningMotion/StencilComparison";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionLink } from "@/components/SectionLink";
import { site } from "@/content/site";

export function ArtistHero() {
  const { artist, hands } = site.images;
  return (
    <section id="acilis" className="film-grain-section" aria-label="Ağaçkakan Tattoo">
      <OpeningMotion variant="artist">
        <div className="film-grain" aria-hidden="true" />
        <div className="artist-backdrop" aria-hidden="true">
          <div className="artist-calibration">
            <i /><i /><i /><i />
          </div>
          <div className="artist-watermark" data-parallax="20" data-parallax-axis="x">Ağaçkakan</div>
        </div>
        <div className="artist-photo" data-parallax="18">
          <Image src={artist.src} alt={artist.alt} fill preload sizes="(max-width: 767px) 100vw, 66vw" style={{ objectPosition: artist.focalPoint }} />
        </div>
        <div className="hero-burn" aria-hidden="true" />
        <SiteHeader localSectionLinks />
        <div className="artist-scene">
          <div className="artist-copy">
            <p className="eyebrow">{site.artist}</p>
            <div className="hero-title-frame">
              <ImpactBurst />
              <h1 className="hero-title" aria-label="Fikrinden tenine.">
                <i className="hero-title-brush" aria-hidden="true" />
                <span data-title-line>
                  <span className="hero-title-ink">F<span className="hero-ink-letter">i</span>kr<span className="hero-ink-letter">i</span>nden</span>
                </span>
                <span data-title-line>
                  <span className="hero-title-ink">ten<span className="hero-ink-letter">i</span>ne</span><span className="hero-period"><span>.</span></span>
                </span>
              </h1>
            </div>
            <div data-support className="artist-support">
              <p>Her çizgide bir karar.<br />Sana özel tasarım, elde hayat bulur.</p>
              <div className="hero-actions">
                <a className="text-link" data-cursor="RANDEVU" data-magnetic href={site.appointment} target="_blank" rel="noopener noreferrer">Randevu için yaz</a>
                <SectionLink className="hero-gallery-link" href="#eserler">Eserleri keşfet <span aria-hidden="true">↓</span></SectionLink>
              </div>
            </div>
          </div>
          <div className="hero-camera-blackout" aria-hidden="true" />
          <i className="hero-card-brush" aria-hidden="true" />
          <figure className="hands-detail" data-detail>
            <StencilComparison />
            <figcaption><span className="hands-image"><Image src={hands.src} alt={hands.alt} fill sizes="32px" style={{ objectPosition: hands.focalPoint }} /></span>Tasarımdan uygulamaya.</figcaption>
          </figure>
        </div>
      </OpeningMotion>
    </section>
  );
}
