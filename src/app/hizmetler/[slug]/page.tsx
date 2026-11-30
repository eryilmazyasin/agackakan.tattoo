import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide } from "@/content/guides";
import { siteUrl } from "@/content/seo";
import { services } from "@/content/services";
import { getServicesMetadata } from "@/content/servicesSeo";
import { artworks, site } from "@/content/site";
import type { ServicePageProps } from "./page.types";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return getServicesMetadata(service.name, service.description, `/hizmetler/${slug}`);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const artwork = artworks.find(({ id }) => id === service.artworkId);
  const guide = getGuide(service.guideSlug);
  const url = new URL(`/hizmetler/${slug}`, siteUrl).href;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${url}#service`, url, name: service.name, description: service.description,
        provider: { "@id": new URL("/#studio", siteUrl).href, "@type": "LocalBusiness", name: site.name, url: siteUrl.href },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: siteUrl.href },
          { "@type": "ListItem", position: 2, name: "Dövme Hizmetleri", item: new URL("/hizmetler", siteUrl).href },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <article className="guide-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav className="guide-breadcrumb" aria-label="İçerik yolu">
        <Link href="/">Ana sayfa</Link><span aria-hidden="true">/</span>
        <Link href="/hizmetler">Dövme Hizmetleri</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{service.name}</span>
      </nav>
      <header className={artwork ? "guide-article-heading" : "guide-index-heading"}>
        <div>
          <p className="eyebrow">{site.location}</p>
          <h1>{service.name}</h1>
          <p className="guide-deck">{service.description}</p>
          <a className="text-link" href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp’tan yaz</a>
        </div>
        {artwork && (
          <figure>
            <Image src={artwork.src} alt={artwork.alt} width={artwork.width} height={artwork.height} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1440px) 35vw, 505px" loading="eager" />
            <figcaption>Portföyden · {artwork.title}</figcaption>
          </figure>
        )}
      </header>
      <div className="guide-prose">
        {service.sections.map(({ title, text }) => (
          <section key={title}><h2>{title}</h2><p>{text}</p></section>
        ))}
        <div className="guide-contact">
          <h2>Stüdyoya ulaş</h2>
          <p>{service.contactPrompt}</p>
          <address>{site.contact.address.join(" ")}</address>
          <p><a className="text-link" href={site.contact.maps} target="_blank" rel="noopener noreferrer">Yol tarifi al</a></p>
        </div>
      </div>
      {guide && (
        <section className="guide-related" aria-labelledby="ilgili-rehber">
          <h2 id="ilgili-rehber">İlgili rehber</h2>
          <Link className="text-link" href={`/rehber/${guide.slug}`}>{guide.title}</Link>
        </section>
      )}
    </article>
  );
}
