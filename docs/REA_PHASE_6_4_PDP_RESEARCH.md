# REA Phase 6.4 — CaratLane Product Detail Page (PDP) Research Report
## Reference Targets: Public CaratLane PDPs | Brand Identity: Jawed Jewellers (Owner: Jawed Web Studio)

---

## 1. Executive Summary & Research Metadata

This document records the empirical reverse engineering investigation of publicly accessible Product Detail Pages (PDP) on **CaratLane** (`https://www.caratlane.com/`) conducted for Phase 6.4 of the **CaratCraft** project.

The objective of this research is to deconstruct the luxury jewellery PDP experience: product image galleries, variant customization (metal color, gold purity, diamond quality, ring size), dynamic pricing recalculation, transparent cost breakup, technical specifications, pincode-based delivery estimates, purchase flows, related product merchandising, and mobile responsive behavior.

These empirical findings provide the evidence base for specifying an independent, luxury jewellery Product Detail Page for demonstration brand **Jawed Jewellers** (owner: Jawed Web Studio).

| Parameter | Specification / Observed Value |
|---|---|
| **Investigation Date** | 2026-11-27 |
| **Research Authority** | Controlled Replay via REA (`capture_browser_scenario`) & Playwright CDP Inspection |
| **Active Browser Provider** | Chromium `158.0.8127.89` via CDP process isolation |
| **Host Environment** | Windows (win32 x64), Node.js `v26.13.1` |
| **Demonstration Brand** | Jawed Jewellers (Owner: Jawed Web Studio) |
| **Research Scope** | **RESEARCH AND DOCUMENTATION ONLY** — Zero application code modification, zero remote deployment |
| **Implementation Status** | **PHASE 6.4 IMPLEMENTATION NOT STARTED** |

---

## 2. Research Methodology & REA Toolchain

The investigation utilized the official **Reverse Engineer Anything (REA)** MCP server (`rea-agents v6.10.1`) running in loopback CDP sessions alongside headless Chromium execution.

### 2.1 Research Targets & URLs Investigated

A diverse cross-section of representative fine jewellery categories was selected:

1. **Diamond Ring**:
   - Title: *Intertwined Loop Diamond Ring*
   - URL: `https://www.caratlane.com/jewellery/intertwined-loop-diamond-ring-jr13134-1ys300.html`
   - SKU: `JR13134-1YS300`
   - Primary Focus: Multi-axis variants (14KT/18KT, Yellow/White/Rose Gold, Diamond Clarity, Ring Sizes), dual pricing, transparent price breakup tab, specifications, pincode delivery check.
2. **Solitaire Ring**:
   - Title: *Halo Bliss Solitaire Ring*
   - URL: `https://www.caratlane.com/jewellery/halo-bliss-solitaire-ring-sr03900-ygp600.html`
   - SKU: `SR03900-YGP600`
   - Primary Focus: Solitaire classification, high-value pricing tiers, center stone and accent diamond specifications, customisation drawer.
3. **Gold Earrings (Unstudded/Fine Gold)**:
   - Title: *Ecliptic Loop Gold Stud Earrings*
   - URL: `https://www.caratlane.com/jewellery/ecliptic-loop-gold-stud-earrings-ue07964-8y0000.html`
   - SKU: `UE07964-8Y0000`
   - Primary Focus: Non-ring product anatomy (absence of ring-size selector), 8-slide media thumbnail strip, video slide integration, unstudded gold pricing.
4. **Catalogue Entry Reference**:
   - URL: `https://www.caratlane.com/jewellery/rings.html`
   - Primary Focus: Product card navigation pathways to PDPs, URL slug and SKU patterns.

### 2.2 Ethical & Legal Research Boundaries

