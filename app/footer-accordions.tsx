"use client";

import { useState } from "react";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterAccordionGroup = {
  title: string;
  sections: readonly {
    label?: string;
    links: readonly FooterLink[];
  }[];
};

export function FooterAccordions({ groups }: { groups: readonly FooterAccordionGroup[] }) {
  const [openGroups, setOpenGroups] = useState<string[]>([]);

  const toggleGroup = (title: string) => {
    setOpenGroups((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
  };

  return (
    <div className="site-footer-mobile-nav">
      {groups.map((group) => {
        const isOpen = openGroups.includes(group.title);
        const panelId = `site-footer-${group.title.toLowerCase().replace(/\s+/g, "-")}`;

        return (
          <section className="site-footer-accordion" key={group.title}>
            <button
              type="button"
              className="site-footer-accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleGroup(group.title)}
            >
              {group.title}
              <span className="site-footer-accordion-chevron" aria-hidden="true" />
            </button>
            <div
              className={`site-footer-accordion-panel${isOpen ? " is-open" : ""}`}
              id={panelId}
              aria-hidden={!isOpen}
            >
              <div className="site-footer-accordion-content">
                {group.sections.map((section, index) => (
                  <div className="site-footer-accordion-section" key={`${group.title}-${index}`}>
                    {section.label && <p className="site-footer-subheading">{section.label}</p>}
                    <nav
                      className="site-footer-links site-footer-accordion-links"
                      aria-label={`${group.title} ${section.label ?? "links"}`}
                    >
                      {section.links.map((link) => (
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
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
