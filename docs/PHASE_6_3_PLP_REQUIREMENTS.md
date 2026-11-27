# Phase 6.3 — Catalogue & Product Listing Page (PLP) Functional Requirements Specification
## Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio) | Project: CaratCraft

---

## 1. Document Overview & Context

This document defines the comprehensive functional requirements, user stories, acceptance criteria, data models, URL query state specifications, component architecture, and automated test plan for **Phase 6.3: Catalogue & Product Listing Page (PLP)** of the **CaratCraft** luxury jewellery e-commerce platform.

These requirements directly synthesize the empirical findings from the Reverse Engineer Anything (REA) research of CaratLane documented in `docs/REA_PHASE_6_3_PLP_RESEARCH.md`. The resulting architecture establishes a high-fidelity, CaratLane-inspired jewellery shopping experience using independent Jawed Jewellers branding, original React 19/Tailwind CSS v4 components, and synthetic demonstration data.

> [!IMPORTANT]
> This document specifies requirements for future implementation. No application code is modified during Phase 6.3 research.

---

## 2. Storefront Functional Requirements (PLP)

### FR-PLP-01: Routing & Category Structure
1. The storefront catalogue shall be accessible at `/catalogue` (all products) and `/catalogue/:category` (filtered by category, e.g. `/catalogue/rings`, `/catalogue/earrings`, `/catalogue/necklaces`, `/catalogue/bracelets`, `/catalogue/solitaires`).
2. Invalid category slugs shall gracefully fallback to all categories with a non-blocking toast notification.

### FR-PLP-02: Header & Breadcrumb Navigation
1. The PLP shall render a semantic breadcrumb: `Home` (`/`) > `Jewellery` (`/catalogue`) > `[Current Category]`.
2. The page shall present a Level 1 heading (`<h1>`) displaying the active category name (e.g., `"Rings"`).
3. Directly adjacent to or below the heading, the page shall display the total matching design count: `(N Designs)`.

### FR-PLP-03: Faceted Filtering Architecture
1. **Desktop Sidebar**:
   - The catalogue shall feature a persistent left sidebar containing collapsible accordion filter groups.
   - Core facets shall include:
     - **Price**: Tiered price intervals (`Under ₹15,000`, `₹15,001 - ₹30,000`, `₹30,001 - ₹50,000`, `₹50,001 - ₹1,00,000`, `Above ₹1,00,000`).
     - **Metal**: `Yellow Gold`, `Rose Gold`, `White Gold`, `Two Tone`.
     - **Purity**: `14 KT`, `18 KT`, `22 KT`.
     - **Material**: `Gold`, `Diamond`, `Gemstone`, `Platinum`.
     - **Style / Silhouette**: `Solitaire`, `Halo`, `Eternity`, `Cocktail`, `Band`.
     - **Occasion**: `Daily Wear`, `Office Wear`, `Party & Evening`, `Bridal & Wedding`.
     - **Collection**: Signature collections (`Iris`, `Noor`, `Agni`, `Rivaaz`).
   - Accordions shall be accessible via keyboard (Enter/Space to toggle, Up/Down arrow navigation).
   - Only the **Price** group shall be expanded by default.
2. **Facet Conjunction & Disjunction**:
   - Selections *within* the same facet shall operate as an OR condition (e.g. `Yellow Gold` OR `Rose Gold`).
   - Selections *across* different facets shall operate as an AND condition (e.g. `Diamond` AND `18 KT` AND `₹30,001 - ₹50,000`).

### FR-PLP-04: Active Filter Chips & Reset
1. An active filter bar shall render directly above the product grid whenever one or more filters are active.
2. Each active filter shall be displayed as a removable pill chip showing the facet value and an accessible dismissal button `[x]`.
3. A global `Clear All` button shall be present, resetting all active filters to default while preserving the current category and sort selection.

### FR-PLP-05: Catalogue Sorting
1. The catalogue shall provide an accessible sort dropdown offering 6 criteria:
   - `featured`: Featured (curated merchandising order, default).
   - `latest`: Latest / New Arrivals (descending creation date).
   - `discount`: Highest Discount (% off retail).
   - `price_asc`: Price: Low to High.
   - `price_desc`: Price: High to Low.
   - `rating`: Customer Rating (highest customer review score).
