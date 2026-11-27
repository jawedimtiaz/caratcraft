# Phase 6.4 — Product Detail Page (PDP) & Variant Switcher Functional Requirements Specification
## Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio) | Project: CaratCraft

---

## 1. Document Overview & Context

This document defines the comprehensive functional requirements, user stories, acceptance criteria, data models, URL query state specifications, component architecture, and automated test plan for **Phase 6.4: Product Detail Page (PDP) & Variant Switcher** of the **CaratCraft** luxury jewellery e-commerce platform.

These requirements directly synthesize the empirical findings from the Reverse Engineer Anything (REA) research of CaratLane documented in `docs/REA_PHASE_6_4_PDP_RESEARCH.md`. The resulting architecture establishes a high-fidelity, CaratLane-inspired jewellery shopping experience using independent Jawed Jewellers branding, original React 19/Tailwind CSS v4 components, and synthetic demonstration data.

> [!IMPORTANT]
> This document specifies requirements for future implementation. **Phase 6.4 implementation is strictly NOT STARTED**. No application source code is modified during Phase 6.4 research.

---

## 2. Storefront Functional Requirements (PDP)

### FR-PDP-01: Routing & Canonical URL Resolution
1. The storefront PDP shall be accessible at:
   - Primary route: `/catalogue/:category/:slug` (e.g. `/catalogue/rings/noor-celestial-diamond-band`).
   - Direct canonical route: `/product/:slug` (e.g. `/product/noor-celestial-diamond-band`), which gracefully renders the product with its category context.
2. If a non-existent slug is accessed, the route shall render a graceful 404 error page with navigation links back to `/catalogue`.

### FR-PDP-02: Header & Semantic Breadcrumb Trail
1. The PDP shall render a semantic breadcrumb: `Home` (`/`) > `Jewellery` (`/catalogue`) > `[Category Name]` (`/catalogue/:category`) > `[Product Title]` (`aria-current="page"`).
2. The page shall present a Level 1 heading (`<h1>`) displaying the official product title.
3. Directly adjacent to the heading, the page shall render an aggregated customer rating badge (e.g. `★ 4.9 (84 reviews)`), which smoothly scrolls to the review section when clicked.

### FR-PDP-03: Responsive Asymmetric Two-Column Desktop Layout
1. On viewports $\ge 1024\text{px}$, the PDP shall display an asymmetric 2-column layout matching the measured ~67% / ~33% desktop ratio (empirically 952px / 452px in a ~1425px container, or 8 cols / 4 cols in a 12-column grid):
   - **Media Column (Left, ~67% width / 8 cols / ~952px equivalent at 1440px)**: Displays high-resolution gallery images, interactive zoom, and video/finish previews.
   - **Configuration Column (Right, ~33% width / 4 cols / ~452px equivalent at 1440px)**: Sticky panel containing pricing, variant selectors, customisation drawer trigger, delivery checker, and purchase actions.
2. On mobile viewports ($< 768\text{px}$), the layout shall transition into a clean single-column vertical stack with a sticky bottom action bar.

### FR-PDP-04: Product Media Gallery & Zoom Interaction
1. The gallery shall showcase between **4 and 8 high-resolution images** per product.
2. All primary thumbnails and hero containers shall maintain a strict **1:1 square aspect ratio**.
3. Hovering or clicking a thumbnail shall immediately swap the active hero display.
4. On desktop, hovering or clicking over the active hero image shall activate an accessible inline zoom framework, magnifying fine craftsmanship details (setting, prong work, metal finish).
5. On mobile, the gallery shall render as a touch-enabled horizontal swipe carousel with circular pagination indicator dots and fractional counter overlay (`1/4`).

### FR-PDP-05: Multi-Axis Variant Configuration
1. The PDP shall support 4 distinct configuration axes:
   - **Metal Color**: `Yellow Gold`, `Rose Gold`, `White Gold`, `Platinum`.
   - **Gold Purity**: `14 KT`, `18 KT`, `22 KT`.
   - **Diamond Quality**: `FG-SI`, `GH-VS`, `VVS`.
   - **Ring Size** (applicable to rings/bands): Indian sizes `5` to `25` with millimeter inner circumference annotations and diameter cross-reference (e.g. `12 (51.8 mm circ. / ~16.5 mm dia.)`). Core standard in-stock demonstration sizes are `10` through `18`; extended sizes `5–9` and `19–25` are designated made-to-order.
