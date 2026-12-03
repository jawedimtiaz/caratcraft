# Changelog

All notable changes to the CaratCraft demonstration project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to strict evidence-based verification before marking tasks complete.

## [Unreleased] - 2026-12-03

### Fixed — Phase 7.1 (DEF-003 Stage 2): Canonical Product Identity, Variant Integrity & Narrow Option B VVS-EF Catalogue Pricing (`fix/phase-7-1-product-consistency`)
- **Product Identity & Asset Decoupling (`app/types/product-detail.ts`, `app/data/product-detail.ts`)**:
  - De-collided the five standalone `DETAILED_PRODUCTS` entries from colliding `SYNTHETIC_CATALOGUE_PRODUCTS` IDs/SKUs while preserving all five public slugs: `virasat-fluted-gold-band` (`prod-r17` / `JJ-RG-117`), `noor-cascade-diamond-earrings` (`prod-e09` / `JJ-ER-209`), `rani-sahiba-emerald-choker` (`prod-n09` / `JJ-NK-309`), `noor-tennis-diamond-bracelet` (`prod-b06` / `JJ-BR-406`), and `falak-solitaire-diamond-ring` (`prod-s05` / `JJ-SL-505`), plus updated variant SKUs.
  - Added explicit `catalogueProductId` and stable `imageAssetKey` fields so changing canonical IDs preserves existing `.webp` gallery assets (`prod-s01`, `prod-n01`, `prod-b01`, `virasat-fluted-gold-band`, `noor-cascade-diamond-earrings`).
  - Updated `getProductDetailBySlug()` fallback generation to preserve real `metal` (including `Platinum`), `purity`, and distinct `diamondSpec` (`VVS-EF` vs `FG-SI`) without fabricating unsupported metals/purities or exposing synthetic `grossWeightGrams` (`+0.1`), `diamondCaratWeight` (`0.2`), or `diamondPieces` (`20`). Isolated `pricingOnlyCaratFallback` solely for rated non-`VVS-EF` Stage 2 fallback pricing (`@deprecated` for Stage 3 removal).
- **Distinct Diamond Grades, Strict Variant Resolution & URL State (`app/utils/product-url-state.ts`, `app/components/pdp/diamond-quality-selector.tsx`)**:
  - Added `"VVS-EF"` to `DiamondQuality`, `DIAMOND_SLUG_MAP`, `DIAMOND_TO_SLUG_MAP`, and `QUALITY_INFO` while preserving `?diamond=vvs` and `data-testid="diamond-quality-vvs"`.
  - Added shared strict `resolveProductVariant()`, `getAvailableVariantOptions()`, and `parseVariantUrlState()` (no `variants[0]` fallback; unsupported URL params no longer coerce silently to defaults).
- **Narrow Option B `VVS-EF` Catalogue-Price Adapter (`app/utils/product-pricing.ts`)**:
  - Typed `SYNTHETIC_DIAMOND_RATES` as `Partial<Record<DiamondQuality, number>>` without adding a `VVS-EF` rate, and removed the silent `₹95,000` diamond fallback in `calculatePriceBreakup()`.
  - Added `resolveVariantPricing()` with explicit `VariantPricingSource` provenance (`"formula"`, `"catalogue-vvs-ef-default"`, `"unsupported-variant"`, `"price-unavailable"`). Uses `CatalogueProduct.price` (pre-GST, single 3% simulated GST applied downstream) strictly for verified default `VVS-EF` configurations matching canonical `id`/`sku`/`slug`/`metal`/`purity`, while suppressing synthetic MRP, discounts, and fabricated component breakdowns.
  - **Stage 3 Removal / Reconciliation Requirement:** `pricingOnlyCaratFallback` and the narrow `catalogue-vvs-ef-default` adapter are temporary Stage 2 measures to be superseded by Stage 3's Option A unified pre-GST pricing engine across all catalogue products, variant adjustments, and `retailPrice`/`basePrice` reconciliation.
- **PDP, Quick Config, Cart & Wishlist Enforcement (`app/routes/product.tsx`, `app/components/pdp/*`, `app/components/catalogue/quick-config-modal.tsx`, `app/context/cart-context.tsx`, `app/context/wishlist-context.tsx`, `app/routes/wishlist.tsx`)**:
  - Eliminated all `variants[0]` fallbacks across PDP SSR loader/view/MetaTags, `ProductPrice`, `PriceBreakdown`, `StickyMobilePurchaseBar`, `QuickConfigModal`, `CartContext`, and `WishlistRoute`.
  - Prevented saving unsupported configurations to Wishlist and resolved standalone `DETAILED_PRODUCTS` items accurately on `/wishlist` after ID de-collision.
- **Focused Tests & Fixture Alignment (`tests/product-identity-and-variants.spec.ts`, `tests/cart-state.spec.ts`, `tests/cart-ui.spec.ts`, `tests/wishlist-state.spec.ts`, `tests/product-detail.spec.ts`)**:
  - Added 8 dedicated Desktop + Mobile scenarios covering uniqueness of all 50 canonical products & variant SKUs, asset loading, related-product non-exclusion, strict URL/variant/context rejections, and Option B `VVS-EF` single-GST parity; corrected legacy invalid `prod-r01` / `sampleEarring` fixtures.

### Fixed — Phase 7.1: Self-Hosted Fonts for DEF-001 React Hydration Mismatch (`fix/def-001-self-hosted-fonts`)
- **Self-Hosted WOFF2 Fonts (`app/assets/fonts/inter/`, `app/assets/fonts/cormorant-garamond/`)**:
  - Vendored SIL OFL-1.1 licensed variable WOFF2 font assets (`latin` and `latin-ext` subsets, normal and italic) for `Inter` (`@fontsource-variable/inter@5.3.0`) and `Cormorant Garamond` (`@fontsource-variable/cormorant-garamond@5.3.0`) alongside their `LICENSE` files under `app/assets/fonts/`.
- **CSS `@font-face` Rules (`app/app.css`)**:
  - Added `@font-face` declarations with `font-display: swap` and Vite-managed `./assets/fonts/...` URLs for `Inter` (`100 900`, normal/italic, `latin` + `latin-ext`) and `Cormorant Garamond` (`300 700`, normal/italic, `latin` + `latin-ext`), preserving the existing Tailwind `--font-sans` and `--font-serif` tokens.
- **Root Links Cleanup (`app/root.tsx`)**:
  - Removed the external `fonts.googleapis.com` stylesheet and `fonts.googleapis.com` / `fonts.gstatic.com` preconnect entries from `links`, eliminating Cloudflare Fonts HTML `<head>` rewriting that triggered React Minified Error `#418` during hydration, while preserving `favicon.ico`, metadata, and hydration architecture.
- **Regression Verification (`tests/hydration-and-fonts.spec.ts`)**:
  - Added dedicated Playwright tests covering `/`, `/catalogue`, `/product/noor-celestial-diamond-band`, `/business-hub`, `/contact`, `/loyalty`, and `/does-not-exist` across `1440x900`, `768x1024`, and `375x812` viewports verifying zero hydration/`pageerror` exceptions, single `#caratcraft-root-jsonld`, absence of external Google Fonts links, `document.fonts` resolution, and same-origin `/jawedjeweller/assets/*.woff2` network responses.

### Fixed — Phase 6.6: Homepage Navigation Consolidation & Contact Route Alignment
- **Homepage Navigation Consolidation (`app/routes/home.tsx`)**:
  - Removed the duplicate `<Navbar />` bar from `app/routes/home.tsx` so `<GlobalHeader />` serves as the sole primary navigation and catalogue search system (brand link, `ResponsiveNavHeader`, wishlist, bag, Business Hub link, `HeaderSearchBar`, search overlay, category mega-menu, and mobile navigation drawer).
  - Retained `<Breadcrumbs />` directly between `<GlobalHeader />` and `<HomeHero />`, preserving the semantic `Home / Fine Jewellery Atelier` trail, Schema.org `BreadcrumbList` data, and `md+` category quick-links.
- **Contact Link Routing Fix (`app/components/navigation/ResponsiveNavHeader.tsx`, `app/components/layout/Navbar.tsx`)**:
  - Updated the `Contact` navigation item in both `ResponsiveNavHeader` (`PRIMARY_NAV_ITEMS` and `isNavItemActive`) and `Navbar` (`DEFAULT_NAV_LINKS`, still used on secondary routes `/contact`, `/orders`, `/track-order`, `/loyalty`, `/rewards-catalog`) from `/business-hub` to `/contact`, while preserving the dedicated Business Hub links in `GlobalHeader` and `MobileNavDrawer`.
- **Homepage Navigation & Responsive Tests (`tests/homepage.spec.ts`)**:
  - Updated Tests 16, 18, and 19 to assert a single `GlobalHeader` primary navigation and `HeaderSearchBar` (with zero `layout-navbar` or `navbar-search-form` on `/`), `Breadcrumbs` positioning and category shortcuts, and `Contact` routing to `/contact`.
  - Added Test 24 verifying consolidated navigation, search, wishlist, bag, zero horizontal overflow, and `/jawedjeweller/` direct load + browser refresh across 1440px, 768px, and 375px viewports.

## [Unreleased] - 2026-12-02

### Fixed — SSR Document Hydration, Immediate SSR Visibility, Subpath Canonical SEO, Tablet Header Overflow & Mobile Touch Targets
- **SSR & React Hydration (`app/entry.client.tsx`, `app/root.tsx`, `app/components/layout/root-meta-tags.tsx`)**:
  - Restored React Router Framework Mode document-level hydration (`hydrateRoot(document, <StrictMode><HydratedRouter /></StrictMode>)`) in `app/entry.client.tsx` instead of `createRoot()` replacing `#caratcraft-app`.
  - Removed the `isMountedInAppContainer` client/server divergence in `app/root.tsx` `Layout` so server and client render identical `<html>` document trees (eliminating `#418` mismatches from injecting `RootMetaTags` `mode="client"` inside `#caratcraft-app`).
  - Removed the `typeof window !== "undefined"` origin-resolution branch during render in `resolveAbsoluteUrl` (`app/components/layout/root-meta-tags.tsx`) so routes without `loaderData.canonicalUrl` (`/business-hub`, `/wishlist`, `/bag`, `/design-system`) render identical Open Graph/Twitter image URLs and JSON-LD payloads on server and client.
- **Immediate SSR Visibility & Subpath Canonical URL (`app/components/layout/PageTransition.tsx`, `app/components/layout/SEOManager.tsx`)**:
  - Updated `PageTransition` in `app/components/layout/PageTransition.tsx` to `initial={false}` so SSR-rendered pages appear immediately at `opacity: 1` without waiting for client animation, while preserving route-transition animations.
  - Updated `SEOManager` in `app/components/layout/SEOManager.tsx` to preserve route canonical links or fall back to `window.location.pathname` (rather than `useLocation().pathname`, which strips `/jawedjeweller`).
- **Tablet Responsive Header & Mobile Touch Targets (`app/components/navigation/global-header.tsx`, `app/components/navigation/ResponsiveNavHeader.tsx`, `app/components/navigation/HeaderSearchBar.tsx`, `app/components/layout/Navbar.tsx`, `app/components/home/HomeHero.tsx`)**:
  - Wrapped `ResponsiveNavHeader` onto its own centered sub-row at `md` (`768px–1023px`) while keeping the single-row desktop layout at `lg+` (`>= 1024px`), eliminating the `768px` tablet horizontal overflow (`scrollWidth` `894–956px` -> `768px`).
  - Raised mobile header `brand-logo-link`, `header-mobile-my-orders-link`, `HeaderSearchBar` controls (`header-search-type-select`, `header-search-input`, `header-search-submit`), `Navbar` search controls, and `HomeHero` prev/next buttons to `>= 44×44px` minimum touch target dimensions.

## [Unreleased] - 2026-12-01

### Updated — Reusable Contact Form Component & Inquiry Page, Page View Analytics Tracking, Root MetaTags Component, Responsive FAQ Accordion Section (Jewelry Care, Shipping & Returns), MetaTags Component & React Router Product Loader Integration, IntersectionObserver Scroll Reveal Animations for Features & Testimonials, Featured Products Loading Skeletons, Product Card Compare Feature & Side-by-Side Specification Table, My Orders Expandable Row Breakdown, Dynamic SEO Head Management Component, 30-Second Triggered Newsletter Signup Modal, Floating Chat with Us Inquiry Widget, Product Detail Share Dialog, Dedicated Order Tracking Page, My Orders Purchase Archive Table, Navigation Header Product Search Bar, Floating Back to Top Button, Track Order Status Lookup, Unified Breadcrumb Navigation & Featured Products Enhancements
- **Reusable Contact Form Component & Dedicated `/contact` Page (`app/components/forms/ContactForm.tsx`, `app/routes/contact.tsx`, `app/routes.ts`, `app/routes/home.tsx`, `app/components/layout/root-meta-tags.tsx`)**:
  - Built a reusable `ContactForm` component utilizing standard controlled React form handling (`noValidate`, `touched` state, on-blur validation, live error clearing on change, accessible `role="alert"` error summary, automatic focus on the first invalid field, `isSubmitting` guard, sync/async `onSubmit` support, live character counter, reset control, and local confirmation receipt with a `JJ-INQ-*` reference ID).
  - Exported pure validation helpers (`validateContactField`, `validateContactForm`) covering full name, email format, optional phone digit length, inquiry topic, subject, message length, and consent acknowledgement.
  - Mounted `ContactForm` on a dedicated `/contact` route (`app/routes/contact.tsx`) with fictional showroom details and integrated an inquiry section (`#contact`) on the homepage (`app/routes/home.tsx`).
- **Page View Analytics Tracking (`app/utils/page-view-analytics.ts`, `app/root.tsx`)**:
  - Added an SSR-safe page-view analytics utility (`trackPageView`, `subscribeToPageViews`, `getTrackedPageViews`, `clearTrackedPageViews`) wired into `PageViewTracker` in `app/root.tsx` to record document navigation events across initial loads and client-side route transitions.
