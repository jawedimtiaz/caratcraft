# REA Phase 6.3 — CaratLane Catalogue & Product Listing Page (PLP) Research Report
## Reference Target: https://www.caratlane.com/jewellery/rings.html | Brand Identity: Jawed Jewellers (Owner: Jawed Web Studio)

---

## 1. Executive Summary & Research Metadata

This document records the empirical reverse engineering investigation of the publicly accessible CaratLane Product Listing Page (PLP) and catalogue browsing experience (`https://www.caratlane.com/jewellery/rings.html`) conducted for Phase 6.3 of the **CaratCraft** project.

The objective of this research is to deconstruct the catalogue layout, faceted filtering architecture, sorting behaviour, product card anatomy, mobile responsive patterns, and URL parameter synchronisation of an industry-leading jewellery e-commerce platform. These findings establish the evidence base for specifying an independent, high-fidelity luxury catalogue experience for demonstration brand **Jawed Jewellers** (owner: Jawed Web Studio).

| Parameter | Specification / Observed Value |
|---|---|
| **Investigation Date** | 2026-11-27 |
| **Research Authority** | Controlled Replay via REA (`capture_browser_scenario`) |
| **Active Browser Provider** | Chromium `158.0.8127.89` via CDP process isolation |
| **Host Environment** | Windows (win32 x64), Node.js `v26.13.1` |
| **Reference Target** | `https://www.caratlane.com/jewellery/rings.html` |
| **Demonstration Brand** | Jawed Jewellers (Owner: Jawed Web Studio) |
| **Scope Boundary** | **RESEARCH AND DOCUMENTATION ONLY** — Zero application code modification, zero remote deployment |

---

## 2. Research Methodology & REA Toolchain

The investigation utilized the official **Reverse Engineer Anything (REA)** MCP server (`rea-agents v6.10.1`) executing against dedicated Chromium instances.

### 2.1 REA Tools Employed
- **`capture_browser_scenario`**: Captured comprehensive multi-step browser scenarios across desktop and mobile viewports with accessibility tree snapshots, DOM hierarchies, URL query parameters, and interactive states.
- **`inspect_analysis_view`**: Inspected normalized evidence trees, step summaries, action timelines, and digest metrics.

### 2.2 Ethical & Legal Research Boundaries
- **Public Surface Only**: Observation was confined strictly to publicly available consumer browsing surfaces without bypassing firewalls or access controls.
- **No Private API Reverse Engineering**: No internal backend endpoints, private GraphQL schemas, or unauthorized session tokens were extracted or invoked.
- **Zero Scraping of Proprietary Assets**: No copyrighted photography, trademarks, logos, or proprietary editorial copy were harvested or incorporated into CaratCraft.
- **Independent Synthetic Foundation**: All upcoming CaratCraft catalogue implementations will employ original Jawed Jewellers branding, synthetic demonstration datasets, original React 19/Tailwind CSS v4 components, and neutral demonstration wording.

---

## 3. Investigated Viewports & Evidence Registry

Four standard viewport profiles across desktop and mobile devices were captured and analyzed:

| Viewport Profile | Resolution | Scale Factor | Primary Evidence ID | Parent Evidence ID | Status |
|---|---|---|---|---|---|
| **Desktop Ultra** | $1440 \times 900$ | $1.0\times$ | `ev_d0b0ec7472cd887acfa15d5521e286734c50c00efc48088ca1f639f098185394` | `ev_a48363873d33887eb1eeee5416316bb5f957f674abb72c7997c58404c7066ac8` | **CAPTURED** |
| **Desktop Compact** | $1280 \times 720$ | $1.0\times$ | `ev_15dd1804dfbf4b4e6169438c0cbd9cb37731dca7c665105495e001b94662c764` | `ev_f3cf448f3f1d29e45b03c7791b270b6fa476fdfb8188adb9e180b86e6c80cf58` | **CAPTURED** |
| **Mobile Standard (iPhone Pro)** | $390 \times 844$ | $3.0\times$ | `ev_36e010491a8be2d0e59a4d5644c6ebf8d3113e08ef3917018e1d981facdbfcae` | `ev_21a5340e2b62ce3465591bf7d50699d289547b4d3feb6584b42e8a01a870c55f` | **CAPTURED** |
| **Mobile Compact (iPhone SE/Mini)** | $375 \times 812$ | $2.0\times$ | `ev_bceb1f58e2b4d65fb8cbe57140a5b7dc693857682294a431dda85f678204337f` | `ev_42ec5a32645fa71bc5e9c306727167319bc7d51a956104bf31b33b78187dfa51` | **CAPTURED** |