2. Selecting a variant shall reactively update:
   - Selling price and strikethrough MRP (synthetic demonstration values).
   - Dynamic SKU suffix (e.g. `JJ-RG-101-18KY-S12`).
   - Gold metal weight (g) and diamond carat specifications.
   - Gallery imagery matching the selected metal finish.
   - URL search parameters.
3. Unsupported or out-of-stock variant combinations shall be visually disabled (`opacity-40 cursor-not-allowed`) with an accessible tooltip or badge.

### FR-PDP-06: Dual Pricing & Transparent Price Breakdown
1. The PDP shall prominently display:
   - Selling Price (e.g. `₹38,400`, purely synthetic demonstration price).
   - Strikethrough Retail MRP (e.g. `₹42,000`).
   - Discount percentage pill badge (e.g. `8% OFF`).
   - Promotional incentive callout (e.g. `Flat 50% off Making Charges`).
   - Inclusive tax notice: `"(Inclusive of all taxes & 3% GST)"`.
2. The PDP shall provide an accessible `Price Breakup` accordion or modal revealing the exact mathematical formula:
   $$\text{Total Price} = \text{Gold Metal Value} + \text{Diamond/Gemstone Value} + \text{Net Making Charges} + \text{3% GST}$$
   - **Gold Value**: $\text{Net Gold Wt (g)} \times \text{Purity \%} \times \text{Gold Rate (₹/g)}$.
   - **Diamond Value**: $\text{Carat Wt} \times \text{Diamond Rate/Ct}$.
   - **Making Charges**: Craftsmanship charge minus promotional discount.
   - **GST (3%)**: Calculated uniformly across the subtotal.

### FR-PDP-07: Mandatory Ring Size Selection & Guide
1. For rings, ring size selection shall be **mandatory** prior to purchase. The selector shall support Indian sizes `5` through `25` (with catalogue filter gamut extending to `1–30` and core fast-shipping stock focused on `10–18`).
2. An interactive **Ring Size Guide Modal** shall be accessible via a `button "Size Guide / Learn How"`, containing:
   - Printable sizing scale instructions and manual ribbon/ruler measurement tutorial.
   - Dual-column metric measurement table: **Inner Circumference (mm)** ($c = \pi \times d$) and **Inner Diameter (mm)** ($d = c / \pi$) corresponding to Indian ring sizes 5 through 25 (e.g., Size 5 = 44.8 mm circ. / 14.3 mm dia.; Size 12 = 51.8 mm circ. / 16.5 mm dia.; Size 25 = 64.7 mm circ. / 20.6 mm dia.).
   - International conversion cross-reference (India, US, UK, EU).
3. If `Add to Bag` is clicked without a selected size, the selector shall enter an assertive error state (`aria-invalid="true"`), scroll into view, and prompt the user to choose their size.

### FR-PDP-08: Pincode Delivery Estimator (Simulated)
1. The PDP shall provide a 6-digit PIN code checker input with `button "Check"`.
2. Upon submitting a valid 6-digit Indian PIN code, the component shall calculate a realistic simulated demonstration delivery date (no live courier integrations):
   - Metro Pincodes (e.g. `110xxx`, `400xxx`, `560xxx`, `700xxx`): **Express 2-Day Delivery (Simulated)**.
   - Non-Metro Pincodes: **Standard 4-5 Day Delivery (Simulated)**.
3. The component shall display:
   - Estimated arrival date (e.g. `"Express Delivery by Thursday, 3 Dec (Simulated)"`).
   - Showroom trial availability: `"Available for Try at Home in this area (Demonstration)"`.
   - Store pickup prompt: `"Available for same-day trial in 2 Jawed Jewellers showrooms (Simulated)"`.

### FR-PDP-09: Omnichannel Showroom Services
1. The PDP shall feature interactive demonstration entry points:
   - `button "Book Showroom Appointment"`: Opens appointment modal for private showroom viewing.
   - `button "Try at Home (Up to 5 Designs)"`: Opens home consultation booking simulation.
   - `button "Find in Store"`: Opens store availability drawer.
2. All booking actions shall display honest demonstration notices clarifying that no live appointments, personnel, or couriers are dispatched.

