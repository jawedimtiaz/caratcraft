# Phase 7.1 — DEF-002 & DEF-003 Read-Only Root-Cause Investigation Report

**Repository:** `jawedimtiaz/caratcraft`  
**Branch / Baseline Commit:** `main` @ `ac0ae7d0bdf21f05bc1203985feecdcfa5387849`  
**Live Target Investigated:** `https://lab.jawed.co.in/jawedjeweller/` (Deployment `68e26e7c-6876-44d8-96da-49c3508a77dc`, Version `1735bc0c-90ca-451b-a263-60ae008681fc`)  
**Investigation Mode:** Read-only code inspection and live Playwright reproduction (no application source, tests, dependencies, or configurations modified; nothing staged, committed, or deployed).

---

## 1. Executive Summary

Both **DEF-002** and **DEF-003** were **100% reproduced** on the live deployment (`https://lab.jawed.co.in/jawedjeweller/`) and traced directly to the `main` (`ac0ae7d0bdf21f05bc1203985feecdcfa5387849`) codebase:

1. **DEF-002 (Homepage Featured Product Identity & Price Mismatch):** `app/data/homepage.ts` defines a separate `FEATURED_PRODUCTS_LATEST` / `FEATURED_PRODUCTS_BESTSELLERS` display list whose titles, SKUs, specs, prices, and links diverge from `SYNTHETIC_CATALOGUE_PRODUCTS` (`app/data/catalogue.ts`), yet cross-links each card via `catalogueProductId`. `FeaturedProducts.tsx` renders the homepage display fields on the card (`Noor Diamond Eternity Band` at `₹73,619`, `Rani Sahiba Heritage Polki Choker` at `₹1,35,000`), while `Compare`, `Wishlist`, and `Add to Cart` pass the resolved `SYNTHETIC_CATALOGUE_PRODUCTS` record (`prod-r01` / `prod-n01`). As a result, clicking `Compare` or `Add to Cart` on `Noor Diamond Eternity Band` (`₹73,619`, `JJ-RNG-042`) compares `Noor Celestial Diamond Band` (`₹38,400`, `JJ-RG-101`) or adds it to Bag at `₹47,460` (`₹48,884` incl. GST), and adding `Rani Sahiba Heritage Polki Choker` (`₹1,35,000`) adds `prod-n01` at `₹3,23,700` (`₹3,33,411` incl. GST).
2. **DEF-003 (Cross-Journey Price, SKU & Diamond Grade Inconsistency):** CaratCraft has **no single authoritative source of truth** for product definitions or pricing:
   - Static catalogue prices (`catalogue.ts`) and PDP `basePrice` values (`product-detail.ts`) are **never used** by `calculatePriceBreakup()` (`app/utils/product-pricing.ts`), which recalculates subtotal purely from `netGoldWeightGrams`, `diamondCaratWeight`, `diamondQuality`, `ringSize`, and `makingChargesNet` (with `gemstoneValue` defaulting to `0`).
   - Catalogue, Compare, and Wishlist display `CatalogueProduct.price`; Quick Customisation and Bag line items display pre-GST `breakup.subtotal`; and PDP (desktop + sticky mobile bar) displays GST-inclusive `breakup.totalPrice`.
   - `DETAILED_PRODUCTS` (`app/data/product-detail.ts`) only covers 6 flagship keys, **5 of which collide on `id` and `sku` with different products in `catalogue.ts`** (e.g., `prod-e01` is `noor-solitaire-stud-earrings` in `catalogue.ts` vs `noor-cascade-diamond-earrings` in `DETAILED_PRODUCTS`).
   - All remaining 39 catalogue products (including `prod-e01` `Noor Solitaire Stud Earrings` and `prod-r02` `Rani Sahiba Heritage Polki Ring`) fall back to `getProductDetailBySlug()`'s synthetic generator (`app/data/product-detail.ts:784–847`), which **hardcodes `FG-SI` / `["FG-SI", "GH-VS"]` and `0.2 ct`** (overwriting `VVS-EF` on `prod-e01`), emits only **1 variant** while advertising multiple `supportedMetals` / `supportedPurities`, and silently falls back to `variants[0]` in `PriceBreakdown` when an unsupported combination is loaded.

---

## 2. DEF-002 Reproduction Evidence (Live `https://lab.jawed.co.in/jawedjeweller/`)

Executed via Playwright (`1440×900`, clean `localStorage`/`sessionStorage`) on `https://lab.jawed.co.in/jawedjeweller/`:

1. **Observed Homepage "Latest Creations" Cards (`FEATURED_PRODUCTS_LATEST`):**
   - `product-card-prod-noor-band`: Title **`Noor Diamond Eternity Band`**, link `/jawedjeweller/poc/product`, price **`₹73,619`** (MRP `₹79,500`, `7% off`), spec `18KT Yellow Gold · 4.32g · 0.35 ct (VVS-VS)`.
   - `product-card-prod-gulmohar-earrings`: Title **`Iris Emerald Drop Earrings`**, link `/jawedjeweller/product/iris-emerald-drop-earrings`, price **`₹62,400`** (MRP `₹69,500`, `10% off`), spec `18KT Yellow Gold · 5.20g · 0.32 ct`.
   - `product-card-prod-mayur-choker`: Title **`Rani Sahiba Heritage Polki Choker`**, link `/jawedjeweller/product/rani-sahiba-heritage-polki-choker`, price **`₹1,35,000`** (MRP `₹1,48,000`, `8% off`), spec `22KT Heritage Gold · 18.40g`.
   - `product-card-prod-roop-bracelet`: Title **`Noor Classic Diamond Tennis Bracelet`**, link `/jawedjeweller/product/noor-classic-diamond-tennis-bracelet`, price **`₹84,500`** (MRP `₹96,000`, `12% off`), spec `18KT Yellow Gold · 7.10g · 1.10 ct`.