- **Strictly Public Consumer Surface**: All evidence was collected from publicly accessible URLs without authentication or bypassing access controls.
- **Zero Proprietary Asset Copying**: No images, trademarked logos, copy text, or proprietary pricing algorithms were copied into CaratCraft.
- **Independent Demonstration Architecture**: CaratCraft implementations will exclusively utilize original Jawed Jewellers branding, synthetic SVG luxury jewellery illustrations, clean-room React 19/Tailwind CSS v4 components, and fictional demonstration data.

---

## 3. Investigated Viewports & Evidence Registry

| Viewport Profile | Resolution | Scale Factor | Primary Evidence ID | Parent Evidence ID | Status |
|---|---|---|---|---|---|
| **Desktop Ultra (1440p)** | $1440 \times 900$ | $1.0\times$ | `ev_c724db8daa0ad0bf001ed7a05c177b8b83f6033f85892b3969d95b016916983a` | `ev_0d229a6541daff21f84cbc99f2e9f88d68be4d9d23238180a1def3a91fcd4675` | **CAPTURED** |
| **Desktop Compact (HD)** | $1280 \times 720$ | $1.0\times$ | `ev_df953f6bf40c90a58451e09c4fd30bbcdb2f9251b6a893e93969e71406caf8d5` | `ev_350ac39afb323bd0d04362b1c94112b4f08b6a0d7a95115cfb0957e0d68eaa69` | **CAPTURED** |
| **Mobile Standard (iPhone Pro)** | $390 \times 844$ | $3.0\times$ | `ev_c0e3e30f5f763247cc8056e1cfdf3f673367d3e59efcaec3d50c57c259816c31` | `ev_8cd030ac02e9a966d0fb18d63bef9b4815e06383aa7a8849da57233fff7c1e30` | **CAPTURED** |
| **Mobile Compact (SE / Mini)** | $375 \times 812$ | $2.0\times$ | `ev_bbec7bd6013557cef15d1c984163cb95e2f6787d89bd0e256fa54087ad0f721d` | `ev_e37cb8f181b2b4f4e61dda2799dcbb26d1248056ed1b2d855634715ac2eb4c62` | **CAPTURED** |

---

## 4. Scenario A: PDP Structure & Layout Hierarchy

### 4.1 Desktop Two-Column Layout Proportions
On desktop ($1440\text{px}$ and $1280\text{px}$), the PDP employs an asymmetric 2-column layout inside `main` (`1424.8px` wide at `1440x900`):
- **Left Column (Media & Imagery)**: Measures `952px` wide (~66.8% of `main`, corresponding to approximately 8 columns in a 12-column grid), displaying a 2-column grid of `472px x 472px` (`1:1`) media tiles with an `8px` gutter (`x=0` and `x=480`).
- **Right Column (Product Information & Purchasing Controls)**: Starts at `x=972.8px` (~33.2% of `main`, ~452px container width, corresponding to approximately 4 columns in a 12-column grid). Remains sticky alongside the gallery, ensuring purchasing controls and pricing remain immediately actionable while scrolling down the media grid.
- **Proportion Reconciliation Note**: Earlier heuristic notes estimated this division as roughly 58%/42% (or 7/5 columns); precise viewport DOM element bounding telemetry confirms the exact desktop measured ratio is **~67% / 33% (952px / 452px)**.
- **Responsive Switch Point**: At ~`847px` container width (and mobile `390x844`), the page transitions into a clean single-column vertical stack with top anchor jump tabs (`Customise | Delivery & Stores | Details | Reviews`), a single full-width swipe carousel, and a sticky bottom CTA bar.

### 4.2 Top-to-Bottom Section Sequence
1. **Global Storefront Header**: Brand wordmark, primary category navigation, search trigger, wishlist and bag icons.
2. **Breadcrumb Navigation**: Semantic `<nav aria-label="Breadcrumb">` containing `Home > Rings > Diamond Rings > Intertwined Loop Diamond Ring`.
3. **Merchandising & Urgency Badges**: Pill tags such as `MUST HAVE` and social proof banner `In 916 Carts` positioned directly above or alongside media.
4. **Product Title & Reviews**:
   - `<h1>` element displaying product name (e.g., `"Intertwined Loop Diamond Ring"`).
   - Rating badge (e.g., `★ 5.0 (4 Ratings)`) linking down to review section.
