"use client";

import { InstagramLogoIcon, ListIcon, WhatsappLogoIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { SectionLink } from "@/components/SectionLink";
import { site } from "@/content/site";

import type { SiteHeaderProps } from "./SiteHeader.types";

export function SiteHeader({ localSectionLinks = false }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const mobile = window.matchMedia("(max-width: 767px)");

    function dismissOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setIsMenuOpen(false);
    }

    function dismissOnLayoutChange() {
      setIsMenuOpen(false);
    }

    document.addEventListener("pointerdown", dismissOnOutsidePointer);
    mobile.addEventListener("change", dismissOnLayoutChange);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePointer);
      mobile.removeEventListener("change", dismissOnLayoutChange);
    };
  }, [isMenuOpen]);

  return (
    <header id="sayfa-basi" className="site-header">
      <a href="/" className="brand" aria-label="Ağaçkakan Tattoo, ana sayfa">
        <Image src={site.logo} width={80} height={81} alt="Ağaçkakan Tattoo orijinal logosu" loading="eager" />
      </a>
      <div
        ref={menu}
        className="header-menu"
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false);
        }}
        onKeyDown={(event) => {
          if (!isMenuOpen || event.key !== "Escape") return;
          event.preventDefault();
          setIsMenuOpen(false);
          toggle.current?.focus();
        }}
      >
        <button
          ref={toggle}
          className="header-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <XIcon size={22} aria-hidden="true" /> : <ListIcon size={22} aria-hidden="true" />}
        </button>
        <div id={menuId} className="header-links">
          <nav
            className="site-navigation"
            aria-label="Ana gezinme"
            onClick={(event) => {
              if (isMenuOpen && event.target instanceof Element && event.target.closest("a")) setIsMenuOpen(false);
            }}
          >
            <SectionLink href={localSectionLinks ? "#eserler" : "/#eserler"}>Eserler</SectionLink>
            <SectionLink href={localSectionLinks ? "#sanatci" : "/#sanatci"}>Sanatçı</SectionLink>
            <Link href="/hizmetler">Dövme Hizmetleri</Link>
            <Link href="/rehber">Dövme Rehberi</Link>
          </nav>
          <a
            className="appointment"
            data-cursor="RANDEVU"
            data-magnetic
            href={site.appointment}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (!isMenuOpen) return;
              setIsMenuOpen(false);
              // The appointment opens a new tab, so keep focus on the menu trigger here.
              toggle.current?.focus();
            }}
          >
            Randevu al
          </a>
        </div>
      </div>
      <div className="header-social-links">
        <a
          data-cursor="INSTAGRAM"
          href={site.appointment}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ağaçkakan Tattoo Instagram profilini aç (yeni sekme)"
        >
          <InstagramLogoIcon size={22} aria-hidden="true" />
        </a>
        <a
          data-cursor="WHATSAPP"
          href={site.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp’tan stüdyoya yaz (yeni sekme)"
        >
          <WhatsappLogoIcon size={22} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
