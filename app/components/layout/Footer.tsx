import * as React from "react";
import { Link } from "react-router";
import { Container } from "./container";

interface FooterColumn {
  id: string;
  title: string;
  links: {
    label: string;
    href: string;
    badge?: string;
  }[];
}

interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  href: string;
  iconPath: string;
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

const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@jawedjewellers.demo",
    href: "#social-instagram",
    iconPath:
      "M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm8.75 2.75a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    handle: "pinterest.demo/jawedjewellers",
    href: "#social-pinterest",
    iconPath:
      "M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5 1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.17-1.89 3.17-4.61 0-2.41-1.73-4.1-4.2-4.1-2.86 0-4.54 2.15-4.54 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.3 2.4-6.33 6.92-6.33 3.63 0 6.46 2.59 6.46 6.05 0 3.61-2.28 6.51-5.44 6.51-1.06 0-2.06-.55-2.4-1.2l-.65 2.49c-.24.91-.88 2.05-1.31 2.75.99.31 2.04.47 3.13.47 5.52 0 10-4.48 10-10S17.52 2 12 2z",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "youtube.demo/@jawedjewellers",
    href: "#social-youtube",
    iconPath:
      "M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 002.42 7.19C1.96 8.91 1.96 12.5 1.96 12.5s0 3.59.46 5.31a2.75 2.75 0 001.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 001.94-1.95c.46-1.72.46-5.31.46-5.31s0-3.59-.46-5.31zM10 15.65V9.35l5.25 3.15L10 15.65z",
  },
  {
    id: "x",
    name: "X",
    handle: "@jawedjewellers",
    href: "#social-x",
    iconPath:
      "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

export const Footer: React.FC = () => {
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>({});
  const [email, setEmail] = React.useState("");
  const [newsletterError, setNewsletterError] = React.useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = React.useState<string | null>(null);
  const [socialNotice, setSocialNotice] = React.useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setSubscribedEmail(null);
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    setNewsletterError(null);
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    channel: SocialChannel,
  ) => {
    e.preventDefault();
    setSocialNotice(
      `Demo preview: ${channel.name} (${channel.handle}) is a fictional showroom profile with no external integration.`,
    );
  };

  return (
    <footer
      aria-label="Storefront Footer"
      className="border-t border-neutral-200 bg-neutral-900 text-neutral-300 mt-auto font-sans"
      data-testid="luxury-footer"
    >
      {/* Upper Brand & Newsletter Sign-Up Section */}
      <div className="border-b border-neutral-800 bg-neutral-950/70 py-8 sm:py-10">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white">
                JAWED JEWELLERS
              </span>
              <p className="text-xs text-neutral-400 mt-1">
                Independent Luxury Jewellery Demonstration Platform · Jawed Web Studio
              </p>
              <p className="text-[11px] text-amber-300/90 mt-1.5">
                Fictional Demo Environment · Mumbai · New Delhi · Bengaluru
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="max-w-xl mx-auto lg:ml-auto lg:mr-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2.5 text-center sm:text-left">
                  <label
                    htmlFor="footer-newsletter-email"
                    className="font-serif text-base sm:text-lg font-medium text-amber-200"
                  >
                    Private Atelier Newsletter
                  </label>
                  <span className="text-[11px] text-neutral-400">
                    Seasonal collection previews (demonstration form)
                  </span>
                </div>

                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  data-testid="footer-newsletter-form"
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                >
                  <input
                    id="footer-newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                    }}
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(newsletterError)}
                    aria-describedby={
                      newsletterError
                        ? "footer-newsletter-error"
                        : subscribedEmail
                          ? "footer-newsletter-success"
                          : undefined
                    }
                    data-testid="footer-newsletter-input"
                    className="flex-1 min-h-[44px] px-3.5 rounded-md bg-neutral-900 border border-neutral-700 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    data-testid="footer-newsletter-submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-md bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>

                {newsletterError && (
                  <p
                    id="footer-newsletter-error"
                    role="alert"
                    data-testid="footer-newsletter-error"
                    className="mt-2 text-xs text-rose-300"
                  >
                    {newsletterError}
                  </p>
                )}

                {subscribedEmail && (
                  <p
                    id="footer-newsletter-success"
                    role="status"
                    data-testid="footer-newsletter-success"
                    className="mt-2 text-xs text-emerald-300"
                  >
                    Thank you — {subscribedEmail} has been recorded in this demonstration preview (no external emails are sent).
                  </p>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main 4-Column Navigation / Mobile Accordions */}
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
                <h3 className="hidden md:block font-serif text-sm font-semibold tracking-wider uppercase text-amber-200 mb-4">
                  {col.title}
                </h3>

                <button
                  type="button"
                  onClick={() => toggleSection(col.id)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="md:hidden flex items-center justify-between w-full py-3 min-h-[44px] text-left font-serif text-sm font-semibold tracking-wider uppercase text-amber-200 focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer"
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
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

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
                            <span className="inline-block px-1.5 py-0.5 rounded-xs bg-[#064e3b] text-white text-[9px] font-semibold">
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

      {/* Bottom Copyright & Social Media Links */}
      <div className="border-t border-neutral-800 bg-neutral-950 py-8">
        <Container size="lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-400 text-center md:text-left">
            <div data-testid="footer-copyright">
              <p className="text-neutral-300">
                &copy; 2026 Jawed Jewellers. All rights reserved. Engineered by Jawed Web Studio.
              </p>
              <p className="mt-1 text-[11px] text-neutral-500">
                Demonstration platform. All pricing, inventory, and showroom entities are fictional demonstration data.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2">
              <nav
                aria-label="Social Media Links"
                data-testid="footer-social-links"
                className="flex items-center gap-2"
              >
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    aria-label={`${channel.name} (${channel.handle})`}
                    data-testid={`footer-social-${channel.id}`}
                    onClick={(e) => handleSocialClick(e, channel)}
                    className="w-11 h-11 rounded-full border border-neutral-800 bg-neutral-900 hover:border-amber-400/60 hover:text-amber-300 text-neutral-300 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <svg
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d={channel.iconPath} />
                    </svg>
                  </a>
                ))}
              </nav>

              {socialNotice && (
                <p
                  role="status"
                  data-testid="footer-social-notice"
                  className="text-[11px] text-amber-200/90 max-w-md md:text-right"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
