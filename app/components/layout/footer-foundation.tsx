import * as React from "react";
import { Link } from "react-router";
import { Container } from "./container";

interface FooterColumn {
  id: string;
  title: string;
  links: {
    label: string;
    href: string;
    isExternal?: boolean;
    badge?: string;
  }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "knowledge",
    title: "Jewellery Knowledge",
    links: [
      { label: "Gold Purity Standards (14KT/18KT/22KT)", href: "/catalogue?purity=18%20KT" },
      { label: "Diamond 4Cs Buying Guide", href: "/catalogue?gemstone=Diamond" },
      { label: "Bridal Jewellery Styling Guide", href: "/catalogue?occasion=Bridal%20%26%20Wedding" },
      { label: "Interactive Pricing Engine POC", href: "/poc/product", badge: "Active POC" },
    ],
  },
  {
    id: "services",
    title: "Showroom & Services",
    links: [
      { label: "Private Showroom Appointment", href: "/business-hub" },
      { label: "Live Virtual Consultation", href: "/business-hub" },
      { label: "Explore Full Jewellery Catalogue", href: "/catalogue" },
      { label: "Showroom Directory (3 Branches)", href: "/business-hub" },
    ],
  },
  {
    id: "locations",
    title: "Showroom Locations",
    links: [
      { label: "Bandra West Flagship — Mumbai", href: "/business-hub" },
      { label: "Connaught Place Showroom — New Delhi", href: "/business-hub" },
      { label: "Indiranagar Studio — Bengaluru", href: "/business-hub" },
      { label: "Explore Showrooms in Business Hub", href: "/business-hub" },
    ],
  },
  {
    id: "governance",
    title: "About & Governance",
    links: [
      { label: "Design System Showcase", href: "/design-system" },
      { label: "Business Hub Management", href: "/business-hub" },
      { label: "Health Endpoint (JSON)", href: "/health" },
      { label: "Demonstration Project Notice", href: "/" },
    ],
  },
];

export const FooterFoundation: React.FC = () => {
  // Mobile accordion collapse state (tracks which column is open)
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <footer
      aria-label="Storefront Footer"
      className="border-t border-neutral-200 bg-neutral-900 text-neutral-300 mt-auto"
      data-testid="luxury-footer"
    >
      {/* Upper Brand Notice */}
      <div className="border-b border-neutral-800 bg-neutral-950/60 py-6">
        <Container size="lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                JAWED JEWELLERS
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                Independent Luxury Jewellery Demonstration Platform • Jawed Web Studio
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 font-mono text-[11px]">
                Fictional Demo Environment
              </span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Multi-Column Navigation / Mobile Accordions */}
      <Container size="lg" className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-10">
          {FOOTER_COLUMNS.map((col) => {
            const isOpen = !!openSections[col.id];
            const contentId = `footer-col-${col.id}`;

            return (
              <div
                key={col.id}
                className="border-b border-neutral-800 md:border-b-0 pb-4 md:pb-0"
                data-testid={`footer-column-${col.id}`}
              >
                {/* Desktop Heading (static) */}
                <h3 className="hidden md:block font-serif text-sm font-semibold tracking-wider uppercase text-amber-200 mb-4">
                  {col.title}
                </h3>

                {/* Mobile Heading Button (accordion toggle) */}
                <button
                  type="button"
                  onClick={() => toggleSection(col.id)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="md:hidden flex items-center justify-between w-full py-3 min-h-[44px] text-left font-serif text-sm font-semibold tracking-wider uppercase text-amber-200 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  data-testid={`btn-footer-accordion-${col.id}`}
                >
                  <span>{col.title}</span>
                  <svg
                    className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Column Links: open on desktop, collapsible on mobile */}
                <div
                  id={contentId}
                  className={`${isOpen ? "block" : "hidden"} md:block pt-2 md:pt-0`}
                >
                  <ul className="space-y-2.5 text-xs text-neutral-400">
                    {col.links.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          to={link.href}
                          className="hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 min-h-[32px] py-1"
                        >
                          <span>{link.label}</span>
                          {link.badge && (
                            <span className="inline-block px-1.5 py-0.2 rounded-xs bg-[#064e3b] text-white text-[9px] font-semibold">
                              {link.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Bottom Copyright & Technical Attribution */}
      <div className="border-t border-neutral-800 bg-neutral-950 py-8">
        <Container size="lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500 text-center md:text-left">
            <div>
              <p>&copy; {new Date().getFullYear()} Jawed Jewellers. Engineered by Jawed Web Studio.</p>
              <p className="mt-1 text-[11px] text-neutral-600">
                Demonstration platform. All pricing, inventory, and showroom entities are fictional demonstration data.
              </p>
            </div>

            <div className="text-[11px] text-neutral-400 text-center md:text-right font-mono">
              React Router Framework Mode v8 • Cloudflare Workers SSR
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};
