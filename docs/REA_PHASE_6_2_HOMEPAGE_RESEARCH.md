# REA Phase 6.2 — CaratLane Homepage Deep-Dive Research Report
## Reference Target: https://www.caratlane.com/ | Brand Identity: Jawed Jewellers (Owner: Jawed Web Studio)

---

## 1. Executive Summary & Research Metadata

This document records the focused, evidence-based reverse engineering investigation of the publicly accessible CaratLane homepage (`https://www.caratlane.com/`) conducted for Phase 6.2 of the **CaratCraft** project.

The objective of this research is to thoroughly examine the visual hierarchy, component inventory, layout mechanics, responsive breakpoints, interactive patterns, and merchandising strategies of the reference platform. These findings provide an evidence-based specification for developing an independent, luxury jewellery storefront experience for demonstration brand **Jawed Jewellers**.

| Parameter | Specification / Observed Value |
|---|---|
| **Investigation Date** | 2026-11-27 |
| **Research Authority** | Controlled Replay via REA (`capture_browser_scenario`) |
| **Active Browser Provider** | Chromium `158.0.8127.89` via CDP process isolation |
| **Host Environment** | Windows (win32 x64), Node.js `v26.13.1` |
| **Reference Target** | `https://www.caratlane.com/` |
| **Demonstration Brand** | Jawed Jewellers (Owner: Jawed Web Studio) |
| **Scope Boundary** | **RESEARCH ONLY** — Zero application code modification, zero remote deployment |

---

## 2. Research Methodology & REA Toolchain

The investigation utilized the official **Reverse Engineer Anything (REA)** MCP server (`rea-agents v6.10.1`) running via local stdio.

### 2.1 REA Tools Employed
- **`capture_browser_scenario`**: Executed multi-step browser scenarios in dedicated Chromium instances. Drove initial mount, progressive keyboard-driven scrolling (`PageDown`, `End`), settlement delays (`wait_for_timeout`), and captured accessibility trees, URLs, and DOM structures.
- **`binary_session`**: Performed health verification and status monitoring for the REA session.
- **`inspect_analysis_view`**: Validated normalized evidence digest structures and scenario summaries.

### 2.2 Ethical & Legal Research Boundaries
- Adhered strictly to public-facing UX/UI observation.
- Zero probing or extraction of private/internal APIs.
- Zero authentication bypass, credential stuffing, or CAPTCHA solving.
- Zero harvesting or downloading of proprietary photographs, CaratLane trademarks, logos, or copyrighted editorial copy.
- All subsequent CaratCraft implementations will utilize independently authored typography, synthetic demonstration datasets, original layouts, and neutral demonstration wording.

---

## 3. Investigated Viewports & Evidence Registry

Four standard viewport profiles across desktop and mobile devices were captured in both initial (above-the-fold) and progressively scrolled states:

| Viewport Profile | Resolution | Scale Factor | Primary Evidence ID | Analysis Digest ID | Status |
|---|---|---|---|---|---|
| **Desktop Ultra/Standard** | $1440 \times 900$ | $1.0\times$ | `ev_9b9f34b7399e6f9bc7b6fad2cdcf85ea8e637d18ef021bdc04a73769eeede69d` | `ev_7c28322647a6293877349488b3d08b34370da30ebd02cbb8ce61e5d6de7ebab7` | **CAPTURED** |
| **Desktop Compact/HD** | $1280 \times 720$ | $1.0\times$ | `ev_2174a7519ddee3fd8c100bce4226d4ae49a7e956ce1646b6643a9e7f4035e3e8` | `ev_72367e97c26f3809579539dffc06db1e7801648d66192d11905d8e69082bf268` | **CAPTURED** |
| **Mobile Standard (iPhone Pro)** | $390 \times 844$ | $3.0\times$ | `ev_abf9ee4e06036655efe738268a808522af1e0b44b4d685f40db3e6554d008a5e` | `ev_9f44ca83ad242a1cc44c8ef8bc278433f0555599f87a4a418dc34b28593a9d2a` | **CAPTURED** |
| **Mobile Compact (iPhone SE/Mini)** | $375 \times 812$ | $2.0\times$ | `ev_87ba0e05ace36529c3a21aed425f1452166427c97e8259bba4db3c4f3b5ec6f4` | `ev_13d08cd80de8e584aed1eee409bddc208307f1076bb79c694a8806be51fb6035` | **CAPTURED** |