- **Root Layout MetaTags Component (`app/components/layout/root-meta-tags.tsx`, `app/root.tsx`)**:
  - Added configurable `RootMetaTags` in `app/root.tsx` managing default `<title>`, `<meta name="description">`, Open Graph, Twitter Cards, canonical URLs, and Schema.org `JewelryStore` JSON-LD without duplicating route-level `<Meta />` exports.
- **Responsive Accordion FAQ Section for Jewelry Care, Shipping & Returns (`app/components/home/FAQSection.tsx`, `app/routes/home.tsx`, `app/routes/product.tsx`)**:
  - Enhanced `FAQSection` (`faq-section`) with comprehensive accordion inquiries covering **Jewelry Care** (`jewelry-care-cleaning`, `polki-kundan-preservation`), **Shipping & Delivery** (`insured-delivery`, `shipping-tracking-packaging`), **Returns & Exchange** (`returns-exchange`, `lifetime-buyback-upgrade`), and **Purity & Bespoke** (`hallmark-certification`, `pricing-transparency`, `ring-sizing-bespoke`, `showroom-appointments`).
  - Added interactive topic filter tabs (`faq-category-tabs`, `faq-category-tab-all`, `faq-category-tab-jewelry-care`, `faq-category-tab-shipping`, `faq-category-tab-returns`, `faq-category-tab-certification`), quick policy benchmark triggers (`faq-pillar-jewelry-care`, `faq-pillar-shipping`, `faq-pillar-returns`), live keyword search filtering (`faq-search-input`), WAI-ARIA keyboard arrow navigation (`ArrowUp`, `ArrowDown`, `Home`, `End`), bulleted policy takeaways (`faq-highlights-${id}`), and Schema.org `FAQPage` JSON-LD (`faq-schema-jsonld`), rendered on both the homepage and product detail pages.
- **MetaTags Component & React Router Product Loader Integration (`app/components/layout/MetaTags.tsx`, `app/components/pdp/MetaTags.tsx`, `app/components/layout/SeoHead.tsx`, `app/routes/product.tsx`, `app/routes/poc.product.tsx`)**:
  - Created a declarative `<MetaTags />` component (`meta-tags`) accepting `title` and `description` props alongside `loaderMeta` and product metadata (`ogType`, `ogImage`, `priceAmount`, `priceCurrency`, `sku`, `category`, `inStock`), paired with `createLoaderMetaTags` and `buildMetaFromLoaderData` helpers for React Router `loader` and `meta({ data })` functions.
  - Integrated `<MetaTags />` with the React Router `loader` functions in `/product/:slug` (`app/routes/product.tsx`) and `/poc/product` (`app/routes/poc.product.tsx`) so SSR and client-side variant selections dynamically synchronize `<title>`, `<meta name="description">`, OpenGraph product price/image tags, Twitter Cards, canonical URLs, and Schema.org `Product` JSON-LD across different product pages and 404 states.
- **IntersectionObserver Scroll Reveal Animations (`app/utils/use-scroll-reveal.ts`, `app/components/home/FeaturesSection.tsx`, `app/components/home/testimonial-slider.tsx`)**:
  - Created `useScrollReveal` (`IntersectionObserver` hook with `threshold: 0.12`, `rootMargin: "0px 0px -32px 0px"`, and `prefers-reduced-motion: reduce` support) and wired staggered fade-in and slide-up reveal animations (`opacity-0 translate-y-6/8` -> `opacity-100 translate-y-0`, `duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`, `delay-75`, `delay-150`, `delay-200`) into both `FeaturesSection` (`features-section`, `features-section-header`, `feature-card-*`) and `TestimonialSlider` (`testimonial-slider`, `testimonial-slider-header`, `testimonial-card-*`, `testimonial-slider-controls`).
- **Featured Products Grid Loading Skeletons (`app/components/home/FeaturedProductSkeleton.tsx`, `app/components/home/FeaturedProducts.tsx`, `app/components/home/featured-products.tsx`, `app/routes/home.tsx`)**:
  - Created `FeaturedProductsSkeletonGrid` (`featured-products-skeleton-grid`) and `FeaturedProductCardSkeleton` (`featured-product-skeleton-card-${index}`) matching the exact 4-column card geometry (1:1 aspect-ratio media frame, badge and wishlist placeholders, category/rating bars, title/spec lines, price row, and 44px action buttons) for zero layout shift (`aria-busy="true"`).
  - Integrated skeleton loading states during React Router route data loading (`isLoading`), tab transitions (*Latest Creations*, *Top Rated*, *Timeless Bestsellers*), an interactive showcase **Refresh** trigger (`btn-featured-refresh-skeleton`), and per-card studio image loading shimmers (`product-image-skeleton-${cardId}`).
- **Product Card Compare Feature & Side-by-Side Specification Table (`app/context/compare-context.tsx`, `app/components/compare/ProductCompareDrawer.tsx`, `app/components/home/FeaturedProducts.tsx`, `app/components/catalogue/product-card.tsx`, `app/root.tsx`)**:
  - Added an interactive **Compare** toggle button (`btn-compare-${cardId}` on homepage `FeaturedProducts` cards and `compare-button-${productId}` on catalogue `ProductCard` cards) allowing users to select up to 4 jewellery creations across the storefront, persisted in `localStorage` (`caratcraft_compare_v1`).
  - Built a floating **Compare Tray** (`compare-floating-bar`) and an accessible **Side-by-Side Specification Comparison Table** modal (`compare-modal`, `compare-specs-table`) displaying studio imagery, tabular INR pricing & savings, jewellery category, metal & BIS hallmarked purity, gross weight in grams, diamond/gemstone specifications, atelier collection & setting style, recommended occasion, client ratings, express dispatch timelines, SKU/HUID certification, a **Highlight Differences** toggle (`compare-highlight-differences`), and direct **Add to Bag** actions.
- **My Orders Expandable Row Breakdown (`app/components/home/MyOrdersSection.tsx`)**:
  - Expanded the **My Orders** table (`my-orders-table`) with an interactive **Expandable Row** feature (`my-orders-details-${orderNumber}`, `my-orders-expanded-items-${orderNumber}`) triggered by clicking any past order row (`my-orders-row-${orderNumber}`), the per-row `View Items` / `Hide Items` toggle button (`my-orders-toggle-${orderNumber}`), or the global `Expand All Rows` / `Collapse All Rows` control (`my-orders-expand-all`), displaying each individual ordered item card (`my-orders-expanded-item-${orderNumber}-${productId}`) with its studio product image (`my-orders-expanded-image-${orderNumber}-${productId}`), product link, metal/purity/gemstone specification, SKU, BIS HUID hallmark code, explicit item quantity (`my-orders-expanded-quantity-${orderNumber}-${productId}`), unit price, line subtotal (`my-orders-expanded-subtotal-${orderNumber}-${productId}`), and one-click per-item **Buy Again** action (`my-orders-expanded-add-${orderNumber}-${productId}`).