2. **Action 1 — `Compare` on `Noor Diamond Eternity Band` + `Rani Sahiba Heritage Polki Choker`:**
   - `localStorage["caratcraft_compare_v1"]` stored: `["prod-r01","prod-n01"]`.
   - Compare modal (`[data-testid="compare-modal"]`) rendered:
     - Column 1: **`Noor Celestial Diamond Band`**, SKU **`JJ-RG-101`**, Price **`₹38,400`** (`MRP ₹42,000`), `3.2 g`, `FG-SI Certified Diamond` (instead of `Noor Diamond Eternity Band`, `JJ-RNG-042`, `₹73,619`).
     - Column 2: **`Rani Sahiba Heritage Polki Choker`**, SKU **`JJ-NK-301`**, Price **`₹2,45,000`** (`MRP ₹2,75,000`), `32.5 g`, `Pearl` (instead of `₹1,35,000`, `MRP ₹1,48,000`, `18.40g`).
3. **Action 2 — `Add to Cart` on `Noor Diamond Eternity Band` (`btn-add-to-cart-prod-noor-band`):**
   - `localStorage["caratcraft_cart_v1"]` created item: `productId: "prod-r01"`, `productSlug: "noor-celestial-diamond-band"`, `sku: "JJ-RG-101-18KY-FGSI"`, `variantId: "var-yg-18k-fgsi"`, `title: "Noor Celestial Diamond Band"`, `configuration: {"metal":"Yellow Gold","purity":"18 KT","diamondQuality":"FG-SI","ringSize":12}`, `unitPriceSnapshot: 47460`, `retailPriceSnapshot: 42000`.
   - Mini-Cart Drawer displayed: `Noor Celestial Diamond Band`, `SKU: JJ-RG-101-18KY-FGSI`, `Size 12`, line price **`₹47,460`**, Subtotal **`₹47,460`**, Simulated GST (3%) **`₹1,424`**, Estimated Total **`₹48,884`**.
4. **Action 3 — `Add to Cart` on `Rani Sahiba Heritage Polki Choker` (`btn-add-to-cart-prod-mayur-choker`):**
   - `localStorage["caratcraft_cart_v1"]` created item: `productId: "prod-n01"`, `productSlug: "rani-sahiba-heritage-polki-choker"`, `sku: "JJ-NK-301-DEF"`, `variantId: "var-prod-n01-default"`, `unitPriceSnapshot: 323700`, `retailPriceSnapshot: 275000`.
   - Mini-Cart Drawer displayed: Subtotal **`₹3,23,700`**, Simulated GST (3%) **`₹9,711`**, Estimated Total **`₹3,33,411`** (card showed `₹1,35,000`, catalogue showed `₹2,45,000`, and unit price `₹3,23,700` exceeded `retailPriceSnapshot` `₹2,75,000`).

---

## 3. DEF-003 Reproduction Evidence (Live `https://lab.jawed.co.in/jawedjeweller/`)

Executed via Playwright (`1440×900`, clean storage per product) across Catalogue → Quick Customisation → Wishlist → PDP → Bag:

### 3.1 `Noor Celestial Diamond Band` (`prod-r01`)
1. **Catalogue (`/catalogue/rings`):** Displays `Noor Celestial Diamond Band`, `18 KT Yellow Gold • FG-SI Diamond`, selling price **`₹38,400`**, retail price **`₹42,000`**.
2. **Quick Customisation Modal (`add-to-bag-prod-r01`):**
   - Displays `SKU: JJ-RG-101-18KY-FGSI`, Diamond options `FG-SI` (checked), `GH-VS`, `VVS`.
   - At default/Size 12: displays **`₹47,460`** (retail `₹42,000` hidden because `42000 > 47460` is false).
   - Switching to Size 14 changes displayed price to **`₹48,539`** (`+0.13g` gold + making).
   - Adding Size 12 to Bag produces `unitPriceSnapshot: 47460`, Mini-Cart subtotal **`₹47,460`**, GST **`₹1,424`**, Total **`₹48,884`**.
