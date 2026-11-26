import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionLink } from "@/components/SectionLink";

export function GuideShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="guide-shell">
    <SectionLink className="skip-link" href="#rehber-icerik">İçeriğe geç</SectionLink>
    <SiteHeader />
    <main id="rehber-icerik">{children}</main>
    <SiteFooter />
  </div>;
}