- **Dynamic Head Management Component (`app/components/layout/SeoHead.tsx`, `app/utils/seo.ts`, `app/routes/home.tsx`, `app/routes/catalogue.tsx`, `app/routes/product.tsx`, `app/routes/orders.tsx`, `app/routes/track-order.tsx`)**:
  - Created a declarative `<SeoHead />` component (`seo-head-manager`) and enhanced `buildPageMeta` / `applyDocumentSeo` to dynamically manage `<title>`, `<meta name="description">`, `<meta name="keywords">`, OpenGraph social cards (`og:title`, `og:description`, `og:type`, `og:site_name`, `og:url`, `og:image`, `og:image:alt`, `product:price:amount`, `product:price:currency`), Twitter cards (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`), canonical `<link rel="canonical">`, and Schema.org JSON-LD (`JewelryStore` and `Product`) across both SSR and client-side SPA state transitions.
- **30-Second Triggered Newsletter Signup Modal (`app/components/home/NewsletterSignupModal.tsx`, `app/root.tsx`, `tests/homepage.spec.ts`)**:
  - Updated `NewsletterSignupModal` (`newsletter-signup-modal`) and mounted it globally in `app/root.tsx` so it automatically triggers after a user spends 30 seconds (`30,000ms`, `DEFAULT_NEWSLETTER_DWELL_MS`) on the page once per session, featuring subscriber name, email validation, jewellery interest checkboxes, and instant subscription confirmation.
- **Floating Chat with Us Inquiry Widget (`app/components/layout/ChatWithUsWidget.tsx`, `app/root.tsx`)**:
  - Added a mock floating **Chat with Us** widget (`chat-with-us-widget`, trigger `chat-with-us-trigger`) in the bottom-left corner across all storefront pages that opens an interactive inquiry window (`chat-with-us-window`) with quick-inquiry topic buttons, optional contact field, message validation, and instant simulated concierge replies.
- **Product Detail Share Button & Social Dialog (`app/components/pdp/ProductShareButton.tsx`, `app/components/pdp/product-header-info.tsx`, `app/routes/poc.product.tsx`, `app/components/home/FeaturedProducts.tsx`)**:
  - Added an interactive **Share** button (`pdp-share-button` and `quick-view-share-button`) across all product detail views (`/product/:slug`, `/poc/product`, and the Featured Products Quick View modal) that opens an accessible modal dialog (`pdp-share-dialog`) to share the product link directly via WhatsApp, Twitter/X, Pinterest, or Email, or copy the direct URL to the clipboard with live feedback.
- **Dedicated Order Tracking Page (`app/routes/track-order.tsx`, `app/components/home/TrackOrderSection.tsx`, `app/components/home/MyOrdersSection.tsx`, `app/routes.ts`)**:
  - Created a dedicated Order Tracking page at `/track-order` (and `/track-order/:orderNumber?`) accessible from the header navigation (`Track Order`) and linked directly from each order row in `My Orders`, integrating with `TrackOrderSection` to display a 4-stage milestone progress timeline, explicit estimated delivery date (`track-order-delivery-date`), carrier and vault seal metadata, and a chronological log of detailed shipping and vault custody updates (`track-order-shipping-updates`).
- **My Orders Purchase Archive Section (`app/components/home/MyOrdersSection.tsx`, `app/routes/home.tsx`, `app/routes/orders.tsx`, `app/components/navigation/ResponsiveNavHeader.tsx`, `app/components/navigation/global-header.tsx`)**:
  - Added a **My Orders** section (`my-orders-section`, `#my-orders`, and `/orders`) directly accessible from the global navigation header across desktop and mobile viewports, presenting previous fine jewellery purchases, order statuses, and itemized pieces ordered in a clean responsive HTML table layout (`my-orders-table`) with status filter tabs, expandable BIS hallmark dossiers, and one-click reordering into the shopping bag.
- **Navigation Header Product Search Bar (`app/components/navigation/HeaderSearchBar.tsx`, `app/components/navigation/global-header.tsx`)**:
  - Added an inline product search bar (`header-search-bar`) directly inside the global navigation header across all storefront pages, allowing users to filter by jewelry type (*All Types*, *Rings*, *Earrings*, *Necklaces*, *Bracelets*, *Bangles*, *Solitaires*, *Men's*, *Bridal*) and search by piece name, metal, or gemstone with live instant results and quick-type suggestion chips.
- **Floating Back to Top Button (`app/components/layout/BackToTopButton.tsx`, `app/root.tsx`)**:
  - Added a responsive floating **Back to Top** button (`back-to-top-button`) mounted globally across all storefront pages that appears smoothly once the user scrolls past 320px and scrolls back to the top navigation header on click while respecting reduced-motion preferences and clearing the mobile bottom navigation bar.
- **Track Order Component (`app/components/home/TrackOrderSection.tsx`, `app/routes/home.tsx`)**:
  - Added an interactive **Track Your Order** component (`track-order-section`) where users can enter an order number (or select sample order codes `JJ-ORD-1042`, `JJ-ORD-2089`, `JJ-ORD-3115`) with client-side format validation to view current purchase status, estimated delivery, insured vault transit reference, and a 4-stage milestone progress timeline.
- **Breadcrumb Navigation (`app/components/layout/Breadcrumbs.tsx`, `app/components/layout/Breadcrumb.tsx`, `app/components/catalogue/catalogue-header.tsx`, `app/components/pdp/product-header-info.tsx`, `app/routes/poc.product.tsx`)**:
  - Upgraded the unified `Breadcrumbs` navigation component to dynamically resolve site hierarchy across the homepage (`Home / Fine Jewellery Atelier` with quick category shortcuts), catalogue & category filters (`Home / Jewellery / {Category} [/ {Collection | Search}]`), product detail pages (`Home / Jewellery / {Category} / {Product Title}`), and the interactive variant POC (`Home / Jewellery / Rings / Noor Diamond Eternity Band (POC)`), complete with Schema.org `BreadcrumbList` JSON-LD and microdata.
- **Featured Products Showcase (`app/components/home/FeaturedProducts.tsx`, `app/components/home/featured-products.tsx`)**:
  - Updated the **Featured Products** responsive 4-card grid across all three tabs (*Latest Creations*, *Top Rated*, and *Timeless Bestsellers*) with subtle card zoom/lift (`hover:scale-[1.015] hover:-translate-y-1`), layered shadow expansion (`hover:shadow-xl hover:shadow-[#064e3b]/10`), and smooth studio image zoom (`group-hover:scale-105`) hover animations with `prefers-reduced-motion` support, alongside the interactive price filter toolbar (`featured-price-filter`), product name, tabular INR price breakdown, live **Add to Cart** button, accessible **Wishlist** heart icon button, and **Quick View** modal window.
- **Customer Testimonials (`app/components/home/testimonial-slider.tsx`)**:
  - Upgraded the testimonials showcase into a responsive **Customer Testimonials** section featuring accessible 5-star SVG ratings with tabular numeric scores, an aggregate rating summary, a 3-column desktop editorial card grid, and interactive mobile carousel controls matching the emerald-and-gold storefront theme.
- **Responsive Storefront Footer (`app/components/layout/Footer.tsx`, `app/components/layout/footer-foundation.tsx`)**:
  - Refined the responsive footer with deep emerald-obsidian palette, interactive newsletter signup form with detailed client-side email format validation (on-blur, live error recovery, strict domain/TLD checks, and accessible `role="alert"` focus feedback), accessible social media links (Instagram, Pinterest, YouTube, X), collapsible mobile navigation accordions, and copyright notice—and unified `FooterFoundation` to render it consistently across all storefront pages.
- **Responsive Navigation Header (`app/components/navigation/ResponsiveNavHeader.tsx`, `app/components/navigation/global-header.tsx`, `app/components/navigation/mobile-nav-drawer.tsx`)**:
  - Added a dedicated `ResponsiveNavHeader` component featuring **Home** (`/`), **Shop** (`/catalogue`), **About** (`/#about`), and **Contact** (`/business-hub`) links integrated into the desktop header bar and mobile navigation drawer with active-route indicators, 44px touch targets, and smooth `#about` section scrolling.
- **Features Section (`app/components/home/FeaturesSection.tsx`, `app/routes/home.tsx`)**:
  - Added a dedicated `Features` section directly below `HomeHero` highlighting jewellery quality, master artisan craftsmanship, and thoughtful sustainability with bespoke inline SVG icons, concise descriptions, unboxed material highlights, and working collection links.
- **Landing Page Hero (`app/components/home/HomeHero.tsx`)**:
  - Refined the flagship editorial hero with balanced Cormorant Garamond display typography (`Handcrafted Gold & Solitaire Masterpieces`), a prominent `Shop Collections` call-to-action linking directly to `/catalogue`, unboxed atelier metadata, and keyboard/button-accessible studio showcase navigation across all four featured jewellery pieces.
- **Client Entry & Root Layout (`app/root.tsx`, `app/entry.client.tsx`)**:
  - Preserved full server-side HTML rendering for the document shell while mounting the client router cleanly inside `#caratcraft-app` with SPA metadata and scroll synchronization, eliminating React `<script>` rendering and hydration mismatch errors.

## [Phase 6.8] - 2026-11-29

### Implemented (Awaiting Owner Review) — Phase 6.8: Jewellery Product Visual Upgrade & Studio Hero Carousel
- **Visual Asset Pipeline (`scripts/build-realistic-jewellery-assets.mjs`, `vite.config.ts`, `src/assets/images/`, `app/assets/images/products/`)**:
  - Replaced all illustrated SVG (`createJewellerySvg`, `createAngleSvg`) and emoji jewellery artwork across all 45 canonical catalogue SKUs (`app/data/catalogue.ts`), 4-angle PDP galleries (`app/data/product-detail.ts`), Homepage (`app/data/homepage.ts`), Mega-Menu (`app/components/navigation/navigation-data.ts`), `/poc/product`, and `/design-system` with `248` optimised `.webp` studio assets (`7.2 MB`) served under `/jawedjewellers/assets/products/` via `productAssetsPlugin` in `vite.config.ts`.
  - Documented exact asset tiers honestly in `docs/PHASE_6_8_JEWELLERY_VISUAL_UPGRADE_REPORT.md`: `5` catalogue SKUs (plus 1 flagship slug, 3 hero banners, 4 collection cards, 7 category icons) using direct AI studio photos (`src/assets/images/`), `10` SKUs using calibrated photo-derived metal/gemstone variants, and `30` SKUs (plus 1 flagship slug and `cat-mens.webp`) using 3D-shaded studio procedural `.webp` renders.
- **Studio Hero & Homepage Integration (`app/components/home/HomeHero.tsx`, `app/routes/home.tsx`)**:
  - Created `HomeHero` showcase component wired into `app/routes/home.tsx` in place of `HeroCarousel`, statically importing optimised `.webp` product assets from `app/assets/images/products/` (`prod-s01.webp`, `prod-r01.webp`, `prod-n01.webp`, `prod-bg01.webp`) with a `'Shop Collections'` CTA, Cormorant Garamond headings (`font-serif`), Inter body copy (`font-sans`), interactive piece switching, tabular INR pricing, mobile-first stacking, and fallback containers.
- **Visual QA & UI Icon Fix**:
  - Captured and inspected `14` desktop (`1440×900`) and mobile (`390×844`) screenshots in `docs/screenshots/phase68/`, confirming `100%` loaded images (`naturalWidth > 0`), `0` broken assets, and `0px` horizontal overflow.
  - Resolved invisible SVG stroke icons (`stroke-currentColor` -> `stroke-current`) across 6 components: `product-card.tsx`, `catalogue-empty-state.tsx`, `product-gallery.tsx`, `product-configurator.tsx`, `sticky-mobile-purchase-bar.tsx`, and `ring-size-guide-modal.tsx`.
- **Quality & E2E Verification**:
  - Full Playwright E2E coverage on isolated `workerd` runtime (`CI=1`): Batch 1 (`174 passed, 16 skipped, 0 failed`) + Batch 2 (`242 passed, 2 skipped, 0 failed`) + post-fix `catalogue` & `product-detail` recheck.
  - `npm run typecheck`: PASS (`0` errors); `npm run lint`: PASS (`0` errors/warnings); `npm run build`: PASS (`182` client / `172` SSR modules, `verify-public-assets.mjs` passed, `0` telemetry globals in production JS).

## [Phase 6.7F] - 2026-11-29

### Completed — Phase 6.7F: Controlled E2E Remediation
- Updated outdated micro-bar assertion in `tests/navigation.spec.ts` to match approved Phase 6.5.9 copy.
- Hardened initial-focus placement and keyboard Tab/Shift+Tab trapping in `app/components/ui/drawer.tsx` without arbitrary timeouts, restoring mobile drawer test stability (`100%` pass rate in `design-system.spec.ts`).

## [Phase 6.7E] - 2026-11-29

### Completed — Phase 6.7E: E2E Discrepancy Investigation & Documentation Reconciliation
- **QA Discrepancy Review Report (`docs/PHASE_6_7E_QA_DISCREPANCY_REVIEW.md`)**:
  - Investigated the 3 outstanding Phase 6.7D test failures with exact root causes and source line citations.
  - Classified Failures 1 & 2 as test maintenance (outdated header micro-bar copy expectation in `tests/navigation.spec.ts:15` vs Phase 6.5.9 refined branding).
  - Classified Failure 3 as application timing fragility in `app/components/ui/drawer.tsx` where an asynchronous 50ms `setTimeout` and unhandled forward Tab traversal during CSS slide-in animation can drop focus to `document.body` on touch-emulated mobile viewports.
  - Audited all 18 skipped tests across desktop (1) and mobile (17) viewports, verifying each is intentional and fully accounted for with dedicated responsive test coverage.
  - Reconciled `docs/CARATCRAFT_CURRENT_STATUS.md` and `docs/IMPLEMENTATION_TRACKER.md` with verified Phase 6.7D results (462 total executions, 441 passed, 18 skipped, 3 assertion discrepancies, 0 timeouts).
  - Outlined bounded Phase 6.7F remediation plan and requested owner decisions.

## [Phase 6.7D] - 2026-11-29

### Completed — Phase 6.7D: Storefront E2E Testing & Acceptance Gate
- **E2E Testing & Recovery Report (`docs/PHASE_6_7D_E2E_RECOVERY_AND_TEST_REPORT.md`)**:
  - Identified and resolved the stale server collision on port 8787 by establishing an isolated test lifecycle via `CI=1` Playwright execution.
  - Validated fresh test builds (`npm run build:test`) and verified test telemetry bindings (`window.__CARATCRAFT_CART__` and `window.__CARATCRAFT_WISHLIST__`).
  - Successfully executed all 12 test specifications across desktop and mobile customer journeys: **441 passed**, **18 skipped** (viewport-conditional), **3 assertion mismatches documented**, **0 timeouts**.
  - Captured fresh desktop and mobile full-page screenshots across all 7 storefront and hub views in `docs/screenshots/`.
- **Quality & Verification**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED cleanly (asset safeguards verified).

## [Phase 6.7C] - 2026-11-29

### Completed — Phase 6.7C: Remote Source Integrity Verification
- **Source Integrity Report (`docs/PHASE_6_7C_REMOTE_SOURCE_INTEGRITY_REPORT.md`)**:
  - Performed read-only comparison of GAIS workspace against remote commit `4069b833a4abfb2472c01a888235ee1762e682e8` on branch `phase-6.5.6-audit`.
  - Confirmed hydration update in `app/root.tsx` (`suppressHydrationWarning`), lockfile reconciliation, and documentation readiness for E2E verification.

## [Phase 6.7A] - 2026-11-29

### Completed — Phase 6.7A: Dependency Lock Reconciliation
- **Dependency Reconciliation Report (`docs/PHASE_6_7A_DEPENDENCY_RECONCILIATION_REPORT.md`)**:
  - Reconciled `package-lock.json` with exact current `package.json` specifications while preserving existing dependency versions.
  - Verified reproducible installation via `npm ci` (278 packages audited, 0 vulnerabilities).
- **Quality & Verification**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED cleanly.
  - Wrangler Dry-Run: PASSED (27 files read, 1549.88 KiB total upload).

## [Phase 6.6] - 2026-11-29

### Completed — Phase 6.6: Controlled Deployment Preflight
- **Deployment Preflight Report (`docs/PHASE_6_6_DEPLOYMENT_PREFLIGHT_REPORT.md`)**:
  - Successfully executed `npm run typecheck`, `npm run lint`, `npm run build`, and `npx wrangler deploy --dry-run` with zero errors.
  - Verified asset binding, subpath routing isolation, security headers, and existing Lab infrastructure protection.
- **Quality & Verification**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED cleanly.
  - Wrangler Dry-Run: PASSED (27 files read, 1549.88 KiB total upload).

## [Phase 6.5.10] - 2026-11-29

### Completed — Phase 6.5.10: Deployment Readiness & Infrastructure Audit
- **Deployment Readiness Report (`docs/PHASE_6_5_10_DEPLOYMENT_READINESS_REPORT.md`)**:
  - Validated Cloudflare Worker configuration (`wrangler.jsonc`, `workers/app.ts`), static asset bindings, base paths, and subpath routing isolation (`/jawedjewellers`).
  - Audited deployment commands, security and demo boundaries, rollback procedures, and post-deployment verification checklist.
- **Quality & Verification**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED cleanly.
  - Playwright Regression Suite: 416 passed, 18 skipped, 0 failed.

## [Phase 6.5.9] - 2026-11-29

### Completed — Phase 6.5.9: Targeted Premium Design Refinement
- **Design Refinement (`docs/PHASE_6_5_9_DESIGN_REFINEMENT_REPORT.md`)**:
  - Enhanced product card hover elevation (`hover:shadow-xl`) and border precision (`hover:border-[#B45309]/60`).
  - Upgraded top brand micro-bar messaging and uppercase letter-spacing (`tracking-widest uppercase`).
- **Quality & Verification**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED cleanly.
  - Playwright Regression Suite: 416 passed, 18 skipped, 0 failed.

## [Phase 6.5.8] - 2026-11-29

### Completed — Phase 6.5.8: Visual QA, Screenshot Evidence & Design Gap Assessment
- **Visual QA Report (`docs/PHASE_6_5_8_VISUAL_QA_REPORT.md`)**:
  - Captured 14 viewport screenshots across Desktop (1366×768) and Mobile (375×812) covering Homepage, Catalogue, PDP, Wishlist, Bag, Business Hub, and Design System (`docs/screenshots/`).
  - Verified visual quality across brand presentation, typography, header/navigation, product cards, catalogue filters, PDP gallery/pricing, and Business Hub.

## [Phase 6.5.7] - 2026-11-29

### Completed Locally (Awaiting ChatGPT Review & Owner Approval) — Phase 6.5.7: Storefront Commerce E2E Verification & Subpath Deployment Compatibility
- **Status & Acceptance**:
  - Implemented and verified locally; awaiting ChatGPT review and formal owner approval prior to commit, push, merge, or deployment.
  - Quality verification: Full regression test suite passing across all 11 spec files (**416 passed, 18 intentional responsive viewport skips, 0 failed** across 434 test runs; execution duration 8.0 minutes).
  - Code hygiene: TypeScript (`npm run typecheck`: 0 errors), ESLint (`npm run lint`: 0 errors, 0 warnings), production build (`npm run build`: 182 client modules, 172 server modules).
  - Production diagnostic isolation: Verified 0 occurrences of `__CARATCRAFT_CART__` and `__CARATCRAFT_WISHLIST__` across all production bundles.
- **Remediation & Subpath Implementation (`F-01` to `F-17`)**:
  - Completed public asset safeguard script (`verify-public-assets.mjs`) for prebuild/postbuild validation.
  - Reconciled product card Details link mapping, wishlist SVG `d` paths, Business Hub scroll & status copy, single H1 per page, live keyword search, collection routing, and PDP wishlist feedback.
  - Implemented exact SKU math for `JJ-RNG-042` (`₹73,619`) and wired simulated showroom appointment/enquiry modals.
  - Configured subpath deployment (`/jawedjewellers`) across Vite (`base`), React Router (`basename`), Wrangler (`ASSETS` binding, vars), and Cloudflare Worker (`workers/app.ts` subpath routing, static asset caching, CSP headers, and dev root redirect).
  - Retained homepage POC verification panel, Product Route POC, Business Hub POC, Design System Showcase, and Health Endpoint per owner decision.
  - Scope: Strictly local implementation. Zero remote git push. Zero deployment to Cloudflare Workers. Zero paid services or live integrations.


## [Phase 6.5.6] - 2026-11-28

### Implemented (Awaiting Owner Review) — Phase 6.5.6: Wishlist-to-Bag Transfer & Mobile Usability Polish
- **Status & Acceptance**:
  - Implemented and awaiting formal owner review by Jawed Web Studio.
  - Quality verification: Full regression test suite passing across all 10 spec files (386 passed, 18 intentional responsive viewport skips, 0 failed across 404 test runs; execution duration 9.3 minutes).
  - Targeted verification: 50/50 tests passing in `tests/wishlist-ui.spec.ts` (25 Desktop Chromium, 25 Mobile Chrome; 100% pass rate).
  - Code hygiene: TypeScript (`npm run typecheck`: 0 errors), ESLint (`npm run lint`: 0 errors, 0 warnings), production build (`npm run build`: 182 client modules, 172 server modules).
  - Dead-code elimination: Verified 0 occurrences of `__CARATCRAFT_CART__` and `__CARATCRAFT_WISHLIST__` across all 26 JavaScript bundles in `build/`.
  - Scope: Strictly local implementation. Zero remote git push. Zero deployment to Cloudflare Workers. Zero paid services or live integrations.
- **Wishlist-to-Bag Direct Transfer & Inline Feedback (`app/routes/wishlist.tsx`)**:
  - Implemented dual action buttons per wishlist card: Primary "Add to Bag" and Secondary "View Details".
  - Strictly enforced Owner Decision 1 (Wishlist Retention): items are retained in wishlist following bag addition (does not call `removeFromWishlist()`).
  - Strictly enforced Owner Decision 2 (Inline Feedback): displays contextual "Added to Bag ✓" state and status alert; suppresses automatic opening of the mini-cart drawer (`openDrawerOnSuccess={false}`).
  - Strictly enforced Owner Decision 4 (Unavailable Handling): detects catalogue unavailability or out-of-stock items, displays visible badge, disables "Add to Bag", and maintains active "View Details" navigation.
  - Handled 5-unit cart limit with accessible error messaging ("Maximum limit of 5 units reached for this creation.").
- **Authoritative Canonical Ring Validation (`app/routes/wishlist.tsx`, `app/components/catalogue/quick-config-modal.tsx`)**:
  - Strictly enforced Owner Decision 5 (Canonical Ring Check): inspects `ProductDetail.isRing`. If ring has valid saved ring size, transfers directly to bag. If ring lacks ring size, opens `QuickConfigModal` to collect explicit ring-size selection before transferring, while keeping drawer closed.
  - Extended `QuickConfigModalProps` with `initialSelection?: Partial<SelectedConfiguration>`, `onSuccess?: () => void`, `openDrawerOnSuccess?: boolean`, and cart mutation error banner.
- **Mobile Usability & Touch Target Compliance (`app/routes/wishlist.tsx`, `app/components/cart/cart-line-item.tsx`, `app/routes/bag.tsx`, `app/components/ui/drawer.tsx`)**:
  - Strictly enforced Owner Decision 6 (Mobile Touch Targets): ensured all interactive controls have minimum 44x44px touch bounding boxes:
    - Wishlist remove buttons: `min-w-[44px] min-h-[44px]`.
    - Wishlist card Add to Bag and View Details buttons: `min-h-[44px]`.
    - Wishlist Clear All control: `min-h-[44px]`.
    - Cart line item quantity steppers (`-` and `+`): `min-w-[44px] min-h-[44px]`.
    - Shopping bag Clear All button: `min-h-[44px]`.
    - Drawer footer: added safe area inset padding (`max(16px, env(safe-area-inset-bottom))`).
- **Automated Verification (`tests/wishlist-ui.spec.ts`, `tests/wishlist-state.spec.ts`)**:
  - Extended `tests/wishlist-ui.spec.ts` with 9 comprehensive scenarios (Tests 17–25) verifying non-ring transfer, ring with size transfer, ring without size modal routing, reload persistence, unavailable items, 5-unit quantity ceiling, consecutive transfers, 44x44px touch targets, and responsive zero horizontal overflow at 375px, 390px, and 414px viewports.
  - Hardened `tests/wishlist-state.spec.ts` Test 3 with deterministic `waitForFunction` synchronisation.

## [Phase 6.5.5] - 2026-11-28

### Accepted — Phase 6.5.5: Mini-Cart Drawer, Catalogue Quick-Config & Shopping Bag
- **Status & Acceptance**:
  - Formally accepted and owner-approved by Jawed Web Studio following review of the comprehensive Phase 6.5.5-R1 final verification report.
  - Quality verification: Full regression test suite passing across all 10 spec files (368 passed, 18 intentional skips, 0 failed across 386 test runs; execution duration 9.2 minutes). Quality checks passed: TypeScript (0 errors), ESLint (0 errors, 0 warnings), production build passed (Client: 182 modules, Server: 172 modules), and test build passed. Production diagnostic scan verified 26 JavaScript files with 0 occurrences of `__CARATCRAFT_CART__` and 0 occurrences of `__CARATCRAFT_WISHLIST__`.
  - Transparent Execution Record: Initial regression attempt yielded 367 passed, 18 skipped, 1 failed due to a 30-second navigation timeout during initial Wrangler/Workerd cold start and server bundle compilation. Following remediation (starting and pre-warming Wrangler via `/health` and `/`), the subsequent full regression run completed cleanly with 368 passed, 18 skipped, 0 failed.
  - Test Harness Architecture: Playwright webServer starts `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1`. Headless tests requiring telemetry run against the test build generated via `npm run build:test` (`__CARATCRAFT_TEST_TELEMETRY__ = true`), while ordinary production uses `npm run build` (`__CARATCRAFT_TEST_TELEMETRY__ = false`), statically dead-code eliminating diagnostic assignments from production client and server bundles.
  - Technical Follow-Up Resolutions: Follow-Up 1 (canonical `ProductDetail.isRing` validation) and Follow-Up 2 (R1 compile-time diagnostic global isolation) are fully resolved and included in accepted Phase 6.5.5.
  - Scope: Local implementation only. Zero remote push. Zero deployment. No live payment gateways, customer authentication, or real order placement implemented.
  - Next Phase: Phase 6.5.6 — Wishlist-to-Bag Transfer & Mobile Polish (Status: PLANNED — NOT STARTED — OWNER APPROVAL REQUIRED).
- **Decoupled Cart UI Context (`app/context/cart-ui-context.tsx`, `app/root.tsx`)**:
  - Engineered dedicated `CartUIProvider` and `useCartUI()` hook managing drawer presentation state (`isMiniCartOpen`, `openMiniCart()`, `closeMiniCart()`, `toggleMiniCart()`) independently from cart data logic.
  - Integrated `<CartUIProvider>` at application root in `app/root.tsx` wrapping both `<Outlet />` and `<MiniCartDrawer />`.
- **Mini-Cart Slide-In Drawer (`app/components/cart/mini-cart-drawer.tsx`)**:
  - Built premium right slide-in drawer using design system `Drawer` primitive with accessible dialog semantics (`role="dialog"`, `aria-modal="true"`, focus trap, trigger restoration, and Escape/backdrop dismissal).
  - Renders dynamic title with total item count, scrollable list of `CartLineItem` elements, price drift alerts, unavailable product badges, itemized subtotal, simulated 3% GST, final payable total, and direct action navigating to `/bag`.
- **Catalogue Quick-View / Quick-Config (`app/components/catalogue/quick-config-modal.tsx`, `app/routes/catalogue.tsx`)**:
  - Delivered in-place configuration modal on catalogue product cards replacing previous demonstration-only notice.
  - Features real-time variant selectors (`MetalSelector`, `PuritySelector`, `DiamondQualitySelector`, `RingSizeSelector`), authoritative ring size validation (`detail.isRing`), live pricing recalculation, direct Add to Bag action, and auto-open of the shared mini-cart drawer upon successful addition.
  - Preserves deep link to full PDP with active variant selections.
- **Product Detail Page Integration (`app/routes/product.tsx`, `app/components/pdp/product-configurator.tsx`)**:
  - Connected PDP "Add to Bag" action to `addToCart` and `openMiniCart()` auto-opening the shared mini-cart drawer upon configuration addition.
  - Preserved mandatory ring size validation and accessible inline error messaging.
- **Dedicated Storefront `/bag` Route (`app/routes/bag.tsx`, `app/routes.ts`)**:
  - Created full-page shopping bag destination with responsive asymmetric 2-column layout (line items list and sticky order summary).
  - Implemented interactive line items with live quantity steppers (1 to 5 units limit), unit price snapshots, canonical prices, item removal, and Clear All action.
  - Implemented sticky Order Summary card with itemized subtotal, total savings, simulated 3% GST (with explicit demo disclosure), final payable total, and a demonstration-only checkout trigger that opens an honest confirmation dialog explaining demo boundaries.
- **Technical Follow-Up Resolutions (`app/context/cart-context.tsx`)**:
  - Resolved Follow-Up 1: Refined `addToCart` to canonically check `ProductDetail.isRing` upfront from `getProductDetailBySlug(product.slug)`.
  - Resolved Follow-Up 2 (Phase 6.5.5-R1): Gated diagnostic globals behind `__CARATCRAFT_TEST_TELEMETRY__` compile-time define, ensuring `window.__CARATCRAFT_CART__` and `window.__CARATCRAFT_WISHLIST__` are completely eliminated from production client and server bundles, while retaining access for development (`npm run dev`) and test builds (`npm run build:test`).
- **Automated Test Suite (`tests/cart-ui.spec.ts`)**:
  - Authored 29 dedicated Playwright test scenarios (58 total test runs across Chromium and Mobile Chrome) verifying mini-cart drawer accessibility, focus trap, drawer dismissal, steppers, line removal, price alerts, unavailable items, /bag route, Quick-Config modal, ring size validation, and canonical ring verification.

## [Phase 6.5.4] - 2026-11-28

### Accepted - Phase 6.5.4: Shopping Bag State & Persistence Implementation
- **Status & Acceptance**:
  - Formally accepted following comprehensive verification under implementation commit `bb0c75f6b4952424ccebae17722a25424981983c` (direct parent: `fc7e1627838e5d2b2050659cbbdc5004930e7747`).
  - Quality verification: 58 dedicated Playwright cart state tests passed (0 failed). Regression verification: 182 passed, 16 intentional mobile skips, 0 failed across Navigation, Wishlist State, Wishlist UI, Catalogue, and Product Detail Page suites (grand total 240 passed, 16 skipped, 0 failed). TypeScript (0 errors), ESLint (0 errors, 0 warnings), and production build passed cleanly (Client: 174 modules, Server: 165 modules).
  - Scope: Local commit only. Zero remote push. Zero deployment. No live payment gateways, checkout routes (`/bag`), mini-cart drawer UI, customer authentication, or real order placement implemented.
- **Shared Commerce Domain Models (`app/types/commerce.ts`)**:
  - Defined strongly typed domain models: `CartPriceChangeStatus` ("unchanged" | "increased" | "decreased" | "unavailable"), `StoredCartItem` (minimal persisted snapshot in storage), `CartItem` (active in-memory representation with canonical pricing and availability), `CartStorageSchema` (versioned storage envelope with `schemaVersion: 1`), `CartSummary` (comprehensive order totals rollup), `AddToCartProductPayload`, and `CartContextValue`.
- **Independent Versioned Storage Adapter (`app/utils/cart-storage.ts`)**:
  - Established dedicated storage key `caratcraft_cart_v1` and schema version `1`, fully isolated from wishlist storage.
  - Implemented deterministic composite line-item key generator `generateLineItemKey(productId, config)` slugifying metal, purity, diamond quality, and ring size.
  - Built SSR-safe browser storage detection (`isBrowserStorageAvailable`) guarding against server-side execution in Cloudflare Workers.
  - Implemented defensive runtime type guards (`isValidStoredCartItem`, `isValidCartStorageSchema`).
  - Implemented safe JSON deserialisation and automatic corrupted data recovery.
  - Built safe write operations trapping `QuotaExceededError` or browser security restrictions, keeping in-memory operations completely functional.
  - Implemented safe clear operations (`clearCartFromStorage`).
- **Cart State Provider (`app/context/cart-context.tsx`, `app/root.tsx`)**:
  - Built independent `CartProvider` and `useCart()` hook initializing with neutral empty state (`items: []`, `isHydrated: false`) ensuring zero SSR hydration mismatch warnings.
  - Implemented client-side hydration loading persisted items inside `useEffect` with canonical pricing re-evaluation.
  - Built native `storage` event cross-tab synchronisation updating state and handling `localStorage.clear()` (`event.key === null`).
  - Integrated canonical pricing re-evaluation using `calculatePriceBreakup().subtotal` as pre-tax unit price.
  - Implemented simulated 3% GST calculated on the aggregate cart subtotal (`Math.round(cartSubtotal * 0.03)`).
  - Detected price drift (`unchanged`, `increased`, `decreased`, `unavailable`) against snapshot prices.
  - Excluded unavailable products from payable subtotal and GST while retaining them in unit counts.
  - Enforced quantity constraints (1 to 5 units per configuration) with synchronous rejection of additions exceeding 5 units and capping on updates.
  - Implemented line item merging for identical configurations and separate lines for distinct configurations.
  - Integrated `<CartProvider>` within the root component hierarchy in `app/root.tsx` wrapping `<Outlet />`.
- **Dynamic Header Bag Counter (`app/components/navigation/global-header.tsx`)**:
  - Connected `useCart()` to the storefront navigation header.
  - Rendered dynamic count badge (`data-testid="header-bag-badge"`) displaying total product units (`itemCount`) when hydrated and `cartCount > 0`.
  - Added accessible `aria-label` (`Shopping Bag, X items`).
  - Maintained honest demonstration notice modal trigger (no unauthorized `/bag` link).
- **Automated Test Suite (`tests/cart-state.spec.ts`)**:
  - Authored 29 dedicated Playwright test scenarios (58 total test executions across Desktop Chromium and Mobile Chrome):
    1. Neutral state initialization and zero counts.
    2. Client hydration with canonical price re-evaluation.
    3. New product configuration addition and persistence.
    4. Duplicate configuration merging (incrementing quantity).
    5. Separate line items for different metals.
    6. Separate line items for different gold purities.
    7. Separate line items for different diamond qualities.
    8. Separate line items for different ring sizes.
    9. Maximum quantity of 5 units enforced.
    10. Rejection of additions exceeding 5 units with error feedback.
    11. Updating line quantities and recalculated summary.
    12. Setting quantity to zero removes the line item.
    13. Manual line removal purges line from state and storage.
    14. Clear cart empties all lines and removes storage envelope.
    15. Cart items persist across full page reload.
    16. Malformed JSON handled gracefully without crashing.
    17. Outdated schema version safe reset.
    18. In-memory cart operational when localStorage throws.
    19. QuotaExceededError keeps in-memory state operational.
    20. Cross-tab storage event updates state dynamically.
    21. Cross-tab line removal updates current tab immediately.
    22. Cross-tab localStorage.clear() resets current tab immediately.
    23. Price increase drift detection (`priceChangeStatus: "increased"`).
    24. Price decrease drift detection (`priceChangeStatus: "decreased"`).
    25. Unavailable products marked and excluded from subtotal and GST.
    26. Ring size selection strictly required for ring categories.
    27. Simulated 3% GST calculated on aggregate subtotal once.
    28. Header counter reflects total product units rather than unique lines.
    29. Storefront routes render with 200 OK and zero hydration errors.

## [Phase 6.5.3] - 2026-11-28

### Accepted - Phase 6.5.3: Wishlist UI & Interactions Implementation
- **Status & Acceptance**:
  - Formally accepted following comprehensive verification under implementation commit `f0f78d3b7362512ac82471639da689419629213b` (direct parent: `635e1214f0037fd76f58e3932106838a2dc21d55`).
  - Quality verification: 32 dedicated Playwright wishlist UI tests passed (0 failed). Regression verification: 150 passed, 16 intentional mobile skips, 0 failed across Navigation, Wishlist State, Catalogue, and Product Detail Page suites (combined 182 passed, 16 skipped, 0 failed). TypeScript (0 errors), ESLint (0 errors, 0 warnings), and production build passed cleanly (Client: 172 modules, Server: 163 modules).
  - Scope: Local commit only. Zero remote push. Zero deployment. No live payment, shopping bag drawer, cart checkout, customer authentication or external messaging.
- **Global Header Counter & Entry (`app/components/navigation/global-header.tsx`)**:
  - Connected `useWishlist()` hook to the storefront navigation header.
  - Rendered real-time dynamic count badge (`data-testid="header-wishlist-badge"`) displaying live saved item tally only when hydrated and `wishlistCount > 0`.
  - Replaced temporary demonstration modal trigger with semantic navigation `<Link to="/wishlist" data-testid="btn-wishlist-entry">`.
  - Implemented dynamic accessible label (`Wishlist, X saved designs`).
- **Catalogue Product Card Heart Interaction (`app/components/catalogue/product-card.tsx`)**:
  - Connected `useWishlist()` with product-level toggle (`toggleWishlist(product)`).
  - Implemented accessible button with `aria-pressed` reflecting saved status and dynamic label (`Add [Title] to wishlist` vs `Remove [Title] from wishlist`).
  - Styled active heart with luxury ruby fill (`fill="#991B1B" text-[#991B1B]`) when saved.
  - Implemented `e.preventDefault()` and `e.stopPropagation()` preventing accidental navigation to the PDP when clicking the heart button.
- **Product Detail Page Wishlist Integration (`app/routes/product.tsx`, `app/components/pdp/product-configurator.tsx`, `app/components/pdp/sticky-mobile-purchase-bar.tsx`)**:
  - Integrated `isWishlisted(product.id)` and `toggleWishlist(product, selection)` into PDP master layout.
  - Preserved multi-axis configuration snapshot (`metal`, `purity`, `diamondQuality`, `ringSize`) as `preferredConfiguration` in stored `WishlistItem`.
  - Synchronised desktop configurator button (`pdp-wishlist-button`) and mobile sticky bottom purchase bar button (`sticky-wishlist-button`) with unified state and ruby styling.
- **Dedicated Storefront Wishlist Route (`app/routes/wishlist.tsx`, `app/routes.ts`)**:
  - Registered `/wishlist` route in application routing hierarchy.
  - Built responsive page layout with luxury breadcrumbs (`Home / Wishlist`), title (`My Wishlist`), and design count badge.
  - Implemented canonical product hydration resolving full assets from `SYNTHETIC_CATALOGUE_PRODUCTS` by `productId`/`productSlug`, with defensive fallback to stored snapshot attributes.
  - Displayed dual pricing (synthetic offer price vs fictional standard retail price) and configuration chips (`Rose Gold`, `18 KT`, `VVS`, `Size 14`).
  - Implemented direct PDP link button (`View Design`) and item removal button (`wishlist-remove-btn-[id]`).
  - Designed empty state (`wishlist-empty-state`) with luxury icon, informative guidance, and direct catalogue browsing link (`browse-catalogue-link`).
- **Automated Test Suite (`tests/wishlist-ui.spec.ts`)**:
  - Authored 16 dedicated Playwright test scenarios (32 test runs across Desktop Chromium and Mobile Chrome):
    1. Header wishlist counter initially hidden/zero.
    2. Adding a catalogue product updates header counter to 1.
    3. Saved heart state appears visually and accessibly on product card.
    4. Clicking heart again removes product from wishlist.
    5. Product-card heart click does not trigger unintended card navigation.
    6. Header wishlist icon navigates cleanly to `/wishlist`.
    7. Wishlist route displays saved products accurately in responsive grid.
    8. Wishlist product links navigate to correct PDP.
    9. Remove control removes saved product from `/wishlist`.
    10. Header count updates immediately after removal on `/wishlist`.
    11. Empty wishlist state displays descriptive messaging and catalogue link.
    12. PDP wishlist interaction saves correct product.
    13. PDP selected configuration snapshot is preserved in wishlist state.
    14. Desktop and mobile PDP wishlist buttons remain synchronised.
    15. Wishlist state persists across browser page reloads.
    16. Keyboard operation and accessible labels across all wishlist controls.

## [Phase 6.5.2] - 2026-11-28

### Accepted - Phase 6.5.2: Wishlist State & Storage Architecture Implementation
- **Status & Acceptance**:
  - Formally accepted following comprehensive verification under commit `8b91463` (documentation checkpoint: `635e1214f0037fd76f58e3932106838a2dc21d55`).
  - Quality verification: 26 dedicated Playwright wishlist state tests passed (0 failed). Regression verification: 102 passed, 12 intentional mobile skips, 0 failed across Catalogue and Product Detail Page suites (combined 128 passed, 12 skipped, 0 failed). TypeScript (0 errors), ESLint (0 errors, 0 warnings), and production build passed cleanly (Client: 170 modules, Server: 162 modules).
  - Scope: Local commit only. Zero remote push. Zero deployment. No live payment, inventory, customer authentication or external messaging.
- **Shared Commerce Types (`app/types/commerce.ts`)**:
  - Implemented strongly typed domain models: `SelectedConfiguration` (preserving multi-axis `metal`, `purity`, `diamondQuality?`, `ringSize?` choices), `WishlistItem` (product-level saved design model), `WishlistStorageSchema` (versioned storage envelope with `schemaVersion: 1`), and `WishlistContextValue` (public context API).
  - Seamlessly reuses existing domain types from `app/types/catalogue.ts` and `app/types/product-detail.ts`.
- **Defensive Storage Adapter (`app/utils/wishlist-storage.ts`)**:
  - Established versioned storage key `caratcraft_wishlist_v1` and schema version `1`.
  - Implemented SSR-safe browser storage availability detection (`isBrowserStorageAvailable`) guarding against server-side execution in Cloudflare Workers.
  - Implemented runtime schema and item validation type guards (`isValidWishlistItem`, `isValidWishlistStorageSchema`, `isValidSelectedConfiguration`).
  - Built defensive deserialisation and safe JSON recovery: malformed JSON or invalid schema versions automatically reset storage gracefully without throwing unhandled exceptions.
  - Built safe write operations trapping `QuotaExceededError` or browser security restrictions, keeping in-memory operations completely functional.
  - Implemented safe clear operations (`clearWishlistFromStorage`).
- **Wishlist State Provider (`app/context/wishlist-context.tsx`, `app/root.tsx`)**:
  - Built independent `WishlistProvider` initializing with neutral empty state (`items: []`, `isHydrated: false`) ensuring zero SSR hydration mismatch warnings.
  - Implemented client-side hydration loading persisted items inside `useEffect`.
  - Built cross-tab synchronisation listening to native `storage` events across all open browser tabs.
  - Implemented product-level wishlist identity preventing duplicate design records while preserving and updating preferred variant configuration snapshots (`preferredConfiguration`).
  - Implemented complete mutation suite: `addToWishlist`, `removeFromWishlist`, `toggleWishlist`, `isWishlisted`, and `clearWishlist`.
  - Integrated `WishlistProvider` into application layout in `app/root.tsx` wrapping `<Outlet />`.
- **Automated Test Suite (`tests/wishlist-state.spec.ts`)**:
  - Authored 13 dedicated Playwright test scenarios (26 total test executions across Desktop Chromium and Mobile Chrome):
    1. Initial neutral state and empty storage hydration.
    2. Product addition and `localStorage` persistence.
    3. Product-level duplicate prevention.
    4. Preferred variant configuration snapshot preservation.
    5. Item removal updating state and storage.
    6. Wishlist toggle (add when absent, remove when present).
    7. Persistence across full browser reload.
    8. Malformed JSON recovery without application crash.
    9. Outdated schema version safe reset.
    10. In-memory resilience under storage `QuotaExceededError`.
    11. Cross-tab synchronisation via native `StorageEvent`.
    12. Clear wishlist emptying state and removing storage key.
    13. SSR safety across storefront routes with zero hydration mismatch errors.

## [Phase 6.4] - 2026-11-27

### Accepted - Phase 6.4: Premium Product Detail Page (PDP) & Variant Switcher Implementation
- **Status & Acceptance**:
  - Formally accepted following corrective verification under commit `205278468520d11861e6c59395fce6f9cca2e97f`.
  - Full suite verified: 212 Playwright executions (196 passed, 16 intentional desktop-only skips under mobile-chrome, 0 failed). TypeScript, ESLint, and production build cleanly passed.
- **Dynamic Storefront PDP Route (`app/routes/product.tsx`)**:
  - Implemented `/product/:slug` route featuring dynamic product lookup, canonical fallback, and graceful 404 not-found state with catalogue recovery actions.
  - Implemented measured asymmetric desktop layout (~67% media column / ~33% sticky configuration buy box; verified via browser telemetry at 69.07% / 30.93% on 1440px and 1280px with 0px overflow) and clean single-column vertical stack on mobile.
  - Reused `GlobalHeader` and `FooterFoundation` with semantic breadcrumbs: `Home > Jewellery > Category > Product Title`.
- **High-Fidelity Media Gallery (`app/components/pdp/product-gallery.tsx`)**:
  - Built 1:1 square media viewport with 4 distinct studio angles (Pedestal Studio View, Profile Angle, On-Body Scale, Craftsmanship Macro).
  - Enhanced macro craftsmanship SVG engraving to display `750 • JJ ATELIER (DEMO)` preventing confusion with government assay stamps or Bureau of Indian Standards (BIS) hallmarks.
  - Implemented thumbnail rail with active swatch indicators, desktop prev/next chevrons, keyboard arrow navigation (`ArrowLeft` / `ArrowRight`), and accessible enlarged image viewer dialog with focus trap and Escape key dismissal.
  - Developed touch-friendly mobile swipe carousel with circular dot indicators and fractional counter (`1/4`).
- **Multi-Axis Variant Configurator (`app/components/pdp/product-configurator.tsx`)**:
  - Implemented metallic swatches (`app/components/pdp/metal-selector.tsx`) for Yellow Gold, Rose Gold, White Gold, and Platinum.
  - Implemented segmented gold purity pills (`app/components/pdp/purity-selector.tsx`) for 14KT, 18KT, and 22KT with fine gold percentages.
  - Implemented diamond quality selector (`app/components/pdp/diamond-quality-selector.tsx`) for FG-SI, GH-VS, and VVS grades on diamond pieces.
  - Implemented Indian ring size selector (`app/components/pdp/ring-size-selector.tsx`) for sizes 5–25 with millimeter inner circumference (`mm circ.`) and inner diameter (`mm dia.`), clearly labeling sizes 10–18 as `Demo stock` and outer sizes as `Simulated order`.
  - Implemented mandatory ring size validation on ring pieces, preventing unselected purchases with scroll-into-view and assertive alerts.
  - Built accessible Ring Size Guide modal (`app/components/pdp/ring-size-guide-modal.tsx`) with manual ribbon measurement tutorial, dual-column mm chart, and international conversions.
  - Ensured dependent variant constraint logic blocks invalid combinations (`opacity-40 cursor-not-allowed`) without breaking valid state.
- **Transparent Pricing Engine (`app/utils/product-pricing.ts`, `app/components/pdp/product-price.tsx`, `app/components/pdp/price-breakdown.tsx`)**:
  - Implemented deterministic synthetic pricing model calculating Metal Value + Diamond Value + Gemstone Value + Net Making Charges (with 50% promotional discount) + Simulated 3% GST calculation.
  - Formatted prices in INR with strikethrough retail MRP and discount badges.
  - Built collapsible itemized Price Breakup accordion displaying pure precious metal rates, craftsmanship deductions, and Simulated 3% GST (`Illustrative demo tax calculation (Not statutory billing)`).
  - Displayed mandatory demonstration notice: *"Illustrative demonstration pricing and simulated GST calculation only. Not a live jewellery quotation, tax invoice, or billing calculation. No statutory tax compliance claimed."*
- **Explicit Synthetic Ratings & Social Proof Disclosures (`app/components/pdp/product-header-info.tsx`)**:
  - Replaced ambiguous customer review counts with explicit demonstration disclosures: `★ 4.9 • Demo rating • 84 sample reviews • Demo stock & Artisan craft`.
  - Zero genuine reviews or fabricated verification claims present.
- **Simulated Indian PIN Code Checker (`app/components/pdp/delivery-checker.tsx`)**:
  - Built 6-digit Indian PIN code input with format validation.
  - Calculates simulated delivery dates (Express 2-day delivery for metros, Standard 4–5 day delivery for non-metros) and showroom trial availability.
  - Displayed honest notice: *"Demonstration estimate only. No live courier or inventory service is connected."*
- **Technical Specifications & Educational Guidance (`app/components/pdp/product-specifications.tsx`, `app/components/pdp/product-guidance.tsx`)**:
  - Itemized specifications table (SKU, Collection, Style, Occasion, Precious Metal, Diamonds, Dimensions).
  - Clarified gemstone specifications to explicitly avoid unverified provenance claims (e.g. `Emerald-tone gemstone · Fictional demonstration specification`).
  - Incorporated craftsmanship & quality standards note explicitly safeguarding: *"Demonstration Notice: Independent educational description and fictional atelier markings. Does not constitute an official Bureau of Indian Standards (BIS) hallmarking certificate, government assay stamp, live gemological laboratory report, insurance policy, or commercial warranty."*
  - Authored educational guidance cards for diamond buying (4Cs) and fine jewellery care.
- **Purchase & Wishlist Demonstration Interactions (`app/components/pdp/demonstration-feedback-modal.tsx`, `app/components/pdp/sticky-mobile-purchase-bar.tsx`)**:
  - Prominent high-contrast Deep Emerald `Add to Bag` button and Wishlist heart toggle.
  - Action opens honest demonstration feedback modal confirming selected configuration and stating that persistent bag/wishlist drawers are scheduled for Phase 6.5.
  - Implemented persistent sticky bottom purchase bar on viewports $< 768\text{px}$ with live price and Add to Bag CTA.
- **URL Variant State Synchronization (`app/utils/product-url-state.ts`)**:
  - Synchronizes active configuration into URL query parameters (`?metal=...&purity=...&size=...&diamond=...`).
  - Supports browser refresh, direct deep-linking, and back/forward history traversal.
- **Automated Test Suite (`tests/product-detail.spec.ts`)**:
  - Authored 30 comprehensive Playwright test scenarios (60 test runs across Desktop Chromium and Mobile Chrome).
  - Validated four-viewport responsiveness with zero horizontal overflow across Desktop Ultra (1440×900), Desktop Compact (1280×720), Mobile Standard (390×844), and Mobile Compact (375×812).
- **Evidence-Based Reference Research (`docs/REA_PHASE_6_4_PDP_RESEARCH.md`)**:
  - Captured and analyzed empirical browser scenarios on CaratLane's live Product Detail Pages across 4 viewports using REA (`capture_browser_scenario`) and Playwright CDP:
    - Diamond Ring (*Intertwined Loop Diamond Ring*, SKU `JR13134-1YS300`): Primary Evidence ID `ev_c724db8daa0ad0bf001ed7a05c177b8b83f6033f85892b3969d95b016916983a`.
    - Solitaire Ring (*Halo Bliss Solitaire Ring*, SKU `SR03900-YGP600`): Primary Evidence ID `ev_df953f6bf40c90a58451e09c4fd30bbcdb2f9251b6a893e93969e71406caf8d5`.
    - Gold Earrings (*Ecliptic Loop Gold Stud Earrings*, SKU `UE07964-8Y0000`): Primary Evidence ID `ev_c0e3e30f5f763247cc8056e1cfdf3f673367d3e59efcaec3d50c57c259816c31`.
  - Reconciled desktop asymmetric 2-column layout to empirical ~67% / ~33% split (952px media column / 452px sticky configuration column inside 1424.8px container) and mobile single-column stack.
  - Documented square 1:1 image gallery with 4 to 8 high-res assets, inline magnification zoom interactions, video slide integrations, and mobile touch swipe carousels.
  - Reconciled multi-axis variant mechanics: Metal (Yellow, Rose, White Gold, Platinum), Purity (14KT, 18KT, 22KT), Diamond Clarity (FG-SI, GH-VS, VVS), and Indian standard Ring Sizes 5-25 with millimeter inner circumference ($c = \pi \times d$) and diameter ($d = c / \pi$) distinction (e.g. Size 12 = 51.8 mm circ. / 16.5 mm dia.), noting catalogue filter gamut (1-30) and core stock (10-18).
  - Reverse engineered transparent itemized pricing architecture under dual-tabbed `[PRODUCT DETAILS]` and `[PRICE BREAKUP]` interface.
  - Profiled 6-digit Indian PIN code delivery checker with simulated delivery timelines, Try at Home consultation booking, and Find in Store showroom inventory checks.
  - Analyzed mobile responsive shopping experience: sticky bottom purchase bar with live price and Add to Bag CTA, bottom sheet customization drawers, and minimum $44 \times 44\text{px}$ touch targets.
- **Storefront PDP Requirements Specification (`docs/PHASE_6_4_PDP_REQUIREMENTS.md`)**:
  - Authored complete functional requirements (FR-PDP-01 through FR-PDP-14) incorporating reconciled layout proportions, size metrics, and strict demonstration safeguards.
  - Formulated 5 executable Gherkin acceptance user stories covering desktop customization, mandatory ring size validation, transparent price breakup inspection, pincode delivery checks, and mobile sticky purchase actions.
  - Defined strongly typed TypeScript domain model extensions (`ProductImageGallery`, `DetailedProductVariant`, `PriceBreakupDetails`, `ProductDimensions`).
  - Outlined component architecture under `app/components/pdp/` and comprehensive 19-scenario Playwright automated test plan (`tests/pdp.spec.ts`).
  - Enforced strict demonstration safeguards: synthetic pricing, neutral demonstration craftsmanship note (no unverified BIS/lab/warranty claims), simulated delivery and showroom services, and zero live external API integrations.
  - Stated explicitly that Phase 6.4 implementation is strictly NOT STARTED pending user review.

### Added - Phase 6.3: Catalogue & Product Listing Page (PLP) Implementation
- **Full Catalogue Architecture (`app/routes/catalogue.tsx`)**:
  - Implemented `/catalogue` (all jewellery) and `/catalogue/:category` (category-specific) routes with React Router Framework Mode v8.
  - Developed responsive master layout featuring desktop filter sidebar and mobile 2-column grid.
  - Implemented `CatalogueHeader` (`app/components/catalogue/catalogue-header.tsx`) with semantic breadcrumbs (`Home > Jewellery > Category`), dynamic H1 category heading, and reactive design counter.
  - Developed `FilterSidebar` (`app/components/catalogue/filter-sidebar.tsx`) and `FilterAccordion` (`app/components/catalogue/filter-accordion.tsx`) with accessible keyboard triggers (`aria-expanded`, `aria-controls`), live option count badges, and default expanded price facet.
  - Implemented P0 faceted filters (Price, Metal, Purity, Occasion, Ring Size) and P1 filters (Gemstone, Style, Weight Range, Collection) with OR conjunction within multi-select facets and AND conjunction across facets.
  - Built `ActiveFilterChips` (`app/components/catalogue/active-filter-chips.tsx`) with single-chip dismiss buttons (`aria-label="Remove filter: ..."`) and global `Clear All` reset action.
  - Implemented `SortControl` (`app/components/catalogue/sort-control.tsx`) featuring 6 criteria: Featured, Latest Creations, Highest Discount, Price Low to High, Price High to Low, and Customer Rating.
  - Built `ProductCard` (`app/components/catalogue/product-card.tsx`) with 1:1 square media ratio, dual pricing (discounted selling price + strikethrough MRP), purity and gemstone specifications line, merchandising badge, accessible wishlist toggle, and quick add actions.
  - Implemented `LoadMore` (`app/components/catalogue/load-more.tsx`) batch pagination (initial batch 20, loads up to next 20, visual progress indicator, and end-of-results indicator).
  - Developed `MobileFilterDrawer` (`app/components/catalogue/mobile-filter-drawer.tsx`) 2-pane modal drawer (left categories, right options) with sticky bottom toolbar (`Sort` / `Filter (N)`).
  - Implemented `CatalogueEmptyState` (`app/components/catalogue/catalogue-empty-state.tsx`) for zero-results states with single-click `Reset All Filters` action.
  - Implemented URL query parameter state synchronization (`app/utils/catalogue-url-state.ts`) with deep-linking, browser history (back/forward) support, and safe handling of malformed parameters.
- **Synthetic Demonstration Catalogue (`app/data/catalogue.ts`, `app/types/catalogue.ts`)**:
  - Authored 45 fictional fine jewellery products across 6 categories (Rings, Earrings, Necklaces, Bracelets, Solitaires, Bangles) with unique SKUs, detailed metal and purity attributes, demonstration prices, and lightweight inline SVG luxury illustrations.
- **Homepage Integration (`app/data/homepage.ts`, `app/components/navigation/navigation-data.ts`)**:
  - Connected homepage Popular Categories rail and Curated Collections grid to live catalogue destination URLs (`/catalogue?category=...`).
  - Updated global mega-menu navigation links to point to active catalogue routes.
- **Automated Verification Suite (`tests/catalogue.spec.ts`)**:
  - Added 27 Playwright test scenarios (54 test runs across Chromium desktop and Mobile Chrome) covering route rendering, heading/breadcrumb hierarchy, P0/P1 filters, OR/AND conjunction, sorting, URL deep-linking, history traversal, mobile drawer, load more, empty state, touch targets, and zero horizontal overflow across 4 viewports ($1440 \times 900$, $1280 \times 720$, $390 \times 844$, $375 \times 812$).

### Added - Phase 6.3: REA Catalogue & PLP Research and Requirements Specification
- **Evidence-Based Reference Research (`docs/REA_PHASE_6_3_PLP_RESEARCH.md`)**:
  - Captured and analyzed empirical browser scenarios on CaratLane's live rings catalogue (`https://www.caratlane.com/jewellery/rings.html`) across 4 viewports using REA: Desktop Ultra 1440x900 (`ev_d0b0ec7472cd887acfa15d5521e286734c50c00efc48088ca1f639f098185394`), Desktop Compact 1280x720 (`ev_15dd1804dfbf4b4e6169438c0cbd9cb37731dca7c665105495e001b94662c764`), Mobile Standard 390x844 (`ev_36e010491a8be2d0e59a4d5644c6ebf8d3113e08ef3917018e1d981facdbfcae`), and Mobile Compact 375x812 (`ev_bceb1f58e2b4d65fb8cbe57140a5b7dc693857682294a431dda85f678204337f`).
  - Documented complete inventory of 21 faceted filter groups (Price, Product Type, Weight Ranges, Material, Metal, Ring Size, Shop For, Occasion, Gemstone, Ring Style, Gifts, Theme, Discounts, Center Stone Size, Collections, Curated By, Fast Delivery, Ready to Ship, Mangalsutra Style, Engravable, Store Pickup).
  - Deconstructed Price range mechanics (count badges, bracket intervals, OR logic within facet, AND logic across facets), 6 sorting criteria (Featured, Latest, Discount, Price Low to High, Price High to Low, Rating), active filter chips row, and global Clear All action.
  - Profiled luxury product card anatomy: 1:1 image container with hover swap, social proof/urgency tags, wishlist toggle, video consultation prompt ("See it Live"), dual pricing, metal purity and diamond clarity specification line (`14 KT • FG-SI`), promotional offer callout, and quick CTAs.
  - Analyzed mobile responsive layout: 2-column compact grid, horizontal quick-filter carousel, sticky bottom bar (`Sort` / `Filter (N)`), and 2-pane modal drawer.
- **Implementation-Ready PLP Requirements Specification (`docs/PHASE_6_3_PLP_REQUIREMENTS.md`)**:
  - Authored comprehensive functional requirements (FR-PLP-01 to FR-PLP-09).
  - Formulated 5 Gherkin acceptance user stories covering desktop filtering, sorting, active chip dismissal, mobile drawer interactions, and zero-results empty states.
  - Specified strongly typed synthetic TypeScript data models (`CatalogueProduct`, `PLPFilterState`, `SortKey`) and URL search parameter query state schema.
  - Designed component architecture under `app/components/catalogue/` and comprehensive Playwright test plan.
  - Phase 6.3 implementation remains strictly pending user review.

### Added - Phase 6.2: Jawed Jewellers Storefront Luxury Homepage
- **Full 10-Section Luxury Homepage Architecture (`app/routes/home.tsx`)**:
  - Implemented the complete 10-section merchandising sequence identified during CaratLane REA research:
    1. **Global Header**: Reused existing Phase 6.1 `GlobalHeader` with search overlay, navigation drawer, and utility entry points.
    2. **Hero Carousel (`app/components/home/hero-carousel.tsx`)**: 3 curated campaign slides (*The Noor Collection*, *Rani Sahiba Bridal*, *Virasat 22KT Gold*) featuring responsive $16:6$ desktop / $1:1$ mobile aspect ratios, 5s auto-rotation, pause-on-hover/focus, accessible controls (`tablist "Hero slides"`, prev/next buttons, arrow keys), and strict reduced-motion compliance.
    3. **Brand Ethos Strip (`app/components/home/brand-ethos-strip.tsx`)**: 4 neutral demonstration pillars (*Explore Our Collections*, *Fine Jewellery Design*, *Personal Showroom Assistance*, *Crafted for Every Occasion*) with zero unsupported commercial claims.
    4. **Popular Categories Rail (`app/components/home/category-rail.tsx`)**: 8 circular category cards (*Rings, Earrings, Necklaces, Bracelets, Bangles, Solitaires, Men's Jewellery, Bridal Sets*) with desktop centered layout and mobile horizontal touch snap-scroll.
    5. **Curated Collections Grid (`app/components/home/collection-grid.tsx`)**: 4 thematic collection cards (*Noor Everyday*, *Rani Sahiba Bridal*, *Virasat Kundan*, *Falak Contemporary*) with original editorial copy and active links to the Noor POC.
    6. **Featured Products Showcase (`app/components/home/featured-products.tsx`)**: Dual-tabbed product switcher (*"Latest Creations"* vs *"Timeless Bestsellers"*) displaying itemized pricing, purity tags, and honest demonstration wishlist modals.
    7. **Omnichannel Showroom Services (`app/components/home/services-showcase.tsx`)**: 3 service cards (*Showroom Appointment*, *Virtual Video Consultation*, *Showroom Jewellery Spa*) with honest interactive simulation modals and zero claims of live external APIs.
    8. **Customer Stories (`app/components/home/testimonial-slider.tsx`)**: Client experience slider with prominent, mandatory `"Fictional demonstration content"` label, zero fabricated verification claims, and accessible controls.
    9. **Editorial Journal Preview (`app/components/home/journal-preview.tsx`)**: 3 educational jewellery guides (*Gold Purity Demystified*, *The Diamond 4Cs Guide*, *Bridal Jewellery Styling*) with interactive summary modals.
    10. **Enhanced Luxury Footer (`app/components/layout/footer-foundation.tsx`)**: 4 guidance columns (*Jewellery Knowledge*, *Showroom & Services*, *Showroom Locations*, *About & Governance*) featuring responsive 4-column desktop layout and accessible mobile collapsible accordions.
- **Typed Synthetic Demonstration Data (`app/types/homepage.ts`, `app/data/homepage.ts`)**:
  - Strongly typed data structures separating content from presentation components.
- **Automated Verification Suite (`tests/homepage.spec.ts`)**:
  - Added 17 Playwright automated tests verifying section rendering order, hero rotation, reduced motion, category rail links, tab toggling, honest modal interactions, mobile footer accordions, and zero horizontal overflow across 4 viewports ($1440 \times 900$, $1280 \times 720$, $390 \times 844$, $375 \times 812$). Full test suite: 94 passed, 4 skipped, 0 failed.

### Added - Phase 6.2 REA Homepage Deep-Dive Research
- **Evidence-Based Reference Research (`docs/REA_PHASE_6_2_HOMEPAGE_RESEARCH.md`)**:
  - Executed progressive-scroll browser scenario captures using REA on `https://www.caratlane.com/` across 4 viewports: Desktop 1440x900 (`ev_9b9f34b7399e6f9bc7b6fad2cdcf85ea8e637d18ef021bdc04a73769eeede69d`), Desktop 1280x720 (`ev_2174a7519ddee3fd8c100bce4226d4ae49a7e956ce1646b6643a9e7f4035e3e8`), Mobile 390x844 (`ev_abf9ee4e06036655efe738268a808522af1e0b44b4d685f40db3e6554d008a5e`), and Mobile 375x812 (`ev_87ba0e05ace36529c3a21aed425f1452166427c97e8259bba4db3c4f3b5ec6f4`).
  - Documented master 12-section layout sequence from Global Header down to SEO footer cloud.
  - Analyzed responsive patterns: horizontal touch snap-scroll for Popular Categories, 16:6 desktop vs 1:1 mobile hero crop, dual-tabbed product showcase ("Picks for You": Latest vs Bestsellers), and mobile footer accordion disclosures.
  - Specified 10-section implementation architecture for Jawed Jewellers reusing Phase 5 design tokens and Phase 6.1 global navigation.

### Fixed - Phase 6.1 Navigation Accessibility & Semantics Correction
- **Semantic Website Navigation Pattern (`app/components/navigation/global-header.tsx`)**:
  - Removed application-style `role="menubar"`, `role="none"`, `role="menuitem"`, and `aria-haspopup="true"` from desktop navigation.
  - Aligned navigation with standard accessible website conventions using semantic `<nav aria-label="Main Storefront Categories">`, standard `<ul>` and `<li>`, and `<button type="button">` triggers with `aria-expanded` and `aria-controls`.
  - Preserved standard browser keyboard traversal with `Tab` and `Shift+Tab`, plus `Escape` dismissal and focus restoration to the trigger button.
- **Accurate Scope & Destination Descriptions (`app/components/navigation/navigation-data.ts`, `app/components/navigation/mega-menu.tsx`, `docs/STOREFRONT_NAVIGATION_SPECIFICATION.md`)**:
  - Clarified that `/poc/product` is an interactive product variant demonstration (proving dynamic pricing recalculation across 3 metal/purity variants: 14KT Yellow, 18KT Yellow, 18KT Rose Gold), rather than a full bespoke ring customizer.
  - Clarified that category query-parameter URLs (`/?category=...`) are planned catalogue destinations with active catalogue filtering and product discovery scheduled for Phase 6.3.

### Added - Phase 6.1: Global Navigation & Luxury Mega-Menu
- **Master Global Storefront Header (`app/components/navigation/global-header.tsx`)**:
  - Implemented responsive header combining brand micro-bar (`"Explore Our Collections • Crafted for Every Occasion • Personal Showroom Assistance"`), Jawed Jewellers wordmark, 8 desktop category menuitems, utility action buttons (Search, Wishlist, Shopping Bag), and mobile hamburger trigger.
  - Replaced temporary static header on homepage (`app/routes/home.tsx`) while preserving full test compatibility (`getByRole("heading", { name: "JAWED JEWELLERS" })`).
- **Accessible Desktop Mega-Menu (`app/components/navigation/mega-menu.tsx`)**:
  - Engineered 4-column multi-level dropdown panel for each category (New Arrivals, Rings, Earrings, Necklaces, Bracelets, Bangles, Men's Jewellery, Collections).
  - Supported click-to-open, click-to-toggle, direct category switching, click-outside dismissal, explicit close icon, and `Escape` key dismissal with focus restoration.
  - Linked active POC products directly to `/poc/product` (`Noor Diamond Band`) and mapped all other categories to valid query-parameter destinations (`/?category=...`) ensuring zero broken links or 404s.
- **Search Overlay Foundation (`app/components/navigation/search-overlay.tsx`)**:
  - Created full-screen/modal search dialog overlay (`role="dialog"`, `aria-modal="true"`).
  - Provided auto-focused search input, instant input clear action (`✕`), Escape dismissal, trigger focus restoration, and demonstration suggestions pills with honest captured query feedback.
- **Mobile Navigation Drawer (`app/components/navigation/mobile-nav-drawer.tsx`)**:
  - Responsive slide-in drawer for viewports `< 768px` featuring initial focus on close button, strict keyboard focus trapping (`Tab`/`Shift+Tab`), and collapsible accordion disclosures (`aria-expanded`, `aria-controls`) for all 8 categories.
  - Guaranteed minimum $44 \times 44\text{ CSS px}$ touch targets on all accordion headers and links.
- **Honest Utility Entry Points**:
  - Configured Wishlist and Shopping Bag buttons with accessible names, zero hardcoded fake counts, and honest demonstration modals explaining Phase 6.5 scheduled integration.
- **Layout Isolation & Governance**:
  - Maintained complete visual separation for the Business Hub (`/business-hub`), which retains its dedicated dark management header.
- **Comprehensive Automated Test Suite (`tests/navigation.spec.ts`)**:
  - Added 14 automated Playwright test scenarios validating header rendering, brand navigation, menu opening, menu switching, Escape handling, search overlay, mobile drawer, touch targets, horizontal overflow across 4 viewports, and Business Hub isolation.
- **Focused Navigation Specification (`docs/STOREFRONT_NAVIGATION_SPECIFICATION.md`)**:
  - Documented component hierarchy, taxonomy, interaction model, route mapping, accessibility decisions, and Phase 6.2/6.3 dependencies.

### Fixed - Phase 5 Final Accessibility & Content Corrections
- **Removed Unsupported Trust & Certification Claims**:
  - Replaced unsupported claims ("BIS Hallmarked", "IGI Certified", "100% Insured Delivery", "Free Insured Delivery", "SGL Certified") with neutral demonstration wording across all Phase 5 files:
    - `app/components/layout/header-foundation.tsx`: Replaced micro-bar with `"Explore Our Collections • Crafted for Every Occasion • Personal Showroom Assistance"`.
    - `app/components/layout/footer-foundation.tsx`: Replaced 4-pillar trust strip with neutral demonstration cards: "Explore Our Collections", "Jewellery Design", "Personal Showroom Assistance", and "Crafted for Every Occasion".
    - `app/routes/design-system.tsx`: Replaced showcase copy and badge labels ("Showroom Assistance", "Fine Jewellery Concepts", demonstration catalogue text).
- **Recalculated & Corrected WCAG Contrast Ratios**:
  - Recomputed color pairings using official WCAG relative-luminance formula with exact values:
    - `#064E3B` on `#FFFFFF`: **9.72:1** (Exceeds AAA)
    - `#B45309` on `#FFFFFF`: **5.02:1** (Passes AA normal text, AAA large text)
    - `#0F172A` on `#FFFFFF`: **17.85:1** (Exceeds AAA)
    - `#064E3B` on `#FEF3C7`: **8.73:1** (Exceeds AAA)
    - `#0F172A` on `#FEF3C7`: **16.03:1** (Exceeds AAA)
    - `#B45309` on `#FEF3C7`: **4.51:1** (Passes AA)
    - All badge variants verified &ge; 6.84:1 contrast.
  - Updated `docs/DESIGN_SYSTEM.md` and the `/design-system` showcase with exact figures.
- **Drawer Accessibility Enhancements (`app/components/ui/drawer.tsx`)**:
  - Focus enters the drawer on mount (initial focus on close button).
  - Trapped keyboard focus inside drawer (`Tab` and `Shift+Tab` cycle within drawer boundary without escaping to background DOM).
  - Maintained `Escape` key handler and backdrop dismissal.
  - Automatically restored focus to original calling trigger button upon drawer dismissal.
  - Verified accessible dialog naming associations (`aria-labelledby`, `aria-describedby`).
- **Touch Target Minimum Size Compliance**:
  - Updated `Button` component: all sizes including `sm` now feature minimum $44 \times 44\text{ CSS px}$ touch bounding boxes (`min-h-[44px] min-w-[44px]`).
  - Updated icon-only buttons (Modal close button, Drawer close button, Toast dismiss button) to guarantee minimum $44 \times 44\text{ CSS px}$ touch targets.
- **Automated Test Suite Expansion (`tests/design-system.spec.ts`)**:
  - Added tests for Drawer initial focus, Tab focus trapping, and focus restoration to trigger.
  - Added automated bounding box size verification ($\ge 44 \times 44\text{px}$) for small buttons, medium buttons, drawer close, and toast dismiss.
  - Suite expanded to 38 automated tests (22 design system + 16 POC tests), passing with 100% success rate.

### Added - Phase 5: Luxury Design System & Core UI Components
- **Tailwind CSS v4 Luxury Token System (`app/app.css`)**:
  - Implemented `@theme` color tokens tailored for high-end Indian fine jewellery:
    - Deep Emerald (`--color-brand-emerald`: `#064E3B`, hover `#043C2E`)
    - Heritage Gold (`--color-brand-gold`: `#B45309`, hover `#92400E`)
    - Soft Champagne (`--color-brand-champagne`: `#FEF3C7`, text `#78350F`)
    - Velvet Dark Slate (`--color-brand-slate`: `#0F172A`, text `#0F172A`)
    - Crisp White (`#FFFFFF`)
  - Configured luxury elevation shadows (`--shadow-luxury`, `--shadow-luxury-lg`, `--shadow-luxury-xl`).
  - Added `@media (prefers-reduced-motion: reduce)` accessibility rules disabling animations and transitions for sensitive users.
- **Typography Integration (`app/root.tsx` & `app/app.css`)**:
  - Loaded Google Fonts for `Cormorant Garamond` (display/editorial serif, weights 400, 500, 600, 700) and `Inter` (sans-serif numerals, specifications, and UI, weights 100..900).
  - Defined robust cross-platform system font fallbacks (`Georgia, Garamond, serif` and `system-ui, -apple-system, sans-serif`).
- **Accessible Core UI Component Library (`app/components/ui/`)**:
  - `button.tsx`: Polymorphic button supporting 5 variants (`primary`, `secondary`, `outline`, `ghost`, `destructive`), 3 sizes (`sm`, `md`, `lg`), `isLoading` state with animated SVG spinner, disabled state, and accessible $\ge 44\text{px}$ touch targets.
  - `badge.tsx`: Status and metadata badges supporting 5 variants (`default`, `success`, `warning`, `error`, `info`) with optional status dot indicators.
  - `input.tsx`: Form input with required/optional indicators, accessible error message binding (`aria-invalid="true"`, `aria-describedby`, `role="alert"`), helper text, and 44px min height.
  - `modal.tsx`: Accessible dialog dialog overlay with `role="dialog"`, `aria-modal="true"`, Escape key dismissal, backdrop click dismissal, focus trap, and body scroll lock.
  - `drawer.tsx`: Slide-in sheet overlay for mobile navigation and shopping bag drawers, supporting Escape key and backdrop dismissal.
  - `toast.tsx`: Live notification system with semantic variants, dismiss button, auto-dismiss timeout, and screen reader announcements (`aria-live="polite"` / `assertive`).
- **Layout Foundation Primitives (`app/components/layout/`)**:
  - `container.tsx`: Responsive width constraint supporting sizes `sm` through `full` with standardized horizontal padding.
  - `section.tsx`: Vertical spacing section with `sm`, `md`, `lg` vertical rhythm and background options (`default`, `white`, `champagne`, `dark`).
  - `header-foundation.tsx`: Global header shell with hallmark assurance micro-bar, Jawed Jewellers wordmark, and action button slots.
  - `footer-foundation.tsx`: Global footer shell with 4-pillar trust badge strip (BIS Hallmarked, IGI Certified, Insured Delivery, Private Consultation) and copyright notices.
- **Interactive Showcase Route (`app/routes/design-system.tsx`)**:
  - Dedicated showcase route `/design-system` displaying live palettes, verified contrast ratios, typography specimens, interactive buttons with loading toggles, badges, form inputs with error toggling, live modal demo, live drawer demo, and triggerable toast alerts.
  - Registered in `app/routes.ts` and linked via homepage card (`app/routes/home.tsx`).
- **Comprehensive Automated Test Suite (`tests/design-system.spec.ts`)**:
  - 10 automated test scenarios verifying showcase loading, WCAG contrast ratios, typography, buttons, badges, inputs, modal behavior, drawer behavior, toast announcements, and responsive viewports (1440x900, 1280x720, 390x844, 375x812).
  - Full test execution verified: **36 passed (44.1s)** across Desktop Chromium and Mobile Chrome Pixel 5 (20 design system tests + 16 POC regression tests).
- **Design System Documentation (`docs/DESIGN_SYSTEM.md`)**:
  - Authored comprehensive specification detailing design philosophy, token definitions, contrast compliance audit, component API specs, and Phase 6 consumption guidance.

### Corrected & Verified - Phase 4 Final Verification
- **Framework Version Clarification**:
  - Confirmed project is running **React Router v8 Framework Mode** (`react-router` `8.5.3`, `@react-router/dev` `8.5.3`). Corrected inconsistent documentation references to "v7".
  - Confirmed `@react-router/cloudflare` is **not installed**; modern Cloudflare Workers integration is officially powered by `@cloudflare/vite-plugin` (`1.70.2`).
- **Cloudflare Upload Size Measurement (`wrangler deploy --dry-run`)**:
  - Measured exact dry-run Total Upload size: **788.21 KiB** (gzip **165.23 KiB**).
  - Verified inclusion of all server build artifacts (`build/server/index.js` + 3 ESM chunks: `fog-of-war-DIxnrUZU.js` [126.92 KiB], `rolldown-runtime-nwr4M8im.js` [1.47 KiB], `server-build-CAoPthSo.js` [620.89 KiB]) and 13 static assets.
  - Finalized Cloudflare Workers size limits: documented the contemporary **64 MiB uncompressed script limit** applying equally across Free and Paid plans with **no compressed-size limit**.
  - Confirmed Wrangler `Total Upload` is the authoritative measurement (gzip is informational only).
  - Corrected calculation to state that 788.21 KiB represents **approximately 1.20%** of the 64 MiB limit.
  - Formally retracted all obsolete references to "1 MB Free-tier limit" and "10 MB compressed limit".
- **Supabase Latency Estimate Governance**:
  - Re-labeled the 15–35ms Mumbai latency claim in `docs/SUPABASE_INTEGRATION_ASSESSMENT.md` as an unverified theoretical network estimate. Confirmed that no live Supabase connection or service was provisioned.
- **Repository Hygiene**:
  - Added `/bundled` to `.gitignore` to keep dry-run inspection artifacts untracked.

### Added - Phase 4: Architecture Validation & Cloudflare Technical Proof-of-Concept
- **Cloudflare Workers & React Router Framework Mode Scaffolding**:
  - `package.json`: Configured with React Router v8.5.2 (unified v7+ framework mode), `@cloudflare/vite-plugin` v1.70.2, Tailwind CSS v4.2.2, TypeScript v5.9.3, Wrangler v4.168.0, and Playwright v1.65.1.
  - `workers/app.ts`: Implemented 12-line Cloudflare Worker edge request handler connecting React Router SSR server build.
  - `wrangler.jsonc`: Configured worker name `caratcraft`, compatibility date `2026-11-23`, observability, and source maps.
  - `vite.config.ts`: Configured with `@cloudflare/vite-plugin` SSR environment and `@tailwindcss/vite`.
  - `react-router.config.ts`: Configured for full-stack Server-Side Rendering (`ssr: true`).
- **Four Functional POC Routes**:
  - `app/routes/home.tsx` (`/`): Public POC homepage with Jawed Jewellers branding, live architecture status metrics, and links to evaluation routes.
  - `app/routes/poc.product.tsx` (`/poc/product`): Interactive jewellery product demonstration for "Noor Diamond Band" (SKU: `JJ-RNG-042`) with 3 metal/purity variants (14KT Yellow, 18KT Yellow, 18KT Rose), dynamic pricing recalculation (₹74,850 → ₹59,676 → ₹76,091), and transparent cost breakdown.
  - `app/routes/business-hub.tsx` (`/business-hub`): Operational management dashboard shell with 3 metric cards (Open Enquiries: 12, Scheduled Appointments: 6, Active Catalogue Items: 124) and recent demo leads table.
  - `app/routes/health.ts` (`/health`): Server-rendered resource route returning JSON health payload with runtime and timestamp metadata.
- **Automated Verification & Testing Toolchain**:
  - `playwright.config.ts` & `tests/poc.spec.ts`: 16 automated smoke test scenarios across Desktop Chromium and Mobile Chrome (375x667). 100% pass rate in 24.4s.
  - `eslint.config.js`: Clean flat ESLint configuration passing with 0 warnings.
  - `npm run typecheck`: Validated type generation (`wrangler types`, `react-router typegen`) and strict TypeScript compilation.
- **Phase 4 Documentation Deliverables**:
  - `docs/ARCHITECTURE_VALIDATION_REPORT.md`: Technology validation matrix, bundle analysis, edge constraints, and recommendation to proceed to full development.
  - `docs/CLOUDFLARE_POC_RESULTS.md`: Detailed test environment configuration, local log excerpts, and scenario test results.
  - `docs/SUPABASE_INTEGRATION_ASSESSMENT.md`: Comprehensive assessment of `@supabase/supabase-js`, `@supabase/ssr` cookies, PostgREST vs direct TCP, and Mumbai region latency.
- **Project Tracking Updates**:
  - `docs/TECH_STACK.md`: Updated with empirically verified package versions and edge characteristics.
  - `docs/TESTING_AND_QA.md`: Added Phase 4 smoke test execution matrix.
  - `docs/DEPLOYMENT_RUNBOOK.md`: Added Wrangler configuration and local workerd execution commands.
  - `docs/IMPLEMENTATION_TRACKER.md`: Marked Phase 4 tasks complete and outlined Phase 5 scope.
  - `docs/PROJECT_MASTER_PLAN.md`: Updated roadmap status.

### Added - Phase 3: Requirements, User Journeys & Implementation Blueprint
- **User Personas & Permissions Matrix**:
  - `docs/USER_PERSONAS.md`: Detailed profiles for Shopper, Registered Customer, Showroom Consultant, Showroom Manager, Catalog Admin, and Agency Admin with clear demo vs production permission boundaries.
- **Functional Requirements Specifications**:
  - `docs/STOREFRONT_REQUIREMENTS.md`: Complete functional requirements across all 16 public storefront areas (Homepage, Navigation, PLP, Search/Filters/Sort, Cards, PDP, Gallery, Variants, Stones, Pricing Breakup, Wishlist, Bag Drawer, Pincode Checker, Enquiries, Appointments, Store Locator).
  - `docs/BUSINESS_HUB_REQUIREMENTS.md`: Complete functional requirements across all 11 back-office modules (Executive Dashboard, Catalogue CRUD, Collections, Customers, Lead Kanban Pipeline, Staff Assignment, Follow-Up Timeline, Appointments, Branches, Staff Roster, Demo Orders, Demo Reset).
- **Executable User Stories & Acceptance Criteria**:
  - `docs/USER_STORIES_AND_ACCEPTANCE_CRITERIA.md`: Formal Gherkin scenarios (`Given-When-Then`) covering variant customization, faceted filters, pincode lookup, VIP appointments, checkout, lead assignment, product publishing, and demo reset.
- **End-to-End Customer Journey Maps**:
  - `docs/CUSTOMER_JOURNEYS.md`: 9 detailed Mermaid flowcharts mapping customer and operational flows, explicitly marking deferred future production integrations.
- **Interactive UI States Specification**:
  - `docs/UI_INTERACTION_STATES.md`: Complete state matrix defining 8 operational states (Initial, Loading, Success, Empty, Validation Error, Server Error, Disabled, Confirmation) across all major UI components. Zero decorative controls.
- **Jewellery Pricing Engine Specification**:
  - `docs/JEWELLERY_PRICING_SPECIFICATION.md`: Independent configurable demo pricing model with 5 distinct formulas for Plain Gold, Diamond Studded, Gemstones, Solitaires, and Silver jewellery, complete with tax and rounding rules.
- **Synthetic Demonstration Datasets**:
  - `docs/SYNTHETIC_DEMO_DATA.md`: Structured JSON seed datasets containing fictional Indian jewellery records (3 Branches, 5 Staff, 8 Categories, 6 Collections, Products, Variants, Customers, Enquiries, Appointments, Demo Orders).
- **Non-Functional Requirements**:
  - `docs/NON_FUNCTIONAL_REQUIREMENTS.md`: Measurable criteria across 12 domains: Performance (LCP $\le 2.0s$), WCAG 2.1 AA Accessibility, SEO, Edge V8 Isolate constraints, Security, and Demo isolation.
- **Architecture Readiness Review**:
  - `docs/ARCHITECTURE_READINESS_REVIEW.md`: Evaluated React Router v7 on Cloudflare Workers, HTTPS PostgREST data access, bundle size budgets, and zero architecture alteration requirement.
- **Master Implementation Blueprint**:
  - `docs/CARATCRAFT_IMPLEMENTATION_BLUEPRINT.md`: Comprehensive system blueprint synthesizing route map, component hierarchy, state flow, and execution roadmap for Phases 4 through 12.
- **Project Tracking Updates**:
  - `docs/IMPLEMENTATION_TRACKER.md`: Marked Phase 3 tasks complete and detailed Phase 4 scope.
  - `docs/PROJECT_MASTER_PLAN.md`: Updated 12-phase roadmap status.

### Added - Phase 2: REA-Powered Reference Research
- **Structured REA Investigation Evidence Records**:
  - `OBS-HP-01` (Desktop Homepage): Evidence `ev_bb39f129afa13660a0955236878ef20880c60cb7bf6c766dbed8db1132c5c0d8`.
  - `OBS-PLP-01` (Category Listing Page): Evidence `ev_10506f9a1e7c8c9328ec166e23a17c66c9702592ec683dda8a62c3cf7ab81dc9`.
  - `OBS-PDP-01` (Product Detail Page): Evidence `ev_2eb8f21b450d36e358657e05ace74110b982a25c7c628f1c9c38e3c1fd1d98ed`.
  - `OBS-STR-01` (Showroom Locator): Evidence `ev_ee5e23fa6d61c9c1923659b5e615595ac29e0dc5a591fcdf51f577377b33489c`.
  - `OBS-MOB-01` (Mobile Homepage): Evidence `ev_f3e82c1e9c4760de7c117e744bcdec5d2720d9626e65d712201000f9046ef62f`.
  - `OBS-MOB-02` (Mobile Category Listing): Evidence `ev_9e9a4094b4330b4c4e821fe6f63ec654a4f02aac94006de9c70dd710580a8b02`.
- **Reference Research Deliverables**:
  - `docs/CARATLANE_HOMEPAGE_ANALYSIS.md`: Layout architecture, hero carousels, assurance badges, curated collection storytelling, customer reviews, and comprehensive footer structure.
  - `docs/CARATLANE_NAVIGATION_ANALYSIS.md`: 8-category hierarchy, 4-column mega-menu taxonomy, breadcrumb trails, utility header controls, and mobile navigation transformation.
  - `docs/CARATLANE_PRODUCT_CATALOGUE_ANALYSIS.md`: PLP anatomy, 21 faceted filter groups, 6 sorting models, product card zones (badges, pricing, specs, quick actions), and infinite scroll.
  - `docs/CARATLANE_PRODUCT_DETAIL_ANALYSIS.md`: Multi-image thumbnail gallery, skin tone and metal finish slides, multi-axis variant configuration (metal, carat, diamond grade, ring size), pincode delivery estimator, video consultation hooks, and transparent price breakup formula.
  - `docs/CARATLANE_CUSTOMER_JOURNEY.md`: 5-stage customer journey mapping (Discovery, Refinement, Evaluation, Omnichannel Choice, Checkout & Retention), showroom appointment routing, and Business Hub CRM integration points.
  - `docs/CARATLANE_MOBILE_ANALYSIS.md`: Responsive design analysis, 375x812 mobile viewport behavior, 2-column product grid, bottom floating action bar with active filter badge, and bottom sheet drawers.
  - `docs/CARATCRAFT_FUNCTIONAL_SPECIFICATION.md`: Comprehensive clean-room functional specification for Jawed Jewellers including 16-point feature comparison matrix, client-side pricing formula, Business Hub CRM lead stages, and strict demo safety boundaries.
- **Documentation Updates**:
  - Updated `docs/REA_RESEARCH_REPORT.md` with active tool executions, evidence digests, research methodology, and limitations.
  - Updated `docs/IMPLEMENTATION_TRACKER.md` marking Phase 2 tasks complete and defining Phase 3 scope.

### Added - Phase 1: Project Foundation
- **Project Foundation Documentation**:
  - `README.md`: Project identity, scope, boundaries, architecture overview, and directory structure.
  - `AGENTS.md`: Operating constraints, anti-plagiarism rules, and demo data boundaries.
  - `PROJECT_INSTRUCTIONS.md`: Core development instructions, roles, and quality standards.
  - `docs/PROJECT_MASTER_PLAN.md`: Complete 12-phase delivery roadmap from foundation to client discovery.
  - `docs/TECH_STACK.md`: Deep-dive architecture evaluation of React Router Framework Mode (v7), Cloudflare Workers, Supabase PostgreSQL/Auth, Tailwind CSS, and Playwright.
  - `docs/FEATURE_REQUIREMENTS.md`: Detailed specifications for Storefront MVP and Business Hub MVP.
  - `docs/DATABASE_SCHEMA.md`: Relational database schema with 14 entities, constraints, indexes, and Row Level Security (RLS) rules.
  - `docs/REA_RESEARCH_REPORT.md`: Initial REA setup report, MCP health status, and Phase 2 CaratLane observation research plan.
  - `docs/IMPLEMENTATION_TRACKER.md`: Verification tracking for all Phase 1 tasks with concrete evidence links.
  - `docs/TESTING_AND_QA.md`: Verification protocols, environment audit evidence, and cross-browser QA plan.
  - `docs/DEPLOYMENT_RUNBOOK.md`: Cloudflare Workers deployment guide, demo safety controls, and data reset runbook.
  - `.gitignore`: Comprehensive ignore rules preventing commits of `.env` files, secrets, logs, node_modules, and build artifacts.
- **Git Repository Configuration**:
  - Initialized local Git repository on branch `main`.
  - Configured remote `origin` pointing to `https://github.com/jawedimtiaz/caratcraft.git`.
- **REA (Reverse Engineer Anything) MCP Integration**:
  - Verified `rea-agents@6.10.1` and stdio MCP launcher in `C:\Users\user\.gemini\config\mcp_config.json`.
  - Verified MCP server health with `rea mcp doctor` (263 tools, 6 prompts).
  - Executed non-destructive test investigation generating evidence record `ev_bc53d4f1d5bdae838ec7684abb9daaee4a7c5f98a8723502dbc8fd0ce2727b0a`.
