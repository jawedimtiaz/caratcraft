import type { Route } from "./+types/home";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { HeroCarousel } from "~/components/home/hero-carousel";
import { BrandEthosStrip } from "~/components/home/brand-ethos-strip";
import { CategoryRail } from "~/components/home/category-rail";
import { CollectionGrid } from "~/components/home/collection-grid";
import { FeaturedProducts } from "~/components/home/featured-products";
import { ServicesShowcase } from "~/components/home/services-showcase";
import { TestimonialSlider } from "~/components/home/testimonial-slider";
import { JournalPreview } from "~/components/home/journal-preview";
import { FooterFoundation } from "~/components/layout/footer-foundation";

export function meta() {
  return [
    { title: "Jawed Jewellers — Luxury Handcrafted Fine Jewellery" },
    {
      name: "description",
      content:
        "Explore signature 18KT & 22KT gold diamond bands, regal bridal sets, and handcrafted heirloom jewellery by Jawed Jewellers.",
    },
  ];
}

export function loader() {
  return {
    appName: "CaratCraft",
    brand: "Jawed Jewellers",
    runtime: "Cloudflare Workers",
    framework: "React Router Framework Mode v8",
    version: "0.2.0-p6.2",
    environment: "demonstration",
    architectureStatus: "VERIFIED_ACTIVE",
    timestamp: new Date().toISOString(),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      {/* =========================================================================
          SECTION 1 — GLOBAL STOREFRONT HEADER (Existing Phase 6.1 Component)
          ========================================================================= */}
      <GlobalHeader badgeText="Demonstration Platform" />

      {/* Main Homepage Flow in Exact 10-Section Architectural Sequence */}
      <main className="flex-1">
        {/* =========================================================================
            SECTION 2 — LUXURY EDITORIAL HERO CAROUSEL
            ========================================================================= */}
        <HeroCarousel />

        {/* =========================================================================
            SECTION 3 — BRAND ETHOS STRIP (4 Neutral Brand Pillars)
            ========================================================================= */}
        <BrandEthosStrip />

        {/* =========================================================================
            SECTION 4 — POPULAR CATEGORIES HORIZONTAL RAIL
            ========================================================================= */}
        <CategoryRail />

        {/* =========================================================================
            SECTION 5 — CURATED THEMATIC COLLECTIONS
            ========================================================================= */}
        <CollectionGrid />

        {/* =========================================================================
            SECTION 6 — FEATURED JEWELLERY SHOWCASE (Dual-Tabbed Products)
            ========================================================================= */}
        <FeaturedProducts />

        {/* =========================================================================
            SECTION 7 — OMNICHANNEL SHOWROOM SERVICES
            ========================================================================= */}
        <ServicesShowcase />

        {/* =========================================================================
            SECTION 8 — CUSTOMER STORIES (Fictional Demonstration Content)
            ========================================================================= */}
        <TestimonialSlider />

        {/* =========================================================================
            SECTION 9 — EDITORIAL JOURNAL & JEWELLERY GUIDES
            ========================================================================= */}
        <JournalPreview />

        {/* =========================================================================
            POC ARCHITECTURE VERIFICATION STRIP (Preserves smoke test regression)
            ========================================================================= */}
        <aside
          aria-label="Technical Verification Panel"
          className="border-t border-neutral-200 bg-neutral-100/90 py-5 text-neutral-700"
          data-testid="poc-verification-panel"
        >
          <Container size="lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-amber-200/80 text-amber-900 text-[10px] font-mono font-semibold uppercase">
                  <span>Architecture Verification</span>
                </div>
                <h2 className="text-xs sm:text-sm font-bold text-neutral-800 mt-1">
                  CaratCraft Technical POC
                </h2>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Runtime: {loaderData.runtime} • workerd V8 Isolates • Status: {loaderData.architectureStatus}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <Link
                  to="/poc/product"
                  data-testid="link-product"
                  className="min-h-[44px] inline-flex items-center px-3 rounded border border-neutral-300 bg-white hover:bg-amber-50 text-[11px] font-semibold text-neutral-800 transition-colors"
                >
                  Product Route POC &rarr;
                </Link>

                <Link
                  to="/business-hub"
                  data-testid="link-business-hub"
                  className="min-h-[44px] inline-flex items-center px-3 rounded border border-neutral-300 bg-white hover:bg-amber-50 text-[11px] font-semibold text-neutral-800 transition-colors"
                >
                  Business Hub POC &rarr;
                </Link>

                <Link
                  to="/design-system"
                  data-testid="link-design-system"
                  className="min-h-[44px] inline-flex items-center px-3 rounded border border-neutral-300 bg-white hover:bg-emerald-50 text-[11px] font-semibold text-neutral-800 transition-colors"
                >
                  Design System Showcase &rarr;
                </Link>

                <Link
                  to="/health"
                  data-testid="link-health"
                  className="min-h-[44px] inline-flex items-center px-3 rounded border border-neutral-300 bg-white hover:bg-neutral-50 text-[11px] font-semibold text-neutral-800 transition-colors"
                >
                  Health Endpoint &rarr;
                </Link>
              </div>
            </div>
          </Container>
        </aside>
      </main>

      {/* =========================================================================
          SECTION 10 — LUXURY STOREFRONT FOOTER (Enhanced FooterFoundation)
          ========================================================================= */}
      <FooterFoundation />
    </div>
  );
}
