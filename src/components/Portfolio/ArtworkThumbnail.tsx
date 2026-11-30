import Image from "next/image";
import type { CSSProperties } from "react";
import type { ArtworkThumbnailProps } from "./Portfolio.types";

export function ArtworkThumbnail({ artwork, featured = false }: ArtworkThumbnailProps) {
  const visibleWidth = artwork.width - (artwork.cropRight ?? 0);
  const categories = artwork.category.split(" / ").map((category) => category.toLocaleLowerCase("tr").replace(" & ", "-").replace(/ /g, "-")).join(" ");
  const imageStyle: CSSProperties = { objectPosition: artwork.focalPoint };
  const imageSizes = featured ? "(max-width: 767px) 90vw, 44vw" : "(max-width: 767px) calc((100vw - 54px) / 2), 38vw";
  return (
    <figure className={featured ? "featured-artwork" : `work work-${artwork.id}`} data-parallax={featured ? "24" : "36"} data-categories={categories} style={{ "--work-ratio": visibleWidth / artwork.height, "--work-image-width": `${artwork.width / visibleWidth * 100}%` } as CSSProperties}>
      <button type="button" className="work-button" data-cursor="İNCELE" data-reveal={featured ? undefined : ""} data-artwork-id={artwork.id} aria-label={`${artwork.title} Tam fotoğrafı incele`} aria-haspopup="dialog">
        <span className="work-image" data-artwork-image>
          {/* The crop belongs to the container; Next.js fill images must retain their own 100% width. */}
          <span className="work-image-content">
            {/* Load the visible layer ahead of scrolling so mobile gallery navigation never lands on empty frames. */}
            {/* Keep the featured frame eager. The browser starts lazy gallery requests before the viewport reaches them. */}
            <Image loading={featured ? "eager" : "lazy"} className="work-monochrome" src={artwork.src} alt={artwork.alt} fill sizes={imageSizes} style={imageStyle} />
            <Image className="work-color" src={artwork.src} alt="" aria-hidden="true" fill sizes={imageSizes} style={imageStyle} />
          </span>
          <span className="needle-corners" aria-hidden="true"><i /><i /><i /><i /></span>
        </span>
      </button>
      <figcaption><div><span className="work-title">{artwork.title}</span><span className="work-category">{artwork.category}</span></div></figcaption>
    </figure>
  );
}