### FR-PDP-10: Technical Product Specifications
1. The PDP shall provide an itemized specification table organized into clear sub-sections:
   - **Product Summary**: SKU, Collection, Style, Gender, Occasion.
   - **Precious Metal**: Metal type, Purity, Net Gold Weight (g), Gross Weight (g).
   - **Diamonds & Gems**: Stone type, Total Carat (ct), Piece Count, Clarity, Colour, Setting style.
   - **Physical Dimensions**: Band width (mm), Motif height (mm).
   - **Neutral Craftsmanship & Quality Note**: Educational guide on jewellery design, precious metal standards, and fine craftsmanship with neutral demonstration copy ('Explore Our Collections', 'Jewellery Design', 'Personal Showroom Assistance', 'Crafted for Every Occasion'). Must not claim actual BIS hallmarking, third-party lab certifications (IGI/GIA/SGL), insurance guarantees, or commercial return warranties.

### FR-PDP-11: Primary Purchase Actions & Bag Drawer
1. The primary purchase button shall be a prominent `button "Add to Bag"` ($\ge 48\text{px}$ height, high-contrast Deep Emerald `#064E3B`).
2. An accessible `button "Add to Wishlist"` (heart toggle) shall maintain a reactive toggle state.
3. Clicking `Add to Bag` shall:
   - Validate mandatory options (ring size).
   - Show temporary success state or open the slide-out Shopping Bag drawer.
   - Update global header bag counter badge.

### FR-PDP-12: Related Products & Cross-Selling
1. The bottom of the PDP shall render a `"You May Also Like"` product carousel displaying 4 to 8 related designs from the same collection or category.
2. Each recommendation card shall provide direct navigation links to its respective PDP.

### FR-PDP-13: Mobile Responsive Experience & Sticky Action Bar
1. On viewports $< 768\text{px}$, the PDP shall render a persistent sticky bottom action bar:
   - Left: Active selling price and discount callout.
   - Right: Full-width `button "Add to Bag"`.
   - Fixed elevation with `z-index: 50` and iOS safe-area bottom padding (`env(safe-area-inset-bottom)`).
2. Complex variant customization shall open in an accessible slide-up bottom sheet drawer.

### FR-PDP-14: URL Search Parameter Synchronization & Deep-Linking
1. Active configuration shall serialize into URL query parameters:
   `/catalogue/rings/noor-celestial-diamond-band?metal=yellow-gold&purity=18kt&size=12`
2. Direct navigation, sharing, or browser refresh shall restore the exact pre-configured variant state.
3. Browser Back/Forward history traversal shall navigate across previously viewed variant configurations seamlessly.

---

## 3. User Stories & Gherkin Acceptance Criteria

### Story 1: Desktop Shopper Customizes Metal and Purity
**As a** jewellery shopper on desktop,  
**I want to** select my preferred metal color and gold purity,  
**So that** I can view the exact matching price, weight, and imagery for my custom piece.

```gherkin
Feature: Product Detail Variant Configuration
  Scenario: Switching from 14KT Yellow Gold to 18KT Rose Gold
    Given I navigate to "/catalogue/rings/noor-celestial-diamond-band"
    Then I should see the heading "Noor Celestial Diamond Band"
    And the initial metal should be "Yellow Gold" and purity "18 KT"
    And the price should display "₹38,400"
    When I click the metal swatch "Rose Gold"
    Then the active metal swatch should indicate "Rose Gold"
    And the displayed image should reflect the Rose Gold finish
    And the URL query string should contain "metal=rose-gold"
    When I select the purity button "14 KT"
    Then the price should recalculate to reflect 14KT gold rates
    And the net gold weight in specifications should update accordingly
    And the URL query string should contain "purity=14kt"
```

### Story 2: Ring Size Validation on Purchase
**As a** customer purchasing a diamond ring,  
**I want the system to** require me to select a valid ring size before adding to bag,  
**So that** I do not receive an unwearable ring size.

```gherkin
Feature: Ring Size Validation
  Scenario: Attempting to Add to Bag without selecting ring size
    Given I am on a ring PDP "/catalogue/rings/noor-celestial-diamond-band"
    And no ring size is selected
    When I click the "Add to Bag" button
    Then the product should NOT be added to the shopping bag
    And the ring size selector should enter an invalid state with an assertive error message
    And focus should move to the ring size options
    When I select ring size "14 (54.0 mm)"
    And I click "Add to Bag"
    Then the product with size 14 should be added to the bag
    And a success confirmation should be displayed
```

### Story 3: Transparent Price Breakup Inspection
**As an** investment-minded fine jewellery buyer,  
**I want to** inspect the itemized cost breakdown of gold, diamonds, making charges, and taxes,  
**So that** I have complete transparency regarding how the selling price is calculated.