3. **Wishlist (`/wishlist`):** Saving from Catalogue card stores `basePrice: 38400`, renders **`₹38,400`** (`₹42,000` strike-through). Clicking `Add to Bag` opens Quick Customisation showing **`₹47,460`**; confirming Size 12 adds to Bag at **`₹47,460`** (`₹48,884` incl. GST).
4. **PDP (`/product/noor-celestial-diamond-band`):**
   - Header displays `SKU: JJ-RG-101`; Price section displays **`₹48,884`** (no MRP strike-through because `42000 < 48884`).
   - Price Breakup: Metal `3.2g @ ₹7,500/g (75%) = ₹24,000` + Diamonds `₹20,900` + Net Making `₹2,560` = Subtotal **`₹47,460`** + 3% GST **`₹1,424`** = Total **`₹48,884`**.
   - Selecting `VVS` updates PDP selling price to **`₹60,214`** (MRP hidden since `53500 < 60214`).
   - Adding default Size 12 to Bag produces `/bag` line item **`₹47,460`**, Subtotal **`₹47,460`**, Promotional Savings omitted (`42000 < 47460`), GST **`₹1,424`**, Estimated Total **`₹48,884`**.

### 3.2 `Noor Solitaire Stud Earrings` (`prod-e01`)
1. **Catalogue (`/catalogue/earrings`):** Displays `Noor Solitaire Stud Earrings`, **`18 KT Yellow Gold • VVS-EF Diamond`**, price **`₹48,500`**, retail price **`₹54,000`**.
2. **Quick Customisation Modal (`add-to-bag-prod-e01`):**
   - Displays `SKU: JJ-ER-201-DEF`, price **`₹36,430`** (`₹54,000` strike-through).
   - Diamond Quality options rendered: **`FG-SI` (selected)** and **`GH-VS`**. **`VVS-EF` is absent.**
   - Selecting `GH-VS` keeps price at **`₹36,430`** and **disables** `Add to Bag` (`disabled: true`) because only 1 fallback variant (`FG-SI`) exists.
   - Adding default `FG-SI` to Bag stores `configuration.diamondQuality: "FG-SI"`, `unitPriceSnapshot: 36430`, Mini-Cart Subtotal **`₹36,430`**, GST **`₹1,093`**, Total **`₹37,523`**.
3. **Wishlist (`/wishlist`):** Saving from Catalogue displays **`₹48,500`** (`₹54,000` strike-through). Clicking `Add to Bag` transfers directly (no modal because `isRing: false`) into Bag with **`FG-SI Diamond`** at **`₹36,430`** (`₹37,523` incl. GST).
4. **PDP (`/product/noor-solitaire-stud-earrings`):**
   - Header displays `SKU: JJ-ER-201`; Price section displays **`₹37,523`** (`₹54,000` strike-through).
   - Price Breakup: Metal `2.1g @ ₹7,500/g = ₹15,750` + Diamonds `₹19,000` + Net Making `₹1,680` = Subtotal **`₹36,430`** + 3% GST **`₹1,093`** = Total **`₹37,523`**.
   - Diamond Quality shows **`FG-SI` (selected)** and `GH-VS` (no `VVS-EF`). Selecting `GH-VS` triggers `unsupported-variant-alert`, keeps selling price **`₹37,523`**, and disables `Add to Bag`. `14 KT` purity button is disabled.
   - Adding default to Bag produces `/bag` line item `FG-SI Diamond`, **`₹36,430`**, Savings `−₹17,570`, GST **`₹1,093`**, Estimated Total **`₹37,523`**.

### 3.3 `Rani Sahiba Heritage Polki Ring` (`prod-r02`)
1. **Catalogue (`/catalogue/rings`):** Displays `Rani Sahiba Heritage Polki Ring`, `22 KT Yellow Gold • Diamond`, price **`₹76,500`**, retail price **`₹85,000`**.
2. **Quick Customisation Modal (`add-to-bag-prod-r02`):**
   - Displays `SKU: JJ-RG-102-DEF`, no Diamond Quality selector (`diamondBtns: []`), Size 12 price **`₹73,704`** (`₹85,000` strike-through), Size 14 price **`₹74,999`**.
   - Adding Size 12 to Bag produces `unitPriceSnapshot: 73704`, Mini-Cart Subtotal **`₹73,704`**, GST **`₹2,211`**, Total **`₹75,915`**.
3. **Wishlist (`/wishlist`):** Saving from Catalogue displays **`₹76,500`** (`₹85,000` strike-through). Clicking `Add to Bag` opens Quick Customisation showing **`₹73,704`**; confirming Size 12 adds to Bag at **`₹73,704`** (`₹75,915` incl. GST).
4. **PDP (`/product/rani-sahiba-heritage-polki-ring`):**
   - Header displays `SKU: JJ-RG-102`; Price section displays **`₹75,915`** (`₹85,000` strike-through).
   - Price Breakup: Metal `7.4g @ ₹9,160/g (91.67%) = ₹67,784` + Net Making `₹5,920` (`diamondValue = 0`, `gemstoneValue = 0`) = Subtotal **`₹73,704`** + 3% GST **`₹2,211`** = Total **`₹75,915`**.
   - `18 KT` purity button is disabled in UI, but loading `?metal=rose-gold&purity=18kt` renders `unsupported-variant-alert`, disables `Add to Bag`, and **still renders `22 KT` `91.67%` @ `₹9,160/g` (`₹75,915`)** in `PriceBreakdown` via `variants[0]` fallback while `Technical Product Specifications` remains static (`Yellow Gold`, `22 KT`, `7.4 g`).
   - Adding default Size 12 to Bag produces `/bag` line item **`₹73,704`** (`₹85,000` strike-through), Savings `−₹11,296`, GST **`₹2,211`**, Estimated Total **`₹75,915`**.