---

## 4. Scenario A: Category Entry, Breadcrumbs & Header Structure

### 4.1 Visual Hierarchy & Semantic Elements
On landing at `/jewellery/rings.html`, the top of the catalogue page establishes clear orientation:

```
+----------------------------------------------------------------------------------------------------+
|  Home  >  Jewellery  >  Rings                                                                      |
|                                                                                                    |
|  Rings  (4143 Designs)                                                                             |
|                                                                                                    |
|  [ Rings  (x) ]  [ Clear All ]                                               [ Store Pickup ] [v]  |
|                                                                              [ Sort By Featured v] |
+----------------------------------------------------------------------------------------------------+
```

1. **Semantic Breadcrumb**:
   - Implemented as `<nav aria-label="Breadcrumb">` containing an ordered list (`<ol>`).
   - Links: `Home` (`/`), `Jewellery` (`/jewellery.html`), with current leaf node `Rings` marked `aria-current="page"` (plain text).
   - Separators are styled visually (`>`).
2. **Category Heading & Total Design Counter**:
   - `<h1>` element displaying `"Rings"`.
   - Adjacent design counter text: `"(4143 Designs)"` in secondary muted typography (`#64748B`), providing immediate confirmation of catalogue volume.
3. **Store Pickup Quick Filter**:
   - Dedicated toggle button `[Store Pickup]` positioned alongside sorting controls to enable pincode-based local store inventory filtering.

---

## 5. Scenario B: 21 Faceted Filter Groups Inventory & Control Types

On desktop ($1440\text{px}$ and $1280\text{px}$), the catalogue presents a left-hand sidebar (`<aside>` / `<div role="complementary">`) under a Level 2 heading `Filters`. 

A comprehensive audit of the accessibility tree reveals **21 distinct faceted filter groups**, separated by visual dividers (`<hr>` / `separator`):