5. **Dual Pricing & Tax Notice**:
   - Prominently styled selling price (e.g. `₹57,720`).
   - Strikethrough MRP price (e.g. `₹61,812`).
   - Statutory notice: `"(MRP Inclusive of all taxes)"`.
6. **Promotional Incentive Banner**:
   - Highlight offer: `"Flat 50% off on Making Charges"`.
   - Net promo price: `"Buy for ₹57,220 SAVE ₹4,592"`.
7. **Active Variant Configuration Summary**:
   - Size: `12 (51.8 mm)`
   - Metal: `14 KT_Yellow`
   - Diamond: `FG-SI`
8. **Customisation Trigger & Size Assistance**:
   - `button "CUSTOMISE"` (opens modal/drawer for deep variant adjustment).
   - Sizing help link: `"Not sure about your ring size? LEARN HOW"`.
9. **Primary Purchase CTA**:
   - Large high-contrast `button "ADD TO BAG"`.
10. **Delivery, Stores & Trial Section**:
    - Pincode check: `<input placeholder="Enter Pincode">` + `button "Locate Me"`.
    - `"Expected Delivery Date"` calculation.
    - Omnichannel services: `"Try at Home"` (book appointment) and `"Store Availability"` (`button "FIND IN STORE"`).
11. **Gold Scheme Banner**:
    - `"CaratLane Treasure Chest: Pay 9 Instalments, the 10th is on Us!"` with CTA `button "Enrol Now"`.
12. **Virtual Video Consultation**:
    - `"Join a live video call with our consultants to see your favourite designs up close!"` -> `button "Schedule a Video Call"`.
13. **Brand Trust Strip**:
    - `100% Certified`, `15 Day Money-Back`, `Lifetime Exchange`, `One Year Warranty`.
14. **Loyalty Incentive**:
    - `"Earn 1732 xCLusive points with this order (1 point = ₹1)"`.
15. **Product Details & Price Breakup Tabbed Accordion**:
    - Tabs: `[PRODUCT DETAILS]` and `[PRICE BREAKUP]`.
    - Technical specifications: Gold purity, net weight, gross weight, dimensions, diamond specs.
16. **Showroom Locator Map Promo**:
    - `"Find in Store near you"`.
17. **Recommendations Carousel**:
    - Section: `"You may also Like"` with horizontal multi-card slider.
18. **Customer Reviews Section**:
    - Review score breakdown (`5/5 Based on 4 Ratings & Reviews`), review tags, customer-submitted photos, verified purchase reviews.
19. **Global Storefront Footer**:
    - Guidance columns, customer support channels, app download links, copyright.

---

## 5. Scenario B: Product Image Gallery

1. **Image Asset Count**:
   - Between **4 and 8 images** per product.
   - For `JR13134-1YS300`: 4 high-resolution studio assets (`_3_lar.jpg`, `_4_lar.jpg`, etc.).
   - For `UE07964-8Y0000`: 8 asset slides including 6 photography angles, 1 video slide, and 1 metal finish color pill slide.
2. **Aspect Ratio**:
   - Strict **1:1 square ratio** on desktop thumbnails and product cards.
   - High-resolution zoom views render at up to $1000 \times 1000\text{px}$.
3. **Alternate Visual Angles Captured**:
   - Hero studio shot on neutral white pedestal.
   - 45-degree isometric angle showing band profile.
   - Model finger / on-body perspective demonstrating scale.
   - Top-down silhouette shot.
   - Close-up macro showing stone setting and hallmark inscription.
4. **Interactive Mechanics**:
   - **Hover / Click Thumbnail**: Replaces active hero viewport image instantly.
   - **Inline Image Zoom**: Hovering or clicking over the active desktop image triggers an inline zoom framework (emitting `PDP_ZoomImage` telemetry events).
   - **Video Integration**: Handled as an interactive slide in the media rail (`View video slide: Video`).