---

## 4. Product Identity & Pricing Comparison Tables

### 4.1 DEF-002 Homepage Featured Products vs Linked Catalogue & Bag Records

| Homepage Card (`app/data/homepage.ts`) | Homepage Displayed Identity & Price | Linked `catalogueProductId` | Catalogue Identity & Price (`app/data/catalogue.ts`) | Compare Modal Result | Bag Result on Homepage `Add to Cart` |
|---|---|---|---|---|---|
| `prod-noor-band` | **Noor Diamond Eternity Band**, `JJ-RNG-042`, `18KT YG`, `4.32g`, `0.35 ct (VVS-VS)`, **`₹73,619`** (MRP `₹79,500`), link `/poc/product` | `prod-r01` | **Noor Celestial Diamond Band**, `JJ-RG-101`, `18 KT YG`, `3.2g`, `FG-SI`, **`₹38,400`** (MRP `₹42,000`) | **Noor Celestial Diamond Band**, `JJ-RG-101`, **`₹38,400`** | **Noor Celestial Diamond Band**, `JJ-RG-101-18KY-FGSI`, Size 12, **`₹47,460`** (`₹48,884` incl. GST) |
| `prod-gulmohar-earrings` | **Iris Emerald Drop Earrings**, `JJ-ER-203`, `18KT YG`, `5.20g`, `0.32 ct`, **`₹62,400`** (MRP `₹69,500`) | `prod-e03` | **Iris Emerald Drop Earrings**, `JJ-ER-203`, `18 KT Rose Gold`, `4.8g`, `FG-SI`, **`₹64,000`** (MRP `₹71,000`) | Catalogue `prod-e03` (`₹64,000`, `Rose Gold`) | Catalogue `prod-e03` fallback calculation |
| `prod-mayur-choker` | **Rani Sahiba Heritage Polki Choker**, `JJ-NK-301`, `22KT Heritage`, `18.40g`, **`₹1,35,000`** (MRP `₹1,48,000`) | `prod-n01` | **Rani Sahiba Heritage Polki Choker**, `JJ-NK-301`, `22 KT YG`, `32.5g`, `Pearl`, **`₹2,45,000`** (MRP `₹2,75,000`) | **Rani Sahiba Heritage Polki Choker**, `JJ-NK-301`, **`₹2,45,000`** | **Rani Sahiba Heritage Polki Choker**, `JJ-NK-301-DEF`, **`₹3,23,700`** (`₹3,33,411` incl. GST) |
| `prod-roop-bracelet` | **Noor Classic Diamond Tennis Bracelet**, `JJ-BR-401`, `18KT YG`, `7.10g`, `1.10 ct`, **`₹84,500`** (MRP `₹96,000`) | `prod-b01` | **Noor Classic Diamond Tennis Bracelet**, `JJ-BR-401`, `18 KT White Gold`, `9.8g`, `VVS-EF`, **`₹1,45,000`** (MRP `₹1,65,000`) | Catalogue `prod-b01` (`₹1,45,000`, `White Gold`) | Catalogue `prod-b01` fallback calculation |

*(Note: `FEATURED_PRODUCTS_BESTSELLERS` in `app/data/homepage.ts:313–375` exhibits the same pattern on `prod-aarya-solitaire` `₹1,12,500` vs `prod-s01` `₹1,75,000`, `prod-chandrakor-jhumka` `₹52,500` vs `prod-e06` `₹89,000`, and `prod-kada-heritage` `₹1,42,000` vs `prod-bg01` `₹1,82,000`. Separately, `HomeHero.tsx:21–70` also hardcodes diverging showcase prices such as `₹42,500` for `Noor Celestial Diamond Band` and `₹3,85,000` for `Rani Sahiba Heritage Polki Choker`.)*

### 4.2 DEF-003 Target Products End-to-End Comparison (Default Configuration)

