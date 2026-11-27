# CaratLane Product Catalogue & PLP Analysis

## 1. Investigation Metadata

| Parameter | Value |
|---|---|
| **Investigation ID** | `OBS-PLP-01` |
| **Reference Target** | `https://www.caratlane.com/jewellery/rings.html` |
| **Date of Investigation**| 2026-11-27 |
| **Tool Used** | REA `capture_browser_scenario` |
| **Evidence Digest ID** | `ev_10506f9a1e7c8c9328ec166e23a17c66c9702592ec683dda8a62c3cf7ab81dc9` |
| **Confidence Level** | **HIGH** (Controlled replay inspection) |

---

## 2. Product Listing Page (PLP) Structure

```
+----------------------------------------------------------------------------------------------------+
| Home > Jewellery > Rings                                                       (4,143 Designs)     |
+------------------------------+---------------------------------------------------------------------+
| FILTERS                      | [Store Pickup Toggle]                      [Sort By: Featured  v]   |
| [Clear All]                  +---------------------------------------------------------------------+
|                              | +---------------------+ +---------------------+ +-----------------+ |
| - Price                      | | [Img] [Heart] [Live]| | [Img] [Heart] [Live]| | [Img] ...       | |
|   [] Under ₹5,000 (49)       | | Twilight Comet Ring | | Intertwined Loop Ring| |                 | |
|   [] ₹5,001 - ₹10,000 (279)  | | ₹1,08,137 ₹1,10,556 | | ₹57,387 ₹61,422     | |                 | |
|   [] ₹10,001 - ₹15,000 (406) | | 14 KT • FG-SI       | | 14 KT • FG-SI       | |                 | |
|   [] 10 More                 | | Flat 50% Off on MC  | | Flat 50% Off on MC  | |                 | |
| - Product Type               | | [Check Delivery]    | | [Check Delivery]    | |                 | |
| - Weight Ranges              | | [Add to Bag]        | | [Add to Bag]        | |                 | |
| - Material                   | +---------------------+ +---------------------+ +-----------------+ |
| - Metal                      |                                                                     |
| - Ring Size                  | [Infinite Scroll / Load More Batching]                              |
| - Shop For / Occasion        |                                                                     |
+------------------------------+---------------------------------------------------------------------+
```

### 2.1 Catalogue Overview & Header
- **[OBSERVED] Category Heading & Count**:
  - Main Level 1 Heading: `Rings`
  - Total designs inventory counter: `(4143 Designs)`
  - Active filter chips: Displays selected filters (e.g. `Rings [Remove]`) with a global `Clear All` action.