2. Changing sort order shall update the product order instantly without a full page reload.

### FR-PLP-06: Product Card Presentation
1. Each product shall be rendered inside an `<article>` tag.
2. The card shall contain:
   - **Aspect Ratio 1:1 Media**: High-fidelity image container with hover image swap (studio shot to alternate/lifestyle angle).
   - **Merchandising Tag**: Optional pill badge (e.g. `Trending`, `Bestseller`, `New`).
   - **Wishlist Toggle**: Heart button with `aria-label="Add to wishlist"` and visual toggle state.
   - **Dual Pricing**: Prominent discounted price (e.g. `₹48,200`) and strikethrough MRP (e.g. `₹52,000`).
   - **Title**: Semantic `<h3>` heading linking to PDP.
   - **Specs**: Compact specification line (e.g. `18 KT Yellow Gold • FG-SI Diamond`).
   - **Promotional Incentive**: Offer badge (e.g. `Flat 50% off Making Charges`).
   - **Quick Action**: `Quick View` or `Add to Bag` button.

### FR-PLP-07: Responsive Mobile Experience ($< 768\text{px}$)
1. On mobile viewports, the product grid shall display in a dense 2-column layout.
2. Desktop sidebar shall be hidden; a sticky bottom action bar shall render:
   - `button "Sort"`: Opens a mobile bottom sheet with radio choices.
   - `button "Filter (N)"`: Opens a 2-pane full-screen modal drawer (left categories, right options).
3. The drawer shall include a sticky footer with `[Clear All]` and `[Apply Filters (N Designs)]`.

### FR-PLP-08: URL Search Parameter Synchronization
1. All filter selections, category path, and sort order shall serialize into standard URL query parameters (e.g. `?price=under-15000,15001-30000&metal=yellow-gold&sort=price_asc`).
2. Reloading or sharing the URL shall restore the exact filter and sort state.
3. Browser Back and Forward navigation shall update the catalogue state seamlessly.

### FR-PLP-09: Empty & Zero Results State
1. If no products match the combined filter criteria, the grid shall be replaced with an elegant empty state:
   - Clear headline: `"No designs match your selected filters"`.
   - Helpful subtext: `"Try clearing some filters to explore our full collection."`.
   - Prominent action: `button "Reset All Filters"`.

---

## 3. User Stories & Gherkin Acceptance Criteria

### Story 1: Desktop Shopper Browses Rings by Metal and Price
**As a** luxury jewellery shopper on desktop,  
**I want to** filter rings by metal type and price range,  
**So that** I can find pieces that match my personal style and budget.

```gherkin
Feature: Catalogue Faceted Filtering
  Scenario: Filtering rings by Yellow Gold and Price range
    Given I navigate to "/catalogue/rings"
    Then I should see the heading "Rings"
    And I should see a design counter indicating available products
    When I click the price filter "₹30,001 - ₹50,000"
    And I click the accordion "Metal"
    And I select the checkbox "Yellow Gold"
    Then the product grid should update to show only Yellow Gold rings between ₹30,001 and ₹50,000
    And the URL query string should contain "price=30001-50000" and "metal=yellow-gold"
    And active filter chips for "₹30,001 - ₹50,000" and "Yellow Gold" should be visible
    And a "Clear All" button should appear
```

### Story 2: Shopper Sorts Products by Price
**As a** shopper seeking investment pieces,  
**I want to** sort the catalogue by Price: High to Low,  
**So that** I can view high-carat signature solitaires first.

```gherkin
Feature: Catalogue Sorting
  Scenario: Sorting catalogue by Price High to Low
    Given I am on the catalogue page "/catalogue"
    When I click the sort dropdown button "Sort By Featured"
    And I select "Price: High to Low"
    Then the products in the grid should be ordered from highest price to lowest price
    And the sort trigger button should display "Sort By Price: High to Low"
    And the URL query string should contain "sort=price_desc"
```

### Story 3: Shopper Clears Active Filters
**As a** shopper who over-filtered the catalogue,  
**I want to** dismiss individual filter chips or click Clear All,  
**So that** I can reset my search without reloading the page.