| Attribute / Stage | 1. Noor Celestial Diamond Band | 2. Noor Solitaire Stud Earrings | 3. Rani Sahiba Heritage Polki Ring |
|---|---|---|---|
| **Canonical Product ID** | `prod-r01` | `prod-e01` *(collides with `noor-cascade-diamond-earrings` in `DETAILED_PRODUCTS`)* | `prod-r02` |
| **SKU (Base → Variant)** | `JJ-RG-101` → `JJ-RG-101-18KY-FGSI` | `JJ-ER-201` → `JJ-ER-201-DEF` | `JJ-RG-102` → `JJ-RG-102-DEF` |
| **Product Name** | `Noor Celestial Diamond Band` *(Homepage card: `Noor Diamond Eternity Band`)* | `Noor Solitaire Stud Earrings` *(`DETAILED_PRODUCTS` `prod-e01`: `Noor Cascade Diamond Earrings`)* | `Rani Sahiba Heritage Polki Ring` |
| **Metal & Purity** | `Yellow Gold`, `18 KT` | `Yellow Gold`, `18 KT` | `Yellow Gold`, `22 KT` |
| **Diamond Grade (Catalogue vs Modal/PDP/Bag)** | `FG-SI` → `FG-SI` (consistent) | **`VVS-EF` (Catalogue) → `FG-SI` (Modal / PDP / Bag)** | `undefined` (Catalogue `gemstone: "Diamond"`, no diamond selector) |
| **Available Variants (`product-detail.ts`)** | 7 variants (`YG` 18K FG-SI/GH-VS/VVS, `YG` 14K FG-SI, `RG` 18K/14K FG-SI, `WG` 18K FG-SI) | 1 fallback variant (`JJ-ER-201-DEF`, `18 KT YG`, `FG-SI`, `0.2 ct`) | 1 fallback variant (`JJ-RG-102-DEF`, `22 KT YG`, no diamond/gemstone price) |
| **Static Base / MRP Price (`catalogue.ts`)** | `₹38,400` / MRP `₹42,000` | `₹48,500` / MRP `₹54,000` | `₹76,500` / MRP `₹85,000` |
| **Variant-Adjusted Price (`calculatePriceBreakup`)** | Size 12: `₹47,460` subtotal (`₹48,884` incl. GST); Size 14: `₹48,539` subtotal; `VVS` Size 12: `₹60,214` incl. GST | `₹36,430` subtotal (`₹37,523` incl. GST) | Size 12: `₹73,704` subtotal (`₹75,915` incl. GST); Size 14: `₹74,999` subtotal |
| **Homepage Card Price** | `₹73,619` (`prod-noor-band`) | N/A | N/A |
| **Catalogue Card Price** | **`₹38,400`** | **`₹48,500`** | **`₹76,500`** |
| **Quick Customisation Price** | **`₹47,460`** (pre-GST, Size 12) | **`₹36,430`** (pre-GST) | **`₹73,704`** (pre-GST, Size 12) |
| **PDP Displayed Price** | **`₹48,884`** (incl. 3% GST, Size 12) | **`₹37,523`** (incl. 3% GST) | **`₹75,915`** (incl. 3% GST, Size 12) |
| **Wishlist Card Price** | **`₹38,400`** (`catalogue.ts` `price`) | **`₹48,500`** (`catalogue.ts` `price`) | **`₹76,500`** (`catalogue.ts` `price`) |
| **Price Passed to `addToCart` (`unitPriceSnapshot`)** | **`47460`** (pre-GST subtotal) | **`36430`** (pre-GST subtotal) | **`73704`** (pre-GST subtotal) |
| **Bag / Mini-Cart Line Price & Order Total** | Line **`₹47,460`** + GST `₹1,424` = **`₹48,884`** | Line **`₹36,430`** + GST `₹1,093` = **`₹37,523`** | Line **`₹73,704`** + GST `₹2,211` = **`₹75,915`** |

---

## 5. Complete Data-Flow Diagram

```mermaid
flowchart TD
    HPData["app/data/homepage.ts<br/>FEATURED_PRODUCTS_*<br/>(Custom display names, SKUs, prices)"]
    CatData["app/data/catalogue.ts<br/>SYNTHETIC_CATALOGUE_PRODUCTS (45 items)<br/>(Static price, diamondSpec, weightGrams)"]
    PDPData["app/data/product-detail.ts<br/>DETAILED_PRODUCTS (6 items, 5 ID collisions)<br/>+ getProductDetailBySlug fallback generator"]
    Pricing["app/utils/product-pricing.ts<br/>calculatePriceBreakup(variant, ringSize, gemstoneValue=0)<br/>(Ignores variant.basePrice & catalogue.price)"]

    HPData -->|"Display fields (name, sku, price, href)"| HPUI["FeaturedProducts.tsx<br/>Renders card & Quick View"]
    CatData -->|"Lookup by catalogueProductId"| HPUI
    HPUI -->|"Compare / Wishlist / Add to Cart<br/>passes CatData object"| Compare["CompareContext & Drawer<br/>Displays CatData.price & sku"]

    CatData -->|"Renders CatData.price & diamondSpec"| CatUI["CatalogueRoute & ProductCard<br/>toggleWishlist(product) (no config)"]
    CatData -->|"Add to Bag passes CatalogueProduct"| QCModal["QuickConfigModal<br/>Reads getProductDetailBySlug(slug)"]
    PDPData --> QCModal
    QCModal --> Pricing
    QCModal -->|"Displays & passes breakup.subtotal (pre-GST)"| CartCtx["CartContext (caratcraft_cart_v1)"]

    CatData -->|"Fallback if slug not in DETAILED_PRODUCTS<br/>(forces FG-SI / 0.2ct / 1 variant)"| PDPData
    PDPData --> PDPRoute["ProductDetailPage (/product/:slug)"]
    PDPRoute --> Pricing
    PDPRoute -->|"Displays breakup.totalPrice (incl. 3% GST)"| PDPUI["ProductPrice & StickyMobileBar"]
    PDPRoute -->|"Passes breakup.subtotal (pre-GST)"| CartCtx

    CatUI --> WishlistCtx["WishlistContext (caratcraft_wishlist_v1)"]
    PDPRoute -->|"toggleWishlist(product, preferredConfig)"| WishlistCtx
    WishlistCtx --> WishlistUI["WishlistRoute (/wishlist)<br/>Displays CatData.price (ignores preferredConfig)"]
    WishlistUI -->|"isRing ? QuickConfigModal : direct addToCart<br/>(passes breakup.subtotal)"| CartCtx

    CartCtx -->|"evaluateCanonicalItem -> breakup.subtotal<br/>+ 3% GST in deriveCartSummary"| BagUI["MiniCartDrawer & /bag<br/>Displays pre-GST line & GST-inclusive total"]
```