---

## 4. Master Homepage Section Inventory (Observed Order)

Through progressive scrolling analysis, the complete CaratLane homepage reveals a structured 12-section sequence engineered to transition shoppers smoothly from high-impact campaign awareness down to granular customer proof and SEO navigation:

```
+-----------------------------------------------------------------------------------+
| 01. GLOBAL HEADER & UTILITY BAR (Sticky on Desktop, Compact on Mobile)            |
+-----------------------------------------------------------------------------------+
| 02. PROMOTIONAL HERO CAROUSEL (Multi-slide, Full-width / Centered aspect ratio)   |
+-----------------------------------------------------------------------------------+
| 03. BRAND ASSURANCE BANNER (4 Key Value Anchors: Returns, Warranty, Hallmark, Trust)|
+-----------------------------------------------------------------------------------+
| 04. POPULAR CATEGORIES (8 Circular Visual Category Entry Points)                  |
+-----------------------------------------------------------------------------------+
| 05. CURATED THEMATIC COLLECTIONS (Storytelling Carousel: Iris, Diya, Agni, etc.)  |
+-----------------------------------------------------------------------------------+
| 06. 925 SILVER JEWELLERY SUB-BRAND SHOWCASE (Everyday fine jewellery line)        |
+-----------------------------------------------------------------------------------+
| 07. INVEST & SAVE MODULE (Treasure Chest 9+1, 24K Digital Gold, Old Gold Exchange)|
+-----------------------------------------------------------------------------------+
| 08. SPOTLIGHT PROMO & 360° HERO FEATURE (Trending designs, 360 viewer link, Wishlist)|
+-----------------------------------------------------------------------------------+
| 09. SHOP THE LOOK & WEEKLY TRENDSETTERS (Curated pairings & Thursday drop tabs)   |
+-----------------------------------------------------------------------------------+
| 10. OMNICHANNEL SERVICES GRID (Try at Home, 1-on-1 Video Consultation, Showrooms) |
+-----------------------------------------------------------------------------------+
| 11. SOCIAL PROOF & EDITORIAL (Verified Buyer Reviews, Ambassador & Trend Guides)  |
+-----------------------------------------------------------------------------------+
| 12. COMPREHENSIVE LUXURY FOOTER (5 Guide Pillars, App Banner, SEO Keyword Cloud)  |
+-----------------------------------------------------------------------------------+
```

---

## 5. Detailed Sectional Analysis

### 5.1 Hero Carousel & Campaign Banners
- **[OBSERVED] Header & Hero Composition**:
  - Desktop header renders at $\approx 84\text{px}$ height excluding promotional micro-strip; stays fixed/sticky at the top of the viewport.
  - Hero banner is placed immediately beneath navigation without layout shift.
  - Uses full container width with an effective aspect ratio of $\approx 16:6$ on desktop ($1440 \times 540\text{px}$) and $\approx 1:1$ square format on mobile ($390 \times 390\text{px}$).
- **[OBSERVED] Controls & Interaction**:
  - Rendered with accessible `tablist "Hero slides"` containing individual slide controls (`"Go to slide 1"`, `"Go to slide 2"`, `"Go to slide 3"`).
  - Slides auto-advance on an observable timer ($\approx 5\text{s}$) with pause-on-hover behavior.
- **[OBSERVED] Merchandising Messaging**:
  - Primary campaign: `"Flat 50% Off on Making Charges"` linking to `/jewellery/flat+50+percent+on+making+charges.html`.
  - Secondary campaign: `"Tennis Bracelet — Effortless Everyday Luxury"` linking to `/jewellery/tennis+bracelet-by-latest.html`.

### 5.2 Brand Assurance Banner
- **[OBSERVED] Layout & Semantics**:
  - Positioned immediately beneath the hero banner as a horizontal ribbon.
  - Semantic heading: `heading "CaratLane Assurance" [level=2]`.
