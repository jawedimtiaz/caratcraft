import type { Route } from "./+types/home";
import { Link, useNavigation } from "react-router";
import { Container } from "~/components/layout/container";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { Navbar } from "~/components/layout/Navbar";
import { GlobalHeader } from "~/components/navigation/global-header";
import { HomeHero } from "~/components/home/HomeHero";
import { FeaturesSection } from "~/components/home/FeaturesSection";
import heroSolitaireImage from "~/assets/images/products/prod-s01.webp";
import { BrandEthosStrip } from "~/components/home/brand-ethos-strip";
import { CategoryRail } from "~/components/home/category-rail";
import { CollectionGrid } from "~/components/home/collection-grid";
import {
  FeaturedProducts,
  getTopRatedCatalogueProducts,
} from "~/components/home/FeaturedProducts";
import { FAQSection } from "~/components/home/FAQSection";
import { ServicesShowcase } from "~/components/home/services-showcase";
import { TestimonialSlider } from "~/components/home/testimonial-slider";
import { JournalPreview } from "~/components/home/journal-preview";
import { MyOrdersSection } from "~/components/home/MyOrdersSection";
import { TrackOrderSection } from "~/components/home/TrackOrderSection";
import { ContactForm } from "~/components/forms/ContactForm";
import { Footer } from "~/components/layout/Footer";
import { SeoHead } from "~/components/layout/SeoHead";
import {
  buildPageMeta,
  DEFAULT_SEO_DESCRIPTION,
} from "~/utils/seo";

const HOME_SEO_TITLE = "Jawed Jewellers — Luxury Handcrafted Fine Jewellery";

export function meta({ loaderData }: Route.MetaArgs) {
  return buildPageMeta({
    title: HOME_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    canonicalUrl: loaderData?.canonicalUrl,
    ogType: "website",
  });
}

export function loader({ request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  return {
    appName: "CaratCraft",
    brand: "Jawed Jewellers",
    runtime: "Cloudflare Workers",
    framework: "React Router Framework Mode v8",
    version: "0.2.0-p6.2",
    environment: "demonstration",
    architectureStatus: "VERIFIED_ACTIVE",
    timestamp: new Date().toISOString(),
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
    topRatedProducts: getTopRatedCatalogueProducts(4),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const isRouteLoading = navigation.state === "loading";

  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title={`${loaderData.brand} — Luxury Handcrafted Fine Jewellery`}
        description={DEFAULT_SEO_DESCRIPTION}
        siteName={loaderData.brand}
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
        keywords={[
          "Jawed Jewellers",
          "18KT gold diamond jewellery",
          "22KT bridal polki sets",
          "BIS hallmarked solitaires",
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "JewelryStore",
          name: loaderData.brand,
          description: DEFAULT_SEO_DESCRIPTION,
          url: loaderData.canonicalUrl,
          currenciesAccepted: "INR",
          priceRange: "₹₹₹",
        }}
      />
      {/* =========================================================================
          SECTION 1 — GLOBAL STOREFRONT HEADER (Existing Phase 6.1 Component)
          ========================================================================= */}
      <GlobalHeader badgeText="Demonstration Platform" />

      {/* Main Homepage Flow */}
      <main className="flex-1">
        <Navbar />
        <Breadcrumbs />

        {/* =========================================================================
            SECTION 2 — STUDIO PRODUCT SHOWCASE HERO
            ========================================================================= */}
        <HomeHero featuredImage={heroSolitaireImage} />

        {/* =========================================================================
            SECTION 2B — FEATURES (Quality, Craftsmanship & Sustainability)
            ========================================================================= */}
        <FeaturesSection />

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
            SECTION 6 — FEATURED JEWELLERY SHOWCASE (Top-Rated & Dual-Tabbed Products)
            ========================================================================= */}
        <FeaturedProducts
          topRatedProducts={loaderData.topRatedProducts}
          isLoading={isRouteLoading}
        />

        {/* =========================================================================
            SECTION 6B — FREQUENTLY ASKED QUESTIONS ACCORDION
            ========================================================================= */}
        <FAQSection />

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
            SECTION 9A — MY ORDERS PURCHASE ARCHIVE TABLE
            ========================================================================= */}
        <MyOrdersSection />

        {/* =========================================================================
            SECTION 9B — TRACK ORDER STATUS LOOKUP
            ========================================================================= */}
        <TrackOrderSection />

        {/* =========================================================================
            SECTION 9C — PRIVATE CLIENT CONTACT & INQUIRY FORM
            ========================================================================= */}
        <section
          id="contact"
          aria-labelledby="home-contact-heading"
          className="border-t border-neutral-200 bg-[#FCFBF9] py-14 sm:py-16"
        >
          <Container size="lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-[#B45309]">
                  Private Client Advisory · Jawed Jewellers
                </p>
                <h2
                  id="home-contact-heading"
                  className="font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight text-balance"
                >
                  Have a Question for Our Atelier?
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Whether you are commissioning a custom heirloom, comparing solitaire certifications, or scheduling a showroom visit, our specialists are ready to assist.
                </p>
                <div className="pt-2 text-xs text-neutral-500 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Mumbai · New Delhi · Bengaluru</span>
                  <span aria-hidden="true">·</span>
                  <Link
                    to="/contact"
                    className="font-semibold text-[#064E3B] hover:text-[#B45309] underline underline-offset-4 transition-colors"
                  >
                    View Full Showroom Directory
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  title="Send an Inquiry"
                  subtitle="Share your inquiry details below for a personalized consultation."
                  testId="home-contact-form"
                />
              </div>
            </div>
          </Container>
        </section>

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
          SECTION 10 — LUXURY STOREFRONT FOOTER
          ========================================================================= */}
      <Footer />
    </div>
  );
}