### 2.2 Comprehensive Faceted Filter Sidebar
The left-hand sidebar exposes 21 distinct faceted filter categories:
1. **Price Brackets**: Under ₹5,000 (49), ₹5,001–₹10,000 (279), ₹10,001–₹15,000 (406), ₹15,001–₹20,000 (337), etc.
2. **Product Type**: Sub-types within category (e.g., Casual Bands, Cocktail, Solitaire, Eternity).
3. **Weight Ranges**: Gross gold weight brackets (e.g., 0–2g, 2–4g, 4–6g, 6g+).
4. **Material**: Plain Gold, Diamond, Gemstone, Pearl.
5. **Metal**: Yellow Gold, Rose Gold, White Gold, Platinum, Two-Tone.
6. **Ring Size**: Numerical sizes from Size 1 to Size 30 with dynamic matching inventory counts (e.g., Size 12: 2,815 designs).
7. **Shop For**: Women, Men, Kids, Unisex.
8. **Occasion**: Daily Wear, Work Wear, Party Wear, Engagement, Wedding, Anniversary.
9. **Gemstone**: Ruby, Emerald, Sapphire, Topaz, Amethyst, Navratna.
10. **Ring Style**: Band, Cocktail, Cluster, Halo, Solitaire, Three-Stone, Stackable.
11. **Gifts**: Gifts for Wife, Sister, Mom, Girlfriend.
12. **Theme**: Floral, Geometric, Celestial, Traditional, Contemporary.
13. **Discounts**: Percentage discount brackets (e.g., 10%, 20%, 50% on making charges).
14. **Center Stone Size**: Solitaire carat brackets (0.25ct, 0.50ct, 1.00ct+).
15. **Collections**: Iris, Diya, Agni, Falak, Chandrakor.
16. **Curated By**: Celebrity picks (e.g., Yami Gautam's Favourites).
17. **Fast Delivery**: Ready to ship within 24–48 hours.
18. **Ready to Ship**: Available immediately without custom crafting lead time.
19. **Mangalsutra Style**: Specific to Indian heritage jewellery.
20. **Engravable**: Supports personalized text engraving.
21. **Store Pickup**: Toggles inventory available for same-day local showroom pickup.

### 2.3 Sorting Mechanism
- **[OBSERVED] Sort Options**:
  - `Featured` (Default algorithm)
  - `Latest` (New arrivals first)
  - `Discount` (Highest promotional discount)
  - `Price: Low to High`
  - `Price: High to Low`
  - `Customer Rating` (Highest star rating)

### 2.4 Product Card Anatomy
Each individual product card contains 8 functional zones:
1. **Badges / Social Proof Tags**:
   - `Trending 4k+ views`
   - `5 Must Have In 900+ Carts`
   - `4.9 Top Pick 1k+ bought this`
2. **Product Photography**: High-resolution cutout on neutral light backdrop; hover initiates secondary image preview or 360-degree rotation.
3. **Wishlist Icon**: Heart toggle button situated at the top right of the card.
4. **See It Live Button**: Video call CTA trigger to inspect the product with a jewellery consultant.
5. **Product Title**: e.g., "Twilight Comet Gemstone Ring", "Zip Lines Diamond Band".
6. **Dual Pricing**:
   - Current discounted price (e.g. `₹1,08,137`)
   - Strikethrough original retail price (e.g. `₹1,10,556`)
7. **Purity & Diamond Grade Callout**: `14 KT • FG-SI` or `18 KT • FG-SI`.
8. **Offer Tag**: e.g., `Flat 50% off on Making Charges`.
9. **Direct Action Buttons**:
   - `Check Delivery`: Prompts pincode modal without navigating away from the grid.
   - `Add to Bag`: Quick purchase shortcut.

### 2.5 Pagination & Infinite Scroll
- **[OBSERVED]**: Products are delivered in batches (20 items per initial load) with seamless progressive loading as the user scrolls downwards, avoiding abrupt page reloads.

---

## 3. Epistemic Assessment

| Dimension | Classification | Details |
|---|---|---|
| **Filter Facets & Counts** | **[OBSERVED]** | Extracted directly from accessibility tree and DOM attributes. |
| **Product Card Elements** | **[OBSERVED]** | Hierarchy, labels, and CTA buttons captured in controlled Chromium session. |
| **Search/Filter URL Mutators** | **[OBSERVED]** | URL queries follow predictable schema (e.g., `?price=...&metal=...`). |
| **Live Database Inventory** | **[UNKNOWN]** | Stock reconciliation engine and multi-warehouse allocation algorithms are backend proprietary. |

---

## 4. Application to CaratCraft (Jawed Jewellers)

1. **Faceted Filtering Component**:
   - Build a clean React component managing filter state via URL search parameters (`?category=rings&metal=18k-yellow&price=10000-50000&sort=price-asc`).
2. **Demo Social Proof**:
   - Synthesize realistic luxury badges for Jawed Jewellers: "Bestseller in Patna", "Trending 1.2k views", "4.9 Rating".
3. **Purity / Diamond Grade Subtitle**:
   - Include `18 KT • VVS-EF` and `14 KT • SI-GH` spec labels directly on product cards to establish transparency.
4. **Direct Bag Addition**:
   - Modal drawer popup confirming item addition without interrupting catalogue browsing.