```gherkin
Feature: Transparent Price Breakup
  Scenario: Expanding the Price Breakup accordion
    Given I am on the product detail page for "Noor Celestial Diamond Band"
    When I click the "Price Breakup" tab or button
    Then a transparent cost table should appear
    And it should display the Gold Value calculated with gram weight and rate per gram
    And it should display the Diamond Value with total carat weight
    And it should display Making Charges with promotional discounts deducted
    And it should display statutory 3% GST
    And the sum of all components should exactly equal the displayed selling price
```

### Story 4: Shopper Checks Local Pincode Delivery
**As a** customer planning a gift purchase,  
**I want to** check estimated delivery dates for my postal code,  
**So that** I know when the jewellery will arrive before placing an order.

```gherkin
Feature: Pincode Delivery Check
  Scenario: Entering a metro pincode
    Given I am on any product detail page
    When I enter "110001" into the pincode input field
    And I click the "Check" button
    Then I should see an estimated delivery confirmation: "Express Delivery by Thursday, 3 Dec"
    And I should see availability notices for Showroom Trial and Try at Home
```

### Story 5: Mobile Shopper Uses Sticky Action Bar
**As a** mobile shopper on an iPhone viewport ($390 \times 844$),  
**I want to** have a persistent Add to Bag action and price display at the bottom of my screen,  
**So that** I can purchase immediately without scrolling back up to the top.

```gherkin
Feature: Mobile Sticky Purchase Bar
  Scenario: Scrolling on mobile viewport
    Given I view a product on a mobile viewport (390x844)
    When I scroll down past the hero gallery and product title
    Then a sticky purchase bar should remain fixed at the bottom of the screen
    And it should display the current configured price "₹38,400"
    And it should display an accessible "Add to Bag" button
    When I click "Add to Bag" on the sticky bar
    Then the selected variant should be added to the shopping bag
```

---

## 4. Proposed Domain & Data Model Extensions

The existing `CatalogueProduct` interface in `app/types/catalogue.ts` shall be extended to support full PDP richness:

```typescript
export interface ProductImageGallery {
  primary: string;
  hover: string;
  gallery: string[];          // 4 to 8 high-res image angles (Pedestal, Angle, Finger/Model, Macro)
  altText: string;
}

export interface DetailedProductVariant {
  id: string;                 // e.g. "var-18k-yg"
  sku: string;                // e.g. "JJ-RG-101-18KY"
  metal: MetalType;           // "Yellow Gold" | "Rose Gold" | "White Gold" | "Platinum"
  purity: GoldPurity;         // "14 KT" | "18 KT" | "22 KT"
  colorHex: string;           // Swatch styling: "#D97706", "#F43F5E", "#94A3B8"
  grossWeightGrams: number;   // Gross weight including stones
  netGoldWeightGrams: number; // Pure precious metal weight
  diamondCaratWeight?: number;// Total diamond weight
  diamondPieces?: number;     // Total diamond count
  diamondSpec?: string;       // Clarity/Color: "FG-SI"
  price: number;              // Calculated discounted selling price
  retailPrice: number;        // MRP before discounts
  inStock: boolean;
  readyToShip: boolean;
  images: ProductImageGallery;// Finish-specific image set
}

export interface PriceBreakupDetails {
  goldRatePerGram: number;    // e.g. 7500
  metalValue: number;         // netGoldWeight * goldRate
  diamondValue: number;       // diamondPieces * caratRate
  makingChargesGross: number; // Standard craftsmanship charge
  makingChargesDiscount: number; // Promotional offer deduction
  makingChargesNet: number;   // Gross - Discount
  subtotal: number;           // Metal + Diamond + Net Making
  gstAmount: number;          // 3% statutory tax
  totalPayable: number;       // Final all-inclusive price
}

export interface ProductDimensions {
  widthMm: number;            // e.g. 7.74
  heightMm?: number;          // e.g. 4.18
  thicknessMm?: number;       // e.g. 1.8
}

export interface ProductReviewSummary {
  averageRating: number;      // e.g. 4.9
  totalReviews: number;       // e.g. 84
  ratingBreakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}
```

---

## 5. Proposed Component Architecture

All PDP components shall be modularized under `app/components/pdp/`:

