import Link from "next/link";
import { InstagramLogoIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { CopyContact } from "@/components/CopyContact";
import { Copyright } from "@/components/Copyright";
import { site } from "@/content/site";

import type { SiteFooterProps } from "./SiteFooter.types";

export function SiteFooter({ cinematic = false }: SiteFooterProps) {
  return (
    <footer className="contact-footer" id={cinematic ? "iletisim" : undefined}>
      <div className="contact-footer-details">
        <div className="contact-footer-intro">
          <div><p className="eyebrow">Ağaçkakan Tattoo · {site.location}</p><h2 data-reveal={cinematic ? "" : undefined}><span className="reveal-line"><span>Fikrini konuşalım.</span></span></h2></div>
          <address><p>{site.contact.address}</p><a className="footer-map" href={site.contact.maps} target="_blank" rel="noopener noreferrer">Yol tarifi al <span aria-hidden="true">↗</span></a>{cinematic && <CopyContact label="Adres" value={site.contact.address} />}</address>
        </div>
        <div className="contact-footer-channels"><span>İletişim</span><a className="footer-social" data-cursor="RANDEVU" data-magnetic href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsappLogoIcon size={20} aria-hidden="true" /><span>WhatsApp’tan yaz</span></a>{cinematic ? <div className="footer-phone-row"><a href={site.contact.telephone}><PhoneIcon size={20} aria-hidden="true" />{site.contact.phone}</a><CopyContact label="Telefon" value={site.contact.phone} /></div> : <a href={site.contact.telephone}><PhoneIcon size={20} aria-hidden="true" />{site.contact.phone}</a>}<a className="footer-social" href={site.appointment} target="_blank" rel="noopener noreferrer"><InstagramLogoIcon size={20} aria-hidden="true" /><span>Instagram</span></a>{cinematic && <a className="footer-appointment" data-magnetic data-cursor="RANDEVU" href={site.appointment} target="_blank" rel="noopener noreferrer">Randevu al <span aria-hidden="true">↗</span></a>}</div>
      </div>
      <div className="guide-footer">
        <Link href="/">{site.name}</Link>
        <Link href="/rehber">Dövme Rehberi</Link>
        <Copyright />
      </div>
    </footer>
  );
}