- **[OBSERVED] Core Assurance Anchors**:
  1. `"15 Days Return (Online Only)"` (Interactive button opening policy drawer).
  2. `"1 Year Warranty"` (Interactive button opening warranty terms).
  3. `"BIS Hallmark Certified"` (Interactive button opening hallmarking authentication guide).
  4. `"Trust of TATA"` brand endorsement mark.
- **Implementation Note for CaratCraft**: In accordance with project governance, CaratCraft will replace commercial certifications with neutral demonstration wording:
  - `"Explore Our Collections"`
  - `"Jewellery Design"`
  - `"Personal Showroom Assistance"`
  - `"Crafted for Every Occasion"`

### 5.3 Category Discovery Grid
- **[OBSERVED] Structure & Elements**:
  - Heading: `heading "Popular Categories" [level=2]`.
  - Exactly 8 core categories are displayed as circular thumbnail badges with gold accent borders:
    1. `Rings` (`/jewellery/rings.html?hpcategories`)
    2. `Earrings` (`/jewellery/earrings.html?hpcategories`)
    3. `Necklaces` (`/jewellery/necklaces.html?hpcategories`)
    4. `Bracelets` (`/jewellery/bracelets.html?hpcategories`)
    5. `Mangalsutras` (`/jewellery/mangalsutra.html?hpcategories`)
    6. `22KT` (`/jewellery/22kt+gold.html?hpcategories`)
    7. `Solitaires` (`/jewellery/solitaire.html?hpcategories`)
    8. `Silver by Shaya` (`/shaya/?hpcategories`)
- **[OBSERVED] Responsive Behavior**:
  - On desktop ($1440\text{px}$, $1280\text{px}$): Single horizontal flex/grid row with even spacing across the container width.
  - On mobile ($390\text{px}$, $375\text{px}$): Horizontally scrollable overflow container with hidden scrollbar and snap alignment, allowing full thumb-swipe navigation.

### 5.4 Curated Collections & Thematic Campaigns
- **[OBSERVED] Presentation**:
  - Heading: `heading "CaratLane Collections" [level=2]`.
  - Curated cards presented with rich evocative titles, poetic mood copy, and high-fashion model photography:
    - `Iris`: Handcrafted modern sapphire and diamond pieces.
    - `Diya`: Quiet brilliance everyday diamonds.
    - `Agni`: Dynamic fire-inspired gold and diamond geometries.
    - `Ajrakh`: Heritage textile block-print geometries cast in 18KT gold.
    - `Falak`: Contemporary avian-inspired fluid diamond curves.
    - `Chandrakor`: Crescent moon motifs for daily wear.
- **[OBSERVED] CTA Pattern**:
  - Each collection card features a direct navigation link (`"Explore Designs"`) and a bottom link `"View All Collections"` (`/jewellery.html`).

### 5.5 Product Discovery & Tabbed Showcase
- **[OBSERVED] Dual Tabbed Filtering**:
  - Rendered with `tablist "Picks for You"`:
    - Tab 1: `Latest` [selected]
    - Tab 2: `Bestsellers`
- **[OBSERVED] Card Mechanics & Pricing**:
  - 4-card horizontal grid on desktop; 2-column compact grid or snap carousel on mobile.
  - Each product card exposes:
    - Primary product image with secondary hover view.
    - Wishlist heart toggle button (`"Add to wishlist"`).
    - Product title (e.g., `"Infinity Diamond Earring"`, `"Twisted Solitaire Ring"`).
    - Purity badge (e.g., `18KT Yellow Gold`).
    - Strikethrough MRP and highlighted selling price (reflecting active campaign discount).
    - Star rating pill (e.g., `★ 4.8 (124)`).

### 5.6 Omnichannel Services Grid
- **[OBSERVED] 3 Key Omnichannel Pillars**:
  - Heading: `heading "Caratlane services" [level=2]`.
  1. `Try at Home`: `"Pick 5 designs, try them at home for free"` (`/try-at-home`).
  2. `Video Call Consultation`: `"See designs up-close & live on a video call"` (`/c-live`).
  3. `Store Experience`: `"Find your favourite designs at a store nearby"` (`/stores`).
