import type { Metadata } from "next";
import { site } from "./site";

export function getServicesMetadata(title: string, description: string, url: string): Metadata {
  const images = ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: site.name, locale: "tr_TR", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