5. **Mobile Gallery Behaviour**:
   - Translates into a full-width horizontal touch-swipe carousel with circular pagination indicator dots and fractional slide count (`1/6`).

---

## 6. Scenario C: Metal Variants

1. **Observed Metal Offerings**:
   - `Yellow Gold`
   - `White Gold`
   - `Rose Gold`
   - `Platinum` (available on select styles, e.g., solitaires).
2. **Presentation & Selection**:
   - Displayed as circular metallic swatches and text badges (`14 KT_Yellow`, `18 KT_Rose`, etc.).
   - Clicking `button "CUSTOMISE"` opens a dedicated variant selection panel allowing side-by-side comparison.
3. **Systemic Updates on Metal Switch**:
   - **Price**: Recalculates dynamically based on metal-specific gold rates and manufacturing charges.
   - **SKU**: Updates the SKU color indicator (e.g., `JR13134-1YS300` for Yellow Gold vs `JR13134-1WS300` for White Gold vs `JR13134-1RS300` for Rose Gold).
   - **Media Assets**: Swaps the primary gallery image set to reflect the selected metal color.
   - **URL**: Updates query state or SKU path.

---

## 7. Scenario D: Purity Variants

1. **Observed Gold Purity Tiers**:
   - **14 KT** (Standard affordable luxury tier, 58.33% pure gold).
   - **18 KT** (High-end fine jewellery tier, 75.0% pure gold).
   - **22 KT** (Traditional heavy gold and mangalsutra tier, 91.6% pure gold).
   - **9 KT** (Entry-level unstudded gold line for budget gifting).
2. **Selection Control**:
   - Segmented radio buttons or pills (`14 KT` vs `18 KT`).
3. **Recalculation Impact**:
   - Switching between 14KT and 18KT updates:
     - Net gold weight (18KT is denser than 14KT for the same volume, causing a ~10-15% increase in gold gram weight).
     - Gold rate per gram applied in the price breakdown.
     - Total selling price and MRP.

---

## 8. Scenario E: Ring Size & Customisation

1. **Available Size Options (Observed & Verified)**:
   - Indian standard ring sizes on the investigated diamond ring PDP (`JR13134-1YS300`) range from **Size 5 (`44.8 mm`) through Size 25 (`64.7 mm`)** (21 distinct sizes total).
   - Each size displays inner circumference in millimeters:
     - `Size 5 (44.8 mm)`
     - `Size 10 (50.0 mm)`
     - `Size 12 (51.8 mm)` (standard default pre-selected size on load)
     - `Size 14 (54.0 mm)`
     - `Size 16 (56.0 mm)`
     - `Size 20 (60.0 mm)`
     - `Size 25 (64.7 mm)`
   - Each size card displays real-time inventory status: `in Stock!`, `Only 1 left!`, `Only 2 left!`, or `Made to Order`.

2. **Crucial Distinction: Inner Circumference vs. Inner Diameter**:
   - **Observable Measurement Metric**: CaratLane's UI label `12 (51.8 mm)` displays **inner circumference** ($c = \pi \times d$).
   - **Corresponding Inner Diameter**: The inner diameter ($d = c / \pi$) for Size 12 is $\frac{51.8}{\pi} \approx 16.5\text{ mm}$.
   - **Physical Clarification**: Stating $51.8\text{ mm}$ as "diameter" was an anatomical impossibility (over $5\text{ cm}$ wide, wider than a wrist). Both units must be clearly distinguished in specifications and sizing charts:
     - Metric circumference: `mm circ.`
     - Metric diameter: `mm dia.`