| # | Filter Group | Control Type | Initial State | Selection Indicator / Options Observed |
|---|---|---|---|---|
| 1 | **Price** | Multi-choice range pills with item count badges | **Expanded** by default | `Under ₹5,000 (49)`, `₹5,001 - ₹10,000 (279)`, `₹10,001 - ₹15,000 (406)`, `₹15,001 - ₹20,000 (337)`, expandable `10 More` button |
| 2 | **Product Type** | Checkbox list | Collapsed (`1 selected`) | Displays `"Product Type 1 selected"` indicating default category filter |
| 3 | **Weight Ranges** | Checkbox range buckets | Collapsed | Gram intervals: `0 - 2 g`, `2 - 4 g`, `4 - 6 g`, `> 6 g` |
| 4 | **Material** | Checkbox multi-select | Collapsed | `Gold`, `Diamond`, `Gemstone`, `Platinum` |
| 5 | **Metal** | Swatch / Checkbox | Collapsed | `Yellow Gold`, `White Gold`, `Rose Gold`, `Two Tone` |
| 6 | **Ring size** | Numerical size pills / list | Collapsed | Sizes `1` through `30` with individual counts (e.g., `17 (649)`, `18 (700)`) |
| 7 | **Shop for** | Segmented multi-select | Collapsed | `Women`, `Men`, `Kids`, `Unisex` |
| 8 | **Occasion** | Checkbox list | Collapsed | `Daily Wear`, `Casual Outing`, `Work Wear`, `Party Wear`, `Festive`, `Engagement`, `Anniversary` |
| 9 | **Gemstone** | Swatch / Checkbox | Collapsed | `Ruby`, `Emerald`, `Blue Sapphire`, `Pearl`, `Topaz`, `Amethyst` |
| 10 | **Ring Style** | Checkbox / Visual pills | Collapsed | `Solitaire`, `Halo`, `Bands`, `Cocktail`, `Eternity`, `Three Stone`, `Stackable`, `Open Rings` |
| 11 | **Gifts** | Checkbox list | Collapsed | `Gifts for Her`, `Birthday Gifts`, `Anniversary Gifts`, `Romantic Gifts` |
| 12 | **Theme** | Multi-select list | Collapsed | `Floral`, `Geometric`, `Classic`, `Hearts`, `Modern`, `Spiritual`, `Nature` |
| 13 | **Discounts** | Percentage range checkboxes | Collapsed | `Flat 50% off MC`, `Flat 25% off MC`, `Up to 20% off`, `Special Offers` |
| 14 | **Center Stone Size** | Carat range buckets | Collapsed | Carat intervals: `< 0.10 ct`, `0.10 - 0.25 ct`, `0.25 - 0.50 ct`, `0.50 - 1.00 ct`, `> 1.00 ct` |
| 15 | **Collections** | Curated brand collection list | Collapsed | Signature collections: `Iris`, `Diya`, `Agni`, `Falak`, `Chandrakor`, `Ombre` |
| 16 | **Curated by** | Curated lists | Collapsed | `Celebrity Picks`, `Editorial Favorites`, `Stylist Recommendations` |
| 17 | **Fast Delivery** | Delivery speed toggles | Collapsed | `Express Delivery (24-48 Hours)`, `Same Day Dispatch` |
| 18 | **Ready to Ship** | Single toggle / checkbox | Collapsed | In-stock items pre-manufactured in standard sizes |
| 19 | **Mangalsutra Style** | Specific style taxonomy | Collapsed | `Modern Mangalsutra Rings`, `Traditional`, `Minimalist` |
| 20 | **Engravable** | Boolean toggle | Collapsed | Supports personalized laser engraving |
| 21 | **Store Pickup** | Location-based filter | Header button | Filter by items available for same-day store trial / pickup |

### 5.1 Accordion Mechanics
- Each filter group header is an accessible `<button>` equipped with `aria-expanded="false"` (or `"true"` when open).
- Only the **Price** group is expanded by default to avoid overwhelming vertical scroll length.
- Clicking an accordion toggles smooth CSS height expansion without resetting previously selected filters in other groups.

---

## 6. Scenario C: Price Range Filtering Mechanics

1. **Bucket Structure**:
   - Price ranges are segmented into consumer-friendly thresholds rather than requiring manual min/max number inputs:
     - `Under ₹5,000 (49)`
     - `₹5,001 - ₹10,000 (279)`
     - `₹10,001 - ₹15,000 (406)`
     - `₹15,001 - ₹20,000 (337)`
     - Expandable `10 More` button revealing higher brackets (`₹20,001 - ₹30,000`, `₹30,001 - ₹50,000`, `₹50,001 - ₹1,00,000`, `Above ₹1,00,000`).
2. **Multi-Selection Logic**:
   - Users can select multiple price buckets simultaneously (e.g., `Under ₹5,000` OR `₹5,001 - ₹10,000`), forming a union (OR condition) within the price facet.
3. **Cross-Facet Conjunction**:
   - Filters across different facets operate as an intersection (AND condition), e.g., `Price: ₹10,001 - ₹15,000` AND `Material: Diamond` AND `Metal: Yellow Gold`.
4. **Live Design Count Recalculation**:
   - Selecting a filter immediately updates the total design counter (`(X Designs)`) and updates the count badges inside unselected facets.

---

## 7. Scenario D: Sorting Options & Behaviour

### 7.1 Sort Trigger Component
- Trigger: `<button aria-haspopup="listbox" aria-expanded="false">Sort By Featured <chevron /></button>`.
- Displays the currently active sort label directly within the button text.

