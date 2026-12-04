# CaratCraft — DEF-003 Stage 2 Independent Review Bundle

## 1. Repository and Commit Identity

- **Repository Root:** `C:\Users\user\Projects\caratcraft`
- **Branch:** `fix/phase-7-1-product-consistency`
- **Commit SHA:** `a8aa28228bc174d4d9674bfcb9cc58a8e5192ba8` (`a8aa282`)
- **Parent Commit SHA:** `1e5f5e3c038f8815360cb2dc7567c3bf5fa2611d`
- **Commit Message:** `feat(catalogue): enforce canonical product and variant pricing`
- **Committed Files Count:** `27` files (`2537 insertions(+), 760 deletions(-)`)

### Commit Header & Diffstat

~~~~~~text
commit a8aa28228bc174d4d9674bfcb9cc58a8e5192ba8
Author:     jawedimtiaz <77162545+jawedimtiaz@users.noreply.github.com>
AuthorDate: Thu Dec 3 21:14:59 2026 +0530
Commit:     jawedimtiaz <77162545+jawedimtiaz@users.noreply.github.com>
CommitDate: Thu Dec 3 21:14:59 2026 +0530

    feat(catalogue): enforce canonical product and variant pricing

 CHANGELOG.md                                       |  18 +
 app/components/catalogue/quick-config-modal.tsx    | 135 ++--
 app/components/compare/ProductCompareDrawer.tsx    |  89 ++-
 app/components/home/FeaturedProducts.tsx           | 113 ++--
 app/components/home/MyOrdersSection.tsx            | 136 ++--
 .../pdp/demonstration-feedback-modal.tsx           |  10 +-
 app/components/pdp/diamond-quality-selector.tsx    |   9 +-
 app/components/pdp/price-breakdown.tsx             | 232 ++++---
 app/components/pdp/product-configurator.tsx        | 101 ++-
 app/components/pdp/product-price.tsx               |  89 ++-
 app/components/pdp/sticky-mobile-purchase-bar.tsx  |  39 +-
 app/context/cart-context.tsx                       | 142 ++--
 app/context/wishlist-context.tsx                   |  84 ++-
 app/data/product-detail.ts                         | 297 +++++---
 app/routes/orders.tsx                              |  76 ++-
 app/routes/product.tsx                             | 178 +++--
 app/routes/wishlist.tsx                            | 254 +++++--
 app/types/product-detail.ts                        |  53 +-
 app/utils/product-pricing.ts                       | 155 ++++-
 app/utils/product-url-state.ts                     | 247 ++++++-
 docs/IMPLEMENTATION_TRACKER.md                     |   2 +
 tests/cart-state.spec.ts                           |  72 +-
 tests/cart-ui.spec.ts                              |   3 +-
 tests/catalogue.spec.ts                            |   1 +
 tests/product-detail.spec.ts                       |   7 +
 tests/product-identity-and-variants.spec.ts        | 753 +++++++++++++++++++++
 tests/wishlist-state.spec.ts                       |   2 +-
 27 files changed, 2537 insertions(+), 760 deletions(-)
~~~~~~

## 2. Full Committed Diff (`git show --format=fuller --find-renames a8aa282`)

~~~~~~diff
commit a8aa28228bc174d4d9674bfcb9cc58a8e5192ba8
Author:     jawedimtiaz <77162545+jawedimtiaz@users.noreply.github.com>
AuthorDate: Thu Dec 3 21:14:59 2026 +0530
Commit:     jawedimtiaz <77162545+jawedimtiaz@users.noreply.github.com>
CommitDate: Thu Dec 3 21:14:59 2026 +0530

    feat(catalogue): enforce canonical product and variant pricing

diff --git a/CHANGELOG.md b/CHANGELOG.md
index c9a33b8..fa776c3 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -7,6 +7,24 @@ and this project adheres to strict evidence-based verification before marking ta
 
 ## [Unreleased] - 2026-12-03
 
+### Fixed — Phase 7.1 (DEF-003 Stage 2): Canonical Product Identity, Variant Integrity & Narrow Option B VVS-EF Catalogue Pricing (`fix/phase-7-1-product-consistency`)
+- **Product Identity & Asset Decoupling (`app/types/product-detail.ts`, `app/data/product-detail.ts`)**:
+  - De-collided the five standalone `DETAILED_PRODUCTS` entries from colliding `SYNTHETIC_CATALOGUE_PRODUCTS` IDs/SKUs while preserving all five public slugs: `virasat-fluted-gold-band` (`prod-r17` / `JJ-RG-117`), `noor-cascade-diamond-earrings` (`prod-e09` / `JJ-ER-209`), `rani-sahiba-emerald-choker` (`prod-n09` / `JJ-NK-309`), `noor-tennis-diamond-bracelet` (`prod-b06` / `JJ-BR-406`), and `falak-solitaire-diamond-ring` (`prod-s05` / `JJ-SL-505`), plus updated variant SKUs.
+  - Added explicit `catalogueProductId` and stable `imageAssetKey` fields so changing canonical IDs preserves existing `.webp` gallery assets (`prod-s01`, `prod-n01`, `prod-b01`, `virasat-fluted-gold-band`, `noor-cascade-diamond-earrings`).
+  - Updated `getProductDetailBySlug()` fallback generation to preserve real `metal` (including `Platinum`), `purity`, and distinct `diamondSpec` (`VVS-EF` vs `FG-SI`) without fabricating unsupported metals/purities or exposing synthetic `grossWeightGrams` (`+0.1`), `diamondCaratWeight` (`0.2`), or `diamondPieces` (`20`). Isolated `pricingOnlyCaratFallback` solely for rated non-`VVS-EF` Stage 2 fallback pricing (`@deprecated` for Stage 3 removal).
+- **Distinct Diamond Grades, Strict Variant Resolution & URL State (`app/utils/product-url-state.ts`, `app/components/pdp/diamond-quality-selector.tsx`)**:
+  - Added `"VVS-EF"` to `DiamondQuality`, `DIAMOND_SLUG_MAP`, `DIAMOND_TO_SLUG_MAP`, and `QUALITY_INFO` while preserving `?diamond=vvs` and `data-testid="diamond-quality-vvs"`.
+  - Added shared strict `resolveProductVariant()`, `getAvailableVariantOptions()`, and `parseVariantUrlState()` (no `variants[0]` fallback; unsupported URL params no longer coerce silently to defaults).
+- **Narrow Option B `VVS-EF` Catalogue-Price Adapter (`app/utils/product-pricing.ts`)**:
+  - Typed `SYNTHETIC_DIAMOND_RATES` as `Partial<Record<DiamondQuality, number>>` without adding a `VVS-EF` rate, and removed the silent `₹95,000` diamond fallback in `calculatePriceBreakup()`.
+  - Added `resolveVariantPricing()` with explicit `VariantPricingSource` provenance (`"formula"`, `"catalogue-vvs-ef-default"`, `"unsupported-variant"`, `"price-unavailable"`). Uses `CatalogueProduct.price` (pre-GST, single 3% simulated GST applied downstream) strictly for verified default `VVS-EF` configurations matching canonical `id`/`sku`/`slug`/`metal`/`purity`, while suppressing synthetic MRP, discounts, and fabricated component breakdowns.
+  - **Stage 3 Removal / Reconciliation Requirement:** `pricingOnlyCaratFallback` and the narrow `catalogue-vvs-ef-default` adapter are temporary Stage 2 measures to be superseded by Stage 3's Option A unified pre-GST pricing engine across all catalogue products, variant adjustments, and `retailPrice`/`basePrice` reconciliation.
+- **PDP, Quick Config, Cart & Wishlist Enforcement (`app/routes/product.tsx`, `app/components/pdp/*`, `app/components/catalogue/quick-config-modal.tsx`, `app/context/cart-context.tsx`, `app/context/wishlist-context.tsx`, `app/routes/wishlist.tsx`)**:
+  - Eliminated all `variants[0]` fallbacks across PDP SSR loader/view/MetaTags, `ProductPrice`, `PriceBreakdown`, `StickyMobilePurchaseBar`, `QuickConfigModal`, `CartContext`, and `WishlistRoute`.
+  - Prevented saving unsupported configurations to Wishlist and resolved standalone `DETAILED_PRODUCTS` items accurately on `/wishlist` after ID de-collision.
+- **Focused Tests & Fixture Alignment (`tests/product-identity-and-variants.spec.ts`, `tests/cart-state.spec.ts`, `tests/cart-ui.spec.ts`, `tests/wishlist-state.spec.ts`, `tests/product-detail.spec.ts`)**:
+  - Added 8 dedicated Desktop + Mobile scenarios covering uniqueness of all 50 canonical products & variant SKUs, asset loading, related-product non-exclusion, strict URL/variant/context rejections, and Option B `VVS-EF` single-GST parity; corrected legacy invalid `prod-r01` / `sampleEarring` fixtures.
+
 ### Fixed — Phase 7.1: Self-Hosted Fonts for DEF-001 React Hydration Mismatch (`fix/def-001-self-hosted-fonts`)
 - **Self-Hosted WOFF2 Fonts (`app/assets/fonts/inter/`, `app/assets/fonts/cormorant-garamond/`)**:
   - Vendored SIL OFL-1.1 licensed variable WOFF2 font assets (`latin` and `latin-ext` subsets, normal and italic) for `Inter` (`@fontsource-variable/inter@5.3.0`) and `Cormorant Garamond` (`@fontsource-variable/cormorant-garamond@5.3.0`) alongside their `LICENSE` files under `app/assets/fonts/`.
diff --git a/app/components/catalogue/quick-config-modal.tsx b/app/components/catalogue/quick-config-modal.tsx
index f1630f3..570f8a4 100644
--- a/app/components/catalogue/quick-config-modal.tsx
+++ b/app/components/catalogue/quick-config-modal.tsx
@@ -23,11 +23,16 @@ import type {
   ActiveVariantSelection,
   DiamondQuality,
 } from "~/types/product-detail";
-import { calculatePriceBreakup, formatCurrencyINR } from "~/utils/product-pricing";
+import {
+  formatCurrencyINR,
+  resolveVariantPricing,
+} from "~/utils/product-pricing";
 import {
   DIAMOND_TO_SLUG_MAP,
+  getAvailableVariantOptions,
   METAL_TO_SLUG_MAP,
   PURITY_TO_SLUG_MAP,
+  resolveProductVariant,
 } from "~/utils/product-url-state";
 
 export interface QuickConfigModalProps {
@@ -85,44 +90,25 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
     return null;
   }
 
-  // Active variant matching current selection
-  const activeVariant =
-    detail.variants.find((v) => {
-      const matchMetal = v.metal === selection.metal;
-      const matchPurity = v.purity === selection.purity;
-      const matchDiamond =
-        !selection.diamondQuality ||
-        !v.diamondQuality ||
-        v.diamondQuality === selection.diamondQuality;
-      return matchMetal && matchPurity && matchDiamond;
-    }) || detail.variants[0];
-
-  const currentVariantExists = detail.variants.length === 0 || detail.variants.some((v) => {
-    const matchMetal = v.metal === selection.metal;
-    const matchPurity = v.purity === selection.purity;
-    const matchDiamond =
-      !selection.diamondQuality ||
-      !v.diamondQuality ||
-      v.diamondQuality === selection.diamondQuality;
-    return matchMetal && matchPurity && matchDiamond;
+  // Strict variant resolution (never silently falls back to variants[0])
+  const variantResolution = resolveProductVariant(detail, selection, {
+    requireRingSize: false,
   });
+  const activeVariant = variantResolution.variant;
+  const currentVariantExists = variantResolution.isAvailable;
 
-  // Calculate pricing breakdown
-  const priceBreakup = calculatePriceBreakup(activeVariant, selection.ringSize);
-
-  // Available purities based on currently selected metal
-  const availablePurities = detail.variants.filter((v) => v.metal === selection.metal);
-  const filteredPurities =
-    availablePurities.length > 0
-      ? detail.supportedPurities.filter((p) => availablePurities.some((v) => v.purity === p))
-      : detail.supportedPurities;
+  // Deterministic pricing resolution with explicit provenance
+  const pricing = resolveVariantPricing(detail, activeVariant, selection);
+  const canAddToBag =
+    currentVariantExists && pricing.isPurchasable && pricing.sellingPricePreGst !== null;
+  const isCatalogueVvsEf = pricing.pricingSource === "catalogue-vvs-ef-default";
 
-  // Available metals based on currently selected purity
-  const availableMetals = detail.variants.filter((v) => v.purity === selection.purity);
-  const filteredMetals =
-    availableMetals.length > 0
-      ? detail.supportedMetals.filter((m) => availableMetals.some((v) => v.metal === m))
-      : detail.supportedMetals;
+  // Available axis options backed by real variants
+  const {
+    availableMetals: filteredMetals,
+    availablePurities: filteredPurities,
+    availableDiamondQualities: filteredDiamondQualities,
+  } = getAvailableVariantOptions(detail, selection);
 
   const handleSelectMetal = (metal: MetalType) => {
     const matching = detail.variants.filter((v) => v.metal === metal);
@@ -130,7 +116,16 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
     if (matching.length > 0 && !matching.some((v) => v.purity === selection.purity)) {
       newPurity = matching[0].purity;
     }
-    setSelection({ ...selection, metal, purity: newPurity });
+    const comboMatching = matching.filter((v) => v.purity === newPurity);
+    let newDiamond = selection.diamondQuality;
+    if (
+      comboMatching.length > 0 &&
+      newDiamond &&
+      !comboMatching.some((v) => v.diamondQuality === newDiamond)
+    ) {
+      newDiamond = comboMatching[0].diamondQuality;
+    }
+    setSelection({ ...selection, metal, purity: newPurity, diamondQuality: newDiamond });
     setCartError(null);
   };
 
@@ -140,7 +135,16 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
     if (matching.length > 0 && !matching.some((v) => v.metal === selection.metal)) {
       newMetal = matching[0].metal;
     }
-    setSelection({ ...selection, metal: newMetal, purity });
+    const comboMatching = matching.filter((v) => v.metal === newMetal);
+    let newDiamond = selection.diamondQuality;
+    if (
+      comboMatching.length > 0 &&
+      newDiamond &&
+      !comboMatching.some((v) => v.diamondQuality === newDiamond)
+    ) {
+      newDiamond = comboMatching[0].diamondQuality;
+    }
+    setSelection({ ...selection, metal: newMetal, purity, diamondQuality: newDiamond });
     setCartError(null);
   };
 
@@ -157,6 +161,11 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
 
   // Add to Bag action handler
   const handleAddToBag = () => {
+    if (!canAddToBag || !activeVariant || pricing.sellingPricePreGst === null) {
+      setCartError(pricing.unavailableReason || "Selected configuration is unavailable.");
+      return;
+    }
+
     if (detail.isRing && !selection.ringSize) {
       setHasRingSizeError(true);
       return;
@@ -172,8 +181,8 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
         title: detail.title,
         category: detail.category,
         images: detail.images,
-        price: priceBreakup.subtotal,
-        retailPrice: activeVariant.retailPrice || detail.retailPrice,
+        price: pricing.sellingPricePreGst,
+        retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
         sku: activeVariant.sku || detail.sku,
         isRing: detail.isRing,
       },
@@ -236,17 +245,36 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
               {detail.title}
             </h4>
             <p className="text-[11px] font-mono text-[#64748B]">
-              SKU: {activeVariant.sku || detail.sku}
+              SKU: {activeVariant?.sku || detail.sku}
             </p>
-            <div className="flex items-baseline gap-2 mt-1">
-              <span className="font-bold text-base text-[#064E3B]">
-                {formatCurrencyINR(priceBreakup.subtotal)}
+            <div className="flex items-baseline gap-2 flex-wrap mt-1">
+              <span
+                data-testid="quick-config-price"
+                className={`font-bold text-base ${
+                  canAddToBag ? "text-[#064E3B]" : "text-[#DC2626] text-xs"
+                }`}
+              >
+                {canAddToBag && pricing.sellingPricePreGst !== null
+                  ? formatCurrencyINR(pricing.sellingPricePreGst)
+                  : pricing.priceLabel}
               </span>
-              {activeVariant.retailPrice > priceBreakup.subtotal && (
-                <span className="text-xs text-[#94A3B8] line-through">
-                  {formatCurrencyINR(activeVariant.retailPrice)}
+              {isCatalogueVvsEf && canAddToBag && (
+                <span
+                  data-testid="quick-config-catalogue-price-label"
+                  className="text-[10px] font-semibold text-[#064E3B] bg-[#064E3B]/10 px-1.5 py-0.5 rounded"
+                >
+                  Catalogue Selling Price (Pre-GST)
                 </span>
               )}
+              {canAddToBag &&
+                !isCatalogueVvsEf &&
+                pricing.retailPrice !== null &&
+                pricing.sellingPricePreGst !== null &&
+                pricing.retailPrice > pricing.sellingPricePreGst && (
+                  <span className="text-xs text-[#94A3B8] line-through">
+                    {formatCurrencyINR(pricing.retailPrice)}
+                  </span>
+                )}
             </div>
           </div>
         </div>
@@ -281,6 +309,7 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
                 supportedQualities={detail.supportedDiamondQualities}
                 selectedQuality={selection.diamondQuality}
                 onSelectQuality={handleSelectDiamondQuality}
+                availableQualities={filteredDiamondQualities}
               />
             )}
 
@@ -306,13 +335,15 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
             </div>
           )}
 
-          {/* Unsupported variant alert */}
-          {!currentVariantExists && (
+          {/* Unsupported variant or unavailable pricing alert */}
+          {!canAddToBag && (
             <div
               role="alert"
+              data-testid="quick-config-unsupported-alert"
               className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
             >
-              This combination is currently unavailable. Please select an alternate purity or metal.
+              {pricing.unavailableReason ||
+                "This combination is currently unavailable. Please select an alternate purity, metal, or diamond grade."}
             </div>
           )}
 
@@ -350,10 +381,10 @@ export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
             <button
               type="button"
               onClick={handleAddToBag}
-              disabled={!currentVariantExists}
+              disabled={!canAddToBag}
               data-testid="quick-config-add-btn"
               className={`flex-1 sm:flex-initial min-h-[44px] px-6 py-2 rounded-xl text-white text-xs font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
-                currentVariantExists
+                canAddToBag
                   ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
                   : "bg-neutral-400 opacity-50 cursor-not-allowed"
               }`}
diff --git a/app/components/compare/ProductCompareDrawer.tsx b/app/components/compare/ProductCompareDrawer.tsx
index 35de980..7df763c 100644
--- a/app/components/compare/ProductCompareDrawer.tsx
+++ b/app/components/compare/ProductCompareDrawer.tsx
@@ -5,30 +5,8 @@ import { useCartUI } from "~/context/cart-ui-context";
 import { useCompare } from "~/context/compare-context";
 import { useWishlist } from "~/context/wishlist-context";
 import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
-import { getProductDetailBySlug } from "~/data/product-detail";
+import { resolveDefaultProductConfiguration } from "~/data/product-detail";
 import type { CatalogueProduct } from "~/types/catalogue";
-import type { SelectedConfiguration } from "~/types/commerce";
-
-function resolveDefaultConfiguration(
-  product: CatalogueProduct,
-): SelectedConfiguration {
-  const detail = getProductDetailBySlug(product.slug);
-  const firstVariant =
-    detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
-  const isRing = detail
-    ? detail.isRing
-    : product.category === "rings" || product.category === "solitaires";
-
-  return {
-    metal: firstVariant?.metal ?? detail?.defaultMetal ?? product.metal,
-    purity: firstVariant?.purity ?? detail?.defaultPurity ?? product.purity,
-    diamondQuality:
-      firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
-    ringSize: isRing
-      ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12)
-      : undefined,
-  };
-}
 
 interface SpecRowDefinition {
   id: string;
@@ -256,8 +234,11 @@ export const ProductCompareDrawer: React.FC = () => {
   }, [compareItems]);
 
   const handleAddToCartFromCompare = (product: CatalogueProduct) => {
-    const config = resolveDefaultConfiguration(product);
-    const res = addToCart(product, config, 1);
+    const resolvedDefault = resolveDefaultProductConfiguration(product);
+    if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
+      return;
+    }
+    const res = addToCart(product, resolvedDefault.configuration, 1);
     if (res.success) {
       setAddedToBagMap((prev) => ({ ...prev, [product.id]: true }));
       openMiniCart();
@@ -401,7 +382,7 @@ export const ProductCompareDrawer: React.FC = () => {
           aria-modal="true"
           aria-labelledby="compare-modal-title"
           data-testid="compare-modal"
-          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto"
+          className="fixed inset-0 z-[45] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto"
           onClick={(e) => {
             if (e.target === e.currentTarget) {
               closeCompareModal();
@@ -476,7 +457,7 @@ export const ProductCompareDrawer: React.FC = () => {
             </div>
 
             {/* Modal Body: Side-by-Side Comparison Table */}
-            <div className="flex-1 overflow-auto p-4 sm:p-6">
+            <div className="flex-1 overflow-auto p-3 sm:p-6">
               {compareCount === 0 ? (
                 <div
                   data-testid="compare-empty-state"
@@ -491,16 +472,19 @@ export const ProductCompareDrawer: React.FC = () => {
                   </p>
                 </div>
               ) : (
-                <div className="overflow-x-auto rounded-xl border border-neutral-200">
+                <div
+                  data-testid="compare-table-scroll-container"
+                  className="overflow-x-auto rounded-xl border border-neutral-200"
+                >
                   <table
                     data-testid="compare-specs-table"
-                    className="w-full text-left border-collapse min-w-[640px]"
+                    className="w-full text-left border-collapse min-w-full sm:min-w-[640px]"
                   >
                     <thead>
                       <tr className="border-b border-neutral-200 bg-[#FAF8F5] align-top">
                         <th
                           scope="col"
-                          className="p-4 w-[180px] sm:w-[210px] text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-[#FAF8F5] sticky left-0 z-10 border-r border-neutral-200"
+                          className="p-2.5 sm:p-4 w-[112px] min-w-[112px] sm:w-[210px] sm:min-w-[210px] text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-[#FAF8F5] sm:sticky sm:left-0 sm:z-10 border-r border-neutral-200"
                         >
                           Specification
                           <p className="mt-1.5 text-[11px] font-normal normal-case text-neutral-500">
@@ -518,7 +502,7 @@ export const ProductCompareDrawer: React.FC = () => {
                               key={product.id}
                               scope="col"
                               data-testid={`compare-col-header-${product.id}`}
-                              className="p-4 min-w-[210px] max-w-[260px] border-r last:border-r-0 border-neutral-200 bg-white align-top font-normal"
+                              className="p-3 sm:p-4 min-w-[190px] sm:min-w-[210px] max-w-[260px] border-r last:border-r-0 border-neutral-200 bg-white align-top font-normal"
                             >
                               <div className="relative">
                                 <button
@@ -572,20 +556,33 @@ export const ProductCompareDrawer: React.FC = () => {
                                 </Link>
 
                                 <div className="mt-3 flex items-center justify-center gap-2">
-                                  <button
-                                    type="button"
-                                    onClick={() =>
-                                      handleAddToCartFromCompare(product)
-                                    }
-                                    data-testid={`compare-table-add-to-bag-${product.id}`}
-                                    className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
-                                      isAdded
-                                        ? "bg-[#b45309] text-white"
-                                        : "bg-[#064e3b] hover:bg-[#043327] text-white"
-                                    }`}
-                                  >
-                                    {isAdded ? "Added ✓" : "Add to Bag"}
-                                  </button>
+                                  {(() => {
+                                    const isPurchasable =
+                                      resolveDefaultProductConfiguration(product).isPurchasable;
+                                    return (
+                                      <button
+                                        type="button"
+                                        disabled={!isPurchasable}
+                                        onClick={() =>
+                                          handleAddToCartFromCompare(product)
+                                        }
+                                        data-testid={`compare-table-add-to-bag-${product.id}`}
+                                        className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
+                                          !isPurchasable
+                                            ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                                            : isAdded
+                                              ? "bg-[#b45309] text-white cursor-pointer"
+                                              : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
+                                        }`}
+                                      >
+                                        {!isPurchasable
+                                          ? "Unavailable"
+                                          : isAdded
+                                            ? "Added ✓"
+                                            : "Add to Bag"}
+                                      </button>
+                                    );
+                                  })()}
 
                                   <button
                                     type="button"
@@ -638,7 +635,7 @@ export const ProductCompareDrawer: React.FC = () => {
                           >
                             <th
                               scope="row"
-                              className={`py-3.5 px-4 font-semibold text-neutral-700 sticky left-0 z-10 border-r border-neutral-200 ${
+                              className={`w-[112px] min-w-[112px] sm:w-[210px] sm:min-w-[210px] py-3 px-2.5 sm:py-3.5 sm:px-4 font-semibold text-neutral-700 sm:sticky sm:left-0 sm:z-10 border-r border-neutral-200 ${
                                 isHighlighted
                                   ? "bg-amber-50 text-[#92400e]"
                                   : "bg-[#FAF8F5]"
diff --git a/app/components/home/FeaturedProducts.tsx b/app/components/home/FeaturedProducts.tsx
index c333864..914c9e7 100644
--- a/app/components/home/FeaturedProducts.tsx
+++ b/app/components/home/FeaturedProducts.tsx
@@ -8,14 +8,16 @@ import { useCartUI } from "~/context/cart-ui-context";
 import { useCompare } from "~/context/compare-context";
 import { useWishlist } from "~/context/wishlist-context";
 import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
-import { getProductDetailBySlug } from "~/data/product-detail";
+import {
+  getProductDetailBySlug,
+  resolveDefaultProductConfiguration,
+} from "~/data/product-detail";
 import {
   createFeaturedProductFromCatalogue,
   FEATURED_PRODUCTS_LATEST,
   FEATURED_PRODUCTS_BESTSELLERS,
 } from "~/data/homepage";
 import type { CatalogueProduct } from "~/types/catalogue";
-import type { SelectedConfiguration } from "~/types/commerce";
 import type { FeaturedProduct } from "~/types/homepage";
 
 import {
@@ -166,19 +168,6 @@ function mapCatalogueToCardModel(product: CatalogueProduct): ResolvedCardModel {
   });
 }
 
-function resolveDefaultConfiguration(product: CatalogueProduct): SelectedConfiguration {
-  const detail = getProductDetailBySlug(product.slug);
-  const firstVariant = detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
-  const isRing = detail ? detail.isRing : product.category === "rings" || product.category === "solitaires";
-
-  return {
-    metal: firstVariant?.metal ?? detail?.defaultMetal ?? product.metal,
-    purity: firstVariant?.purity ?? detail?.defaultPurity ?? product.purity,
-    diamondQuality: firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
-    ringSize: isRing ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12) : undefined,
-  };
-}
-
 export type PriceBracketKey = "under-75k" | "75k-125k" | "above-125k";
 
 const PRICE_BRACKETS: {
@@ -360,8 +349,12 @@ export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
       const catProduct = item.catalogueProduct;
       if (!catProduct) return;
 
-      const config = resolveDefaultConfiguration(catProduct);
-      const res = addToCart(catProduct, config, 1);
+      const resolvedDefault = resolveDefaultProductConfiguration(catProduct);
+      if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
+        return;
+      }
+
+      const res = addToCart(catProduct, resolvedDefault.configuration, 1);
 
       if (res.success) {
         setRecentlyAdded((prev) => ({ ...prev, [item.cardId]: true }));
@@ -379,8 +372,13 @@ export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
       const catProduct = item.catalogueProduct;
       if (!catProduct) return;
 
-      const preferredConfig = resolveDefaultConfiguration(catProduct);
-      toggleWishlist(catProduct, preferredConfig);
+      const resolvedDefault = resolveDefaultProductConfiguration(catProduct, {
+        requireRingSize: false,
+      });
+      toggleWishlist(
+        catProduct,
+        resolvedDefault.isAvailable ? resolvedDefault.configuration : undefined,
+      );
       setWishlistNotice(
         currentlySaved
           ? `Removed ${item.name} from your Wishlist`
@@ -733,18 +731,34 @@ export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
 
                   <div className="mt-3 flex flex-col gap-2">
                     <div className="flex items-center gap-2">
-                      <button
-                        type="button"
-                        onClick={() => handleAddToCart(item)}
-                        data-testid={`btn-add-to-cart-${item.cardId}`}
-                        className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 cursor-pointer ${
-                          isAdded
-                            ? "bg-[#B45309] text-white"
-                            : "bg-[#064e3b] hover:bg-[#043327] text-white"
-                        }`}
-                      >
-                        <span>{isAdded ? "Added to Cart" : "Add to Cart"}</span>
-                      </button>
+                      {(() => {
+                        const isItemPurchasable = item.catalogueProduct
+                          ? resolveDefaultProductConfiguration(item.catalogueProduct).isPurchasable
+                          : false;
+                        return (
+                          <button
+                            type="button"
+                            disabled={!isItemPurchasable}
+                            onClick={() => handleAddToCart(item)}
+                            data-testid={`btn-add-to-cart-${item.cardId}`}
+                            className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 ${
+                              !isItemPurchasable
+                                ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                                : isAdded
+                                  ? "bg-[#B45309] text-white cursor-pointer"
+                                  : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
+                            }`}
+                          >
+                            <span>
+                              {!isItemPurchasable
+                                ? "Unavailable"
+                                : isAdded
+                                  ? "Added to Cart"
+                                  : "Add to Cart"}
+                            </span>
+                          </button>
+                        );
+                      })()}
 
                       <Link
                         to={item.href}
@@ -1046,17 +1060,32 @@ export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
               {/* Quick View Modal Action Buttons */}
               <div className="flex flex-col gap-2.5 pt-1">
                 <div className="flex items-center gap-2.5">
-                  <button
-                    type="button"
-                    onClick={() => {
-                      handleAddToCart(quickViewItem);
-                      handleCloseQuickView();
-                    }}
-                    data-testid="quick-view-add-to-cart"
-                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
-                  >
-                    Add to Cart
-                  </button>
+                  {(() => {
+                    const isQuickViewPurchasable = quickViewItem.catalogueProduct
+                      ? resolveDefaultProductConfiguration(
+                          quickViewItem.catalogueProduct,
+                        ).isPurchasable
+                      : false;
+                    return (
+                      <button
+                        type="button"
+                        disabled={!isQuickViewPurchasable}
+                        onClick={() => {
+                          if (!isQuickViewPurchasable) return;
+                          handleAddToCart(quickViewItem);
+                          handleCloseQuickView();
+                        }}
+                        data-testid="quick-view-add-to-cart"
+                        className={`flex-1 inline-flex items-center justify-center min-h-[44px] px-4 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
+                          isQuickViewPurchasable
+                            ? "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
+                            : "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                        }`}
+                      >
+                        {isQuickViewPurchasable ? "Add to Cart" : "Unavailable"}
+                      </button>
+                    );
+                  })()}
 
                   <button
                     type="button"
diff --git a/app/components/home/MyOrdersSection.tsx b/app/components/home/MyOrdersSection.tsx
index 1e88597..75adcdb 100644
--- a/app/components/home/MyOrdersSection.tsx
+++ b/app/components/home/MyOrdersSection.tsx
@@ -4,9 +4,8 @@ import { Container } from "~/components/layout/container";
 import { useCart } from "~/context/cart-context";
 import { useCartUI } from "~/context/cart-ui-context";
 import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
-import { getProductDetailBySlug } from "~/data/product-detail";
+import { resolveDefaultProductConfiguration } from "~/data/product-detail";
 import type { CatalogueProduct } from "~/types/catalogue";
-import type { SelectedConfiguration } from "~/types/commerce";
 
 export type OrderStatusFilter = "all" | "delivered" | "in-transit" | "crafting";
 
@@ -149,23 +148,6 @@ export const PREVIOUS_PURCHASE_ORDERS: PreviousPurchaseOrder[] = [
   },
 ];
 
-function resolveDefaultConfiguration(product: CatalogueProduct): SelectedConfiguration {
-  const detail = getProductDetailBySlug(product.slug);
-  const firstVariant = detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
-  const isRing = detail
-    ? detail.isRing
-    : product.category === "rings" || product.category === "solitaires";
-
-  return {
-    metal: firstVariant?.metal ?? detail?.defaultMetal ?? product.metal,
-    purity: firstVariant?.purity ?? detail?.defaultPurity ?? product.purity,
-    diamondQuality: firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
-    ringSize: isRing
-      ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12)
-      : undefined,
-  };
-}
-
 const FILTER_TABS: { id: OrderStatusFilter; label: string }[] = [
   { id: "all", label: "All Purchases" },
   { id: "delivered", label: "Delivered" },
@@ -216,8 +198,17 @@ export const MyOrdersSection: React.FC = () => {
   const handleReorderOrder = (order: PreviousPurchaseOrder) => {
     let addedAny = false;
     for (const lineItem of order.items) {
-      const config = resolveDefaultConfiguration(lineItem.catalogueProduct);
-      const res = addToCart(lineItem.catalogueProduct, config, lineItem.quantity);
+      const resolvedDefault = resolveDefaultProductConfiguration(
+        lineItem.catalogueProduct,
+      );
+      if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
+        continue;
+      }
+      const res = addToCart(
+        lineItem.catalogueProduct,
+        resolvedDefault.configuration,
+        lineItem.quantity,
+      );
       if (res.success) {
         addedAny = true;
       }
@@ -236,8 +227,17 @@ export const MyOrdersSection: React.FC = () => {
     orderNumber: string,
     lineItem: OrderedJewelleryLineItem,
   ) => {
-    const config = resolveDefaultConfiguration(lineItem.catalogueProduct);
-    const res = addToCart(lineItem.catalogueProduct, config, lineItem.quantity);
+    const resolvedDefault = resolveDefaultProductConfiguration(
+      lineItem.catalogueProduct,
+    );
+    if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
+      return;
+    }
+    const res = addToCart(
+      lineItem.catalogueProduct,
+      resolvedDefault.configuration,
+      lineItem.quantity,
+    );
     if (res.success) {
       const itemKey = `${orderNumber}-${lineItem.productId}`;
       setReorderedItemKeys((prev) => ({ ...prev, [itemKey]: true }));
@@ -664,18 +664,35 @@ export const MyOrdersSection: React.FC = () => {
                                 {isExpanded ? "Hide Items" : "View Items"}
                               </button>
 
-                              <button
-                                type="button"
-                                onClick={() => handleReorderOrder(order)}
-                                data-testid={`my-orders-reorder-${order.orderNumber}`}
-                                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
-                                  isReordered
-                                    ? "bg-[#b45309] text-white"
-                                    : "bg-[#064e3b] hover:bg-[#043327] text-white"
-                                }`}
-                              >
-                                {isReordered ? "Added ✓" : "Reorder"}
-                              </button>
+                              {(() => {
+                                const hasPurchasableOrderItem = order.items.some(
+                                  (it) =>
+                                    resolveDefaultProductConfiguration(
+                                      it.catalogueProduct,
+                                    ).isPurchasable,
+                                );
+                                return (
+                                  <button
+                                    type="button"
+                                    disabled={!hasPurchasableOrderItem}
+                                    onClick={() => handleReorderOrder(order)}
+                                    data-testid={`my-orders-reorder-${order.orderNumber}`}
+                                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
+                                      !hasPurchasableOrderItem
+                                        ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                                        : isReordered
+                                          ? "bg-[#b45309] text-white cursor-pointer"
+                                          : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
+                                    }`}
+                                  >
+                                    {!hasPurchasableOrderItem
+                                      ? "Unavailable"
+                                      : isReordered
+                                        ? "Added ✓"
+                                        : "Reorder"}
+                                  </button>
+                                );
+                              })()}
                             </div>
                           </td>
                         </tr>
@@ -840,23 +857,38 @@ export const MyOrdersSection: React.FC = () => {
                                           >
                                             View Piece
                                           </Link>
-                                          <button
-                                            type="button"
-                                            onClick={() =>
-                                              handleReorderSingleItem(
-                                                order.orderNumber,
-                                                item,
-                                              )
-                                            }
-                                            data-testid={`my-orders-expanded-add-${order.orderNumber}-${item.productId}`}
-                                            className={`inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
-                                              isItemReordered
-                                                ? "bg-[#b45309] text-white"
-                                                : "bg-[#064e3b] hover:bg-[#043327] text-white"
-                                            }`}
-                                          >
-                                            {isItemReordered ? "Added ✓" : "Buy Again"}
-                                          </button>
+                                          {(() => {
+                                            const isItemPurchasable =
+                                              resolveDefaultProductConfiguration(
+                                                item.catalogueProduct,
+                                              ).isPurchasable;
+                                            return (
+                                              <button
+                                                type="button"
+                                                disabled={!isItemPurchasable}
+                                                onClick={() =>
+                                                  handleReorderSingleItem(
+                                                    order.orderNumber,
+                                                    item,
+                                                  )
+                                                }
+                                                data-testid={`my-orders-expanded-add-${order.orderNumber}-${item.productId}`}
+                                                className={`inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
+                                                  !isItemPurchasable
+                                                    ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                                                    : isItemReordered
+                                                      ? "bg-[#b45309] text-white cursor-pointer"
+                                                      : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
+                                                }`}
+                                              >
+                                                {!isItemPurchasable
+                                                  ? "Unavailable"
+                                                  : isItemReordered
+                                                    ? "Added ✓"
+                                                    : "Buy Again"}
+                                              </button>
+                                            );
+                                          })()}
                                         </div>
                                       </div>
                                     </div>
diff --git a/app/components/pdp/demonstration-feedback-modal.tsx b/app/components/pdp/demonstration-feedback-modal.tsx
index 205d982..359fb1f 100644
--- a/app/components/pdp/demonstration-feedback-modal.tsx
+++ b/app/components/pdp/demonstration-feedback-modal.tsx
@@ -15,7 +15,7 @@ interface DemonstrationFeedbackModalProps {
   wishlistAction?: "saved" | "removed";
   product: ProductDetail;
   selection: ActiveVariantSelection;
-  activePrice: number;
+  activePrice: number | null;
 }
 
 export const DemonstrationFeedbackModal: React.FC<DemonstrationFeedbackModalProps> = ({
@@ -99,9 +99,11 @@ export const DemonstrationFeedbackModal: React.FC<DemonstrationFeedbackModalProp
               </>
             )}
           </div>
-          <div className="text-sm font-bold text-[#064E3B] pt-1">
-            {formatCurrencyINR(activePrice)}
-          </div>
+          {activePrice !== null && (
+            <div className="text-sm font-bold text-[#064E3B] pt-1">
+              {formatCurrencyINR(activePrice)}
+            </div>
+          )}
         </div>
 
         {/* Honest Demonstration Notice */}
diff --git a/app/components/pdp/diamond-quality-selector.tsx b/app/components/pdp/diamond-quality-selector.tsx
index 8880a85..45b313f 100644
--- a/app/components/pdp/diamond-quality-selector.tsx
+++ b/app/components/pdp/diamond-quality-selector.tsx
@@ -10,18 +10,21 @@ interface DiamondQualitySelectorProps {
   supportedQualities: DiamondQuality[];
   selectedQuality: DiamondQuality;
   onSelectQuality: (quality: DiamondQuality) => void;
+  availableQualities?: DiamondQuality[];
 }
 
 const QUALITY_INFO: Record<DiamondQuality, { title: string; desc: string }> = {
   "FG-SI": { title: "FG-SI", desc: "Fine White • Slightly Included" },
   "GH-VS": { title: "GH-VS", desc: "Near Colorless • Very Slightly Included" },
   VVS: { title: "VVS", desc: "Rare White • Very Very Slightly Included" },
+  "VVS-EF": { title: "VVS-EF", desc: "Exceptional White • Very Very Slightly Included" },
 };
 
 export const DiamondQualitySelector: React.FC<DiamondQualitySelectorProps> = ({
   supportedQualities,
   selectedQuality,
   onSelectQuality,
+  availableQualities,
 }) => {
   return (
     <div className="flex flex-col gap-2 w-full" data-testid="pdp-diamond-quality-selector">
@@ -41,6 +44,7 @@ export const DiamondQualitySelector: React.FC<DiamondQualitySelectorProps> = ({
       >
         {supportedQualities.map((quality) => {
           const isSelected = selectedQuality === quality;
+          const isAvailable = availableQualities ? availableQualities.includes(quality) : true;
           const info = QUALITY_INFO[quality] || { title: quality, desc: "" };
 
           return (
@@ -49,12 +53,15 @@ export const DiamondQualitySelector: React.FC<DiamondQualitySelectorProps> = ({
               type="button"
               role="radio"
               aria-checked={isSelected}
+              disabled={!isAvailable}
               data-testid={`diamond-quality-${quality.toLowerCase()}`}
               onClick={() => onSelectQuality(quality)}
               className={`flex-1 min-w-[100px] min-h-[44px] flex flex-col items-center justify-center px-3 py-1.5 rounded-lg border text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                 isSelected
                   ? "border-[#B45309] bg-[#FEF3C7]/40 ring-1 ring-[#B45309] text-[#0F172A] font-bold shadow-xs"
-                  : "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#475569]"
+                  : isAvailable
+                  ? "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#475569]"
+                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-40 cursor-not-allowed"
               }`}
             >
               <span>{quality}</span>
diff --git a/app/components/pdp/price-breakdown.tsx b/app/components/pdp/price-breakdown.tsx
index 9cf8279..b726685 100644
--- a/app/components/pdp/price-breakdown.tsx
+++ b/app/components/pdp/price-breakdown.tsx
@@ -4,20 +4,43 @@
  */
 
 import * as React from "react";
-import type { PriceBreakupDetails } from "~/types/product-detail";
+import type {
+  PriceBreakupDetails,
+  VariantPricingResult,
+} from "~/types/product-detail";
 import { formatCurrencyINR } from "~/utils/product-pricing";
 
 interface PriceBreakdownProps {
-  breakup: PriceBreakupDetails;
+  breakup: PriceBreakupDetails | null;
+  pricing?: VariantPricingResult;
   isOpen: boolean;
   onToggle: () => void;
 }
 
 export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
   breakup,
+  pricing,
   isOpen,
   onToggle,
 }) => {
+  const isCatalogueVvsEf =
+    pricing?.pricingSource === "catalogue-vvs-ef-default" &&
+    pricing.sellingPricePreGst !== null;
+
+  if (!breakup && !isCatalogueVvsEf) {
+    return (
+      <div
+        data-testid="pdp-price-breakdown-container"
+        className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-xs p-4 text-xs text-[#64748B]"
+      >
+        <p data-testid="price-breakdown-unavailable">
+          {pricing?.unavailableReason ||
+            "Price breakdown is unavailable for this configuration. Please select a supported configuration."}
+        </p>
+      </div>
+    );
+  }
+
   return (
     <div
       data-testid="pdp-price-breakdown-container"
@@ -33,10 +56,10 @@ export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
       >
         <div className="flex items-center gap-2">
           <span className="font-serif text-base font-bold text-[#0F172A]">
-            Transparent Price Breakup
+            {isCatalogueVvsEf ? "Catalogue Price & Tax Summary" : "Transparent Price Breakup"}
           </span>
           <span className="text-[11px] font-semibold text-[#064E3B] bg-[#064E3B]/10 px-2 py-0.5 rounded">
-            100% Itemized
+            {isCatalogueVvsEf ? "Catalogue Selling Price" : "100% Itemized"}
           </span>
         </div>
         <span className="text-sm text-[#B45309] font-mono">
@@ -50,100 +73,137 @@ export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
           data-testid="pdp-price-breakdown-content"
           className="p-4 flex flex-col gap-3 text-xs"
         >
-          {/* Itemized Table */}
-          <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
-            <table className="w-full text-left" data-testid="price-breakdown-table">
-              <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
-                <tr>
-                  <th className="p-2.5">Component</th>
-                  <th className="p-2.5">Specification / Rate</th>
-                  <th className="p-2.5 text-right">Value (INR)</th>
-                </tr>
-              </thead>
-              <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
-                {/* 1. Metal */}
-                <tr>
-                  <td className="p-2.5 font-medium text-[#0F172A]">Precious Metal</td>
-                  <td className="p-2.5">
-                    {breakup.netGoldWeight}g @ {formatCurrencyINR(breakup.goldRatePerGram)}/g ({breakup.purityPct}%)
-                  </td>
-                  <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
-                    {formatCurrencyINR(breakup.metalValue)}
-                  </td>
-                </tr>
-
-                {/* 2. Diamonds */}
-                {breakup.diamondValue > 0 && (
+          {isCatalogueVvsEf && pricing ? (
+            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
+              <table className="w-full text-left" data-testid="price-breakdown-table">
+                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                   <tr>
-                    <td className="p-2.5 font-medium text-[#0F172A]">Diamonds & Gems</td>
-                    <td className="p-2.5">Precision cut & hand-set</td>
+                    <th className="p-2.5">Component</th>
+                    <th className="p-2.5">Source / Note</th>
+                    <th className="p-2.5 text-right">Value (INR)</th>
+                  </tr>
+                </thead>
+                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
+                  <tr className="bg-[#FAF8F5] font-semibold">
+                    <td className="p-2.5 text-[#0F172A]">Catalogue Selling Price (Pre-GST)</td>
+                    <td className="p-2.5">Verified default VVS-EF catalogue price</td>
+                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
+                      {formatCurrencyINR(pricing.sellingPricePreGst!)}
+                    </td>
+                  </tr>
+                  <tr>
+                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
+                    <td className="p-2.5">Illustrative demo tax applied on pre-GST price</td>
                     <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
-                      {formatCurrencyINR(breakup.diamondValue)}
+                      {formatCurrencyINR(pricing.gstAmount ?? 0)}
                     </td>
                   </tr>
-                )}
-
-                {/* 3. Gemstones */}
-                {breakup.gemstoneValue > 0 && (
+                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
+                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
+                      Estimated Total (Incl. 3% Demo GST)
+                    </td>
+                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
+                      {formatCurrencyINR(pricing.totalWithGst ?? pricing.sellingPricePreGst!)}
+                    </td>
+                  </tr>
+                </tbody>
+              </table>
+            </div>
+          ) : breakup ? (
+            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
+              <table className="w-full text-left" data-testid="price-breakdown-table">
+                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
+                  <tr>
+                    <th className="p-2.5">Component</th>
+                    <th className="p-2.5">Specification / Rate</th>
+                    <th className="p-2.5 text-right">Value (INR)</th>
+                  </tr>
+                </thead>
+                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
+                  {/* 1. Metal */}
                   <tr>
-                    <td className="p-2.5 font-medium text-[#0F172A]">Precious Gemstones</td>
-                    <td className="p-2.5">Natural color stones</td>
+                    <td className="p-2.5 font-medium text-[#0F172A]">Precious Metal</td>
+                    <td className="p-2.5">
+                      {breakup.netGoldWeight}g @ {formatCurrencyINR(breakup.goldRatePerGram)}/g ({breakup.purityPct}%)
+                    </td>
                     <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
-                      {formatCurrencyINR(breakup.gemstoneValue)}
+                      {formatCurrencyINR(breakup.metalValue)}
                     </td>
                   </tr>
-                )}
 
-                {/* 4. Making Charges */}
-                <tr>
-                  <td className="p-2.5 font-medium text-[#0F172A]">
-                    Making Charges
-                    <span className="block text-[10px] text-[#064E3B] font-semibold">
-                      (Flat 50% Promotional Discount)
-                    </span>
-                  </td>
-                  <td className="p-2.5">
-                    <span className="line-through text-[#94A3B8]">
-                      {formatCurrencyINR(breakup.makingChargesGross)}
-                    </span>{" "}
-                    → Net Fee
-                  </td>
-                  <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
-                    {formatCurrencyINR(breakup.makingChargesNet)}
-                  </td>
-                </tr>
+                  {/* 2. Diamonds */}
+                  {breakup.diamondValue > 0 && (
+                    <tr>
+                      <td className="p-2.5 font-medium text-[#0F172A]">Diamonds & Gems</td>
+                      <td className="p-2.5">Precision cut & hand-set</td>
+                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
+                        {formatCurrencyINR(breakup.diamondValue)}
+                      </td>
+                    </tr>
+                  )}
+
+                  {/* 3. Gemstones */}
+                  {breakup.gemstoneValue > 0 && (
+                    <tr>
+                      <td className="p-2.5 font-medium text-[#0F172A]">Precious Gemstones</td>
+                      <td className="p-2.5">Natural color stones</td>
+                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
+                        {formatCurrencyINR(breakup.gemstoneValue)}
+                      </td>
+                    </tr>
+                  )}
+
+                  {/* 4. Making Charges */}
+                  <tr>
+                    <td className="p-2.5 font-medium text-[#0F172A]">
+                      Making Charges
+                      <span className="block text-[10px] text-[#064E3B] font-semibold">
+                        (Flat 50% Promotional Discount)
+                      </span>
+                    </td>
+                    <td className="p-2.5">
+                      <span className="line-through text-[#94A3B8]">
+                        {formatCurrencyINR(breakup.makingChargesGross)}
+                      </span>{" "}
+                      → Net Fee
+                    </td>
+                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
+                      {formatCurrencyINR(breakup.makingChargesNet)}
+                    </td>
+                  </tr>
 
-                {/* 5. Subtotal */}
-                <tr className="bg-[#FAF8F5] font-semibold">
-                  <td className="p-2.5 text-[#0F172A]" colSpan={2}>
-                    Subtotal (Pre-tax)
-                  </td>
-                  <td className="p-2.5 text-right font-mono text-[#0F172A]">
-                    {formatCurrencyINR(breakup.subtotal)}
-                  </td>
-                </tr>
+                  {/* 5. Subtotal */}
+                  <tr className="bg-[#FAF8F5] font-semibold">
+                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
+                      Subtotal (Pre-tax)
+                    </td>
+                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
+                      {formatCurrencyINR(breakup.subtotal)}
+                    </td>
+                  </tr>
 
-                {/* 6. Simulated GST */}
-                <tr>
-                  <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
-                  <td className="p-2.5">Illustrative demo tax calculation (Not statutory billing)</td>
-                  <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
-                    {formatCurrencyINR(breakup.gstAmount)}
-                  </td>
-                </tr>
+                  {/* 6. Simulated GST */}
+                  <tr>
+                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
+                    <td className="p-2.5">Illustrative demo tax calculation (Not statutory billing)</td>
+                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
+                      {formatCurrencyINR(breakup.gstAmount)}
+                    </td>
+                  </tr>
 
-                {/* 7. Total All-Inclusive Price */}
-                <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
-                  <td className="p-2.5 text-[#0F172A]" colSpan={2}>
-                    Total Illustrative Selling Price
-                  </td>
-                  <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
-                    {formatCurrencyINR(breakup.totalPrice)}
-                  </td>
-                </tr>
-              </tbody>
-            </table>
-          </div>
+                  {/* 7. Total All-Inclusive Price */}
+                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
+                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
+                      Total Illustrative Selling Price
+                    </td>
+                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
+                      {formatCurrencyINR(breakup.totalPrice)}
+                    </td>
+                  </tr>
+                </tbody>
+              </table>
+            </div>
+          ) : null}
 
           {/* Mandatory Demonstration Disclosure Notice */}
           <div
diff --git a/app/components/pdp/product-configurator.tsx b/app/components/pdp/product-configurator.tsx
index be2c0e3..433ba25 100644
--- a/app/components/pdp/product-configurator.tsx
+++ b/app/components/pdp/product-configurator.tsx
@@ -9,7 +9,12 @@ import type {
   ActiveVariantSelection,
   DiamondQuality,
   ProductDetail,
+  VariantPricingResult,
 } from "~/types/product-detail";
+import {
+  getAvailableVariantOptions,
+  resolveProductVariant,
+} from "~/utils/product-url-state";
 import { DiamondQualitySelector } from "./diamond-quality-selector";
 import { MetalSelector } from "./metal-selector";
 import { PuritySelector } from "./purity-selector";
@@ -24,6 +29,9 @@ interface ProductConfiguratorProps {
   onAddToWishlist: () => void;
   isWishlisted?: boolean;
   hasRingSizeError?: boolean;
+  hasUnsupportedUrlParam?: boolean;
+  requestedUrlSummary?: string;
+  pricing?: VariantPricingResult;
 }
 
 export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
@@ -34,67 +42,79 @@ export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
   onAddToWishlist,
   isWishlisted = false,
   hasRingSizeError = false,
+  hasUnsupportedUrlParam = false,
+  requestedUrlSummary,
+  pricing,
 }) => {
   const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
   const sizeGuideTriggerRef = React.useRef<HTMLButtonElement | null>(null);
 
-  // Compute available purities based on currently selected metal
-  const availablePurities = React.useMemo(() => {
-    const matchingVariants = product.variants.filter((v) => v.metal === selection.metal);
-    if (matchingVariants.length === 0) return product.supportedPurities;
-    const purities = new Set(matchingVariants.map((v) => v.purity));
-    return product.supportedPurities.filter((p) => purities.has(p));
-  }, [product, selection.metal]);
-
-  // Compute available metals based on currently selected purity
-  const availableMetals = React.useMemo(() => {
-    const matchingVariants = product.variants.filter((v) => v.purity === selection.purity);
-    if (matchingVariants.length === 0) return product.supportedMetals;
-    const metals = new Set(matchingVariants.map((v) => v.metal));
-    return product.supportedMetals.filter((m) => metals.has(m));
-  }, [product, selection.purity]);
-
-  // Check if current variant combination is valid
-  const currentVariantExists = React.useMemo(() => {
-    if (product.variants.length === 0) return true;
-    return product.variants.some((v) => {
-      const matchMetal = v.metal === selection.metal;
-      const matchPurity = v.purity === selection.purity;
-      const matchDiamond =
-        !selection.diamondQuality ||
-        !v.diamondQuality ||
-        v.diamondQuality === selection.diamondQuality;
-      return matchMetal && matchPurity && matchDiamond;
-    });
-  }, [product.variants, selection]);
+  const { availableMetals, availablePurities, availableDiamondQualities } =
+    React.useMemo(
+      () => getAvailableVariantOptions(product, selection),
+      [product, selection]
+    );
+
+  const variantResolution = React.useMemo(
+    () =>
+      resolveProductVariant(product, selection, {
+        hasUnsupportedUrlParam,
+      }),
+    [product, selection, hasUnsupportedUrlParam]
+  );
+
+  const currentVariantExists = variantResolution.isAvailable;
+  const canAddToBag =
+    currentVariantExists && (pricing ? pricing.isPurchasable : true);
+  const canSaveToWishlist = isWishlisted || currentVariantExists;
 
   const handleSelectMetal = (metal: MetalType) => {
-    // If current purity is not available in new metal, choose first available
     const newMatching = product.variants.filter((v) => v.metal === metal);
     let newPurity = selection.purity;
     if (newMatching.length > 0 && !newMatching.some((v) => v.purity === selection.purity)) {
       newPurity = newMatching[0].purity;
     }
 
+    const comboMatching = newMatching.filter((v) => v.purity === newPurity);
+    let newDiamond = selection.diamondQuality;
+    if (
+      comboMatching.length > 0 &&
+      newDiamond &&
+      !comboMatching.some((v) => v.diamondQuality === newDiamond)
+    ) {
+      newDiamond = comboMatching[0].diamondQuality;
+    }
+
     onChangeSelection({
       ...selection,
       metal,
       purity: newPurity,
+      diamondQuality: newDiamond,
     });
   };
 
   const handleSelectPurity = (purity: GoldPurity) => {
-    // If current metal is not available in new purity, choose first available
     const newMatching = product.variants.filter((v) => v.purity === purity);
     let newMetal = selection.metal;
     if (newMatching.length > 0 && !newMatching.some((v) => v.metal === selection.metal)) {
       newMetal = newMatching[0].metal;
     }
 
+    const comboMatching = newMatching.filter((v) => v.metal === newMetal);
+    let newDiamond = selection.diamondQuality;
+    if (
+      comboMatching.length > 0 &&
+      newDiamond &&
+      !comboMatching.some((v) => v.diamondQuality === newDiamond)
+    ) {
+      newDiamond = comboMatching[0].diamondQuality;
+    }
+
     onChangeSelection({
       ...selection,
       metal: newMetal,
       purity,
+      diamondQuality: newDiamond,
     });
   };
 
@@ -155,6 +175,7 @@ export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
             supportedQualities={product.supportedDiamondQualities}
             selectedQuality={selection.diamondQuality}
             onSelectQuality={handleSelectDiamondQuality}
+            availableQualities={availableDiamondQualities}
           />
         )}
 
@@ -169,14 +190,17 @@ export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
         />
       )}
 
-      {/* Unsupported variant alert if combination is blocked */}
-      {!currentVariantExists && (
+      {/* Unsupported variant or unavailable pricing alert */}
+      {(!currentVariantExists || (pricing && !pricing.isPurchasable)) && (
         <div
           role="alert"
           data-testid="unsupported-variant-alert"
           className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
         >
-          This specific configuration combination is currently unavailable. Please select an alternate purity or metal.
+          {!currentVariantExists
+            ? `This specific configuration combination${requestedUrlSummary ? ` (${requestedUrlSummary})` : ""} is currently unavailable. Please select a supported metal, purity, diamond grade, or ring size.`
+            : pricing?.unavailableReason ||
+              "Pricing is unavailable for this configuration."}
         </div>
       )}
 
@@ -186,11 +210,14 @@ export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
         <button
           type="button"
           onClick={onAddToWishlist}
+          disabled={!canSaveToWishlist}
           aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
           aria-pressed={isWishlisted}
           data-testid="pdp-wishlist-button"
           className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] shrink-0 ${
-            isWishlisted
+            !canSaveToWishlist
+              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
+              : isWishlisted
               ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
               : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626] hover:border-[#DC2626]/30"
           }`}
@@ -213,10 +240,10 @@ export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
         <button
           type="button"
           onClick={onAddToBag}
-          disabled={!currentVariantExists}
+          disabled={!canAddToBag}
           data-testid="pdp-add-to-bag-button"
           className={`flex-1 h-12 px-6 rounded-xl text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
-            currentVariantExists
+            canAddToBag
               ? "bg-[#064E3B] hover:bg-[#064E3B]/90 active:scale-98"
               : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
           }`}
diff --git a/app/components/pdp/product-price.tsx b/app/components/pdp/product-price.tsx
index 49aa69f..1c58c4f 100644
--- a/app/components/pdp/product-price.tsx
+++ b/app/components/pdp/product-price.tsx
@@ -4,11 +4,17 @@
  */
 
 import * as React from "react";
+import type { VariantPricingSource } from "~/types/product-detail";
 import { formatCurrencyINR } from "~/utils/product-pricing";
 
 interface ProductPriceProps {
-  sellingPrice: number;
-  retailPrice: number;
+  sellingPrice: number | null;
+  retailPrice: number | null;
+  pricingSource?: VariantPricingSource;
+  gstAmount?: number | null;
+  totalWithGst?: number | null;
+  priceLabel?: string;
+  unavailableReason?: string;
   makingChargeOffer?: string;
   onToggleBreakdown?: () => void;
   isBreakdownOpen?: boolean;
@@ -17,14 +23,26 @@ interface ProductPriceProps {
 export const ProductPrice: React.FC<ProductPriceProps> = ({
   sellingPrice,
   retailPrice,
+  pricingSource = "formula",
+  gstAmount,
+  totalWithGst,
+  priceLabel,
+  unavailableReason,
   makingChargeOffer = "Flat 50% off Making Charges",
   onToggleBreakdown,
   isBreakdownOpen = false,
 }) => {
-  const hasDiscount = retailPrice > sellingPrice;
-  const discountPercent = hasDiscount
-    ? Math.round(((retailPrice - sellingPrice) / retailPrice) * 100)
-    : 0;
+  const isAvailable =
+    sellingPrice !== null &&
+    pricingSource !== "unsupported-variant" &&
+    pricingSource !== "price-unavailable";
+  const isCatalogueVvsEf = pricingSource === "catalogue-vvs-ef-default";
+  const hasDiscount =
+    isAvailable && !isCatalogueVvsEf && retailPrice !== null && retailPrice > sellingPrice;
+  const discountPercent =
+    hasDiscount && retailPrice !== null
+      ? Math.round(((retailPrice - sellingPrice) / retailPrice) * 100)
+      : 0;
 
   return (
     <section
@@ -36,12 +54,23 @@ export const ProductPrice: React.FC<ProductPriceProps> = ({
       <div className="flex items-baseline gap-3 flex-wrap">
         <span
           data-testid="pdp-selling-price"
-          className="text-2xl sm:text-3xl font-bold font-sans text-[#0F172A] tracking-tight"
+          className={`text-2xl sm:text-3xl font-bold font-sans tracking-tight ${
+            isAvailable ? "text-[#0F172A]" : "text-[#DC2626] text-xl sm:text-2xl"
+          }`}
         >
-          {formatCurrencyINR(sellingPrice)}
+          {isAvailable ? formatCurrencyINR(sellingPrice) : priceLabel || "Configuration Unavailable"}
         </span>
 
-        {hasDiscount && (
+        {isCatalogueVvsEf && isAvailable && (
+          <span
+            data-testid="pdp-catalogue-price-label"
+            className="px-2 py-0.5 rounded text-xs font-semibold bg-[#064E3B]/10 text-[#064E3B] border border-[#064E3B]/20"
+          >
+            Catalogue Selling Price (Pre-GST)
+          </span>
+        )}
+
+        {hasDiscount && retailPrice !== null && (
           <span
             data-testid="pdp-retail-price"
             className="text-sm sm:text-base text-[#94A3B8] line-through font-sans"
@@ -59,7 +88,7 @@ export const ProductPrice: React.FC<ProductPriceProps> = ({
           </span>
         )}
 
-        {onToggleBreakdown && (
+        {isAvailable && onToggleBreakdown && (
           <button
             type="button"
             onClick={onToggleBreakdown}
@@ -73,17 +102,35 @@ export const ProductPrice: React.FC<ProductPriceProps> = ({
       </div>
 
       {/* Promotional Banner & Tax Notice */}
-      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-[#64748B]">
-        <span
-          data-testid="pdp-promo-offer"
-          className="font-medium text-[#064E3B] flex items-center gap-1"
-        >
-          <span aria-hidden="true">🏷️</span> {makingChargeOffer}
-        </span>
-        <span data-testid="pdp-tax-notice" className="italic">
-          (Illustrative demo pricing · Simulated 3% GST calculation)
-        </span>
-      </div>
+      {isAvailable ? (
+        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-[#64748B]">
+          {!isCatalogueVvsEf ? (
+            <span
+              data-testid="pdp-promo-offer"
+              className="font-medium text-[#064E3B] flex items-center gap-1"
+            >
+              <span aria-hidden="true">🏷️</span> {makingChargeOffer}
+            </span>
+          ) : (
+            <span
+              data-testid="pdp-catalogue-gst-summary"
+              className="font-medium text-[#064E3B]"
+            >
+              + {formatCurrencyINR(gstAmount ?? 0)} Simulated 3% GST &middot; Est. Total:{" "}
+              {formatCurrencyINR(totalWithGst ?? sellingPrice)}
+            </span>
+          )}
+          <span data-testid="pdp-tax-notice" className="italic">
+            {isCatalogueVvsEf
+              ? "(Pre-GST catalogue price · Simulated 3% GST applied in bag summary)"
+              : "(Illustrative demo pricing · Simulated 3% GST calculation)"}
+          </span>
+        </div>
+      ) : (
+        <p data-testid="pdp-price-unavailable-reason" className="text-xs font-medium text-[#DC2626]">
+          {unavailableReason || "Select a supported configuration to view pricing."}
+        </p>
+      )}
 
       {/* Mandatory Demonstration Disclosure Notice */}
       <div
diff --git a/app/components/pdp/sticky-mobile-purchase-bar.tsx b/app/components/pdp/sticky-mobile-purchase-bar.tsx
index 36a8ee4..80e5cab 100644
--- a/app/components/pdp/sticky-mobile-purchase-bar.tsx
+++ b/app/components/pdp/sticky-mobile-purchase-bar.tsx
@@ -7,11 +7,14 @@ import * as React from "react";
 import { formatCurrencyINR } from "~/utils/product-pricing";
 
 interface StickyMobilePurchaseBarProps {
-  sellingPrice: number;
-  retailPrice: number;
+  sellingPrice: number | null;
+  retailPrice: number | null;
   onAddToBag: () => void;
   onAddToWishlist: () => void;
   isWishlisted?: boolean;
+  isPurchasable?: boolean;
+  canWishlist?: boolean;
+  isCataloguePreGst?: boolean;
 }
 
 export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = ({
@@ -20,7 +23,14 @@ export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = (
   onAddToBag,
   onAddToWishlist,
   isWishlisted = false,
+  isPurchasable = true,
+  canWishlist = true,
+  isCataloguePreGst = false,
 }) => {
+  const showPrice = isPurchasable && sellingPrice !== null;
+  const showRetail =
+    showPrice && !isCataloguePreGst && retailPrice !== null && retailPrice > sellingPrice;
+
   return (
     <div
       data-testid="pdp-sticky-mobile-bar"
@@ -31,11 +41,18 @@ export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = (
       <div className="flex flex-col">
         <span
           data-testid="sticky-mobile-price"
-          className="text-lg font-bold font-sans text-[#0F172A] leading-tight"
+          className={`text-lg font-bold font-sans leading-tight ${
+            showPrice ? "text-[#0F172A]" : "text-[#DC2626] text-sm"
+          }`}
         >
-          {formatCurrencyINR(sellingPrice)}
+          {showPrice ? formatCurrencyINR(sellingPrice) : "Unavailable"}
         </span>
-        {retailPrice > sellingPrice && (
+        {isCataloguePreGst && showPrice && (
+          <span className="text-[10px] font-medium text-[#064E3B]">
+            Catalogue Price (Pre-GST)
+          </span>
+        )}
+        {showRetail && retailPrice !== null && (
           <span className="text-[11px] text-[#94A3B8] line-through font-sans">
             {formatCurrencyINR(retailPrice)}
           </span>
@@ -47,11 +64,14 @@ export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = (
         <button
           type="button"
           onClick={onAddToWishlist}
+          disabled={!isWishlisted && !canWishlist}
           aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
           aria-pressed={isWishlisted}
           data-testid="sticky-wishlist-button"
           className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
-            isWishlisted
+            !isWishlisted && !canWishlist
+              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
+              : isWishlisted
               ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
               : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626]"
           }`}
@@ -73,8 +93,13 @@ export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = (
         <button
           type="button"
           onClick={onAddToBag}
+          disabled={!isPurchasable || sellingPrice === null}
           data-testid="sticky-add-to-bag-button"
-          className="px-6 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#064E3B]/90 text-white text-sm font-semibold shadow-md min-h-[44px] flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
+          className={`px-6 py-2.5 rounded-lg text-white text-sm font-semibold shadow-md min-h-[44px] flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
+            isPurchasable && sellingPrice !== null
+              ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
+              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
+          }`}
         >
           <span>🛍️</span> Add to Bag
         </button>
diff --git a/app/context/cart-context.tsx b/app/context/cart-context.tsx
index fd9c345..66b9496 100644
--- a/app/context/cart-context.tsx
+++ b/app/context/cart-context.tsx
@@ -22,7 +22,8 @@ import {
   MAX_ITEM_QUANTITY,
   saveCartToStorage,
 } from "~/utils/cart-storage";
-import { calculatePriceBreakup } from "~/utils/product-pricing";
+import { resolveVariantPricing } from "~/utils/product-pricing";
+import { resolveProductVariant } from "~/utils/product-url-state";
 import { isValidSelectedConfiguration } from "~/utils/wishlist-storage";
 
 const CartContext = React.createContext<CartContextValue | null>(null);
@@ -39,6 +40,7 @@ export interface CartProviderProps {
 
 /**
  * Re-evaluates canonical pricing and availability for a stored cart item.
+ * Never falls back to variants[0].
  */
 function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
   const detail = getProductDetailBySlug(stored.productSlug);
@@ -51,16 +53,11 @@ function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
     };
   }
 
-  const variant =
-    detail.variants.find(
-      (v) =>
-        v.metal === stored.configuration.metal &&
-        v.purity === stored.configuration.purity &&
-        (!stored.configuration.diamondQuality ||
-          v.diamondQuality === stored.configuration.diamondQuality)
-    ) || detail.variants[0];
+  const variantResolution = resolveProductVariant(detail, stored.configuration, {
+    requireRingSize: detail.isRing,
+  });
 
-  if (!variant || !variant.inStock) {
+  if (!variantResolution.isAvailable || !variantResolution.variant) {
     return {
       ...stored,
       canonicalUnitPrice: stored.unitPriceSnapshot,
@@ -69,8 +66,26 @@ function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
     };
   }
 
-  const breakup = calculatePriceBreakup(variant, stored.configuration.ringSize);
-  const canonicalUnitPrice = breakup.subtotal;
+  const pricing = resolveVariantPricing(
+    detail,
+    variantResolution.variant,
+    stored.configuration
+  );
+
+  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
+    return {
+      ...stored,
+      canonicalUnitPrice: stored.unitPriceSnapshot,
+      priceChangeStatus: "unavailable",
+      isAvailable: false,
+    };
+  }
+
+  const canonicalUnitPrice = pricing.sellingPricePreGst;
+  const retailPriceSnapshot =
+    pricing.pricingSource === "catalogue-vvs-ef-default"
+      ? canonicalUnitPrice
+      : stored.retailPriceSnapshot;
 
   let priceChangeStatus: CartPriceChangeStatus = "unchanged";
   if (canonicalUnitPrice > stored.unitPriceSnapshot) {
@@ -81,6 +96,7 @@ function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
 
   return {
     ...stored,
+    retailPriceSnapshot,
     canonicalUnitPrice,
     priceChangeStatus,
     isAvailable: true,
@@ -179,32 +195,60 @@ export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
       configuration: SelectedConfiguration,
       quantity = 1
     ) => {
-      // 1. Canonical ring size validation
+      // 1. Configuration schema validation
+      if (!isValidSelectedConfiguration(configuration)) {
+        return {
+          success: false,
+          error: "Invalid design configuration specified.",
+        };
+      }
+
+      // 2. Canonical product, ring size, strict variant, and pricing validation
       const detail = getProductDetailBySlug(product.slug);
-      const isRing = detail
-        ? detail.isRing
-        : (product.isRing ?? product.category === "rings");
-      if (
-        isRing &&
-        (configuration.ringSize === undefined ||
-          configuration.ringSize === null ||
-          isNaN(configuration.ringSize))
-      ) {
+      if (!detail || !detail.inStock) {
         return {
           success: false,
-          error: "Ring size selection is required for ring designs.",
+          error: "This design is currently unavailable.",
         };
       }
 
-      // 2. Configuration schema validation
-      if (!isValidSelectedConfiguration(configuration)) {
+      const variantResolution = resolveProductVariant(detail, configuration, {
+        requireRingSize: detail.isRing,
+      });
+
+      if (!variantResolution.isAvailable || !variantResolution.variant) {
+        if (variantResolution.reason === "missing-ring-size") {
+          return {
+            success: false,
+            error: "Ring size selection is required for ring designs.",
+          };
+        }
         return {
           success: false,
-          error: "Invalid design configuration specified.",
+          error: "Selected configuration is not available for this design.",
+        };
+      }
+
+      const pricing = resolveVariantPricing(
+        detail,
+        variantResolution.variant,
+        configuration
+      );
+      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
+        return {
+          success: false,
+          error:
+            pricing.unavailableReason ||
+            "Pricing is unavailable for the selected configuration.",
         };
       }
 
-      const lineItemKey = generateLineItemKey(product.id, configuration);
+      const canonicalUnitPrice = pricing.sellingPricePreGst;
+      const retailPriceSnapshot =
+        pricing.retailPrice ?? pricing.sellingPricePreGst;
+      const matchedVariant = variantResolution.variant;
+
+      const lineItemKey = generateLineItemKey(detail.id, configuration);
       const requestedQty = Math.max(1, Math.floor(quantity));
 
       const existing = items.find((item) => item.lineItemKey === lineItemKey);
@@ -245,45 +289,15 @@ export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
           return updated;
         }
 
-        // New line item creation
-        const detail = getProductDetailBySlug(product.slug);
-        let canonicalUnitPrice = product.price;
-        let retailPriceSnapshot = product.retailPrice;
-        let sku = product.sku;
-        let variantId: string | undefined;
-
-        if (detail) {
-          const matchingVariant =
-            detail.variants.find(
-              (v) =>
-                v.metal === configuration.metal &&
-                v.purity === configuration.purity &&
-                (!configuration.diamondQuality ||
-                  v.diamondQuality === configuration.diamondQuality)
-            ) || detail.variants[0];
-
-          if (matchingVariant) {
-            const breakup = calculatePriceBreakup(
-              matchingVariant,
-              configuration.ringSize
-            );
-            canonicalUnitPrice = breakup.subtotal;
-            retailPriceSnapshot =
-              matchingVariant.retailPrice || product.retailPrice;
-            sku = matchingVariant.sku || product.sku;
-            variantId = matchingVariant.id;
-          }
-        }
-
         const newItem: CartItem = {
           lineItemKey,
-          productId: product.id,
-          productSlug: product.slug,
-          sku,
-          variantId,
-          title: product.title,
-          category: product.category,
-          primaryImage: product.images.primary,
+          productId: detail.id,
+          productSlug: detail.slug,
+          sku: matchedVariant.sku || detail.sku,
+          variantId: matchedVariant.id,
+          title: detail.title,
+          category: detail.category,
+          primaryImage: detail.images.primary,
           configuration: {
             metal: configuration.metal,
             purity: configuration.purity,
diff --git a/app/context/wishlist-context.tsx b/app/context/wishlist-context.tsx
index 0fd227e..554db56 100644
--- a/app/context/wishlist-context.tsx
+++ b/app/context/wishlist-context.tsx
@@ -4,6 +4,7 @@
  */
 
 import * as React from "react";
+import { getProductDetailBySlug } from "~/data/product-detail";
 import type { CatalogueProduct } from "~/types/catalogue";
 import type {
   SelectedConfiguration,
@@ -11,6 +12,7 @@ import type {
   WishlistItem,
 } from "~/types/commerce";
 import type { ProductDetail } from "~/types/product-detail";
+import { resolveProductVariant } from "~/utils/product-url-state";
 import {
   clearWishlistFromStorage,
   loadWishlistFromStorage,
@@ -61,15 +63,29 @@ export const WishlistProvider: React.FC<WishlistProviderProps> = ({
     };
   }, []);
 
-  // Add to Wishlist (Product-level identity, duplicate prevention)
+  // Add to Wishlist (Product-level identity, duplicate prevention, strict config validation)
   const addToWishlist = React.useCallback(
     (
       product: CatalogueProduct | ProductDetail,
       preferredConfiguration?: SelectedConfiguration
     ) => {
+      const detail = getProductDetailBySlug(product.slug);
+      if (!detail || !detail.inStock) {
+        return;
+      }
+
+      if (preferredConfiguration !== undefined) {
+        const res = resolveProductVariant(detail, preferredConfiguration, {
+          requireRingSize: false,
+        });
+        if (!res.isAvailable) {
+          return;
+        }
+      }
+
       setItems((prevItems) => {
         const existingIndex = prevItems.findIndex(
-          (item) => item.productId === product.id
+          (item) => item.productId === detail.id
         );
 
         if (existingIndex >= 0) {
@@ -87,13 +103,13 @@ export const WishlistProvider: React.FC<WishlistProviderProps> = ({
         }
 
         const newItem: WishlistItem = {
-          productId: product.id,
-          productSlug: product.slug,
-          title: product.title,
-          category: product.category,
-          primaryImage: product.images.primary,
-          basePrice: product.price,
-          retailPrice: product.retailPrice,
+          productId: detail.id,
+          productSlug: detail.slug,
+          title: detail.title,
+          category: detail.category,
+          primaryImage: detail.images.primary,
+          basePrice: detail.price,
+          retailPrice: detail.retailPrice,
           preferredConfiguration,
           addedAt: new Date().toISOString(),
         };
@@ -121,28 +137,44 @@ export const WishlistProvider: React.FC<WishlistProviderProps> = ({
       product: CatalogueProduct | ProductDetail,
       preferredConfiguration?: SelectedConfiguration
     ) => {
+      const detail = getProductDetailBySlug(product.slug);
+      const canonicalId = detail ? detail.id : product.id;
+
       setItems((prevItems) => {
-        const exists = prevItems.some((item) => item.productId === product.id);
+        const exists = prevItems.some((item) => item.productId === canonicalId);
         if (exists) {
-          const next = prevItems.filter((item) => item.productId !== product.id);
-          saveWishlistToStorage(next);
-          return next;
-        } else {
-          const newItem: WishlistItem = {
-            productId: product.id,
-            productSlug: product.slug,
-            title: product.title,
-            category: product.category,
-            primaryImage: product.images.primary,
-            basePrice: product.price,
-            retailPrice: product.retailPrice,
-            preferredConfiguration,
-            addedAt: new Date().toISOString(),
-          };
-          const next = [newItem, ...prevItems];
+          const next = prevItems.filter((item) => item.productId !== canonicalId);
           saveWishlistToStorage(next);
           return next;
         }
+
+        if (!detail || !detail.inStock) {
+          return prevItems;
+        }
+
+        if (preferredConfiguration !== undefined) {
+          const res = resolveProductVariant(detail, preferredConfiguration, {
+            requireRingSize: false,
+          });
+          if (!res.isAvailable) {
+            return prevItems;
+          }
+        }
+
+        const newItem: WishlistItem = {
+          productId: detail.id,
+          productSlug: detail.slug,
+          title: detail.title,
+          category: detail.category,
+          primaryImage: detail.images.primary,
+          basePrice: detail.price,
+          retailPrice: detail.retailPrice,
+          preferredConfiguration,
+          addedAt: new Date().toISOString(),
+        };
+        const next = [newItem, ...prevItems];
+        saveWishlistToStorage(next);
+        return next;
       });
     },
     []
diff --git a/app/data/product-detail.ts b/app/data/product-detail.ts
index 7c86bec..de85ac5 100644
--- a/app/data/product-detail.ts
+++ b/app/data/product-detail.ts
@@ -4,12 +4,23 @@
  */
 
 import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
-import type { GoldPurity, MetalType } from "~/types/catalogue";
+import type { CatalogueProduct } from "~/types/catalogue";
+import type { SelectedConfiguration } from "~/types/commerce";
 import type {
+  DiamondQuality,
   ProductDetail,
   ProductImageAngle,
+  VariantPricingResult,
 } from "~/types/product-detail";
-import { INDIAN_RING_SIZES } from "~/utils/product-pricing";
+import { INDIAN_RING_SIZES, resolveVariantPricing } from "~/utils/product-pricing";
+import { resolveProductVariant } from "~/utils/product-url-state";
+
+function parseCatalogueDiamondQuality(spec?: string): DiamondQuality | undefined {
+  if (spec === "FG-SI" || spec === "GH-VS" || spec === "VVS" || spec === "VVS-EF") {
+    return spec;
+  }
+  return undefined;
+}
 
 function generateGalleryForProduct(assetKey: string, title: string): ProductImageAngle[] {
   return [
@@ -44,6 +55,25 @@ function generateGalleryForProduct(assetKey: string, title: string): ProductImag
   ];
 }
 
+function createProductImageMedia(
+  imageAssetKey: string,
+  title: string,
+  altText: string
+): {
+  imageAssetKey: string;
+  images: { primary: string; altText: string };
+  gallery: ProductImageAngle[];
+} {
+  return {
+    imageAssetKey,
+    images: {
+      primary: `/jawedjeweller/assets/products/${imageAssetKey}-pedestal.webp`,
+      altText,
+    },
+    gallery: generateGalleryForProduct(imageAssetKey, title),
+  };
+}
+
 /**
  * Flagship Representative Products for Phase 6.4 PDP
  */
@@ -51,6 +81,12 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
   // 1. DIAMOND RING: Noor Celestial Diamond Band
   "noor-celestial-diamond-band": {
     id: "prod-r01",
+    catalogueProductId: "prod-r01",
+    ...createProductImageMedia(
+      "prod-r01",
+      "Noor Celestial Diamond Band",
+      "Noor Celestial Diamond Band in 18KT Yellow Gold"
+    ),
     sku: "JJ-RG-101",
     slug: "noor-celestial-diamond-band",
     title: "Noor Celestial Diamond Band",
@@ -64,10 +100,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 42000,
     discountPercentage: 8,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/prod-r01-pedestal.webp",
-      altText: "Noor Celestial Diamond Band in 18KT Yellow Gold",
-    },
     badge: "Bestseller",
     rating: 4.9,
     reviewCount: 84,
@@ -91,7 +123,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     supportedMetals: ["Yellow Gold", "Rose Gold", "White Gold"],
     supportedPurities: ["14 KT", "18 KT"],
     supportedDiamondQualities: ["FG-SI", "GH-VS", "VVS"],
-    gallery: generateGalleryForProduct("prod-r01", "Noor Celestial Diamond Band"),
     variants: [
       // Yellow Gold
       {
@@ -257,8 +288,13 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
   // 2. GOLD RING: Virasat Fluted Gold Band
   "virasat-fluted-gold-band": {
-    id: "prod-r06",
-    sku: "JJ-RG-106",
+    id: "prod-r17",
+    ...createProductImageMedia(
+      "virasat-fluted-gold-band",
+      "Virasat Fluted Gold Band",
+      "Virasat Fluted Gold Band in 22KT Yellow Gold"
+    ),
+    sku: "JJ-RG-117",
     slug: "virasat-fluted-gold-band",
     title: "Virasat Fluted Gold Band",
     subtitle: "Architectural fluted gold band celebrating timeless Indian goldsmithing heritage",
@@ -270,10 +306,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 31000,
     discountPercentage: 8,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/virasat-fluted-gold-band-pedestal.webp",
-      altText: "Virasat Fluted Gold Band in 22KT Yellow Gold",
-    },
     badge: "Staff Pick",
     rating: 4.8,
     reviewCount: 42,
@@ -295,11 +327,10 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     defaultRingSize: 14,
     supportedMetals: ["Yellow Gold", "Rose Gold"],
     supportedPurities: ["18 KT", "22 KT"],
-    gallery: generateGalleryForProduct("virasat-fluted-gold-band", "Virasat Fluted Gold Band"),
     variants: [
       {
         id: "var-fluted-yg-22k",
-        sku: "JJ-RG-106-22KY",
+        sku: "JJ-RG-117-22KY",
         metal: "Yellow Gold",
         purity: "22 KT",
         netGoldWeightGrams: 3.5,
@@ -312,7 +343,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-fluted-yg-18k",
-        sku: "JJ-RG-106-18KY",
+        sku: "JJ-RG-117-18KY",
         metal: "Yellow Gold",
         purity: "18 KT",
         netGoldWeightGrams: 3.2,
@@ -325,7 +356,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-fluted-rg-18k",
-        sku: "JJ-RG-106-18KR",
+        sku: "JJ-RG-117-18KR",
         metal: "Rose Gold",
         purity: "18 KT",
         netGoldWeightGrams: 3.2,
@@ -341,7 +372,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       {
         title: "Product Summary",
         attributes: [
-          { name: "SKU", value: "JJ-RG-106" },
+          { name: "SKU", value: "JJ-RG-117" },
           { name: "Collection", value: "Virasat" },
           { name: "Style", value: "Fluted Gold Band" },
         ],
@@ -358,8 +389,13 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
   // 3. SOLITAIRE RING: Falak Solitaire Diamond Ring
   "falak-solitaire-diamond-ring": {
-    id: "prod-s01",
-    sku: "JJ-SOL-101",
+    id: "prod-s05",
+    ...createProductImageMedia(
+      "prod-s01",
+      "Falak Solitaire Diamond Ring",
+      "Falak Solitaire Diamond Ring in Platinum"
+    ),
+    sku: "JJ-SL-505",
     slug: "falak-solitaire-diamond-ring",
     title: "Falak Solitaire Diamond Ring",
     subtitle: "Majestic single-stone solitaire ring elevated in fine platinum and white gold prongs",
@@ -372,10 +408,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 125000,
     discountPercentage: 10,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/prod-s01-pedestal.webp",
-      altText: "Falak Solitaire Diamond Ring in Platinum",
-    },
     badge: "Trending",
     rating: 5.0,
     reviewCount: 31,
@@ -399,11 +431,10 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     supportedMetals: ["Platinum", "White Gold", "Yellow Gold"],
     supportedPurities: ["18 KT"],
     supportedDiamondQualities: ["GH-VS", "VVS"],
-    gallery: generateGalleryForProduct("prod-s01", "Falak Solitaire Diamond Ring"),
     variants: [
       {
         id: "var-sol-plat-vvs",
-        sku: "JJ-SOL-101-PT-VVS",
+        sku: "JJ-SL-505-PT-VVS",
         metal: "Platinum",
         purity: "18 KT",
         diamondQuality: "VVS",
@@ -420,7 +451,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-sol-plat-ghvs",
-        sku: "JJ-SOL-101-PT-GHVS",
+        sku: "JJ-SL-505-PT-GHVS",
         metal: "Platinum",
         purity: "18 KT",
         diamondQuality: "GH-VS",
@@ -437,7 +468,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-sol-wg-vvs",
-        sku: "JJ-SOL-101-18KW-VVS",
+        sku: "JJ-SL-505-18KW-VVS",
         metal: "White Gold",
         purity: "18 KT",
         diamondQuality: "VVS",
@@ -454,7 +485,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-sol-yg-vvs",
-        sku: "JJ-SOL-101-18KY-VVS",
+        sku: "JJ-SL-505-18KY-VVS",
         metal: "Yellow Gold",
         purity: "18 KT",
         diamondQuality: "VVS",
@@ -474,7 +505,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       {
         title: "Product Summary",
         attributes: [
-          { name: "SKU", value: "JJ-SOL-101" },
+          { name: "SKU", value: "JJ-SL-505" },
           { name: "Collection", value: "Falak Solitaires" },
           { name: "Style", value: "Classic 4-Prong Solitaire" },
         ],
@@ -492,8 +523,13 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
   // 4. EARRINGS: Noor Cascade Diamond Earrings
   "noor-cascade-diamond-earrings": {
-    id: "prod-e01",
-    sku: "JJ-ER-201",
+    id: "prod-e09",
+    ...createProductImageMedia(
+      "noor-cascade-diamond-earrings",
+      "Noor Cascade Diamond Earrings",
+      "Noor Cascade Diamond Earrings in 18KT Rose Gold"
+    ),
+    sku: "JJ-ER-209",
     slug: "noor-cascade-diamond-earrings",
     title: "Noor Cascade Diamond Earrings",
     subtitle: "Flowing drop earrings with hand-matched graduated round diamonds",
@@ -506,10 +542,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 49000,
     discountPercentage: 7,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/noor-cascade-diamond-earrings-pedestal.webp",
-      altText: "Noor Cascade Diamond Earrings in 18KT Rose Gold",
-    },
     badge: "Bestseller",
     rating: 4.9,
     reviewCount: 52,
@@ -529,11 +561,10 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     supportedMetals: ["Rose Gold", "Yellow Gold", "White Gold"],
     supportedPurities: ["14 KT", "18 KT"],
     supportedDiamondQualities: ["FG-SI", "GH-VS"],
-    gallery: generateGalleryForProduct("noor-cascade-diamond-earrings", "Noor Cascade Diamond Earrings"),
     variants: [
       {
         id: "var-er-rg-18k-fgsi",
-        sku: "JJ-ER-201-18KR-FGSI",
+        sku: "JJ-ER-209-18KR-FGSI",
         metal: "Rose Gold",
         purity: "18 KT",
         diamondQuality: "FG-SI",
@@ -549,7 +580,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-er-yg-18k-fgsi",
-        sku: "JJ-ER-201-18KY-FGSI",
+        sku: "JJ-ER-209-18KY-FGSI",
         metal: "Yellow Gold",
         purity: "18 KT",
         diamondQuality: "FG-SI",
@@ -565,7 +596,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-er-wg-18k-fgsi",
-        sku: "JJ-ER-201-18KW-FGSI",
+        sku: "JJ-ER-209-18KW-FGSI",
         metal: "White Gold",
         purity: "18 KT",
         diamondQuality: "FG-SI",
@@ -584,7 +615,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       {
         title: "Product Summary",
         attributes: [
-          { name: "SKU", value: "JJ-ER-201" },
+          { name: "SKU", value: "JJ-ER-209" },
           { name: "Collection", value: "Noor" },
           { name: "Fastening Type", value: "Secure Push Back Post" },
         ],
@@ -601,8 +632,13 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
   // 5. NECKLACE: Rani Sahiba Emerald Choker
   "rani-sahiba-emerald-choker": {
-    id: "prod-n01",
-    sku: "JJ-NK-301",
+    id: "prod-n09",
+    ...createProductImageMedia(
+      "prod-n01",
+      "Rani Sahiba Emerald Choker",
+      "Rani Sahiba Emerald Choker in 22KT Yellow Gold"
+    ),
+    sku: "JJ-NK-309",
     slug: "rani-sahiba-emerald-choker",
     title: "Rani Sahiba Emerald Choker",
     subtitle: "Regal choker necklace featuring emerald-tone cabochons and polki motifs (Demo model)",
@@ -614,10 +650,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 205000,
     discountPercentage: 9,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/prod-n01-pedestal.webp",
-      altText: "Rani Sahiba Emerald Choker in 22KT Yellow Gold",
-    },
     badge: "Trending",
     rating: 5.0,
     reviewCount: 28,
@@ -635,11 +667,10 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     defaultPurity: "22 KT",
     supportedMetals: ["Yellow Gold"],
     supportedPurities: ["22 KT", "18 KT"],
-    gallery: generateGalleryForProduct("prod-n01", "Rani Sahiba Emerald Choker"),
     variants: [
       {
         id: "var-nk-yg-22k",
-        sku: "JJ-NK-301-22KY",
+        sku: "JJ-NK-309-22KY",
         metal: "Yellow Gold",
         purity: "22 KT",
         netGoldWeightGrams: 28.5,
@@ -652,7 +683,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-nk-yg-18k",
-        sku: "JJ-NK-301-18KY",
+        sku: "JJ-NK-309-18KY",
         metal: "Yellow Gold",
         purity: "18 KT",
         netGoldWeightGrams: 25.0,
@@ -668,7 +699,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       {
         title: "Product Summary",
         attributes: [
-          { name: "SKU", value: "JJ-NK-301" },
+          { name: "SKU", value: "JJ-NK-309" },
           { name: "Collection", value: "Rani Sahiba Royal" },
           { name: "Choker Fit", value: "Adjustable Dori Cord" },
         ],
@@ -685,8 +716,13 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
   // 6. BRACELET: Noor Tennis Diamond Bracelet
   "noor-tennis-diamond-bracelet": {
-    id: "prod-b01",
-    sku: "JJ-BR-401",
+    id: "prod-b06",
+    ...createProductImageMedia(
+      "prod-b01",
+      "Noor Tennis Diamond Bracelet",
+      "Noor Tennis Diamond Bracelet in 18KT White Gold"
+    ),
+    sku: "JJ-BR-406",
     slug: "noor-tennis-diamond-bracelet",
     title: "Noor Tennis Diamond Bracelet",
     subtitle: "Continuous line bracelet set with fifty-two precision-set round brilliant diamonds",
@@ -699,10 +735,6 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     retailPrice: 96000,
     discountPercentage: 8,
     makingChargeOffer: "Flat 50% off Making Charges",
-    images: {
-      primary: "/jawedjeweller/assets/products/prod-b01-pedestal.webp",
-      altText: "Noor Tennis Diamond Bracelet in 18KT White Gold",
-    },
     badge: "Bestseller",
     rating: 4.9,
     reviewCount: 37,
@@ -722,11 +754,10 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
     supportedMetals: ["White Gold", "Yellow Gold", "Rose Gold"],
     supportedPurities: ["18 KT", "14 KT"],
     supportedDiamondQualities: ["FG-SI", "GH-VS"],
-    gallery: generateGalleryForProduct("prod-b01", "Noor Tennis Diamond Bracelet"),
     variants: [
       {
         id: "var-br-wg-18k-fgsi",
-        sku: "JJ-BR-401-18KW-FGSI",
+        sku: "JJ-BR-406-18KW-FGSI",
         metal: "White Gold",
         purity: "18 KT",
         diamondQuality: "FG-SI",
@@ -742,7 +773,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       },
       {
         id: "var-br-yg-18k-fgsi",
-        sku: "JJ-BR-401-18KY-FGSI",
+        sku: "JJ-BR-406-18KY-FGSI",
         metal: "Yellow Gold",
         purity: "18 KT",
         diamondQuality: "FG-SI",
@@ -761,7 +792,7 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
       {
         title: "Product Summary",
         attributes: [
-          { name: "SKU", value: "JJ-BR-401" },
+          { name: "SKU", value: "JJ-BR-406" },
           { name: "Collection", value: "Noor" },
           { name: "Clasp", value: "Double Safety Box Clasp" },
         ],
@@ -779,7 +810,8 @@ export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
 
 /**
  * Fallback generator for any catalogue product not explicitly in the detailed flagship record.
- * Ensures all 45 catalogue products load smoothly on `/product/:slug`.
+ * Preserves canonical catalogue identity, supported metal/purity, and distinct diamond grades
+ * without fabricating unsupported variants or synthetic diamond/gross-weight specifications.
  */
 export function getProductDetailBySlug(slug: string): ProductDetail | undefined {
   if (DETAILED_PRODUCTS[slug]) {
@@ -790,35 +822,54 @@ export function getProductDetailBySlug(slug: string): ProductDetail | undefined
   if (!catalogProduct) return undefined;
 
   const isRing = catalogProduct.category === "rings" || catalogProduct.category === "solitaires";
-  const supportedMetals: MetalType[] = ["Yellow Gold", "Rose Gold", "White Gold"];
-  const supportedPurities: GoldPurity[] =
-    catalogProduct.purity === "22 KT" ? ["22 KT", "18 KT"] : ["18 KT", "14 KT"];
+  const parsedDiamondQuality = parseCatalogueDiamondQuality(catalogProduct.diamondSpec);
+  const defaultRingSize = isRing
+    ? catalogProduct.ringSizes && catalogProduct.ringSizes.length > 0
+      ? catalogProduct.ringSizes.includes(12)
+        ? 12
+        : catalogProduct.ringSizes[0]
+      : 12
+    : undefined;
+
+  const colorHex =
+    catalogProduct.metal === "Platinum"
+      ? "#CBD5E1"
+      : catalogProduct.metal.includes("Rose")
+        ? "#F43F5E"
+        : catalogProduct.metal.includes("White")
+          ? "#94A3B8"
+          : "#D97706";
+
+  const isRatedFallbackDiamond =
+    parsedDiamondQuality !== undefined && parsedDiamondQuality !== "VVS-EF";
+  const imageAssetKey = catalogProduct.id;
 
   return {
     ...catalogProduct,
+    catalogueProductId: catalogProduct.id,
+    imageAssetKey,
     subtitle: `${catalogProduct.title} crafted in fine ${catalogProduct.metal} (${catalogProduct.purity})`,
     isRing,
     ringSizeOptions: isRing ? INDIAN_RING_SIZES : undefined,
     defaultMetal: catalogProduct.metal,
     defaultPurity: catalogProduct.purity,
-    defaultDiamondQuality: catalogProduct.diamondSpec ? "FG-SI" : undefined,
-    defaultRingSize: isRing ? 12 : undefined,
-    supportedMetals: [...supportedMetals],
-    supportedPurities: [...supportedPurities],
-    supportedDiamondQualities: catalogProduct.diamondSpec ? ["FG-SI", "GH-VS"] : undefined,
-    gallery: generateGalleryForProduct(catalogProduct.id, catalogProduct.title),
+    defaultDiamondQuality: parsedDiamondQuality,
+    defaultRingSize,
+    supportedMetals: [catalogProduct.metal],
+    supportedPurities: [catalogProduct.purity],
+    supportedDiamondQualities: parsedDiamondQuality ? [parsedDiamondQuality] : undefined,
+    gallery: generateGalleryForProduct(imageAssetKey, catalogProduct.title),
     variants: [
       {
         id: `var-${catalogProduct.id}-default`,
         sku: `${catalogProduct.sku}-DEF`,
         metal: catalogProduct.metal,
         purity: catalogProduct.purity,
-        diamondQuality: catalogProduct.diamondSpec ? "FG-SI" : undefined,
+        diamondQuality: parsedDiamondQuality,
+        diamondSpec: catalogProduct.diamondSpec,
         netGoldWeightGrams: catalogProduct.weightGrams,
-        grossWeightGrams: catalogProduct.weightGrams + 0.1,
-        diamondCaratWeight: catalogProduct.diamondSpec ? 0.2 : undefined,
-        diamondPieces: catalogProduct.diamondSpec ? 20 : undefined,
-        colorHex: catalogProduct.metal.includes("Rose") ? "#F43F5E" : catalogProduct.metal.includes("White") ? "#94A3B8" : "#D97706",
+        pricingOnlyCaratFallback: isRatedFallbackDiamond ? 0.2 : undefined,
+        colorHex,
         inStock: catalogProduct.inStock,
         readyToShip: catalogProduct.readyToShip,
         basePrice: catalogProduct.price,
@@ -840,8 +891,102 @@ export function getProductDetailBySlug(slug: string): ProductDetail | undefined
           { name: "Metal Tone", value: catalogProduct.metal },
           { name: "Gold Purity", value: catalogProduct.purity },
           { name: "Weight", value: `${catalogProduct.weightGrams} g` },
+          ...(parsedDiamondQuality
+            ? [{ name: "Diamond Grade", value: parsedDiamondQuality }]
+            : []),
         ],
       },
     ],
   };
 }
+
+/**
+ * Legacy pre-DEF-003 Stage 2 standalone IDs mapped by preserved public product slug.
+ * Used strictly to migrate/resolve persisted client records (such as Wishlist items)
+ * that reference both an old standalone ID and the preserved standalone slug.
+ */
+export const LEGACY_STANDALONE_DETAIL_IDS: Record<string, string> = {
+  "virasat-fluted-gold-band": "prod-r06",
+  "falak-solitaire-diamond-ring": "prod-s01",
+  "noor-cascade-diamond-earrings": "prod-e01",
+  "rani-sahiba-emerald-choker": "prod-n01",
+  "noor-tennis-diamond-bracelet": "prod-b01",
+};
+
+export interface DefaultProductConfigResolution {
+  detail?: ProductDetail;
+  configuration?: SelectedConfiguration;
+  pricing?: VariantPricingResult;
+  isAvailable: boolean;
+  isPurchasable: boolean;
+  unavailableReason?: string;
+}
+
+/**
+ * Resolves and strictly validates the explicit default configuration for a product
+ * without falling back to `variants[0]` or inventing an unsupported ring size.
+ */
+export function resolveDefaultProductConfiguration(
+  product: Pick<CatalogueProduct, "slug" | "inStock">,
+  options?: { requireRingSize?: boolean }
+): DefaultProductConfigResolution {
+  const detail = getProductDetailBySlug(product.slug);
+  if (!detail || !product.inStock || !detail.inStock) {
+    return {
+      detail,
+      isAvailable: false,
+      isPurchasable: false,
+      unavailableReason: "This creation is currently unavailable.",
+    };
+  }
+
+  const requireRingSize = options?.requireRingSize ?? detail.isRing;
+  const candidateConfig: SelectedConfiguration = {
+    metal: detail.defaultMetal,
+    purity: detail.defaultPurity,
+    diamondQuality: detail.defaultDiamondQuality,
+    ringSize: detail.isRing ? detail.defaultRingSize : undefined,
+  };
+
+  const variantResolution = resolveProductVariant(detail, candidateConfig, {
+    requireRingSize,
+  });
+
+  if (!variantResolution.isAvailable || !variantResolution.variant) {
+    return {
+      detail,
+      isAvailable: false,
+      isPurchasable: false,
+      unavailableReason: variantResolution.reason
+        ? `Default configuration unavailable (${variantResolution.reason}).`
+        : "Default configuration is currently unavailable.",
+    };
+  }
+
+  const pricing = resolveVariantPricing(
+    detail,
+    variantResolution.variant,
+    candidateConfig
+  );
+
+  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
+    return {
+      detail,
+      configuration: candidateConfig,
+      pricing,
+      isAvailable: true,
+      isPurchasable: false,
+      unavailableReason:
+        pricing.unavailableReason ||
+        "Pricing is unavailable for the default configuration.",
+    };
+  }
+
+  return {
+    detail,
+    configuration: candidateConfig,
+    pricing,
+    isAvailable: true,
+    isPurchasable: true,
+  };
+}
diff --git a/app/routes/orders.tsx b/app/routes/orders.tsx
index 6abaa3d..90d506e 100644
--- a/app/routes/orders.tsx
+++ b/app/routes/orders.tsx
@@ -17,8 +17,7 @@ import { LoyaltyTierBadge } from "~/components/home/LoyaltyTierBadge";
 import { LoyaltyTierProgressBar } from "~/components/home/LoyaltyTierProgressBar";
 import { useCart } from "~/context/cart-context";
 import { useCartUI } from "~/context/cart-ui-context";
-import { getProductDetailBySlug } from "~/data/product-detail";
-import type { SelectedConfiguration } from "~/types/commerce";
+import { resolveDefaultProductConfiguration } from "~/data/product-detail";
 
 type SortField = "date" | "total" | "orderNumber";
 type SortDirection = "asc" | "desc";
@@ -110,20 +109,12 @@ export default function OrderHistoryRoute({ loaderData }: { loaderData: { canoni
 
   const handleReorderItem = (order: PreviousPurchaseOrder, item: OrderedJewelleryLineItem) => {
     const key = `${order.orderNumber}-${item.productId}`;
-    const detail = getProductDetailBySlug(item.slug);
-    const firstVariant = detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
-    const isRing = detail
-      ? detail.isRing
-      : item.catalogueProduct.category === "rings" || item.catalogueProduct.category === "solitaires";
-
-    const config: SelectedConfiguration = {
-      metal: firstVariant?.metal ?? detail?.defaultMetal ?? item.catalogueProduct.metal,
-      purity: firstVariant?.purity ?? detail?.defaultPurity ?? item.catalogueProduct.purity,
-      diamondQuality: firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
-      ringSize: isRing ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12) : undefined,
-    };
-
-    addToCart(item.catalogueProduct, config, 1);
+    const resolvedDefault = resolveDefaultProductConfiguration(item.catalogueProduct);
+    if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
+      return;
+    }
+
+    addToCart(item.catalogueProduct, resolvedDefault.configuration, 1);
     setReorderedItemKeys((prev) => ({ ...prev, [key]: true }));
     openMiniCart();
 
@@ -448,26 +439,39 @@ export default function OrderHistoryRoute({ loaderData }: { loaderData: { canoni
                                       </span>
                                     </div>
 
-                                    <button
-                                      type="button"
-                                      onClick={() => handleReorderItem(order, item)}
-                                      className={`min-h-[40px] px-4 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
-                                        isReordered
-                                          ? "bg-emerald-700 text-white"
-                                          : "bg-[#064E3B] hover:bg-[#043327] text-white"
-                                      }`}
-                                    >
-                                      {isReordered ? (
-                                        <>
-                                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
-                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
-                                          </svg>
-                                          <span>Added to Bag</span>
-                                        </>
-                                      ) : (
-                                        <span>Reorder Item</span>
-                                      )}
-                                    </button>
+                                    {(() => {
+                                      const isItemPurchasable =
+                                        resolveDefaultProductConfiguration(
+                                          item.catalogueProduct,
+                                        ).isPurchasable;
+                                      return (
+                                        <button
+                                          type="button"
+                                          disabled={!isItemPurchasable}
+                                          onClick={() => handleReorderItem(order, item)}
+                                          className={`min-h-[40px] px-4 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 ${
+                                            !isItemPurchasable
+                                              ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
+                                              : isReordered
+                                                ? "bg-emerald-700 text-white cursor-pointer"
+                                                : "bg-[#064E3B] hover:bg-[#043327] text-white cursor-pointer"
+                                          }`}
+                                        >
+                                          {!isItemPurchasable ? (
+                                            <span>Unavailable</span>
+                                          ) : isReordered ? (
+                                            <>
+                                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
+                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
+                                              </svg>
+                                              <span>Added to Bag</span>
+                                            </>
+                                          ) : (
+                                            <span>Reorder Item</span>
+                                          )}
+                                        </button>
+                                      );
+                                    })()}
                                   </div>
                                 </div>
                               );
diff --git a/app/routes/product.tsx b/app/routes/product.tsx
index b38c08c..486782d 100644
--- a/app/routes/product.tsx
+++ b/app/routes/product.tsx
@@ -33,10 +33,11 @@ import type {
   ActiveVariantSelection,
   ProductDetail,
 } from "~/types/product-detail";
-import { calculatePriceBreakup } from "~/utils/product-pricing";
+import { resolveVariantPricing } from "~/utils/product-pricing";
 import {
   buildVariantSearchParams,
-  parseVariantParams,
+  parseVariantUrlState,
+  resolveProductVariant,
 } from "~/utils/product-url-state";
 import { buildPageMeta } from "~/utils/seo";
 import type { Route } from "./+types/product";
@@ -106,20 +107,22 @@ export function loader({ params, request }: Route.LoaderArgs) {
     return { product: null, slug, metaTags: notFoundMeta };
   }
 
-  const initialSelection = parseVariantParams(reqUrl.searchParams, product);
-  const matchedVariant =
-    product.variants.find(
-      (v) =>
-        v.metal === initialSelection.metal &&
-        v.purity === initialSelection.purity &&
-        (!initialSelection.diamondQuality ||
-          !v.diamondQuality ||
-          v.diamondQuality === initialSelection.diamondQuality),
-    ) || product.variants[0];
-  const initialBreakup = calculatePriceBreakup(
-    matchedVariant,
-    initialSelection.ringSize,
+  const urlState = parseVariantUrlState(reqUrl.searchParams, product);
+  const initialSelection = urlState.selection;
+  const variantResolution = resolveProductVariant(product, initialSelection, {
+    hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam,
+  });
+  const initialPricing = resolveVariantPricing(
+    product,
+    variantResolution.variant,
+    initialSelection,
+    { hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam }
   );
+  const metaPriceAmount = initialPricing.isPurchasable
+    ? initialPricing.pricingSource === "catalogue-vvs-ef-default"
+      ? (initialPricing.sellingPricePreGst ?? undefined)
+      : (initialPricing.totalWithGst ?? undefined)
+    : undefined;
 
   const metaTags = createLoaderMetaTags({
     title: `${product.title} — Jawed Jewellers Luxury Collection`,
@@ -128,12 +131,12 @@ export function loader({ params, request }: Route.LoaderArgs) {
     ogType: "product",
     ogImage: product.images.primary,
     ogImageAlt: product.images.altText || product.title,
-    priceAmount: initialBreakup.totalPrice,
+    priceAmount: metaPriceAmount,
     priceCurrency: "INR",
-    sku: matchedVariant.sku || product.sku,
+    sku: variantResolution.variant?.sku || product.sku,
     category: product.category,
     collection: product.collection,
-    inStock: matchedVariant.inStock,
+    inStock: Boolean(variantResolution.variant?.inStock && initialPricing.isPurchasable),
     keywords: [
       product.title,
       `${initialSelection.purity} ${initialSelection.metal}`,
@@ -217,16 +220,28 @@ function ActiveProductDetailView({
 }) {
   const [searchParams, setSearchParams] = useSearchParams();
 
+  const initialUrlState = React.useMemo(
+    () => parseVariantUrlState(searchParams, product),
+    [searchParams, product]
+  );
+
   // Read initial selection from URL query parameters (or product defaults)
-  const [selection, setSelection] = React.useState<ActiveVariantSelection>(() =>
-    parseVariantParams(searchParams, product)
+  const [selection, setSelection] = React.useState<ActiveVariantSelection>(
+    () => initialUrlState.selection
+  );
+  const [hasUnsupportedUrlParam, setHasUnsupportedUrlParam] = React.useState<boolean>(
+    () => initialUrlState.hasUnsupportedUrlParam
+  );
+  const [requestedUrlSummary, setRequestedUrlSummary] = React.useState<string | undefined>(
+    () => initialUrlState.requestedSummary
   );
 
   // Sync state when URL search params change (e.g. Browser Back/Forward or direct link)
   React.useEffect(() => {
-    const parsed = parseVariantParams(searchParams, product);
-    setSelection(parsed);
-  }, [searchParams, product]);
+    setSelection(initialUrlState.selection);
+    setHasUnsupportedUrlParam(initialUrlState.hasUnsupportedUrlParam);
+    setRequestedUrlSummary(initialUrlState.requestedSummary);
+  }, [initialUrlState]);
 
   // Cart & Wishlist context integration
   const { addToCart } = useCart();
@@ -242,28 +257,37 @@ function ActiveProductDetailView({
     wishlistAction?: "saved" | "removed";
   } | null>(null);
 
-  // Find active variant matching current selection
-  const activeVariant = React.useMemo(() => {
-    const found = product.variants.find((v) => {
-      const matchMetal = v.metal === selection.metal;
-      const matchPurity = v.purity === selection.purity;
-      const matchDiamond =
-        !selection.diamondQuality ||
-        !v.diamondQuality ||
-        v.diamondQuality === selection.diamondQuality;
-      return matchMetal && matchPurity && matchDiamond;
-    });
-    return found || product.variants[0];
-  }, [product.variants, selection]);
+  // Strict variant resolution (never silently falls back to variants[0])
+  const variantResolution = React.useMemo(
+    () =>
+      resolveProductVariant(product, selection, {
+        hasUnsupportedUrlParam,
+      }),
+    [product, selection, hasUnsupportedUrlParam]
+  );
+  const activeVariant = variantResolution.variant;
+
+  // Deterministic pricing resolution with explicit provenance
+  const pricing = React.useMemo(
+    () =>
+      resolveVariantPricing(product, activeVariant, selection, {
+        hasUnsupportedUrlParam,
+      }),
+    [product, activeVariant, selection, hasUnsupportedUrlParam]
+  );
 
-  // Calculate deterministic price breakup
-  const priceBreakup = React.useMemo(() => {
-    return calculatePriceBreakup(activeVariant, selection.ringSize);
-  }, [activeVariant, selection.ringSize]);
+  const displayedPdpPrice = React.useMemo(() => {
+    if (!pricing.isPurchasable) return null;
+    return pricing.pricingSource === "catalogue-vvs-ef-default"
+      ? pricing.sellingPricePreGst
+      : pricing.totalWithGst;
+  }, [pricing]);
 
   // Update selection and sync URL query parameters
   const handleSelectionChange = (newSelection: ActiveVariantSelection) => {
     setSelection(newSelection);
+    setHasUnsupportedUrlParam(false);
+    setRequestedUrlSummary(undefined);
     if (newSelection.ringSize) {
       setHasRingSizeError(false);
     }
@@ -272,8 +296,17 @@ function ActiveProductDetailView({
     setSearchParams(newParams);
   };
 
-  // Add to Bag action handler (requires ring size on rings)
+  // Add to Bag action handler (requires valid supported priced variant and ring size on rings)
   const handleAddToBag = () => {
+    if (
+      !variantResolution.isAvailable ||
+      !activeVariant ||
+      !pricing.isPurchasable ||
+      pricing.sellingPricePreGst === null
+    ) {
+      return;
+    }
+
     if (product.isRing && !selection.ringSize) {
       setHasRingSizeError(true);
       // Scroll into view
@@ -290,8 +323,8 @@ function ActiveProductDetailView({
         title: product.title,
         category: product.category,
         images: product.images,
-        price: priceBreakup.subtotal,
-        retailPrice: activeVariant.retailPrice || product.retailPrice,
+        price: pricing.sellingPricePreGst,
+        retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
         sku: activeVariant.sku || product.sku,
         isRing: product.isRing,
       },
@@ -309,8 +342,11 @@ function ActiveProductDetailView({
     }
   };
 
-  // Wishlist toggle handler
+  // Wishlist toggle handler (prevents saving unsupported configurations)
   const handleAddToWishlist = () => {
+    if (!isWishlisted && !variantResolution.isAvailable) {
+      return;
+    }
     const wasWishlisted = isWishlisted;
     toggleWishlist(product, {
       metal: selection.metal,
@@ -333,30 +369,34 @@ function ActiveProductDetailView({
         ogType="product"
         ogImage={product.images.primary}
         ogImageAlt={product.images.altText || product.title}
-        priceAmount={priceBreakup.totalPrice}
+        priceAmount={displayedPdpPrice ?? undefined}
         priceCurrency="INR"
-        sku={activeVariant.sku || product.sku}
+        sku={activeVariant?.sku || product.sku}
         category={product.category}
-        inStock={activeVariant.inStock}
+        inStock={Boolean(activeVariant?.inStock && pricing.isPurchasable)}
         jsonLd={{
           "@context": "https://schema.org",
           "@type": "Product",
           name: product.title,
           description: product.subtitle,
-          sku: activeVariant.sku || product.sku,
+          sku: activeVariant?.sku || product.sku,
           image: product.images.primary,
           brand: {
             "@type": "Brand",
             name: "Jawed Jewellers",
           },
-          offers: {
-            "@type": "Offer",
-            priceCurrency: "INR",
-            price: priceBreakup.totalPrice,
-            availability: activeVariant.inStock
-              ? "https://schema.org/InStock"
-              : "https://schema.org/OutOfStock",
-          },
+          ...(displayedPdpPrice !== null && activeVariant
+            ? {
+                offers: {
+                  "@type": "Offer",
+                  priceCurrency: "INR",
+                  price: displayedPdpPrice,
+                  availability: activeVariant.inStock
+                    ? "https://schema.org/InStock"
+                    : "https://schema.org/OutOfStock",
+                },
+              }
+            : {}),
         }}
       />
       <GlobalHeader />
@@ -376,7 +416,7 @@ function ActiveProductDetailView({
           >
             {/* Gallery Viewport and Thumbnails */}
             <ProductGallery
-              images={activeVariant.images || product.gallery}
+              images={activeVariant?.images || product.gallery}
               productTitle={product.title}
             />
 
@@ -404,8 +444,13 @@ function ActiveProductDetailView({
 
             {/* Price section with disclosures */}
             <ProductPrice
-              sellingPrice={priceBreakup.totalPrice}
-              retailPrice={activeVariant.retailPrice}
+              sellingPrice={displayedPdpPrice}
+              retailPrice={pricing.retailPrice}
+              pricingSource={pricing.pricingSource}
+              gstAmount={pricing.gstAmount}
+              totalWithGst={pricing.totalWithGst}
+              priceLabel={pricing.priceLabel}
+              unavailableReason={pricing.unavailableReason}
               makingChargeOffer={product.makingChargeOffer}
               isBreakdownOpen={isBreakdownOpen}
               onToggleBreakdown={() => setIsBreakdownOpen((prev) => !prev)}
@@ -413,7 +458,8 @@ function ActiveProductDetailView({
 
             {/* Collapsible itemized price breakup */}
             <PriceBreakdown
-              breakup={priceBreakup}
+              breakup={pricing.breakup}
+              pricing={pricing}
               isOpen={isBreakdownOpen}
               onToggle={() => setIsBreakdownOpen((prev) => !prev)}
             />
@@ -427,6 +473,9 @@ function ActiveProductDetailView({
               onAddToWishlist={handleAddToWishlist}
               isWishlisted={isWishlisted}
               hasRingSizeError={hasRingSizeError}
+              hasUnsupportedUrlParam={hasUnsupportedUrlParam}
+              requestedUrlSummary={requestedUrlSummary}
+              pricing={pricing}
             />
 
             {/* Simulated Indian PIN code delivery checker */}
@@ -462,11 +511,14 @@ function ActiveProductDetailView({
 
       {/* MOBILE STICKY PURCHASE ACTION BAR (< 768px) */}
       <StickyMobilePurchaseBar
-        sellingPrice={priceBreakup.totalPrice}
-        retailPrice={activeVariant.retailPrice}
+        sellingPrice={displayedPdpPrice}
+        retailPrice={pricing.retailPrice}
         onAddToBag={handleAddToBag}
         onAddToWishlist={handleAddToWishlist}
         isWishlisted={isWishlisted}
+        isPurchasable={pricing.isPurchasable}
+        canWishlist={variantResolution.isAvailable}
+        isCataloguePreGst={pricing.pricingSource === "catalogue-vvs-ef-default"}
       />
 
       {/* DEMONSTRATION FEEDBACK MODAL (Bag / Wishlist) */}
@@ -477,7 +529,7 @@ function ActiveProductDetailView({
         wishlistAction={feedbackModal?.wishlistAction || "saved"}
         product={product}
         selection={selection}
-        activePrice={priceBreakup.totalPrice}
+        activePrice={displayedPdpPrice}
       />
 
       <FooterFoundation />
diff --git a/app/routes/wishlist.tsx b/app/routes/wishlist.tsx
index ce9a54f..929525d 100644
--- a/app/routes/wishlist.tsx
+++ b/app/routes/wishlist.tsx
@@ -14,11 +14,22 @@ import { GlobalHeader } from "~/components/navigation/global-header";
 import { useCart } from "~/context/cart-context";
 import { useWishlist } from "~/context/wishlist-context";
 import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
-import { getProductDetailBySlug } from "~/data/product-detail";
+import {
+  getProductDetailBySlug,
+  LEGACY_STANDALONE_DETAIL_IDS,
+} from "~/data/product-detail";
 import type { CatalogueProduct } from "~/types/catalogue";
 import type { SelectedConfiguration, WishlistItem } from "~/types/commerce";
-import { calculatePriceBreakup, formatCurrencyINR } from "~/utils/product-pricing";
-import { METAL_TO_SLUG_MAP, PURITY_TO_SLUG_MAP } from "~/utils/product-url-state";
+import {
+  formatCurrencyINR,
+  resolveVariantPricing,
+} from "~/utils/product-pricing";
+import {
+  DIAMOND_TO_SLUG_MAP,
+  METAL_TO_SLUG_MAP,
+  PURITY_TO_SLUG_MAP,
+  resolveProductVariant,
+} from "~/utils/product-url-state";
 
 export function meta() {
   return [
@@ -49,22 +60,91 @@ export default function WishlistRoute() {
   >({});
   const [transferringMap, setTransferringMap] = React.useState<Record<string, boolean>>({});
 
-  // Helper to resolve canonical product data against synthetic catalogue
+  // Helper to resolve canonical product data strictly by slug + verified identity
   const resolveCanonical = React.useCallback((item: WishlistItem) => {
-    const canonical = SYNTHETIC_CATALOGUE_PRODUCTS.find(
-      (p) => p.id === item.productId || p.slug === item.productSlug
+    const slugCatalog = SYNTHETIC_CATALOGUE_PRODUCTS.find(
+      (p) => p.slug === item.productSlug
     );
+    const slugDetail = getProductDetailBySlug(item.productSlug);
+
+    let isIdentityValid = false;
+    if (slugCatalog) {
+      isIdentityValid = item.productId === slugCatalog.id;
+    } else if (slugDetail) {
+      const legacyId = LEGACY_STANDALONE_DETAIL_IDS[slugDetail.slug];
+      isIdentityValid =
+        item.productId === slugDetail.id ||
+        (legacyId !== undefined && item.productId === legacyId);
+    }
 
-    const title = canonical ? canonical.title : item.title;
-    const slug = canonical ? canonical.slug : item.productSlug;
-    const price = canonical ? canonical.price : item.basePrice;
-    const retailPrice = canonical ? canonical.retailPrice : item.retailPrice;
-    const image = canonical ? canonical.images.primary : item.primaryImage;
-    const category = canonical ? canonical.category : item.category;
+    const canonical = isIdentityValid ? slugCatalog : undefined;
+    const detail = isIdentityValid ? slugDetail : undefined;
+    const sourceProduct = canonical || detail;
+
+    const title = sourceProduct ? sourceProduct.title : item.title;
+    const slug = sourceProduct ? sourceProduct.slug : item.productSlug;
+    let price: number | null = sourceProduct ? sourceProduct.price : item.basePrice;
+    let retailPrice: number | null = sourceProduct
+      ? sourceProduct.retailPrice
+      : item.retailPrice;
+    const image = sourceProduct ? sourceProduct.images.primary : item.primaryImage;
+    const category = sourceProduct ? sourceProduct.category : item.category;
+
+    // Availability evaluation: unavailable if identity conflicts, product missing, or out of stock
+    const isUnavailable =
+      !isIdentityValid ||
+      !sourceProduct ||
+      sourceProduct.inStock === false ||
+      (detail ? detail.inStock === false : false);
+
+    let pricingSource: "catalogue-vvs-ef-default" | "standard" | "price-unavailable" =
+      "standard";
+    if (!isUnavailable && detail) {
+      const cardSelection = item.preferredConfiguration
+        ? {
+            metal: item.preferredConfiguration.metal,
+            purity: item.preferredConfiguration.purity,
+            diamondQuality: item.preferredConfiguration.diamondQuality,
+            ringSize: item.preferredConfiguration.ringSize,
+          }
+        : {
+            metal: detail.defaultMetal,
+            purity: detail.defaultPurity,
+            diamondQuality: detail.defaultDiamondQuality,
+            ringSize: detail.isRing ? detail.defaultRingSize : undefined,
+          };
+
+      const isVvsEfConfiguration =
+        item.preferredConfiguration?.diamondQuality === "VVS-EF" ||
+        detail.defaultDiamondQuality === "VVS-EF";
+
+      const variantResolution = resolveProductVariant(detail, cardSelection, {
+        requireRingSize: false,
+      });
+      const pricingResult = resolveVariantPricing(
+        detail,
+        variantResolution.variant,
+        cardSelection
+      );
 
-    // Availability evaluation: unavailable if not found in catalog or inStock is false
-    const detail = getProductDetailBySlug(slug);
-    const isUnavailable = !canonical || canonical.inStock === false || (detail && detail.inStock === false);
+      if (
+        pricingResult.pricingSource === "catalogue-vvs-ef-default" &&
+        pricingResult.sellingPricePreGst !== null
+      ) {
+        pricingSource = "catalogue-vvs-ef-default";
+        price = pricingResult.sellingPricePreGst;
+        retailPrice = pricingResult.sellingPricePreGst;
+      } else if (
+        !variantResolution.isAvailable ||
+        !pricingResult.isPurchasable ||
+        pricingResult.sellingPricePreGst === null ||
+        isVvsEfConfiguration
+      ) {
+        pricingSource = "price-unavailable";
+        price = null;
+        retailPrice = null;
+      }
+    }
 
     // Build URL, preserving preferred variant query parameters if present
     let url = `/product/${slug}`;
@@ -77,7 +157,11 @@ export default function WishlistRoute() {
         params.set("purity", PURITY_TO_SLUG_MAP[item.preferredConfiguration.purity] || "18kt");
       }
       if (item.preferredConfiguration.diamondQuality) {
-        params.set("diamond", item.preferredConfiguration.diamondQuality.toLowerCase());
+        params.set(
+          "diamond",
+          DIAMOND_TO_SLUG_MAP[item.preferredConfiguration.diamondQuality] ||
+            item.preferredConfiguration.diamondQuality.toLowerCase()
+        );
       }
       if (item.preferredConfiguration.ringSize) {
         params.set("size", item.preferredConfiguration.ringSize.toString());
@@ -93,6 +177,7 @@ export default function WishlistRoute() {
       slug,
       price,
       retailPrice,
+      pricingSource,
       image,
       category,
       url,
@@ -110,7 +195,7 @@ export default function WishlistRoute() {
       const canonical = resolveCanonical(item);
 
       // 1. Availability check
-      if (canonical.isUnavailable) {
+      if (canonical.isUnavailable || !canonical.detail) {
         setFeedbackMap((prev) => ({
           ...prev,
           [item.productId]: { type: "error", message: "This creation is currently unavailable." },
@@ -119,64 +204,79 @@ export default function WishlistRoute() {
       }
 
       const detail = canonical.detail;
-      const isRing = detail ? detail.isRing : item.category === "rings";
+      const isRing = detail.isRing;
       const ringSize = item.preferredConfiguration?.ringSize;
 
       // 2. Canonical ring check: require explicit ring size selection if missing
       if (isRing && (ringSize === undefined || ringSize === null || isNaN(ringSize))) {
-        setConfigModalProduct(canonical.canonical || null);
+        setConfigModalProduct(canonical.canonical || detail);
         setConfigModalInitialSelection(
-          item.preferredConfiguration ||
-            (detail
-              ? {
-                  metal: detail.defaultMetal,
-                  purity: detail.defaultPurity,
-                  diamondQuality: detail.defaultDiamondQuality,
-                }
-              : undefined)
+          item.preferredConfiguration || {
+            metal: detail.defaultMetal,
+            purity: detail.defaultPurity,
+            diamondQuality: detail.defaultDiamondQuality,
+          }
         );
         setConfigModalTargetItemId(item.productId);
         return;
       }
 
-      // 3. Configuration construction
+      // 3. Configuration construction & strict variant/pricing validation (no variants[0] fallback)
       const configuration: SelectedConfiguration = {
-        metal: item.preferredConfiguration?.metal || detail?.defaultMetal || "Yellow Gold",
-        purity: item.preferredConfiguration?.purity || detail?.defaultPurity || "18 KT",
-        diamondQuality: item.preferredConfiguration?.diamondQuality || detail?.defaultDiamondQuality,
+        metal: item.preferredConfiguration?.metal || detail.defaultMetal,
+        purity: item.preferredConfiguration?.purity || detail.defaultPurity,
+        diamondQuality: item.preferredConfiguration?.diamondQuality ?? detail.defaultDiamondQuality,
         ringSize,
       };
 
-      const activeVariant =
-        detail?.variants.find((v) => {
-          const matchMetal = v.metal === configuration.metal;
-          const matchPurity = v.purity === configuration.purity;
-          const matchDiamond =
-            !configuration.diamondQuality ||
-            !v.diamondQuality ||
-            v.diamondQuality === configuration.diamondQuality;
-          return matchMetal && matchPurity && matchDiamond;
-        }) || detail?.variants[0];
-
-      const priceBreakup = activeVariant
-        ? calculatePriceBreakup(activeVariant, configuration.ringSize)
-        : null;
+      const variantResolution = resolveProductVariant(detail, configuration, {
+        requireRingSize: isRing,
+      });
+
+      if (!variantResolution.isAvailable || !variantResolution.variant) {
+        setFeedbackMap((prev) => ({
+          ...prev,
+          [item.productId]: {
+            type: "error",
+            message: "Saved configuration is currently unavailable for this design.",
+          },
+        }));
+        return;
+      }
+
+      const pricing = resolveVariantPricing(
+        detail,
+        variantResolution.variant,
+        configuration
+      );
+      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
+        setFeedbackMap((prev) => ({
+          ...prev,
+          [item.productId]: {
+            type: "error",
+            message:
+              pricing.unavailableReason ||
+              "Pricing is unavailable for the saved configuration.",
+          },
+        }));
+        return;
+      }
 
       setTransferringMap((prev) => ({ ...prev, [item.productId]: true }));
 
       // 4. Cart mutation via canonical addToCart
       const res = addToCart(
         {
-          id: item.productId,
-          slug: item.productSlug,
+          id: detail.id,
+          slug: detail.slug,
           title: canonical.title,
           category: canonical.category,
           images: {
-            primary: detail ? detail.images.primary : item.primaryImage,
+            primary: detail.images.primary,
           },
-          price: priceBreakup ? priceBreakup.subtotal : canonical.price,
-          retailPrice: activeVariant?.retailPrice || canonical.retailPrice,
-          sku: activeVariant?.sku || detail?.sku || "DEMO-SKU",
+          price: pricing.sellingPricePreGst,
+          retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
+          sku: variantResolution.variant.sku || detail.sku,
           isRing,
         },
         configuration,
@@ -317,7 +417,17 @@ export default function WishlistRoute() {
           >
             {items.map((item) => {
               const canonical = resolveCanonical(item);
-              const hasDiscount = canonical.retailPrice > canonical.price;
+              const isVvsEfCatalogue =
+                canonical.pricingSource === "catalogue-vvs-ef-default";
+              const isPriceUnavailable =
+                canonical.pricingSource === "price-unavailable" ||
+                canonical.price === null;
+              const hasDiscount =
+                !isVvsEfCatalogue &&
+                !isPriceUnavailable &&
+                canonical.retailPrice !== null &&
+                canonical.price !== null &&
+                canonical.retailPrice > canonical.price;
               const feedback = feedbackMap[item.productId];
               const isTransferring = transferringMap[item.productId];
 
@@ -382,17 +492,37 @@ export default function WishlistRoute() {
                   <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                     <div>
                       {/* Price row */}
-                      <div className="flex items-baseline gap-2 mb-1">
-                        <span
-                          data-testid={`wishlist-price-${item.productId}`}
-                          className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight font-sans"
-                        >
-                          {formatCurrencyINR(canonical.price)}
-                        </span>
-                        {hasDiscount && (
-                          <span className="text-xs text-[#94A3B8] line-through font-sans">
-                            {formatCurrencyINR(canonical.retailPrice)}
+                      <div className="flex items-baseline flex-wrap gap-2 mb-1">
+                        {isPriceUnavailable ? (
+                          <span
+                            data-testid={`wishlist-price-${item.productId}`}
+                            className="text-sm sm:text-base font-semibold text-[#B91C1C] tracking-tight font-sans"
+                          >
+                            Price Unavailable
                           </span>
+                        ) : (
+                          <>
+                            <span
+                              data-testid={`wishlist-price-${item.productId}`}
+                              className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight font-sans"
+                            >
+                              {formatCurrencyINR(canonical.price!)}
+                            </span>
+                            {isVvsEfCatalogue ? (
+                              <span
+                                data-testid={`wishlist-pre-gst-label-${item.productId}`}
+                                className="text-[11px] font-medium text-[#64748B] font-sans"
+                              >
+                                Pre-GST (Catalogue Price)
+                              </span>
+                            ) : (
+                              hasDiscount && (
+                                <span className="text-xs text-[#94A3B8] line-through font-sans">
+                                  {formatCurrencyINR(canonical.retailPrice!)}
+                                </span>
+                              )
+                            )}
+                          </>
                         )}
                       </div>
 
diff --git a/app/types/product-detail.ts b/app/types/product-detail.ts
index 694d814..3e9f2cc 100644
--- a/app/types/product-detail.ts
+++ b/app/types/product-detail.ts
@@ -9,7 +9,7 @@ import type {
   GoldPurity,
 } from "~/types/catalogue";
 
-export type DiamondQuality = "FG-SI" | "GH-VS" | "VVS";
+export type DiamondQuality = "FG-SI" | "GH-VS" | "VVS" | "VVS-EF";
 
 export interface ProductImageAngle {
   id: string;
@@ -34,9 +34,14 @@ export interface ProductVariantOption {
   purity: GoldPurity;
   diamondQuality?: DiamondQuality;
   netGoldWeightGrams: number;
-  grossWeightGrams: number;
+  grossWeightGrams?: number;
   diamondCaratWeight?: number;
   diamondPieces?: number;
+  /**
+   * @deprecated Temporary Stage 2 internal pricing-only input for rated non-VVS-EF fallback items.
+   * Never display as a verified product specification. Remove in Stage 3 Option A pricing.
+   */
+  pricingOnlyCaratFallback?: number;
   diamondSpec?: string;
   colorHex: string;
   inStock: boolean;
@@ -72,6 +77,10 @@ export interface ProductSpecificationSection {
 
 export interface ProductDetail extends CatalogueProduct {
   subtitle: string;
+  /** Explicit canonical catalogue product ID when backed by SYNTHETIC_CATALOGUE_PRODUCTS. */
+  catalogueProductId?: string;
+  /** Stable media asset key decoupled from canonical product ID. */
+  imageAssetKey?: string;
   gallery: ProductImageAngle[];
   supportedMetals: MetalType[];
   supportedPurities: GoldPurity[];
@@ -93,6 +102,46 @@ export interface ActiveVariantSelection {
   ringSize?: number;
 }
 
+export type VariantResolutionReason =
+  | "product-unavailable"
+  | "invalid-url-param"
+  | "unsupported-combination"
+  | "missing-ring-size"
+  | "invalid-ring-size"
+  | "variant-out-of-stock";
+
+export interface VariantResolutionResult {
+  variant: ProductVariantOption | null;
+  isAvailable: boolean;
+  reason?: VariantResolutionReason;
+}
+
+export interface ParsedVariantUrlState {
+  selection: ActiveVariantSelection;
+  hasUnsupportedUrlParam: boolean;
+  unsupportedParams: ("metal" | "purity" | "diamond" | "size")[];
+  requestedSummary?: string;
+}
+
+export type VariantPricingSource =
+  | "formula"
+  | "catalogue-vvs-ef-default"
+  | "unsupported-variant"
+  | "price-unavailable";
+
+export interface VariantPricingResult {
+  pricingSource: VariantPricingSource;
+  isPurchasable: boolean;
+  isPreGst: boolean;
+  sellingPricePreGst: number | null;
+  gstAmount: number | null;
+  totalWithGst: number | null;
+  retailPrice: number | null;
+  breakup: PriceBreakupDetails | null;
+  priceLabel: string;
+  unavailableReason?: string;
+}
+
 export interface PincodeDeliveryResult {
   pincode: string;
   isValid: boolean;
diff --git a/app/utils/product-pricing.ts b/app/utils/product-pricing.ts
index 7552530..60fb469 100644
--- a/app/utils/product-pricing.ts
+++ b/app/utils/product-pricing.ts
@@ -6,11 +6,15 @@
  * Not a live bullion quotation or financial billing calculation.
  */
 
+import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
 import type {
+  ActiveVariantSelection,
   DiamondQuality,
   PriceBreakupDetails,
+  ProductDetail,
   ProductVariantOption,
   RingSizeOption,
+  VariantPricingResult,
 } from "~/types/product-detail";
 
 /**
@@ -80,15 +84,17 @@ export const SYNTHETIC_METAL_RATES: Record<string, { ratePerGram: number; purity
 
 /**
  * Synthetic diamond quality multipliers per carat (INR)
+ * Note: VVS-EF intentionally has no synthetic rate here (Option B Stage 2 contract).
  */
-export const SYNTHETIC_DIAMOND_RATES: Record<DiamondQuality, number> = {
+export const SYNTHETIC_DIAMOND_RATES: Partial<Record<DiamondQuality, number>> = {
   "FG-SI": 95000,
   "GH-VS": 115000,
-  "VVS": 145000,
+  VVS: 145000,
 };
 
 /**
  * Calculates deterministic synthetic price breakup based on variant and optional ring size.
+ * Rejects unrated diamond grades (such as VVS-EF) instead of falling back to ₹95,000.
  */
 export function calculatePriceBreakup(
   variant: ProductVariantOption,
@@ -101,7 +107,7 @@ export function calculatePriceBreakup(
       ? SYNTHETIC_METAL_RATES["Platinum"]
       : SYNTHETIC_METAL_RATES[variant.purity] || SYNTHETIC_METAL_RATES["18 KT"];
 
-  // Size weight adjustment (benchmark Size 12 = base weight, ~0.06g delta per size index)
+  // Size weight adjustment (benchmark Size 12 = base weight, ~0.065g delta per size index)
   let adjustedGoldWeight = variant.netGoldWeightGrams;
   if (ringSize && ringSize !== 12) {
     const sizeDelta = ringSize - 12;
@@ -111,12 +117,18 @@ export function calculatePriceBreakup(
   // Metal Value = Net Gold Weight * Rate per gram
   const metalValue = Math.round(adjustedGoldWeight * metalInfo.ratePerGram);
 
-  // Diamond Value
+  // Diamond Value (supports internal Stage 2 pricing-only fallback for rated grades only)
   let diamondValue = 0;
-  if (variant.diamondCaratWeight && variant.diamondCaratWeight > 0) {
-    const quality = variant.diamondQuality || "FG-SI";
-    const caratRate = SYNTHETIC_DIAMOND_RATES[quality] || 95000;
-    diamondValue = Math.round(variant.diamondCaratWeight * caratRate);
+  const effectiveCaratWeight = variant.diamondCaratWeight ?? variant.pricingOnlyCaratFallback;
+  if (effectiveCaratWeight && effectiveCaratWeight > 0) {
+    const quality = variant.diamondQuality;
+    const caratRate = quality ? SYNTHETIC_DIAMOND_RATES[quality] : undefined;
+    if (caratRate === undefined) {
+      throw new Error(
+        `No synthetic diamond rate is defined for quality "${quality ?? "unspecified"}".`
+      );
+    }
+    diamondValue = Math.round(effectiveCaratWeight * caratRate);
   }
 
   // Making charges: based on metal weight, with 50% promotional discount
@@ -150,6 +162,133 @@ export function calculatePriceBreakup(
   };
 }
 
+/**
+ * Narrow Option B Stage 2 pricing resolver with explicit provenance.
+ * - Uses matching CatalogueProduct.price (pre-GST) strictly for verified default VVS-EF variants.
+ * - Never invents a VVS-EF rate or falls back to ₹95,000.
+ * - Preserves existing formula pricing for rated diamond grades and non-diamond variants.
+ */
+export function resolveVariantPricing(
+  product: ProductDetail,
+  variant: ProductVariantOption | null,
+  selection?: Partial<ActiveVariantSelection>,
+  options?: { hasUnsupportedUrlParam?: boolean }
+): VariantPricingResult {
+  if (options?.hasUnsupportedUrlParam || !variant || !product.inStock || !variant.inStock) {
+    return {
+      pricingSource: "unsupported-variant",
+      isPurchasable: false,
+      isPreGst: true,
+      sellingPricePreGst: null,
+      gstAmount: null,
+      totalWithGst: null,
+      retailPrice: null,
+      breakup: null,
+      priceLabel: "Configuration Unavailable",
+      unavailableReason: "The selected configuration is not supported for this piece.",
+    };
+  }
+
+  const isExplicitVariant = product.variants.some((v) => v.id === variant.id);
+  if (!isExplicitVariant) {
+    return {
+      pricingSource: "unsupported-variant",
+      isPurchasable: false,
+      isPreGst: true,
+      sellingPricePreGst: null,
+      gstAmount: null,
+      totalWithGst: null,
+      retailPrice: null,
+      breakup: null,
+      priceLabel: "Configuration Unavailable",
+      unavailableReason: "The selected variant is not explicitly supported.",
+    };
+  }
+
+  if (variant.diamondQuality && SYNTHETIC_DIAMOND_RATES[variant.diamondQuality] === undefined) {
+    if (variant.diamondQuality !== "VVS-EF") {
+      return {
+        pricingSource: "price-unavailable",
+        isPurchasable: false,
+        isPreGst: true,
+        sellingPricePreGst: null,
+        gstAmount: null,
+        totalWithGst: null,
+        retailPrice: null,
+        breakup: null,
+        priceLabel: "Pricing Unavailable",
+        unavailableReason: `No verified pricing source is available for diamond grade ${variant.diamondQuality}.`,
+      };
+    }
+
+    // Strict 6-point verification for narrow Option B VVS-EF catalogue selling price
+    const catalogProduct = product.catalogueProductId
+      ? SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === product.catalogueProductId)
+      : undefined;
+
+    const isVerifiedDefaultVvsEf =
+      Boolean(catalogProduct) &&
+      catalogProduct !== undefined &&
+      product.catalogueProductId === catalogProduct.id &&
+      product.id === catalogProduct.id &&
+      product.sku === catalogProduct.sku &&
+      product.slug === catalogProduct.slug &&
+      variant.metal === catalogProduct.metal &&
+      variant.purity === catalogProduct.purity &&
+      product.defaultMetal === catalogProduct.metal &&
+      product.defaultPurity === catalogProduct.purity &&
+      catalogProduct.diamondSpec === "VVS-EF" &&
+      product.defaultDiamondQuality === "VVS-EF" &&
+      variant.diamondQuality === "VVS-EF" &&
+      typeof catalogProduct.price === "number" &&
+      Number.isFinite(catalogProduct.price) &&
+      catalogProduct.price > 0;
+
+    if (!isVerifiedDefaultVvsEf || !catalogProduct) {
+      return {
+        pricingSource: "price-unavailable",
+        isPurchasable: false,
+        isPreGst: true,
+        sellingPricePreGst: null,
+        gstAmount: null,
+        totalWithGst: null,
+        retailPrice: null,
+        breakup: null,
+        priceLabel: "Pricing Unavailable",
+        unavailableReason:
+          "VVS-EF catalogue pricing applies only to the verified default catalogue configuration.",
+      };
+    }
+
+    const sellingPricePreGst = catalogProduct.price;
+    const gstAmount = Math.round(sellingPricePreGst * 0.03);
+    return {
+      pricingSource: "catalogue-vvs-ef-default",
+      isPurchasable: true,
+      isPreGst: true,
+      sellingPricePreGst,
+      gstAmount,
+      totalWithGst: sellingPricePreGst + gstAmount,
+      retailPrice: null,
+      breakup: null,
+      priceLabel: "Catalogue Selling Price (Pre-GST)",
+    };
+  }
+
+  const breakup = calculatePriceBreakup(variant, selection?.ringSize);
+  return {
+    pricingSource: "formula",
+    isPurchasable: true,
+    isPreGst: true,
+    sellingPricePreGst: breakup.subtotal,
+    gstAmount: breakup.gstAmount,
+    totalWithGst: breakup.totalPrice,
+    retailPrice: variant.retailPrice,
+    breakup,
+    priceLabel: "Illustrative Demo Price",
+  };
+}
+
 /**
  * Format currency in Indian Rupees
  */
diff --git a/app/utils/product-url-state.ts b/app/utils/product-url-state.ts
index d5dc98b..64967ef 100644
--- a/app/utils/product-url-state.ts
+++ b/app/utils/product-url-state.ts
@@ -7,7 +7,9 @@ import type { GoldPurity, MetalType } from "~/types/catalogue";
 import type {
   ActiveVariantSelection,
   DiamondQuality,
+  ParsedVariantUrlState,
   ProductDetail,
+  VariantResolutionResult,
 } from "~/types/product-detail";
 
 export const METAL_SLUG_MAP: Record<string, MetalType> = {
@@ -40,73 +42,244 @@ export const DIAMOND_SLUG_MAP: Record<string, DiamondQuality> = {
   "fg-si": "FG-SI",
   "gh-vs": "GH-VS",
   vvs: "VVS",
+  "vvs-ef": "VVS-EF",
 };
 
 export const DIAMOND_TO_SLUG_MAP: Record<DiamondQuality, string> = {
   "FG-SI": "fg-si",
   "GH-VS": "gh-vs",
   VVS: "vvs",
+  "VVS-EF": "vvs-ef",
 };
 
 /**
- * Parses URL search params against a product's supported configurations.
- * Gracefully falls back to product defaults if param is missing or invalid.
+ * Checks whether a ring size is valid for the given product (and optional variant).
  */
-export function parseVariantParams(
+export function isSupportedRingSize(
+  product: ProductDetail,
+  ringSize: number | undefined,
+  variantSupportedSizes?: number[]
+): boolean {
+  if (ringSize === undefined || !Number.isInteger(ringSize)) {
+    return false;
+  }
+  if (variantSupportedSizes && variantSupportedSizes.length > 0) {
+    if (!variantSupportedSizes.includes(ringSize)) return false;
+  }
+  if (product.ringSizeOptions && product.ringSizeOptions.length > 0) {
+    return product.ringSizeOptions.some((opt) => opt.size === ringSize);
+  }
+  return ringSize >= 5 && ringSize <= 25;
+}
+
+/**
+ * Strictly resolves a configuration against explicitly defined product variants.
+ * Never falls back to variants[0]. Validates ring size separately from variant identity.
+ */
+export function resolveProductVariant(
+  product: ProductDetail,
+  selection: Partial<ActiveVariantSelection>,
+  options?: {
+    requireRingSize?: boolean;
+    hasUnsupportedUrlParam?: boolean;
+  }
+): VariantResolutionResult {
+  if (!product.inStock) {
+    return { variant: null, isAvailable: false, reason: "product-unavailable" };
+  }
+
+  if (options?.hasUnsupportedUrlParam) {
+    return { variant: null, isAvailable: false, reason: "invalid-url-param" };
+  }
+
+  const requiresDiamondGrade = Boolean(
+    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
+  );
+
+  const matchedVariant = product.variants.find((v) => {
+    if (v.metal !== selection.metal || v.purity !== selection.purity) {
+      return false;
+    }
+    if (requiresDiamondGrade || v.diamondQuality !== undefined) {
+      return Boolean(selection.diamondQuality) && v.diamondQuality === selection.diamondQuality;
+    }
+    return selection.diamondQuality === undefined && v.diamondQuality === undefined;
+  });
+
+  if (!matchedVariant) {
+    return { variant: null, isAvailable: false, reason: "unsupported-combination" };
+  }
+
+  if (!matchedVariant.inStock) {
+    return { variant: null, isAvailable: false, reason: "variant-out-of-stock" };
+  }
+
+  if (product.isRing) {
+    if (selection.ringSize === undefined) {
+      if (options?.requireRingSize) {
+        return { variant: null, isAvailable: false, reason: "missing-ring-size" };
+      }
+    } else if (!isSupportedRingSize(product, selection.ringSize, matchedVariant.supportedSizes)) {
+      return { variant: null, isAvailable: false, reason: "invalid-ring-size" };
+    }
+  }
+
+  return { variant: matchedVariant, isAvailable: true };
+}
+
+/**
+ * Computes available axis choices backed by actual product variants.
+ */
+export function getAvailableVariantOptions(
+  product: ProductDetail,
+  selection: Partial<ActiveVariantSelection>
+): {
+  availableMetals: MetalType[];
+  availablePurities: GoldPurity[];
+  availableDiamondQualities: DiamondQuality[];
+} {
+  const metalsForPurity = product.variants
+    .filter((v) => !selection.purity || v.purity === selection.purity)
+    .map((v) => v.metal);
+  const availableMetals = product.supportedMetals.filter((m) =>
+    new Set(metalsForPurity).has(m)
+  );
+
+  const puritiesForMetal = product.variants
+    .filter((v) => !selection.metal || v.metal === selection.metal)
+    .map((v) => v.purity);
+  const availablePurities = product.supportedPurities.filter((p) =>
+    new Set(puritiesForMetal).has(p)
+  );
+
+  const diamondQualitiesForCombo = product.variants
+    .filter(
+      (v) =>
+        (!selection.metal || v.metal === selection.metal) &&
+        (!selection.purity || v.purity === selection.purity) &&
+        v.diamondQuality !== undefined
+    )
+    .map((v) => v.diamondQuality as DiamondQuality);
+
+  const availableDiamondQualities = (product.supportedDiamondQualities ?? []).filter((q) =>
+    new Set(diamondQualitiesForCombo).has(q)
+  );
+
+  return {
+    availableMetals,
+    availablePurities,
+    availableDiamondQualities,
+  };
+}
+
+/**
+ * Parses URL search params against a product's supported configurations without silently
+ * coercing invalid/unsupported query parameters into a different purchasable configuration.
+ */
+export function parseVariantUrlState(
   searchParams: URLSearchParams,
   product: ProductDetail
-): ActiveVariantSelection {
+): ParsedVariantUrlState {
+  const unsupportedParams: ("metal" | "purity" | "diamond" | "size")[] = [];
+  const requestedParts: string[] = [];
+
   // Metal
-  const metalParam = searchParams.get("metal")?.toLowerCase();
-  const parsedMetal = metalParam ? METAL_SLUG_MAP[metalParam] : undefined;
-  const metal =
-    parsedMetal && product.supportedMetals.includes(parsedMetal)
-      ? parsedMetal
-      : product.defaultMetal;
+  const rawMetal = searchParams.get("metal");
+  const metalParam = rawMetal?.trim().toLowerCase();
+  let metal: MetalType = product.defaultMetal;
+  if (metalParam !== undefined && metalParam !== "") {
+    const parsedMetal = METAL_SLUG_MAP[metalParam];
+    if (parsedMetal && product.supportedMetals.includes(parsedMetal)) {
+      metal = parsedMetal;
+    } else {
+      unsupportedParams.push("metal");
+      requestedParts.push(`metal=${rawMetal}`);
+      if (parsedMetal) metal = parsedMetal;
+    }
+  }
 
   // Purity
-  const purityParam = searchParams.get("purity")?.toLowerCase();
-  const parsedPurity = purityParam ? PURITY_SLUG_MAP[purityParam] : undefined;
-  const purity =
-    parsedPurity && product.supportedPurities.includes(parsedPurity)
-      ? parsedPurity
-      : product.defaultPurity;
-
-  // Diamond Quality (if product supports it)
-  let diamondQuality: DiamondQuality | undefined;
-  if (product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0) {
-    const diamondParam = searchParams.get("diamond")?.toLowerCase();
-    const parsedDiamond = diamondParam ? DIAMOND_SLUG_MAP[diamondParam] : undefined;
-    diamondQuality =
-      parsedDiamond && product.supportedDiamondQualities.includes(parsedDiamond)
-        ? parsedDiamond
-        : product.defaultDiamondQuality || product.supportedDiamondQualities[0];
+  const rawPurity = searchParams.get("purity");
+  const purityParam = rawPurity?.trim().toLowerCase();
+  let purity: GoldPurity = product.defaultPurity;
+  if (purityParam !== undefined && purityParam !== "") {
+    const parsedPurity = PURITY_SLUG_MAP[purityParam];
+    if (parsedPurity && product.supportedPurities.includes(parsedPurity)) {
+      purity = parsedPurity;
+    } else {
+      unsupportedParams.push("purity");
+      requestedParts.push(`purity=${rawPurity}`);
+      if (parsedPurity) purity = parsedPurity;
+    }
+  }
+
+  // Diamond Quality
+  const rawDiamond = searchParams.get("diamond");
+  const diamondParam = rawDiamond?.trim().toLowerCase();
+  const hasSupportedDiamonds = Boolean(
+    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
+  );
+  let diamondQuality: DiamondQuality | undefined = hasSupportedDiamonds
+    ? product.defaultDiamondQuality || product.supportedDiamondQualities![0]
+    : undefined;
+
+  if (diamondParam !== undefined && diamondParam !== "") {
+    const parsedDiamond = DIAMOND_SLUG_MAP[diamondParam];
+    if (
+      hasSupportedDiamonds &&
+      parsedDiamond &&
+      product.supportedDiamondQualities!.includes(parsedDiamond)
+    ) {
+      diamondQuality = parsedDiamond;
+    } else {
+      unsupportedParams.push("diamond");
+      requestedParts.push(`diamond=${rawDiamond}`);
+      if (parsedDiamond) diamondQuality = parsedDiamond;
+    }
   }
 
   // Ring Size (if product is a ring)
   let ringSize: number | undefined;
   if (product.isRing) {
-    const sizeParam = searchParams.get("size");
-    if (sizeParam) {
-      const parsedSize = parseInt(sizeParam, 10);
-      if (!isNaN(parsedSize) && parsedSize >= 5 && parsedSize <= 25) {
+    const rawSize = searchParams.get("size");
+    const sizeParam = rawSize?.trim();
+    if (sizeParam !== undefined && sizeParam !== "") {
+      const isDigitsOnly = /^\d+$/.test(sizeParam);
+      const parsedSize = isDigitsOnly ? Number.parseInt(sizeParam, 10) : Number.NaN;
+      if (isSupportedRingSize(product, parsedSize)) {
         ringSize = parsedSize;
+      } else {
+        unsupportedParams.push("size");
+        requestedParts.push(`size=${rawSize}`);
       }
-    }
-    // Default ring size if valid
-    if (ringSize === undefined && product.defaultRingSize) {
+    } else if (product.defaultRingSize !== undefined) {
       ringSize = product.defaultRingSize;
     }
   }
 
   return {
-    metal,
-    purity,
-    diamondQuality,
-    ringSize,
+    selection: {
+      metal,
+      purity,
+      diamondQuality,
+      ringSize,
+    },
+    hasUnsupportedUrlParam: unsupportedParams.length > 0,
+    unsupportedParams,
+    requestedSummary: requestedParts.length > 0 ? requestedParts.join(", ") : undefined,
   };
 }
 
+/**
+ * Parses URL search params into ActiveVariantSelection.
+ */
+export function parseVariantParams(
+  searchParams: URLSearchParams,
+  product: ProductDetail
+): ActiveVariantSelection {
+  return parseVariantUrlState(searchParams, product).selection;
+}
+
 /**
  * Builds URL search params representing the active variant configuration.
  */
diff --git a/docs/IMPLEMENTATION_TRACKER.md b/docs/IMPLEMENTATION_TRACKER.md
index 5e759ca..c885374 100644
--- a/docs/IMPLEMENTATION_TRACKER.md
+++ b/docs/IMPLEMENTATION_TRACKER.md
@@ -115,6 +115,8 @@ This document tracks execution status, evidence, and acceptance gating across al
 | **P6.9** | **Stability Remediation & Full Regression QA (`fix/stability-hydration-responsive-qa`)** | **VERIFIED — PENDING COMMIT & PUSH** | Resolved SSR document hydration (`hydrateRoot(document, ...)` in `app/entry.client.tsx`, consistent `Layout` in `app/root.tsx`, deterministic SSR/client `resolveAbsoluteUrl` in `app/components/layout/root-meta-tags.tsx`), immediate SSR visibility (`initial={false}` in `app/components/layout/PageTransition.tsx`), subpath canonical URL preservation (`app/components/layout/SEOManager.tsx`), 768px tablet header overflow (`app/components/navigation/global-header.tsx`, `ResponsiveNavHeader.tsx`), and 44×44px mobile touch targets (`global-header.tsx`, `HeaderSearchBar.tsx`, `Navbar.tsx`, `HomeHero.tsx`). Verified `typecheck`, `lint`, `build`, 14-route desktop/tablet/mobile & SSR-without-JS audit, and full Playwright regression suite. |
 | **P6.6-NAV** | **Homepage Navigation Consolidation (`fix/homepage-navigation-consolidation`)** | **IMPLEMENTED — AWAITING OWNER REVIEW** | Removed duplicate `<Navbar />` from `app/routes/home.tsx` so `GlobalHeader` serves as the single primary navigation and search system above `<Breadcrumbs />` (retaining semantic trail and category shortcuts). Fixed `Contact` routing mismatch from `/business-hub` to `/contact` in `app/components/navigation/ResponsiveNavHeader.tsx` and `app/components/layout/Navbar.tsx` (preserving Business Hub links). Updated `tests/homepage.spec.ts` (Tests 16, 18, 19, 24) covering 1440px, 768px, 375px, and `/jawedjeweller/` refresh. Verified `typecheck`, `lint`, `build`, and full Playwright suite (`462 passed, 18 skipped, 2 failed` due to pre-existing Test 21 `NewsletterSignupModal` `networkidle`/clock timing flake; all navigation/search/commerce/regression suites passed). |
 | **P7.1** | **DEF-001 Self-Hosted Fonts Hydration Fix (`fix/def-001-self-hosted-fonts`)** | **IMPLEMENTED — AWAITING REVIEW** | Self-hosted SIL OFL-1.1 WOFF2 variable fonts for `Inter` and `Cormorant Garamond` (`latin` + `latin-ext`, normal/italic) under `app/assets/fonts/` with `LICENSE` files; configured `@font-face` (`font-display: swap`) in `app/app.css`; removed external Google Fonts stylesheet and preconnect links from `app/root.tsx`; added `tests/hydration-and-fonts.spec.ts`. Verified `npm run typecheck`, `npm run lint`, `npm run build`, targeted Playwright (`7 passed, 3 skipped, 0 failed`), and full Playwright suite (`471 passed, 21 skipped, 0 failed`). |
+| **P7.1-S1** | **DEF-002 Stage 1 Canonical Featured Product Identity (`fix/phase-7-1-product-consistency`)** | **COMMITTED LOCALLY (`e3419d9`)** | Aligned homepage `FEATURED_PRODUCTS_LATEST` and `FEATURED_PRODUCTS_BESTSELLERS` (`app/data/homepage.ts`, `app/components/home/FeaturedProducts.tsx`) with `SYNTHETIC_CATALOGUE_PRODUCTS` across cards, Quick View, Compare, Wishlist, and Bag; expanded `tests/homepage.spec.ts` (104 passed, 0 failed, 0 skipped at `e3419d9`). |
+| **P7.1-S2** | **DEF-003 Stage 2 Canonical Identity, Variant Integrity & Narrow Option B VVS-EF Pricing (`fix/phase-7-1-product-consistency`)** | **IMPLEMENTED LOCALLY — VALIDATING FOR REVIEW** | De-collided 5 standalone `DETAILED_PRODUCTS` IDs/SKUs (`prod-r17`/`JJ-RG-117`, `prod-e09`/`JJ-ER-209`, `prod-n09`/`JJ-NK-309`, `prod-b06`/`JJ-BR-406`, `prod-s05`/`JJ-SL-505`) while preserving public slugs and stable `imageAssetKey`s; preserved distinct `VVS-EF` and `Platinum` attributes; removed silent `₹95,000` and `variants[0]` fallbacks; added strict `resolveProductVariant`, `parseVariantUrlState`, and narrow Option B `resolveVariantPricing` (`CatalogueProduct.price` pre-GST with single 3% GST for verified default `VVS-EF` only, suppressing synthetic MRP/breakups); isolated `@deprecated pricingOnlyCaratFallback` for Stage 3 removal; enforced strict variant validation across PDP, Quick Config, Cart, and Wishlist; added `tests/product-identity-and-variants.spec.ts` and corrected invalid fixtures. *(Temporary Stage 2 Option B adapter and `pricingOnlyCaratFallback` to be reconciled/removed in Stage 3.)* |
 
 ---
 
diff --git a/tests/cart-state.spec.ts b/tests/cart-state.spec.ts
index 93388a6..8d4deea 100644
--- a/tests/cart-state.spec.ts
+++ b/tests/cart-state.spec.ts
@@ -57,14 +57,14 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
           updatedAt: new Date().toISOString(),
           items: [
             {
-              lineItemKey: `${prod.id}__rose-gold__18-kt__vvs__14`,
+              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
               productId: prod.id,
               productSlug: prod.slug,
               title: prod.title,
               category: prod.category,
               primaryImage: prod.images.primary,
               configuration: {
-                metal: "Rose Gold",
+                metal: "Yellow Gold",
                 purity: "18 KT",
                 diamondQuality: "VVS",
                 ringSize: 14,
@@ -111,7 +111,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
     const config = {
-      metal: "Rose Gold" as const,
+      metal: "Yellow Gold" as const,
       purity: "18 KT" as const,
       diamondQuality: "VVS" as const,
       ringSize: 14,
@@ -150,7 +150,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
     const config = {
-      metal: "Rose Gold" as const,
+      metal: "Yellow Gold" as const,
       purity: "18 KT" as const,
       diamondQuality: "VVS" as const,
       ringSize: 14,
@@ -201,12 +201,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Yellow Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
       },
@@ -234,12 +234,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Yellow Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Yellow Gold", purity: "14 KT", ringSize: 12 },
+          { metal: "Yellow Gold", purity: "14 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
       },
@@ -267,7 +267,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
           {
-            metal: "Rose Gold",
+            metal: "Yellow Gold",
             purity: "18 KT",
             diamondQuality: "FG-SI",
             ringSize: 12,
@@ -277,7 +277,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
           {
-            metal: "Rose Gold",
+            metal: "Yellow Gold",
             purity: "18 KT",
             diamondQuality: "VVS",
             ringSize: 12,
@@ -306,12 +306,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 14 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 14 },
           1
         );
       },
@@ -334,7 +334,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.goto("/");
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
-    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, ringSize: 12 };
+    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };
 
     await page.evaluate(
       ({ prod, cfg }) => {
@@ -360,7 +360,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.goto("/");
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
-    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, ringSize: 12 };
+    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };
 
     await page.evaluate(
       ({ prod, cfg }) => {
@@ -397,7 +397,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.goto("/");
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
-    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, ringSize: 12 };
+    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };
 
     const addRes = await page.evaluate(
       ({ prod, cfg }) => {
@@ -435,7 +435,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     await page.goto("/");
     await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
 
-    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, ringSize: 12 };
+    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };
 
     const addRes = await page.evaluate(
       ({ prod, cfg }) => {
@@ -475,7 +475,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         return window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
       },
@@ -514,7 +514,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           2
         );
       },
@@ -551,7 +551,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 14 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 14 },
           3
         );
       },
@@ -661,7 +661,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
       },
@@ -695,7 +695,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           2
         );
       },
@@ -728,14 +728,14 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
           updatedAt: new Date().toISOString(),
           items: [
             {
-              lineItemKey: `${prod.id}__rose-gold__18-kt__vvs__14`,
+              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
               productId: prod.id,
               productSlug: prod.slug,
               title: prod.title,
               category: prod.category,
               primaryImage: prod.images.primary,
               configuration: {
-                metal: "Rose Gold",
+                metal: "Yellow Gold",
                 purity: "18 KT",
                 diamondQuality: "VVS",
                 ringSize: 14,
@@ -781,7 +781,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
       },
@@ -821,7 +821,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           2
         );
       },
@@ -865,14 +865,14 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
           updatedAt: new Date().toISOString(),
           items: [
             {
-              lineItemKey: `${prod.id}__rose-gold__18-kt__vvs__14`,
+              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
               productId: prod.id,
               productSlug: prod.slug,
               title: prod.title,
               category: prod.category,
               primaryImage: prod.images.primary,
               configuration: {
-                metal: "Rose Gold",
+                metal: "Yellow Gold",
                 purity: "18 KT",
                 diamondQuality: "VVS",
                 ringSize: 14,
@@ -920,14 +920,14 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
           updatedAt: new Date().toISOString(),
           items: [
             {
-              lineItemKey: `${prod.id}__rose-gold__18-kt__vvs__14`,
+              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
               productId: prod.id,
               productSlug: prod.slug,
               title: prod.title,
               category: prod.category,
               primaryImage: prod.images.primary,
               configuration: {
-                metal: "Rose Gold",
+                metal: "Yellow Gold",
                 purity: "18 KT",
                 diamondQuality: "VVS",
                 ringSize: 14,
@@ -1029,7 +1029,7 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod }) => {
         return window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Rose Gold", purity: "18 KT" }, // Missing ringSize
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI" }, // Missing ringSize
           1
         );
       },
@@ -1039,12 +1039,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
     expect(ringRes?.success).toBe(false);
     expect(ringRes?.error).toContain("Ring size selection is required");
 
-    // Non-ring (earring) without size -> should succeed
+    // Non-ring (earring, VVS-EF default) without size -> should succeed
     const earringRes = await page.evaluate(
       ({ prod }) => {
         return window.__CARATCRAFT_CART__?.addToCart(
           prod,
-          { metal: "Yellow Gold", purity: "18 KT" }, // No ringSize needed
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" }, // No ringSize needed
           1
         );
       },
@@ -1065,12 +1065,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod1, prod2 }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod1,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           1
         );
         window.__CARATCRAFT_CART__?.addToCart(
           prod2,
-          { metal: "Yellow Gold", purity: "18 KT" },
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" },
           1
         );
       },
@@ -1105,12 +1105,12 @@ test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Archi
       ({ prod1, prod2 }) => {
         window.__CARATCRAFT_CART__?.addToCart(
           prod1,
-          { metal: "Rose Gold", purity: "18 KT", ringSize: 12 },
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
           2
         );
         window.__CARATCRAFT_CART__?.addToCart(
           prod2,
-          { metal: "Yellow Gold", purity: "18 KT" },
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" },
           1
         );
       },
diff --git a/tests/cart-ui.spec.ts b/tests/cart-ui.spec.ts
index 2eb5539..f85a206 100644
--- a/tests/cart-ui.spec.ts
+++ b/tests/cart-ui.spec.ts
@@ -310,7 +310,7 @@ test.describe("CaratCraft Phase 6.5.5 — Mini-Cart Drawer & Shopping Bag UI", (
           updatedAt: new Date().toISOString(),
           items: [
             {
-              lineItemKey: `${prod.id}__yellow-gold__18-kt__none__14`,
+              lineItemKey: `${prod.id}__yellow-gold__18-kt__fg-si__14`,
               productId: prod.id,
               productSlug: prod.slug,
               title: prod.title,
@@ -319,6 +319,7 @@ test.describe("CaratCraft Phase 6.5.5 — Mini-Cart Drawer & Shopping Bag UI", (
               configuration: {
                 metal: "Yellow Gold",
                 purity: "18 KT",
+                diamondQuality: "FG-SI",
                 ringSize: 14,
               },
               unitPriceSnapshot: 10000, // Artificially low snapshot to force "increased"
diff --git a/tests/catalogue.spec.ts b/tests/catalogue.spec.ts
index b46e9fe..322a715 100644
--- a/tests/catalogue.spec.ts
+++ b/tests/catalogue.spec.ts
@@ -369,6 +369,7 @@ test.describe("CaratCraft Phase 6.3 — Catalogue & Product Listing Page (PLP)",
   }) => {
     test.skip(isMobile, "Desktop history testing");
     await page.goto("/catalogue/rings");
+    await page.waitForFunction(() => Boolean(window.__CARATCRAFT_CART__?.isHydrated));
     await expect(page.getByTestId("design-counter")).toContainText("16 Designs");
 
     // Apply filter
diff --git a/tests/product-detail.spec.ts b/tests/product-detail.spec.ts
index 6b98aed..e29262a 100644
--- a/tests/product-detail.spec.ts
+++ b/tests/product-detail.spec.ts
@@ -154,6 +154,13 @@ test.describe("CaratCraft Phase 6.4 — Premium Product Detail Page (PDP)", () =
     const purityOptions = page.getByTestId("pdp-purity-selector").locator("button");
     const count = await purityOptions.count();
     expect(count).toBeGreaterThan(0);
+
+    // Unsupported URL combination shows alert, neutral unavailable price, and disabled Add to Bag
+    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=rose-gold&purity=18kt&diamond=vvs`);
+    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
+    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
+    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
+    await expect(page.getByTestId("sticky-add-to-bag-button")).toBeDisabled();
   });
 
   // Test 12: Variant price updates
diff --git a/tests/product-identity-and-variants.spec.ts b/tests/product-identity-and-variants.spec.ts
new file mode 100644
index 0000000..6d57f48
--- /dev/null
+++ b/tests/product-identity-and-variants.spec.ts
@@ -0,0 +1,753 @@
+import { test, expect } from "./test-base";
+import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
+import {
+  DETAILED_PRODUCTS,
+  getProductDetailBySlug,
+  resolveDefaultProductConfiguration,
+} from "~/data/product-detail";
+import {
+  calculatePriceBreakup,
+  resolveVariantPricing,
+  SYNTHETIC_DIAMOND_RATES,
+} from "~/utils/product-pricing";
+import {
+  parseVariantUrlState,
+  resolveProductVariant,
+} from "~/utils/product-url-state";
+
+test.describe("CaratCraft DEF-003 Stage 2 — Canonical Identity, Variant Integrity & VVS-EF Option B", () => {
+  const DECOLLIDED_SLUGS = [
+    { slug: "virasat-fluted-gold-band", id: "prod-r17", sku: "JJ-RG-117" },
+    { slug: "noor-cascade-diamond-earrings", id: "prod-e09", sku: "JJ-ER-209" },
+    { slug: "rani-sahiba-emerald-choker", id: "prod-n09", sku: "JJ-NK-309" },
+    { slug: "noor-tennis-diamond-bracelet", id: "prod-b06", sku: "JJ-BR-406" },
+    { slug: "falak-solitaire-diamond-ring", id: "prod-s05", sku: "JJ-SL-505" },
+  ] as const;
+
+  test("1. All canonical product IDs, product SKUs, and variant SKUs are globally unique", () => {
+    const standaloneDetails = Object.values(DETAILED_PRODUCTS).filter(
+      (d) => d.catalogueProductId === undefined
+    );
+    expect(standaloneDetails).toHaveLength(5);
+
+    const allProducts = [...SYNTHETIC_CATALOGUE_PRODUCTS, ...standaloneDetails];
+    expect(allProducts).toHaveLength(50);
+
+    const ids = allProducts.map((p) => p.id);
+    const skus = allProducts.map((p) => p.sku);
+    const slugs = allProducts.map((p) => p.slug);
+
+    expect(new Set(ids).size).toBe(50);
+    expect(new Set(skus).size).toBe(50);
+    expect(new Set(slugs).size).toBe(50);
+
+    const allVariantSkus: string[] = [];
+    for (const prod of allProducts) {
+      const detail = getProductDetailBySlug(prod.slug);
+      expect(detail).toBeDefined();
+      for (const variant of detail!.variants) {
+        allVariantSkus.push(variant.sku);
+      }
+    }
+    expect(new Set(allVariantSkus).size).toBe(allVariantSkus.length);
+  });
+
+  test("2. Explicit catalogue-to-detail relationships and omitted synthetic fallback specs", () => {
+    const catalogueIds = new Set(SYNTHETIC_CATALOGUE_PRODUCTS.map((p) => p.id));
+    const catalogueSkus = new Set(SYNTHETIC_CATALOGUE_PRODUCTS.map((p) => p.sku));
+
+    // Standalone de-collided details do not collide with any catalogue ID or SKU
+    for (const item of DECOLLIDED_SLUGS) {
+      const detail = DETAILED_PRODUCTS[item.slug];
+      expect(detail).toBeDefined();
+      expect(detail.id).toBe(item.id);
+      expect(detail.sku).toBe(item.sku);
+      expect(detail.catalogueProductId).toBeUndefined();
+      expect(catalogueIds.has(detail.id)).toBe(false);
+      expect(catalogueSkus.has(detail.sku)).toBe(false);
+    }
+
+    // All 45 catalogue products map explicitly to matching id, sku, slug, metal, purity, and grade
+    for (const cat of SYNTHETIC_CATALOGUE_PRODUCTS) {
+      const detail = getProductDetailBySlug(cat.slug);
+      expect(detail).toBeDefined();
+      expect(detail!.id).toBe(cat.id);
+      expect(detail!.catalogueProductId).toBe(cat.id);
+      expect(detail!.sku).toBe(cat.sku);
+      expect(detail!.defaultMetal).toBe(cat.metal);
+      expect(detail!.defaultPurity).toBe(cat.purity);
+      expect(detail!.supportedMetals).toContain(cat.metal);
+      expect(detail!.supportedPurities).toContain(cat.purity);
+
+      if (cat.slug !== "noor-celestial-diamond-band") {
+        // Fallback items must not fabricate extra metals, purities, or synthetic gross/carat/piece specs
+        expect(detail!.supportedMetals).toEqual([cat.metal]);
+        expect(detail!.supportedPurities).toEqual([cat.purity]);
+        expect(detail!.variants).toHaveLength(1);
+        expect(detail!.variants[0].grossWeightGrams).toBeUndefined();
+        expect(detail!.variants[0].diamondCaratWeight).toBeUndefined();
+        expect(detail!.variants[0].diamondPieces).toBeUndefined();
+      }
+      if (cat.diamondSpec === "VVS-EF") {
+        expect(detail!.defaultDiamondQuality).toBe("VVS-EF");
+        expect(detail!.supportedDiamondQualities).toEqual(["VVS-EF"]);
+      }
+    }
+  });
+
+  test("3. Five de-collided flagship slugs resolve HTTP 200 and load all 4 gallery images", async ({
+    page,
+  }) => {
+    for (const item of DECOLLIDED_SLUGS) {
+      const response = await page.goto(`/product/${item.slug}`);
+      expect(response?.status()).toBe(200);
+      await expect(page.getByTestId("pdp-sku-badge")).toContainText(item.sku);
+
+      const mainImg = page.getByTestId("pdp-main-image");
+      await expect(mainImg).toBeVisible();
+      const loadedMain = await mainImg.evaluate(
+        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
+      );
+      expect(loadedMain).toBe(true);
+
+      for (let idx = 0; idx < 4; idx++) {
+        const thumbImg = page.getByTestId(`gallery-thumb-${idx}`).locator("img");
+        await expect(thumbImg).toBeVisible();
+        const loadedThumb = await thumbImg.evaluate(
+          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
+        );
+        expect(loadedThumb).toBe(true);
+      }
+    }
+  });
+
+  test("4. Related products no longer exclude unrelated catalogue items on former ID collisions", async ({
+    page,
+  }) => {
+    await page.goto("/product/rani-sahiba-emerald-choker");
+    const related = page.getByTestId("related-products-grid");
+    await expect(related).toBeVisible();
+    // prod-n01 (Rani Sahiba Heritage Polki Choker) was previously hidden due to id === "prod-n01" collision
+    await expect(page.getByTestId("related-product-card-prod-n01")).toBeVisible();
+
+    await page.goto("/product/noor-celestial-diamond-band");
+    await expect(page.getByTestId("related-product-card-prod-r01")).toHaveCount(0);
+  });
+
+  test("5. Wishlist persists standalone de-collided identity and transfers cleanly to Bag", async ({
+    page,
+  }) => {
+    await page.goto("/product/noor-cascade-diamond-earrings");
+    await page.getByTestId("pdp-wishlist-button").click();
+
+    const storedWishlist = await page.evaluate(() =>
+      JSON.parse(window.localStorage.getItem("caratcraft_wishlist_v1") || "{}")
+    );
+    expect(storedWishlist.items).toHaveLength(1);
+    expect(storedWishlist.items[0]).toMatchObject({
+      productId: "prod-e09",
+      productSlug: "noor-cascade-diamond-earrings",
+      title: "Noor Cascade Diamond Earrings",
+    });
+
+    await page.goto("/wishlist");
+    await expect(page.getByTestId("wishlist-card-prod-e09")).toBeVisible();
+    await expect(page.getByTestId("wishlist-item-title-prod-e09")).toHaveText(
+      "Noor Cascade Diamond Earrings"
+    );
+
+    await page.getByTestId("wishlist-add-to-bag-btn-prod-e09").click();
+    await expect(page.getByTestId("wishlist-feedback-prod-e09")).toContainText("Added to Bag");
+
+    const storedCart = await page.evaluate(() =>
+      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
+    );
+    expect(storedCart.items).toHaveLength(1);
+    expect(storedCart.items[0]).toMatchObject({
+      productId: "prod-e09",
+      productSlug: "noor-cascade-diamond-earrings",
+      sku: "JJ-ER-209-18KR-FGSI",
+    });
+  });
+
+  test("6. VVS-EF has no synthetic rate, never falls back to ₹95,000, and rejects non-default or unverified pricing", () => {
+    expect(SYNTHETIC_DIAMOND_RATES["VVS-EF"]).toBeUndefined();
+
+    const studDetail = getProductDetailBySlug("noor-solitaire-stud-earrings")!;
+    expect(studDetail.defaultDiamondQuality).toBe("VVS-EF");
+
+    // Direct formula calculation with an unrated VVS-EF carat weight must throw rather than use ₹95,000
+    expect(() =>
+      calculatePriceBreakup({
+        ...studDetail.variants[0],
+        diamondCaratWeight: 0.2,
+      })
+    ).toThrow(/No synthetic diamond rate/);
+
+    // Verified default VVS-EF uses CatalogueProduct.price (pre-GST) with explicit provenance
+    const validPricing = resolveVariantPricing(studDetail, studDetail.variants[0]);
+    expect(validPricing.pricingSource).toBe("catalogue-vvs-ef-default");
+    expect(validPricing.isPurchasable).toBe(true);
+    expect(validPricing.isPreGst).toBe(true);
+    expect(validPricing.sellingPricePreGst).toBe(48500);
+    expect(validPricing.gstAmount).toBe(Math.round(48500 * 0.03));
+    expect(validPricing.totalWithGst).toBe(48500 + Math.round(48500 * 0.03));
+    expect(validPricing.retailPrice).toBeNull();
+    expect(validPricing.breakup).toBeNull();
+
+    // Non-default VVS-EF configuration (different metal/purity) must be price-unavailable
+    const nonDefaultVariant = {
+      ...studDetail.variants[0],
+      id: "var-non-default-rg",
+      metal: "Rose Gold" as const,
+    };
+    const nonDefaultProduct = {
+      ...studDetail,
+      variants: [...studDetail.variants, nonDefaultVariant],
+    };
+    const nonDefaultPricing = resolveVariantPricing(nonDefaultProduct, nonDefaultVariant);
+    expect(nonDefaultPricing.pricingSource).toBe("price-unavailable");
+    expect(nonDefaultPricing.isPurchasable).toBe(false);
+    expect(nonDefaultPricing.sellingPricePreGst).toBeNull();
+
+    // Detached/invalid catalogue relationship must also prevent VVS-EF purchase
+    const detachedPricing = resolveVariantPricing(
+      { ...studDetail, catalogueProductId: undefined },
+      studDetail.variants[0]
+    );
+    expect(detachedPricing.pricingSource).toBe("price-unavailable");
+    expect(detachedPricing.isPurchasable).toBe(false);
+  });
+
+  test("7. VVS-EF default pricing & single 3% GST match across PDP, Quick Config, Mini Cart, Bag, and Wishlist", async ({
+    page,
+  }) => {
+    // 1. PDP for prod-e01 (₹48,500 pre-GST, VVS-EF)
+    await page.goto("/product/noor-solitaire-stud-earrings");
+    await expect(page.getByTestId("diamond-quality-vvs-ef")).toBeVisible();
+    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS-EF");
+    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹48,500");
+    await expect(page.getByTestId("pdp-catalogue-price-label")).toContainText(
+      "Catalogue Selling Price (Pre-GST)"
+    );
+    // No synthetic MRP, discount badge, or promo offer
+    await expect(page.getByTestId("pdp-retail-price")).toHaveCount(0);
+    await expect(page.getByTestId("pdp-discount-badge")).toHaveCount(0);
+    await expect(page.getByTestId("pdp-promo-offer")).toHaveCount(0);
+
+    // Price breakdown shows catalogue summary (no fabricated Gold/Diamonds/Making rows)
+    await page.getByTestId("price-breakup-button").click();
+    const breakdownTable = page.getByTestId("price-breakdown-table");
+    await expect(breakdownTable).toContainText("Catalogue Selling Price (Pre-GST)");
+    await expect(breakdownTable).toContainText("₹48,500");
+    await expect(breakdownTable).toContainText("₹1,455");
+    await expect(breakdownTable).toContainText("₹49,955");
+    await expect(breakdownTable).not.toContainText("Precious Metal");
+    await expect(breakdownTable).not.toContainText("Making Charges");
+
+    // Add to Bag from PDP -> Mini Cart Drawer
+    await page.getByTestId("pdp-add-to-bag-button").click();
+    const miniCart = page.getByTestId("mini-cart-drawer");
+    await expect(miniCart).toBeVisible();
+    await expect(miniCart).toContainText("VVS-EF Diamond");
+    await expect(miniCart).toContainText("₹48,500");
+    await expect(miniCart.getByTestId("mini-cart-subtotal")).toHaveText("₹48,500");
+    await expect(miniCart.getByTestId("mini-cart-gst")).toHaveText("₹1,455");
+    await expect(miniCart.getByTestId("mini-cart-final-total")).toHaveText("₹49,955");
+
+    // Bag page agrees with single 3% GST
+    await page.goto("/bag");
+    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹48,500");
+    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,455");
+    await expect(page.getByTestId("summary-final-total")).toHaveText("₹49,955");
+    await expect(page.getByTestId("summary-savings")).toHaveCount(0);
+
+    // Quick Config for prod-e01 displays ₹48,500 Catalogue Selling Price (Pre-GST)
+    await page.goto("/catalogue/earrings");
+    await page.getByTestId("add-to-bag-prod-e01").click();
+    await expect(page.getByTestId("quick-config-price")).toHaveText("₹48,500");
+    await expect(page.getByTestId("quick-config-catalogue-price-label")).toContainText(
+      "Catalogue Selling Price (Pre-GST)"
+    );
+    await page.getByTestId("close-demo-modal").click();
+
+    // Platinum + VVS-EF fallback preserves Platinum (prod-r07)
+    await page.goto("/product/starlight-three-stone-platinum-ring");
+    await expect(page.getByTestId("selected-metal-name")).toHaveText("Platinum");
+    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS-EF");
+    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹1,18,000");
+  });
+
+  test("8. Unsupported URL states never fall back to variants[0] and reject Cart & Wishlist", async ({
+    page,
+  }) => {
+    // 1. ?diamond=vvs on VVS-EF-only product must NOT convert to VVS-EF
+    await page.goto("/product/noor-solitaire-stud-earrings?diamond=vvs");
+    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
+    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
+    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
+    await expect(page.getByTestId("pdp-wishlist-button")).toBeDisabled();
+
+    // 2. ?metal=rose-gold&purity=18kt on 22KT-only ring must NOT show variants[0] 22KT math
+    await page.goto("/product/rani-sahiba-heritage-polki-ring?metal=rose-gold&purity=18kt");
+    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
+    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
+    await expect(page.getByTestId("price-breakdown-unavailable")).toBeVisible();
+    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
+    await expect(page.getByTestId("sticky-add-to-bag-button")).toBeDisabled();
+
+    // 3. Invalid ?size=99 on ring flags unsupported URL state
+    await page.goto("/product/noor-celestial-diamond-band?size=99");
+    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
+    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
+
+    // 4. Direct context boundary rejections (Cart & Wishlist)
+    const prodR01 = SYNTHETIC_CATALOGUE_PRODUCTS[0];
+    const prodE01 = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === "prod-e01")!;
+
+    await page.goto("/");
+    await page.waitForFunction(
+      () => window.__CARATCRAFT_CART__?.isHydrated && window.__CARATCRAFT_WISHLIST__?.isHydrated
+    );
+
+    const boundaryResults = await page.evaluate(
+      ({ r01, e01 }) => {
+        const cartUnsupported = window.__CARATCRAFT_CART__?.addToCart(
+          r01,
+          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "VVS", ringSize: 14 },
+          1
+        );
+        const cartInvalidSize = window.__CARATCRAFT_CART__?.addToCart(
+          r01,
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 99 },
+          1
+        );
+        const cartUnratedEarring = window.__CARATCRAFT_CART__?.addToCart(
+          e01,
+          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS" },
+          1
+        );
+        window.__CARATCRAFT_WISHLIST__?.addToWishlist(r01, {
+          metal: "Rose Gold",
+          purity: "18 KT",
+          diamondQuality: "VVS",
+          ringSize: 14,
+        });
+        // Valid VVS-EF configuration CAN be saved to Wishlist
+        window.__CARATCRAFT_WISHLIST__?.addToWishlist(e01, {
+          metal: "Yellow Gold",
+          purity: "18 KT",
+          diamondQuality: "VVS-EF",
+        });
+
+        return {
+          cartUnsupported,
+          cartInvalidSize,
+          cartUnratedEarring,
+        };
+      },
+      { r01: prodR01, e01: prodE01 }
+    );
+
+    await page.waitForFunction(
+      () => (window.__CARATCRAFT_WISHLIST__?.items.length ?? 0) === 1
+    );
+
+    const postBoundaryState = await page.evaluate(() => ({
+      cartCount: window.__CARATCRAFT_CART__?.itemCount,
+      wishlistItems: window.__CARATCRAFT_WISHLIST__?.items,
+    }));
+
+    expect(boundaryResults.cartUnsupported?.success).toBe(false);
+    expect(boundaryResults.cartInvalidSize?.success).toBe(false);
+    expect(boundaryResults.cartUnratedEarring?.success).toBe(false);
+    expect(postBoundaryState.cartCount).toBe(0);
+    expect(postBoundaryState.wishlistItems).toHaveLength(1);
+    expect(postBoundaryState.wishlistItems?.[0].productId).toBe("prod-e01");
+    expect(postBoundaryState.wishlistItems?.[0].preferredConfiguration?.diamondQuality).toBe(
+      "VVS-EF"
+    );
+
+    // 5. Wishlist transfer of valid VVS-EF item succeeds with validated ₹48,500 catalogue price
+    await page.goto("/wishlist");
+    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
+    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("Added to Bag");
+
+    await page.goto("/bag");
+    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹48,500");
+    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,455");
+    await expect(page.getByTestId("summary-final-total")).toHaveText("₹49,955");
+
+    // 6. Manipulated/unsupported stored cart configuration hydrates as unavailable and is excluded from totals
+    await page.evaluate(() => {
+      const envelope = {
+        schemaVersion: 1,
+        updatedAt: new Date().toISOString(),
+        items: [
+          {
+            lineItemKey: "prod-r01__rose-gold__18-kt__vvs__14",
+            productId: "prod-r01",
+            productSlug: "noor-celestial-diamond-band",
+            title: "Noor Celestial Diamond Band",
+            category: "rings",
+            primaryImage: "/jawedjeweller/assets/products/prod-r01-pedestal.webp",
+            configuration: {
+              metal: "Rose Gold",
+              purity: "18 KT",
+              diamondQuality: "VVS",
+              ringSize: 14,
+            },
+            unitPriceSnapshot: 38400,
+            retailPriceSnapshot: 42000,
+            quantity: 1,
+            addedAt: new Date().toISOString(),
+          },
+        ],
+      };
+      window.localStorage.setItem("caratcraft_cart_v1", JSON.stringify(envelope));
+    });
+
+    await page.reload();
+    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
+    await expect(page.getByTestId("item-unavailable-alert")).toBeVisible();
+    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹0");
+    await expect(page.getByTestId("summary-gst")).toHaveText("₹0");
+    await expect(page.getByTestId("summary-final-total")).toHaveText("₹0");
+
+    // 7. Verify pure resolver & URL parser unit behavior directly
+    const r01Detail = getProductDetailBySlug("noor-celestial-diamond-band")!;
+    const strictInvalid = resolveProductVariant(r01Detail, {
+      metal: "Rose Gold",
+      purity: "18 KT",
+      diamondQuality: "VVS",
+      ringSize: 14,
+    });
+    expect(strictInvalid.isAvailable).toBe(false);
+    expect(strictInvalid.variant).toBeNull();
+
+    const urlStateInvalid = parseVariantUrlState(
+      new URLSearchParams("metal=platinum"),
+      r01Detail
+    );
+    expect(urlStateInvalid.hasUnsupportedUrlParam).toBe(true);
+    expect(urlStateInvalid.unsupportedParams).toContain("metal");
+  });
+
+  test("9. Wishlist safely resolves legacy collisions, rejects identity conflicts, and renders pre-GST VVS-EF prices without MRP", async ({
+    page,
+  }) => {
+    const legacyImage = "/jawedjeweller/assets/products/noor-cascade-diamond-earrings-pedestal.webp";
+    const studImage = "/jawedjeweller/assets/products/prod-e01.webp";
+    const bandImage = "/jawedjeweller/assets/products/prod-r01-pedestal.webp";
+
+    // Phase A: Legacy prod-e01 + noor-cascade-diamond-earrings must resolve to canonical standalone prod-e09 (not prod-e01 stud)
+    await page.goto("/");
+    await page.evaluate((img) => {
+      const payload = {
+        schemaVersion: 1,
+        updatedAt: new Date().toISOString(),
+        items: [
+          {
+            productId: "prod-e01",
+            productSlug: "noor-cascade-diamond-earrings",
+            title: "Noor Cascade Diamond Earrings",
+            category: "earrings",
+            basePrice: 45600,
+            retailPrice: 49000,
+            primaryImage: img,
+            preferredConfiguration: {
+              metal: "Rose Gold",
+              purity: "18 KT",
+              diamondQuality: "FG-SI",
+            },
+            addedAt: new Date().toISOString(),
+          },
+        ],
+      };
+      window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
+    }, legacyImage);
+
+    await page.goto("/wishlist");
+    await expect(page.getByTestId("wishlist-card-prod-e01")).toBeVisible();
+    await expect(page.getByTestId("wishlist-item-title-prod-e01")).toHaveText(
+      "Noor Cascade Diamond Earrings"
+    );
+    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("₹45,600");
+    await expect(page.getByTestId("wishlist-unavailable-badge-prod-e01")).toHaveCount(0);
+
+    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
+    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("Added to Bag");
+
+    const transferredCart = await page.evaluate(() =>
+      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
+    );
+    expect(transferredCart.items).toHaveLength(1);
+    expect(transferredCart.items[0]).toMatchObject({
+      productId: "prod-e09",
+      productSlug: "noor-cascade-diamond-earrings",
+      sku: "JJ-ER-209-18KR-FGSI",
+    });
+
+    // Phase B: Test prod-e09, genuine VVS-EF prod-e01 (no synthetic MRP), and conflicting prod-r01 + cascade slug
+    await page.evaluate(
+      ({ legImg, sImg, bImg }) => {
+        const payload = {
+          schemaVersion: 1,
+          updatedAt: new Date().toISOString(),
+          items: [
+            {
+              productId: "prod-e09",
+              productSlug: "noor-cascade-diamond-earrings",
+              title: "Noor Cascade Diamond Earrings",
+              category: "earrings",
+              basePrice: 45600,
+              retailPrice: 49000,
+              primaryImage: legImg,
+              addedAt: new Date().toISOString(),
+            },
+            {
+              productId: "prod-e01",
+              productSlug: "noor-solitaire-stud-earrings",
+              title: "Noor Solitaire Stud Earrings",
+              category: "earrings",
+              basePrice: 48500,
+              retailPrice: 52000,
+              primaryImage: sImg,
+              addedAt: new Date().toISOString(),
+            },
+            {
+              productId: "prod-r01",
+              productSlug: "noor-cascade-diamond-earrings",
+              title: "Conflicting Identity Item",
+              category: "earrings",
+              basePrice: 45600,
+              retailPrice: 49000,
+              primaryImage: bImg,
+              addedAt: new Date().toISOString(),
+            },
+          ],
+        };
+        window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
+      },
+      { legImg: legacyImage, sImg: studImage, bImg: bandImage }
+    );
+
+    await page.reload();
+    await expect(page.getByTestId("wishlist-item-title-prod-e09")).toHaveText(
+      "Noor Cascade Diamond Earrings"
+    );
+    await expect(page.getByTestId("wishlist-card-prod-e09").locator(".line-through")).toHaveText(
+      "₹49,000"
+    );
+
+    // Genuine VVS-EF catalogue item: verified catalogue price pre-GST, no strike-through MRP
+    const studCard = page.getByTestId("wishlist-card-prod-e01");
+    await expect(page.getByTestId("wishlist-item-title-prod-e01")).toHaveText(
+      "Noor Solitaire Stud Earrings"
+    );
+    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("₹48,500");
+    await expect(page.getByTestId("wishlist-pre-gst-label-prod-e01")).toContainText("Pre-GST");
+    await expect(studCard.locator(".line-through")).toHaveCount(0);
+
+    // Conflicting ID/slug (prod-r01 + noor-cascade-diamond-earrings) must be marked unavailable
+    await expect(page.getByTestId("wishlist-unavailable-badge-prod-r01")).toBeVisible();
+    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r01")).toBeDisabled();
+
+    // Phase C: Conflicting catalogue pair (prod-e09 + noor-solitaire-stud-earrings) must be marked unavailable
+    await page.evaluate((sImg) => {
+      const payload = {
+        schemaVersion: 1,
+        updatedAt: new Date().toISOString(),
+        items: [
+          {
+            productId: "prod-e09",
+            productSlug: "noor-solitaire-stud-earrings",
+            title: "Conflicting Catalogue Identity",
+            category: "earrings",
+            basePrice: 48500,
+            retailPrice: 52000,
+            primaryImage: sImg,
+            addedAt: new Date().toISOString(),
+          },
+        ],
+      };
+      window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
+    }, studImage);
+
+    await page.reload();
+    await expect(page.getByTestId("wishlist-unavailable-badge-prod-e09")).toBeVisible();
+    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e09")).toBeDisabled();
+
+    // Phase D: Manually forged localStorage Wishlist records with unsupported VVS-EF configs
+    // must never fall back to sourceProduct.price, retailPrice/MRP, discounts, or allow Bag transfer
+    await page.evaluate(
+      ({ sImg, bImg }) => {
+        window.localStorage.removeItem("caratcraft_cart_v1");
+        const payload = {
+          schemaVersion: 1,
+          updatedAt: new Date().toISOString(),
+          items: [
+            {
+              productId: "prod-e01",
+              productSlug: "noor-solitaire-stud-earrings",
+              title: "Noor Solitaire Stud Earrings",
+              category: "earrings",
+              basePrice: 48500,
+              retailPrice: 52000,
+              primaryImage: sImg,
+              preferredConfiguration: {
+                metal: "Rose Gold",
+                purity: "18 KT",
+                diamondQuality: "VVS-EF",
+              },
+              addedAt: new Date().toISOString(),
+            },
+            {
+              productId: "prod-r01",
+              productSlug: "noor-celestial-diamond-band",
+              title: "Noor Celestial Diamond Band",
+              category: "rings",
+              basePrice: 38400,
+              retailPrice: 42000,
+              primaryImage: bImg,
+              preferredConfiguration: {
+                metal: "Yellow Gold",
+                purity: "18 KT",
+                diamondQuality: "VVS-EF",
+                ringSize: 12,
+              },
+              addedAt: new Date().toISOString(),
+            },
+          ],
+        };
+        window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
+      },
+      { sImg: studImage, bImg: bandImage }
+    );
+
+    await page.reload();
+
+    const forgedVvsCard = page.getByTestId("wishlist-card-prod-e01");
+    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("Price Unavailable");
+    await expect(page.getByTestId("wishlist-pre-gst-label-prod-e01")).toHaveCount(0);
+    await expect(forgedVvsCard.locator(".line-through")).toHaveCount(0);
+    await expect(forgedVvsCard).not.toContainText("48,500");
+    await expect(forgedVvsCard).not.toContainText("52,000");
+
+    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
+    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("unavailable");
+
+    const forgedBandCard = page.getByTestId("wishlist-card-prod-r01");
+    await expect(page.getByTestId("wishlist-price-prod-r01")).toHaveText("Price Unavailable");
+    await expect(forgedBandCard.locator(".line-through")).toHaveCount(0);
+    await expect(forgedBandCard).not.toContainText("38,400");
+    await expect(forgedBandCard).not.toContainText("42,000");
+
+    await page.getByTestId("wishlist-add-to-bag-btn-prod-r01").click();
+    await expect(page.getByTestId("wishlist-feedback-prod-r01")).toContainText("unavailable");
+
+    const cartAfterForged = await page.evaluate(() =>
+      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
+    );
+    expect(cartAfterForged.items ?? []).toHaveLength(0);
+  });
+
+  test("10. Default config helper, imageAssetKey media derivation, and Storefront reorder/compare actions", async ({
+    page,
+  }) => {
+    // 1. imageAssetKey must derive primary and gallery assets consistently across detailed & fallback products
+    for (const detail of Object.values(DETAILED_PRODUCTS)) {
+      expect(detail.imageAssetKey).toBeTruthy();
+      expect(detail.images.primary).toBe(
+        `/jawedjeweller/assets/products/${detail.imageAssetKey}-pedestal.webp`
+      );
+      expect(detail.gallery.length).toBeGreaterThanOrEqual(4);
+      for (const img of detail.gallery) {
+        expect(img.url).toContain(`/jawedjeweller/assets/products/${detail.imageAssetKey}-`);
+      }
+    }
+
+    // 2. resolveDefaultProductConfiguration succeeds strictly for every in-stock catalogue item and rejects out-of-stock
+    for (const product of SYNTHETIC_CATALOGUE_PRODUCTS) {
+      const res = resolveDefaultProductConfiguration(product);
+      expect(res.isAvailable).toBe(true);
+      expect(res.isPurchasable).toBe(true);
+      expect(res.configuration).toMatchObject({
+        metal: product.metal,
+        purity: product.purity,
+      });
+
+      const oosRes = resolveDefaultProductConfiguration({ ...product, inStock: false });
+      expect(oosRes.isPurchasable).toBe(false);
+      expect(oosRes.configuration).toBeUndefined();
+    }
+
+    // 3. /orders reorder works via validated defaults
+    await page.goto("/orders");
+    const reorderButtons = page.getByRole("button", { name: "Reorder Item" });
+    await expect(reorderButtons.first()).toBeEnabled();
+    await reorderButtons.first().click();
+    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
+
+    // 4. Compare Drawer Add to Bag works via real pointer interaction (no dispatchEvent workaround)
+    await page.goto("/");
+    const firstCompareBtn = page.locator('[data-testid^="btn-compare-"]').first();
+    await expect(firstCompareBtn).toBeVisible();
+    await firstCompareBtn.click();
+    await page.getByTestId("compare-open-modal-btn").click();
+    await page.getByTestId("compare-modal-add-suggested").click();
+    const compareAddButtons = page.locator('[data-testid^="compare-table-add-to-bag-"]');
+    await expect(compareAddButtons).toHaveCount(2);
+    await compareAddButtons.nth(0).click();
+    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
+  });
+
+  test("11. Compare Drawer at 375px and 390px supports real pointer interaction without sticky-column overlap", async ({
+    page,
+    isMobile,
+  }) => {
+    test.skip(isMobile, "Explicit mobile viewport sweep");
+
+    for (const width of [375, 390]) {
+      await page.setViewportSize({ width, height: 844 });
+      await page.goto("/");
+      await page.evaluate(() => window.localStorage.removeItem("caratcraft_cart_v1"));
+
+      const firstCompareBtn = page.locator('[data-testid^="btn-compare-"]').first();
+      await expect(firstCompareBtn).toBeVisible();
+      await firstCompareBtn.click();
+
+      await page.getByTestId("compare-open-modal-btn").click();
+      await expect(page.getByTestId("compare-modal")).toBeVisible();
+      await page.getByTestId("compare-modal-add-suggested").click();
+
+      const scrollContainer = page.getByTestId("compare-table-scroll-container");
+      const canScrollHorizontally = await scrollContainer.evaluate(
+        (el) => el.scrollWidth > el.clientWidth
+      );
+      expect(canScrollHorizontally).toBe(true);
+
+      // Verify real pointer click on both 1st and 2nd compared product Add to Bag buttons
+      const addButtons = page.locator('[data-testid^="compare-table-add-to-bag-"]');
+      await expect(addButtons).toHaveCount(2);
+      await expect(addButtons.nth(0)).toBeEnabled();
+      await addButtons.nth(0).click();
+      await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
+      await page.getByLabel("Close drawer").click();
+      await expect(page.getByTestId("mini-cart-drawer")).toHaveCount(0);
+
+      // Scroll horizontally to 2nd column and verify real pointer click succeeds without sticky obstruction
+      await scrollContainer.evaluate((el) => {
+        el.scrollLeft = el.scrollWidth;
+      });
+      await expect(addButtons.nth(1)).toBeEnabled();
+      await addButtons.nth(1).click();
+      await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
+      await page.getByLabel("Close drawer").click();
+      await expect(page.getByTestId("mini-cart-drawer")).toHaveCount(0);
+
+      await page.getByTestId("compare-modal-clear-all").click();
+      await expect(page.getByTestId("compare-modal")).toHaveCount(0);
+    }
+  });
+});
diff --git a/tests/wishlist-state.spec.ts b/tests/wishlist-state.spec.ts
index daeba54..ee9ff88 100644
--- a/tests/wishlist-state.spec.ts
+++ b/tests/wishlist-state.spec.ts
@@ -114,7 +114,7 @@ test.describe("CaratCraft Phase 6.5.2 — Wishlist State & Storage Architecture"
     await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);
 
     const config = {
-      metal: "Rose Gold" as const,
+      metal: "Yellow Gold" as const,
       purity: "18 KT" as const,
       diamondQuality: "VVS" as const,
       ringSize: 14,
~~~~~~

## 3. Critical Committed Source Files (`git show a8aa282:<path>`)

### `app/utils/product-pricing.ts`

~~~~~~ts
/**
 * Phase 6.4 Synthetic Jewellery Pricing & Ring Sizing Mathematical Engine
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * NOTE: All rates and formulas are deterministic synthetic demonstration calculations.
 * Not a live bullion quotation or financial billing calculation.
 */

import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  PriceBreakupDetails,
  ProductDetail,
  ProductVariantOption,
  RingSizeOption,
  VariantPricingResult,
} from "~/types/product-detail";

/**
 * Reconciled Indian Standard Ring Sizing Table (Sizes 5 through 25).
 * Standardised sizing benchmark for demonstration ring configuration.
 * Distinguishes Inner Circumference (mm circ.) and Inner Diameter (mm dia.).
 * Core in-stock sizes are 10 through 18. Outer sizes (5-9, 19-25) are made-to-order.
 */
export const INDIAN_RING_SIZES: RingSizeOption[] = [
  { size: 5, circumferenceMm: 44.8, diameterMm: 14.3, inStock: false, status: "made-to-order" },
  { size: 6, circumferenceMm: 45.9, diameterMm: 14.6, inStock: false, status: "made-to-order" },
  { size: 7, circumferenceMm: 46.8, diameterMm: 14.9, inStock: false, status: "made-to-order" },
  { size: 8, circumferenceMm: 48.0, diameterMm: 15.3, inStock: false, status: "made-to-order" },
  { size: 9, circumferenceMm: 49.0, diameterMm: 15.6, inStock: false, status: "made-to-order" },
  { size: 10, circumferenceMm: 50.0, diameterMm: 15.9, inStock: true, status: "in-stock" },
  { size: 11, circumferenceMm: 50.9, diameterMm: 16.2, inStock: true, status: "in-stock" },
  { size: 12, circumferenceMm: 51.8, diameterMm: 16.5, inStock: true, status: "in-stock" },
  { size: 13, circumferenceMm: 52.8, diameterMm: 16.8, inStock: true, status: "in-stock" },
  { size: 14, circumferenceMm: 54.0, diameterMm: 17.2, inStock: true, status: "in-stock" },
  { size: 15, circumferenceMm: 55.0, diameterMm: 17.5, inStock: true, status: "in-stock" },
  { size: 16, circumferenceMm: 56.0, diameterMm: 17.8, inStock: true, status: "in-stock" },
  { size: 17, circumferenceMm: 57.0, diameterMm: 18.1, inStock: true, status: "in-stock" },
  { size: 18, circumferenceMm: 58.0, diameterMm: 18.5, inStock: true, status: "in-stock" },
  { size: 19, circumferenceMm: 59.0, diameterMm: 18.8, inStock: false, status: "made-to-order" },
  { size: 20, circumferenceMm: 60.0, diameterMm: 19.1, inStock: false, status: "made-to-order" },
  { size: 21, circumferenceMm: 61.0, diameterMm: 19.4, inStock: false, status: "made-to-order" },
  { size: 22, circumferenceMm: 62.0, diameterMm: 19.7, inStock: false, status: "made-to-order" },
  { size: 23, circumferenceMm: 63.0, diameterMm: 20.0, inStock: false, status: "made-to-order" },
  { size: 24, circumferenceMm: 64.0, diameterMm: 20.4, inStock: false, status: "made-to-order" },
  { size: 25, circumferenceMm: 64.7, diameterMm: 20.6, inStock: false, status: "made-to-order" },
];

/**
 * International Ring Size Conversion Reference
 */
export interface RingSizeConversion {
  indian: number;
  circumferenceMm: number;
  diameterMm: number;
  us: string;
  uk: string;
  eu: string;
}

export const RING_SIZE_CONVERSIONS: RingSizeConversion[] = [
  { indian: 5, circumferenceMm: 44.8, diameterMm: 14.3, us: "3.5", uk: "G", eu: "44.8" },
  { indian: 8, circumferenceMm: 48.0, diameterMm: 15.3, us: "4.5", uk: "I 1/2", eu: "48.0" },
  { indian: 10, circumferenceMm: 50.0, diameterMm: 15.9, us: "5.25", uk: "K 1/2", eu: "50.0" },
  { indian: 12, circumferenceMm: 51.8, diameterMm: 16.5, us: "6", uk: "L 1/2", eu: "51.8" },
  { indian: 14, circumferenceMm: 54.0, diameterMm: 17.2, us: "7", uk: "N 1/2", eu: "54.0" },
  { indian: 16, circumferenceMm: 56.0, diameterMm: 17.8, us: "7.75", uk: "P", eu: "56.0" },
  { indian: 18, circumferenceMm: 58.0, diameterMm: 18.5, us: "8.5", uk: "Q 1/2", eu: "58.0" },
  { indian: 20, circumferenceMm: 60.0, diameterMm: 19.1, us: "9.25", uk: "S", eu: "60.0" },
  { indian: 22, circumferenceMm: 62.0, diameterMm: 19.7, us: "10", uk: "T 1/2", eu: "62.0" },
  { indian: 25, circumferenceMm: 64.7, diameterMm: 20.6, us: "11", uk: "V 1/2", eu: "64.7" },
];

/**
 * Synthetic commodity benchmark rates per gram (INR)
 */
export const SYNTHETIC_METAL_RATES: Record<string, { ratePerGram: number; purityPct: number }> = {
  "14 KT": { ratePerGram: 5850, purityPct: 58.33 },
  "18 KT": { ratePerGram: 7500, purityPct: 75.0 },
  "22 KT": { ratePerGram: 9160, purityPct: 91.67 },
  "Platinum": { ratePerGram: 4200, purityPct: 95.0 },
};

/**
 * Synthetic diamond quality multipliers per carat (INR)
 * Note: VVS-EF intentionally has no synthetic rate here (Option B Stage 2 contract).
 */
export const SYNTHETIC_DIAMOND_RATES: Partial<Record<DiamondQuality, number>> = {
  "FG-SI": 95000,
  "GH-VS": 115000,
  VVS: 145000,
};

/**
 * Calculates deterministic synthetic price breakup based on variant and optional ring size.
 * Rejects unrated diamond grades (such as VVS-EF) instead of falling back to ₹95,000.
 */
export function calculatePriceBreakup(
  variant: ProductVariantOption,
  ringSize?: number,
  gemstoneValue: number = 0
): PriceBreakupDetails {
  // Purity & metal info
  const metalInfo =
    variant.metal === "Platinum"
      ? SYNTHETIC_METAL_RATES["Platinum"]
      : SYNTHETIC_METAL_RATES[variant.purity] || SYNTHETIC_METAL_RATES["18 KT"];

  // Size weight adjustment (benchmark Size 12 = base weight, ~0.065g delta per size index)
  let adjustedGoldWeight = variant.netGoldWeightGrams;
  if (ringSize && ringSize !== 12) {
    const sizeDelta = ringSize - 12;
    adjustedGoldWeight = Math.max(1.5, Math.round((variant.netGoldWeightGrams + sizeDelta * 0.065) * 1000) / 1000);
  }

  // Metal Value = Net Gold Weight * Rate per gram
  const metalValue = Math.round(adjustedGoldWeight * metalInfo.ratePerGram);

  // Diamond Value (supports internal Stage 2 pricing-only fallback for rated grades only)
  let diamondValue = 0;
  const effectiveCaratWeight = variant.diamondCaratWeight ?? variant.pricingOnlyCaratFallback;
  if (effectiveCaratWeight && effectiveCaratWeight > 0) {
    const quality = variant.diamondQuality;
    const caratRate = quality ? SYNTHETIC_DIAMOND_RATES[quality] : undefined;
    if (caratRate === undefined) {
      throw new Error(
        `No synthetic diamond rate is defined for quality "${quality ?? "unspecified"}".`
      );
    }
    diamondValue = Math.round(effectiveCaratWeight * caratRate);
  }

  // Making charges: based on metal weight, with 50% promotional discount
  const grossMakingChargePerGram = 1600;
  const makingChargesGross = Math.round(adjustedGoldWeight * grossMakingChargePerGram);
  const makingChargesDiscount = Math.round(makingChargesGross * 0.5); // 50% promotional offer
  const makingChargesNet = makingChargesGross - makingChargesDiscount;

  // Subtotal before taxes
  const subtotal = metalValue + diamondValue + gemstoneValue + makingChargesNet;

  // Simulated GST (3% illustrative demonstration rate modeling fine jewellery)
  const gstAmount = Math.round(subtotal * 0.03);

  // Final all-inclusive selling price
  const totalPrice = subtotal + gstAmount;

  return {
    metalValue,
    diamondValue,
    gemstoneValue,
    makingChargesGross,
    makingChargesDiscount,
    makingChargesNet,
    subtotal,
    gstAmount,
    totalPrice,
    goldRatePerGram: metalInfo.ratePerGram,
    purityPct: metalInfo.purityPct,
    netGoldWeight: adjustedGoldWeight,
  };
}

/**
 * Narrow Option B Stage 2 pricing resolver with explicit provenance.
 * - Uses matching CatalogueProduct.price (pre-GST) strictly for verified default VVS-EF variants.
 * - Never invents a VVS-EF rate or falls back to ₹95,000.
 * - Preserves existing formula pricing for rated diamond grades and non-diamond variants.
 */
export function resolveVariantPricing(
  product: ProductDetail,
  variant: ProductVariantOption | null,
  selection?: Partial<ActiveVariantSelection>,
  options?: { hasUnsupportedUrlParam?: boolean }
): VariantPricingResult {
  if (options?.hasUnsupportedUrlParam || !variant || !product.inStock || !variant.inStock) {
    return {
      pricingSource: "unsupported-variant",
      isPurchasable: false,
      isPreGst: true,
      sellingPricePreGst: null,
      gstAmount: null,
      totalWithGst: null,
      retailPrice: null,
      breakup: null,
      priceLabel: "Configuration Unavailable",
      unavailableReason: "The selected configuration is not supported for this piece.",
    };
  }

  const isExplicitVariant = product.variants.some((v) => v.id === variant.id);
  if (!isExplicitVariant) {
    return {
      pricingSource: "unsupported-variant",
      isPurchasable: false,
      isPreGst: true,
      sellingPricePreGst: null,
      gstAmount: null,
      totalWithGst: null,
      retailPrice: null,
      breakup: null,
      priceLabel: "Configuration Unavailable",
      unavailableReason: "The selected variant is not explicitly supported.",
    };
  }

  if (variant.diamondQuality && SYNTHETIC_DIAMOND_RATES[variant.diamondQuality] === undefined) {
    if (variant.diamondQuality !== "VVS-EF") {
      return {
        pricingSource: "price-unavailable",
        isPurchasable: false,
        isPreGst: true,
        sellingPricePreGst: null,
        gstAmount: null,
        totalWithGst: null,
        retailPrice: null,
        breakup: null,
        priceLabel: "Pricing Unavailable",
        unavailableReason: `No verified pricing source is available for diamond grade ${variant.diamondQuality}.`,
      };
    }

    // Strict 6-point verification for narrow Option B VVS-EF catalogue selling price
    const catalogProduct = product.catalogueProductId
      ? SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === product.catalogueProductId)
      : undefined;

    const isVerifiedDefaultVvsEf =
      Boolean(catalogProduct) &&
      catalogProduct !== undefined &&
      product.catalogueProductId === catalogProduct.id &&
      product.id === catalogProduct.id &&
      product.sku === catalogProduct.sku &&
      product.slug === catalogProduct.slug &&
      variant.metal === catalogProduct.metal &&
      variant.purity === catalogProduct.purity &&
      product.defaultMetal === catalogProduct.metal &&
      product.defaultPurity === catalogProduct.purity &&
      catalogProduct.diamondSpec === "VVS-EF" &&
      product.defaultDiamondQuality === "VVS-EF" &&
      variant.diamondQuality === "VVS-EF" &&
      typeof catalogProduct.price === "number" &&
      Number.isFinite(catalogProduct.price) &&
      catalogProduct.price > 0;

    if (!isVerifiedDefaultVvsEf || !catalogProduct) {
      return {
        pricingSource: "price-unavailable",
        isPurchasable: false,
        isPreGst: true,
        sellingPricePreGst: null,
        gstAmount: null,
        totalWithGst: null,
        retailPrice: null,
        breakup: null,
        priceLabel: "Pricing Unavailable",
        unavailableReason:
          "VVS-EF catalogue pricing applies only to the verified default catalogue configuration.",
      };
    }

    const sellingPricePreGst = catalogProduct.price;
    const gstAmount = Math.round(sellingPricePreGst * 0.03);
    return {
      pricingSource: "catalogue-vvs-ef-default",
      isPurchasable: true,
      isPreGst: true,
      sellingPricePreGst,
      gstAmount,
      totalWithGst: sellingPricePreGst + gstAmount,
      retailPrice: null,
      breakup: null,
      priceLabel: "Catalogue Selling Price (Pre-GST)",
    };
  }

  const breakup = calculatePriceBreakup(variant, selection?.ringSize);
  return {
    pricingSource: "formula",
    isPurchasable: true,
    isPreGst: true,
    sellingPricePreGst: breakup.subtotal,
    gstAmount: breakup.gstAmount,
    totalWithGst: breakup.totalPrice,
    retailPrice: variant.retailPrice,
    breakup,
    priceLabel: "Illustrative Demo Price",
  };
}

/**
 * Format currency in Indian Rupees
 */
export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
~~~~~~

### `app/types/product-detail.ts`

~~~~~~ts
/**
 * Phase 6.4 Product Detail Page (PDP) Strongly Typed Domain Models
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  CatalogueProduct,
  MetalType,
  GoldPurity,
} from "~/types/catalogue";

export type DiamondQuality = "FG-SI" | "GH-VS" | "VVS" | "VVS-EF";

export interface ProductImageAngle {
  id: string;
  url: string;
  altText: string;
  label: string;
  viewType: "pedestal" | "angle" | "model" | "macro" | "detail";
}

export interface RingSizeOption {
  size: number;
  circumferenceMm: number;
  diameterMm: number;
  inStock: boolean;
  status: "in-stock" | "made-to-order";
}

export interface ProductVariantOption {
  id: string;
  sku: string;
  metal: MetalType;
  purity: GoldPurity;
  diamondQuality?: DiamondQuality;
  netGoldWeightGrams: number;
  grossWeightGrams?: number;
  diamondCaratWeight?: number;
  diamondPieces?: number;
  /**
   * @deprecated Temporary Stage 2 internal pricing-only input for rated non-VVS-EF fallback items.
   * Never display as a verified product specification. Remove in Stage 3 Option A pricing.
   */
  pricingOnlyCaratFallback?: number;
  diamondSpec?: string;
  colorHex: string;
  inStock: boolean;
  readyToShip: boolean;
  basePrice: number;
  retailPrice: number;
  supportedSizes?: number[];
  images?: ProductImageAngle[];
}

export interface PriceBreakupDetails {
  metalValue: number;
  diamondValue: number;
  gemstoneValue: number;
  makingChargesGross: number;
  makingChargesDiscount: number;
  makingChargesNet: number;
  subtotal: number;
  gstAmount: number;
  totalPrice: number;
  goldRatePerGram: number;
  purityPct: number;
  netGoldWeight: number;
}

export interface ProductSpecificationSection {
  title: string;
  attributes: {
    name: string;
    value: string;
  }[];
}

export interface ProductDetail extends CatalogueProduct {
  subtitle: string;
  /** Explicit canonical catalogue product ID when backed by SYNTHETIC_CATALOGUE_PRODUCTS. */
  catalogueProductId?: string;
  /** Stable media asset key decoupled from canonical product ID. */
  imageAssetKey?: string;
  gallery: ProductImageAngle[];
  supportedMetals: MetalType[];
  supportedPurities: GoldPurity[];
  supportedDiamondQualities?: DiamondQuality[];
  variants: ProductVariantOption[];
  specifications: ProductSpecificationSection[];
  isRing: boolean;
  ringSizeOptions?: RingSizeOption[];
  defaultMetal: MetalType;
  defaultPurity: GoldPurity;
  defaultDiamondQuality?: DiamondQuality;
  defaultRingSize?: number;
}

export interface ActiveVariantSelection {
  metal: MetalType;
  purity: GoldPurity;
  diamondQuality?: DiamondQuality;
  ringSize?: number;
}

export type VariantResolutionReason =
  | "product-unavailable"
  | "invalid-url-param"
  | "unsupported-combination"
  | "missing-ring-size"
  | "invalid-ring-size"
  | "variant-out-of-stock";

export interface VariantResolutionResult {
  variant: ProductVariantOption | null;
  isAvailable: boolean;
  reason?: VariantResolutionReason;
}

export interface ParsedVariantUrlState {
  selection: ActiveVariantSelection;
  hasUnsupportedUrlParam: boolean;
  unsupportedParams: ("metal" | "purity" | "diamond" | "size")[];
  requestedSummary?: string;
}

export type VariantPricingSource =
  | "formula"
  | "catalogue-vvs-ef-default"
  | "unsupported-variant"
  | "price-unavailable";

export interface VariantPricingResult {
  pricingSource: VariantPricingSource;
  isPurchasable: boolean;
  isPreGst: boolean;
  sellingPricePreGst: number | null;
  gstAmount: number | null;
  totalWithGst: number | null;
  retailPrice: number | null;
  breakup: PriceBreakupDetails | null;
  priceLabel: string;
  unavailableReason?: string;
}

export interface PincodeDeliveryResult {
  pincode: string;
  isValid: boolean;
  isMetro: boolean;
  estimatedDate: string;
  deliveryType: "express" | "standard";
  tryAtHomeAvailable: boolean;
  showroomAvailabilityCount: number;
}
~~~~~~

### `app/data/product-detail.ts`

~~~~~~ts
/**
 * Phase 6.4 Synthetic PDP Product Dataset
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";
import type {
  DiamondQuality,
  ProductDetail,
  ProductImageAngle,
  VariantPricingResult,
} from "~/types/product-detail";
import { INDIAN_RING_SIZES, resolveVariantPricing } from "~/utils/product-pricing";
import { resolveProductVariant } from "~/utils/product-url-state";

function parseCatalogueDiamondQuality(spec?: string): DiamondQuality | undefined {
  if (spec === "FG-SI" || spec === "GH-VS" || spec === "VVS" || spec === "VVS-EF") {
    return spec;
  }
  return undefined;
}

function generateGalleryForProduct(assetKey: string, title: string): ProductImageAngle[] {
  return [
    {
      id: "img-1",
      url: `/jawedjeweller/assets/products/${assetKey}-pedestal.webp`,
      altText: `${title} - Studio Pedestal Presentation`,
      label: "Studio View",
      viewType: "pedestal",
    },
    {
      id: "img-2",
      url: `/jawedjeweller/assets/products/${assetKey}-angle.webp`,
      altText: `${title} - 45-Degree Profile Angle`,
      label: "Profile Angle",
      viewType: "angle",
    },
    {
      id: "img-3",
      url: `/jawedjeweller/assets/products/${assetKey}-model.webp`,
      altText: `${title} - Full Studio Perspective`,
      label: "On-Body View",
      viewType: "model",
    },
    {
      id: "img-4",
      url: `/jawedjeweller/assets/products/${assetKey}-macro.webp`,
      altText: `${title} - High-Resolution Craftsmanship & Prong Macro`,
      label: "Macro Detail",
      viewType: "macro",
    },
  ];
}

function createProductImageMedia(
  imageAssetKey: string,
  title: string,
  altText: string
): {
  imageAssetKey: string;
  images: { primary: string; altText: string };
  gallery: ProductImageAngle[];
} {
  return {
    imageAssetKey,
    images: {
      primary: `/jawedjeweller/assets/products/${imageAssetKey}-pedestal.webp`,
      altText,
    },
    gallery: generateGalleryForProduct(imageAssetKey, title),
  };
}

/**
 * Flagship Representative Products for Phase 6.4 PDP
 */
export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
  // 1. DIAMOND RING: Noor Celestial Diamond Band
  "noor-celestial-diamond-band": {
    id: "prod-r01",
    catalogueProductId: "prod-r01",
    ...createProductImageMedia(
      "prod-r01",
      "Noor Celestial Diamond Band",
      "Noor Celestial Diamond Band in 18KT Yellow Gold"
    ),
    sku: "JJ-RG-101",
    slug: "noor-celestial-diamond-band",
    title: "Noor Celestial Diamond Band",
    subtitle: "Handcrafted eternity band set with brilliant round diamonds in high-polish fine gold",
    category: "rings",
    metal: "Yellow Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 38400,
    retailPrice: 42000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 84,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Eternity",
    occasion: "Daily Wear",
    collection: "Noor",
    weightGrams: 3.2,
    weightRange: "2-4g",
    ringSizes: [10, 11, 12, 13, 14, 15, 16, 17, 18],
    description: "An ethereal celebration of light. The Noor Celestial Diamond Band features forty hand-set brilliant round diamonds pavé-accented across fine gold contours.",
    createdAt: "2026-11-01T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Yellow Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    defaultRingSize: 12,
    supportedMetals: ["Yellow Gold", "Rose Gold", "White Gold"],
    supportedPurities: ["14 KT", "18 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS", "VVS"],
    variants: [
      // Yellow Gold
      {
        id: "var-yg-18k-fgsi",
        sku: "JJ-RG-101-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 38400,
        retailPrice: 42000,
      },
      {
        id: "var-yg-18k-ghvs",
        sku: "JJ-RG-101-18KY-GHVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "GH-VS",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "GH-VS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 42800,
        retailPrice: 46500,
      },
      {
        id: "var-yg-18k-vvs",
        sku: "JJ-RG-101-18KY-VVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "VVS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 49400,
        retailPrice: 53500,
      },
      {
        id: "var-yg-14k-fgsi",
        sku: "JJ-RG-101-14KY-FGSI",
        metal: "Yellow Gold",
        purity: "14 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 2.8,
        grossWeightGrams: 2.92,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 32600,
        retailPrice: 35800,
      },
      // Rose Gold
      {
        id: "var-rg-18k-fgsi",
        sku: "JJ-RG-101-18KR-FGSI",
        metal: "Rose Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: true,
        basePrice: 38400,
        retailPrice: 42000,
      },
      {
        id: "var-rg-14k-fgsi",
        sku: "JJ-RG-101-14KR-FGSI",
        metal: "Rose Gold",
        purity: "14 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 2.8,
        grossWeightGrams: 2.92,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: false,
        basePrice: 32600,
        retailPrice: 35800,
      },
      // White Gold
      {
        id: "var-wg-18k-fgsi",
        sku: "JJ-RG-101-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 38900,
        retailPrice: 42500,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-RG-101" },
          { name: "Collection", value: "Noor Heritage" },
          { name: "Style", value: "Eternity Band" },
          { name: "Gender", value: "Women" },
          { name: "Occasion", value: "Daily Wear & Celebrations" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Gold Purity", value: "18 KT (75.0% Fine Gold)" },
          { name: "Metal Tone", value: "Yellow Gold" },
          { name: "Net Gold Weight", value: "3.200 g" },
          { name: "Gross Weight", value: "3.320 g" },
        ],
      },
      {
        title: "Diamonds & Gemstones",
        attributes: [
          { name: "Total Diamond Carat", value: "0.220 ct" },
          { name: "Number of Diamonds", value: "40 Brilliant Cut Stones" },
          { name: "Clarity & Colour", value: "FG Colour, SI Clarity" },
          { name: "Setting Style", value: "Micro-Pavé Setting" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Band Width", value: "2.40 mm" },
          { name: "Band Thickness", value: "1.65 mm" },
        ],
      },
    ],
  },

  // 2. GOLD RING: Virasat Fluted Gold Band
  "virasat-fluted-gold-band": {
    id: "prod-r17",
    ...createProductImageMedia(
      "virasat-fluted-gold-band",
      "Virasat Fluted Gold Band",
      "Virasat Fluted Gold Band in 22KT Yellow Gold"
    ),
    sku: "JJ-RG-117",
    slug: "virasat-fluted-gold-band",
    title: "Virasat Fluted Gold Band",
    subtitle: "Architectural fluted gold band celebrating timeless Indian goldsmithing heritage",
    category: "rings",
    metal: "Yellow Gold",
    purity: "22 KT",
    gemstone: "None",
    price: 28500,
    retailPrice: 31000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Staff Pick",
    rating: 4.8,
    reviewCount: 42,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Band",
    occasion: "Office Wear",
    collection: "Virasat",
    weightGrams: 3.5,
    weightRange: "2-4g",
    ringSizes: [10, 12, 14, 16, 18, 20],
    description: "Solid fluted yellow gold band featuring scalloped radial engravings for understated prestige.",
    createdAt: "2026-11-03T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Yellow Gold",
    defaultPurity: "22 KT",
    defaultRingSize: 14,
    supportedMetals: ["Yellow Gold", "Rose Gold"],
    supportedPurities: ["18 KT", "22 KT"],
    variants: [
      {
        id: "var-fluted-yg-22k",
        sku: "JJ-RG-117-22KY",
        metal: "Yellow Gold",
        purity: "22 KT",
        netGoldWeightGrams: 3.5,
        grossWeightGrams: 3.5,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 28500,
        retailPrice: 31000,
      },
      {
        id: "var-fluted-yg-18k",
        sku: "JJ-RG-117-18KY",
        metal: "Yellow Gold",
        purity: "18 KT",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.2,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 24200,
        retailPrice: 26500,
      },
      {
        id: "var-fluted-rg-18k",
        sku: "JJ-RG-117-18KR",
        metal: "Rose Gold",
        purity: "18 KT",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.2,
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: false,
        basePrice: 24500,
        retailPrice: 26800,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-RG-117" },
          { name: "Collection", value: "Virasat" },
          { name: "Style", value: "Fluted Gold Band" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Gold Purity", value: "22 KT (91.6% Pure Gold)" },
          { name: "Net Gold Weight", value: "3.500 g" },
        ],
      },
    ],
  },

  // 3. SOLITAIRE RING: Falak Solitaire Diamond Ring
  "falak-solitaire-diamond-ring": {
    id: "prod-s05",
    ...createProductImageMedia(
      "prod-s01",
      "Falak Solitaire Diamond Ring",
      "Falak Solitaire Diamond Ring in Platinum"
    ),
    sku: "JJ-SL-505",
    slug: "falak-solitaire-diamond-ring",
    title: "Falak Solitaire Diamond Ring",
    subtitle: "Majestic single-stone solitaire ring elevated in fine platinum and white gold prongs",
    category: "solitaires",
    metal: "Platinum",
    purity: "18 KT",
    diamondSpec: "VVS",
    gemstone: "Diamond",
    price: 112000,
    retailPrice: 125000,
    discountPercentage: 10,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Trending",
    rating: 5.0,
    reviewCount: 31,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Solitaire",
    occasion: "Bridal & Wedding",
    collection: "Falak",
    weightGrams: 4.8,
    weightRange: "4-6g",
    ringSizes: [10, 12, 14, 16],
    description: "A show-stopping 0.75-carat round brilliant solitaire mounted in a cathedral four-prong crown.",
    createdAt: "2026-11-04T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Platinum",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "VVS",
    defaultRingSize: 12,
    supportedMetals: ["Platinum", "White Gold", "Yellow Gold"],
    supportedPurities: ["18 KT"],
    supportedDiamondQualities: ["GH-VS", "VVS"],
    variants: [
      {
        id: "var-sol-plat-vvs",
        sku: "JJ-SL-505-PT-VVS",
        metal: "Platinum",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.8,
        grossWeightGrams: 4.95,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: true,
        basePrice: 112000,
        retailPrice: 125000,
      },
      {
        id: "var-sol-plat-ghvs",
        sku: "JJ-SL-505-PT-GHVS",
        metal: "Platinum",
        purity: "18 KT",
        diamondQuality: "GH-VS",
        netGoldWeightGrams: 4.8,
        grossWeightGrams: 4.95,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "GH-VS",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 98000,
        retailPrice: 109000,
      },
      {
        id: "var-sol-wg-vvs",
        sku: "JJ-SL-505-18KW-VVS",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.2,
        grossWeightGrams: 4.35,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#CBD5E1",
        inStock: true,
        readyToShip: true,
        basePrice: 104000,
        retailPrice: 116000,
      },
      {
        id: "var-sol-yg-vvs",
        sku: "JJ-SL-505-18KY-VVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.2,
        grossWeightGrams: 4.35,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 104000,
        retailPrice: 116000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-SL-505" },
          { name: "Collection", value: "Falak Solitaires" },
          { name: "Style", value: "Classic 4-Prong Solitaire" },
        ],
      },
      {
        title: "Solitaire Specifications",
        attributes: [
          { name: "Carat Weight", value: "0.75 ct Center Stone" },
          { name: "Cut Grade", value: "Excellent Round Brilliant" },
          { name: "Clarity", value: "VVS Clarity Grade" },
        ],
      },
    ],
  },

  // 4. EARRINGS: Noor Cascade Diamond Earrings
  "noor-cascade-diamond-earrings": {
    id: "prod-e09",
    ...createProductImageMedia(
      "noor-cascade-diamond-earrings",
      "Noor Cascade Diamond Earrings",
      "Noor Cascade Diamond Earrings in 18KT Rose Gold"
    ),
    sku: "JJ-ER-209",
    slug: "noor-cascade-diamond-earrings",
    title: "Noor Cascade Diamond Earrings",
    subtitle: "Flowing drop earrings with hand-matched graduated round diamonds",
    category: "earrings",
    metal: "Rose Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 45600,
    retailPrice: 49000,
    discountPercentage: 7,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 52,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Party & Evening",
    collection: "Noor",
    weightGrams: 4.6,
    weightRange: "4-6g",
    description: "Delicate cascading drops designed to capture the ambient shimmer of celebratory evening soirees.",
    createdAt: "2026-11-05T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "Rose Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    supportedMetals: ["Rose Gold", "Yellow Gold", "White Gold"],
    supportedPurities: ["14 KT", "18 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS"],
    variants: [
      {
        id: "var-er-rg-18k-fgsi",
        sku: "JJ-ER-209-18KR-FGSI",
        metal: "Rose Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: true,
        basePrice: 45600,
        retailPrice: 49000,
      },
      {
        id: "var-er-yg-18k-fgsi",
        sku: "JJ-ER-209-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 45600,
        retailPrice: 49000,
      },
      {
        id: "var-er-wg-18k-fgsi",
        sku: "JJ-ER-209-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 46200,
        retailPrice: 49800,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-ER-209" },
          { name: "Collection", value: "Noor" },
          { name: "Fastening Type", value: "Secure Push Back Post" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Drop Length", value: "32.0 mm" },
          { name: "Motif Width", value: "8.5 mm" },
        ],
      },
    ],
  },

  // 5. NECKLACE: Rani Sahiba Emerald Choker
  "rani-sahiba-emerald-choker": {
    id: "prod-n09",
    ...createProductImageMedia(
      "prod-n01",
      "Rani Sahiba Emerald Choker",
      "Rani Sahiba Emerald Choker in 22KT Yellow Gold"
    ),
    sku: "JJ-NK-309",
    slug: "rani-sahiba-emerald-choker",
    title: "Rani Sahiba Emerald Choker",
    subtitle: "Regal choker necklace featuring emerald-tone cabochons and polki motifs (Demo model)",
    category: "necklaces",
    metal: "Yellow Gold",
    purity: "22 KT",
    gemstone: "Emerald",
    price: 185000,
    retailPrice: 205000,
    discountPercentage: 9,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Trending",
    rating: 5.0,
    reviewCount: 28,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Bridal & Wedding",
    collection: "Rani Sahiba",
    weightGrams: 28.5,
    weightRange: ">6g",
    description: "An opulent royal choker handcrafted in authentic-look 22KT gold adorned with hand-carved emerald-tone stones (Fictional demonstration piece).",
    createdAt: "2026-11-06T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "Yellow Gold",
    defaultPurity: "22 KT",
    supportedMetals: ["Yellow Gold"],
    supportedPurities: ["22 KT", "18 KT"],
    variants: [
      {
        id: "var-nk-yg-22k",
        sku: "JJ-NK-309-22KY",
        metal: "Yellow Gold",
        purity: "22 KT",
        netGoldWeightGrams: 28.5,
        grossWeightGrams: 34.2,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 185000,
        retailPrice: 205000,
      },
      {
        id: "var-nk-yg-18k",
        sku: "JJ-NK-309-18KY",
        metal: "Yellow Gold",
        purity: "18 KT",
        netGoldWeightGrams: 25.0,
        grossWeightGrams: 30.5,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 162000,
        retailPrice: 179000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-NK-309" },
          { name: "Collection", value: "Rani Sahiba Royal" },
          { name: "Choker Fit", value: "Adjustable Dori Cord" },
        ],
      },
      {
        title: "Gemstones",
        attributes: [
          { name: "Primary Stone", value: "Emerald-tone gemstone · Fictional demonstration specification" },
          { name: "Gemstone Weight", value: "5.70 ct (Simulated)" },
        ],
      },
    ],
  },

  // 6. BRACELET: Noor Tennis Diamond Bracelet
  "noor-tennis-diamond-bracelet": {
    id: "prod-b06",
    ...createProductImageMedia(
      "prod-b01",
      "Noor Tennis Diamond Bracelet",
      "Noor Tennis Diamond Bracelet in 18KT White Gold"
    ),
    sku: "JJ-BR-406",
    slug: "noor-tennis-diamond-bracelet",
    title: "Noor Tennis Diamond Bracelet",
    subtitle: "Continuous line bracelet set with fifty-two precision-set round brilliant diamonds",
    category: "bracelets",
    metal: "White Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 88000,
    retailPrice: 96000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 37,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Party & Evening",
    collection: "Noor",
    weightGrams: 9.8,
    weightRange: ">6g",
    description: "The quintessential luxury tennis bracelet. Fifty-two brilliant diamonds mounted in flexible articulated box prongs.",
    createdAt: "2026-11-07T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "White Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    supportedMetals: ["White Gold", "Yellow Gold", "Rose Gold"],
    supportedPurities: ["18 KT", "14 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS"],
    variants: [
      {
        id: "var-br-wg-18k-fgsi",
        sku: "JJ-BR-406-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 9.8,
        grossWeightGrams: 10.2,
        diamondCaratWeight: 1.15,
        diamondPieces: 52,
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: true,
        basePrice: 88000,
        retailPrice: 96000,
      },
      {
        id: "var-br-yg-18k-fgsi",
        sku: "JJ-BR-406-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 9.8,
        grossWeightGrams: 10.2,
        diamondCaratWeight: 1.15,
        diamondPieces: 52,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 88000,
        retailPrice: 96000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-BR-406" },
          { name: "Collection", value: "Noor" },
          { name: "Clasp", value: "Double Safety Box Clasp" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Wrist Length", value: "7.0 inches (17.8 cm)" },
          { name: "Width", value: "3.2 mm" },
        ],
      },
    ],
  },
};

/**
 * Fallback generator for any catalogue product not explicitly in the detailed flagship record.
 * Preserves canonical catalogue identity, supported metal/purity, and distinct diamond grades
 * without fabricating unsupported variants or synthetic diamond/gross-weight specifications.
 */
export function getProductDetailBySlug(slug: string): ProductDetail | undefined {
  if (DETAILED_PRODUCTS[slug]) {
    return DETAILED_PRODUCTS[slug];
  }

  const catalogProduct = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.slug === slug);
  if (!catalogProduct) return undefined;

  const isRing = catalogProduct.category === "rings" || catalogProduct.category === "solitaires";
  const parsedDiamondQuality = parseCatalogueDiamondQuality(catalogProduct.diamondSpec);
  const defaultRingSize = isRing
    ? catalogProduct.ringSizes && catalogProduct.ringSizes.length > 0
      ? catalogProduct.ringSizes.includes(12)
        ? 12
        : catalogProduct.ringSizes[0]
      : 12
    : undefined;

  const colorHex =
    catalogProduct.metal === "Platinum"
      ? "#CBD5E1"
      : catalogProduct.metal.includes("Rose")
        ? "#F43F5E"
        : catalogProduct.metal.includes("White")
          ? "#94A3B8"
          : "#D97706";

  const isRatedFallbackDiamond =
    parsedDiamondQuality !== undefined && parsedDiamondQuality !== "VVS-EF";
  const imageAssetKey = catalogProduct.id;

  return {
    ...catalogProduct,
    catalogueProductId: catalogProduct.id,
    imageAssetKey,
    subtitle: `${catalogProduct.title} crafted in fine ${catalogProduct.metal} (${catalogProduct.purity})`,
    isRing,
    ringSizeOptions: isRing ? INDIAN_RING_SIZES : undefined,
    defaultMetal: catalogProduct.metal,
    defaultPurity: catalogProduct.purity,
    defaultDiamondQuality: parsedDiamondQuality,
    defaultRingSize,
    supportedMetals: [catalogProduct.metal],
    supportedPurities: [catalogProduct.purity],
    supportedDiamondQualities: parsedDiamondQuality ? [parsedDiamondQuality] : undefined,
    gallery: generateGalleryForProduct(imageAssetKey, catalogProduct.title),
    variants: [
      {
        id: `var-${catalogProduct.id}-default`,
        sku: `${catalogProduct.sku}-DEF`,
        metal: catalogProduct.metal,
        purity: catalogProduct.purity,
        diamondQuality: parsedDiamondQuality,
        diamondSpec: catalogProduct.diamondSpec,
        netGoldWeightGrams: catalogProduct.weightGrams,
        pricingOnlyCaratFallback: isRatedFallbackDiamond ? 0.2 : undefined,
        colorHex,
        inStock: catalogProduct.inStock,
        readyToShip: catalogProduct.readyToShip,
        basePrice: catalogProduct.price,
        retailPrice: catalogProduct.retailPrice,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: catalogProduct.sku },
          { name: "Category", value: catalogProduct.category.toUpperCase() },
          { name: "Occasion", value: catalogProduct.occasion || "Celebration" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Metal Tone", value: catalogProduct.metal },
          { name: "Gold Purity", value: catalogProduct.purity },
          { name: "Weight", value: `${catalogProduct.weightGrams} g` },
          ...(parsedDiamondQuality
            ? [{ name: "Diamond Grade", value: parsedDiamondQuality }]
            : []),
        ],
      },
    ],
  };
}

/**
 * Legacy pre-DEF-003 Stage 2 standalone IDs mapped by preserved public product slug.
 * Used strictly to migrate/resolve persisted client records (such as Wishlist items)
 * that reference both an old standalone ID and the preserved standalone slug.
 */
export const LEGACY_STANDALONE_DETAIL_IDS: Record<string, string> = {
  "virasat-fluted-gold-band": "prod-r06",
  "falak-solitaire-diamond-ring": "prod-s01",
  "noor-cascade-diamond-earrings": "prod-e01",
  "rani-sahiba-emerald-choker": "prod-n01",
  "noor-tennis-diamond-bracelet": "prod-b01",
};

export interface DefaultProductConfigResolution {
  detail?: ProductDetail;
  configuration?: SelectedConfiguration;
  pricing?: VariantPricingResult;
  isAvailable: boolean;
  isPurchasable: boolean;
  unavailableReason?: string;
}

/**
 * Resolves and strictly validates the explicit default configuration for a product
 * without falling back to `variants[0]` or inventing an unsupported ring size.
 */
export function resolveDefaultProductConfiguration(
  product: Pick<CatalogueProduct, "slug" | "inStock">,
  options?: { requireRingSize?: boolean }
): DefaultProductConfigResolution {
  const detail = getProductDetailBySlug(product.slug);
  if (!detail || !product.inStock || !detail.inStock) {
    return {
      detail,
      isAvailable: false,
      isPurchasable: false,
      unavailableReason: "This creation is currently unavailable.",
    };
  }

  const requireRingSize = options?.requireRingSize ?? detail.isRing;
  const candidateConfig: SelectedConfiguration = {
    metal: detail.defaultMetal,
    purity: detail.defaultPurity,
    diamondQuality: detail.defaultDiamondQuality,
    ringSize: detail.isRing ? detail.defaultRingSize : undefined,
  };

  const variantResolution = resolveProductVariant(detail, candidateConfig, {
    requireRingSize,
  });

  if (!variantResolution.isAvailable || !variantResolution.variant) {
    return {
      detail,
      isAvailable: false,
      isPurchasable: false,
      unavailableReason: variantResolution.reason
        ? `Default configuration unavailable (${variantResolution.reason}).`
        : "Default configuration is currently unavailable.",
    };
  }

  const pricing = resolveVariantPricing(
    detail,
    variantResolution.variant,
    candidateConfig
  );

  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
    return {
      detail,
      configuration: candidateConfig,
      pricing,
      isAvailable: true,
      isPurchasable: false,
      unavailableReason:
        pricing.unavailableReason ||
        "Pricing is unavailable for the default configuration.",
    };
  }

  return {
    detail,
    configuration: candidateConfig,
    pricing,
    isAvailable: true,
    isPurchasable: true,
  };
}
~~~~~~

### `app/utils/product-url-state.ts`

~~~~~~ts
/**
 * Phase 6.4 PDP URL State & Query Parameter Synchronization
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type { GoldPurity, MetalType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  ParsedVariantUrlState,
  ProductDetail,
  VariantResolutionResult,
} from "~/types/product-detail";

export const METAL_SLUG_MAP: Record<string, MetalType> = {
  "yellow-gold": "Yellow Gold",
  "rose-gold": "Rose Gold",
  "white-gold": "White Gold",
  platinum: "Platinum",
};

export const METAL_TO_SLUG_MAP: Record<MetalType, string> = {
  "Yellow Gold": "yellow-gold",
  "Rose Gold": "rose-gold",
  "White Gold": "white-gold",
  Platinum: "platinum",
};

export const PURITY_SLUG_MAP: Record<string, GoldPurity> = {
  "14kt": "14 KT",
  "18kt": "18 KT",
  "22kt": "22 KT",
};

export const PURITY_TO_SLUG_MAP: Record<GoldPurity, string> = {
  "14 KT": "14kt",
  "18 KT": "18kt",
  "22 KT": "22kt",
};

export const DIAMOND_SLUG_MAP: Record<string, DiamondQuality> = {
  "fg-si": "FG-SI",
  "gh-vs": "GH-VS",
  vvs: "VVS",
  "vvs-ef": "VVS-EF",
};

export const DIAMOND_TO_SLUG_MAP: Record<DiamondQuality, string> = {
  "FG-SI": "fg-si",
  "GH-VS": "gh-vs",
  VVS: "vvs",
  "VVS-EF": "vvs-ef",
};

/**
 * Checks whether a ring size is valid for the given product (and optional variant).
 */
export function isSupportedRingSize(
  product: ProductDetail,
  ringSize: number | undefined,
  variantSupportedSizes?: number[]
): boolean {
  if (ringSize === undefined || !Number.isInteger(ringSize)) {
    return false;
  }
  if (variantSupportedSizes && variantSupportedSizes.length > 0) {
    if (!variantSupportedSizes.includes(ringSize)) return false;
  }
  if (product.ringSizeOptions && product.ringSizeOptions.length > 0) {
    return product.ringSizeOptions.some((opt) => opt.size === ringSize);
  }
  return ringSize >= 5 && ringSize <= 25;
}

/**
 * Strictly resolves a configuration against explicitly defined product variants.
 * Never falls back to variants[0]. Validates ring size separately from variant identity.
 */
export function resolveProductVariant(
  product: ProductDetail,
  selection: Partial<ActiveVariantSelection>,
  options?: {
    requireRingSize?: boolean;
    hasUnsupportedUrlParam?: boolean;
  }
): VariantResolutionResult {
  if (!product.inStock) {
    return { variant: null, isAvailable: false, reason: "product-unavailable" };
  }

  if (options?.hasUnsupportedUrlParam) {
    return { variant: null, isAvailable: false, reason: "invalid-url-param" };
  }

  const requiresDiamondGrade = Boolean(
    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
  );

  const matchedVariant = product.variants.find((v) => {
    if (v.metal !== selection.metal || v.purity !== selection.purity) {
      return false;
    }
    if (requiresDiamondGrade || v.diamondQuality !== undefined) {
      return Boolean(selection.diamondQuality) && v.diamondQuality === selection.diamondQuality;
    }
    return selection.diamondQuality === undefined && v.diamondQuality === undefined;
  });

  if (!matchedVariant) {
    return { variant: null, isAvailable: false, reason: "unsupported-combination" };
  }

  if (!matchedVariant.inStock) {
    return { variant: null, isAvailable: false, reason: "variant-out-of-stock" };
  }

  if (product.isRing) {
    if (selection.ringSize === undefined) {
      if (options?.requireRingSize) {
        return { variant: null, isAvailable: false, reason: "missing-ring-size" };
      }
    } else if (!isSupportedRingSize(product, selection.ringSize, matchedVariant.supportedSizes)) {
      return { variant: null, isAvailable: false, reason: "invalid-ring-size" };
    }
  }

  return { variant: matchedVariant, isAvailable: true };
}

/**
 * Computes available axis choices backed by actual product variants.
 */
export function getAvailableVariantOptions(
  product: ProductDetail,
  selection: Partial<ActiveVariantSelection>
): {
  availableMetals: MetalType[];
  availablePurities: GoldPurity[];
  availableDiamondQualities: DiamondQuality[];
} {
  const metalsForPurity = product.variants
    .filter((v) => !selection.purity || v.purity === selection.purity)
    .map((v) => v.metal);
  const availableMetals = product.supportedMetals.filter((m) =>
    new Set(metalsForPurity).has(m)
  );

  const puritiesForMetal = product.variants
    .filter((v) => !selection.metal || v.metal === selection.metal)
    .map((v) => v.purity);
  const availablePurities = product.supportedPurities.filter((p) =>
    new Set(puritiesForMetal).has(p)
  );

  const diamondQualitiesForCombo = product.variants
    .filter(
      (v) =>
        (!selection.metal || v.metal === selection.metal) &&
        (!selection.purity || v.purity === selection.purity) &&
        v.diamondQuality !== undefined
    )
    .map((v) => v.diamondQuality as DiamondQuality);

  const availableDiamondQualities = (product.supportedDiamondQualities ?? []).filter((q) =>
    new Set(diamondQualitiesForCombo).has(q)
  );

  return {
    availableMetals,
    availablePurities,
    availableDiamondQualities,
  };
}

/**
 * Parses URL search params against a product's supported configurations without silently
 * coercing invalid/unsupported query parameters into a different purchasable configuration.
 */
export function parseVariantUrlState(
  searchParams: URLSearchParams,
  product: ProductDetail
): ParsedVariantUrlState {
  const unsupportedParams: ("metal" | "purity" | "diamond" | "size")[] = [];
  const requestedParts: string[] = [];

  // Metal
  const rawMetal = searchParams.get("metal");
  const metalParam = rawMetal?.trim().toLowerCase();
  let metal: MetalType = product.defaultMetal;
  if (metalParam !== undefined && metalParam !== "") {
    const parsedMetal = METAL_SLUG_MAP[metalParam];
    if (parsedMetal && product.supportedMetals.includes(parsedMetal)) {
      metal = parsedMetal;
    } else {
      unsupportedParams.push("metal");
      requestedParts.push(`metal=${rawMetal}`);
      if (parsedMetal) metal = parsedMetal;
    }
  }

  // Purity
  const rawPurity = searchParams.get("purity");
  const purityParam = rawPurity?.trim().toLowerCase();
  let purity: GoldPurity = product.defaultPurity;
  if (purityParam !== undefined && purityParam !== "") {
    const parsedPurity = PURITY_SLUG_MAP[purityParam];
    if (parsedPurity && product.supportedPurities.includes(parsedPurity)) {
      purity = parsedPurity;
    } else {
      unsupportedParams.push("purity");
      requestedParts.push(`purity=${rawPurity}`);
      if (parsedPurity) purity = parsedPurity;
    }
  }

  // Diamond Quality
  const rawDiamond = searchParams.get("diamond");
  const diamondParam = rawDiamond?.trim().toLowerCase();
  const hasSupportedDiamonds = Boolean(
    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
  );
  let diamondQuality: DiamondQuality | undefined = hasSupportedDiamonds
    ? product.defaultDiamondQuality || product.supportedDiamondQualities![0]
    : undefined;

  if (diamondParam !== undefined && diamondParam !== "") {
    const parsedDiamond = DIAMOND_SLUG_MAP[diamondParam];
    if (
      hasSupportedDiamonds &&
      parsedDiamond &&
      product.supportedDiamondQualities!.includes(parsedDiamond)
    ) {
      diamondQuality = parsedDiamond;
    } else {
      unsupportedParams.push("diamond");
      requestedParts.push(`diamond=${rawDiamond}`);
      if (parsedDiamond) diamondQuality = parsedDiamond;
    }
  }

  // Ring Size (if product is a ring)
  let ringSize: number | undefined;
  if (product.isRing) {
    const rawSize = searchParams.get("size");
    const sizeParam = rawSize?.trim();
    if (sizeParam !== undefined && sizeParam !== "") {
      const isDigitsOnly = /^\d+$/.test(sizeParam);
      const parsedSize = isDigitsOnly ? Number.parseInt(sizeParam, 10) : Number.NaN;
      if (isSupportedRingSize(product, parsedSize)) {
        ringSize = parsedSize;
      } else {
        unsupportedParams.push("size");
        requestedParts.push(`size=${rawSize}`);
      }
    } else if (product.defaultRingSize !== undefined) {
      ringSize = product.defaultRingSize;
    }
  }

  return {
    selection: {
      metal,
      purity,
      diamondQuality,
      ringSize,
    },
    hasUnsupportedUrlParam: unsupportedParams.length > 0,
    unsupportedParams,
    requestedSummary: requestedParts.length > 0 ? requestedParts.join(", ") : undefined,
  };
}

/**
 * Parses URL search params into ActiveVariantSelection.
 */
export function parseVariantParams(
  searchParams: URLSearchParams,
  product: ProductDetail
): ActiveVariantSelection {
  return parseVariantUrlState(searchParams, product).selection;
}

/**
 * Builds URL search params representing the active variant configuration.
 */
export function buildVariantSearchParams(
  selection: ActiveVariantSelection,
  isRing: boolean
): URLSearchParams {
  const params = new URLSearchParams();

  if (selection.metal) {
    const metalSlug = METAL_TO_SLUG_MAP[selection.metal];
    if (metalSlug) params.set("metal", metalSlug);
  }

  if (selection.purity) {
    const puritySlug = PURITY_TO_SLUG_MAP[selection.purity];
    if (puritySlug) params.set("purity", puritySlug);
  }

  if (selection.diamondQuality) {
    const diamondSlug = DIAMOND_TO_SLUG_MAP[selection.diamondQuality];
    if (diamondSlug) params.set("diamond", diamondSlug);
  }

  if (isRing && selection.ringSize !== undefined) {
    params.set("size", selection.ringSize.toString());
  }

  return params;
}
~~~~~~

### `app/context/cart-context.tsx`

~~~~~~tsx
/**
 * Phase 6.5.4 Shopping Bag Context & Persistent State Provider
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  AddToCartProductPayload,
  CartContextValue,
  CartItem,
  CartPriceChangeStatus,
  CartSummary,
  SelectedConfiguration,
  StoredCartItem,
} from "~/types/commerce";
import {
  CART_STORAGE_KEY,
  clearCartFromStorage,
  generateLineItemKey,
  loadCartFromStorage,
  MAX_ITEM_QUANTITY,
  saveCartToStorage,
} from "~/utils/cart-storage";
import { resolveVariantPricing } from "~/utils/product-pricing";
import { resolveProductVariant } from "~/utils/product-url-state";
import { isValidSelectedConfiguration } from "~/utils/wishlist-storage";

const CartContext = React.createContext<CartContextValue | null>(null);

declare global {
  interface Window {
    __CARATCRAFT_CART__?: CartContextValue;
  }
}

export interface CartProviderProps {
  children: React.ReactNode;
}

/**
 * Re-evaluates canonical pricing and availability for a stored cart item.
 * Never falls back to variants[0].
 */
function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
  const detail = getProductDetailBySlug(stored.productSlug);
  if (!detail || !detail.inStock) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const variantResolution = resolveProductVariant(detail, stored.configuration, {
    requireRingSize: detail.isRing,
  });

  if (!variantResolution.isAvailable || !variantResolution.variant) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const pricing = resolveVariantPricing(
    detail,
    variantResolution.variant,
    stored.configuration
  );

  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const canonicalUnitPrice = pricing.sellingPricePreGst;
  const retailPriceSnapshot =
    pricing.pricingSource === "catalogue-vvs-ef-default"
      ? canonicalUnitPrice
      : stored.retailPriceSnapshot;

  let priceChangeStatus: CartPriceChangeStatus = "unchanged";
  if (canonicalUnitPrice > stored.unitPriceSnapshot) {
    priceChangeStatus = "increased";
  } else if (canonicalUnitPrice < stored.unitPriceSnapshot) {
    priceChangeStatus = "decreased";
  }

  return {
    ...stored,
    retailPriceSnapshot,
    canonicalUnitPrice,
    priceChangeStatus,
    isAvailable: true,
  };
}

/**
 * Derives comprehensive CartSummary metrics from in-memory cart items.
 */
function deriveCartSummary(items: CartItem[]): CartSummary {
  let totalQuantity = 0;
  let subtotal = 0;
  let totalSavings = 0;
  let hasPriceChanges = false;
  let hasUnavailableItems = false;

  for (const item of items) {
    totalQuantity += item.quantity;
    if (!item.isAvailable || item.priceChangeStatus === "unavailable") {
      hasUnavailableItems = true;
      continue; // Unavailable items are excluded from payable subtotal, savings, and GST
    }

    if (
      item.priceChangeStatus === "increased" ||
      item.priceChangeStatus === "decreased"
    ) {
      hasPriceChanges = true;
    }

    const lineSubtotal = item.canonicalUnitPrice * item.quantity;
    subtotal += lineSubtotal;

    if (item.retailPriceSnapshot > item.canonicalUnitPrice) {
      totalSavings +=
        (item.retailPriceSnapshot - item.canonicalUnitPrice) * item.quantity;
    }
  }

  // Simulated GST (3%) applied once to the aggregate cart subtotal
  const simulatedGst = Math.round(subtotal * 0.03);
  const finalTotal = subtotal + simulatedGst;

  return {
    uniqueLineCount: items.length,
    totalQuantity,
    subtotal,
    totalSavings,
    simulatedGst,
    finalTotal,
    hasPriceChanges,
    hasUnavailableItems,
  };
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  // Neutral initial state for safe server-side rendering
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Client-only hydration and cross-tab synchronisation
  React.useEffect(() => {
    const rawStored = loadCartFromStorage();
    const evaluated = rawStored.map(evaluateCanonicalItem);
    setItems(evaluated);
    setIsHydrated(true);

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        if (event.newValue === null) {
          setItems([]);
        } else {
          const freshStored = loadCartFromStorage();
          setItems(freshStored.map(evaluateCanonicalItem));
        }
      } else if (event.key === null) {
        // localStorage.clear() occurred in another tab
        setItems([]);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Summary derived via useMemo
  const summary = React.useMemo(() => deriveCartSummary(items), [items]);
  const itemCount = summary.totalQuantity;

  // Add to Cart
  const addToCart = React.useCallback(
    (
      product: AddToCartProductPayload,
      configuration: SelectedConfiguration,
      quantity = 1
    ) => {
      // 1. Configuration schema validation
      if (!isValidSelectedConfiguration(configuration)) {
        return {
          success: false,
          error: "Invalid design configuration specified.",
        };
      }

      // 2. Canonical product, ring size, strict variant, and pricing validation
      const detail = getProductDetailBySlug(product.slug);
      if (!detail || !detail.inStock) {
        return {
          success: false,
          error: "This design is currently unavailable.",
        };
      }

      const variantResolution = resolveProductVariant(detail, configuration, {
        requireRingSize: detail.isRing,
      });

      if (!variantResolution.isAvailable || !variantResolution.variant) {
        if (variantResolution.reason === "missing-ring-size") {
          return {
            success: false,
            error: "Ring size selection is required for ring designs.",
          };
        }
        return {
          success: false,
          error: "Selected configuration is not available for this design.",
        };
      }

      const pricing = resolveVariantPricing(
        detail,
        variantResolution.variant,
        configuration
      );
      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
        return {
          success: false,
          error:
            pricing.unavailableReason ||
            "Pricing is unavailable for the selected configuration.",
        };
      }

      const canonicalUnitPrice = pricing.sellingPricePreGst;
      const retailPriceSnapshot =
        pricing.retailPrice ?? pricing.sellingPricePreGst;
      const matchedVariant = variantResolution.variant;

      const lineItemKey = generateLineItemKey(detail.id, configuration);
      const requestedQty = Math.max(1, Math.floor(quantity));

      const existing = items.find((item) => item.lineItemKey === lineItemKey);
      if (existing && existing.quantity >= MAX_ITEM_QUANTITY) {
        return {
          success: false,
          error: `Maximum limit of ${MAX_ITEM_QUANTITY} units reached for this design configuration.`,
          lineItemKey,
        };
      }

      const resultStatus: {
        success: boolean;
        error?: string;
        lineItemKey?: string;
      } = {
        success: true,
        lineItemKey,
      };

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.lineItemKey === lineItemKey
        );

        if (existingIndex >= 0) {
          const itemToUpdate = prevItems[existingIndex];
          const targetQty = Math.min(
            MAX_ITEM_QUANTITY,
            itemToUpdate.quantity + requestedQty
          );
          const updated = [...prevItems];
          updated[existingIndex] = {
            ...itemToUpdate,
            quantity: targetQty,
          };
          saveCartToStorage(updated);
          return updated;
        }

        const newItem: CartItem = {
          lineItemKey,
          productId: detail.id,
          productSlug: detail.slug,
          sku: matchedVariant.sku || detail.sku,
          variantId: matchedVariant.id,
          title: detail.title,
          category: detail.category,
          primaryImage: detail.images.primary,
          configuration: {
            metal: configuration.metal,
            purity: configuration.purity,
            diamondQuality: configuration.diamondQuality,
            ringSize: configuration.ringSize,
          },
          unitPriceSnapshot: canonicalUnitPrice,
          retailPriceSnapshot,
          canonicalUnitPrice,
          quantity: Math.min(MAX_ITEM_QUANTITY, requestedQty),
          priceChangeStatus: "unchanged",
          isAvailable: true,
          addedAt: new Date().toISOString(),
        };

        const updated = [...prevItems, newItem];
        saveCartToStorage(updated);
        return updated;
      });

      return resultStatus;
    },
    [items]
  );

  // Update Quantity
  const updateQuantity = React.useCallback(
    (lineItemKey: string, nextQuantity: number) => {
      let resultStatus: { success: boolean; error?: string } = {
        success: true,
      };

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.lineItemKey === lineItemKey
        );
        if (existingIndex < 0) {
          return prevItems;
        }

        if (nextQuantity <= 0) {
          const updated = prevItems.filter(
            (item) => item.lineItemKey !== lineItemKey
          );
          saveCartToStorage(updated);
          return updated;
        }

        const clampedQty = Math.min(
          MAX_ITEM_QUANTITY,
          Math.max(1, Math.floor(nextQuantity))
        );
        if (nextQuantity > MAX_ITEM_QUANTITY) {
          resultStatus = {
            success: true,
            error: `Quantity capped at maximum limit of ${MAX_ITEM_QUANTITY} units.`,
          };
        }

        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: clampedQty,
        };
        saveCartToStorage(updated);
        return updated;
      });

      return resultStatus;
    },
    [items]
  );

  // Remove from Cart
  const removeFromCart = React.useCallback((lineItemKey: string) => {
    setItems((prevItems) => {
      const updated = prevItems.filter(
        (item) => item.lineItemKey !== lineItemKey
      );
      saveCartToStorage(updated);
      return updated;
    });
  }, []);

  // Clear Cart
  const clearCart = React.useCallback(() => {
    setItems([]);
    clearCartFromStorage();
  }, []);

  // Get Cart Item
  const getCartItem = React.useCallback(
    (lineItemKey: string) => {
      return items.find((item) => item.lineItemKey === lineItemKey);
    },
    [items]
  );

  const contextValue: CartContextValue = React.useMemo(
    () => ({
      items,
      summary,
      itemCount,
      isHydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getCartItem,
    }),
    [
      items,
      summary,
      itemCount,
      isHydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getCartItem,
    ]
  );

  // Expose in-browser telemetry for Playwright tests in development or test environments
  React.useEffect(() => {
    if (__CARATCRAFT_TEST_TELEMETRY__ && typeof window !== "undefined") {
      window.__CARATCRAFT_CART__ = contextValue;
    }
  }, [contextValue]);

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
};

/**
 * Hook to consume CartContext.
 */
export function useCart(): CartContextValue {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
~~~~~~

### `app/context/wishlist-context.tsx`

~~~~~~tsx
/**
 * Phase 6.5 Wishlist Context & Persistent State Provider
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { getProductDetailBySlug } from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";
import type {
  SelectedConfiguration,
  WishlistContextValue,
  WishlistItem,
} from "~/types/commerce";
import type { ProductDetail } from "~/types/product-detail";
import { resolveProductVariant } from "~/utils/product-url-state";
import {
  clearWishlistFromStorage,
  loadWishlistFromStorage,
  saveWishlistToStorage,
  WISHLIST_STORAGE_KEY,
} from "~/utils/wishlist-storage";

const WishlistContext = React.createContext<WishlistContextValue | null>(null);

declare global {
  interface Window {
    __CARATCRAFT_WISHLIST__?: WishlistContextValue;
  }
}

export interface WishlistProviderProps {
  children: React.ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({
  children,
}) => {
  // Neutral initial state for safe server-side rendering
  const [items, setItems] = React.useState<WishlistItem[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Client-only hydration effect
  React.useEffect(() => {
    const storedItems = loadWishlistFromStorage();
    setItems(storedItems);
    setIsHydrated(true);

    // Cross-tab synchronization via standard storage event
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === WISHLIST_STORAGE_KEY) {
        if (event.newValue === null) {
          setItems([]);
        } else {
          const reloaded = loadWishlistFromStorage();
          setItems(reloaded);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Add to Wishlist (Product-level identity, duplicate prevention, strict config validation)
  const addToWishlist = React.useCallback(
    (
      product: CatalogueProduct | ProductDetail,
      preferredConfiguration?: SelectedConfiguration
    ) => {
      const detail = getProductDetailBySlug(product.slug);
      if (!detail || !detail.inStock) {
        return;
      }

      if (preferredConfiguration !== undefined) {
        const res = resolveProductVariant(detail, preferredConfiguration, {
          requireRingSize: false,
        });
        if (!res.isAvailable) {
          return;
        }
      }

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.productId === detail.id
        );

        if (existingIndex >= 0) {
          // If already wishlisted, preserve existing item or update preferredConfiguration if provided
          if (preferredConfiguration) {
            const updated = [...prevItems];
            updated[existingIndex] = {
              ...updated[existingIndex],
              preferredConfiguration,
            };
            saveWishlistToStorage(updated);
            return updated;
          }
          return prevItems;
        }

        const newItem: WishlistItem = {
          productId: detail.id,
          productSlug: detail.slug,
          title: detail.title,
          category: detail.category,
          primaryImage: detail.images.primary,
          basePrice: detail.price,
          retailPrice: detail.retailPrice,
          preferredConfiguration,
          addedAt: new Date().toISOString(),
        };

        const next = [newItem, ...prevItems];
        saveWishlistToStorage(next);
        return next;
      });
    },
    []
  );

  // Remove from Wishlist
  const removeFromWishlist = React.useCallback((productId: string) => {
    setItems((prevItems) => {
      const next = prevItems.filter((item) => item.productId !== productId);
      saveWishlistToStorage(next);
      return next;
    });
  }, []);

  // Toggle Wishlist
  const toggleWishlist = React.useCallback(
    (
      product: CatalogueProduct | ProductDetail,
      preferredConfiguration?: SelectedConfiguration
    ) => {
      const detail = getProductDetailBySlug(product.slug);
      const canonicalId = detail ? detail.id : product.id;

      setItems((prevItems) => {
        const exists = prevItems.some((item) => item.productId === canonicalId);
        if (exists) {
          const next = prevItems.filter((item) => item.productId !== canonicalId);
          saveWishlistToStorage(next);
          return next;
        }

        if (!detail || !detail.inStock) {
          return prevItems;
        }

        if (preferredConfiguration !== undefined) {
          const res = resolveProductVariant(detail, preferredConfiguration, {
            requireRingSize: false,
          });
          if (!res.isAvailable) {
            return prevItems;
          }
        }

        const newItem: WishlistItem = {
          productId: detail.id,
          productSlug: detail.slug,
          title: detail.title,
          category: detail.category,
          primaryImage: detail.images.primary,
          basePrice: detail.price,
          retailPrice: detail.retailPrice,
          preferredConfiguration,
          addedAt: new Date().toISOString(),
        };
        const next = [newItem, ...prevItems];
        saveWishlistToStorage(next);
        return next;
      });
    },
    []
  );

  // Check if wishlisted
  const isWishlisted = React.useCallback(
    (productId: string): boolean => {
      return items.some((item) => item.productId === productId);
    },
    [items]
  );

  // Clear Wishlist
  const clearWishlist = React.useCallback(() => {
    setItems([]);
    clearWishlistFromStorage();
  }, []);

  const contextValue = React.useMemo<WishlistContextValue>(
    () => ({
      items,
      wishlistCount: items.length,
      isHydrated,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    }),
    [
      items,
      isHydrated,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    ]
  );

  // Expose on window in browser for headless E2E verification in development or test environments
  React.useEffect(() => {
    if (__CARATCRAFT_TEST_TELEMETRY__ && typeof window !== "undefined") {
      window.__CARATCRAFT_WISHLIST__ = contextValue;
    }
  }, [contextValue]);

  return (
    <WishlistContext.Provider value={contextValue}>
      {children}
    </WishlistContext.Provider>
  );
};

/**
 * Hook to access Wishlist state and mutations.
 */
export function useWishlist(): WishlistContextValue {
  const context = React.useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
~~~~~~

### `app/routes/product.tsx`

~~~~~~tsx
/**
 * Phase 6.4 Storefront Product Detail Page (PDP) Route
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { GlobalHeader } from "~/components/navigation/global-header";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { useWishlist } from "~/context/wishlist-context";
import { DeliveryChecker } from "~/components/pdp/delivery-checker";
import { DemonstrationFeedbackModal } from "~/components/pdp/demonstration-feedback-modal";
import { PriceBreakdown } from "~/components/pdp/price-breakdown";
import { ProductConfigurator } from "~/components/pdp/product-configurator";
import { ProductGallery } from "~/components/pdp/ProductGallery";
import { ProductGuidance } from "~/components/pdp/product-guidance";
import { ProductHeaderInfo } from "~/components/pdp/product-header-info";
import { ProductPrice } from "~/components/pdp/product-price";
import { ProductSpecifications } from "~/components/pdp/product-specifications";
import { RelatedProducts } from "~/components/pdp/related-products";
import { StickyMobilePurchaseBar } from "~/components/pdp/sticky-mobile-purchase-bar";
import { FAQSection } from "~/components/home/FAQSection";
import {
  MetaTags,
  buildMetaFromLoaderData,
  createLoaderMetaTags,
  type LoaderMetaTagsPayload,
} from "~/components/layout/MetaTags";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  ActiveVariantSelection,
  ProductDetail,
} from "~/types/product-detail";
import { resolveVariantPricing } from "~/utils/product-pricing";
import {
  buildVariantSearchParams,
  parseVariantUrlState,
  resolveProductVariant,
} from "~/utils/product-url-state";
import { buildPageMeta } from "~/utils/seo";
import type { Route } from "./+types/product";

export function meta({
  loaderData,
  data,
  params,
}: {
  loaderData?: { metaTags?: LoaderMetaTagsPayload };
  data?: { metaTags?: LoaderMetaTagsPayload };
  params?: { slug?: string };
}) {
  const resolvedLoaderData = loaderData ?? data;
  if (resolvedLoaderData?.metaTags) {
    return buildMetaFromLoaderData(resolvedLoaderData);
  }

  const product = params?.slug ? getProductDetailBySlug(params.slug) : undefined;
  if (!product) {
    return buildPageMeta({
      title: "Product Not Found — Jawed Jewellers",
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      noIndex: true,
    });
  }

  return buildPageMeta({
    title: `${product.title} — Jawed Jewellers Luxury Collection`,
    description: `${product.subtitle}. Handcrafted in ${product.defaultPurity} ${product.defaultMetal} with BIS hallmark certification by Jawed Jewellers.`,
    ogType: "product",
    ogImage: product.images.primary,
    ogImageAlt: product.images.altText || product.title,
    priceAmount: product.price,
    priceCurrency: "INR",
  });
}

export function loader({ params, request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const canonicalUrl = `${reqUrl.origin}${reqUrl.pathname}`;
  const slug = params.slug;

  if (!slug) {
    const notFoundMeta = createLoaderMetaTags({
      title: "Product Not Found — Jawed Jewellers",
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      canonicalUrl,
      ogType: "website",
      noIndex: true,
    });
    return { product: null, slug: "", metaTags: notFoundMeta };
  }

  const product = getProductDetailBySlug(slug);
  if (!product) {
    const notFoundMeta = createLoaderMetaTags({
      title: `Jewellery Design Not Found (${slug}) — Jawed Jewellers`,
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      canonicalUrl,
      ogType: "website",
      noIndex: true,
    });
    return { product: null, slug, metaTags: notFoundMeta };
  }

  const urlState = parseVariantUrlState(reqUrl.searchParams, product);
  const initialSelection = urlState.selection;
  const variantResolution = resolveProductVariant(product, initialSelection, {
    hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam,
  });
  const initialPricing = resolveVariantPricing(
    product,
    variantResolution.variant,
    initialSelection,
    { hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam }
  );
  const metaPriceAmount = initialPricing.isPurchasable
    ? initialPricing.pricingSource === "catalogue-vvs-ef-default"
      ? (initialPricing.sellingPricePreGst ?? undefined)
      : (initialPricing.totalWithGst ?? undefined)
    : undefined;

  const metaTags = createLoaderMetaTags({
    title: `${product.title} — Jawed Jewellers Luxury Collection`,
    description: `${product.subtitle}. Handcrafted in ${initialSelection.purity} ${initialSelection.metal} with BIS hallmark certification by Jawed Jewellers.`,
    canonicalUrl,
    ogType: "product",
    ogImage: product.images.primary,
    ogImageAlt: product.images.altText || product.title,
    priceAmount: metaPriceAmount,
    priceCurrency: "INR",
    sku: variantResolution.variant?.sku || product.sku,
    category: product.category,
    collection: product.collection,
    inStock: Boolean(variantResolution.variant?.inStock && initialPricing.isPurchasable),
    keywords: [
      product.title,
      `${initialSelection.purity} ${initialSelection.metal}`,
      product.category,
      product.collection ?? "Jawed Jewellers",
      "BIS Hallmarked Jewellery",
    ],
  });

  return {
    product,
    slug,
    metaTags,
  };
}

export default function ProductDetailPage({ loaderData }: Route.ComponentProps) {
  const { product, slug, metaTags } = loaderData;

  // Handle Invalid Product Slug (Graceful 404 Not-Found State)
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
        <MetaTags
          title={metaTags.title}
          description={metaTags.description}
          loaderMeta={metaTags}
          noIndex
        />
        <GlobalHeader />
        <main
          id="main-content"
          data-testid="pdp-not-found-container"
          className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto py-24"
        >
          <div className="w-16 h-16 rounded-full bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center text-2xl mb-4" aria-hidden="true">
            🔍
          </div>
          <h1
            data-testid="pdp-not-found-title"
            className="font-serif text-3xl font-bold text-[#0F172A] mb-2"
          >
            Jewellery Design Not Found
          </h1>
          <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
            We could not find the creation matching <code className="font-mono text-[#0F172A] bg-white px-2 py-0.5 rounded border">"{slug}"</code>. It may have been discontinued or moved to our private vault.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/catalogue"
              data-testid="back-to-catalogue-link"
              className="px-6 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#064E3B]/90 text-white text-xs font-semibold shadow-xs"
            >
              Explore Full Catalogue
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#FAF8F5] text-[#0F172A] text-xs font-semibold shadow-xs"
            >
              Return Home
            </Link>
          </div>
        </main>
        <FooterFoundation />
      </div>
    );
  }

  return <ActiveProductDetailView product={product} loaderMeta={metaTags} />;
}

/**
 * Inner view for valid product detail rendering
 */
function ActiveProductDetailView({
  product,
  loaderMeta,
}: {
  product: ProductDetail;
  loaderMeta: LoaderMetaTagsPayload;
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialUrlState = React.useMemo(
    () => parseVariantUrlState(searchParams, product),
    [searchParams, product]
  );

  // Read initial selection from URL query parameters (or product defaults)
  const [selection, setSelection] = React.useState<ActiveVariantSelection>(
    () => initialUrlState.selection
  );
  const [hasUnsupportedUrlParam, setHasUnsupportedUrlParam] = React.useState<boolean>(
    () => initialUrlState.hasUnsupportedUrlParam
  );
  const [requestedUrlSummary, setRequestedUrlSummary] = React.useState<string | undefined>(
    () => initialUrlState.requestedSummary
  );

  // Sync state when URL search params change (e.g. Browser Back/Forward or direct link)
  React.useEffect(() => {
    setSelection(initialUrlState.selection);
    setHasUnsupportedUrlParam(initialUrlState.hasUnsupportedUrlParam);
    setRequestedUrlSummary(initialUrlState.requestedSummary);
  }, [initialUrlState]);

  // Cart & Wishlist context integration
  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();
  const { isWishlisted: checkIsWishlisted, toggleWishlist } = useWishlist();
  const isWishlisted = checkIsWishlisted(product.id);

  // UI state
  const [isBreakdownOpen, setIsBreakdownOpen] = React.useState(false);
  const [hasRingSizeError, setHasRingSizeError] = React.useState(false);
  const [feedbackModal, setFeedbackModal] = React.useState<{
    actionType: "bag" | "wishlist";
    wishlistAction?: "saved" | "removed";
  } | null>(null);

  // Strict variant resolution (never silently falls back to variants[0])
  const variantResolution = React.useMemo(
    () =>
      resolveProductVariant(product, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, selection, hasUnsupportedUrlParam]
  );
  const activeVariant = variantResolution.variant;

  // Deterministic pricing resolution with explicit provenance
  const pricing = React.useMemo(
    () =>
      resolveVariantPricing(product, activeVariant, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, activeVariant, selection, hasUnsupportedUrlParam]
  );

  const displayedPdpPrice = React.useMemo(() => {
    if (!pricing.isPurchasable) return null;
    return pricing.pricingSource === "catalogue-vvs-ef-default"
      ? pricing.sellingPricePreGst
      : pricing.totalWithGst;
  }, [pricing]);

  // Update selection and sync URL query parameters
  const handleSelectionChange = (newSelection: ActiveVariantSelection) => {
    setSelection(newSelection);
    setHasUnsupportedUrlParam(false);
    setRequestedUrlSummary(undefined);
    if (newSelection.ringSize) {
      setHasRingSizeError(false);
    }

    const newParams = buildVariantSearchParams(newSelection, product.isRing);
    setSearchParams(newParams);
  };

  // Add to Bag action handler (requires valid supported priced variant and ring size on rings)
  const handleAddToBag = () => {
    if (
      !variantResolution.isAvailable ||
      !activeVariant ||
      !pricing.isPurchasable ||
      pricing.sellingPricePreGst === null
    ) {
      return;
    }

    if (product.isRing && !selection.ringSize) {
      setHasRingSizeError(true);
      // Scroll into view
      const sizeSelectorEl = document.querySelector('[data-testid="pdp-ring-size-selector"]');
      sizeSelectorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setHasRingSizeError(false);

    const res = addToCart(
      {
        id: product.id,
        slug: product.slug,
        title: product.title,
        category: product.category,
        images: product.images,
        price: pricing.sellingPricePreGst,
        retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
        sku: activeVariant.sku || product.sku,
        isRing: product.isRing,
      },
      {
        metal: selection.metal,
        purity: selection.purity,
        diamondQuality: selection.diamondQuality,
        ringSize: selection.ringSize,
      },
      1
    );

    if (res.success) {
      openMiniCart();
    }
  };

  // Wishlist toggle handler (prevents saving unsupported configurations)
  const handleAddToWishlist = () => {
    if (!isWishlisted && !variantResolution.isAvailable) {
      return;
    }
    const wasWishlisted = isWishlisted;
    toggleWishlist(product, {
      metal: selection.metal,
      purity: selection.purity,
      diamondQuality: selection.diamondQuality,
      ringSize: selection.ringSize,
    });
    setFeedbackModal({
      actionType: "wishlist",
      wishlistAction: wasWishlisted ? "removed" : "saved",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
      <MetaTags
        title={`${product.title} — Jawed Jewellers Luxury Collection`}
        description={`${product.subtitle}. Handcrafted in ${selection.purity} ${selection.metal} with BIS hallmark certification by Jawed Jewellers.`}
        loaderMeta={loaderMeta}
        ogType="product"
        ogImage={product.images.primary}
        ogImageAlt={product.images.altText || product.title}
        priceAmount={displayedPdpPrice ?? undefined}
        priceCurrency="INR"
        sku={activeVariant?.sku || product.sku}
        category={product.category}
        inStock={Boolean(activeVariant?.inStock && pricing.isPurchasable)}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.subtitle,
          sku: activeVariant?.sku || product.sku,
          image: product.images.primary,
          brand: {
            "@type": "Brand",
            name: "Jawed Jewellers",
          },
          ...(displayedPdpPrice !== null && activeVariant
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "INR",
                  price: displayedPdpPrice,
                  availability: activeVariant.inStock
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                },
              }
            : {}),
        }}
      />
      <GlobalHeader />

      <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Measured Asymmetric Layout:
            On Desktop (>=1024px): Left Media Column ~67% (8 cols) / Right Configuration Column ~33% (4 cols) with gutter.
            On Mobile (<768px): Single-column stack. */}
        <div
          data-testid="pdp-master-layout"
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start w-full"
        >
          {/* LEFT MEDIA COLUMN (~67% / 8 columns on desktop) */}
          <div
            data-testid="pdp-media-column"
            className="w-full lg:w-[66.8%] flex flex-col gap-8 shrink-0"
          >
            {/* Gallery Viewport and Thumbnails */}
            <ProductGallery
              images={activeVariant?.images || product.gallery}
              productTitle={product.title}
            />

            {/* Desktop Technical Specifications */}
            <div className="hidden lg:block">
              <ProductSpecifications
                sections={product.specifications}
                isRing={product.isRing}
              />
            </div>

            {/* Desktop Guidance Cards */}
            <div className="hidden lg:block">
              <ProductGuidance />
            </div>
          </div>

          {/* RIGHT CONFIGURATION COLUMN (~33% / 4 columns on desktop, sticky buy box) */}
          <div
            data-testid="pdp-configuration-column"
            className="w-full lg:w-[33.2%] flex flex-col gap-6 lg:sticky lg:top-24 h-fit"
          >
            {/* Header info: Breadcrumb, Badges, Title, Rating */}
            <ProductHeaderInfo product={product} />

            {/* Price section with disclosures */}
            <ProductPrice
              sellingPrice={displayedPdpPrice}
              retailPrice={pricing.retailPrice}
              pricingSource={pricing.pricingSource}
              gstAmount={pricing.gstAmount}
              totalWithGst={pricing.totalWithGst}
              priceLabel={pricing.priceLabel}
              unavailableReason={pricing.unavailableReason}
              makingChargeOffer={product.makingChargeOffer}
              isBreakdownOpen={isBreakdownOpen}
              onToggleBreakdown={() => setIsBreakdownOpen((prev) => !prev)}
            />

            {/* Collapsible itemized price breakup */}
            <PriceBreakdown
              breakup={pricing.breakup}
              pricing={pricing}
              isOpen={isBreakdownOpen}
              onToggle={() => setIsBreakdownOpen((prev) => !prev)}
            />

            {/* Multi-axis variant configurator & purchase buttons */}
            <ProductConfigurator
              product={product}
              selection={selection}
              onChangeSelection={handleSelectionChange}
              onAddToBag={handleAddToBag}
              onAddToWishlist={handleAddToWishlist}
              isWishlisted={isWishlisted}
              hasRingSizeError={hasRingSizeError}
              hasUnsupportedUrlParam={hasUnsupportedUrlParam}
              requestedUrlSummary={requestedUrlSummary}
              pricing={pricing}
            />

            {/* Simulated Indian PIN code delivery checker */}
            <DeliveryChecker />

            {/* Mobile-only view of Specifications & Guidance */}
            <div className="lg:hidden flex flex-col gap-6 pt-4">
              <ProductSpecifications
                sections={product.specifications}
                isRing={product.isRing}
              />
              <ProductGuidance />
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS RECOMMENDATIONS */}
        <div className="mt-12 pb-8">
          <RelatedProducts
            currentProductId={product.id}
            category={product.category}
            collection={product.collection}
          />
        </div>
      </main>

      {/* FREQUENTLY ASKED QUESTIONS: JEWELRY CARE, SHIPPING & RETURNS */}
      <FAQSection
        compact
        defaultOpenId="jewelry-care-cleaning"
        heading="Jewelry Care, Shipping & Returns FAQ"
      />

      {/* MOBILE STICKY PURCHASE ACTION BAR (< 768px) */}
      <StickyMobilePurchaseBar
        sellingPrice={displayedPdpPrice}
        retailPrice={pricing.retailPrice}
        onAddToBag={handleAddToBag}
        onAddToWishlist={handleAddToWishlist}
        isWishlisted={isWishlisted}
        isPurchasable={pricing.isPurchasable}
        canWishlist={variantResolution.isAvailable}
        isCataloguePreGst={pricing.pricingSource === "catalogue-vvs-ef-default"}
      />

      {/* DEMONSTRATION FEEDBACK MODAL (Bag / Wishlist) */}
      <DemonstrationFeedbackModal
        isOpen={feedbackModal !== null}
        onClose={() => setFeedbackModal(null)}
        actionType={feedbackModal?.actionType || "bag"}
        wishlistAction={feedbackModal?.wishlistAction || "saved"}
        product={product}
        selection={selection}
        activePrice={displayedPdpPrice}
      />

      <FooterFoundation />
    </div>
  );
}
~~~~~~

### `app/routes/wishlist.tsx`

~~~~~~tsx
/**
 * Phase 6.5.6 Storefront Dedicated Wishlist Route (/wishlist)
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * Implements Wishlist-to-Bag transfer, canonical ring validation routing,
 * dual card actions, inline success feedback, and mobile touch target polish.
 */

import * as React from "react";
import { Link } from "react-router";
import { QuickConfigModal } from "~/components/catalogue/quick-config-modal";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { GlobalHeader } from "~/components/navigation/global-header";
import { useCart } from "~/context/cart-context";
import { useWishlist } from "~/context/wishlist-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import {
  getProductDetailBySlug,
  LEGACY_STANDALONE_DETAIL_IDS,
} from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration, WishlistItem } from "~/types/commerce";
import {
  formatCurrencyINR,
  resolveVariantPricing,
} from "~/utils/product-pricing";
import {
  DIAMOND_TO_SLUG_MAP,
  METAL_TO_SLUG_MAP,
  PURITY_TO_SLUG_MAP,
  resolveProductVariant,
} from "~/utils/product-url-state";

export function meta() {
  return [
    { title: "My Wishlist — Jawed Jewellers Luxury Collection" },
    {
      name: "description",
      content:
        "Review your saved fine jewellery pieces handcrafted in solid gold and diamonds by Jawed Jewellers.",
    },
  ];
}

export default function WishlistRoute() {
  const { items, wishlistCount, isHydrated, removeFromWishlist, clearWishlist } =
    useWishlist();
  const { addToCart } = useCart();

  // Quick-Config modal state for items requiring explicit configuration (e.g. ring size)
  const [configModalProduct, setConfigModalProduct] = React.useState<CatalogueProduct | null>(null);
  const [configModalInitialSelection, setConfigModalInitialSelection] = React.useState<
    Partial<SelectedConfiguration> | undefined
  >(undefined);
  const [configModalTargetItemId, setConfigModalTargetItemId] = React.useState<string | null>(null);

  // Per-card feedback state and operation locking
  const [feedbackMap, setFeedbackMap] = React.useState<
    Record<string, { type: "success" | "error"; message: string }>
  >({});
  const [transferringMap, setTransferringMap] = React.useState<Record<string, boolean>>({});

  // Helper to resolve canonical product data strictly by slug + verified identity
  const resolveCanonical = React.useCallback((item: WishlistItem) => {
    const slugCatalog = SYNTHETIC_CATALOGUE_PRODUCTS.find(
      (p) => p.slug === item.productSlug
    );
    const slugDetail = getProductDetailBySlug(item.productSlug);

    let isIdentityValid = false;
    if (slugCatalog) {
      isIdentityValid = item.productId === slugCatalog.id;
    } else if (slugDetail) {
      const legacyId = LEGACY_STANDALONE_DETAIL_IDS[slugDetail.slug];
      isIdentityValid =
        item.productId === slugDetail.id ||
        (legacyId !== undefined && item.productId === legacyId);
    }

    const canonical = isIdentityValid ? slugCatalog : undefined;
    const detail = isIdentityValid ? slugDetail : undefined;
    const sourceProduct = canonical || detail;

    const title = sourceProduct ? sourceProduct.title : item.title;
    const slug = sourceProduct ? sourceProduct.slug : item.productSlug;
    let price: number | null = sourceProduct ? sourceProduct.price : item.basePrice;
    let retailPrice: number | null = sourceProduct
      ? sourceProduct.retailPrice
      : item.retailPrice;
    const image = sourceProduct ? sourceProduct.images.primary : item.primaryImage;
    const category = sourceProduct ? sourceProduct.category : item.category;

    // Availability evaluation: unavailable if identity conflicts, product missing, or out of stock
    const isUnavailable =
      !isIdentityValid ||
      !sourceProduct ||
      sourceProduct.inStock === false ||
      (detail ? detail.inStock === false : false);

    let pricingSource: "catalogue-vvs-ef-default" | "standard" | "price-unavailable" =
      "standard";
    if (!isUnavailable && detail) {
      const cardSelection = item.preferredConfiguration
        ? {
            metal: item.preferredConfiguration.metal,
            purity: item.preferredConfiguration.purity,
            diamondQuality: item.preferredConfiguration.diamondQuality,
            ringSize: item.preferredConfiguration.ringSize,
          }
        : {
            metal: detail.defaultMetal,
            purity: detail.defaultPurity,
            diamondQuality: detail.defaultDiamondQuality,
            ringSize: detail.isRing ? detail.defaultRingSize : undefined,
          };

      const isVvsEfConfiguration =
        item.preferredConfiguration?.diamondQuality === "VVS-EF" ||
        detail.defaultDiamondQuality === "VVS-EF";

      const variantResolution = resolveProductVariant(detail, cardSelection, {
        requireRingSize: false,
      });
      const pricingResult = resolveVariantPricing(
        detail,
        variantResolution.variant,
        cardSelection
      );

      if (
        pricingResult.pricingSource === "catalogue-vvs-ef-default" &&
        pricingResult.sellingPricePreGst !== null
      ) {
        pricingSource = "catalogue-vvs-ef-default";
        price = pricingResult.sellingPricePreGst;
        retailPrice = pricingResult.sellingPricePreGst;
      } else if (
        !variantResolution.isAvailable ||
        !pricingResult.isPurchasable ||
        pricingResult.sellingPricePreGst === null ||
        isVvsEfConfiguration
      ) {
        pricingSource = "price-unavailable";
        price = null;
        retailPrice = null;
      }
    }

    // Build URL, preserving preferred variant query parameters if present
    let url = `/product/${slug}`;
    if (item.preferredConfiguration) {
      const params = new URLSearchParams();
      if (item.preferredConfiguration.metal) {
        params.set("metal", METAL_TO_SLUG_MAP[item.preferredConfiguration.metal] || "yellow-gold");
      }
      if (item.preferredConfiguration.purity) {
        params.set("purity", PURITY_TO_SLUG_MAP[item.preferredConfiguration.purity] || "18kt");
      }
      if (item.preferredConfiguration.diamondQuality) {
        params.set(
          "diamond",
          DIAMOND_TO_SLUG_MAP[item.preferredConfiguration.diamondQuality] ||
            item.preferredConfiguration.diamondQuality.toLowerCase()
        );
      }
      if (item.preferredConfiguration.ringSize) {
        params.set("size", item.preferredConfiguration.ringSize.toString());
      }
      const qs = params.toString();
      if (qs) {
        url += `?${qs}`;
      }
    }

    return {
      title,
      slug,
      price,
      retailPrice,
      pricingSource,
      image,
      category,
      url,
      isUnavailable: Boolean(isUnavailable),
      detail,
      canonical,
    };
  }, []);

  // Handle transfer to Shopping Bag
  const handleTransferToBag = React.useCallback(
    (item: WishlistItem) => {
      if (transferringMap[item.productId]) return;

      const canonical = resolveCanonical(item);

      // 1. Availability check
      if (canonical.isUnavailable || !canonical.detail) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: { type: "error", message: "This creation is currently unavailable." },
        }));
        return;
      }

      const detail = canonical.detail;
      const isRing = detail.isRing;
      const ringSize = item.preferredConfiguration?.ringSize;

      // 2. Canonical ring check: require explicit ring size selection if missing
      if (isRing && (ringSize === undefined || ringSize === null || isNaN(ringSize))) {
        setConfigModalProduct(canonical.canonical || detail);
        setConfigModalInitialSelection(
          item.preferredConfiguration || {
            metal: detail.defaultMetal,
            purity: detail.defaultPurity,
            diamondQuality: detail.defaultDiamondQuality,
          }
        );
        setConfigModalTargetItemId(item.productId);
        return;
      }

      // 3. Configuration construction & strict variant/pricing validation (no variants[0] fallback)
      const configuration: SelectedConfiguration = {
        metal: item.preferredConfiguration?.metal || detail.defaultMetal,
        purity: item.preferredConfiguration?.purity || detail.defaultPurity,
        diamondQuality: item.preferredConfiguration?.diamondQuality ?? detail.defaultDiamondQuality,
        ringSize,
      };

      const variantResolution = resolveProductVariant(detail, configuration, {
        requireRingSize: isRing,
      });

      if (!variantResolution.isAvailable || !variantResolution.variant) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message: "Saved configuration is currently unavailable for this design.",
          },
        }));
        return;
      }

      const pricing = resolveVariantPricing(
        detail,
        variantResolution.variant,
        configuration
      );
      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message:
              pricing.unavailableReason ||
              "Pricing is unavailable for the saved configuration.",
          },
        }));
        return;
      }

      setTransferringMap((prev) => ({ ...prev, [item.productId]: true }));

      // 4. Cart mutation via canonical addToCart
      const res = addToCart(
        {
          id: detail.id,
          slug: detail.slug,
          title: canonical.title,
          category: canonical.category,
          images: {
            primary: detail.images.primary,
          },
          price: pricing.sellingPricePreGst,
          retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
          sku: variantResolution.variant.sku || detail.sku,
          isRing,
        },
        configuration,
        1
      );

      setTransferringMap((prev) => ({ ...prev, [item.productId]: false }));

      if (res.success) {
        // Owner Decision: Retain wishlist item (do not remove). Show inline success feedback.
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: { type: "success", message: "Added to Bag" },
        }));
        setTimeout(() => {
          setFeedbackMap((prev) => {
            const next = { ...prev };
            delete next[item.productId];
            return next;
          });
        }, 3500);
      } else {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message: res.error || "Unable to add creation to shopping bag.",
          },
        }));
      }
    },
    [addToCart, resolveCanonical, transferringMap]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
      <GlobalHeader />

      <main
        id="main-content"
        data-testid="wishlist-page"
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      >
        {/* Semantic Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          data-testid="wishlist-breadcrumbs"
          className="flex items-center gap-2 text-xs text-[#64748B] mb-6"
        >
          <Link to="/" className="hover:text-[#064E3B] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-semibold" aria-current="page">
            My Wishlist
          </span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
          <div>
            <h1
              data-testid="wishlist-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight"
            >
              My Wishlist
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Your curated selection of handcrafted fine jewellery designs.
            </p>
          </div>

          {/* Right Header Actions */}
          {isHydrated && items.length > 0 && (
            <div className="flex items-center gap-3">
              <span
                data-testid="wishlist-count-badge"
                className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] text-xs font-semibold text-[#064E3B]"
              >
                {wishlistCount} {wishlistCount === 1 ? "Design" : "Designs"}
              </span>
              <button
                type="button"
                onClick={clearWishlist}
                data-testid="wishlist-clear-all"
                className="min-h-[44px] px-3 inline-flex items-center justify-center text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors focus:outline-none focus:underline"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Wishlist Content (Hydration-safe) */}
        {!isHydrated ? (
          /* Neutral Loading Shell */
          <div
            data-testid="wishlist-loading-state"
            className="py-16 text-center text-xs text-[#64748B]"
          >
            Loading your saved jewellery designs...
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div
            data-testid="wishlist-empty-state"
            className="flex flex-col items-center justify-center py-16 sm:py-24 text-center max-w-md mx-auto"
          >
            <div
              className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] flex items-center justify-center text-2xl text-[#B45309] mb-4 shadow-xs"
              aria-hidden="true"
            >
              ♡
            </div>
            <h2
              data-testid="wishlist-empty-heading"
              className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A] mb-2"
            >
              Your Wishlist is Empty
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-6">
              You have not saved any jewellery pieces yet. Explore our handcrafted
              collections to save your favourite creations and review them anytime.
            </p>
            <Link
              to="/catalogue"
              data-testid="browse-catalogue-link"
              className="px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#064E3B] hover:bg-[#064E3B]/90 text-white font-semibold text-xs sm:text-sm shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Explore Catalogue &rarr;
            </Link>
          </div>
        ) : (
          /* Populated Wishlist Grid */
          <div
            data-testid="wishlist-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {items.map((item) => {
              const canonical = resolveCanonical(item);
              const isVvsEfCatalogue =
                canonical.pricingSource === "catalogue-vvs-ef-default";
              const isPriceUnavailable =
                canonical.pricingSource === "price-unavailable" ||
                canonical.price === null;
              const hasDiscount =
                !isVvsEfCatalogue &&
                !isPriceUnavailable &&
                canonical.retailPrice !== null &&
                canonical.price !== null &&
                canonical.retailPrice > canonical.price;
              const feedback = feedbackMap[item.productId];
              const isTransferring = transferringMap[item.productId];

              return (
                <article
                  key={item.productId}
                  data-testid={`wishlist-card-${item.productId}`}
                  className="group relative flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#B45309]/40 hover:shadow-md transition-all duration-300"
                >
                  {/* Media Container (1:1 Aspect Ratio) */}
                  <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden">
                    <img
                      src={canonical.image}
                      alt={canonical.title}
                      loading="lazy"
                      className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${
                        canonical.isUnavailable ? "grayscale opacity-60" : ""
                      }`}
                    />

                    {/* Unavailable Status Badge */}
                    {canonical.isUnavailable && (
                      <span
                        data-testid={`wishlist-unavailable-badge-${item.productId}`}
                        className="absolute inset-0 bg-neutral-900/60 flex items-center justify-center text-[11px] font-bold text-white uppercase tracking-wider text-center px-2"
                      >
                        Unavailable
                      </span>
                    )}

                    {/* Remove button (enforcing >= 44x44px touch target) */}
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.productId)}
                      data-testid={`wishlist-remove-btn-${item.productId}`}
                      aria-label={`Remove ${canonical.title} from wishlist`}
                      className="absolute top-2 right-2 min-w-[44px] min-h-[44px] p-2.5 flex items-center justify-center rounded-full bg-white/95 text-[#64748B] hover:text-[#DC2626] hover:bg-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>

                    {/* Category Tag */}
                    <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold tracking-wider text-[#064E3B] bg-white/95 px-2 py-0.5 rounded shadow-xs border border-[#064E3B]/20">
                      {canonical.category}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      {/* Price row */}
                      <div className="flex items-baseline flex-wrap gap-2 mb-1">
                        {isPriceUnavailable ? (
                          <span
                            data-testid={`wishlist-price-${item.productId}`}
                            className="text-sm sm:text-base font-semibold text-[#B91C1C] tracking-tight font-sans"
                          >
                            Price Unavailable
                          </span>
                        ) : (
                          <>
                            <span
                              data-testid={`wishlist-price-${item.productId}`}
                              className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight font-sans"
                            >
                              {formatCurrencyINR(canonical.price!)}
                            </span>
                            {isVvsEfCatalogue ? (
                              <span
                                data-testid={`wishlist-pre-gst-label-${item.productId}`}
                                className="text-[11px] font-medium text-[#64748B] font-sans"
                              >
                                Pre-GST (Catalogue Price)
                              </span>
                            ) : (
                              hasDiscount && (
                                <span className="text-xs text-[#94A3B8] line-through font-sans">
                                  {formatCurrencyINR(canonical.retailPrice!)}
                                </span>
                              )
                            )}
                          </>
                        )}
                      </div>

                      {/* Product Title Link */}
                      <h3 className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] line-clamp-2 group-hover:text-[#064E3B] transition-colors">
                        <Link
                          to={canonical.url}
                          data-testid={`wishlist-item-title-${item.productId}`}
                          className="focus:outline-none focus:underline"
                        >
                          {canonical.title}
                        </Link>
                      </h3>

                      {/* Preferred Configuration Badges */}
                      {item.preferredConfiguration && (
                        <div className="flex items-center gap-1.5 flex-wrap mt-2 text-[11px] text-[#64748B]">
                          <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            {item.preferredConfiguration.metal}
                          </span>
                          <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            {item.preferredConfiguration.purity}
                          </span>
                          {item.preferredConfiguration.ringSize && (
                            <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                              Size {item.preferredConfiguration.ringSize}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Inline Feedback Banner */}
                    {feedback && (
                      <div
                        role={feedback.type === "success" ? "status" : "alert"}
                        data-testid={`wishlist-feedback-${item.productId}`}
                        className={`p-2 rounded text-[11px] font-medium text-center ${
                          feedback.type === "success"
                            ? "bg-emerald-50 text-[#064E3B] border border-emerald-200"
                            : "bg-red-50 text-[#DC2626] border border-red-200"
                        }`}
                      >
                        {feedback.message}
                      </div>
                    )}

                    {/* Dual Action Controls (Primary: Add to Bag; Secondary: View Details) */}
                    <div className="flex flex-col gap-2 mt-auto pt-2">
                      <button
                        type="button"
                        disabled={canonical.isUnavailable || isTransferring}
                        onClick={() => handleTransferToBag(item)}
                        aria-label={
                          canonical.isUnavailable
                            ? `${canonical.title} is currently unavailable`
                            : `Add ${canonical.title} to Shopping Bag`
                        }
                        data-testid={`wishlist-add-to-bag-btn-${item.productId}`}
                        className={`w-full min-h-[44px] px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                          canonical.isUnavailable
                            ? "bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed"
                            : feedback?.type === "success"
                            ? "bg-emerald-700 text-white shadow-sm"
                            : "bg-[#064E3B] hover:bg-[#064E3B]/90 text-white shadow-sm cursor-pointer"
                        }`}
                      >
                        {canonical.isUnavailable ? (
                          <span>Unavailable</span>
                        ) : feedback?.type === "success" ? (
                          <span>Added to Bag ✓</span>
                        ) : (
                          <span>Add to Bag</span>
                        )}
                      </button>

                      <Link
                        to={canonical.url}
                        data-testid={`wishlist-view-btn-${item.productId}`}
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-neutral-100 text-[#0F172A] border border-[#E2E8F0] text-xs font-medium text-center flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Quick-Config Modal for items requiring configuration / ring-size input */}
      <QuickConfigModal
        isOpen={Boolean(configModalProduct)}
        onClose={() => {
          setConfigModalProduct(null);
          setConfigModalInitialSelection(undefined);
          setConfigModalTargetItemId(null);
        }}
        product={configModalProduct}
        initialSelection={configModalInitialSelection}
        openDrawerOnSuccess={false} // Owner Decision: Inline success feedback without opening mini-cart drawer
        onSuccess={() => {
          if (configModalTargetItemId) {
            const id = configModalTargetItemId;
            setFeedbackMap((prev) => ({
              ...prev,
              [id]: { type: "success", message: "Added to Bag" },
            }));
            setTimeout(() => {
              setFeedbackMap((prev) => {
                const next = { ...prev };
                delete next[id];
                return next;
              });
            }, 3500);
          }
        }}
      />

      <FooterFoundation />
    </div>
  );
}
~~~~~~

### `app/components/pdp/price-breakdown.tsx`

~~~~~~tsx
/**
 * Phase 6.4 PDP Transparent Price Breakdown Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type {
  PriceBreakupDetails,
  VariantPricingResult,
} from "~/types/product-detail";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface PriceBreakdownProps {
  breakup: PriceBreakupDetails | null;
  pricing?: VariantPricingResult;
  isOpen: boolean;
  onToggle: () => void;
}

export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
  breakup,
  pricing,
  isOpen,
  onToggle,
}) => {
  const isCatalogueVvsEf =
    pricing?.pricingSource === "catalogue-vvs-ef-default" &&
    pricing.sellingPricePreGst !== null;

  if (!breakup && !isCatalogueVvsEf) {
    return (
      <div
        data-testid="pdp-price-breakdown-container"
        className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-xs p-4 text-xs text-[#64748B]"
      >
        <p data-testid="price-breakdown-unavailable">
          {pricing?.unavailableReason ||
            "Price breakdown is unavailable for this configuration. Please select a supported configuration."}
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="pdp-price-breakdown-container"
      className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-xs"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="pdp-price-breakdown-content"
        data-testid="price-breakdown-accordion-toggle"
        className="w-full flex items-center justify-between p-4 bg-[#FAF8F5] text-left hover:bg-[#F5F2EB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
      >
        <div className="flex items-center gap-2">
          <span className="font-serif text-base font-bold text-[#0F172A]">
            {isCatalogueVvsEf ? "Catalogue Price & Tax Summary" : "Transparent Price Breakup"}
          </span>
          <span className="text-[11px] font-semibold text-[#064E3B] bg-[#064E3B]/10 px-2 py-0.5 rounded">
            {isCatalogueVvsEf ? "Catalogue Selling Price" : "100% Itemized"}
          </span>
        </div>
        <span className="text-sm text-[#B45309] font-mono">
          {isOpen ? "▲ Hide" : "▼ Show"}
        </span>
      </button>

      {isOpen && (
        <div
          id="pdp-price-breakdown-content"
          data-testid="pdp-price-breakdown-content"
          className="p-4 flex flex-col gap-3 text-xs"
        >
          {isCatalogueVvsEf && pricing ? (
            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
              <table className="w-full text-left" data-testid="price-breakdown-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2.5">Component</th>
                    <th className="p-2.5">Source / Note</th>
                    <th className="p-2.5 text-right">Value (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
                  <tr className="bg-[#FAF8F5] font-semibold">
                    <td className="p-2.5 text-[#0F172A]">Catalogue Selling Price (Pre-GST)</td>
                    <td className="p-2.5">Verified default VVS-EF catalogue price</td>
                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
                      {formatCurrencyINR(pricing.sellingPricePreGst!)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
                    <td className="p-2.5">Illustrative demo tax applied on pre-GST price</td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(pricing.gstAmount ?? 0)}
                    </td>
                  </tr>
                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Estimated Total (Incl. 3% Demo GST)
                    </td>
                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
                      {formatCurrencyINR(pricing.totalWithGst ?? pricing.sellingPricePreGst!)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : breakup ? (
            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
              <table className="w-full text-left" data-testid="price-breakdown-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2.5">Component</th>
                    <th className="p-2.5">Specification / Rate</th>
                    <th className="p-2.5 text-right">Value (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
                  {/* 1. Metal */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Precious Metal</td>
                    <td className="p-2.5">
                      {breakup.netGoldWeight}g @ {formatCurrencyINR(breakup.goldRatePerGram)}/g ({breakup.purityPct}%)
                    </td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.metalValue)}
                    </td>
                  </tr>

                  {/* 2. Diamonds */}
                  {breakup.diamondValue > 0 && (
                    <tr>
                      <td className="p-2.5 font-medium text-[#0F172A]">Diamonds & Gems</td>
                      <td className="p-2.5">Precision cut & hand-set</td>
                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                        {formatCurrencyINR(breakup.diamondValue)}
                      </td>
                    </tr>
                  )}

                  {/* 3. Gemstones */}
                  {breakup.gemstoneValue > 0 && (
                    <tr>
                      <td className="p-2.5 font-medium text-[#0F172A]">Precious Gemstones</td>
                      <td className="p-2.5">Natural color stones</td>
                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                        {formatCurrencyINR(breakup.gemstoneValue)}
                      </td>
                    </tr>
                  )}

                  {/* 4. Making Charges */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">
                      Making Charges
                      <span className="block text-[10px] text-[#064E3B] font-semibold">
                        (Flat 50% Promotional Discount)
                      </span>
                    </td>
                    <td className="p-2.5">
                      <span className="line-through text-[#94A3B8]">
                        {formatCurrencyINR(breakup.makingChargesGross)}
                      </span>{" "}
                      → Net Fee
                    </td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.makingChargesNet)}
                    </td>
                  </tr>

                  {/* 5. Subtotal */}
                  <tr className="bg-[#FAF8F5] font-semibold">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Subtotal (Pre-tax)
                    </td>
                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
                      {formatCurrencyINR(breakup.subtotal)}
                    </td>
                  </tr>

                  {/* 6. Simulated GST */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
                    <td className="p-2.5">Illustrative demo tax calculation (Not statutory billing)</td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.gstAmount)}
                    </td>
                  </tr>

                  {/* 7. Total All-Inclusive Price */}
                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Total Illustrative Selling Price
                    </td>
                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
                      {formatCurrencyINR(breakup.totalPrice)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : null}

          {/* Mandatory Demonstration Disclosure Notice */}
          <div
            data-testid="price-breakdown-disclosure"
            className="text-[11px] leading-relaxed text-[#64748B] bg-[#FAF8F5] p-2.5 rounded border border-[#E2E8F0]"
          >
            <span className="font-semibold text-[#0F172A]">Transparency Note:</span>{" "}
            Illustrative demonstration pricing and simulated GST calculation only. Not a live jewellery quotation, tax invoice, or billing calculation. No claim of statutory tax compliance.
          </div>
        </div>
      )}
    </div>
  );
};
~~~~~~

### `app/components/pdp/product-price.tsx`

~~~~~~tsx
/**
 * Phase 6.4 PDP Product Price Component & Mandatory Disclosures
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { VariantPricingSource } from "~/types/product-detail";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface ProductPriceProps {
  sellingPrice: number | null;
  retailPrice: number | null;
  pricingSource?: VariantPricingSource;
  gstAmount?: number | null;
  totalWithGst?: number | null;
  priceLabel?: string;
  unavailableReason?: string;
  makingChargeOffer?: string;
  onToggleBreakdown?: () => void;
  isBreakdownOpen?: boolean;
}

export const ProductPrice: React.FC<ProductPriceProps> = ({
  sellingPrice,
  retailPrice,
  pricingSource = "formula",
  gstAmount,
  totalWithGst,
  priceLabel,
  unavailableReason,
  makingChargeOffer = "Flat 50% off Making Charges",
  onToggleBreakdown,
  isBreakdownOpen = false,
}) => {
  const isAvailable =
    sellingPrice !== null &&
    pricingSource !== "unsupported-variant" &&
    pricingSource !== "price-unavailable";
  const isCatalogueVvsEf = pricingSource === "catalogue-vvs-ef-default";
  const hasDiscount =
    isAvailable && !isCatalogueVvsEf && retailPrice !== null && retailPrice > sellingPrice;
  const discountPercent =
    hasDiscount && retailPrice !== null
      ? Math.round(((retailPrice - sellingPrice) / retailPrice) * 100)
      : 0;

  return (
    <section
      data-testid="pdp-price-section"
      aria-label="Product Pricing"
      className="flex flex-col gap-2.5 p-4 bg-[#FAF8F5] rounded-xl border border-[#E2E8F0]"
    >
      {/* Price Presentation Bar */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <span
          data-testid="pdp-selling-price"
          className={`text-2xl sm:text-3xl font-bold font-sans tracking-tight ${
            isAvailable ? "text-[#0F172A]" : "text-[#DC2626] text-xl sm:text-2xl"
          }`}
        >
          {isAvailable ? formatCurrencyINR(sellingPrice) : priceLabel || "Configuration Unavailable"}
        </span>

        {isCatalogueVvsEf && isAvailable && (
          <span
            data-testid="pdp-catalogue-price-label"
            className="px-2 py-0.5 rounded text-xs font-semibold bg-[#064E3B]/10 text-[#064E3B] border border-[#064E3B]/20"
          >
            Catalogue Selling Price (Pre-GST)
          </span>
        )}

        {hasDiscount && retailPrice !== null && (
          <span
            data-testid="pdp-retail-price"
            className="text-sm sm:text-base text-[#94A3B8] line-through font-sans"
          >
            {formatCurrencyINR(retailPrice)}
          </span>
        )}

        {discountPercent > 0 && (
          <span
            data-testid="pdp-discount-badge"
            className="px-2 py-0.5 rounded text-xs font-bold bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/20"
          >
            {discountPercent}% OFF
          </span>
        )}

        {isAvailable && onToggleBreakdown && (
          <button
            type="button"
            onClick={onToggleBreakdown}
            aria-expanded={isBreakdownOpen}
            data-testid="price-breakup-button"
            className="ml-auto text-xs font-semibold text-[#B45309] hover:text-[#92400E] underline focus:outline-none focus:ring-2 focus:ring-[#B45309] rounded px-1 py-0.5"
          >
            {isBreakdownOpen ? "Hide Price Breakup ▲" : "View Price Breakup ▼"}
          </button>
        )}
      </div>

      {/* Promotional Banner & Tax Notice */}
      {isAvailable ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-[#64748B]">
          {!isCatalogueVvsEf ? (
            <span
              data-testid="pdp-promo-offer"
              className="font-medium text-[#064E3B] flex items-center gap-1"
            >
              <span aria-hidden="true">🏷️</span> {makingChargeOffer}
            </span>
          ) : (
            <span
              data-testid="pdp-catalogue-gst-summary"
              className="font-medium text-[#064E3B]"
            >
              + {formatCurrencyINR(gstAmount ?? 0)} Simulated 3% GST &middot; Est. Total:{" "}
              {formatCurrencyINR(totalWithGst ?? sellingPrice)}
            </span>
          )}
          <span data-testid="pdp-tax-notice" className="italic">
            {isCatalogueVvsEf
              ? "(Pre-GST catalogue price · Simulated 3% GST applied in bag summary)"
              : "(Illustrative demo pricing · Simulated 3% GST calculation)"}
          </span>
        </div>
      ) : (
        <p data-testid="pdp-price-unavailable-reason" className="text-xs font-medium text-[#DC2626]">
          {unavailableReason || "Select a supported configuration to view pricing."}
        </p>
      )}

      {/* Mandatory Demonstration Disclosure Notice */}
      <div
        data-testid="pdp-pricing-disclosure"
        className="text-[11px] leading-relaxed text-[#64748B] bg-white/80 p-2 rounded border border-[#E2E8F0]"
      >
        <span className="font-semibold text-[#0F172A]">Pricing Disclosure:</span>{" "}
        Illustrative demonstration pricing and simulated GST calculation only. Not a live jewellery quotation, tax invoice, or billing calculation. No statutory tax compliance claimed.
      </div>
    </section>
  );
};
~~~~~~

### `app/components/pdp/product-configurator.tsx`

~~~~~~tsx
/**
 * Phase 6.4 PDP Product Configurator Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { GoldPurity, MetalType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  ProductDetail,
  VariantPricingResult,
} from "~/types/product-detail";
import {
  getAvailableVariantOptions,
  resolveProductVariant,
} from "~/utils/product-url-state";
import { DiamondQualitySelector } from "./diamond-quality-selector";
import { MetalSelector } from "./metal-selector";
import { PuritySelector } from "./purity-selector";
import { RingSizeGuideModal } from "./ring-size-guide-modal";
import { RingSizeSelector } from "./ring-size-selector";

interface ProductConfiguratorProps {
  product: ProductDetail;
  selection: ActiveVariantSelection;
  onChangeSelection: (newSelection: ActiveVariantSelection) => void;
  onAddToBag: () => void;
  onAddToWishlist: () => void;
  isWishlisted?: boolean;
  hasRingSizeError?: boolean;
  hasUnsupportedUrlParam?: boolean;
  requestedUrlSummary?: string;
  pricing?: VariantPricingResult;
}

export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
  product,
  selection,
  onChangeSelection,
  onAddToBag,
  onAddToWishlist,
  isWishlisted = false,
  hasRingSizeError = false,
  hasUnsupportedUrlParam = false,
  requestedUrlSummary,
  pricing,
}) => {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const sizeGuideTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  const { availableMetals, availablePurities, availableDiamondQualities } =
    React.useMemo(
      () => getAvailableVariantOptions(product, selection),
      [product, selection]
    );

  const variantResolution = React.useMemo(
    () =>
      resolveProductVariant(product, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, selection, hasUnsupportedUrlParam]
  );

  const currentVariantExists = variantResolution.isAvailable;
  const canAddToBag =
    currentVariantExists && (pricing ? pricing.isPurchasable : true);
  const canSaveToWishlist = isWishlisted || currentVariantExists;

  const handleSelectMetal = (metal: MetalType) => {
    const newMatching = product.variants.filter((v) => v.metal === metal);
    let newPurity = selection.purity;
    if (newMatching.length > 0 && !newMatching.some((v) => v.purity === selection.purity)) {
      newPurity = newMatching[0].purity;
    }

    const comboMatching = newMatching.filter((v) => v.purity === newPurity);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }

    onChangeSelection({
      ...selection,
      metal,
      purity: newPurity,
      diamondQuality: newDiamond,
    });
  };

  const handleSelectPurity = (purity: GoldPurity) => {
    const newMatching = product.variants.filter((v) => v.purity === purity);
    let newMetal = selection.metal;
    if (newMatching.length > 0 && !newMatching.some((v) => v.metal === selection.metal)) {
      newMetal = newMatching[0].metal;
    }

    const comboMatching = newMatching.filter((v) => v.metal === newMetal);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }

    onChangeSelection({
      ...selection,
      metal: newMetal,
      purity,
      diamondQuality: newDiamond,
    });
  };

  const handleSelectDiamondQuality = (diamondQuality: DiamondQuality) => {
    onChangeSelection({
      ...selection,
      diamondQuality,
    });
  };

  const handleSelectRingSize = (ringSize: number) => {
    onChangeSelection({
      ...selection,
      ringSize,
    });
  };

  return (
    <section
      data-testid="pdp-configurator-section"
      aria-label="Product Customisation & Options"
      className="flex flex-col gap-4 p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-xs"
    >
      <div className="border-b border-[#F1F5F9] pb-2">
        <h2 className="font-serif text-lg font-bold text-[#0F172A]">
          Configure Your Piece
        </h2>
        <p className="text-xs text-[#64748B]">
          Select metal tone, karat purity, and specifications.
        </p>
      </div>

      {/* 1. Metal Selector */}
      {product.supportedMetals.length > 0 && (
        <MetalSelector
          supportedMetals={product.supportedMetals}
          selectedMetal={selection.metal}
          onSelectMetal={handleSelectMetal}
          availableMetals={availableMetals}
        />
      )}

      {/* 2. Purity Selector */}
      {product.supportedPurities.length > 0 && (
        <PuritySelector
          supportedPurities={product.supportedPurities}
          selectedPurity={selection.purity}
          onSelectPurity={handleSelectPurity}
          availablePurities={availablePurities}
        />
      )}

      {/* 3. Diamond Quality Selector (Only for products supporting diamonds) */}
      {product.supportedDiamondQualities &&
        product.supportedDiamondQualities.length > 0 &&
        selection.diamondQuality && (
          <DiamondQualitySelector
            supportedQualities={product.supportedDiamondQualities}
            selectedQuality={selection.diamondQuality}
            onSelectQuality={handleSelectDiamondQuality}
            availableQualities={availableDiamondQualities}
          />
        )}

      {/* 4. Ring Size Selector (For rings only) */}
      {product.isRing && (
        <RingSizeSelector
          sizeOptions={product.ringSizeOptions}
          selectedSize={selection.ringSize}
          onSelectSize={handleSelectRingSize}
          onOpenGuide={() => setIsSizeGuideOpen(true)}
          hasValidationError={hasRingSizeError}
        />
      )}

      {/* Unsupported variant or unavailable pricing alert */}
      {(!currentVariantExists || (pricing && !pricing.isPurchasable)) && (
        <div
          role="alert"
          data-testid="unsupported-variant-alert"
          className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
        >
          {!currentVariantExists
            ? `This specific configuration combination${requestedUrlSummary ? ` (${requestedUrlSummary})` : ""} is currently unavailable. Please select a supported metal, purity, diamond grade, or ring size.`
            : pricing?.unavailableReason ||
              "Pricing is unavailable for this configuration."}
        </div>
      )}

      {/* 5. Desktop Purchase Action Buttons */}
      <div className="flex items-center gap-3 pt-3 border-t border-[#F1F5F9]">
        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={onAddToWishlist}
          disabled={!canSaveToWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          data-testid="pdp-wishlist-button"
          className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] shrink-0 ${
            !canSaveToWishlist
              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
              : isWishlisted
              ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
              : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626] hover:border-[#DC2626]/30"
          }`}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Primary Add to Bag */}
        <button
          type="button"
          onClick={onAddToBag}
          disabled={!canAddToBag}
          data-testid="pdp-add-to-bag-button"
          className={`flex-1 h-12 px-6 rounded-xl text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            canAddToBag
              ? "bg-[#064E3B] hover:bg-[#064E3B]/90 active:scale-98"
              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
          }`}
        >
          <span>🛍️</span> Add to Bag
        </button>
      </div>

      {/* Ring Size Guide Modal */}
      <RingSizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        triggerRef={sizeGuideTriggerRef}
      />
    </section>
  );
};
~~~~~~

### `app/components/catalogue/quick-config-modal.tsx`

~~~~~~tsx
/**
 * Phase 6.5.5 Catalogue In-Place Quick-Config Modal
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import { DiamondQualitySelector } from "~/components/pdp/diamond-quality-selector";
import { MetalSelector } from "~/components/pdp/metal-selector";
import { PuritySelector } from "~/components/pdp/purity-selector";
import { RingSizeSelector } from "~/components/pdp/ring-size-selector";
import { Modal } from "~/components/ui/modal";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  CatalogueProduct,
  GoldPurity,
  MetalType,
} from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";
import type {
  ActiveVariantSelection,
  DiamondQuality,
} from "~/types/product-detail";
import {
  formatCurrencyINR,
  resolveVariantPricing,
} from "~/utils/product-pricing";
import {
  DIAMOND_TO_SLUG_MAP,
  getAvailableVariantOptions,
  METAL_TO_SLUG_MAP,
  PURITY_TO_SLUG_MAP,
  resolveProductVariant,
} from "~/utils/product-url-state";

export interface QuickConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: CatalogueProduct | null;
  initialSelection?: Partial<SelectedConfiguration>;
  onSuccess?: () => void;
  openDrawerOnSuccess?: boolean;
}

export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
  isOpen,
  onClose,
  product,
  initialSelection,
  onSuccess,
  openDrawerOnSuccess = true,
}) => {
  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();

  // Canonical product detail lookup
  const detail = React.useMemo(() => {
    if (!product) return null;
    return getProductDetailBySlug(product.slug) || null;
  }, [product]);

  // Variant selection state
  const [selection, setSelection] = React.useState<ActiveVariantSelection>({
    metal: "Yellow Gold",
    purity: "18 KT",
    diamondQuality: undefined,
    ringSize: undefined,
  });

  const [hasRingSizeError, setHasRingSizeError] = React.useState(false);
  const [cartError, setCartError] = React.useState<string | null>(null);

  // Initialize selection when product changes or modal opens
  React.useEffect(() => {
    if (detail) {
      setSelection({
        metal: initialSelection?.metal || detail.defaultMetal,
        purity: initialSelection?.purity || detail.defaultPurity,
        diamondQuality: initialSelection?.diamondQuality || detail.defaultDiamondQuality,
        ringSize: initialSelection?.ringSize !== undefined ? initialSelection.ringSize : undefined,
      });
      setHasRingSizeError(false);
      setCartError(null);
    }
  }, [detail, initialSelection, isOpen]);

  if (!isOpen || !product || !detail) {
    return null;
  }

  // Strict variant resolution (never silently falls back to variants[0])
  const variantResolution = resolveProductVariant(detail, selection, {
    requireRingSize: false,
  });
  const activeVariant = variantResolution.variant;
  const currentVariantExists = variantResolution.isAvailable;

  // Deterministic pricing resolution with explicit provenance
  const pricing = resolveVariantPricing(detail, activeVariant, selection);
  const canAddToBag =
    currentVariantExists && pricing.isPurchasable && pricing.sellingPricePreGst !== null;
  const isCatalogueVvsEf = pricing.pricingSource === "catalogue-vvs-ef-default";

  // Available axis options backed by real variants
  const {
    availableMetals: filteredMetals,
    availablePurities: filteredPurities,
    availableDiamondQualities: filteredDiamondQualities,
  } = getAvailableVariantOptions(detail, selection);

  const handleSelectMetal = (metal: MetalType) => {
    const matching = detail.variants.filter((v) => v.metal === metal);
    let newPurity = selection.purity;
    if (matching.length > 0 && !matching.some((v) => v.purity === selection.purity)) {
      newPurity = matching[0].purity;
    }
    const comboMatching = matching.filter((v) => v.purity === newPurity);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }
    setSelection({ ...selection, metal, purity: newPurity, diamondQuality: newDiamond });
    setCartError(null);
  };

  const handleSelectPurity = (purity: GoldPurity) => {
    const matching = detail.variants.filter((v) => v.purity === purity);
    let newMetal = selection.metal;
    if (matching.length > 0 && !matching.some((v) => v.metal === selection.metal)) {
      newMetal = matching[0].metal;
    }
    const comboMatching = matching.filter((v) => v.metal === newMetal);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }
    setSelection({ ...selection, metal: newMetal, purity, diamondQuality: newDiamond });
    setCartError(null);
  };

  const handleSelectDiamondQuality = (diamondQuality: DiamondQuality) => {
    setSelection({ ...selection, diamondQuality });
    setCartError(null);
  };

  const handleSelectRingSize = (ringSize: number) => {
    setSelection({ ...selection, ringSize });
    setHasRingSizeError(false);
    setCartError(null);
  };

  // Add to Bag action handler
  const handleAddToBag = () => {
    if (!canAddToBag || !activeVariant || pricing.sellingPricePreGst === null) {
      setCartError(pricing.unavailableReason || "Selected configuration is unavailable.");
      return;
    }

    if (detail.isRing && !selection.ringSize) {
      setHasRingSizeError(true);
      return;
    }

    setHasRingSizeError(false);
    setCartError(null);

    const res = addToCart(
      {
        id: detail.id,
        slug: detail.slug,
        title: detail.title,
        category: detail.category,
        images: detail.images,
        price: pricing.sellingPricePreGst,
        retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
        sku: activeVariant.sku || detail.sku,
        isRing: detail.isRing,
      },
      {
        metal: selection.metal,
        purity: selection.purity,
        diamondQuality: selection.diamondQuality,
        ringSize: selection.ringSize,
      },
      1
    );

    if (res.success) {
      onClose();
      if (openDrawerOnSuccess) {
        openMiniCart();
      }
      onSuccess?.();
    } else {
      setCartError(res.error || "Unable to add creation to shopping bag.");
    }
  };

  // Target PDP link with selected configuration parameters
  const pdpUrl = (() => {
    const params = new URLSearchParams();
    if (selection.metal) params.set("metal", METAL_TO_SLUG_MAP[selection.metal] || "yellow-gold");
    if (selection.purity) params.set("purity", PURITY_TO_SLUG_MAP[selection.purity] || "18kt");
    if (selection.diamondQuality) {
      params.set(
        "diamond",
        DIAMOND_TO_SLUG_MAP[selection.diamondQuality] || selection.diamondQuality.toLowerCase()
      );
    }
    if (selection.ringSize) params.set("size", selection.ringSize.toString());
    const qs = params.toString();
    return qs ? `/product/${detail.slug}?${qs}` : `/product/${detail.slug}`;
  })();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Shopping Bag Demonstration Notice — Quick Customisation"
      description="Configure specifications and add to your demonstration shopping bag."
      maxWidth="lg"
    >
      <div data-testid="quick-config-modal-content" className="flex flex-col gap-5 text-xs text-[#0F172A]">
        {/* Product Snapshot Header */}
        <div className="flex gap-4 p-3.5 bg-[#FAF8F5] border border-[#E2E8F0] rounded-xl items-center">
          <div className="w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-[#CBD5E1] bg-white">
            <img
              src={detail.images.primary}
              alt={detail.title}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-serif font-bold text-sm sm:text-base text-[#0F172A] truncate">
              {detail.title}
            </h4>
            <p className="text-[11px] font-mono text-[#64748B]">
              SKU: {activeVariant?.sku || detail.sku}
            </p>
            <div className="flex items-baseline gap-2 flex-wrap mt-1">
              <span
                data-testid="quick-config-price"
                className={`font-bold text-base ${
                  canAddToBag ? "text-[#064E3B]" : "text-[#DC2626] text-xs"
                }`}
              >
                {canAddToBag && pricing.sellingPricePreGst !== null
                  ? formatCurrencyINR(pricing.sellingPricePreGst)
                  : pricing.priceLabel}
              </span>
              {isCatalogueVvsEf && canAddToBag && (
                <span
                  data-testid="quick-config-catalogue-price-label"
                  className="text-[10px] font-semibold text-[#064E3B] bg-[#064E3B]/10 px-1.5 py-0.5 rounded"
                >
                  Catalogue Selling Price (Pre-GST)
                </span>
              )}
              {canAddToBag &&
                !isCatalogueVvsEf &&
                pricing.retailPrice !== null &&
                pricing.sellingPricePreGst !== null &&
                pricing.retailPrice > pricing.sellingPricePreGst && (
                  <span className="text-xs text-[#94A3B8] line-through">
                    {formatCurrencyINR(pricing.retailPrice)}
                  </span>
                )}
            </div>
          </div>
        </div>

        {/* Configuration Matrix */}
        <div className="flex flex-col gap-4">
          {/* Metal Selector */}
          {detail.supportedMetals.length > 0 && (
            <MetalSelector
              supportedMetals={detail.supportedMetals}
              selectedMetal={selection.metal}
              onSelectMetal={handleSelectMetal}
              availableMetals={filteredMetals}
            />
          )}

          {/* Purity Selector */}
          {detail.supportedPurities.length > 0 && (
            <PuritySelector
              supportedPurities={detail.supportedPurities}
              selectedPurity={selection.purity}
              onSelectPurity={handleSelectPurity}
              availablePurities={filteredPurities}
            />
          )}

          {/* Diamond Quality Selector */}
          {detail.supportedDiamondQualities &&
            detail.supportedDiamondQualities.length > 0 &&
            selection.diamondQuality && (
              <DiamondQualitySelector
                supportedQualities={detail.supportedDiamondQualities}
                selectedQuality={selection.diamondQuality}
                onSelectQuality={handleSelectDiamondQuality}
                availableQualities={filteredDiamondQualities}
              />
            )}

          {/* Ring Size Selector (Rings only) */}
          {detail.isRing && (
            <div>
              <RingSizeSelector
                sizeOptions={detail.ringSizeOptions}
                selectedSize={selection.ringSize}
                onSelectSize={handleSelectRingSize}
                onOpenGuide={() => {}}
                hasValidationError={hasRingSizeError}
              />
              {hasRingSizeError && (
                <p
                  role="alert"
                  data-testid="quick-config-ring-size-error"
                  className="mt-1.5 text-xs font-semibold text-[#DC2626]"
                >
                  Please select a ring size to add this ring to your bag.
                </p>
              )}
            </div>
          )}

          {/* Unsupported variant or unavailable pricing alert */}
          {!canAddToBag && (
            <div
              role="alert"
              data-testid="quick-config-unsupported-alert"
              className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
            >
              {pricing.unavailableReason ||
                "This combination is currently unavailable. Please select an alternate purity, metal, or diamond grade."}
            </div>
          )}

          {cartError && (
            <div
              role="alert"
              data-testid="quick-config-cart-error"
              className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
            >
              {cartError}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9]">
          <Link
            to={pdpUrl}
            onClick={onClose}
            data-testid="quick-config-view-pdp-link"
            className="text-xs font-semibold text-[#064E3B] hover:underline"
          >
            View Full Product Details &rarr;
          </Link>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              data-testid="close-demo-modal"
              className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[#CBD5E1] text-[#334155] hover:bg-neutral-50 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!canAddToBag}
              data-testid="quick-config-add-btn"
              className={`flex-1 sm:flex-initial min-h-[44px] px-6 py-2 rounded-xl text-white text-xs font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                canAddToBag
                  ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
                  : "bg-neutral-400 opacity-50 cursor-not-allowed"
              }`}
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
~~~~~~

### `app/components/pdp/sticky-mobile-purchase-bar.tsx`

~~~~~~tsx
/**
 * Phase 6.4 PDP Sticky Mobile Purchase Bar Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface StickyMobilePurchaseBarProps {
  sellingPrice: number | null;
  retailPrice: number | null;
  onAddToBag: () => void;
  onAddToWishlist: () => void;
  isWishlisted?: boolean;
  isPurchasable?: boolean;
  canWishlist?: boolean;
  isCataloguePreGst?: boolean;
}

export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = ({
  sellingPrice,
  retailPrice,
  onAddToBag,
  onAddToWishlist,
  isWishlisted = false,
  isPurchasable = true,
  canWishlist = true,
  isCataloguePreGst = false,
}) => {
  const showPrice = isPurchasable && sellingPrice !== null;
  const showRetail =
    showPrice && !isCataloguePreGst && retailPrice !== null && retailPrice > sellingPrice;

  return (
    <div
      data-testid="pdp-sticky-mobile-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] p-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3"
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      {/* Price block */}
      <div className="flex flex-col">
        <span
          data-testid="sticky-mobile-price"
          className={`text-lg font-bold font-sans leading-tight ${
            showPrice ? "text-[#0F172A]" : "text-[#DC2626] text-sm"
          }`}
        >
          {showPrice ? formatCurrencyINR(sellingPrice) : "Unavailable"}
        </span>
        {isCataloguePreGst && showPrice && (
          <span className="text-[10px] font-medium text-[#064E3B]">
            Catalogue Price (Pre-GST)
          </span>
        )}
        {showRetail && retailPrice !== null && (
          <span className="text-[11px] text-[#94A3B8] line-through font-sans">
            {formatCurrencyINR(retailPrice)}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAddToWishlist}
          disabled={!isWishlisted && !canWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={isWishlisted}
          data-testid="sticky-wishlist-button"
          className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            !isWishlisted && !canWishlist
              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
              : isWishlisted
              ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
              : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626]"
          }`}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={onAddToBag}
          disabled={!isPurchasable || sellingPrice === null}
          data-testid="sticky-add-to-bag-button"
          className={`px-6 py-2.5 rounded-lg text-white text-sm font-semibold shadow-md min-h-[44px] flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            isPurchasable && sellingPrice !== null
              ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
          }`}
        >
          <span>🛍️</span> Add to Bag
        </button>
      </div>
    </div>
  );
};
~~~~~~

### `CHANGELOG.md` (Committed Stage 2 Section)

~~~~~~markdown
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
~~~~~~

### `docs/IMPLEMENTATION_TRACKER.md` (Committed Stage 2 Section)

~~~~~~markdown
| **P6.7A** | **Dependency Lock Reconciliation** | **ACCEPTED** | Delivered `docs/PHASE_6_7A_DEPENDENCY_RECONCILIATION_REPORT.md`, generated `package-lock.json`, verified reproducible `npm ci`, and confirmed clean build and dry-run. |
| **P6.7C** | **Remote Source Integrity Verification** | **ACCEPTED** | Delivered `docs/PHASE_6_7C_REMOTE_SOURCE_INTEGRITY_REPORT.md`, comparing GAIS workspace against remote baseline commit `4069b833a4abfb2472c01a888235ee1762e682e8`. |
| **P6.7D** | **Storefront E2E Testing & Acceptance Gate** | **CONDITIONAL PASS** | Delivered `docs/PHASE_6_7D_E2E_RECOVERY_AND_TEST_REPORT.md`. Resolved stale port 8787 collision with `CI=1` isolated testing. 441/462 tests passed, 18 skipped, 3 assertion mismatches documented. Typecheck, lint, and build verified cleanly. |
| **P6.7E** | **E2E Discrepancy Investigation & Documentation Reconciliation** | **ACCEPTED** | Delivered `docs/PHASE_6_7E_QA_DISCREPANCY_REVIEW.md`. Investigated all 3 failures, audited 18 skipped tests, reconciled current-status documentation, and formulated bounded Phase 6.7F remediation plan. |
| **P6.7F** | **Controlled E2E Remediation** | **DONE** | Updated micro-bar copy assertion in `tests/navigation.spec.ts` and hardened `app/components/ui/drawer.tsx` initial-focus/keyboard-trap behavior without arbitrary timeouts. |
| **P6.8** | **Jewellery Product Visual Upgrade & Studio Hero Showcase** | **IMPLEMENTED — AWAITING OWNER REVIEW** | Replaced all inline SVG/emoji jewellery placeholders across storefront & POC routes with `248` optimised `.webp` studio assets (`app/assets/images/products/`, `7.2M`) generated from `6` AI studio photos (`src/assets/images/`), calibrated variants, and 3D-shaded studio renders (`30` remaining procedural SKUs honestly disclosed). Replaced the legacy homepage hero with responsive studio `HomeHero` (`app/components/home/HomeHero.tsx`) with bundled `.webp` imports and `'Shop Collections'` CTA in `app/routes/home.tsx` (while upgrading `app/components/home/hero-carousel.tsx` assets on disk). Fixed `stroke-current` SVG icon utility across 6 TSX files caught during 14-screenshot desktop/mobile visual audit (`docs/screenshots/phase68/`). Verified E2E Batch 1 (`174 passed, 16 skipped, 0 failed`), Batch 2 (`242 passed, 2 skipped, 0 failed`), `typecheck`, `lint`, and `build` (`0` telemetry globals).<br>Deliverables: `docs/PHASE_6_8_JEWELLERY_VISUAL_UPGRADE_REPORT.md`, `scripts/build-realistic-jewellery-assets.mjs`, `app/assets/images/products/`, `app/components/home/HomeHero.tsx`, `app/routes/home.tsx`, `app/components/home/hero-carousel.tsx`, `vite.config.ts`. |
| **P6.9** | **Stability Remediation & Full Regression QA (`fix/stability-hydration-responsive-qa`)** | **VERIFIED — PENDING COMMIT & PUSH** | Resolved SSR document hydration (`hydrateRoot(document, ...)` in `app/entry.client.tsx`, consistent `Layout` in `app/root.tsx`, deterministic SSR/client `resolveAbsoluteUrl` in `app/components/layout/root-meta-tags.tsx`), immediate SSR visibility (`initial={false}` in `app/components/layout/PageTransition.tsx`), subpath canonical URL preservation (`app/components/layout/SEOManager.tsx`), 768px tablet header overflow (`app/components/navigation/global-header.tsx`, `ResponsiveNavHeader.tsx`), and 44×44px mobile touch targets (`global-header.tsx`, `HeaderSearchBar.tsx`, `Navbar.tsx`, `HomeHero.tsx`). Verified `typecheck`, `lint`, `build`, 14-route desktop/tablet/mobile & SSR-without-JS audit, and full Playwright regression suite. |
| **P6.6-NAV** | **Homepage Navigation Consolidation (`fix/homepage-navigation-consolidation`)** | **IMPLEMENTED — AWAITING OWNER REVIEW** | Removed duplicate `<Navbar />` from `app/routes/home.tsx` so `GlobalHeader` serves as the single primary navigation and search system above `<Breadcrumbs />` (retaining semantic trail and category shortcuts). Fixed `Contact` routing mismatch from `/business-hub` to `/contact` in `app/components/navigation/ResponsiveNavHeader.tsx` and `app/components/layout/Navbar.tsx` (preserving Business Hub links). Updated `tests/homepage.spec.ts` (Tests 16, 18, 19, 24) covering 1440px, 768px, 375px, and `/jawedjeweller/` refresh. Verified `typecheck`, `lint`, `build`, and full Playwright suite (`462 passed, 18 skipped, 2 failed` due to pre-existing Test 21 `NewsletterSignupModal` `networkidle`/clock timing flake; all navigation/search/commerce/regression suites passed). |
| **P7.1** | **DEF-001 Self-Hosted Fonts Hydration Fix (`fix/def-001-self-hosted-fonts`)** | **IMPLEMENTED — AWAITING REVIEW** | Self-hosted SIL OFL-1.1 WOFF2 variable fonts for `Inter` and `Cormorant Garamond` (`latin` + `latin-ext`, normal/italic) under `app/assets/fonts/` with `LICENSE` files; configured `@font-face` (`font-display: swap`) in `app/app.css`; removed external Google Fonts stylesheet and preconnect links from `app/root.tsx`; added `tests/hydration-and-fonts.spec.ts`. Verified `npm run typecheck`, `npm run lint`, `npm run build`, targeted Playwright (`7 passed, 3 skipped, 0 failed`), and full Playwright suite (`471 passed, 21 skipped, 0 failed`). |
| **P7.1-S1** | **DEF-002 Stage 1 Canonical Featured Product Identity (`fix/phase-7-1-product-consistency`)** | **COMMITTED LOCALLY (`e3419d9`)** | Aligned homepage `FEATURED_PRODUCTS_LATEST` and `FEATURED_PRODUCTS_BESTSELLERS` (`app/data/homepage.ts`, `app/components/home/FeaturedProducts.tsx`) with `SYNTHETIC_CATALOGUE_PRODUCTS` across cards, Quick View, Compare, Wishlist, and Bag; expanded `tests/homepage.spec.ts` (104 passed, 0 failed, 0 skipped at `e3419d9`). |
| **P7.1-S2** | **DEF-003 Stage 2 Canonical Identity, Variant Integrity & Narrow Option B VVS-EF Pricing (`fix/phase-7-1-product-consistency`)** | **IMPLEMENTED LOCALLY — VALIDATING FOR REVIEW** | De-collided 5 standalone `DETAILED_PRODUCTS` IDs/SKUs (`prod-r17`/`JJ-RG-117`, `prod-e09`/`JJ-ER-209`, `prod-n09`/`JJ-NK-309`, `prod-b06`/`JJ-BR-406`, `prod-s05`/`JJ-SL-505`) while preserving public slugs and stable `imageAssetKey`s; preserved distinct `VVS-EF` and `Platinum` attributes; removed silent `₹95,000` and `variants[0]` fallbacks; added strict `resolveProductVariant`, `parseVariantUrlState`, and narrow Option B `resolveVariantPricing` (`CatalogueProduct.price` pre-GST with single 3% GST for verified default `VVS-EF` only, suppressing synthetic MRP/breakups); isolated `@deprecated pricingOnlyCaratFallback` for Stage 3 removal; enforced strict variant validation across PDP, Quick Config, Cart, and Wishlist; added `tests/product-identity-and-variants.spec.ts` and corrected invalid fixtures. *(Temporary Stage 2 Option B adapter and `pricingOnlyCaratFallback` to be reconciled/removed in Stage 3.)* |

---
~~~~~~

## 4. Relevant Committed Tests (`git show a8aa282:<path>`)

### `tests/product-identity-and-variants.spec.ts`

~~~~~~ts
import { test, expect } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import {
  DETAILED_PRODUCTS,
  getProductDetailBySlug,
  resolveDefaultProductConfiguration,
} from "~/data/product-detail";
import {
  calculatePriceBreakup,
  resolveVariantPricing,
  SYNTHETIC_DIAMOND_RATES,
} from "~/utils/product-pricing";
import {
  parseVariantUrlState,
  resolveProductVariant,
} from "~/utils/product-url-state";

test.describe("CaratCraft DEF-003 Stage 2 — Canonical Identity, Variant Integrity & VVS-EF Option B", () => {
  const DECOLLIDED_SLUGS = [
    { slug: "virasat-fluted-gold-band", id: "prod-r17", sku: "JJ-RG-117" },
    { slug: "noor-cascade-diamond-earrings", id: "prod-e09", sku: "JJ-ER-209" },
    { slug: "rani-sahiba-emerald-choker", id: "prod-n09", sku: "JJ-NK-309" },
    { slug: "noor-tennis-diamond-bracelet", id: "prod-b06", sku: "JJ-BR-406" },
    { slug: "falak-solitaire-diamond-ring", id: "prod-s05", sku: "JJ-SL-505" },
  ] as const;

  test("1. All canonical product IDs, product SKUs, and variant SKUs are globally unique", () => {
    const standaloneDetails = Object.values(DETAILED_PRODUCTS).filter(
      (d) => d.catalogueProductId === undefined
    );
    expect(standaloneDetails).toHaveLength(5);

    const allProducts = [...SYNTHETIC_CATALOGUE_PRODUCTS, ...standaloneDetails];
    expect(allProducts).toHaveLength(50);

    const ids = allProducts.map((p) => p.id);
    const skus = allProducts.map((p) => p.sku);
    const slugs = allProducts.map((p) => p.slug);

    expect(new Set(ids).size).toBe(50);
    expect(new Set(skus).size).toBe(50);
    expect(new Set(slugs).size).toBe(50);

    const allVariantSkus: string[] = [];
    for (const prod of allProducts) {
      const detail = getProductDetailBySlug(prod.slug);
      expect(detail).toBeDefined();
      for (const variant of detail!.variants) {
        allVariantSkus.push(variant.sku);
      }
    }
    expect(new Set(allVariantSkus).size).toBe(allVariantSkus.length);
  });

  test("2. Explicit catalogue-to-detail relationships and omitted synthetic fallback specs", () => {
    const catalogueIds = new Set(SYNTHETIC_CATALOGUE_PRODUCTS.map((p) => p.id));
    const catalogueSkus = new Set(SYNTHETIC_CATALOGUE_PRODUCTS.map((p) => p.sku));

    // Standalone de-collided details do not collide with any catalogue ID or SKU
    for (const item of DECOLLIDED_SLUGS) {
      const detail = DETAILED_PRODUCTS[item.slug];
      expect(detail).toBeDefined();
      expect(detail.id).toBe(item.id);
      expect(detail.sku).toBe(item.sku);
      expect(detail.catalogueProductId).toBeUndefined();
      expect(catalogueIds.has(detail.id)).toBe(false);
      expect(catalogueSkus.has(detail.sku)).toBe(false);
    }

    // All 45 catalogue products map explicitly to matching id, sku, slug, metal, purity, and grade
    for (const cat of SYNTHETIC_CATALOGUE_PRODUCTS) {
      const detail = getProductDetailBySlug(cat.slug);
      expect(detail).toBeDefined();
      expect(detail!.id).toBe(cat.id);
      expect(detail!.catalogueProductId).toBe(cat.id);
      expect(detail!.sku).toBe(cat.sku);
      expect(detail!.defaultMetal).toBe(cat.metal);
      expect(detail!.defaultPurity).toBe(cat.purity);
      expect(detail!.supportedMetals).toContain(cat.metal);
      expect(detail!.supportedPurities).toContain(cat.purity);

      if (cat.slug !== "noor-celestial-diamond-band") {
        // Fallback items must not fabricate extra metals, purities, or synthetic gross/carat/piece specs
        expect(detail!.supportedMetals).toEqual([cat.metal]);
        expect(detail!.supportedPurities).toEqual([cat.purity]);
        expect(detail!.variants).toHaveLength(1);
        expect(detail!.variants[0].grossWeightGrams).toBeUndefined();
        expect(detail!.variants[0].diamondCaratWeight).toBeUndefined();
        expect(detail!.variants[0].diamondPieces).toBeUndefined();
      }
      if (cat.diamondSpec === "VVS-EF") {
        expect(detail!.defaultDiamondQuality).toBe("VVS-EF");
        expect(detail!.supportedDiamondQualities).toEqual(["VVS-EF"]);
      }
    }
  });

  test("3. Five de-collided flagship slugs resolve HTTP 200 and load all 4 gallery images", async ({
    page,
  }) => {
    for (const item of DECOLLIDED_SLUGS) {
      const response = await page.goto(`/product/${item.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByTestId("pdp-sku-badge")).toContainText(item.sku);

      const mainImg = page.getByTestId("pdp-main-image");
      await expect(mainImg).toBeVisible();
      const loadedMain = await mainImg.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
      );
      expect(loadedMain).toBe(true);

      for (let idx = 0; idx < 4; idx++) {
        const thumbImg = page.getByTestId(`gallery-thumb-${idx}`).locator("img");
        await expect(thumbImg).toBeVisible();
        const loadedThumb = await thumbImg.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        );
        expect(loadedThumb).toBe(true);
      }
    }
  });

  test("4. Related products no longer exclude unrelated catalogue items on former ID collisions", async ({
    page,
  }) => {
    await page.goto("/product/rani-sahiba-emerald-choker");
    const related = page.getByTestId("related-products-grid");
    await expect(related).toBeVisible();
    // prod-n01 (Rani Sahiba Heritage Polki Choker) was previously hidden due to id === "prod-n01" collision
    await expect(page.getByTestId("related-product-card-prod-n01")).toBeVisible();

    await page.goto("/product/noor-celestial-diamond-band");
    await expect(page.getByTestId("related-product-card-prod-r01")).toHaveCount(0);
  });

  test("5. Wishlist persists standalone de-collided identity and transfers cleanly to Bag", async ({
    page,
  }) => {
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();

    const storedWishlist = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_wishlist_v1") || "{}")
    );
    expect(storedWishlist.items).toHaveLength(1);
    expect(storedWishlist.items[0]).toMatchObject({
      productId: "prod-e09",
      productSlug: "noor-cascade-diamond-earrings",
      title: "Noor Cascade Diamond Earrings",
    });

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-card-prod-e09")).toBeVisible();
    await expect(page.getByTestId("wishlist-item-title-prod-e09")).toHaveText(
      "Noor Cascade Diamond Earrings"
    );

    await page.getByTestId("wishlist-add-to-bag-btn-prod-e09").click();
    await expect(page.getByTestId("wishlist-feedback-prod-e09")).toContainText("Added to Bag");

    const storedCart = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(storedCart.items).toHaveLength(1);
    expect(storedCart.items[0]).toMatchObject({
      productId: "prod-e09",
      productSlug: "noor-cascade-diamond-earrings",
      sku: "JJ-ER-209-18KR-FGSI",
    });
  });

  test("6. VVS-EF has no synthetic rate, never falls back to ₹95,000, and rejects non-default or unverified pricing", () => {
    expect(SYNTHETIC_DIAMOND_RATES["VVS-EF"]).toBeUndefined();

    const studDetail = getProductDetailBySlug("noor-solitaire-stud-earrings")!;
    expect(studDetail.defaultDiamondQuality).toBe("VVS-EF");

    // Direct formula calculation with an unrated VVS-EF carat weight must throw rather than use ₹95,000
    expect(() =>
      calculatePriceBreakup({
        ...studDetail.variants[0],
        diamondCaratWeight: 0.2,
      })
    ).toThrow(/No synthetic diamond rate/);

    // Verified default VVS-EF uses CatalogueProduct.price (pre-GST) with explicit provenance
    const validPricing = resolveVariantPricing(studDetail, studDetail.variants[0]);
    expect(validPricing.pricingSource).toBe("catalogue-vvs-ef-default");
    expect(validPricing.isPurchasable).toBe(true);
    expect(validPricing.isPreGst).toBe(true);
    expect(validPricing.sellingPricePreGst).toBe(48500);
    expect(validPricing.gstAmount).toBe(Math.round(48500 * 0.03));
    expect(validPricing.totalWithGst).toBe(48500 + Math.round(48500 * 0.03));
    expect(validPricing.retailPrice).toBeNull();
    expect(validPricing.breakup).toBeNull();

    // Non-default VVS-EF configuration (different metal/purity) must be price-unavailable
    const nonDefaultVariant = {
      ...studDetail.variants[0],
      id: "var-non-default-rg",
      metal: "Rose Gold" as const,
    };
    const nonDefaultProduct = {
      ...studDetail,
      variants: [...studDetail.variants, nonDefaultVariant],
    };
    const nonDefaultPricing = resolveVariantPricing(nonDefaultProduct, nonDefaultVariant);
    expect(nonDefaultPricing.pricingSource).toBe("price-unavailable");
    expect(nonDefaultPricing.isPurchasable).toBe(false);
    expect(nonDefaultPricing.sellingPricePreGst).toBeNull();

    // Detached/invalid catalogue relationship must also prevent VVS-EF purchase
    const detachedPricing = resolveVariantPricing(
      { ...studDetail, catalogueProductId: undefined },
      studDetail.variants[0]
    );
    expect(detachedPricing.pricingSource).toBe("price-unavailable");
    expect(detachedPricing.isPurchasable).toBe(false);
  });

  test("7. VVS-EF default pricing & single 3% GST match across PDP, Quick Config, Mini Cart, Bag, and Wishlist", async ({
    page,
  }) => {
    // 1. PDP for prod-e01 (₹48,500 pre-GST, VVS-EF)
    await page.goto("/product/noor-solitaire-stud-earrings");
    await expect(page.getByTestId("diamond-quality-vvs-ef")).toBeVisible();
    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS-EF");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹48,500");
    await expect(page.getByTestId("pdp-catalogue-price-label")).toContainText(
      "Catalogue Selling Price (Pre-GST)"
    );
    // No synthetic MRP, discount badge, or promo offer
    await expect(page.getByTestId("pdp-retail-price")).toHaveCount(0);
    await expect(page.getByTestId("pdp-discount-badge")).toHaveCount(0);
    await expect(page.getByTestId("pdp-promo-offer")).toHaveCount(0);

    // Price breakdown shows catalogue summary (no fabricated Gold/Diamonds/Making rows)
    await page.getByTestId("price-breakup-button").click();
    const breakdownTable = page.getByTestId("price-breakdown-table");
    await expect(breakdownTable).toContainText("Catalogue Selling Price (Pre-GST)");
    await expect(breakdownTable).toContainText("₹48,500");
    await expect(breakdownTable).toContainText("₹1,455");
    await expect(breakdownTable).toContainText("₹49,955");
    await expect(breakdownTable).not.toContainText("Precious Metal");
    await expect(breakdownTable).not.toContainText("Making Charges");

    // Add to Bag from PDP -> Mini Cart Drawer
    await page.getByTestId("pdp-add-to-bag-button").click();
    const miniCart = page.getByTestId("mini-cart-drawer");
    await expect(miniCart).toBeVisible();
    await expect(miniCart).toContainText("VVS-EF Diamond");
    await expect(miniCart).toContainText("₹48,500");
    await expect(miniCart.getByTestId("mini-cart-subtotal")).toHaveText("₹48,500");
    await expect(miniCart.getByTestId("mini-cart-gst")).toHaveText("₹1,455");
    await expect(miniCart.getByTestId("mini-cart-final-total")).toHaveText("₹49,955");

    // Bag page agrees with single 3% GST
    await page.goto("/bag");
    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹48,500");
    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,455");
    await expect(page.getByTestId("summary-final-total")).toHaveText("₹49,955");
    await expect(page.getByTestId("summary-savings")).toHaveCount(0);

    // Quick Config for prod-e01 displays ₹48,500 Catalogue Selling Price (Pre-GST)
    await page.goto("/catalogue/earrings");
    await page.getByTestId("add-to-bag-prod-e01").click();
    await expect(page.getByTestId("quick-config-price")).toHaveText("₹48,500");
    await expect(page.getByTestId("quick-config-catalogue-price-label")).toContainText(
      "Catalogue Selling Price (Pre-GST)"
    );
    await page.getByTestId("close-demo-modal").click();

    // Platinum + VVS-EF fallback preserves Platinum (prod-r07)
    await page.goto("/product/starlight-three-stone-platinum-ring");
    await expect(page.getByTestId("selected-metal-name")).toHaveText("Platinum");
    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS-EF");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹1,18,000");
  });

  test("8. Unsupported URL states never fall back to variants[0] and reject Cart & Wishlist", async ({
    page,
  }) => {
    // 1. ?diamond=vvs on VVS-EF-only product must NOT convert to VVS-EF
    await page.goto("/product/noor-solitaire-stud-earrings?diamond=vvs");
    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
    await expect(page.getByTestId("pdp-wishlist-button")).toBeDisabled();

    // 2. ?metal=rose-gold&purity=18kt on 22KT-only ring must NOT show variants[0] 22KT math
    await page.goto("/product/rani-sahiba-heritage-polki-ring?metal=rose-gold&purity=18kt");
    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
    await expect(page.getByTestId("price-breakdown-unavailable")).toBeVisible();
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
    await expect(page.getByTestId("sticky-add-to-bag-button")).toBeDisabled();

    // 3. Invalid ?size=99 on ring flags unsupported URL state
    await page.goto("/product/noor-celestial-diamond-band?size=99");
    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();

    // 4. Direct context boundary rejections (Cart & Wishlist)
    const prodR01 = SYNTHETIC_CATALOGUE_PRODUCTS[0];
    const prodE01 = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === "prod-e01")!;

    await page.goto("/");
    await page.waitForFunction(
      () => window.__CARATCRAFT_CART__?.isHydrated && window.__CARATCRAFT_WISHLIST__?.isHydrated
    );

    const boundaryResults = await page.evaluate(
      ({ r01, e01 }) => {
        const cartUnsupported = window.__CARATCRAFT_CART__?.addToCart(
          r01,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "VVS", ringSize: 14 },
          1
        );
        const cartInvalidSize = window.__CARATCRAFT_CART__?.addToCart(
          r01,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 99 },
          1
        );
        const cartUnratedEarring = window.__CARATCRAFT_CART__?.addToCart(
          e01,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS" },
          1
        );
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(r01, {
          metal: "Rose Gold",
          purity: "18 KT",
          diamondQuality: "VVS",
          ringSize: 14,
        });
        // Valid VVS-EF configuration CAN be saved to Wishlist
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(e01, {
          metal: "Yellow Gold",
          purity: "18 KT",
          diamondQuality: "VVS-EF",
        });

        return {
          cartUnsupported,
          cartInvalidSize,
          cartUnratedEarring,
        };
      },
      { r01: prodR01, e01: prodE01 }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_WISHLIST__?.items.length ?? 0) === 1
    );

    const postBoundaryState = await page.evaluate(() => ({
      cartCount: window.__CARATCRAFT_CART__?.itemCount,
      wishlistItems: window.__CARATCRAFT_WISHLIST__?.items,
    }));

    expect(boundaryResults.cartUnsupported?.success).toBe(false);
    expect(boundaryResults.cartInvalidSize?.success).toBe(false);
    expect(boundaryResults.cartUnratedEarring?.success).toBe(false);
    expect(postBoundaryState.cartCount).toBe(0);
    expect(postBoundaryState.wishlistItems).toHaveLength(1);
    expect(postBoundaryState.wishlistItems?.[0].productId).toBe("prod-e01");
    expect(postBoundaryState.wishlistItems?.[0].preferredConfiguration?.diamondQuality).toBe(
      "VVS-EF"
    );

    // 5. Wishlist transfer of valid VVS-EF item succeeds with validated ₹48,500 catalogue price
    await page.goto("/wishlist");
    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("Added to Bag");

    await page.goto("/bag");
    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹48,500");
    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,455");
    await expect(page.getByTestId("summary-final-total")).toHaveText("₹49,955");

    // 6. Manipulated/unsupported stored cart configuration hydrates as unavailable and is excluded from totals
    await page.evaluate(() => {
      const envelope = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            lineItemKey: "prod-r01__rose-gold__18-kt__vvs__14",
            productId: "prod-r01",
            productSlug: "noor-celestial-diamond-band",
            title: "Noor Celestial Diamond Band",
            category: "rings",
            primaryImage: "/jawedjeweller/assets/products/prod-r01-pedestal.webp",
            configuration: {
              metal: "Rose Gold",
              purity: "18 KT",
              diamondQuality: "VVS",
              ringSize: 14,
            },
            unitPriceSnapshot: 38400,
            retailPriceSnapshot: 42000,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_cart_v1", JSON.stringify(envelope));
    });

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await expect(page.getByTestId("item-unavailable-alert")).toBeVisible();
    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹0");
    await expect(page.getByTestId("summary-gst")).toHaveText("₹0");
    await expect(page.getByTestId("summary-final-total")).toHaveText("₹0");

    // 7. Verify pure resolver & URL parser unit behavior directly
    const r01Detail = getProductDetailBySlug("noor-celestial-diamond-band")!;
    const strictInvalid = resolveProductVariant(r01Detail, {
      metal: "Rose Gold",
      purity: "18 KT",
      diamondQuality: "VVS",
      ringSize: 14,
    });
    expect(strictInvalid.isAvailable).toBe(false);
    expect(strictInvalid.variant).toBeNull();

    const urlStateInvalid = parseVariantUrlState(
      new URLSearchParams("metal=platinum"),
      r01Detail
    );
    expect(urlStateInvalid.hasUnsupportedUrlParam).toBe(true);
    expect(urlStateInvalid.unsupportedParams).toContain("metal");
  });

  test("9. Wishlist safely resolves legacy collisions, rejects identity conflicts, and renders pre-GST VVS-EF prices without MRP", async ({
    page,
  }) => {
    const legacyImage = "/jawedjeweller/assets/products/noor-cascade-diamond-earrings-pedestal.webp";
    const studImage = "/jawedjeweller/assets/products/prod-e01.webp";
    const bandImage = "/jawedjeweller/assets/products/prod-r01-pedestal.webp";

    // Phase A: Legacy prod-e01 + noor-cascade-diamond-earrings must resolve to canonical standalone prod-e09 (not prod-e01 stud)
    await page.goto("/");
    await page.evaluate((img) => {
      const payload = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            productId: "prod-e01",
            productSlug: "noor-cascade-diamond-earrings",
            title: "Noor Cascade Diamond Earrings",
            category: "earrings",
            basePrice: 45600,
            retailPrice: 49000,
            primaryImage: img,
            preferredConfiguration: {
              metal: "Rose Gold",
              purity: "18 KT",
              diamondQuality: "FG-SI",
            },
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
    }, legacyImage);

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-card-prod-e01")).toBeVisible();
    await expect(page.getByTestId("wishlist-item-title-prod-e01")).toHaveText(
      "Noor Cascade Diamond Earrings"
    );
    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("₹45,600");
    await expect(page.getByTestId("wishlist-unavailable-badge-prod-e01")).toHaveCount(0);

    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("Added to Bag");

    const transferredCart = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(transferredCart.items).toHaveLength(1);
    expect(transferredCart.items[0]).toMatchObject({
      productId: "prod-e09",
      productSlug: "noor-cascade-diamond-earrings",
      sku: "JJ-ER-209-18KR-FGSI",
    });

    // Phase B: Test prod-e09, genuine VVS-EF prod-e01 (no synthetic MRP), and conflicting prod-r01 + cascade slug
    await page.evaluate(
      ({ legImg, sImg, bImg }) => {
        const payload = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              productId: "prod-e09",
              productSlug: "noor-cascade-diamond-earrings",
              title: "Noor Cascade Diamond Earrings",
              category: "earrings",
              basePrice: 45600,
              retailPrice: 49000,
              primaryImage: legImg,
              addedAt: new Date().toISOString(),
            },
            {
              productId: "prod-e01",
              productSlug: "noor-solitaire-stud-earrings",
              title: "Noor Solitaire Stud Earrings",
              category: "earrings",
              basePrice: 48500,
              retailPrice: 52000,
              primaryImage: sImg,
              addedAt: new Date().toISOString(),
            },
            {
              productId: "prod-r01",
              productSlug: "noor-cascade-diamond-earrings",
              title: "Conflicting Identity Item",
              category: "earrings",
              basePrice: 45600,
              retailPrice: 49000,
              primaryImage: bImg,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
      },
      { legImg: legacyImage, sImg: studImage, bImg: bandImage }
    );

    await page.reload();
    await expect(page.getByTestId("wishlist-item-title-prod-e09")).toHaveText(
      "Noor Cascade Diamond Earrings"
    );
    await expect(page.getByTestId("wishlist-card-prod-e09").locator(".line-through")).toHaveText(
      "₹49,000"
    );

    // Genuine VVS-EF catalogue item: verified catalogue price pre-GST, no strike-through MRP
    const studCard = page.getByTestId("wishlist-card-prod-e01");
    await expect(page.getByTestId("wishlist-item-title-prod-e01")).toHaveText(
      "Noor Solitaire Stud Earrings"
    );
    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("₹48,500");
    await expect(page.getByTestId("wishlist-pre-gst-label-prod-e01")).toContainText("Pre-GST");
    await expect(studCard.locator(".line-through")).toHaveCount(0);

    // Conflicting ID/slug (prod-r01 + noor-cascade-diamond-earrings) must be marked unavailable
    await expect(page.getByTestId("wishlist-unavailable-badge-prod-r01")).toBeVisible();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r01")).toBeDisabled();

    // Phase C: Conflicting catalogue pair (prod-e09 + noor-solitaire-stud-earrings) must be marked unavailable
    await page.evaluate((sImg) => {
      const payload = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            productId: "prod-e09",
            productSlug: "noor-solitaire-stud-earrings",
            title: "Conflicting Catalogue Identity",
            category: "earrings",
            basePrice: 48500,
            retailPrice: 52000,
            primaryImage: sImg,
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
    }, studImage);

    await page.reload();
    await expect(page.getByTestId("wishlist-unavailable-badge-prod-e09")).toBeVisible();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e09")).toBeDisabled();

    // Phase D: Manually forged localStorage Wishlist records with unsupported VVS-EF configs
    // must never fall back to sourceProduct.price, retailPrice/MRP, discounts, or allow Bag transfer
    await page.evaluate(
      ({ sImg, bImg }) => {
        window.localStorage.removeItem("caratcraft_cart_v1");
        const payload = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              productId: "prod-e01",
              productSlug: "noor-solitaire-stud-earrings",
              title: "Noor Solitaire Stud Earrings",
              category: "earrings",
              basePrice: 48500,
              retailPrice: 52000,
              primaryImage: sImg,
              preferredConfiguration: {
                metal: "Rose Gold",
                purity: "18 KT",
                diamondQuality: "VVS-EF",
              },
              addedAt: new Date().toISOString(),
            },
            {
              productId: "prod-r01",
              productSlug: "noor-celestial-diamond-band",
              title: "Noor Celestial Diamond Band",
              category: "rings",
              basePrice: 38400,
              retailPrice: 42000,
              primaryImage: bImg,
              preferredConfiguration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "VVS-EF",
                ringSize: 12,
              },
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
      },
      { sImg: studImage, bImg: bandImage }
    );

    await page.reload();

    const forgedVvsCard = page.getByTestId("wishlist-card-prod-e01");
    await expect(page.getByTestId("wishlist-price-prod-e01")).toHaveText("Price Unavailable");
    await expect(page.getByTestId("wishlist-pre-gst-label-prod-e01")).toHaveCount(0);
    await expect(forgedVvsCard.locator(".line-through")).toHaveCount(0);
    await expect(forgedVvsCard).not.toContainText("48,500");
    await expect(forgedVvsCard).not.toContainText("52,000");

    await page.getByTestId("wishlist-add-to-bag-btn-prod-e01").click();
    await expect(page.getByTestId("wishlist-feedback-prod-e01")).toContainText("unavailable");

    const forgedBandCard = page.getByTestId("wishlist-card-prod-r01");
    await expect(page.getByTestId("wishlist-price-prod-r01")).toHaveText("Price Unavailable");
    await expect(forgedBandCard.locator(".line-through")).toHaveCount(0);
    await expect(forgedBandCard).not.toContainText("38,400");
    await expect(forgedBandCard).not.toContainText("42,000");

    await page.getByTestId("wishlist-add-to-bag-btn-prod-r01").click();
    await expect(page.getByTestId("wishlist-feedback-prod-r01")).toContainText("unavailable");

    const cartAfterForged = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(cartAfterForged.items ?? []).toHaveLength(0);
  });

  test("10. Default config helper, imageAssetKey media derivation, and Storefront reorder/compare actions", async ({
    page,
  }) => {
    // 1. imageAssetKey must derive primary and gallery assets consistently across detailed & fallback products
    for (const detail of Object.values(DETAILED_PRODUCTS)) {
      expect(detail.imageAssetKey).toBeTruthy();
      expect(detail.images.primary).toBe(
        `/jawedjeweller/assets/products/${detail.imageAssetKey}-pedestal.webp`
      );
      expect(detail.gallery.length).toBeGreaterThanOrEqual(4);
      for (const img of detail.gallery) {
        expect(img.url).toContain(`/jawedjeweller/assets/products/${detail.imageAssetKey}-`);
      }
    }

    // 2. resolveDefaultProductConfiguration succeeds strictly for every in-stock catalogue item and rejects out-of-stock
    for (const product of SYNTHETIC_CATALOGUE_PRODUCTS) {
      const res = resolveDefaultProductConfiguration(product);
      expect(res.isAvailable).toBe(true);
      expect(res.isPurchasable).toBe(true);
      expect(res.configuration).toMatchObject({
        metal: product.metal,
        purity: product.purity,
      });

      const oosRes = resolveDefaultProductConfiguration({ ...product, inStock: false });
      expect(oosRes.isPurchasable).toBe(false);
      expect(oosRes.configuration).toBeUndefined();
    }

    // 3. /orders reorder works via validated defaults
    await page.goto("/orders");
    const reorderButtons = page.getByRole("button", { name: "Reorder Item" });
    await expect(reorderButtons.first()).toBeEnabled();
    await reorderButtons.first().click();
    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();

    // 4. Compare Drawer Add to Bag works via real pointer interaction (no dispatchEvent workaround)
    await page.goto("/");
    const firstCompareBtn = page.locator('[data-testid^="btn-compare-"]').first();
    await expect(firstCompareBtn).toBeVisible();
    await firstCompareBtn.click();
    await page.getByTestId("compare-open-modal-btn").click();
    await page.getByTestId("compare-modal-add-suggested").click();
    const compareAddButtons = page.locator('[data-testid^="compare-table-add-to-bag-"]');
    await expect(compareAddButtons).toHaveCount(2);
    await compareAddButtons.nth(0).click();
    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
  });

  test("11. Compare Drawer at 375px and 390px supports real pointer interaction without sticky-column overlap", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Explicit mobile viewport sweep");

    for (const width of [375, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/");
      await page.evaluate(() => window.localStorage.removeItem("caratcraft_cart_v1"));

      const firstCompareBtn = page.locator('[data-testid^="btn-compare-"]').first();
      await expect(firstCompareBtn).toBeVisible();
      await firstCompareBtn.click();

      await page.getByTestId("compare-open-modal-btn").click();
      await expect(page.getByTestId("compare-modal")).toBeVisible();
      await page.getByTestId("compare-modal-add-suggested").click();

      const scrollContainer = page.getByTestId("compare-table-scroll-container");
      const canScrollHorizontally = await scrollContainer.evaluate(
        (el) => el.scrollWidth > el.clientWidth
      );
      expect(canScrollHorizontally).toBe(true);

      // Verify real pointer click on both 1st and 2nd compared product Add to Bag buttons
      const addButtons = page.locator('[data-testid^="compare-table-add-to-bag-"]');
      await expect(addButtons).toHaveCount(2);
      await expect(addButtons.nth(0)).toBeEnabled();
      await addButtons.nth(0).click();
      await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
      await page.getByLabel("Close drawer").click();
      await expect(page.getByTestId("mini-cart-drawer")).toHaveCount(0);

      // Scroll horizontally to 2nd column and verify real pointer click succeeds without sticky obstruction
      await scrollContainer.evaluate((el) => {
        el.scrollLeft = el.scrollWidth;
      });
      await expect(addButtons.nth(1)).toBeEnabled();
      await addButtons.nth(1).click();
      await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
      await page.getByLabel("Close drawer").click();
      await expect(page.getByTestId("mini-cart-drawer")).toHaveCount(0);

      await page.getByTestId("compare-modal-clear-all").click();
      await expect(page.getByTestId("compare-modal")).toHaveCount(0);
    }
  });
});
~~~~~~

### `tests/cart-state.spec.ts`

~~~~~~ts
import { test, expect } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";

test.describe("CaratCraft Phase 6.5.4 — Shopping Bag State & Persistence Architecture", () => {
  const sampleRing = SYNTHETIC_CATALOGUE_PRODUCTS[0]; // Noor Celestial Diamond Band (ring)
  const sampleEarring =
    SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.category === "earrings") ||
    SYNTHETIC_CATALOGUE_PRODUCTS[1]; // Non-ring design

  const STORAGE_KEY = "caratcraft_cart_v1";

  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto("/");
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
    }, STORAGE_KEY);
  });

  // Scenario 1: Empty neutral state
  test("1. Cart initializes with neutral state and zero counts", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const state = await page.evaluate(() => {
      const cart = window.__CARATCRAFT_CART__;
      return {
        itemCount: cart?.itemCount,
        uniqueLines: cart?.items.length,
        isHydrated: cart?.isHydrated,
        subtotal: cart?.summary.subtotal,
        finalTotal: cart?.summary.finalTotal,
      };
    });

    expect(state.itemCount).toBe(0);
    expect(state.uniqueLines).toBe(0);
    expect(state.isHydrated).toBe(true);
    expect(state.subtotal).toBe(0);
    expect(state.finalTotal).toBe(0);
  });

  // Scenario 2: Client hydration
  test("2. Client hydration restores stored items and calculates summary", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Seed storage with a valid stored item
    await page.evaluate(
      ({ prod, key }) => {
        const storedEnvelope = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              configuration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "VVS",
                ringSize: 14,
              },
              unitPriceSnapshot: prod.price,
              retailPriceSnapshot: prod.retailPrice,
              quantity: 2,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem(key, JSON.stringify(storedEnvelope));
      },
      { prod: sampleRing, key: STORAGE_KEY }
    );

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    const cart = await page.evaluate(() => {
      const c = window.__CARATCRAFT_CART__;
      return {
        itemCount: c?.itemCount,
        uniqueLineCount: c?.summary.uniqueLineCount,
        totalQuantity: c?.summary.totalQuantity,
        itemsCount: c?.items.length,
      };
    });

    expect(cart.itemCount).toBe(2);
    expect(cart.totalQuantity).toBe(2);
    expect(cart.uniqueLineCount).toBe(1);
    expect(cart.itemsCount).toBe(1);
  });

  // Scenario 3: Add a new product
  test("3. Adding a new product configuration creates CartItem and persists", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = {
      metal: "Yellow Gold" as const,
      purity: "18 KT" as const,
      diamondQuality: "VVS" as const,
      ringSize: 14,
    };

    const res = await page.evaluate(
      ({ prod, cfg }) => {
        return window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 1);
      },
      { prod: sampleRing, cfg: config }
    );

    expect(res?.success).toBe(true);

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    const stored = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    }, STORAGE_KEY);

    expect(stored.schemaVersion).toBe(1);
    expect(stored.items).toHaveLength(1);
    expect(stored.items[0].productId).toBe(sampleRing.id);
    expect(stored.items[0].quantity).toBe(1);
    expect(stored.items[0].configuration.ringSize).toBe(14);
  });

  // Scenario 4: Duplicate configuration merges
  test("4. Adding identical configuration increments quantity instead of adding duplicate line", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = {
      metal: "Yellow Gold" as const,
      purity: "18 KT" as const,
      diamondQuality: "VVS" as const,
      ringSize: 14,
    };

    // Add once
    await page.evaluate(
      ({ prod, cfg }) => {
        window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 1);
      },
      { prod: sampleRing, cfg: config }
    );
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    // Add identical configuration again
    await page.evaluate(
      ({ prod, cfg }) => {
        window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 1);
      },
      { prod: sampleRing, cfg: config }
    );
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    const result = await page.evaluate(() => {
      const c = window.__CARATCRAFT_CART__;
      return {
        lines: c?.items.length,
        itemCount: c?.itemCount,
        quantity: c?.items[0]?.quantity,
      };
    });

    expect(result.lines).toBe(1);
    expect(result.itemCount).toBe(2);
    expect(result.quantity).toBe(2);
  });

  // Scenario 5: Different metal creates separate line
  test("5. Different metal creates a separate line item", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.items.length ?? 0) === 2
    );

    const lines = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items.length
    );
    expect(lines).toBe(2);
  });

  // Scenario 6: Different purity creates separate line
  test("6. Different gold purity creates a separate line item", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Yellow Gold", purity: "14 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.items.length ?? 0) === 2
    );
    const count = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items.length
    );
    expect(count).toBe(2);
  });

  // Scenario 7: Different diamond quality creates separate line
  test("7. Different diamond quality creates a separate line item", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          {
            metal: "Yellow Gold",
            purity: "18 KT",
            diamondQuality: "FG-SI",
            ringSize: 12,
          },
          1
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          {
            metal: "Yellow Gold",
            purity: "18 KT",
            diamondQuality: "VVS",
            ringSize: 12,
          },
          1
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.items.length ?? 0) === 2
    );
    const count = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items.length
    );
    expect(count).toBe(2);
  });

  // Scenario 8: Different ring size creates separate line
  test("8. Different ring size creates a separate line item", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 14 },
          1
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.items.length ?? 0) === 2
    );
    const count = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items.length
    );
    expect(count).toBe(2);
  });

  // Scenario 9: Maximum quantity five
  test("9. Maximum quantity of 5 units is enforced per configuration", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };

    await page.evaluate(
      ({ prod, cfg }) => {
        window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 5);
      },
      { prod: sampleRing, cfg: config }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 5
    );

    const qty = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items[0]?.quantity
    );
    expect(qty).toBe(5);
  });

  // Scenario 10: Sixth-unit addition rejected
  test("10. Attempting to exceed quantity limit of 5 is rejected with error feedback", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };

    await page.evaluate(
      ({ prod, cfg }) => {
        window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 5);
      },
      { prod: sampleRing, cfg: config }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 5
    );

    // Attempt 6th addition
    const result = await page.evaluate(
      ({ prod, cfg }) => {
        return window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 1);
      },
      { prod: sampleRing, cfg: config }
    );

    expect(result?.success).toBe(false);
    expect(result?.error).toContain("Maximum limit of 5 units reached");

    const totalQty = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.itemCount
    );
    expect(totalQty).toBe(5);
  });

  // Scenario 11: Quantity update
  test("11. Updating line quantity updates items and recalculated summary", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };

    const addRes = await page.evaluate(
      ({ prod, cfg }) => {
        return window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 1);
      },
      { prod: sampleRing, cfg: config }
    );

    const lineKey = addRes?.lineItemKey ?? "";

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    // Update to 3
    await page.evaluate((key) => {
      window.__CARATCRAFT_CART__?.updateQuantity(key, 3);
    }, lineKey);

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 3
    );

    const updatedQty = await page.evaluate(
      (key) => window.__CARATCRAFT_CART__?.getCartItem(key)?.quantity,
      lineKey
    );
    expect(updatedQty).toBe(3);
  });

  // Scenario 12: Quantity zero removes line
  test("12. Setting quantity to zero removes the line item completely", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const config = { metal: "Rose Gold" as const, purity: "18 KT" as const, diamondQuality: "FG-SI" as const, ringSize: 12 };

    const addRes = await page.evaluate(
      ({ prod, cfg }) => {
        return window.__CARATCRAFT_CART__?.addToCart(prod, cfg, 2);
      },
      { prod: sampleRing, cfg: config }
    );

    const lineKey = addRes?.lineItemKey ?? "";
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    // Set quantity to 0
    await page.evaluate((key) => {
      window.__CARATCRAFT_CART__?.updateQuantity(key, 0);
    }, lineKey);

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 0
    );

    const lineCount = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items.length
    );
    expect(lineCount).toBe(0);
  });

  // Scenario 13: Manual line removal
  test("13. Manual line removal purges line from state and localStorage", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const addRes = await page.evaluate(
      ({ prod }) => {
        return window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
      },
      { prod: sampleRing }
    );

    const lineKey = addRes?.lineItemKey ?? "";
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    await page.evaluate((key) => {
      window.__CARATCRAFT_CART__?.removeFromCart(key);
    }, lineKey);

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 0
    );

    const stored = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    }, STORAGE_KEY);

    expect(stored.items).toHaveLength(0);
  });

  // Scenario 14: Clear cart
  test("14. Clear cart empties all lines and removes storage envelope", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          2
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    await page.evaluate(() => {
      window.__CARATCRAFT_CART__?.clearCart();
    });

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 0
    );

    const hasStoredKey = await page.evaluate((key) => {
      return window.localStorage.getItem(key) !== null;
    }, STORAGE_KEY);

    expect(hasStoredKey).toBe(false);
  });

  // Scenario 15: Persistence after reload
  test("15. Cart items and quantities persist across full browser reload", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 14 },
          3
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 3
    );

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 3
    );

    const reloaded = await page.evaluate(() => {
      const cart = window.__CARATCRAFT_CART__;
      return {
        itemCount: cart?.itemCount,
        title: cart?.items[0]?.title,
        quantity: cart?.items[0]?.quantity,
        size: cart?.items[0]?.configuration.ringSize,
      };
    });

    expect(reloaded.itemCount).toBe(3);
    expect(reloaded.quantity).toBe(3);
    expect(reloaded.title).toBe(sampleRing.title);
    expect(reloaded.size).toBe(14);
  });

  // Scenario 16: Malformed JSON recovery
  test("16. Malformed JSON in storage is handled gracefully without crashing", async ({
    page,
  }) => {
    await page.goto("/");

    await page.evaluate((key) => {
      window.localStorage.setItem(key, "INVALID_CORRUPTED_JSON_[[{<");
    }, STORAGE_KEY);

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const state = await page.evaluate(() => {
      const c = window.__CARATCRAFT_CART__;
      return {
        itemCount: c?.itemCount,
        itemsLength: c?.items.length,
        isHydrated: c?.isHydrated,
      };
    });

    expect(state.itemCount).toBe(0);
    expect(state.itemsLength).toBe(0);
    expect(state.isHydrated).toBe(true);
  });

  // Scenario 17: Invalid schema recovery
  test("17. Outdated or invalid schema version resets safely without throwing", async ({
    page,
  }) => {
    await page.goto("/");

    await page.evaluate((key) => {
      window.localStorage.setItem(
        key,
        JSON.stringify({
          schemaVersion: 999,
          updatedAt: "2026-01-01",
          items: [{ bogus: "unknown" }],
        })
      );
    }, STORAGE_KEY);

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const state = await page.evaluate(() => {
      const c = window.__CARATCRAFT_CART__;
      return {
        itemCount: c?.itemCount,
        isHydrated: c?.isHydrated,
      };
    });

    expect(state.itemCount).toBe(0);
    expect(state.isHydrated).toBe(true);
  });

  // Scenario 18: Storage unavailable
  test("18. In-memory cart remains functional when localStorage throws", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Mock localStorage to simulate security block
    await page.evaluate(() => {
      window.localStorage.setItem = () => {
        throw new Error("SecurityError: Access is denied");
      };
    });

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    const count = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(count).toBe(1);
  });

  // Scenario 19: QuotaExceededError resilience
  test("19. QuotaExceededError keeps in-memory state operational without crash", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(() => {
      window.localStorage.setItem = () => {
        const err = new Error("QuotaExceededError");
        err.name = "QuotaExceededError";
        throw err;
      };
    });

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          2
        );
      },
      { prod: sampleRing }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    const count = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(count).toBe(2);
  });

  // Scenario 20: Cross-tab addition/update
  test("20. Cross-tab storage event updates in-memory cart state dynamically", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    const initial = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(initial).toBe(0);

    // Dispatch StorageEvent
    await page.evaluate(
      ({ prod, key }) => {
        const envelope = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              configuration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "VVS",
                ringSize: 14,
              },
              unitPriceSnapshot: prod.price,
              retailPriceSnapshot: prod.retailPrice,
              quantity: 2,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        const rawJson = JSON.stringify(envelope);
        window.localStorage.setItem(key, rawJson);

        window.dispatchEvent(
          new StorageEvent("storage", {
            key,
            newValue: rawJson,
            storageArea: window.localStorage,
          })
        );
      },
      { prod: sampleRing, key: STORAGE_KEY }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    const updated = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(updated).toBe(2);
  });

  // Scenario 21: Cross-tab removal
  test("21. Cross-tab removal updates current tab state immediately", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Initial state: 1 item
    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
      },
      { prod: sampleRing }
    );
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    // Simulate key removal in other tab
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
      window.dispatchEvent(
        new StorageEvent("storage", {
          key,
          newValue: null,
          storageArea: window.localStorage,
        })
      );
    }, STORAGE_KEY);

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 0
    );
    const count = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(count).toBe(0);
  });

  // Scenario 22: Cross-tab localStorage.clear()
  test("22. Cross-tab localStorage.clear() resets current tab state", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          2
        );
      },
      { prod: sampleRing }
    );
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 2
    );

    // Dispatch clear event (key === null)
    await page.evaluate(() => {
      window.localStorage.clear();
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: null,
          newValue: null,
          storageArea: window.localStorage,
        })
      );
    });

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 0
    );
    const count = await page.evaluate(() => window.__CARATCRAFT_CART__?.itemCount);
    expect(count).toBe(0);
  });

  // Scenario 23: Canonical price increase detection
  test("23. Canonical price increase is detected and flagged in priceChangeStatus", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Seed storage with artificially lower unitPriceSnapshot
    await page.evaluate(
      ({ prod, key }) => {
        const envelope = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              configuration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "VVS",
                ringSize: 14,
              },
              unitPriceSnapshot: 1000, // Artificially low snapshot
              retailPriceSnapshot: prod.retailPrice,
              quantity: 1,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem(key, JSON.stringify(envelope));
      },
      { prod: sampleRing, key: STORAGE_KEY }
    );

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    const item = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items[0]
    );

    expect(item?.priceChangeStatus).toBe("increased");
    expect(item?.canonicalUnitPrice).toBeGreaterThan(1000);
    const summary = await page.evaluate(() => window.__CARATCRAFT_CART__?.summary);
    expect(summary?.hasPriceChanges).toBe(true);
  });

  // Scenario 24: Canonical price decrease detection
  test("24. Canonical price decrease is detected and flagged in priceChangeStatus", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Seed storage with artificially high unitPriceSnapshot
    await page.evaluate(
      ({ prod, key }) => {
        const envelope = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              lineItemKey: `${prod.id}__yellow-gold__18-kt__vvs__14`,
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              configuration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "VVS",
                ringSize: 14,
              },
              unitPriceSnapshot: 9999999, // Artificially high snapshot
              retailPriceSnapshot: prod.retailPrice,
              quantity: 1,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem(key, JSON.stringify(envelope));
      },
      { prod: sampleRing, key: STORAGE_KEY }
    );

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    const item = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.items[0]
    );

    expect(item?.priceChangeStatus).toBe("decreased");
    expect(item?.canonicalUnitPrice).toBeLessThan(9999999);
    const summary = await page.evaluate(() => window.__CARATCRAFT_CART__?.summary);
    expect(summary?.hasPriceChanges).toBe(true);
  });

  // Scenario 25: Unavailable product excluded from totals
  test("25. Unavailable products are marked and excluded from payable subtotal and GST", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Seed storage with an unavailable/unknown product
    await page.evaluate((key) => {
      const envelope = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            lineItemKey: "prod-retired__gold__18-kt__none__none",
            productId: "prod-retired",
            productSlug: "retired-vintage-ring",
            title: "Retired Vintage Ring",
            category: "rings",
            primaryImage: "/images/placeholder.jpg",
            configuration: {
              metal: "Yellow Gold",
              purity: "18 KT",
            },
            unitPriceSnapshot: 50000,
            retailPriceSnapshot: 60000,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem(key, JSON.stringify(envelope));
    }, STORAGE_KEY);

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 1
    );

    const result = await page.evaluate(() => {
      const c = window.__CARATCRAFT_CART__;
      return {
        item: c?.items[0],
        summary: c?.summary,
      };
    });

    expect(result.item?.isAvailable).toBe(false);
    expect(result.item?.priceChangeStatus).toBe("unavailable");
    expect(result.summary?.hasUnavailableItems).toBe(true);
    // Excluded from payable subtotal and GST
    expect(result.summary?.subtotal).toBe(0);
    expect(result.summary?.simulatedGst).toBe(0);
    expect(result.summary?.finalTotal).toBe(0);
  });

  // Scenario 26: Ring size validation
  test("26. Ring size selection is strictly required for ring categories", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Ring without size -> should reject
    const ringRes = await page.evaluate(
      ({ prod }) => {
        return window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI" }, // Missing ringSize
          1
        );
      },
      { prod: sampleRing }
    );

    expect(ringRes?.success).toBe(false);
    expect(ringRes?.error).toContain("Ring size selection is required");

    // Non-ring (earring, VVS-EF default) without size -> should succeed
    const earringRes = await page.evaluate(
      ({ prod }) => {
        return window.__CARATCRAFT_CART__?.addToCart(
          prod,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" }, // No ringSize needed
          1
        );
      },
      { prod: sampleEarring }
    );

    expect(earringRes?.success).toBe(true);
  });

  // Scenario 27: Simulated GST calculated once
  test("27. Simulated 3% GST is rounded once on aggregate subtotal", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    await page.evaluate(
      ({ prod1, prod2 }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod1,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          1
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod2,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" },
          1
        );
      },
      { prod1: sampleRing, prod2: sampleEarring }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.items.length ?? 0) === 2
    );

    const summary = await page.evaluate(
      () => window.__CARATCRAFT_CART__?.summary
    );

    const expectedGst = Math.round(summary!.subtotal * 0.03);
    expect(summary?.simulatedGst).toBe(expectedGst);
    expect(summary?.finalTotal).toBe(summary!.subtotal + expectedGst);
  });

  // Scenario 28: Header counter reflects total units
  test("28. Header counter reflects total product units rather than unique lines", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Initially zero -> badge not visible
    await expect(page.getByTestId("header-bag-badge")).not.toBeVisible();

    // Add 2 units of ring + 1 unit of earring = 3 total units across 2 lines
    await page.evaluate(
      ({ prod1, prod2 }) => {
        window.__CARATCRAFT_CART__?.addToCart(
          prod1,
          { metal: "Rose Gold", purity: "18 KT", diamondQuality: "FG-SI", ringSize: 12 },
          2
        );
        window.__CARATCRAFT_CART__?.addToCart(
          prod2,
          { metal: "Yellow Gold", purity: "18 KT", diamondQuality: "VVS-EF" },
          1
        );
      },
      { prod1: sampleRing, prod2: sampleEarring }
    );

    await page.waitForFunction(
      () => (window.__CARATCRAFT_CART__?.itemCount ?? 0) === 3
    );

    const badge = page.getByTestId("header-bag-badge");
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText("3");

    const btn = page.getByTestId("btn-bag-entry");
    await expect(btn).toHaveAccessibleName(/Shopping Bag, 3 items/i);
  });

  // Scenario 29: SSR safety
  test("29. Storefront routes render with 200 OK and zero React hydration errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    const routes = ["/", "/catalogue", "/wishlist", "/poc/product", "/design-system"];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    }

    const hydrationErrors = consoleErrors.filter(
      (err) =>
        err.includes("Hydration failed") ||
        err.includes("did not match") ||
        err.includes("hydration mismatch")
    );
    expect(hydrationErrors).toHaveLength(0);
  });
});
~~~~~~

### `tests/wishlist-state.spec.ts`

~~~~~~ts
import { test, expect } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";

test.describe("CaratCraft Phase 6.5.2 — Wishlist State & Storage Architecture", () => {
  const sampleProduct1 = SYNTHETIC_CATALOGUE_PRODUCTS[0]; // prod-r01: Noor Celestial Diamond Band
  const sampleProduct2 = SYNTHETIC_CATALOGUE_PRODUCTS[1]; // prod-r02: Daily Grace Minimalist Band
  const STORAGE_KEY = "caratcraft_wishlist_v1";

  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto("/");
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
    }, STORAGE_KEY);
  });

  // Test 1: Wishlist initializes with neutral state and hydrates from empty storage
  test("1. Wishlist initializes with neutral state and hydrates from empty storage", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    const state = await page.evaluate(() => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      return {
        count: wl?.wishlistCount,
        itemCount: wl?.items.length,
        isHydrated: wl?.isHydrated,
      };
    });

    expect(state.count).toBe(0);
    expect(state.itemCount).toBe(0);
    expect(state.isHydrated).toBe(true);
  });

  // Test 2: Adding a product to wishlist creates valid WishlistItem and persists to localStorage
  test("2. Adding a product creates valid WishlistItem and persists to localStorage", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    const result = await page.evaluate(
      ({ prod, key }) => {
        const wl = window.__CARATCRAFT_WISHLIST__;
        const stored = window.localStorage.getItem(key);
        return {
          isWishlisted: wl?.isWishlisted(prod.id),
          count: wl?.wishlistCount,
          items: wl?.items,
          storedJson: stored ? JSON.parse(stored) : null,
        };
      },
      { prod: sampleProduct1, key: STORAGE_KEY }
    );

    expect(result.isWishlisted).toBe(true);
    expect(result.count).toBe(1);
    expect(result.items?.[0].productId).toBe(sampleProduct1.id);
    expect(result.items?.[0].productSlug).toBe(sampleProduct1.slug);
    expect(result.items?.[0].title).toBe(sampleProduct1.title);
    expect(result.items?.[0].basePrice).toBe(sampleProduct1.price);

    // Verify localStorage envelope schema
    expect(result.storedJson).toBeTruthy();
    expect(result.storedJson.schemaVersion).toBe(1);
    expect(result.storedJson.items).toHaveLength(1);
    expect(result.storedJson.items[0].productId).toBe(sampleProduct1.id);
  });

  // Test 3: Duplicate prevention: adding identical product does not create duplicate entries
  test("3. Duplicate prevention: adding identical product does not create duplicate entries", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Add product once
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod);
    }, sampleProduct1);

    // Add product again
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    const count = await page.evaluate(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount);
    expect(count).toBe(1);

    const storedItems = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw).items : [];
    }, STORAGE_KEY);

    expect(storedItems).toHaveLength(1);
  });

  // Test 4: Preferred configuration: variant configuration snapshot is preserved
  test("4. Preferred configuration: variant snapshot is preserved when provided", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    const config = {
      metal: "Yellow Gold" as const,
      purity: "18 KT" as const,
      diamondQuality: "VVS" as const,
      ringSize: 14,
    };

    await page.evaluate(
      ({ prod, cfg }) => {
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod, cfg);
      },
      { prod: sampleProduct1, cfg: config }
    );

    await page.waitForFunction(() => (window.__CARATCRAFT_WISHLIST__?.items.length ?? 0) > 0);

    const savedConfig = await page.evaluate(() => {
      return window.__CARATCRAFT_WISHLIST__?.items[0].preferredConfiguration;
    });

    expect(savedConfig).toEqual(config);

    // Verify in localStorage
    const storedConfig = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw).items[0].preferredConfiguration : null;
    }, STORAGE_KEY);

    expect(storedConfig).toEqual(config);
  });

  // Test 5: Removing product updates state and storage
  test("5. Removing product updates state and storage", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Add two products
    await page.evaluate(
      ({ p1, p2 }) => {
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(p1);
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(p2);
      },
      { p1: sampleProduct1, p2: sampleProduct2 }
    );

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 2);

    const count = await page.evaluate(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount);
    expect(count).toBe(2);

    // Remove first product
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.removeFromWishlist(prod.id);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    const result = await page.evaluate(
      ({ p1, p2, key }) => {
        const wl = window.__CARATCRAFT_WISHLIST__;
        const stored = window.localStorage.getItem(key);
        return {
          isP1Wishlisted: wl?.isWishlisted(p1.id),
          isP2Wishlisted: wl?.isWishlisted(p2.id),
          count: wl?.wishlistCount,
          storedCount: stored ? JSON.parse(stored).items.length : 0,
        };
      },
      { p1: sampleProduct1, p2: sampleProduct2, key: STORAGE_KEY }
    );

    expect(result.isP1Wishlisted).toBe(false);
    expect(result.isP2Wishlisted).toBe(true);
    expect(result.count).toBe(1);
    expect(result.storedCount).toBe(1);
  });

  // Test 6: Toggle wishlist toggles between added and removed
  test("6. Toggle wishlist adds when absent and removes when present", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Toggle 1: Add
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.toggleWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    let isSaved = await page.evaluate((prod) => {
      return window.__CARATCRAFT_WISHLIST__?.isWishlisted(prod.id);
    }, sampleProduct1);
    expect(isSaved).toBe(true);

    // Toggle 2: Remove
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.toggleWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 0);

    isSaved = await page.evaluate((prod) => {
      return window.__CARATCRAFT_WISHLIST__?.isWishlisted(prod.id);
    }, sampleProduct1);
    expect(isSaved).toBe(false);
  });

  // Test 7: Persistence across page reload: saved items hydrate correctly
  test("7. Persistence across page reload: saved items hydrate correctly", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Add product
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    // Reload page
    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    const reloadedState = await page.evaluate((prod) => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      return {
        isWishlisted: wl?.isWishlisted(prod.id),
        count: wl?.wishlistCount,
        title: wl?.items[0]?.title,
      };
    }, sampleProduct1);

    expect(reloadedState.isWishlisted).toBe(true);
    expect(reloadedState.count).toBe(1);
    expect(reloadedState.title).toBe(sampleProduct1.title);
  });

  // Test 8: Malformed JSON in storage is handled gracefully without crashing
  test("8. Malformed JSON in storage is handled gracefully without crashing", async ({
    page,
  }) => {
    await page.goto("/");

    // Inject malformed JSON
    await page.evaluate((key) => {
      window.localStorage.setItem(key, "INVALID_CORRUPTED_JSON_{{[}");
    }, STORAGE_KEY);

    // Reload page
    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    const state = await page.evaluate(() => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      return {
        count: wl?.wishlistCount,
        items: wl?.items,
        isHydrated: wl?.isHydrated,
      };
    });

    expect(state.count).toBe(0);
    expect(state.items).toHaveLength(0);
    expect(state.isHydrated).toBe(true);
  });

  // Test 9: Outdated or invalid schema version in storage resets safely
  test("9. Outdated or invalid schema version in storage resets safely", async ({
    page,
  }) => {
    await page.goto("/");

    // Inject invalid schema version (e.g. version 999 with malformed items)
    await page.evaluate((key) => {
      window.localStorage.setItem(
        key,
        JSON.stringify({
          schemaVersion: 999,
          updatedAt: "2026-01-01",
          items: [{ bogus: "data" }],
        })
      );
    }, STORAGE_KEY);

    await page.reload();
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    const state = await page.evaluate(() => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      return {
        count: wl?.wishlistCount,
        isHydrated: wl?.isHydrated,
      };
    });

    expect(state.count).toBe(0);
    expect(state.isHydrated).toBe(true);
  });

  // Test 10: Storage unavailable (QuotaExceededError) keeps in-memory state functional
  test("10. Storage unavailable (QuotaExceededError) keeps in-memory state functional", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Mock localStorage.setItem to simulate QuotaExceededError
    await page.evaluate(() => {
      window.localStorage.setItem = () => {
        const error = new Error("QuotaExceededError: DomException");
        error.name = "QuotaExceededError";
        throw error;
      };
    });

    // Add to wishlist should not crash and should update in-memory state
    await page.evaluate((prod) => {
      window.__CARATCRAFT_WISHLIST__?.addToWishlist(prod);
    }, sampleProduct1);

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    const state = await page.evaluate((prod) => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      return {
        isWishlisted: wl?.isWishlisted(prod.id),
        count: wl?.wishlistCount,
      };
    }, sampleProduct1);

    expect(state.isWishlisted).toBe(true);
    expect(state.count).toBe(1);
  });

  // Test 11: Cross-tab synchronisation updates state via storage event
  test("11. Cross-tab synchronisation updates state via storage event", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Initial count is 0
    const initialCount = await page.evaluate(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount);
    expect(initialCount).toBe(0);

    // Simulate cross-tab storage change
    await page.evaluate(
      ({ prod, key }) => {
        const schema = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              basePrice: prod.price,
              retailPrice: prod.retailPrice,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        const rawJson = JSON.stringify(schema);
        window.localStorage.setItem(key, rawJson);

        // Dispatch synthetic StorageEvent
        window.dispatchEvent(
          new StorageEvent("storage", {
            key,
            newValue: rawJson,
            storageArea: window.localStorage,
          })
        );
      },
      { prod: sampleProduct1, key: STORAGE_KEY }
    );

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 1);

    const updatedCount = await page.evaluate(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount);
    expect(updatedCount).toBe(1);

    const isSaved = await page.evaluate((prod) => {
      return window.__CARATCRAFT_WISHLIST__?.isWishlisted(prod.id);
    }, sampleProduct1);
    expect(isSaved).toBe(true);
  });

  // Test 12: Clear wishlist removes all items from in-memory state and storage
  test("12. Clear wishlist removes all items from in-memory state and storage", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);

    // Add products
    await page.evaluate(
      ({ p1, p2 }) => {
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(p1);
        window.__CARATCRAFT_WISHLIST__?.addToWishlist(p2);
      },
      { p1: sampleProduct1, p2: sampleProduct2 }
    );

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 2);

    // Clear
    await page.evaluate(() => {
      window.__CARATCRAFT_WISHLIST__?.clearWishlist();
    });

    await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.wishlistCount === 0);

    const result = await page.evaluate((key) => {
      const wl = window.__CARATCRAFT_WISHLIST__;
      const stored = window.localStorage.getItem(key);
      return {
        count: wl?.wishlistCount,
        hasStorage: stored !== null,
      };
    }, STORAGE_KEY);

    expect(result.count).toBe(0);
    expect(result.hasStorage).toBe(false);
  });

  // Test 13: SSR safety: routes render with 200 OK and no hydration mismatch warnings
  test("13. SSR safety: routes render with 200 OK and no hydration errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    const routes = ["/", "/catalogue", "/poc/product", "/design-system"];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await page.waitForFunction(() => window.__CARATCRAFT_WISHLIST__?.isHydrated);
    }

    // Ensure no React hydration mismatch error logged
    const hydrationErrors = consoleErrors.filter(
      (err) =>
        err.includes("Hydration failed") ||
        err.includes("did not match") ||
        err.includes("hydration mismatch")
    );
    expect(hydrationErrors).toHaveLength(0);
  });
});
~~~~~~

### `tests/product-detail.spec.ts`

~~~~~~ts
import { test, expect, withBase } from "./test-base";

test.describe("CaratCraft Phase 6.4 — Premium Product Detail Page (PDP)", () => {
  const FLAGSHIP_SLUG = "noor-celestial-diamond-band";
  const EARRINGS_SLUG = "noor-cascade-diamond-earrings";

  // Test 1: Dynamic PDP route renders with 200 OK and luxury title
  test("1. Dynamic PDP route renders with 200 OK and luxury title", async ({ page }) => {
    const response = await page.goto(`/product/${FLAGSHIP_SLUG}`);
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Noor Celestial Diamond Band — Jawed Jewellers/i);
    await expect(page.getByTestId("pdp-master-layout")).toBeVisible();
    await expect(page.getByTestId("pdp-breadcrumbs")).toBeVisible();
  });

  // Test 2: Product title, SKU, and ratings are displayed prominently with clear demo disclosures
  test("2. Product title, SKU, and ratings are displayed prominently", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await expect(page.getByTestId("pdp-product-title")).toHaveText("Noor Celestial Diamond Band");
    await expect(page.getByTestId("pdp-sku-badge")).toContainText("JJ-RG-101");
    await expect(page.getByTestId("pdp-rating-badge")).toBeVisible();
    await expect(page.getByTestId("pdp-rating-disclosure-label")).toHaveText("Demo rating");
    await expect(page.getByTestId("pdp-review-count-label")).toContainText("sample reviews");
    await expect(page.getByTestId("pdp-header-stock-label")).toContainText("Demo stock");
    await expect(page.getByTestId("pdp-merchandising-badge")).toHaveText("Bestseller");
  });

  // Test 3: Invalid product slug shows not-found state
  test("3. Invalid product slug shows not-found state with recovery links", async ({ page }) => {
    await page.goto("/product/non-existent-jewellery-piece");

    await expect(page.getByTestId("pdp-not-found-container")).toBeVisible();
    await expect(page.getByTestId("pdp-not-found-title")).toHaveText("Jewellery Design Not Found");
    await expect(page.getByTestId("back-to-catalogue-link")).toHaveAttribute(
      "href",
      withBase("/catalogue")
    );
  });

  // Test 4: Product gallery renders
  test("4. Product gallery renders with 1:1 square aspect ratio and counter", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const gallery = page.getByTestId("pdp-gallery-section");
    await expect(gallery).toBeVisible();
    await expect(page.getByTestId("pdp-main-image")).toBeVisible();
    await expect(page.getByTestId("pdp-gallery-counter")).toHaveText(/1\/\d+/);
  });

  // Test 5: Thumbnail selection
  test("5. Thumbnail selection updates main image and active indicator", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const thumb1 = page.getByTestId("gallery-thumb-1");
    await expect(thumb1).toBeVisible();
    await thumb1.click();

    await expect(page.getByTestId("pdp-gallery-counter")).toHaveText(/2\/\d+/);
    await expect(page.getByTestId("pdp-active-angle-badge")).toHaveText("Profile Angle");
  });

  // Test 6: Image viewer opens and closes
  test("6. Enlarged image viewer modal opens and closes via close button and Escape", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const zoomBtn = page.getByTestId("gallery-zoom-button");
    await zoomBtn.click();

    const zoomModal = page.getByTestId("gallery-zoom-modal");
    await expect(zoomModal).toBeVisible();
    const enlarged = page.getByTestId("enlarged-image");
    await expect(enlarged).toBeVisible();

    // Switch magnification levels (3x macro -> 1x fit) and step to next angle
    await page.getByTestId("zoom-level-3").click();
    await expect(enlarged).toHaveAttribute("alt", /3x Stone-Setting View/i);
    await page.getByTestId("zoom-level-1").click();
    await expect(enlarged).toHaveAttribute("alt", /1x Stone-Setting View/i);
    await page.getByTestId("zoom-next-button").click();
    await expect(zoomModal).toContainText("2 of ");

    // Close via close button
    const closeBtn = page.getByTestId("zoom-close-button");
    await closeBtn.click();
    await expect(zoomModal).not.toBeVisible();

    // Reopen and close via Escape key
    await zoomBtn.click();
    await expect(zoomModal).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(zoomModal).not.toBeVisible();
  });

  // Test 7: Gallery keyboard controls
  test("7. Gallery keyboard controls allow cycling through slides with arrow keys", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const viewport = page.getByTestId("pdp-main-image-viewport");
    await viewport.focus();

    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("pdp-gallery-counter")).toHaveText(/2\/\d+/);

    await page.keyboard.press("ArrowLeft");
    await expect(page.getByTestId("pdp-gallery-counter")).toHaveText(/1\/\d+/);
  });

  // Test 8: Metal selection
  test("8. Metal selection updates active swatch and URL query parameters", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const roseGoldSwatch = page.getByTestId("metal-swatch-rose-gold");
    await roseGoldSwatch.click();

    await expect(page.getByTestId("selected-metal-name")).toHaveText("Rose Gold");
    await expect(page).toHaveURL(/metal=rose-gold/);
  });

  // Test 9: Purity selection
  test("9. Purity selection updates pricing and specifications", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const initialPriceText = await page.getByTestId("pdp-selling-price").innerText();

    const purity14k = page.getByTestId("purity-option-14kt");
    await purity14k.click();

    await expect(page.getByTestId("selected-purity-name")).toContainText("14 KT");
    await expect(page).toHaveURL(/purity=14kt/);

    const updatedPriceText = await page.getByTestId("pdp-selling-price").innerText();
    expect(updatedPriceText).not.toEqual(initialPriceText);
  });

  // Test 10: Diamond quality selection where applicable
  test("10. Diamond quality selection updates quality label and URL param", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const vvsOption = page.getByTestId("diamond-quality-vvs");
    await expect(vvsOption).toBeVisible();
    await vvsOption.click();

    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS");
    await expect(page).toHaveURL(/diamond=vvs/);
  });

  // Test 11: Invalid variant combinations are blocked or handled cleanly
  test("11. Unsupported variant combinations are visibly disabled", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    // If a purity is not supported for a given metal, it is marked disabled
    const purityOptions = page.getByTestId("pdp-purity-selector").locator("button");
    const count = await purityOptions.count();
    expect(count).toBeGreaterThan(0);

    // Unsupported URL combination shows alert, neutral unavailable price, and disabled Add to Bag
    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=rose-gold&purity=18kt&diamond=vvs`);
    await expect(page.getByTestId("unsupported-variant-alert")).toBeVisible();
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Configuration Unavailable");
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
    await expect(page.getByTestId("sticky-add-to-bag-button")).toBeDisabled();
  });

  // Test 12: Variant price updates
  test("12. Variant price recalculates dynamically in INR", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const price = page.getByTestId("pdp-selling-price");
    await expect(price).toContainText("₹");

    // Switching to 14KT should decrease price
    await page.getByTestId("purity-option-14kt").click();
    await expect(price).toContainText("₹");
  });

  // Test 13: Ring-size selection
  test("13. Ring size selection updates size label with mm measurements", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const size14 = page.getByTestId("ring-size-pill-14");
    await size14.click();

    const label = page.getByTestId("selected-ring-size-label");
    await expect(label).toContainText("Size 14");
    await expect(label).toContainText("54 mm circ.");
    await expect(page).toHaveURL(/size=14/);
  });

  // Test 14: Add to Bag with valid ring size adds to bag and opens mini-cart drawer
  test("14. Add to Bag with valid ring size adds to bag and opens mini-cart drawer", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    // Click Add to Bag
    const addBtn = page.getByTestId("pdp-add-to-bag-button");
    await addBtn.click();

    // In Phase 6.5.5, adding configured piece opens shared mini-cart drawer
    const miniCart = page.getByTestId("mini-cart-drawer");
    await expect(miniCart).toBeVisible();
    await page.getByTestId("btn-drawer-close").click();
    await expect(miniCart).not.toBeVisible();
  });

  // Test 15: Ring-size guide modal
  test("15. Ring size guide modal opens, displays sizing tutorial, and closes", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const guideTrigger = page.getByTestId("ring-size-guide-trigger");
    await guideTrigger.click();

    const guideModal = page.getByTestId("ring-size-guide-modal");
    await expect(guideModal).toBeVisible();
    await expect(page.getByTestId("ring-size-guide-title")).toBeVisible();

    const closeBtn = page.getByTestId("size-guide-close-button");
    await closeBtn.click();
    await expect(guideModal).not.toBeVisible();
  });

  // Test 16: Diameter and circumference values match reconciled standard
  test("16. Size guide table displays both Inner Circumference and Inner Diameter", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await page.getByTestId("ring-size-guide-trigger").click();
    const table = page.getByTestId("ring-size-table");
    await expect(table).toBeVisible();

    // Verify Size 12 entry
    await expect(table).toContainText("51.8 mm");
    await expect(table).toContainText("16.5 mm");

    // Close
    await page.keyboard.press("Escape");
  });

  // Test 17: Product-specific configuration (Earrings has NO ring-size selector)
  test("17. Non-ring products (earrings) do not display ring size selector", async ({ page }) => {
    await page.goto(`/product/${EARRINGS_SLUG}`);

    await expect(page.getByTestId("pdp-product-title")).toHaveText("Noor Cascade Diamond Earrings");
    await expect(page.getByTestId("pdp-ring-size-selector")).not.toBeVisible();
    await expect(page.getByTestId("pdp-metal-selector")).toBeVisible();
  });

  // Test 18: Price breakdown
  test("18. Transparent price breakup displays itemized Gold, Diamond, Making, and GST", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    // Click price breakup button
    const breakupBtn = page.getByTestId("price-breakup-button");
    await breakupBtn.click();

    const table = page.getByTestId("price-breakdown-table");
    await expect(table).toBeVisible();
    await expect(table).toContainText("Precious Metal");
    await expect(table).toContainText("Making Charges");
    await expect(table).toContainText("Simulated 3% GST");
  });

  // Test 19: Synthetic pricing disclosure
  test("19. Mandatory synthetic pricing disclosure notice is prominently displayed", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const disclosure = page.getByTestId("pdp-pricing-disclosure");
    await expect(disclosure).toBeVisible();
    await expect(disclosure).toContainText(
      "Illustrative demonstration pricing and simulated GST calculation only."
    );
    await expect(disclosure).toContainText("No statutory tax compliance claimed.");
  });

  // Test 20: PIN-code validation
  test("20. Indian PIN code checker validates 6-digit format and rejects invalid inputs", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const input = page.getByTestId("pincode-input");
    const checkBtn = page.getByTestId("pincode-check-button");

    // Invalid PIN (less than 6 digits)
    await input.fill("123");
    await checkBtn.click();
    await expect(page.getByTestId("pincode-error-message")).toBeVisible();

    // Valid PIN (6 digits)
    await input.fill("110001");
    await checkBtn.click();
    await expect(page.getByTestId("pincode-result-box")).toBeVisible();
    await expect(page.getByTestId("delivery-date-text")).toContainText("Express Delivery");
  });

  // Test 21: Delivery simulation disclosure
  test("21. Delivery simulation disclosure notice is displayed", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const notice = page.getByTestId("delivery-simulation-notice");
    await expect(notice).toBeVisible();
    await expect(notice).toContainText("Demonstration estimate only. No live courier or inventory service is connected.");
  });

  // Test 22: Product specifications
  test("22. Technical product specifications table renders with materials and craftsmanship note", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const specsSection = page.locator("[data-testid='pdp-specifications-section']:visible");
    await expect(specsSection).toBeVisible();
    const craftNote = page.locator("[data-testid='craftsmanship-standards-note']:visible");
    await expect(craftNote).toBeVisible();
    await expect(craftNote).toContainText("Bureau of Indian Standards (BIS)");

    // Also verify non-ring gemstone product specifications
    await page.goto("/product/rani-sahiba-emerald-choker");
    const chokerSpecs = page.locator("[data-testid='pdp-specifications-section']:visible");
    await expect(chokerSpecs).toContainText("Emerald-tone gemstone · Fictional demonstration specification");
  });

  // Test 23: Add to Bag opens mini-cart drawer with configured product
  test("23. Add to Bag opens mini-cart drawer with configured product", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await page.getByTestId("pdp-add-to-bag-button").click();
    const miniCart = page.getByTestId("mini-cart-drawer");
    await expect(miniCart).toBeVisible();

    const closeBtn = page.getByLabel("Close drawer");
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await expect(miniCart).not.toBeVisible();
  });

  // Test 24: Wishlist demonstration feedback
  test("24. Wishlist toggle opens demonstration feedback modal", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await page.getByTestId("pdp-wishlist-button").click();
    const modal = page.getByTestId("pdp-demo-feedback-modal");
    await expect(modal).toBeVisible();
    await expect(page.getByTestId("demo-feedback-title")).toHaveText("Saved to Demonstration Wishlist");

    await page.getByTestId("feedback-modal-close-button").click();
  });

  // Test 25: Related product navigation
  test("25. Related products section displays recommendations linking to valid PDPs", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const related = page.getByTestId("pdp-related-products-section");
    await expect(related).toBeVisible();

    const firstCard = page.getByTestId("related-products-grid").locator("article").first();
    await expect(firstCard).toBeVisible();
  });

  // Test 26: URL variant synchronisation
  test("26. Active variant selections update URL query parameters seamlessly", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await page.getByTestId("metal-swatch-rose-gold").click();
    await page.getByTestId("purity-option-14kt").click();

    await expect(page).toHaveURL(/metal=rose-gold/);
    await expect(page).toHaveURL(/purity=14kt/);
  });

  // Test 27: Refresh preserves supported variant state
  test("27. Page reload restores variant state from URL query parameters", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=rose-gold&purity=14kt&size=14`);

    await expect(page.getByTestId("selected-metal-name")).toHaveText("Rose Gold");
    await expect(page.getByTestId("selected-purity-name")).toContainText("14 KT");
    await expect(page.getByTestId("selected-ring-size-label")).toContainText("Size 14");

    // Reload
    await page.reload();

    await expect(page.getByTestId("selected-metal-name")).toHaveText("Rose Gold");
    await expect(page.getByTestId("selected-purity-name")).toContainText("14 KT");
    await expect(page.getByTestId("selected-ring-size-label")).toContainText("Size 14");
  });

  // Test 28: Browser back/forward navigation
  test("28. Browser back and forward traversal navigates across variant history", async ({ page }) => {
    // Navigate to initial variant state
    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=rose-gold`);
    await expect(page.getByTestId("selected-metal-name")).toHaveText("Rose Gold");

    // Navigate to second variant state
    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=white-gold`);
    await expect(page.getByTestId("selected-metal-name")).toHaveText("White Gold");

    // Go back
    await page.goBack();
    await expect(page).toHaveURL(/metal=rose-gold/);
    await expect(page.getByTestId("selected-metal-name")).toHaveText("Rose Gold");

    // Go forward
    await page.goForward();
    await expect(page).toHaveURL(/metal=white-gold/);
    await expect(page.getByTestId("selected-metal-name")).toHaveText("White Gold");
  });

  // Test 29: Mobile sticky purchase bar
  test("29. Mobile sticky purchase bar is visible on mobile viewports", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const stickyBar = page.getByTestId("pdp-sticky-mobile-bar");
    await expect(stickyBar).toBeVisible();
    await expect(page.getByTestId("sticky-mobile-price")).toBeVisible();
    await expect(page.getByTestId("sticky-add-to-bag-button")).toBeVisible();
  });

  // Test 30: Four-viewport zero horizontal overflow & desktop 67/33 layout verification
  test("30. Four standard viewports render with zero horizontal overflow", async ({ page, isMobile }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1280, height: 720 },
      { width: 390, height: 844 },
      { width: 375, height: 812 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto(`/product/${FLAGSHIP_SLUG}`);

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);

      expect(
        scrollWidth,
        `Horizontal overflow detected at viewport ${vp.width}x${vp.height} (scrollWidth: ${scrollWidth}, clientWidth: ${clientWidth})`
      ).toBeLessThanOrEqual(clientWidth + 1); // 1px rounding tolerance

      // On desktop viewports (1440x900 and 1280x720), verify asymmetric 67/33 layout
      if (vp.width >= 1024 && !isMobile) {
        const mediaCol = page.getByTestId("pdp-media-column");
        const configCol = page.getByTestId("pdp-configuration-column");
        const mediaBox = await mediaCol.boundingBox();
        const configBox = await configCol.boundingBox();

        expect(mediaBox).toBeTruthy();
        expect(configBox).toBeTruthy();

        if (mediaBox && configBox) {
          const totalWidth = mediaBox.width + configBox.width;
          const mediaRatio = mediaBox.width / totalWidth;
          const configRatio = configBox.width / totalWidth;

          // Asymmetric ratio should be approximately 67% media (0.64-0.70) and 33% config (0.30-0.36)
          expect(mediaRatio).toBeGreaterThan(0.63);
          expect(mediaRatio).toBeLessThan(0.70);
          expect(configRatio).toBeGreaterThan(0.30);
          expect(configRatio).toBeLessThan(0.37);
        }
      }
    }
  });
});
~~~~~~

### `tests/catalogue.spec.ts`

~~~~~~ts
import { test, expect, BASE_PATH, withBase } from "./test-base";

test.describe("CaratCraft Phase 6.3 — Catalogue & Product Listing Page (PLP)", () => {
  // Test 1: Catalogue route renders
  test("1. Catalogue route renders with 200 OK and luxury title", async ({ page }) => {
    const response = await page.goto("/catalogue");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Jawed Jewellers/i);
    await expect(page.getByTestId("catalogue-page")).toBeVisible();
    await expect(page.getByTestId("catalogue-header")).toBeVisible();
  });

  // Test 2: Category heading and breadcrumb
  test("2. Category route renders specific H1 heading and semantic breadcrumbs", async ({ page }) => {
    await page.goto("/catalogue/rings");

    // Semantic breadcrumb
    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      new RegExp(`^${BASE_PATH}/?$`)
    );
    await expect(breadcrumb.getByRole("link", { name: "Jewellery" })).toHaveAttribute(
      "href",
      withBase("/catalogue")
    );
    await expect(breadcrumb.getByText("Rings", { exact: true })).toBeVisible();

    // H1 Heading
    await expect(page.getByTestId("catalogue-heading")).toHaveText("Rings");
    await expect(page.getByTestId("design-counter")).toContainText("Designs");
  });

  // Test 3: Product grid renders with cards
  test("3. Product grid renders initial batch of product cards with dual pricing and specs", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const grid = page.getByTestId("product-grid");
    await expect(grid).toBeVisible();

    // Product cards present
    const cards = grid.locator("article");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    // Verify first card structure
    const firstCard = cards.first();
    await expect(firstCard.locator("img")).toBeVisible();
    await expect(firstCard.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(firstCard.locator("[data-testid^='product-price-']")).toBeVisible();
  });

  // Test 4: Product count is correct
  test("4. Design counter accurately reflects catalogue dataset size", async ({ page }) => {
    await page.goto("/catalogue/rings");

    const counterText = await page.getByTestId("design-counter").textContent();
    // In our synthetic dataset, there are 16 rings
    expect(counterText).toContain("16 Designs");
  });

  // Test 5: Each P0 filter works on desktop
  test("5. Each P0 filter functions correctly (Price, Metal, Purity, Occasion, Ring Size)", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    // 1. Price filter: Under ₹15,000 (Daily Grace Minimalist Band)
    const priceUnder15k = page.getByTestId("filter-checkbox-price-under-15000");
    await priceUnder15k.click();
    await expect(page.getByTestId("filter-chip-price-under-15000")).toBeVisible();
    await expect(page.getByTestId("design-counter")).toContainText("1 Design");

    // Clear price filter
    await page.getByTestId("remove-chip-price-under-15000").click();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");

    // 2. Metal filter: Platinum
    await page.getByTestId("accordion-trigger-metal").click();
    await page.getByTestId("filter-checkbox-metal-Platinum").click();
    await expect(page.getByTestId("filter-chip-metal-Platinum")).toBeVisible();
    // 2 platinum rings in dataset
    await expect(page.getByTestId("design-counter")).toContainText("2 Designs");

    // 3. Purity filter: 18 KT
    await page.getByTestId("accordion-trigger-purity").click();
    await page.getByTestId("filter-checkbox-purity-18 KT").click();
    await expect(page.getByTestId("filter-chip-purity-18 KT")).toBeVisible();

    // 4. Occasion filter: Bridal & Wedding
    await page.getByTestId("accordion-trigger-occasion").click();
    await page.getByTestId("filter-checkbox-occasion-Bridal & Wedding").click();
    await expect(page.getByTestId("filter-chip-occasion-Bridal & Wedding")).toBeVisible();

    // Clear all
    await page.getByTestId("clear-all-filters").click();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");

    // 5. Ring Size filter: Size 8
    await page.getByTestId("accordion-trigger-ringSize").click();
    await page.getByTestId("filter-checkbox-ringSize-8").click();
    await expect(page.getByTestId("filter-chip-ringSize-8")).toBeVisible();
    // 2 rings support size 8
    await expect(page.getByTestId("design-counter")).toContainText("2 Designs");
  });

  // Test 6: P1 filters work where implemented (Gemstone, Style, Weight, Collection)
  test("6. P1 filters function correctly (Gemstone, Style, Weight, Collection)", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    // Gemstone: Ruby
    await page.getByTestId("accordion-trigger-gemstone").click();
    await page.getByTestId("filter-checkbox-gemstone-Ruby").click();
    await expect(page.getByTestId("filter-chip-gemstone-Ruby")).toBeVisible();
    await expect(page.getByTestId("design-counter")).toContainText("3 Designs");

    // Style: Solitaire
    await page.getByTestId("accordion-trigger-style").click();
    await page.getByTestId("filter-checkbox-style-Solitaire").click();
    // Zero ruby solitaires in dataset
    await expect(page.getByTestId("catalogue-empty-state")).toBeVisible();

    // Reset via empty state button
    await page.getByTestId("reset-filters-button").click();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");

    // Collection: Noor
    await page.getByTestId("accordion-trigger-collection").click();
    await page.getByTestId("filter-checkbox-collection-Noor").click();
    await expect(page.getByTestId("filter-chip-collection-Noor")).toBeVisible();
    await expect(page.getByTestId("design-counter")).toContainText("4 Designs");
  });

  // Test 7: OR logic within a facet
  test("7. OR logic applies within the same multi-select facet (e.g. Platinum OR Rose Gold)", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    await page.getByTestId("accordion-trigger-metal").click();

    // Select Platinum (2 designs)
    await page.getByTestId("filter-checkbox-metal-Platinum").click();
    await expect(page.getByTestId("design-counter")).toContainText("2 Designs");

    // Select Rose Gold (4 designs) -> Total should be 2 + 4 = 6 designs
    await page.getByTestId("filter-checkbox-metal-Rose Gold").click();
    await expect(page.getByTestId("design-counter")).toContainText("6 Designs");

    // Deselect Platinum -> Drops to 4 designs
    await page.getByTestId("filter-checkbox-metal-Platinum").click();
    await expect(page.getByTestId("design-counter")).toContainText("4 Designs");
  });

  // Test 8: AND logic across different facets
  test("8. AND logic applies across different facets (e.g. Diamond AND 18 KT)", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    // Gemstone: Diamond (9 diamond rings in dataset)
    await page.getByTestId("accordion-trigger-gemstone").click();
    await page.getByTestId("filter-checkbox-gemstone-Diamond").click();
    await expect(page.getByTestId("design-counter")).toContainText("9 Designs");

    // Purity: 18 KT (subset of diamond rings with 18 KT: 6 designs)
    await page.getByTestId("accordion-trigger-purity").click();
    await page.getByTestId("filter-checkbox-purity-18 KT").click();
    await expect(page.getByTestId("design-counter")).toContainText("6 Designs");

    // Metal: Platinum (subset of 18KT diamond rings in Platinum: 2 designs)
    await page.getByTestId("accordion-trigger-metal").click();
    await page.getByTestId("filter-checkbox-metal-Platinum").click();
    await expect(page.getByTestId("design-counter")).toContainText("2 Designs");
  });

  // Test 9: Price range filtering works
  test("9. Price range filtering segments products correctly", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    // Price bracket ₹30,001 - ₹50,000
    await page.getByTestId("filter-checkbox-price-30001-50000").click();
    await expect(page.getByTestId("filter-chip-price-30001-50000")).toBeVisible();

    // All displayed cards must be within ₹30,001 and ₹50,000
    const cards = page.getByTestId("product-grid").locator("article");
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const priceText = await cards.nth(i).locator("[data-testid^='product-price-']").textContent();
      // Remove symbols and parse
      const price = parseInt(priceText?.replace(/[^\d]/g, "") || "0", 10);
      expect(price).toBeGreaterThanOrEqual(30001);
      expect(price).toBeLessThanOrEqual(50000);
    }
  });

  // Test 10: Individual filter removal via chips
  test("10. Dismissing individual filter chip removes only that filter", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    // Add two filters
    await page.getByTestId("filter-checkbox-price-under-15000").click();
    await page.getByTestId("accordion-trigger-metal").click();
    await page.getByTestId("filter-checkbox-metal-Yellow Gold").click();

    await expect(page.getByTestId("filter-chip-price-under-15000")).toBeVisible();
    await expect(page.getByTestId("filter-chip-metal-Yellow Gold")).toBeVisible();

    // Dismiss only the price chip
    await page.getByTestId("remove-chip-price-under-15000").click();

    // Metal chip remains active
    await expect(page.getByTestId("filter-chip-price-under-15000")).not.toBeVisible();
    await expect(page.getByTestId("filter-chip-metal-Yellow Gold")).toBeVisible();

    // URL reflects only metal
    expect(page.url()).toContain("metal=Yellow+Gold");
    expect(page.url()).not.toContain("price=");
  });

  // Test 11: Clear-all functionality
  test("11. Clear All purges all active facet filters but preserves category", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop sidebar testing");
    await page.goto("/catalogue/rings");

    await page.getByTestId("filter-checkbox-price-under-15000").click();
    await page.getByTestId("accordion-trigger-metal").click();
    await page.getByTestId("filter-checkbox-metal-Yellow Gold").click();

    await expect(page.getByTestId("clear-all-filters")).toBeVisible();
    await page.getByTestId("clear-all-filters").click();

    // All chips gone
    await expect(page.getByTestId("active-filter-chips")).not.toBeVisible();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");
  });

  // Test 12: All supported sorting options
  test("12. All 6 sorting criteria order products correctly", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop sorting dropdown");
    await page.goto("/catalogue/rings");

    // 1. Sort: Price Low to High
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-price_asc").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Price: Low to High");

    const firstPriceText = await page
      .getByTestId("product-grid")
      .locator("article")
      .first()
      .locator("[data-testid^='product-price-']")
      .textContent();
    const secondPriceText = await page
      .getByTestId("product-grid")
      .locator("article")
      .nth(1)
      .locator("[data-testid^='product-price-']")
      .textContent();

    const p1 = parseInt(firstPriceText?.replace(/[^\d]/g, "") || "0", 10);
    const p2 = parseInt(secondPriceText?.replace(/[^\d]/g, "") || "0", 10);
    expect(p1).toBeLessThanOrEqual(p2);

    // 2. Sort: Price High to Low
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-price_desc").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Price: High to Low");

    const highP1Text = await page
      .getByTestId("product-grid")
      .locator("article")
      .first()
      .locator("[data-testid^='product-price-']")
      .textContent();
    const highP2Text = await page
      .getByTestId("product-grid")
      .locator("article")
      .nth(1)
      .locator("[data-testid^='product-price-']")
      .textContent();

    const hp1 = parseInt(highP1Text?.replace(/[^\d]/g, "") || "0", 10);
    const hp2 = parseInt(highP2Text?.replace(/[^\d]/g, "") || "0", 10);
    expect(hp1).toBeGreaterThanOrEqual(hp2);

    // 3. Sort: Highest Discount
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-discount").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Highest Discount");

    // 4. Sort: Customer Rating
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-rating").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Customer Rating");

    // 5. Sort: Latest Creations
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-latest").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Latest Creations");

    // 6. Sort: Featured
    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-featured").click();
    await expect(page.getByTestId("sort-trigger")).toContainText("Featured");
  });

  // Test 13: URL query parameter updates
  test("13. Filter and sort actions serialize cleanly into URL search parameters", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop URL serialization testing");
    await page.goto("/catalogue/rings");

    await page.getByTestId("filter-checkbox-price-under-15000").click();
    await expect(page).toHaveURL(/price=under-15000/);

    await page.getByTestId("sort-trigger").click();
    await page.getByTestId("sort-option-price_asc").click();
    await expect(page).toHaveURL(/sort=price_asc/);
    await expect(page).toHaveURL(/price=under-15000/);
  });

  // Test 14: Refresh preserves state
  test("14. Refreshing the browser preserves active filters and sort order", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop reload testing");
    await page.goto("/catalogue/rings?price=under-15000&sort=price_asc");

    await expect(page.getByTestId("filter-chip-price-under-15000")).toBeVisible();
    await expect(page.getByTestId("sort-trigger")).toContainText("Price: Low to High");

    // Reload
    await page.reload();

    await expect(page.getByTestId("filter-chip-price-under-15000")).toBeVisible();
    await expect(page.getByTestId("sort-trigger")).toContainText("Price: Low to High");
    await expect(page.getByTestId("design-counter")).toContainText("1 Design");
  });

  // Test 15: Browser back/forward works
  test("15. Browser back and forward navigation restores previous catalogue filter states", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop history testing");
    await page.goto("/catalogue/rings");
    await page.waitForFunction(() => Boolean(window.__CARATCRAFT_CART__?.isHydrated));
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");

    // Apply filter
    await page.getByTestId("filter-checkbox-price-under-15000").click();
    await expect(page.getByTestId("design-counter")).toContainText("1 Design");

    // Press Back
    await page.goBack();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");

    // Press Forward
    await page.goForward();
    await expect(page.getByTestId("design-counter")).toContainText("1 Design");
  });

  // Test 16: Direct filtered URL works
  test("16. Direct URL deep linking loads pre-filtered catalogue state immediately", async ({
    page,
  }) => {
    await page.goto("/catalogue?metal=Platinum&sort=price_desc");

    await expect(page.getByTestId("filter-chip-metal-Platinum")).toBeVisible();
    const countText = await page.getByTestId("design-counter").textContent();
    // 6 platinum pieces across entire catalogue
    expect(countText).toContain("6 Designs");
  });

  // Test 17: Mobile filter drawer opens and closes
  test("17. Mobile filter drawer opens, supports category tabs, and closes cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/catalogue/rings");

    const filterBtn = page.getByTestId("mobile-filter-trigger");
    await expect(filterBtn).toBeVisible();
    await filterBtn.click();

    // Drawer opens
    const drawer = page.getByTestId("mobile-filter-drawer");
    await expect(drawer).toBeVisible();

    // Switch tab to Metal in drawer
    await page.getByTestId("mobile-drawer-tab-metal").click();
    await expect(page.getByTestId("mobile-checkbox-metal-Platinum")).toBeVisible();

    // Close drawer
    await page.getByTestId("close-mobile-filter-drawer").click();
    await expect(drawer).not.toBeVisible();
  });

  // Test 18: Mobile apply/reset behaviour
  test("18. Mobile drawer applies filters and updates sticky action bar badge", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/catalogue/rings");

    await page.getByTestId("mobile-filter-trigger").click();
    await page.getByTestId("mobile-drawer-tab-metal").click();
    await page.getByTestId("mobile-checkbox-metal-Platinum").click();

    // Apply
    await page.getByTestId("mobile-drawer-apply-filters").click();
    await expect(page.getByTestId("mobile-filter-drawer")).not.toBeVisible();

    // Sticky button shows count
    await expect(page.getByTestId("mobile-filter-trigger")).toContainText("Filter (1)");
    await expect(page.getByTestId("design-counter")).toContainText("2 Designs");

    // Reopen and clear
    await page.getByTestId("mobile-filter-trigger").click();
    await page.getByTestId("mobile-drawer-clear-all").click();
    await page.getByTestId("mobile-drawer-apply-filters").click();

    await expect(page.getByTestId("mobile-filter-trigger")).toHaveText("Filter");
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");
  });

  // Test 19: Load More pagination
  test("19. Load More button loads subsequent product batch up to full catalogue", async ({
    page,
  }) => {
    // Navigate to all jewellery (44+ products)
    await page.goto("/catalogue");

    const loadMoreBtn = page.getByTestId("load-more-button");
    await expect(loadMoreBtn).toBeVisible();

    // Initial batch: 20 products
    await expect(page.getByTestId("load-more-counter")).toContainText("Showing 20 of 45 designs");

    // Click Load More
    await loadMoreBtn.click();
    await expect(page.getByTestId("load-more-counter")).toContainText("Showing 40 of 45 designs");

    // Click Load More again
    await loadMoreBtn.click();
    await expect(page.getByTestId("end-of-results")).toBeVisible();
    await expect(loadMoreBtn).not.toBeVisible();
  });

  // Test 20: No-results empty state
  test("20. No-results empty state renders when zero products match criteria", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop empty state testing");
    // Mutually exclusive: Under 15k and Platinum
    await page.goto("/catalogue/rings?price=under-15000&metal=Platinum");

    const emptyState = page.getByTestId("catalogue-empty-state");
    await expect(emptyState).toBeVisible();
    await expect(emptyState.getByText("No designs match your selected filters")).toBeVisible();

    // Click Reset All Filters
    await page.getByTestId("reset-filters-button").click();
    await expect(emptyState).not.toBeVisible();
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");
  });

  // Test 21: Invalid query parameters handled safely
  test("21. Malformed or invalid query parameters do not crash the catalogue", async ({ page }) => {
    const response = await page.goto(
      "/catalogue?price=invalid-bracket&metal=FakeMetal&sort=invalid_sort&ringSize=notanumber"
    );
    expect(response?.status()).toBe(200);

    await expect(page.getByTestId("catalogue-heading")).toBeVisible();
    await expect(page.getByTestId("product-grid")).toBeVisible();
    // Default fallback to all products without crashing
    const counterText = await page.getByTestId("design-counter").textContent();
    expect(counterText).toContain("45 Designs");
  });

  // Test 22: No horizontal overflow across all 4 viewports
  for (const vp of [
    { name: "Desktop Ultra", width: 1440, height: 900 },
    { name: "Desktop Compact", width: 1280, height: 720 },
    { name: "Mobile Standard", width: 390, height: 844 },
    { name: "Mobile Compact", width: 375, height: 812 },
  ]) {
    test(`22. No horizontal overflow on ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/catalogue/rings");

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }

  // Test 23: Homepage category links lead to valid catalogue destinations
  test("23. Homepage category cards navigate cleanly to active catalogue routes", async ({ page }) => {
    await page.goto("/");

    // Click Rings card in category rail
    const ringsCard = page.getByTestId("category-card-rings");
    await ringsCard.click();

    await expect(page).toHaveURL(/catalogue.*category=rings/);
    await expect(page.getByTestId("catalogue-heading")).toHaveText("Rings");
    await expect(page.getByTestId("design-counter")).toContainText("16 Designs");
  });

  // Test 24: Product card Wishlist syncs with header and Add to Bag opens Quick-Config modal
  test("24. Product card Wishlist syncs with header badge and Add to Bag opens Quick-Config modal", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();

    // Click Wishlist toggles saved state and header badge
    const wishlistBtn = firstCard.locator("[data-testid^='wishlist-button-']");
    await wishlistBtn.click();
    await expect(wishlistBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    // Click Add to Bag opens Quick-Config modal for ring size configuration
    await firstCard.locator("[data-testid^='add-to-bag-']").click();
    const quickConfigModal = page.getByTestId("quick-config-modal-content");
    await expect(quickConfigModal).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(quickConfigModal).not.toBeVisible();
  });
});
~~~~~~

## 5. Approved DEF-003 Stage 2 Option B Pricing & Variant Contract

1. Catalogue price is authoritative **only** for the exact verified default `VVS-EF` configuration (`id`, `catalogueProductId`, `sku`, `slug`, `defaultMetal`, `defaultPurity`, `defaultDiamondQuality === "VVS-EF"`).
2. Catalogue price is **pre-GST**.
3. No synthetic `VVS-EF` diamond rate (`SYNTHETIC_DIAMOND_RATES["VVS-EF"] === undefined`) or fallback price (such as silent `₹95,000`) is permitted.
4. No invented diamond carat weight, diamond piece count, gross weight, making charges, discounts, retail MRP, or component price breakdown for `VVS-EF` or fallback items.
5. Unsupported variants (metal, purity, diamond grade, or ring size) must remain unavailable (`variants[0]` silent fallback removed) rather than inheriting another configuration's price.
6. Pricing provenance must be explicitly typed (`VariantPricingSource`: `"formula"` | `"catalogue-vvs-ef-default"` | `"unsupported-variant"` | `"price-unavailable"`) to distinguish catalogue-priced, formula-priced, unsupported, and unavailable configurations.
7. Simulated GST of `3%` must be applied **exactly once** downstream (`Math.round(price * 0.03)`).
8. PDP (`product.tsx`), `PriceBreakdown`, `ProductPrice`, `ProductConfigurator`, `StickyMobilePurchaseBar`, `QuickConfigModal`, `CartContext`, Mini Cart Drawer, `/bag`, `WishlistContext`, `/wishlist`, `FeaturedProducts`, `ProductCompareDrawer`, `MyOrdersSection`, and `/orders` must enforce consistent variant and pricing validation.
9. Wishlist may save a valid configuration without a price or without a ring size pre-selected; Wishlist UI must only show a `VVS-EF` price for validated `catalogue-vvs-ef-default` (and `"Price Unavailable"` with zero synthetic MRP/discounts for unsupported/forged records), and Wishlist-to-Bag transfer must independently validate variant & pricing before adding to Cart.
10. Only proven exact default configurations may be enabled for one-click add-to-cart, compare add-to-bag, or reorder controls (`resolveDefaultProductConfiguration()`).

## 6. Test Evidence and Limitations

### A. Freshly Executed in This Bundle Generation Task (Read-Only)
- `git branch --show-current` -> `fix/phase-7-1-product-consistency`
- `git rev-parse HEAD` -> `a8aa28228bc174d4d9674bfcb9cc58a8e5192ba8`
- `git rev-parse a8aa282^` -> `1e5f5e3c038f8815360cb2dc7567c3bf5fa2611d`
- `git diff-tree --no-commit-id --name-only -r a8aa282` -> `27` committed files
- Full commit diff and all committed file contents extracted directly from commit `a8aa28228bc174d4d9674bfcb9cc58a8e5192ba8` via `git show` (zero tests re-run in this read-only extraction task).

### B. Pre-Commit Validation Evidence Recorded Prior to Commit Creation (Against Identical Committed Content of `a8aa282`)
All checks below were executed after the final edit to the committed code and tests:
- **TypeScript (`npm.cmd run typecheck`):** `wrangler types && react-router typegen && tsc -b` -> **PASSED** (`TYPECHECK:0`, exit code `0`).
- **ESLint (`npm.cmd run lint`):** `eslint .` -> **PASSED** (`LINT:0`, exit code `0`).
- **Production Build & Asset Safeguard (`npm.cmd run build`):** `verify-public-assets.mjs` + `react-router build` (client + SSR) -> **PASSED** (`BUILD:0`, exit code `0`).
- **Focused Stage 2 Identity, Variant & Option B Spec (`$env:CI = "1"; npx.cmd playwright test tests/product-identity-and-variants.spec.ts`):**
  - **21 passed, 1 skipped, 0 failed** (`1.0m`, exit code `0`). (`mobile-chrome` skips Test 11 explicitly because Test 11 sweeps `375px` and `390px` viewports directly on Chromium.)
- **Catalogue Test 15 Isolated Repeatability (`$env:CI = "1"; npx.cmd playwright test tests/catalogue.spec.ts -g "15. Browser back and forward navigation"`):**
  - Run 1: **1 passed (`chromium`), 1 skipped (`mobile-chrome`), 0 failed** (`CAT15_R1:0`, `20.5s`).
  - Run 2: **1 passed (`chromium`), 1 skipped (`mobile-chrome`), 0 failed** (`CAT15_R2:0`, `22.3s`).
- **Full Functional Regression Suite (13 specs, excluding `tests/visual-qa-screenshots.spec.ts`):**
  `$env:CI = "1"; npx.cmd playwright test tests/cart-state.spec.ts tests/cart-ui.spec.ts tests/catalogue.spec.ts tests/design-system.spec.ts tests/homepage.spec.ts tests/hydration-and-fonts.spec.ts tests/navigation.spec.ts tests/phase-6-5-7-regression.spec.ts tests/poc.spec.ts tests/product-detail.spec.ts tests/product-identity-and-variants.spec.ts tests/wishlist-state.spec.ts tests/wishlist-ui.spec.ts`
  - **468 passed, 22 skipped, 0 failed** (`16.1m`, exit code `0`).
  - Includes `cart-state.spec.ts`, `cart-ui.spec.ts`, `wishlist-state.spec.ts`, `wishlist-ui.spec.ts`, `product-detail.spec.ts`, `catalogue.spec.ts`, `homepage.spec.ts`, `product-identity-and-variants.spec.ts`, `hydration-and-fonts.spec.ts`, `navigation.spec.ts`, `design-system.spec.ts`, `poc.spec.ts`, and `phase-6-5-7-regression.spec.ts`.
- **Limitations:** `tests/visual-qa-screenshots.spec.ts` was intentionally not re-run in the final pass to avoid mutating `docs/screenshots/*.png`. Tests were executed against the local built Cloudflare Workers preview server under synthetic demonstration data.

## 7. Known Unresolved Issues & Stage 3 Scope

1. **DEF-003 Stage 3 (Deferred by Design):** Unified catalogue-to-variant pre-GST pricing across all 50 products, variant pricing deltas, and full removal of `@deprecated pricingOnlyCaratFallback` and the narrow temporary `catalogue-vvs-ef-default` Option B adapter remain deferred to Stage 3.
2. **Documentation Currency Note inside `a8aa282`:** `CHANGELOG.md` and `docs/IMPLEMENTATION_TRACKER.md` entries committed in `a8aa282` preserve their initial Stage 2 summary wording (`"8 dedicated Desktop + Mobile scenarios"`, `"VALIDATING FOR REVIEW"`) and were not expanded in subsequent correction passes, whereas `tests/product-identity-and-variants.spec.ts` in `a8aa282` actually contains 11 scenarios (`21 passed, 1 skipped` on Playwright) and the subsequent correction passes fixed legacy Wishlist collision, VVS-EF Wishlist MRP / forged-record price fallback, UI default-variant `variants[0]` removal, `imageAssetKey` wiring, Compare modal `375px`/`390px` sticky overlap & `z-[45]` stacking, and Catalogue Test 15 hydration wait.
3. **Uncommitted Working-Tree Items Outside `a8aa282`:** Pre-existing modified docs/config (`AGENTS.md`, `PROJECT_INSTRUCTIONS.md`, `docs/TESTING_AND_QA.md`, `worker-configuration.d.ts`), pre-existing untracked docs (`docs/LIVE_FUNCTIONAL_AUDIT.md`, `docs/PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md`), and the 14 previously modified `docs/screenshots/*.png` remain unstaged/uncommitted in the working tree as approved.