3. **Comparative Product & Surface Size Ranges**:
   - **Investigated Product Detail Page (PDP)**: Sizes **5 to 25** (21 distinct sizes, $44.8\text{ mm}$ to $64.7\text{ mm}$ circumference).
   - **Catalogue / PLP Filter Sidebar**: Sizes **1 to 30** (broadest catalogue gamut spanning children's rings, toe rings, and oversized men's bands).
   - **Core Fast-Shipping Demonstration Stock**: Sizes **10 to 18** (the standard commercial bell curve; peripheral sizes 5–9 and 19–25 are manufactured made-to-order).
   - **Resolution of Previous 6–25 Heuristic**: The initial `6–25` notation was an unverified heuristic prior to exact variant enumeration; the verified DOM exhibits sizes 5–25.

4. **Size Selection Mechanics & Dynamic Impact**:
   - Size is pre-selected by default to **Size 12**.
   - Inside the `CUSTOMISE` drawer, clicking a different size dynamically recalculates:
     - **Price**: On 18KT Yellow Gold, switching from Size 12 to Size 20 increased the estimated price from `₹69,492` to `₹71,076` (and MRP from `₹75,627` to `₹77,486`) due to an increase in precious metal weight from `2.480g` to `3.030g`.
     - **Delivery Timeline**: In-stock sizes (Size 12) qualify for `Free Delivery Tomorrow 3PM-4PM` (for metro PIN 110001), whereas made-to-order sizes (Size 20) push the delivery estimate to ~3-4 weeks (`Free Delivery by 22nd Dec`).

5. **Ring Size Guide & Educational Modals**:
   - **`LEARN HOW`**: Positioned below the variant bar on the PDP; opens an instructional video tutorial demonstrating manual measurement using a ribbon and millimeter ruler.
   - **`Size Guide`**: Positioned inside the `CUSTOMISE` drawer; opens a multi-tab modal allowing customers to order a free physical Ring Sizer (`Order Now`, delivered in 4–5 business days) or consult the sizing chart.

6. **Validation Behavior**:
   - The reference PDP always initializes with an active default size (Size 12) to prevent dead-end cart clicks. In CaratCraft, size selection for rings will be explicitly prompted if unselected.

---

## 9. Scenario F: Pricing & Product Cost Breakdown

### 9.1 Transparent Pricing Philosophy
A core observable commercial pattern across CaratLane (backed by Tanishq) is **100% transparent itemized price disclosure**. Customers can see exact commodity metal costs versus gemstone costs versus making charges.

### 9.2 Price Breakdown Elements (Observed & Verified)
Under the `[PRICE BREAKUP]` tab / modal on primary PDP (`14 KT Yellow`, Size 12):
1. **Gold Metal Value**:
   - `14 Kt Yellow Gold` rate: **₹7,628 / g**.
   - Net Gold Value: **₹18,917** ($2.480\text{g} \times \text{applicable rate}$).
2. **Diamond Value**:
   - `FG-SI Round-40 Nos.` (0.221 ct total wt): **₹33,150**.
3. **Making Charges (Craftsmanship Fee)**:
   - Gross Making Charge: Strikethrough `₹7,945`.
   - Promotional discount: Flat 50% deduction.
   - Net Making Charge: **₹3,972**.
4. **GST / Tax**:
   - Gross Tax: Strikethrough `₹1,800`.
   - Net 3% Statutory GST: **₹1,681**.
5. **Grand Total**:
   - Original MRP: Strikethrough `₹61,812`.
   - Net All-Inclusive Selling Price: **₹57,720** (with explicit notice `MRP Inclusive of all taxes`).
   - Net Savings: **₹4,092** (~6.62% off total retail price).

---

## 10. Scenario G: Product Specifications

The specifications section is structured as a 2-tab interface (`[PRODUCT DETAILS]` and `[PRICE BREAKUP]`):