### 7.2 Available Sorting Criteria
The dropdown listbox presents 6 primary sorting options:
1. **Featured** (Default merchandised order).
2. **Latest / New Arrivals** (Chronological recency).
3. **Discount** (Highest promotional discount percentage first).
4. **Price: Low to High** (Ascending retail price).
5. **Price: High to Low** (Descending retail price).
6. **Customer Rating** (Highest review score and count).

### 7.3 Execution & State Transition
- Selection does **not** trigger a destructive full-page reload.
- The product grid enters a brief transition state (skeleton shimmer or subtle opacity dip), re-orders products, scrolls smoothly to top of grid if scrolled, and updates the URL query string (`?sort=...`).

---

## 8. Scenario E: Active Filter Chips & Clear-All Behaviour

```
+----------------------------------------------------------------------------------------------------+
|  Filters:  [ Rings (x) ]  [ ₹10k - ₹15k (x) ]  [ 18 KT Yellow Gold (x) ]    [ Clear All ]          |
+----------------------------------------------------------------------------------------------------+
```

1. **Active Filter Bar**:
   - Positioned prominently above the filter sidebar / product grid.
   - Renders each active facet as an interactive chip containing the facet label and an accessible dismissal button (e.g. `button "Remove Rings"`).
2. **Single Filter Dismissal**:
   - Clicking `[x]` removes that specific facet, updates the URL, and immediately triggers catalogue re-evaluation.
3. **Global "Clear All" Action**:
   - Displayed when one or more non-default filters are active.
   - Clicking `button "Clear All"` purges all active facet selections, resetting the catalogue to the default category state (`Rings`) while preserving the active sort order.

---

## 9. Scenario F: Product Cards Anatomy

Inspection of individual `<article>` elements within the product grid reveals a highly optimized, luxury-focused card anatomy:

```
+-------------------------------------------------------------------+
|  [Trending 4k+ views]                          [ Heart (Wishlist)]|
|                                                                   |
|                       [ Product Image ]                           |
|                    (Aspect Ratio 1:1 Square)                      |
|                                                                   |
|                                                  [ See it Live > ]|
|-------------------------------------------------------------------|
|  ₹1,08,137   ₹1,10,556                                            |
|  Twilight Comet Gemstone Ring                                     |
|  14 KT • FG-SI                                                    |
|  Flat 50% off on Making Charges                                   |
|-------------------------------------------------------------------|
|  [ Check Delivery ]                         [ Add to Bag ]        |
+-------------------------------------------------------------------+
```

### 9.1 Anatomy Breakdown
1. **Badges / Social Proof (Top-Left)**:
   - Dynamic merchandising badges: `"Trending 4k+ views"`, `"Must Have In 900+ Carts"`, `"Bestseller"`, or `"New"`.
   - Styled with subtle contrasting backgrounds (soft purple, amber, or emerald) to attract gaze without visual clutter.
2. **Wishlist Action (Top-Right)**:
   - High-contrast circular icon button `<button aria-label="Add to wishlist">`.
   - Toggles filled/outlined heart state with micro-animation.
3. **Media Container**:
   - Strict $1:1$ square aspect ratio (`aspect-square`) maintaining visual rhythm across heterogeneous jewellery silhouettes.
   - High-resolution studio photography on clean off-white / neutral studio gradient background.
   - Desktop hover action switches seamlessly to secondary angle (model worn or alternate perspective).
4. **Virtual Consultation CTA ("See it Live")**:
   - Positioned at the bottom-right of the image container.
   - Prompts instant video call consultation / AR try-on.
5. **Dual Pricing Structure**:
   - **Discounted Selling Price**: Prominent large bold font (e.g. `₹1,08,137`).
   - **Strikethrough Retail Price**: Adjacent muted font with strikethrough (e.g. `₹1,10,556`).
6. **Product Title**:
   - Semantic `<h3>` heading (e.g., `"Twilight Comet Gemstone Ring"`, `"Intertwined Loop Diamond Ring"`).
   - 2-line clamp with truncation to ensure grid row alignment.
