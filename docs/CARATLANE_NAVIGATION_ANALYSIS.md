# CaratLane Navigation Architecture Analysis

## 1. Investigation Metadata

| Parameter | Value |
|---|---|
| **Investigation ID** | `OBS-NAV-01` |
| **Reference Targets** | `https://www.caratlane.com/`, `https://www.caratlane.com/jewellery/rings.html` |
| **Date of Investigation**| 2026-11-27 |
| **Tool Used** | REA `capture_browser_scenario` |
| **Evidence Digest IDs** | `ev_bb39f129afa13660a0955236878ef20880c60cb7bf6c766dbed8db1132c5c0d8`<br>`ev_10506f9a1e7c8c9328ec166e23a17c66c9702592ec683dda8a62c3cf7ab81dc9` |
| **Confidence Level** | **HIGH** (Controlled replay inspection) |

---

## 2. Desktop Navigation Structure

```
+---------------------------------------------------------------------------------------------------+
|  [Logo]   [Search Input]   [Delivery Pincode]   [Stores]   [Wishlist (N)]   [Account]   [Cart (N)]|
+---------------------------------------------------------------------------------------------------+
|  Rings  |  Earrings  |  Necklaces  |  Bracelets  |  Mangalsutras  |  22KT Gold  |  Solitaires  | ...  |
+---------------------------------------------------------------------------------------------------+
```

### 2.1 Primary Category Hierarchy
The main navigation is divided into 8 distinct product umbrellas:
1. **Rings**: Subdivided into Solitaire Rings, Diamond Rings, Gold Rings, Platinum Rings, Cocktail Rings, Couple Bands, Eternity Rings, Vanki Rings, Daily Wear.
2. **Earrings**: Studs, Jhumkas, Hoops, Sui Dhaga, Chandbali, Earcuffs, Drop Earrings, Kids Earrings.
3. **Necklaces**: Chokers, Long Necklaces, Diamond Necklaces, 22KT Chains, Pearl Necklaces, Name Necklaces.
4. **Bracelets**: Tennis Bracelets, Chain Bracelets, Cuffs, Name Bracelets, Evil Eye Bracelets.
5. **Mangalsutras**: Modern Mangalsutras, Traditional, South Indian, Black Beads, Diamond Mangalsutras.
6. **22KT Gold**: 22KT Yellow Gold jewellery across chains, bangles, and traditional sets.
7. **Solitaires**: Engagement solitaires, customized cuts, preset diamond solitaires.
8. **Specialty Brands / Sub-brands**: "Silver by Shaya" (925 sterling silver lifestyle jewellery).

### 2.2 Mega-Menu Taxonomy Dimensions
When hovering over any core category (e.g. Rings), the mega-menu is organized into 4 logical columns:
- **Column 1: By Style**: Design patterns (Bands, Cocktails, Solitaires, Halo, Three-Stone).
- **Column 2: By Metal & Karat**: 14KT Yellow/Rose/White, 18KT Yellow/Rose/White, Platinum 950, 22KT Gold.
- **Column 3: By Recipient & Occasion**: Everyday wear, Office wear, Engagement, Wedding, Anniversary, Gifting.
- **Column 4: Featured & Bestsellers**: Trending designs, new collection launches, promotional banners.

### 2.3 Breadcrumb Navigation
- **[OBSERVED] Breadcrumb Structure on Category Pages**:
  - `Home (/) > Jewellery (/jewellery.html) > Rings (/jewellery/rings.html)`
- Breadcrumbs are fully hyperlinked, providing clear path hierarchy and rapid traversal back to higher collection levels.

---

## 3. Utility Navigation Controls

1. **Pincode Delivery Selector**:
   - Placed directly in the header banner.
   - Shows current delivery status. Clicking activates a dialog: "Check Delivery Availability - Now with Dash Delivery, get your favorite designs in just a few hours!" with an input for 6-digit Indian pincode.
2. **Showroom Locator Hook**:
   - Dedicated "Store Locator" link with pin icon leading to `/stores`.
3. **Wishlist Counter**:
   - Persistent heart icon with item counter leading to `/wishlist`. Persisted across sessions via local storage / account token.
4. **Account & Authentication**:
   - User dropdown offering "Sign Up" and "Log In" with order tracking shortcuts.
5. **Cart Drawer / Bag**:
   - Shows badge count of items in bag with instantaneous slide-out drawer or direct link to `/cart`.

---

## 4. Mobile Navigation Architecture

In small viewports (width: 375px), the navigation transforms:
1. **Header Bar**:
   - Hamburger menu toggle on the left.
   - Brand logo in center.
   - Search trigger, Wishlist, and Cart icons on the right.
2. **Drawer Navigation**:
   - Sliding accordion menu containing the primary categories.
   - Nested subcategory accordions expand inline.
3. **Bottom Navigation Bar (App-like UX)**:
   - On category pages, a sticky bottom navigation bar provides:
     - `Sort` button: Opens bottom sheet modal with 6 sort criteria (Latest, Discount, Featured, Price: Low to High, Price: High to Low, Customer Rating).
     - `Filter (N)` button: Displays active filter count and triggers full-screen / bottom-sheet filter panel.

---

## 5. Epistemic Assessment

| Aspect | Status | Notes |
|---|---|---|
| **Category List & URLs** | **[OBSERVED]** | Complete URL paths and titles extracted from accessibility tree. |
| **Mega-Menu Desktop Layout** | **[OBSERVED]** | 4-column categorical distribution verified. |
| **Breadcrumb Links** | **[OBSERVED]** | Semantic `<nav aria-label="Breadcrumb">` tag verified. |
| **Session Persistence Logic** | **[INFERRED]** | Wishlist and pincode appear persisted via browser cookies/localStorage before authentication. |

---

## 6. Implementation Plan for Jawed Jewellers (CaratCraft)

1. **Tailwind Mega-Menu Component**:
   - Multi-column accessible mega-menu supporting keyboard navigation (`aria-expanded`, arrow keys, `Escape` to close).
2. **Dynamic Breadcrumbs**:
   - Auto-generated breadcrumbs matching React Router v7 routes (`/`, `/categories/:id`, `/products/:id`).
3. **Interactive Pincode Bar**:
   - Demo pincode validator accepting 6-digit Indian PIN codes (e.g. 110001 Delhi, 400001 Mumbai, 700001 Kolkata, 600001 Chennai) and calculating simulated dispatch timelines (Same Day, 2 Days, 5 Days).
4. **Mobile Bottom Actions**:
   - Mobile-first floating bar for sorting and faceted filtering.