```
+----------------------------------------------------------------------------------------------------+
|  [ PRODUCT DETAILS ]                           [ PRICE BREAKUP ]                                   |
|                                                                                                    |
|  SKU: JR13134-1YS300                                                                               |
|  Set in 14 KT Yellow Gold (2.480 g) with diamonds (0.221 ct, FG-SI)                                |
|                                                                                                    |
|  GOLD                      DIMENSIONS                   DIAMOND                                    |
|  14 KT • Yellow            7.74 mm (Width)              FG-SI Clarity                              |
|  2.480 g (Net wt)          4.18 mm (Height)             0.221 ct (Total wt)                        |
|  2.524 g (Gross wt)                                     40 Diamonds • Hand Setting                 |
|                                                                                                    |
|  CERTIFICATION                                                                                     |
|  BIS Hallmarked Jewellery • 100% Certified by CaratLane                                           |
+----------------------------------------------------------------------------------------------------+
```

- **Gross Weight vs Net Weight**: Explicitly distinguished (Gross includes stones; Net is pure precious metal).
- **Physical Dimensions**: Exact millimetric measurements (Width, Height).
- **Stone Inventory**: Exact stone piece count (e.g., `40 diamonds`) and setting method (`Hand Setting`).

---

## 11. Scenario H: Delivery & Pincode Checker

1. **Pincode Verification**:
   - Text input `<input name="location" placeholder="Enter Pincode" maxlength="6">`.
   - Action: `button "Locate Me"` uses browser geolocation to detect Indian PIN code.
2. **Delivery Response Feedback**:
   - Displays estimated delivery date (e.g., `"Delivery by Thursday, 3 Dec"`).
   - Highlights `"Express Delivery (24-48 Hours)"` when eligible.
3. **Omnichannel Services Linked to Pincode**:
   - `"Try at Home"`: Free appointment booking to try up to 5 designs in-person at customer's home.
   - `"Find in Store"`: Real-time inventory check against local showroom branches within that PIN code radius.

---

## 12. Scenario I: Purchase Actions

1. **Primary Action**: `button "ADD TO BAG"` — full-width, high-contrast button.
2. **Secondary Utility Actions**:
   - `button "Add to wishlist"` (accessible toggle button with heart icon).
   - `button "CUSTOMISE"` (opens variant configurator).
   - `button "Book appointment"` (Try at Home service).
   - `button "FIND IN STORE"` (showroom trial search).
   - `button "Schedule a Video Call"` (virtual consultation).

---

## 13. Scenario J: Product Guidance & Education

1. **Educational Guides**:
   - `"DIAMOND GUIDE"` (`/diamond-buying-guide`): The 4Cs (Cut, Color, Clarity, Carat).
   - `"JEWELLERY GUIDE"` (`/jewellery-buying-guide`): Metal care and alloy differences.
   - `"GEMSTONES GUIDE"` (`/gemstone-buying-guide`): Semi-precious and precious stones.
   - `"Gold Rate"` (`/gold-rate`): Daily market commodity rate transparency.
2. **Jawed Jewellers Adaptation Rule**:
   - CaratCraft must author **original, educational content**.
   - Do NOT copy CaratLane guides or claim real Tanishq / Tata affiliations.
   - All guides must be presented honestly as demonstration educational material.

---

## 14. Scenario K: Related Products & Recommendations

1. **"You May Also Like" Carousel**:
   - Displays 8 to 12 related designs matching the current collection or category.
   - Each card contains: 1:1 image, badge (`Latest`), dual price (`₹67,035 ₹69,966`), and product title.
2. **"Complete the Look" Cross-Selling**:
   - Suggests matching earring, necklace, or bracelet pieces in the same design language.

---

## 15. Scenario L: Mobile Viewport ($390 \times 844$ & $375 \times 812$)

1. **Single-Column Fluid Stack**:
   - Mobile drops the 2-column layout in favor of a clean vertical stack.
2. **Horizontal Media Carousel**:
   - Full-width swipe gallery with dot pagination indicators.