```gherkin
Feature: Active Filter Management
  Scenario: Dismissing single filter chip and clearing all
    Given I have active filters "Diamond" and "18 KT"
    When I click the dismiss button on the "Diamond" chip
    Then the "Diamond" filter should be deactivated
    And the "18 KT" filter should remain active
    And the product grid should update accordingly
    When I click the "Clear All" button
    Then all filter chips should disappear
    And all products in the current category should be displayed
    And the URL query string should remove the filter parameters
```

### Story 4: Mobile Shopper Uses Sticky Action Bar & Modal Drawer
**As a** mobile shopper browsing on an iPhone,  
**I want a** sticky bottom bar to access filters and sorting,  
**So that** I can easily refine designs with one thumb.

```gherkin
Feature: Mobile PLP Navigation
  Scenario: Applying filters via mobile bottom drawer
    Given I am on "/catalogue" with a viewport of 390x844
    Then the desktop filter sidebar should be hidden
    And a sticky bottom bar with "Sort" and "Filter" buttons should be visible
    When I tap the "Filter" button
    Then a modal filter drawer should slide into view
    And focus should be trapped within the drawer
    When I select the "Metal" category in the left pane
    And I tap "Rose Gold" in the right pane
    And I tap "Apply Filters"
    Then the drawer should close
    And the sticky button should update to "Filter (1)"
    And the product grid should display 2 columns of matching products
```

### Story 5: Zero Results Handling
**As a** shopper applying mutually exclusive filters,  
**I want** a clear message when no products match,  
**So that** I understand why the grid is empty and can easily reset.

```gherkin
Feature: Zero Results Handling
  Scenario: No products match filter combination
    Given I apply filter criteria that yield 0 matches
    Then an elegant empty state should display
    And it should say "No designs match your selected filters"
    When I click "Reset All Filters"
    Then all filters should be cleared
    And the complete catalogue should re-render
```

---

## 4. Synthetic Data Model Specification

```typescript
// app/types/catalogue.ts

export type MetalType = "Yellow Gold" | "Rose Gold" | "White Gold" | "Two Tone" | "Platinum";
export type GoldPurity = "14 KT" | "18 KT" | "22 KT";
export type ProductCategory = "rings" | "earrings" | "necklaces" | "bracelets" | "solitaires";
export type DiamondClarity = "SI" | "VS" | "VVS";
export type DiamondColor = "IJ" | "GH" | "FG" | "EF";
export type OccasionType = "Daily Wear" | "Office Wear" | "Party & Evening" | "Bridal & Wedding";
export type RingStyle = "Solitaire" | "Halo" | "Eternity" | "Cocktail" | "Band" | "Three Stone";
export type ProductBadge = "Trending" | "Bestseller" | "New" | "Staff Pick";

export interface CatalogueProduct {
  id: string;
  sku: string;
  slug: string;
  title: string;
  category: ProductCategory;
  metal: MetalType;
  purity: GoldPurity;
  diamondSpec?: `${DiamondColor}-${DiamondClarity}`;
  price: number;               // Discounted selling price in INR
  retailPrice: number;         // Strikethrough MRP in INR
  discountPercentage: number;  // Calculated or fixed discount
  makingChargeOffer?: string;  // e.g. "Flat 50% off Making Charges"
  images: {
    primary: string;
    hover?: string;
    thumbnail: string;
    altText: string;
  };
  badge?: ProductBadge;
  rating: number;              // e.g. 4.8
  reviewCount: number;         // e.g. 42
  inStock: boolean;
  readyToShip: boolean;
  deliveryDays: number;        // e.g. 2 for express, 5 for standard
  style?: RingStyle;
  occasion?: OccasionType;
  collection?: string;
  weightGrams: number;
}

export type SortKey = "featured" | "latest" | "discount" | "price_asc" | "price_desc" | "rating";

export interface PLPFilterState {
  category?: ProductCategory;
  priceRanges: string[];       // e.g. ["under-15000", "15001-30000"]
  metals: MetalType[];
  purities: GoldPurity[];
  styles: RingStyle[];
  occasions: OccasionType[];
  collections: string[];
  readyToShipOnly: boolean;
  sort: SortKey;
}
```