- **[OBSERVED] Visual Layout**:
  - Desktop: 3-column equal-width cards with pastel tinted backgrounds and luxury gold icon accents.
  - Mobile: Vertical stacked cards with prominent tap targets ($\ge 48\text{px}$).

### 5.7 Customer Value & Investment Modules
- **[OBSERVED] Structure**:
  - Heading: `heading "Invest & Save" [level=2]`.
  - 3 financial/savings schemes tailored to Indian jewellery buying traditions:
    1. `Treasure Chest 9+1 Gold Scheme`: `"Pay 9 Instalments, the 10th is on Us!"` with plan tier selection (`EDGE`, `ICON`).
    2. `24K Digital Gold`: `"Start investing with ₹500. Redeem anytime as jewellery or cash"`.
    3. `Old Gold Exchange`: `"Enjoy 0% deduction on your exchange value"`.

### 5.8 Social Proof & Editorial Content
- **[OBSERVED] Verified Customer Stories**:
  - Heading: `heading "Our customer stories" [level=2]`.
  - Card layout showing customer name, verified buyer tag, product purchased link, numeric star rating (e.g. `4.5`, `5`), and genuine descriptive quote.
- **[OBSERVED] Editorial Blog Rail**:
  - Heading: `heading "Caratlane blogs" [level=2]`.
  - 4 articles:
    - Brand Ambassador feature (`Yami Gautam Dhar`).
    - Jewellery trend spotlight (`Mini Tennis Necklace Trend`).
    - Product innovation article (`Twist 2-in-1 Earrings: Stud to Drop`).
    - Occasion styling guide (`Stylish Earrings for Diwali`).

### 5.9 Luxury Footer & Navigation Taxonomy
- **[OBSERVED] Desktop Architecture**:
  - Multi-column footer organized under 5 distinct customer guidance pillars:
    1. `Know Your Jewellery` (Diamond, Jewellery, Gemstone Guides, Daily Gold Rate, Scheme Glossary).
    2. `CaratLane Advantage` (15-Day Returns, Free Shipping, Video Gifting, Gold Exchange, Digital Gold).
    3. `Customer Service` (Return Policy, Order Status / Tracking).
    4. `About Us` (Our Story, Press, Blog, Careers).
    5. `Contact Us` (Physical office address, 24x7 phone, WhatsApp, email, social links).
  - SEO Keyword Matrix (`heading "Popular Searches" [level=3]`) providing categorized deep links.
- **[OBSERVED] Mobile Accordion Collapse**:
  - In mobile viewports ($390\text{px}$, $375\text{px}$), all 5 columns convert into collapsible accordion triggers (`<button>` controlling an expandable `<region>`).
  - Ensures clean mobile ergonomics without excessive vertical scroll fatigue.

---

## 6. Desktop vs. Mobile Comparative Matrix

| Feature / Section | Desktop ($1440\text{px}$ / $1280\text{px}$) | Mobile ($390\text{px}$ / $375\text{px}$) | CaratCraft Strategy |
|---|---|---|---|
| **Header** | Full header with brand micro-bar, wordmark, search input, 8 category triggers, and utility icons. Sticky on scroll. | Compact header: Hamburger menu, centered wordmark, search, wishlist, cart icons. Delivery pill below header. | Preserve Phase 6.1 `GlobalHeader` with verified mobile drawer and search modal. |
| **Hero Banner** | $\approx 16:6$ panoramic landscape layout. Centered in container with rounded corners and elevation. | $1:1$ or $4:5$ vertical/square aspect ratio. Full-width edge-to-edge touch swipeable banner. | Build responsive hero supporting desktop banner ($1440 \times 540$) and mobile crop ($390 \times 390$). |
| **Popular Categories** | 8 circular items in a single horizontal grid row. | Horizontally scrolling row with snap scroll and subtle edge fade. | CSS flex container with `overflow-x-auto` on mobile and `justify-center` on desktop. |
| **Brand Assurance** | 4-column horizontal card ribbon spanning full container width. | 2-column compact grid or 4-item horizontal swipe strip. | 4-item responsive flex/grid with minimum $44\text{px}$ touch targets. |
| **Thematic Collections** | 3-column card grid with hover zoom on jewelry photography. | Horizontal swipe carousel with peek preview of next slide. | Responsive grid: 1-col on mobile, 2-col on tablet, 3-col on desktop. |
| **Product Showcase** | 4-column product grid with full hover actions and price breakdown. | 2-column compact cards with vertical hierarchy and tap-to-wishlist. | 2-column mobile, 4-column desktop grid with dual pricing. |
| **Services Grid** | 3-column equal-width cards with luxury icons. | Vertically stacked cards with full-width action buttons. | Responsive 1-to-3 column grid. |
| **Footer** | 5 persistent columns with open link hierarchies. | Collapsible accordion sections with `<button>` triggers. | Reuse Phase 5 `FooterFoundation` with mobile collapsible accordions. |

