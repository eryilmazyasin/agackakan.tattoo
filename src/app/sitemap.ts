import type { MetadataRoute } from "next";
import { guides } from "@/content/guides";
import { getGuideImage } from "@/content/guidesSeo";
import { services } from "@/content/services";
import { artworks } from "@/content/site";
import { indexable, siteUrl } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Include only the canonical page; don't invent content modification dates.
  // Guide modification dates track their editorial publication, never the build time.
  return indexable ? [
    { url: siteUrl.href, images: artworks.map((artwork) => new URL(artwork.src, siteUrl).href) },
    { url: new URL("/hizmetler", siteUrl).href },
    ...services.map((service) => {
      const artwork = artworks.find(({ id }) => id === service.artworkId);
      return {
        url: new URL(`/hizmetler/${service.slug}`, siteUrl).href,
        images: artwork ? [new URL(artwork.src, siteUrl).href] : undefined,
      };
    }),
    { url: new URL("/rehber", siteUrl).href },
    ...guides.map((guide) => ({ url: new URL(`/rehber/${guide.slug}`, siteUrl).href, lastModified: guide.publishedAt, images: [new URL(getGuideImage(guide).src, siteUrl).href] })),
  ] : [];
}