---

## 6. Root Causes with Exact File Paths and Line References

### 6.1 DEF-002 Root Causes
1. **Split Display vs Action Identity in `FeaturedProducts.tsx`:**
   - `app/data/homepage.ts:248–375` defines hardcoded display attributes (`id`, `sku`, `name`, `metalPurity`, `grossWeight`, `diamondWeight`, `mrp`, `demonstrationPrice`, `href`) that do not match the linked `SYNTHETIC_CATALOGUE_PRODUCTS` record referenced by `catalogueProductId` (e.g., `prod-noor-band` -> `catalogueProductId: "prod-r01"`, `prod-mayur-choker` -> `catalogueProductId: "prod-n01"`).
   - `app/components/home/FeaturedProducts.tsx:98–122` (`mapFeaturedToCardModel`) merges `featured.*` for card/Quick View display with `match` (`resolveCatalogueProduct`, lines `71–96`) for `wishlistId`, `imageSrc`, and `catalogueProduct`.
   - `handleAddToCart` (`316–333`), `handleToggleFavorite` (`335–349`), and `handleToggleCompare` (`351–358`) all pass `item.catalogueProduct` (`match`), discarding the card's displayed `name`, `sku`, `href`, and `demonstrationPrice`.
   - `CompareProvider` (`app/context/compare-context.tsx:78, 87`) and `ProductCompareDrawer` (`app/components/compare/ProductCompareDrawer.tsx:48, 194`) subsequently read and display `SYNTHETIC_CATALOGUE_PRODUCTS` directly by `id`.

### 6.2 DEF-003 Root Causes
1. **Disconnected Price Sources & Ignored `price` / `basePrice`:**
   - `CatalogueProduct.price` (`app/data/catalogue.ts`) and `ProductVariantOption.basePrice` (`app/data/product-detail.ts`) are arbitrary static figures.
   - `calculatePriceBreakup()` (`app/utils/product-pricing.ts:93–151`) computes `subtotal` solely from `adjustedGoldWeight * ratePerGram + diamondCaratWeight * diamondRate + gemstoneValue + makingChargesNet`, **completely ignoring** `CatalogueProduct.price` and `variant.basePrice`, and defaulting `gemstoneValue` to `0` (`line 96`, never supplied by any caller).
   - Consequently, even default configurations diverge from catalogue/MRP figures (`prod-r01`: `₹38,400` vs `₹47,460`, exceeding MRP `₹42,000`; `prod-n01`: `₹2,45,000` vs `₹3,23,700`, exceeding MRP `₹2,75,000`; `prod-r02`: `₹76,500` vs `₹73,704` because `gemstoneValue` is `0`).
2. **Inconsistent Tax Basis Across Screens (Pre-GST vs GST-Inclusive):**
   - Catalogue (`app/components/catalogue/product-card.tsx:36–48, 113–133`), Compare (`app/components/compare/ProductCompareDrawer.tsx:48`), and Wishlist (`app/routes/wishlist.tsx:60, 390`) display static `CatalogueProduct.price`.
   - `QuickConfigModal` (`app/components/catalogue/quick-config-modal.tsx:111, 175, 243`) and Bag line items (`app/context/cart-context.tsx:73, 270`, `app/components/cart/cart-line-item.tsx:58, 194`) display/use **`priceBreakup.subtotal` (pre-GST)**.
   - PDP (`app/routes/product.tsx:131, 407, 465`, `app/components/pdp/product-price.tsx:41`, `app/components/pdp/sticky-mobile-purchase-bar.tsx:36`) displays **`priceBreakup.totalPrice` (inclusive of 3% GST)** without indicating in Catalogue/Quick Config why the number changes across screens.