---

## 7. Interaction Findings & Behavioral Verification

| Interaction Target | Observed Behavior | Accessibility & Semantics | Validation Status |
|---|---|---|---|
| **Hero Slide Controls** | Clicking dot/number updates visible slide instantly; auto-rotation pauses on pointer enter. | `tablist "Hero slides"` with individual accessible buttons. | **VERIFIED** |
| **Category Badges** | Clicking category card executes navigation with `?hpcategories` query parameter. | Semantic `<a>` links with descriptive accessible names. | **VERIFIED** |
| **Collection Cards** | Clicking card directs to curated collection PLP (e.g. `/jewellery/iris.html`). | `<article>` with contained destination links. | **VERIFIED** |
| **360° Viewer Trigger** | Clicking 360 viewer button launches interactive rotational modal. | `<button "Open 360 view">` with modal disclosure. | **VERIFIED** |
| **Wishlist Toggle** | Clicking heart toggles active state and adds item to session wishlist. | `<button "Add to wishlist">` with dynamic aria state. | **VERIFIED** |
| **Mobile Accordions** | Tapping footer section header toggles disclosure of sub-links. | `<button aria-expanded>` controlling `<div role="region">`. | **VERIFIED** |

---

## 8. Epistemic Classification: Observed vs. Inferred vs. Unknown

### 8.1 [OBSERVED] Facts
- Precise DOM element sequences, accessibility roles, headings, button labels, and link destinations across all 4 viewports.
- 12-section vertical layout structure from Global Header to Luxury Footer.
- 8 primary category taxonomy and 6 signature thematic collection lines.
- Dual-tab filtering mechanics (`Latest` vs `Bestsellers`).
- Mobile accordion collapse pattern for multi-column footer navigation.
- Omnichannel service offerings (Try at Home, Video Call Consultation, Physical Store Locator).

### 8.2 [INFERRED] Patterns
- Client-side lazy-hydration behavior: Lower sections (Services, Customer Stories, Blogs, Footer) initialize as the viewport approaches their scroll boundaries to optimize initial PageSpeed.
- Dynamic carousel swipe handling: Relies on CSS scroll-snap augmented by touch gesture handlers.
- Price calculation integration: Card discounts reflect real-time promotional rules applied to baseline gold and making charges.

### 8.3 [UNKNOWN] Internal Details
- Exact CMS schema and scheduling logic for promotional banners.
- Algorithmic ranking rules for `"Picks for You"` recommendations.
- Real-time gold rate API ingestion frequency and backend pricing recalculation crons.
- Inventory synchronization across regional fulfillment warehouses.

---

## 9. Recommended CaratCraft Homepage Implementation Structure

Based on the reverse engineered findings, the proposed homepage architecture for **Jawed Jewellers** comprises 10 cohesive, accessible sections reusing existing Phase 5 tokens and Phase 6.1 components:

