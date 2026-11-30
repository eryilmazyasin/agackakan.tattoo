import Image from "next/image";
import { site } from "@/content/site";
import { ArtistBlueprint } from "./ArtistBlueprint";
import { ArtistMotion } from "./ArtistMotion";

export function ArtistProcess() {
  const { portrait } = site.images;
  return (
    <section id="sanatci" className="artist-section film-grain-section" aria-labelledby="artist-title">
      <div className="film-grain" aria-hidden="true" />
      <ArtistMotion>
        <div className="artist-layout">
          <div className="artist-story">
            <h2 className="artist-name" id="artist-title" data-reveal>
              {["Barış", "Çakmak."].map((name) => (
                <span className="reveal-line" key={name}>
                  <span>{name}
                    <svg className="artist-impact-sparks" viewBox="-12 -36 68 52" fill="none" aria-hidden="true">
                      <g stroke="currentColor" strokeLinecap="round" strokeWidth="2">
                        <path d="M3 -6 12 -27 M9 -3 30 -16 M12 1 46 -4 M7 5 24 12 M-2 -5 -7 -17" />
                      </g>
                      <circle r="3" fill="#fff3ce" />
                    </svg>
                  </span>
                </span>
              ))}
            </h2>
            <div className="artist-biography"><p>Kişiye özel dövme<br />tasarımı ve uygulama.</p></div>
            <p className="artist-process-copy">Barış Çakmak, uzun yıllardır profesyonel olarak dövme tasarımı ve uygulaması yapıyor. Yıllar içinde edindiği deneyimi, her kişinin hikâyesine ve bedenine özel tasarımlara yansıtıyor. İlk fikirden son çizgiye kadar, her çalışmayı detaylara verdiği özenle şekillendiriyor.</p>
          </div>
          <figure className="artist-composition" data-parallax="20">
            <div className="artist-canvas" data-reveal>
              <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} sizes="(max-width: 767px) 90vw, 54vw" />
              <ArtistBlueprint />
            </div>
            <figcaption>Tasarımdan uygulamaya. Her çizgide bir karar.</figcaption>
          </figure>
        </div>
      </ArtistMotion>
    </section>
  );
}