3. **Destructive Fallback Generator in `getProductDetailBySlug` (`app/data/product-detail.ts:784–847`):**
   - For the 39 catalogue products not in `DETAILED_PRODUCTS` (including `prod-e01` and `prod-r02`):
     - Line `804`: Hardcodes `defaultDiamondQuality: catalogProduct.diamondSpec ? "FG-SI" : undefined`, overwriting `"VVS-EF"` on `prod-e01` (`Noor Solitaire Stud Earrings`).
     - Line `808`: Hardcodes `supportedDiamondQualities: catalogProduct.diamondSpec ? ["FG-SI", "GH-VS"] : undefined` (omitting `VVS` / `VVS-EF`, and `DiamondQuality` type in `app/types/product-detail.ts:12` is `"FG-SI" | "GH-VS" | "VVS"`, which does not match catalogue's `"VVS-EF"` string).
     - Lines `810–827`: Generates only **1** `variants` item (`FG-SI`, hardcoded `diamondCaratWeight: 0.2`, `metal: catalogProduct.metal`, `purity: catalogProduct.purity`), while advertising multiple `supportedMetals` (`lines 793, 806`) and `supportedPurities` (`lines 794–795, 807`).
4. **Silent `variants[0]` Fallback on Unmatched Variants:**
   - `QuickConfigModal` (`app/components/catalogue/quick-config-modal.tsx:89–98`), `ProductDetailPage` (`app/routes/product.tsx:246–257`), and `CartContext` (`app/context/cart-context.tsx:54–61, 256–263`) all resolve `detail.variants.find(...) || detail.variants[0]`. When a combination has no matching variant (e.g., `?metal=rose-gold&purity=18kt` on `prod-r02`, or `GH-VS` on `prod-e01`), `PriceBreakdown` silently prices `variants[0]` (`22 KT` / `FG-SI`). Meanwhile `ProductSpecifications` (`app/routes/product.tsx:385–388`) renders static `product.specifications` that never update with variant selection.
5. **Duplicate ID / SKU Collisions Between `catalogue.ts` and `DETAILED_PRODUCTS`:**
   - 5 of the 6 entries in `DETAILED_PRODUCTS` (`app/data/product-detail.ts:259–777`) share `id` and `sku` with completely different products in `SYNTHETIC_CATALOGUE_PRODUCTS`: `prod-r06`, `prod-s01`, `prod-e01`, `prod-n01`, and `prod-b01`.
   - `WishlistRoute.resolveCanonical` (`app/routes/wishlist.tsx:54–56`) matches by `p.id === item.productId || p.slug === item.productSlug`, so saving `noor-cascade-diamond-earrings` (`id: "prod-e01"`) from PDP resolves to `noor-solitaire-stud-earrings` in Wishlist, and `WishlistRoute` always displays `canonical.price` rather than `preferredConfiguration`'s price.
6. **Note on `ProductDetail.isRing`:**
   - `isRing` (`app/data/product-detail.ts:85, 792`) works as designed to require `ringSize` on rings (`rings` / `solitaires`) and skip `ringSize` on non-rings; its only indirect effect on DEF-003 is that `WishlistRoute` (`app/routes/wishlist.tsx:126–140`) routes unsized rings through `QuickConfigModal` (showing `₹47,460` / `₹73,704`) whereas non-rings (`prod-e01`) transfer directly into Bag without showing the price drop from `₹48,500` to `₹36,430` first.

---

## 7. Shared Root Causes

DEF-002 and DEF-003 share the same structural root cause: **fragmented, non-authoritative product definitions across `homepage.ts`, `catalogue.ts`, `product-detail.ts`, and `HomeHero.tsx` combined with runtime price recalculation (`calculatePriceBreakup`) that is decoupled from stored `price` / `retailPrice` fields**.

---

## 8. Confirmed Findings vs Hypotheses

- **Confirmed (Code + Live Reproduction):** All identity mismatches, SKU/slug collisions, hardcoded `FG-SI`/`0.2 ct` fallbacks, `calculatePriceBreakup` ignoring `price`/`basePrice`, pre-GST vs GST-inclusive display split, `variants[0]` fallback behavior, and exact live INR amounts reported in Sections 2–6.
- **Confirmed (Code Inspection, Not Separately Clicked Live):** `FEATURED_PRODUCTS_BESTSELLERS` mismatches (`prod-aarya-solitaire`, `prod-chandrakor-jhumka`, `prod-kada-heritage`) and `HomeHero.tsx` `STUDIO_SHOWCASE_PIECES` hardcoded prices/broken slugs.
- **Hypothesis (Author Intent):** `DETAILED_PRODUCTS` (`prod-r06`, `prod-s01`, `prod-e01`, `prod-n01`, `prod-b01`) appears to have been authored during Phase 6.4 before `SYNTHETIC_CATALOGUE_PRODUCTS` (`app/data/catalogue.ts`) was expanded or renamed, leaving IDs aligned with earlier drafts while slugs/titles diverged. Likewise, `FEATURED_PRODUCTS_LATEST` appears to have been authored in Phase 6.2 with bespoke copy/POC pricing before Phase 6.3/6.5 wired `catalogueProductId` to `SYNTHETIC_CATALOGUE_PRODUCTS`.

---

## 9. Recommended Bounded Implementation Scope

To fix DEF-002 and DEF-003 with minimal risk and clear ownership:

1. **Establish One Canonical Product & Pricing Source (`catalogue.ts` + `product-detail.ts` + `product-pricing.ts`):**
   - Reconcile the 5 colliding IDs/SKUs in `DETAILED_PRODUCTS` so every `id`, `slug`, `sku`, `title`, and default `metal`/`purity`/`diamondSpec` matches `SYNTHETIC_CATALOGUE_PRODUCTS` (or derive flagship `DETAILED_PRODUCTS` from `SYNTHETIC_CATALOGUE_PRODUCTS` records).
   - Ensure `calculatePriceBreakup()` and `SYNTHETIC_CATALOGUE_PRODUCTS[].price` / `retailPrice` agree for every product's default configuration (either compute canonical catalogue `price` from the pricing model—including gemstone/polki value or calibrated weights—or ensure `getProductDetailBySlug` generates variants whose default configuration produces the catalogue's canonical price, with `retailPrice > subtotal` / `totalPrice`).
   - Align `DiamondQuality` / `diamondSpec` (`"VVS-EF"` / `"VVS"`) in `getProductDetailBySlug()` fallback so `prod-e01` and all other `VVS-EF` products preserve their advertised diamond grade and generate valid variants for each supported metal/purity/diamond option (or restrict `supportedMetals`/`supportedPurities`/`supportedDiamondQualities` to actually defined variants).