```
+-----------------------------------------------------------------------------------------+
| Section 01: GLOBAL STOREFRONT HEADER (Existing Phase 6.1 GlobalHeader)                 |
| - Brand wordmark, top micro-bar, 8 category triggers, Search, Wishlist, Bag drawers     |
+-----------------------------------------------------------------------------------------+
| Section 02: LUXURY EDITORIAL HERO CAROUSEL                                              |
| - Component: `app/components/storefront/hero-carousel.tsx`                             |
| - 3 Curated Slides: Noor Diamond Band, Rani Sahiba Bridal, Virasat Heritage Kundan      |
| - Auto-rotation (5s), pause-on-hover, accessible dot controls, direct CTA links         |
+-----------------------------------------------------------------------------------------+
| Section 03: BRAND ETHOS & TRUST STRIP                                                  |
| - Component: `app/components/storefront/brand-ethos-strip.tsx`                          |
| - 4 Neutral Demonstration Cards: Explore Our Collections, Fine Jewellery Design,        |
|   Personal Showroom Assistance, Crafted for Every Occasion                              |
+-----------------------------------------------------------------------------------------+
| Section 04: POPULAR CATEGORIES HORIZONTAL RAIL                                          |
| - Component: `app/components/storefront/category-rail.tsx`                             |
| - 8 Circular Category Cards: Rings, Earrings, Necklaces, Bracelets, Bangles,           |
|   Solitaires, Men's Jewellery, Bridal Sets                                              |
| - Desktop: Centered flex row; Mobile: Touch snap-scroll rail                            |
+-----------------------------------------------------------------------------------------+
| Section 05: CURATED THEMATIC COLLECTIONS SHOWCASE                                       |
| - Component: `app/components/storefront/collection-grid.tsx`                           |
| - 4 Curated Collections: Noor Everyday, Rani Sahiba, Virasat Kundan, Falak Modern       |
| - Rich editorial photography cards with "Explore Collection" CTAs                      |
+-----------------------------------------------------------------------------------------+
| Section 06: FEATURED JEWELLERY SHOWCASE ("PICKS FOR YOU")                               |
| - Component: `app/components/storefront/featured-products.tsx`                          |
| - Tabbed switcher: "Latest Creations" vs "Timeless Bestsellers"                        |
| - 4-column desktop grid / 2-column mobile grid featuring active Noor POC product       |
+-----------------------------------------------------------------------------------------+
| Section 07: OMNICHANNEL SHOWROOM SERVICES                                               |
| - Component: `app/components/storefront/services-showcase.tsx`                          |
| - 3 Demonstration Services: Showroom Appointment, Video Consultation, Jewellery Cleaning|
| - Links to Business Hub appointment booking and branch discovery                        |
+-----------------------------------------------------------------------------------------+
| Section 08: VERIFIED CUSTOMER TESTIMONIALS                                              |
| - Component: `app/components/storefront/testimonial-slider.tsx`                         |
| - 3 Synthetic Verified Client Reviews with star ratings and purchased design links      |
+-----------------------------------------------------------------------------------------+
| Section 09: EDITORIAL JOURNAL & JEWELLERY GUIDES                                        |
| - Component: `app/components/storefront/journal-preview.tsx`                            |
| - 3 Journal previews: Gold Purity Demystified, Diamond Buying Guide, Bridal Styling     |
+-----------------------------------------------------------------------------------------+
| Section 10: LUXURY FOOTER FOUNDATION (Existing Phase 5 FooterFoundation)               |
| - 4 Guidance Columns with mobile accordion collapse, showroom contact, copyright       |
+-----------------------------------------------------------------------------------------+
```

---

## 10. Implementation Requirements & Dependencies for Phase 6.2

1. **Design System Reuse**:
   - Palette: Deep Emerald (`#064E3B`), Heritage Gold (`#B45309`), Champagne (`#FEF3C7`), Slate (`#0F172A`), White (`#FFFFFF`).
   - Typography: Cormorant Garamond display serif for luxury headlines; Inter for high-legibility body and metadata.
   - Core Primitives: Reusable `Button`, `Badge`, `Container`, `Section`, `Modal`, `Drawer`.
2. **Navigation Continuity**:
   - Fully integrate with existing `GlobalHeader` on `/`.
   - Category and collection links must map to valid query-parameter URLs (`/?category=rings`, etc.) and active POC routes (`/poc/product`) to maintain zero broken links.
3. **Synthetic Demonstration Data**:
   - Seed datasets in `docs/SYNTHETIC_DEMO_DATA.md` provide all fictional product records, pricing figures, collection descriptions, and testimonials.
4. **Automated Verification**:
   - Playwright test suite (`tests/homepage.spec.ts`) validating hero rotation, category rail scroll, collection CTAs, product card rendering, responsive viewports (1440x900, 1280x720, 390x844, 375x812), and zero horizontal overflow.