7. **Material & Purity Specification Line**:
   - Compact metadata line (e.g. `14 KT • FG-SI`, `18 KT • VVS-EF`).
   - Informs luxury shoppers immediately of gold purity and diamond color/clarity without requiring navigation to the PDP.
8. **Promotional Incentive Banner**:
   - Offer text highlighted in emerald green or brand accent (e.g. `Flat 50% off on Making Charges`).
9. **Conversion CTAs**:
   - `button "Check Delivery"`: Triggers inline pincode input dialog to check courier SLA.
   - `button "Add to Bag"`: Direct quick-add action with ring size selector flyout.

---

## 10. Scenario G: Progressive Catalogue Loading & Hydration

1. **Batch Sizing**:
   - Initial server response renders **20 product cards**.
2. **Pagination vs Infinite Scrolling**:
   - Uses progressive scroll-based hydration (infinite scroll with IntersectionObserver) combined with a fallback manual trigger (`Load More Designs`).
3. **Scroll Position Retention**:
   - When navigating from a PLP card to the Product Detail Page (PDP) and pressing the browser Back button, scroll position and loaded product batches are preserved via session cache.

---

## 11. Scenario H: Mobile PLP Breakdown ($390\text{px}$ & $375\text{px}$)

```
+-----------------------------------+
|  [<]  Rings (4143)          [Search]
+-----------------------------------+
|  [ Filter Chips Carousel: Price, Metal... ]
+-----------------------------------+
| +---------------+ +---------------+
| | [Card 1]      | | [Card 2]      |
| | ₹24,500       | | ₹48,200       |
| +---------------+ +---------------+
| | [Card 3]      | | [Card 4]      |
| | ₹18,900       | | ₹82,100       |
| +---------------+ +---------------+
+-----------------------------------+
|      [ Sort By ]  |  [ Filter (2) ]  |  <- Sticky Bottom Bar
+-----------------------------------+
```

### 11.1 Key Mobile Adaptations
1. **2-Column Dense Product Grid**:
   - Desktop 4-column layout shifts cleanly to a compact 2-column grid (`grid-cols-2 gap-2 sm:gap-4`).
   - Cards maintain $1:1$ image aspect ratios with scaled-down typography.
2. **Horizontal Quick-Filter Carousel**:
   - Below the header, top-level facets (`Price`, `Metal`, `Delivery Day`) appear as horizontally scrollable pill buttons for 1-tap filtering.
3. **Sticky Bottom Action Bar**:
   - A fixed bottom bar (`bottom-0 z-40 fixed`) houses two full-width split buttons:
     - `button "Sort"` (with sort icon).
     - `button "Filter"` with dynamic badge showing active filter count (e.g. `Filter (2)`).
4. **Modal Bottom Sheets**:
   - Clicking `Sort` opens a clean bottom sheet listing sorting options as radio items with instant apply on tap.
   - Clicking `Filter` opens a full-height two-pane drawer:
     - **Left Pane (35% width)**: Vertical list of filter categories (`Price`, `Metal`, `Material`, etc.).
     - **Right Pane (65% width)**: Checkbox options for the selected category.
     - **Sticky Footer**: `[Clear All]` (secondary button) and `[Apply Filters]` (primary button showing matching design count).

---

## 12. Scenario I: URL Query Parameter Synchronization

CaratLane uses URL query parameters to reflect the active filter and sort state, enabling bookmarking, sharing, and browser history traversal (`Back` / `Forward`):

| State Element | URL Parameter Representation (Observed) | Example Query String |
|---|---|---|
| Category Path | Hierarchical pathname | `/jewellery/rings.html` |
| Price Bucket | Query key `price` or slug token | `?price=10001-15000` or `?price=0-5000,5001-10000` |
| Metal | Query key `metal` | `?metal=Yellow+Gold` |
| Material | Query key `material` | `?material=Diamond,Gold` |
| Purity | Query key `purity` | `?purity=18kt` |
| Sort Order | Query key `sort` | `?sort=price_asc`, `?sort=price_desc`, `?sort=featured` |
| Page / Offset | Query key `page` or infinite scroll state | `?page=2` |