2. **Unify Homepage Featured Products (`app/data/homepage.ts` + `FeaturedProducts.tsx`):**
   - Derive `FEATURED_PRODUCTS_LATEST` and `FEATURED_PRODUCTS_BESTSELLERS` display fields (title, SKU, metal/purity, weight, diamond spec, MRP, selling price, `href`) directly from their linked `SYNTHETIC_CATALOGUE_PRODUCTS` entry (or remove/re-map `prod-noor-band`'s `catalogueProductId` / `/poc/product` mismatch so card display, Compare, Wishlist, and Add to Cart bind to the exact same product and price).
3. **Standardise Price Presentation Labels Across Storefront:**
   - Ensure Catalogue, Wishlist, Quick Customisation, PDP, and Bag clearly and consistently distinguish pre-GST vs GST-inclusive price (e.g., display pre-GST subtotal consistently with GST breakdown on PDP/Bag, or display GST-inclusive selling price consistently with clear labels), and compute Wishlist card price from `preferredConfiguration` when present.
4. **Guard `variants[0]` Fallback & Dynamic Specs:**
   - When `currentVariantExists` is false, avoid showing `variants[0]`'s conflicting rate in `PriceBreakdown` (show an unavailable state instead), and derive `ProductSpecifications` metal/purity/weight/diamond attributes dynamically from `activeVariant` and `selection`.

---

## 10. Regression Tests Required After Correction

1. **DEF-002 Homepage Parity Test:** For every card across `Latest Creations`, `Top Rated`, and `Timeless Bestsellers`, assert that `Compare`, `Quick View`, `Wishlist`, and `Add to Cart` produce the exact same `productId`, `title`, `sku`, and consistent pricing as the displayed card.
2. **DEF-003 End-to-End Consistency Test:** Trace `noor-celestial-diamond-band`, `noor-solitaire-stud-earrings`, `rani-sahiba-heritage-polki-ring`, and `rani-sahiba-heritage-polki-choker` across Catalogue → Quick Customisation → PDP → Wishlist → Bag, asserting:
   - Displayed diamond grade (`VVS-EF` / `VVS`, `FG-SI`, etc.) matches across all stages.
   - Unit price (pre-GST) and total price (with 3% GST) match deterministically across Catalogue, Quick Customisation, PDP, Wishlist, Mini-Cart, and `/bag`.
   - `retailPrice > canonicalUnitPrice` when a discount/MRP strike-through is shown.
   - Selecting any advertised variant option does not silently fall back to `variants[0]` rates.
3. **ID/Slug Collision Integrity Unit/Playwright Check:** Assert that every entry in `DETAILED_PRODUCTS` matches `SYNTHETIC_CATALOGUE_PRODUCTS` on `id`, `slug`, `sku`, and `title` (no cross-product ID reuse).

---

## 11. Risks and Files Likely to Be Affected

- **Risks:**
  - Existing Playwright tests in `tests/catalogue.spec.ts`, `tests/product-detail.spec.ts`, `tests/homepage.spec.ts`, `tests/wishlist-ui.spec.ts`, and `tests/cart-ui.spec.ts` may assert legacy hardcoded prices (e.g., `₹38,400`, `₹48,884`, `₹73,619`) or `/poc/product` links and will need coordinated updates once canonical pricing/mapping is unified.
  - Changing `prod-r01`/`prod-n01` pricing or removing `/poc/product` from `prod-noor-band` could break `tests/poc.spec.ts` if POC expectations aren't preserved.
  - Existing browser `localStorage` (`caratcraft_cart_v1`, `caratcraft_wishlist_v1`) items created before a fix may show `priceChangeStatus` alerts (`Price revised...`) unless schema/handling is reviewed.
- **Files Likely to Be Affected:**
  - `app/data/homepage.ts`, `app/components/home/FeaturedProducts.tsx` (and `app/components/home/HomeHero.tsx` if showcase pricing is aligned)
  - `app/data/catalogue.ts`, `app/data/product-detail.ts`, `app/utils/product-pricing.ts`, `app/types/product-detail.ts`
  - `app/components/catalogue/quick-config-modal.tsx`, `app/routes/product.tsx`, `app/components/pdp/product-specifications.tsx`
  - `app/routes/wishlist.tsx`, `app/context/cart-context.tsx`
  - Targeted tests under `tests/` (`homepage.spec.ts`, `catalogue.spec.ts`, `product-detail.spec.ts`, `wishlist-ui.spec.ts`, `cart-ui.spec.ts`).

---

## 12. Statement on Code Integrity

**No application source code, tests, dependencies, Wrangler/Vite configurations, or existing tracked documentation files were modified during this investigation.** No Git staging, committing, pushing, merging, or deployment occurred.