---

## 5. URL Query Parameter Schema

| Parameter Key | Type | Serialization Format | Example |
|---|---|---|---|
| `category` | Path or query | Slug string | `/catalogue/rings` or `?category=rings` |
| `price` | String (CSV) | Range slugs separated by commas | `?price=under-15000,15001-30000` |
| `metal` | String (CSV) | Slugified metal names | `?metal=yellow-gold,rose-gold` |
| `purity` | String (CSV) | Purity strings | `?purity=14kt,18kt` |
| `style` | String (CSV) | Slugified style names | `?style=solitaire,halo` |
| `occasion` | String (CSV) | Slugified occasion names | `?occasion=bridal-wedding` |
| `collection` | String (CSV) | Slugified collection names | `?collection=iris` |
| `rts` | Boolean | `true` or `false` | `?rts=true` |
| `sort` | Enum string | One of the 6 `SortKey` values | `?sort=price_asc` |
| `page` | Number | Integer $\ge 1$ | `?page=1` |

---

## 6. Proposed Component Architecture

The catalogue implementation will reside under `app/components/catalogue/`:

```
app/
├── components/
│   └── catalogue/
│       ├── plp-layout.tsx               # Master grid container & responsive shell
│       ├── plp-header.tsx               # Breadcrumb, H1, design counter, active chips
│       ├── filter-sidebar.tsx           # Desktop collapsible accordion filters
│       ├── filter-accordion-group.tsx   # Individual accessible accordion group
│       ├── mobile-filter-drawer.tsx     # 2-pane full-screen modal drawer
│       ├── mobile-sort-sheet.tsx        # Bottom sheet sort selector
│       ├── sort-dropdown.tsx            # Desktop accessible listbox sort control
│       ├── active-filter-chips.tsx      # Removable pill badges & Clear All button
│       ├── product-grid.tsx             # 2/3/4 column responsive product card grid
│       ├── product-card.tsx             # Luxury product card (1:1 image, dual pricing, spec line)
│       └── empty-catalogue-state.tsx    # Zero-results state with reset CTA
├── data/
│   └── catalogue-data.ts                # Synthetic 24+ jewellery dataset
└── routes/
    ├── catalogue._index.tsx             # All products route (/catalogue)
    └── catalogue.$category.tsx          # Category specific route (/catalogue/:category)
```

---

## 7. Automated Test Plan (Phase 6.3 Implementation)

### 7.1 Unit & Integration Tests (Vitest / React Testing Library)
1. **Filter Reducer / State Logic**:
   - Verify serialization and deserialization of query parameters.
   - Verify OR conjunction within facets and AND conjunction across facets.
   - Verify price range boundary evaluation.
2. **Sort Logic**:
   - Verify sorting products correctly by `price_asc`, `price_desc`, `discount`, `latest`, `rating`, and `featured`.
3. **Accordion Accessibility**:
   - Verify `aria-expanded` toggling and keyboard interactions (Enter/Space).

### 7.2 End-to-End Tests (Playwright)
1. `tests/catalogue.spec.ts`:
   - **Scenario 1**: Load `/catalogue/rings` on desktop ($1440\text{px}$). Verify H1, design counter, and default expanded price filter.
   - **Scenario 2**: Apply single price filter and single metal filter. Verify active chips render, product count drops, and URL updates.
   - **Scenario 3**: Click chip dismiss `[x]`. Verify filter removes and URL updates.
   - **Scenario 4**: Click `Clear All`. Verify all filters reset.
   - **Scenario 5**: Select sort `Price: Low to High`. Verify first product price is $\le$ second product price.
   - **Scenario 6**: Mobile viewport ($390\text{px}$). Verify desktop sidebar hidden, sticky bottom bar visible. Tap Filter, select facet in drawer, tap Apply. Verify grid updates.
   - **Scenario 7**: Apply non-matching filter criteria. Verify empty state renders with Reset CTA.
   - **Scenario 8**: Keyboard navigation — tab through filter accordions and sort dropdown. Verify focus indicators and WCAG contrast.