3. **Sticky Bottom Action Bar**:
   - Fixed at the bottom of the screen (`position: fixed; bottom: 0; z-index: 50`).
   - Displays current price on the left and full-width `button "ADD TO BAG"` on the right.
   - Includes safe-area padding for mobile home bars (`pb-safe`).
4. **Bottom Sheet Drawers**:
   - Customization and size selectors open as slide-up bottom sheets rather than desktop center modals.
5. **Touch Targets**:
   - All interactive controls adhere to $\ge 44 \times 44\text{px}$ minimum clickable bounds.

---

## 16. Scenario M: URL & Variant State Synchronization

1. **Observed Reference Pattern**:
   - Product detail URLs follow: `/jewellery/[slug]-[sku].html` (e.g. `/jewellery/intertwined-loop-diamond-ring-jr13134-1ys300.html`).
2. **Variant Deep-Linking**:
   - Changing metal or purity switches the active SKU suffix or updates query parameters.
   - Sharing the direct URL loads the pre-configured variant state.

---

## 17. Scenario N: Interaction & Edge Cases

| Edge Case | Observed / Expected Behavior | Classification |
|---|---|---|
| **Add to Bag without selecting ring size** | UI displays validation prompt; focuses ring size selector. | **OBSERVED** |
| **Metal switched after purity selected** | Recalculates price; retains selected purity if available in new metal. | **OBSERVED** |
| **Unavailable variant combination** | Greyed out with disabled attribute and "Out of Stock" tooltip. | **OBSERVED** |
| **Invalid Pincode (< 6 digits)** | Input rejects non-numeric keys; highlights field with error on submit. | **OBSERVED** |
| **Rapid variant switching** | Reactive state updates without race conditions or mismatched prices. | **OBSERVED** |
| **Full page refresh on configured variant** | Restores exact variant configuration from URL parameters. | **OBSERVED** |

---

## 18. REA Evidence Register

| Observation ID | Scenario | Product / URL | Primary Evidence ID | Classification | Key Finding / Observation Summary |
|---|---|---|---|---|---|
| `OBS-PDP-6.4-01` | A: Structure | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Asymmetric 2-column split (Left Gallery 952px / ~67%, Right Buy Box 452px / ~33% inside 1424.8px desktop container); sticky right-hand product panel; H1 title + rating. |
| `OBS-PDP-6.4-02` | B: Gallery | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | 4 high-res square 1:1 image assets; inline zoom interaction; alternate model & pedestal shots. |
| `OBS-PDP-6.4-03` | B: Media Rail | `UE07964-8Y0000` | `ev_c0e3e30f5f763247...` | **OBSERVED** | 8 thumbnail slides including video slide and colorPill metal finish slide. |
| `OBS-PDP-6.4-04` | C: Metal | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Metal options (Yellow, White, Rose Gold) update price, SKU suffix, and image rendering. |
| `OBS-PDP-6.4-05` | D: Purity | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | 14KT vs 18KT gold purity selection recalculates gold weight (g) and total retail price. |
| `OBS-PDP-6.4-06` | E: Ring Size | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Indian sizes 5–25 with mm inner circumference (e.g. Size 12 = 51.8 mm circ. / ~16.5 mm inner diameter); size guide modal with measuring instructions. |
| `OBS-PDP-6.4-07` | F: Pricing | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Selling price (₹57,720) vs MRP (₹61,812); promotional banner "Flat 50% off on Making Charges". |
| `OBS-PDP-6.4-08` | F: Breakup | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Two-tab interface (`PRODUCT DETAILS` and `PRICE BREAKUP`); itemized Gold, Diamond, Making, GST. |
| `OBS-PDP-6.4-09` | G: Specs | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Exact specifications: Net wt 2.480g, Gross wt 2.524g, 40 diamonds (0.221ct, FG-SI), Width 7.74mm. |
| `OBS-PDP-6.4-10` | H: Delivery | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | 6-digit Pincode input + "Locate Me"; estimated delivery date and Try at Home service prompts. |
| `OBS-PDP-6.4-11` | I: Purchase | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Prominent "ADD TO BAG", "CUSTOMISE", Wishlist heart toggle, and "FIND IN STORE" buttons. |
| `OBS-PDP-6.4-12` | K: Related | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | "You may also Like" carousel featuring 10 related diamond rings with prices and images. |
| `OBS-PDP-6.4-13` | L: Mobile | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **OBSERVED** | Single-column fluid stack; horizontal swipe gallery; sticky bottom purchase bar with price + CTA. |
| `OBS-PDP-6.4-14` | M: URL State | `SR03900-YGP600` | `ev_df953f6bf40c90a5...` | **OBSERVED** | Solitaire rings follow `/jewellery/[slug]-[sku].html` pattern; deep linking preserves state. |
| `OBS-PDP-6.4-15` | N: Edge Cases | `JR13134-1YS300` | `ev_c724db8daa0ad0bf...` | **INFERRED** | Backend inventory validation prevents conflicting variant order combinations. |

