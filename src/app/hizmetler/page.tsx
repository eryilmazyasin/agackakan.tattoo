import Link from "next/link";
import { services } from "@/content/services";
import { getServicesMetadata } from "@/content/servicesSeo";

const title = "Dövme Hizmetleri";
const description = "Esenler’de minimal, fine line, renkli, Old School, gerçekçi, geometrik, siyah-gri ve diğer dövme tarzlarını keşfet. Tasarımını Barış Çakmak ile planla.";

export const metadata = getServicesMetadata(title, description, "/hizmetler");

export default function ServicesIndex() {
  return (
    <div className="guide-index">
      <div className="guide-index-heading">
        <h1>{title}</h1>
        <p>Minimal bir çizgiden renkli bir tam kola kadar farklı dövme tarzlarını keşfet. Beğendiğin tarzı seçip fikrini Esenler’deki stüdyoda Barış Çakmak ile konuş.</p>
      </div>
      <div className="guide-list">
        {services.map((service) => (
          <Link key={service.slug} href={`/hizmetler/${service.slug}`} className="guide-preview">
            <h2>{service.name}</h2>
            <p>{service.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