```
app/components/pdp/
├── product-gallery.tsx             # 1:1 square media gallery, thumbnail carousel, inline zoom, mobile swipe
├── product-header-info.tsx         # Semantic breadcrumb, H1 title, ratings badge, dual pricing, promo offers
├── variant-configurator.tsx        # Metal swatches, purity radio pills, diamond quality selectors
├── ring-size-selector.tsx          # Numerical size selector pills (5-25) with mm circumference and diameter reference
├── ring-size-guide-modal.tsx       # Educational modal with mm conversion chart and measuring instructions
├── price-breakdown-table.tsx       # Transparent itemized table (Gold + Diamond + Making + 3% GST)
├── product-specifications.tsx      # Tabbed technical specs (Metal wt, Dimensions, Stones, Craftsmanship Standards)
├── delivery-pincode-checker.tsx    # 6-digit Indian PIN checker with realistic simulated delivery timeline
├── showroom-services-cta.tsx       # Appointment booking, Try at Home, and Find in Store demo triggers
├── related-products-carousel.tsx   # "You May Also Like" multi-item recommendation slider
└── sticky-mobile-purchase-bar.tsx  # Fixed bottom bar on mobile (<768px) with price and Add to Bag
```

---

## 6. Comprehensive Automated Test Plan (Playwright)

A dedicated Playwright test suite `tests/pdp.spec.ts` will verify all critical paths across **Chromium Desktop** and **Mobile Chrome**:

1. **Route Resolution**: `/catalogue/:category/:slug` loads with 200 OK and luxury title.
2. **Canonical Fallback**: `/product/:slug` loads cleanly and displays product context.
3. **Invalid Slug**: Non-existent product slug renders graceful 404 page with recovery links.
4. **Desktop Layout**: 2-column layout (~67%/~33%, 952px/452px equivalent) renders without layout shifts or horizontal overflow.
5. **Image Gallery**: Main image updates on thumbnail click; inline zoom triggers on hover.
6. **Metal Switching**: Selecting Rose Gold updates price, SKU, gallery imagery, and URL query params.
7. **Purity Switching**: Selecting 14KT updates price, specifications, and URL query params.
8. **Ring Size Selection**: Size 12 is selected by default or selectable via pills across sizes 5-25.
9. **Ring Size Validation**: Clicking Add to Bag with no size displays validation error.
10. **Size Guide Modal**: Modal opens, traps keyboard focus, displays sizing tables, closes via Escape.
11. **Price Breakup**: Breakup table displays itemized Gold, Diamond, Making Charges, and 3% GST.
12. **Pincode Delivery**: Entering `110001` renders simulated express delivery date.
13. **Specifications Accordion**: Specifications table displays gross/net weights and dimensions.
14. **Add to Bag Action**: Successfully triggers bag update and increments bag counter.
15. **Related Products**: Recommendation carousel renders designs from the same collection.
16. **Mobile Layout ($390 \times 844$)**: Single-column stack renders with touch-friendly swipe gallery.
17. **Mobile Sticky Action Bar**: Sticky bar remains fixed at bottom with live price and Add to Bag.
18. **Touch Target Standard**: All interactive buttons, swatches, and pills meet $\ge 44 \times 44\text{px}$.
19. **Zero Horizontal Overflow**: Verified across 4 standard viewports ($1440 \times 900$, $1280 \times 720$, $390 \times 844$, $375 \times 812$).

---

## 7. Out-of-Scope Capabilities & Safeguards

To maintain strict demonstration safety and compliance with `AGENTS.md`:
- **Synthetic Demonstration Pricing**: All prices, gold commodity rates (₹/g), diamond costs, making charges, and discounts are synthetic fictional values. No live bullion feeds.
- **Neutral Craftsmanship Content**: Educational copy must use neutral demonstration phrasing ('Explore Our Collections', 'Jewellery Design', 'Personal Showroom Assistance', 'Crafted for Every Occasion'). Must not claim actual BIS hallmarking, third-party lab certifications (IGI/GIA/SGL), insurance guarantees, or commercial return warranties.
- **NO Live Payment Gateways**: No Razorpay, Stripe, or Cashfree integrations.
- **NO Real Courier APIs**: No live Delhivery, BlueDart, or Shiprocket API calls; delivery dates are simulated.
- **NO Real Inventory Databases**: No live enterprise ERP or physical warehouse inventory locks; showroom availability is simulated.
- **NO Real Customer SMS / WhatsApp**: No external Twilio or WhatsApp Business API dispatches.
- **NO Production User Accounts**: Fictional demonstration sessions only.
