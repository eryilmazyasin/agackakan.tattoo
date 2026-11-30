import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { Copyright } from "@/components/Copyright";
import { site } from "@/content/site";

import type { SiteFooterProps } from "./SiteFooter.types";

// Stagger the first frame so the atmosphere is already in motion when the footer appears.
const footerParticles = [
  { x: 94, y: 10, width: 3, duration: 15, delay: -5 },
  { x: 88, y: 19, width: 13, duration: 18, delay: -10 },
  { x: 98, y: 25, width: 5, duration: 19, delay: -4 },
  { x: 78, y: 14, width: 2, duration: 16, delay: -8 },
  { x: 93, y: 36, width: 16, duration: 23, delay: -13 },
  { x: 85, y: 31, width: 4, duration: 17, delay: -3 },
  { x: 97, y: 50, width: 3, duration: 21, delay: -12 },
  { x: 74, y: 29, width: 8, duration: 20, delay: -8 },
  { x: 90, y: 61, width: 4, duration: 24, delay: -8 },
  { x: 98, y: 73, width: 11, duration: 19, delay: -7 },
  { x: 66, y: 9, width: 2, duration: 21, delay: -14 },
  { x: 57, y: 43, width: 3, duration: 23, delay: -9 },
];

export function SiteFooter({ cinematic = false }: SiteFooterProps) {
  return (
    <footer className="contact-footer" id={cinematic ? "iletisim" : undefined}>
      {cinematic && (
        <div className="footer-atmosphere" aria-hidden="true">
          {footerParticles.map(({ x, y, width, duration, delay }) => (
            <span
              key={x + ":" + y}
              data-streak={width > 5 ? "" : undefined}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
              }}
            />
          ))}
        </div>
      )}
      <div className="contact-footer-details">
        <div className="contact-footer-intro">
          <h2 data-reveal={cinematic ? "" : undefined}>
            <span className="reveal-line"><span>Fikrini konuşalım<span className="footer-title-period">.</span></span></span>
          </h2>
          <div className="footer-display-links" data-reveal={cinematic ? "" : undefined}>
            <a className="footer-display-instagram" data-cursor="INSTAGRAM" href={site.appointment} target="_blank" rel="noopener noreferrer" aria-label="Ağaçkakan Tattoo Instagram profilini aç">
              <svg aria-hidden="true" viewBox="0 0 456 90" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="footer-instagram-gradient">
                    <stop stopColor="#ffcc00" />
                    <stop offset=".24" stopColor="#fe4a05" />
                    <stop offset=".5" stopColor="var(--footer-display-accent)" />
                    <stop offset=".76" stopColor="#fc01d8" />
                    <stop offset="1" stopColor="#820bff" />
                  </linearGradient>
                  <text id="footer-instagram-letters" x="2" y="75">INSTAGRAM</text>
                </defs>
                <use href="#footer-instagram-letters" className="footer-letter-outline" />
                <g className="footer-letter-ink">
                  <use href="#footer-instagram-letters" />
                </g>
              </svg>
              <ArrowUpRightIcon className="footer-display-arrow" weight="bold" aria-hidden="true" />
            </a>
            <a className="footer-display-whatsapp" data-cursor="WHATSAPP" href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp’tan stüdyoya yaz">
              <svg aria-hidden="true" viewBox="0 0 438 90" preserveAspectRatio="none">
                <defs>
                  <text id="footer-whatsapp-letters" x="2" y="75">WHATSAPP</text>
                </defs>
                <use href="#footer-whatsapp-letters" className="footer-letter-outline" />
                <g className="footer-letter-ink">
                  <use href="#footer-whatsapp-letters" />
                </g>
              </svg>
              <ArrowUpRightIcon className="footer-display-arrow" weight="bold" aria-hidden="true" />
            </a>
          </div>
          <address>
            <p>
              {site.contact.address.map((part, index) => (
                <Fragment key={part}>
                  {index > 0 && " "}
                  <span>{part}</span>
                </Fragment>
              ))}
            </p>
            <div className="footer-address-links">
              <a href={site.contact.maps} target="_blank" rel="noopener noreferrer">
                <MapPinIcon size={16} aria-hidden="true" />
                <span>Yol tarifi al</span>
              </a>
              <a className="footer-phone-link" href={site.contact.telephone}>
                <PhoneIcon size={16} aria-hidden="true" />
                <span>{site.contact.phone}</span>
              </a>
            </div>
          </address>
        </div>
      </div>
      <div className="guide-footer">
        <Link href="/">{site.name}</Link>
        <Link href="/hizmetler">Dövme Hizmetleri</Link>
        <Link href="/rehber">Dövme Rehberi</Link>
        <div className="footer-credits">
          <Copyright />
          <a
            href="https://yasineryilmaz.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Site geliştiricisi, yasineryilmaz.com"
          >
            yasineryilmaz.com
            <ArrowUpRightIcon size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
