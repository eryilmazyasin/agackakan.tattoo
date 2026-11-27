import type { Metadata } from "next";
import type { Guide } from "./guides.types";
import { artworks, site } from "./site";
import { siteUrl } from "./seo";

export function getGuideImage(guide: Guide) {
  if (guide.processImage) {
    return {
      ...site.images[guide.processImage],
      caption: guide.processImage === "stencil"
        ? "Barış Çakmak’ın stencil ile uygulama sürecinden"
        : "Barış Çakmak’ın dövme uygulamasından bir detay",
    };
  }

  // Each editorial illustration references an actual portfolio work, not an invented result.
  const artwork = artworks.find((item) => item.id === guide.artworkId) ?? artworks[0];
  return { ...artwork, caption: `Portföyden: ${artwork.title}` };
}

export function getGuideMetadata(guide: Guide): Metadata {
  const url = `/rehber/${guide.slug}`;
  const images = [{ url: `${url}/opengraph-image`, width: 1200, height: 630, type: "image/png", alt: `${guide.title} — ${site.name}` }];
  return {
    title: guide.seoTitle, description: guide.description, category: guide.category,
    authors: [{ name: site.name }], alternates: { canonical: url },
    openGraph: { type: "article", title: guide.seoTitle, description: guide.description, url, siteName: site.name, locale: "tr_TR", publishedTime: guide.publishedAt, modifiedTime: guide.publishedAt, authors: [site.name], section: guide.category, images },
    twitter: { card: "summary_large_image", title: guide.seoTitle, description: guide.description, images },
  };
}

export function getGuideStructuredData(guide: Guide) {
  const url = new URL(`/rehber/${guide.slug}`, siteUrl).href;
  const image = getGuideImage(guide);
  return {
    "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", "@id": `${url}#article`, mainEntityOfPage: url, headline: guide.title, description: guide.description, image: new URL(image.src, siteUrl).href, inLanguage: "tr-TR", datePublished: guide.publishedAt, dateModified: guide.publishedAt,
        articleSection: guide.category,
        isPartOf: { "@id": new URL("/rehber#collection", siteUrl).href },
        author: { "@type": "Organization", "@id": new URL("/#studio", siteUrl).href, name: site.name, url: siteUrl.href },
        publisher: { "@type": "Organization", "@id": new URL("/#studio", siteUrl).href, name: site.name, url: siteUrl.href, logo: { "@type": "ImageObject", url: new URL(site.logo, siteUrl).href } } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: siteUrl.href },
        { "@type": "ListItem", position: 2, name: "Dövme Rehberi", item: new URL("/rehber", siteUrl).href },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ] },
    ],
  };
}