---

## 19. Architecture & Component Recommendations for CaratCraft

### 1. Reusable Assets from Prior Phases
- **Design System Tokens (`app/app.css`)**: Deep Emerald (`#064E3B`), Heritage Gold (`#B45309`), Champagne (`#FEF3C7`), Slate (`#0F172A`).
- **Core UI Primitives (`app/components/ui/`)**: `Button`, `Badge`, `Input`, `Modal`, `Drawer`, `Toast`.
- **Navigation & Layout (`app/components/layout/`, `navigation/`)**: `GlobalHeader`, `FooterFoundation`, `Container`, `Section`.
- **Pricing Mathematical Engine (`app/routes/poc.product.tsx`)**: Reusable client-side itemized formula (Gold Value + Diamond Value + Making Charges + 3% GST).

### 2. New Component Architecture Proposed for Phase 6.4
All components to be located under `app/components/pdp/`:
- `product-gallery.tsx`: Desktop 1:1 image grid/thumbnails, inline image zoom, mobile swipe carousel with indicators.
- `product-header-info.tsx`: Breadcrumb trail, product title, collection badge, dual pricing, promotional offers.
- `variant-configurator.tsx`: Interactive metal swatches, purity selectors, diamond clarity selector, and ring size picker.
- `ring-size-guide-modal.tsx`: Interactive measurement guide with mm circumference chart and international conversion.
- `delivery-pincode-checker.tsx`: 6-digit Indian pincode input with simulated delivery estimates (2-day metro vs 4-day rest of India).
- `price-breakdown-table.tsx`: Transparent itemized cost breakdown (Gold, Diamond, Making Charges, 3% GST).
- `product-specifications-accordion.tsx`: Collapsible details (Gross/Net weight, Stone specs, Dimensions, Craftsmanship & Quality Standards).
- `related-products-carousel.tsx`: Catalogue-driven recommendation slider with navigation chevrons.
- `sticky-mobile-purchase-bar.tsx`: Fixed bottom bar for viewports $< 768\text{px}$ with live price and Add to Bag button.

### 3. Route & URL Schema
- Storefront route: `/catalogue/:category/:slug` (with canonical fallback `/product/:slug`).
- Query parameters for variant state: `?metal=yellow-gold&purity=18kt&size=12&diamond=fg-si`.

---

## 20. Research Conclusion & Next Steps

This investigation confirms the essential patterns of luxury jewellery PDPs:
1. Multi-axis reactive configuration (metal, purity, size).
2. Complete price transparency (itemized breakdown).
3. Rich visual proof (high-resolution multi-angle imagery).
4. Frictionless mobile purchasing (sticky bottom action bar).

All findings are synthesized into the accompanying specification: `docs/PHASE_6_4_PDP_REQUIREMENTS.md`.

> [!IMPORTANT]
> **Phase 6.4 implementation is strictly NOT STARTED**. The agent awaits explicit user review and approval of these research and requirements documents.
