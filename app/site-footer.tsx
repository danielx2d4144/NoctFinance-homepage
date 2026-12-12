import { BrandWordmark } from "./brand-wordmark";
import { FooterAccordions, type FooterAccordionGroup, type FooterLink } from "./footer-accordions";
import { SocialLinks } from "./social-links";
import { CONTACT_EMAIL, VELA_DOCS } from "./site";

const MEDIA_KIT_URL =
  "https://drive.google.com/drive/folders/18C6fGByZtw_a94sECko-e4sZ7bYu1vX7?usp=sharing";

const PRODUCT_LINKS: FooterLink[] = [
  { label: "Privacy", href: "#privacy" },
  { label: "Protocol", href: "#spec" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Join the waitlist", href: "#waitlist" },
];

const RESOURCE_LINKS: FooterLink[] = [
  { label: "Vela docs", href: VELA_DOCS, external: true },
  { label: "Media kit", href: MEDIA_KIT_URL, external: true },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Risk disclosures", href: "/risk-disclosures" },
];

const MOBILE_GROUPS: FooterAccordionGroup[] = [
  {
    title: "Explore",
    sections: [
      { label: "PRODUCT", links: PRODUCT_LINKS },
      { label: "RESOURCES", links: RESOURCE_LINKS },
    ],
  },
  { title: "Legal", sections: [{ links: LEGAL_LINKS }] },
];

function FooterLinks({ label, links }: { label: string; links: readonly FooterLink[] }) {
  return (
    <div className="site-footer-column">
      <h2 className="site-footer-heading">{label}</h2>
      <nav className="site-footer-links" aria-label={`${label.toLowerCase()} links`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function SiteFooter() {
  return (
    <div className="footer-wrap reveal">
      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <a className="site-footer-brand-link" href="/" aria-label="NoctFinance — home">
              <BrandWordmark />
            </a>
            <p className="site-footer-description">
              Confidential lending, powered by Horizen Vela. Balances and borrowing stay off the
              public record, with compliance built in.
            </p>
            <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="site-footer-desktop-columns">
            <FooterLinks label="PRODUCT" links={PRODUCT_LINKS} />
            <FooterLinks label="RESOURCES" links={RESOURCE_LINKS} />
            <div className="site-footer-column site-footer-desktop-social">
              <h2 className="site-footer-heading">SOCIAL</h2>
              <SocialLinks />
            </div>
            <FooterLinks label="LEGAL" links={LEGAL_LINKS} />
          </div>

          <FooterAccordions groups={MOBILE_GROUPS} />

          <div className="site-footer-column site-footer-mobile-social">
            <h2 className="site-footer-heading">SOCIAL</h2>
            <SocialLinks />
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>NoctFinance © 2026</span>
          <span>Private by default, auditable by design.</span>
        </div>
      </footer>
    </div>
  );
}