---

## 13. Epistemic Classification (Observed vs Inferred vs Unknown)

| Fact / Feature | Classification | Source Evidence / Rationale |
|---|---|---|
| Level 1 heading `"Rings"` and count `"(4143 Designs)"` | **OBSERVED** | Ev. `ev_d0b0ec74...`, DOM accessibility tree inspection |
| 21 Filter Facet Groups in sidebar | **OBSERVED** | Ev. `ev_d0b0ec74...`, full sidebar tree audit |
| Price filter default expanded state with item counts | **OBSERVED** | Ev. `ev_d0b0ec74...`, `button "Price" [expanded]` |
| 6 Standard Sort options in dropdown | **OBSERVED** | Accessibility tree & button role audit |
| Dual pricing format with discounted & strikethrough MRP | **OBSERVED** | Product card article inspection |
| Specifications line `14 KT • FG-SI` on cards | **OBSERVED** | Product card article inspection |
| Mobile 2-column grid and sticky bottom sort/filter bar | **OBSERVED** | Ev. `ev_36e01049...` and `ev_bceb1f58...` mobile viewport audit |
| Modal two-pane filter drawer on mobile | **OBSERVED** | Mobile accessibility tree & UI layout audit |
| Dynamic Elasticsearch / Algolia backend query aggregation | **INFERRED** | Response speed and facet count badges suggest indexed search engine |
| Real-time inventory synchronization across physical stores | **UNKNOWN** | Cannot determine without authenticated retailer ERP connection |
| Exact machine learning ranking algorithm for "Featured" sort | **UNKNOWN** | Proprietary CaratLane internal algorithm |

---

## 14. Architectural Recommendations for CaratCraft (Jawed Jewellers)

Based on the empirical findings, the CaratCraft Phase 6.3 implementation should adopt the following architecture:

1. **Routing & URL State**:
   - Route path: `/catalogue` and `/catalogue/:category` (e.g. `/catalogue/rings`, `/catalogue/earrings`).
   - Store filter state in URL search parameters using standard React Router Framework Mode `useSearchParams`.
   - Provide clean serialization/deserialization for multi-select arrays (`?metal=yellow-gold,rose-gold&sort=price-asc`).
2. **Synthetic Data Model**:
   - Provide a rich synthetic catalogue of at least 24 high-fidelity jewellery products across categories (`Rings`, `Earrings`, `Necklaces`, `Bracelets`, `Solitaires`).
   - Include realistic luxury specifications: SKU, metal, purity (14K, 18K, 22K), diamond color/clarity (FG-SI, VVS-EF), price, strikethrough MRP, badges (`Trending`, `Bestseller`, `New`), image assets, and delivery SLAs.
3. **Component Hierarchy**:
   - `PLPLayout`: Master 2-column responsive grid container.
   - `PLPHeader`: Breadcrumb, H1 title, design count, and active filter chips row.
   - `FilterSidebar`: Desktop accordion with collapsible facet groups.
   - `MobileFilterDrawer`: Slide-over / bottom sheet with 2-pane category/option selector.
   - `SortDropdown`: Accessible listbox for the 6 sorting options.
   - `ProductGrid`: Responsive grid (4 columns desktop, 3 columns tablet, 2 columns mobile).
   - `ProductCard`: Luxury card with 1:1 aspect ratio, dual pricing, purity spec, wishlist toggle, and quick-view/add action.
   - `EmptyState`: Elegant empty state with clear reset CTA when zero products match active filters.
4. **Accessibility (WCAG 2.2 AA)**:
   - Ensure contrast ratios $\ge 4.5:1$ for all text, count badges, and prices.
   - Provide accessible `aria-expanded` and `aria-controls` on filter accordions.
   - Support standard keyboard navigation (Tab, Enter, Space, Escape).
