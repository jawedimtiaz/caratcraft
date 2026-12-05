import { test, expect } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import {
  DETAILED_PRODUCTS,
  getProductDetailBySlug,
  resolveDefaultProductConfiguration,
} from "~/data/product-detail";
import {
  calculatePriceBreakup,
  formatCurrencyINR,
  resolveVariantPricing,
  SYNTHETIC_DIAMOND_RATES,
} from "~/utils/product-pricing";
import {
  parseVariantUrlState,
  resolveProductVariant,
} from "~/utils/product-url-state";
import {
  createHistoricalOrderLineItem,
  PREVIOUS_PURCHASE_ORDERS,
  resolveExactCatalogueProductById,
  resolveOrderItemDefaultConfiguration,
} from "~/components/home/MyOrdersSection";
import { SAMPLE_ORDERS } from "~/components/home/TrackOrderSection";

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

  test("1a. Purchasable catalogue defaults resolve to the unchanged catalogue price", () => {
    for (const product of SYNTHETIC_CATALOGUE_PRODUCTS) {
      const resolution = resolveDefaultProductConfiguration(product);
      if (resolution.isPurchasable) {
        expect(resolution.pricing?.sellingPricePreGst, product.slug).toBe(product.price);
        expect(resolution.pricing?.isPreGst, product.slug).toBe(true);
      }
    }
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
    const transferredDetail = getProductDetailBySlug("noor-cascade-diamond-earrings")!;
    const transferredVariant = transferredDetail.variants.find(
      (variant) => variant.sku === storedCart.items[0].sku
    )!;
    const expectedTransferPrice = resolveVariantPricing(
      transferredDetail,
      transferredVariant,
      storedCart.items[0].configuration
    ).sellingPricePreGst;
    expect(storedCart.items[0].unitPriceSnapshot).toBe(expectedTransferPrice);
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

    // An explicitly supported non-default grade uses its existing variant price.
    const band = getProductDetailBySlug("noor-celestial-diamond-band")!;
    const ghVsVariant = band.variants.find((variant) => variant.id === "var-yg-18k-ghvs")!;
    const ghVsPricing = resolveVariantPricing(band, ghVsVariant, {
      metal: ghVsVariant.metal,
      purity: ghVsVariant.purity,
      diamondQuality: ghVsVariant.diamondQuality,
      ringSize: 12,
    });
    expect(ghVsPricing.pricingSource).toBe("variant-explicit");
    expect(ghVsPricing.sellingPricePreGst).toBe(ghVsVariant.basePrice);
    expect(ghVsPricing.gstAmount).toBe(Math.round(ghVsVariant.basePrice! * 0.03));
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
      "Pre-GST Demo Price"
    );
    // No synthetic MRP, discount badge, or promo offer
    await expect(page.getByTestId("pdp-retail-price")).toHaveCount(0);
    await expect(page.getByTestId("pdp-discount-badge")).toHaveCount(0);
    await expect(page.getByTestId("pdp-promo-offer")).toHaveCount(0);

    // Price breakdown shows catalogue summary (no fabricated Gold/Diamonds/Making rows)
    await page.getByTestId("price-breakup-button").click();
    const breakdownTable = page.getByTestId("price-breakdown-table");
    await expect(breakdownTable).toContainText("Demo Selling Price (Pre-GST)");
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

    // Catalogue card and Quick Config for prod-e01 use the same canonical pre-GST price.
    await page.goto("/catalogue/earrings");
    await expect(page.getByTestId("product-price-prod-e01")).toHaveText("₹48,500");
    await page.getByTestId("add-to-bag-prod-e01").click();
    await expect(page.getByTestId("quick-config-price")).toHaveText("₹48,500");
    await expect(page.getByTestId("quick-config-catalogue-price-label")).toContainText(
      "Pre-GST Demo Price"
    );
    await page.getByTestId("close-demo-modal").click();

    // Homepage featured card uses the same canonical default pre-GST price as the catalogue.
    await page.goto("/");
    await expect(page.getByTestId("product-price-prod-noor-band")).toContainText("₹38,400");

    // Platinum + VVS-EF fallback preserves Platinum (prod-r07)
    await page.goto("/product/starlight-three-stone-platinum-ring");
    await expect(page.getByTestId("selected-metal-name")).toHaveText("Platinum");
    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("VVS-EF");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹1,18,000");
  });

  test("7a. Non-VVS catalogue default price remains canonical through PDP, Wishlist, and Bag", async ({
    page,
  }) => {
    const catalogueProduct = SYNTHETIC_CATALOGUE_PRODUCTS.find(
      (product) => product.id === "prod-r01"
    )!;
    const expectedGst = Math.round(catalogueProduct.price * 0.03);
    const expectedTotal = catalogueProduct.price + expectedGst;

    // Noor Celestial Diamond Band defaults to the explicitly supported FG-SI catalogue variant.
    await page.goto(`/product/${catalogueProduct.slug}`);
    await expect(page.getByTestId("selected-diamond-quality-name")).toContainText("FG-SI");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText(
      formatCurrencyINR(catalogueProduct.price)
    );
    const pdpGstSummary = page.getByTestId("pdp-catalogue-gst-summary");
    await expect(pdpGstSummary).toContainText(formatCurrencyINR(expectedGst));
    await expect(pdpGstSummary).toContainText(formatCurrencyINR(expectedTotal));

    await page.getByTestId("pdp-wishlist-button").click();
    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-price-prod-r01")).toHaveText(
      formatCurrencyINR(catalogueProduct.price)
    );
    await expect(page.getByTestId("wishlist-pre-gst-label-prod-r01")).toContainText(
      "Pre-GST Demo Price"
    );
    await page.getByTestId("wishlist-add-to-bag-btn-prod-r01").click();
    await expect(page.getByTestId("wishlist-feedback-prod-r01")).toContainText("Added to Bag");

    await page.goto("/bag");
    await expect(page.getByTestId("summary-subtotal")).toHaveText(
      formatCurrencyINR(catalogueProduct.price)
    );
    await expect(page.getByTestId("summary-gst")).toHaveText(formatCurrencyINR(expectedGst));
    await expect(page.getByTestId("summary-final-total")).toHaveText(
      formatCurrencyINR(expectedTotal)
    );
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
    await expect(page.getByTestId("wishlist-pre-gst-label-prod-e09")).toContainText("Pre-GST");
    await expect(page.getByTestId("wishlist-price-prod-e09")).toHaveText("₹45,600");
    await expect(page.getByTestId("wishlist-card-prod-e09").locator(".line-through")).toHaveText(
      "₹49,000"
    );
    await expect(page.getByTestId("wishlist-retail-price-prod-e09")).toHaveText("₹49,000");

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

    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e01")).toBeDisabled();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e01")).toContainText("Unavailable");

    const forgedBandCard = page.getByTestId("wishlist-card-prod-r01");
    await expect(page.getByTestId("wishlist-price-prod-r01")).toHaveText("Price Unavailable");
    await expect(forgedBandCard.locator(".line-through")).toHaveCount(0);
    await expect(forgedBandCard).not.toContainText("38,400");
    await expect(forgedBandCard).not.toContainText("42,000");

    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r01")).toBeDisabled();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r01")).toContainText("Unavailable");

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

    // 2. resolveDefaultProductConfiguration succeeds strictly for price-eligible in-stock items,
    // blocks prod-r02 / unpriced non-diamond gemstone items (incl. Sapphire + VVS-EF), and rejects out-of-stock
    for (const product of SYNTHETIC_CATALOGUE_PRODUCTS) {
      const res = resolveDefaultProductConfiguration(product);
      expect(res.isAvailable).toBe(true);

      const expectedPurchasable =
        !product.gemstone ||
        product.gemstone === "None" ||
        (product.gemstone === "Diamond" && Boolean(product.diamondSpec));

      expect(res.isPurchasable, `Default purchasability for ${product.id}`).toBe(
        expectedPurchasable
      );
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

      // Verify real pointer click on 1st compared product Add to Bag button
      const addButtons = page.locator('[data-testid^="compare-table-add-to-bag-"]');
      await expect(addButtons).toHaveCount(2);
      await expect(addButtons.nth(0)).toBeEnabled();
      await addButtons.nth(0).click();
      await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
      await page.getByLabel("Close drawer").click();
      await expect(page.getByTestId("mini-cart-drawer")).toHaveCount(0);

      // Scroll horizontally to 2nd column (prod-r02): Add to Bag is disabled & shown as Unavailable,
      // while real pointer interaction on its wishlist button succeeds without sticky obstruction
      await scrollContainer.evaluate((el) => {
        el.scrollLeft = el.scrollWidth;
      });
      const secondAddButton = addButtons.nth(1);
      await expect(secondAddButton).toBeVisible();
      await expect(secondAddButton).toHaveAttribute(
        "data-testid",
        "compare-table-add-to-bag-prod-r02"
      );
      await expect(secondAddButton).toBeDisabled();
      await expect(secondAddButton).toContainText("Unavailable");

      const secondWishlistBtn = page.getByTestId("compare-table-wishlist-prod-r02");
      await expect(secondWishlistBtn).toBeEnabled();
      await secondWishlistBtn.click();
      await expect(secondWishlistBtn).toHaveAttribute("aria-pressed", "true");
      await secondWishlistBtn.click();
      await expect(secondWishlistBtn).toHaveAttribute("aria-pressed", "false");

      await page.getByTestId("compare-modal-clear-all").click();
      await expect(page.getByTestId("compare-modal")).toHaveCount(0);
    }
  });

  test("12. Hardened VVS-EF pricing resolver validates selection defaults and canonical variant identity/SKU", () => {
    const studDetail = getProductDetailBySlug("noor-solitaire-stud-earrings")!;
    const ringDetail = getProductDetailBySlug("starlight-three-stone-platinum-ring")!;
    const defaultStudSelection = {
      metal: "Yellow Gold" as const,
      purity: "18 KT" as const,
      diamondQuality: "VVS-EF" as const,
    };

    // 1. Valid default VVS-EF selections remain purchasable with exact pre-GST & single 3% GST
    const studValid = resolveVariantPricing(
      studDetail,
      studDetail.variants[0],
      defaultStudSelection
    );
    expect(studValid.pricingSource).toBe("catalogue-vvs-ef-default");
    expect(studValid.isPurchasable).toBe(true);
    expect(studValid.isPreGst).toBe(true);
    expect(studValid.sellingPricePreGst).toBe(48500);
    expect(studValid.gstAmount).toBe(Math.round(48500 * 0.03));
    expect(studValid.totalWithGst).toBe(48500 + Math.round(48500 * 0.03));
    expect(studValid.retailPrice).toBeNull();
    expect(studValid.breakup).toBeNull();

    const ringValid = resolveVariantPricing(ringDetail, ringDetail.variants[0], {
      metal: "Platinum",
      purity: "18 KT",
      diamondQuality: "VVS-EF",
      ringSize: 14,
    });
    expect(ringValid.pricingSource).toBe("catalogue-vvs-ef-default");
    expect(ringValid.isPurchasable).toBe(true);
    expect(ringValid.sellingPricePreGst).toBe(118000);
    expect(ringValid.gstAmount).toBe(Math.round(118000 * 0.03));
    expect(ringValid.totalWithGst).toBe(118000 + Math.round(118000 * 0.03));

    const vvsEfProducts = SYNTHETIC_CATALOGUE_PRODUCTS.filter((p) => p.diamondSpec === "VVS-EF");
    const pureDiamondVvsEfProducts = vvsEfProducts.filter(
      (p) => !p.gemstone || p.gemstone === "None" || p.gemstone === "Diamond"
    );
    const mixedGemstoneVvsEfProducts = vvsEfProducts.filter(
      (p) => p.gemstone && p.gemstone !== "None" && p.gemstone !== "Diamond"
    );

    expect(pureDiamondVvsEfProducts.length).toBeGreaterThan(0);
    for (const cat of pureDiamondVvsEfProducts) {
      const detail = getProductDetailBySlug(cat.slug)!;
      const res = resolveVariantPricing(detail, detail.variants[0], {
        metal: cat.metal,
        purity: cat.purity,
        diamondQuality: "VVS-EF",
        ringSize: detail.isRing ? detail.defaultRingSize : undefined,
      });
      expect(res.pricingSource, `Pure-diamond VVS-EF adapter for ${cat.id}`).toBe(
        "catalogue-vvs-ef-default"
      );
      expect(res.isPurchasable).toBe(true);
      expect(res.sellingPricePreGst).toBe(cat.price);
      expect(res.gstAmount).toBe(Math.round(cat.price * 0.03));
      expect(res.totalWithGst).toBe(cat.price + Math.round(cat.price * 0.03));
      expect(res.retailPrice).toBeNull();
      expect(res.breakup).toBeNull();
    }

    // Mixed Sapphire + VVS-EF products remain blocked (price-unavailable, non-purchasable)
    expect(mixedGemstoneVvsEfProducts.map((p) => p.id).sort()).toEqual(["prod-b05", "prod-e07"]);
    for (const cat of mixedGemstoneVvsEfProducts) {
      const detail = getProductDetailBySlug(cat.slug)!;
      const res = resolveVariantPricing(detail, detail.variants[0], {
        metal: cat.metal,
        purity: cat.purity,
        diamondQuality: "VVS-EF",
        ringSize: detail.isRing ? detail.defaultRingSize : undefined,
      });
      expect(res.pricingSource, `Mixed-gemstone VVS-EF item ${cat.id}`).toBe("price-unavailable");
      expect(res.isPurchasable).toBe(false);
      expect(res.sellingPricePreGst).toBeNull();
      expect(res.gstAmount).toBeNull();
      expect(res.totalWithGst).toBeNull();
      expect(res.retailPrice).toBeNull();
      expect(res.breakup).toBeNull();
    }

    const expectRejected = (res: ReturnType<typeof resolveVariantPricing>) => {
      expect(["price-unavailable", "unsupported-variant"]).toContain(res.pricingSource);
      expect(res.isPurchasable).toBe(false);
      expect(res.sellingPricePreGst).toBeNull();
      expect(res.gstAmount).toBeNull();
      expect(res.totalWithGst).toBeNull();
      expect(res.retailPrice).toBeNull();
      expect(res.breakup).toBeNull();
    };

    // 2. Mismatched metal selection is rejected
    expectRejected(
      resolveVariantPricing(studDetail, studDetail.variants[0], {
        ...defaultStudSelection,
        metal: "Rose Gold",
      })
    );

    // 3. Mismatched purity selection is rejected
    expectRejected(
      resolveVariantPricing(studDetail, studDetail.variants[0], {
        ...defaultStudSelection,
        purity: "14 KT",
      })
    );

    // 4. Mismatched or incomplete diamond grade selection (and invalid ring size) is rejected
    expectRejected(
      resolveVariantPricing(studDetail, studDetail.variants[0], {
        ...defaultStudSelection,
        diamondQuality: "VVS",
      })
    );
    expectRejected(
      resolveVariantPricing(studDetail, studDetail.variants[0], {
        ...defaultStudSelection,
        diamondQuality: "FG-SI",
      })
    );
    expectRejected(
      resolveVariantPricing(studDetail, studDetail.variants[0], {
        metal: "Yellow Gold",
        purity: "18 KT",
      })
    );
    expectRejected(resolveVariantPricing(studDetail, studDetail.variants[0], {}));
    expectRejected(
      resolveVariantPricing(ringDetail, ringDetail.variants[0], {
        metal: "Platinum",
        purity: "18 KT",
        diamondQuality: "VVS-EF",
        ringSize: 99,
      })
    );

    // 5. Alternate variant with identical metal/purity/grade but different identity or SKU is rejected
    const altVariantDiffBoth = {
      ...studDetail.variants[0],
      id: "var-prod-e01-alt",
      sku: "JJ-ER-201-ALT",
    };
    const productWithAlt = {
      ...studDetail,
      variants: [...studDetail.variants, altVariantDiffBoth],
    };

    // Canonical default variant in the same product remains purchasable
    const canonicalFromMulti = resolveVariantPricing(
      productWithAlt,
      studDetail.variants[0],
      defaultStudSelection
    );
    expect(canonicalFromMulti.pricingSource).toBe("catalogue-vvs-ef-default");
    expect(canonicalFromMulti.isPurchasable).toBe(true);

    // Alternate variant with different id & sku is rejected (with or without explicit selection)
    const altRejectedNoSel = resolveVariantPricing(productWithAlt, altVariantDiffBoth);
    expect(altRejectedNoSel.pricingSource).toBe("price-unavailable");
    expectRejected(altRejectedNoSel);

    const altRejectedWithSel = resolveVariantPricing(
      productWithAlt,
      altVariantDiffBoth,
      defaultStudSelection
    );
    expect(altRejectedWithSel.pricingSource).toBe("price-unavailable");
    expectRejected(altRejectedWithSel);

    // Alternate variant with different id only (same SKU) is rejected
    const altVariantDiffId = {
      ...studDetail.variants[0],
      id: "var-prod-e01-alt-id",
    };
    const altDiffIdRes = resolveVariantPricing(
      { ...studDetail, variants: [altVariantDiffId] },
      altVariantDiffId,
      defaultStudSelection
    );
    expect(altDiffIdRes.pricingSource).toBe("price-unavailable");
    expectRejected(altDiffIdRes);

    // Alternate variant with different SKU only (same id) is rejected
    const altVariantDiffSku = {
      ...studDetail.variants[0],
      sku: "JJ-ER-201-ALT-SKU",
    };
    const altDiffSkuRes = resolveVariantPricing(
      { ...studDetail, variants: [altVariantDiffSku] },
      altVariantDiffSku,
      defaultStudSelection
    );
    expect(altDiffSkuRes.pricingSource).toBe("price-unavailable");
    expectRejected(altDiffSkuRes);
  });

  test("12a. Explicit variant pricing uses stored canonical price fields and rejects mismatched variants", () => {
    const detail = getProductDetailBySlug("noor-celestial-diamond-band")!;
    const storedVariant = detail.variants.find((variant) => variant.id === "var-yg-18k-ghvs")!;
    const selection = {
      metal: storedVariant.metal,
      purity: storedVariant.purity,
      diamondQuality: storedVariant.diamondQuality,
      ringSize: 12,
    };
    const canonicalPricing = resolveVariantPricing(detail, storedVariant, selection);

    expect(canonicalPricing.pricingSource).toBe("variant-explicit");
    expect(canonicalPricing.isPurchasable).toBe(true);
    expect(canonicalPricing.sellingPricePreGst).toBe(storedVariant.basePrice);
    expect(canonicalPricing.retailPrice).toBe(storedVariant.retailPrice);

    const tamperedPrice = {
      ...storedVariant,
      basePrice: storedVariant.basePrice + 12345,
      retailPrice: storedVariant.retailPrice + 12345,
    };
    const tamperedPricing = resolveVariantPricing(detail, tamperedPrice, selection);
    expect(tamperedPricing.pricingSource).toBe("variant-explicit");
    expect(tamperedPricing.sellingPricePreGst).toBe(storedVariant.basePrice);
    expect(tamperedPricing.retailPrice).toBe(storedVariant.retailPrice);

    const mismatchedIdentityPricing = resolveVariantPricing(
      detail,
      { ...storedVariant, id: `${storedVariant.id}-forged` },
      selection
    );
    expect(mismatchedIdentityPricing.isPurchasable).toBe(false);
    expect(mismatchedIdentityPricing.sellingPricePreGst).toBeNull();

    const mismatchedConfigurationPricing = resolveVariantPricing(
      detail,
      { ...storedVariant, purity: "14 KT" },
      selection
    );
    expect(mismatchedConfigurationPricing.isPurchasable).toBe(false);
    expect(mismatchedConfigurationPricing.sellingPricePreGst).toBeNull();
  });

  test("13. Stage 3D-0: Gemstone eligibility & prod-r02 block unpriced gemstone/Polki items while preserving pure-diamond & plain-gold pricing", async ({
    page,
  }) => {
    // 1. Direct resolver checks: prod-r02 (Polki Diamond without spec), prod-e07/prod-b05 (Sapphire + VVS-EF),
    //    and non-diamond gemstone items (Ruby, Emerald, Pearl) must be price-unavailable
    const blockedSlugs = [
      "rani-sahiba-heritage-polki-ring", // prod-r02
      "sapphire-twinkle-earrings", // prod-e07 (Sapphire + VVS-EF)
      "iris-sapphire-accent-bracelet", // prod-b05 (Sapphire + VVS-EF)
      "virasat-classic-kundan-band", // prod-r03 (Ruby)
      "iris-emerald-drop-earrings", // prod-e03 (Emerald + FG-SI)
      "rani-sahiba-heritage-polki-choker", // prod-n01 (Pearl)
      "rani-sahiba-emerald-choker", // prod-n09 (Emerald standalone)
    ];

    for (const slug of blockedSlugs) {
      const detail = getProductDetailBySlug(slug)!;
      expect(detail).toBeDefined();
      const pricing = resolveVariantPricing(detail, detail.variants[0]);
      expect(pricing.pricingSource, slug).toBe("price-unavailable");
      expect(pricing.isPurchasable, slug).toBe(false);
      expect(pricing.sellingPricePreGst, slug).toBeNull();
      expect(pricing.totalWithGst, slug).toBeNull();
    }

    // Pure-diamond VVS-EF (prod-e01) and plain gold (prod-r06) remain purchasable
    const studDetail = getProductDetailBySlug("noor-solitaire-stud-earrings")!;
    const studPricing = resolveVariantPricing(studDetail, studDetail.variants[0]);
    expect(studPricing.pricingSource).toBe("catalogue-vvs-ef-default");
    expect(studPricing.isPurchasable).toBe(true);
    expect(studPricing.sellingPricePreGst).toBe(48500);

    const plainGoldDetail = getProductDetailBySlug("daily-grace-minimalist-gold-band")!;
    const plainGoldPricing = resolveVariantPricing(
      plainGoldDetail,
      plainGoldDetail.variants[0],
      { metal: "Yellow Gold", purity: "14 KT", ringSize: 12 }
    );
    expect(plainGoldPricing.pricingSource).toBe("catalogue-default");
    expect(plainGoldPricing.isPurchasable).toBe(true);
    expect(plainGoldPricing.sellingPricePreGst).toBe(plainGoldDetail.price);

    // Invalid negative, non-finite, or omitted gemstone valuation must throw in calculatePriceBreakup
    expect(() => calculatePriceBreakup(plainGoldDetail.variants[0], 12, -100)).toThrow(
      /Invalid synthetic gemstone value/
    );
    expect(() => calculatePriceBreakup(plainGoldDetail.variants[0], 12, Number.NaN)).toThrow(
      /Invalid synthetic gemstone value/
    );
    expect(() => calculatePriceBreakup(plainGoldDetail.variants[0], 12)).toThrow(
      /Gemstone valuation was omitted/
    );

    const emeraldDetail = getProductDetailBySlug("rani-sahiba-emerald-choker")!;
    const polkiDetail = getProductDetailBySlug("rani-sahiba-heritage-polki-ring")!;
    const ratedDiamondDetail = getProductDetailBySlug("noor-celestial-diamond-band")!;

    expect(() => calculatePriceBreakup(emeraldDetail.variants[0])).toThrow(
      /Gemstone valuation was omitted/
    );
    expect(() =>
      calculatePriceBreakup(emeraldDetail.variants[0], undefined, { gemstone: "Emerald" })
    ).toThrow(/Gemstone valuation is required for Emerald/);
    expect(() =>
      calculatePriceBreakup(emeraldDetail.variants[0], undefined, {
        gemstone: "Emerald",
        gemstoneValue: 0,
      })
    ).toThrow(/Verified non-zero gemstone valuation is required for Emerald/);
    expect(() =>
      calculatePriceBreakup(polkiDetail.variants[0], 12, { gemstone: "Diamond" })
    ).toThrow(/Verified diamond grade and carat weight are required/);

    // Explicit non-gemstone ("None") and rated "Diamond" classifications succeed with gemstoneValue 0
    const noneBreakup = calculatePriceBreakup(plainGoldDetail.variants[0], 12, {
      gemstone: "None",
    });
    expect(noneBreakup.gemstoneValue).toBe(0);
    expect(noneBreakup.subtotal).toBeGreaterThan(0);

    const diamondBreakup = calculatePriceBreakup(ratedDiamondDetail.variants[0], 12, {
      gemstone: "Diamond",
    });
    expect(diamondBreakup.gemstoneValue).toBe(0);
    expect(diamondBreakup.diamondValue).toBeGreaterThan(0);

    // Unclassified product (gemstone: undefined) is rejected by resolveVariantPricing
    const unclassifiedPricing = resolveVariantPricing(
      { ...plainGoldDetail, gemstone: undefined },
      plainGoldDetail.variants[0],
      { metal: "Yellow Gold", purity: "14 KT", ringSize: 12 }
    );
    expect(unclassifiedPricing.pricingSource).toBe("price-unavailable");
    expect(unclassifiedPricing.isPurchasable).toBe(false);

    // 2. PDP & Cart boundary checks for prod-r02 and prod-e07
    await page.goto("/product/rani-sahiba-heritage-polki-ring");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Price unavailable");
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();
    await expect(page.getByTestId("pdp-wishlist-button")).toBeEnabled();

    await page.goto("/product/sapphire-twinkle-earrings");
    await expect(page.getByTestId("pdp-selling-price")).toHaveText("Price unavailable");
    await expect(page.getByTestId("pdp-add-to-bag-button")).toBeDisabled();

    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);
    const prodR02 = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === "prod-r02")!;
    const prodE07 = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === "prod-e07")!;
    const prodB05 = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === "prod-b05")!;

    const cartResults = await page.evaluate(
      ({ r02, e07, b05 }) => ({
        r02: window.__CARATCRAFT_CART__?.addToCart(
          r02,
          { metal: "Yellow Gold", purity: "22 KT", ringSize: 12 },
          1
        ),
        e07: window.__CARATCRAFT_CART__?.addToCart(
          e07,
          { metal: "Platinum", purity: "18 KT", diamondQuality: "VVS-EF" },
          1
        ),
        b05: window.__CARATCRAFT_CART__?.addToCart(
          b05,
          { metal: "Platinum", purity: "18 KT", diamondQuality: "VVS-EF" },
          1
        ),
      }),
      { r02: prodR02, e07: prodE07, b05: prodB05 }
    );

    expect(cartResults.r02?.success).toBe(false);
    expect(cartResults.e07?.success).toBe(false);
    expect(cartResults.b05?.success).toBe(false);
  });

  test("14. Stage 3D-0: Unavailable/unpriced products remain in Wishlist with 'Price Unavailable' and disabled Bag transfer", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      window.localStorage.removeItem("caratcraft_wishlist_v1");
      window.localStorage.removeItem("caratcraft_cart_v1");
    });

    // Save prod-r02 and prod-e07 to Wishlist from their PDPs
    await page.goto("/product/rani-sahiba-heritage-polki-ring");
    await page.getByTestId("pdp-wishlist-button").click();
    await page.getByTestId("feedback-modal-close-button").click();

    await page.goto("/product/sapphire-twinkle-earrings");
    await page.getByTestId("pdp-wishlist-button").click();
    await page.getByTestId("feedback-modal-close-button").click();

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(2);

    // Both remain in wishlist, display "Price Unavailable", and disable Add to Bag
    await expect(page.getByTestId("wishlist-card-prod-r02")).toBeVisible();
    await expect(page.getByTestId("wishlist-price-prod-r02")).toHaveText("Price Unavailable");
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r02")).toBeDisabled();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-r02")).toContainText("Unavailable");

    await expect(page.getByTestId("wishlist-card-prod-e07")).toBeVisible();
    await expect(page.getByTestId("wishlist-price-prod-e07")).toHaveText("Price Unavailable");
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e07")).toBeDisabled();
    await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e07")).toContainText("Unavailable");
  });

  test("15. Stage 3D-0: JJ-ORD-2940 preserves ₹1,15,200 total with 'Not recorded' line prices and reorder blocks ineligible items", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });

    // 1. Homepage MyOrdersSection preserves ₹1,15,200 total and shows "Not recorded" for JJ-ORD-2940 items
    await page.goto("/");
    await page.evaluate(() => window.localStorage.removeItem("caratcraft_cart_v1"));

    await expect(page.getByTestId("my-orders-total-JJ-ORD-2940")).toContainText("₹1,15,200");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2940")).toContainText("Not recorded");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2940")).not.toContainText("₹48,500");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2940")).not.toContainText("₹2,45,000");

    // Expand JJ-ORD-2940 details
    await page.getByTestId("my-orders-toggle-JJ-ORD-2940").click();
    await expect(page.getByTestId("my-orders-expanded-subtotal-JJ-ORD-2940-prod-e01")).toHaveText(
      "Not recorded"
    );
    await expect(page.getByTestId("my-orders-expanded-subtotal-JJ-ORD-2940-prod-n01")).toHaveText(
      "Not recorded"
    );

    // JJ-ORD-2089 (prod-r02 + prod-r04) & JJ-ORD-3115 (prod-r03 only) reorder gating
    await expect(page.getByTestId("my-orders-reorder-JJ-ORD-3115")).toBeDisabled();
    await expect(page.getByTestId("my-orders-reorder-JJ-ORD-3115")).toContainText("Unavailable");

    await page.getByTestId("my-orders-toggle-JJ-ORD-2089").click();
    await expect(page.getByTestId("my-orders-expanded-add-JJ-ORD-2089-prod-r02")).toBeDisabled();
    await expect(page.getByTestId("my-orders-expanded-add-JJ-ORD-2089-prod-r02")).toContainText(
      "Unavailable"
    );

    // Partial order reorder on JJ-ORD-1042 (prod-r01 eligible + prod-e02 Pearl blocked) adds ONLY prod-r01
    await page.getByTestId("my-orders-reorder-JJ-ORD-1042").click();
    const cartAfterPartialReorder = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(cartAfterPartialReorder.items).toHaveLength(1);
    expect(cartAfterPartialReorder.items[0].productId).toBe("prod-r01");

    // 2. /orders route shows ₹1,15,200 total and "Not recorded" for JJ-ORD-2940 items
    await page.goto("/orders");
    const ord2940Block = page.locator("div.p-6", { hasText: "JJ-ORD-2940" });
    await expect(ord2940Block).toContainText("₹1,15,200");
    await ord2940Block.getByRole("button", { name: /View 2 Items/i }).click();
    await expect(ord2940Block).toContainText("Not recorded");

    // 3. Homepage /#track-order section preserves ₹1,15,200 for JJ-ORD-2940
    await page.goto("/?order=JJ-ORD-2940#track-order");
    await expect(page.getByTestId("track-order-result")).toContainText("JJ-ORD-2940");
    await expect(page.getByTestId("track-order-result")).toContainText("₹1,15,200");
  });

  test("16. Stage 3D-0: Stored blocked/tampered cart items hard-disable checkout until removed and totals recalculate", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => window.__CARATCRAFT_CART__?.isHydrated);

    // Seed localStorage cart with 1 valid item (prod-r01) + 1 newly blocked item (prod-r02) + 1 forged productId item
    await page.evaluate(() => {
      const envelope = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            lineItemKey: "prod-r01__yellow-gold__18-kt__fg-si__12",
            productId: "prod-r01",
            productSlug: "noor-celestial-diamond-band",
            sku: "JJ-RG-101-18KY-FGSI",
            variantId: "var-yg-18k-fgsi",
            title: "Noor Celestial Diamond Band",
            category: "rings",
            primaryImage: "/jawedjeweller/assets/products/prod-r01-pedestal.webp",
            configuration: {
              metal: "Yellow Gold",
              purity: "18 KT",
              diamondQuality: "FG-SI",
              ringSize: 12,
            },
            unitPriceSnapshot: 47460,
            retailPriceSnapshot: 42000,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
          {
            lineItemKey: "prod-r02__yellow-gold__22-kt__none__12",
            productId: "prod-r02",
            productSlug: "rani-sahiba-heritage-polki-ring",
            sku: "JJ-RG-102-DEF",
            variantId: "var-prod-r02-default",
            title: "Rani Sahiba Heritage Polki Ring",
            category: "rings",
            primaryImage: "/jawedjeweller/assets/products/prod-r02-pedestal.webp",
            configuration: {
              metal: "Yellow Gold",
              purity: "22 KT",
              ringSize: 12,
            },
            unitPriceSnapshot: 73704,
            retailPriceSnapshot: 85000,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
          {
            lineItemKey: "prod-forged__yellow-gold__18-kt__fg-si__12",
            productId: "prod-forged-mismatch",
            productSlug: "noor-celestial-diamond-band",
            title: "Forged Identity Band",
            category: "rings",
            primaryImage: "/jawedjeweller/assets/products/prod-r01-pedestal.webp",
            configuration: {
              metal: "Yellow Gold",
              purity: "18 KT",
              diamondQuality: "FG-SI",
              ringSize: 12,
            },
            unitPriceSnapshot: 1000,
            retailPriceSnapshot: 1000,
            quantity: 1,
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_cart_v1", JSON.stringify(envelope));
    });

    await page.goto("/bag");
    await expect(page.getByTestId("bag-items-list")).toBeVisible();

    // Unavailable items show alert, disabled steppers, and hard-disable checkout
    await expect(page.getByTestId("item-unavailable-alert")).toHaveCount(2);
    await expect(page.getByTestId("qty-increase-prod-r02__yellow-gold__22-kt__none__12")).toBeDisabled();
    await expect(page.getByTestId("qty-decrease-prod-r02__yellow-gold__22-kt__none__12")).toBeDisabled();
    await expect(page.getByTestId("bag-unavailable-checkout-notice")).toBeVisible();
    await expect(page.getByTestId("btn-proceed-checkout")).toBeDisabled();

    // Only valid prod-r01 contributes: ₹38,400 pre-GST plus ₹1,152 GST.
    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹38,400");
    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,152");
    await expect(page.getByTestId("summary-final-total")).toHaveText("₹39,552");

    // Remove first unavailable item -> checkout STILL disabled while second unavailable item remains
    await page.getByTestId("cart-item-remove-prod-r02__yellow-gold__22-kt__none__12").click();
    await expect(page.getByTestId("btn-proceed-checkout")).toBeDisabled();

    // Remove second unavailable item -> checkout re-enables and totals recalculate cleanly
    await page.getByTestId("cart-item-remove-prod-forged__yellow-gold__18-kt__fg-si__12").click();
    await expect(page.getByTestId("bag-unavailable-checkout-notice")).toHaveCount(0);
    await expect(page.getByTestId("summary-subtotal")).toHaveText("₹38,400");
    await expect(page.getByTestId("summary-gst")).toHaveText("₹1,152");
    await expect(page.getByTestId("summary-final-total")).toHaveText("₹39,552");
    await expect(page.getByTestId("btn-proceed-checkout")).toBeEnabled();

    await page.getByTestId("btn-proceed-checkout").click();
    await expect(page.getByTestId("demo-checkout-dialog")).toBeVisible();
  });

  test("17. Stage 3D-2A: Historical order snapshots stay isolated from catalogue mutations and missing IDs", () => {
    // 1. All 5 historical orders preserve expected totals & JJ-ORD-2718 matches authoritative owner decision
    const byOrder = Object.fromEntries(
      PREVIOUS_PURCHASE_ORDERS.map((o) => [o.orderNumber, o])
    );

    expect(byOrder["JJ-ORD-1042"].totalAmount).toBe(138419);
    expect(byOrder["JJ-ORD-2089"].totalAmount).toBe(138500);
    expect(byOrder["JJ-ORD-3115"].totalAmount).toBe(99600);
    expect(byOrder["JJ-ORD-2940"].totalAmount).toBe(115200);
    expect(byOrder["JJ-ORD-2940"].items.map((i) => i.unitPrice)).toEqual([null, null]);

    expect(byOrder["JJ-ORD-2718"].totalAmount).toBe(148200);
    expect(byOrder["JJ-ORD-2718"].items).toHaveLength(2);
    expect(byOrder["JJ-ORD-2718"].items[0]).toMatchObject({
      productId: "prod-b01",
      title: "Noor Classic Diamond Tennis Bracelet",
      sku: "JJ-BR-401",
      specification: "18 KT White Gold · Diamond · 8.5g",
      huidCode: "HUID-19W5C7",
      unitPrice: 94600,
    });
    expect(byOrder["JJ-ORD-2718"].items[1]).toMatchObject({
      productId: "prod-e03",
      title: "Iris Emerald Drop Earrings",
      sku: "JJ-ER-203",
      specification: "18 KT Rose Gold · Emerald · 4.8g",
      huidCode: "HUID-19W5C9",
      unitPrice: 53600,
    });

    // TrackOrderSection alignment for JJ-ORD-2718 without altering other SAMPLE_ORDERS
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].amountFormatted).toBe("₹1,48,200");
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].itemName).toContain("Noor Classic Diamond Tennis Bracelet");
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].itemName).toContain("Iris Emerald Drop Earrings");
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].itemSpec).toContain("HUID-19W5C7");
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].itemSpec).toContain("HUID-19W5C9");
    expect(SAMPLE_ORDERS["JJ-ORD-2718"].itemSpec).not.toContain("22KT");
    expect(SAMPLE_ORDERS["JJ-ORD-2940"].amountFormatted).toBe("₹1,15,200");
    expect(SAMPLE_ORDERS["JJ-ORD-1042"].amountFormatted).toBe("₹73,619");
    expect(SAMPLE_ORDERS["JJ-ORD-3115"].amountFormatted).toBe("₹49,800");

    // 2. Snapshot creation preserves frozen display fields even when live catalogue is mutated or missing IDs
    const mutatedCatalogue = SYNTHETIC_CATALOGUE_PRODUCTS.filter(
      (p) => p.id !== "prod-e03"
    ).map((p) =>
      p.id === "prod-b01"
        ? {
            ...p,
            title: "Mutated Live Bracelet Title",
            sku: "MUTATED-SKU-999",
            metal: "Yellow Gold" as const,
            purity: "22 KT" as const,
            weightGrams: 99.9,
            price: 999999,
          }
        : p
    );

    const frozenB01 = createHistoricalOrderLineItem(
      {
        productId: "prod-b01",
        slug: "noor-classic-diamond-tennis-bracelet",
        title: "Noor Classic Diamond Tennis Bracelet",
        sku: "JJ-BR-401",
        specification: "18 KT White Gold · Diamond · 8.5g",
        huidCode: "HUID-19W5C7",
        quantity: 1,
        unitPrice: 94600,
        imageSrc: "/jawedjeweller/assets/products/prod-b01.webp",
        imageAlt: "Noor Classic Diamond Tennis Bracelet in 18KT White Gold",
      },
      mutatedCatalogue
    );

    expect(frozenB01.title).toBe("Noor Classic Diamond Tennis Bracelet");
    expect(frozenB01.sku).toBe("JJ-BR-401");
    expect(frozenB01.specification).toBe("18 KT White Gold · Diamond · 8.5g");
    expect(frozenB01.unitPrice).toBe(94600);
    expect(frozenB01.catalogueProduct?.id).toBe("prod-b01");

    const frozenMissingE03 = createHistoricalOrderLineItem(
      {
        productId: "prod-e03",
        slug: "iris-emerald-drop-earrings",
        title: "Iris Emerald Drop Earrings",
        sku: "JJ-ER-203",
        specification: "18 KT Rose Gold · Emerald · 4.8g",
        huidCode: "HUID-19W5C9",
        quantity: 1,
        unitPrice: 53600,
        imageSrc: "/jawedjeweller/assets/products/prod-e03.webp",
        imageAlt: "Iris Emerald Drop Earrings in 18KT Rose Gold",
      },
      mutatedCatalogue
    );

    expect(frozenMissingE03.title).toBe("Iris Emerald Drop Earrings");
    expect(frozenMissingE03.sku).toBe("JJ-ER-203");
    expect(frozenMissingE03.specification).toBe("18 KT Rose Gold · Emerald · 4.8g");
    expect(frozenMissingE03.unitPrice).toBe(53600);
    expect(frozenMissingE03.catalogueProduct).toBeUndefined();
    expect(resolveExactCatalogueProductById("prod-e03", mutatedCatalogue)).toBeUndefined();

    const missingReorderConfig = resolveOrderItemDefaultConfiguration(
      frozenMissingE03,
      mutatedCatalogue
    );
    expect(missingReorderConfig.isAvailable).toBe(false);
    expect(missingReorderConfig.isPurchasable).toBe(false);

    // 3. Existing cached catalogueProduct association on a historical item must NOT override supplied current catalogue
    const cachedR01 = createHistoricalOrderLineItem({
      productId: "prod-r01",
      slug: "noor-celestial-diamond-band",
      title: "Noor Celestial Diamond Band",
      sku: "JJ-RG-101",
      specification: "18 KT Yellow Gold · Diamond · 3.2g",
      huidCode: "HUID-84K9M2",
      quantity: 1,
      unitPrice: 73619,
      imageSrc: "/jawedjeweller/assets/products/prod-r01.webp",
      imageAlt: "Noor Celestial Diamond Band in 18KT Yellow Gold",
    });
    expect(cachedR01.catalogueProduct?.id).toBe("prod-r01");
    expect(cachedR01.catalogueProduct?.inStock).toBe(true);

    const updatedCatalogueWithChangedProdR01 = SYNTHETIC_CATALOGUE_PRODUCTS.map((p) =>
      p.id === "prod-r01"
        ? {
            ...p,
            slug: "daily-grace-minimalist-gold-band",
            title: "Updated Plain Band",
            purity: "14 KT" as const,
            gemstone: "None" as const,
            diamondSpec: undefined,
          }
        : p
    );
    const resolvedFromCurrentCatalogue = resolveOrderItemDefaultConfiguration(
      cachedR01,
      updatedCatalogueWithChangedProdR01
    );
    expect(resolvedFromCurrentCatalogue.isAvailable).toBe(true);
    expect(resolvedFromCurrentCatalogue.isPurchasable).toBe(true);
    expect(resolvedFromCurrentCatalogue.detail?.slug).toBe("daily-grace-minimalist-gold-band");
    expect(resolvedFromCurrentCatalogue.configuration?.purity).toBe("14 KT");
    expect(resolvedFromCurrentCatalogue.configuration?.diamondQuality).toBeUndefined();

    const catalogueWithOutOfStockProdR01 = SYNTHETIC_CATALOGUE_PRODUCTS.map((p) =>
      p.id === "prod-r01" ? { ...p, inStock: false } : p
    );
    const outOfStockReorderConfig = resolveOrderItemDefaultConfiguration(
      cachedR01,
      catalogueWithOutOfStockProdR01
    );
    expect(outOfStockReorderConfig.isAvailable).toBe(false);
    expect(outOfStockReorderConfig.isPurchasable).toBe(false);

    const catalogueMissingProdR01 = SYNTHETIC_CATALOGUE_PRODUCTS.filter(
      (p) => p.id !== "prod-r01"
    );
    const missingCachedReorderConfig = resolveOrderItemDefaultConfiguration(
      cachedR01,
      catalogueMissingProdR01
    );
    expect(missingCachedReorderConfig.isAvailable).toBe(false);
    expect(missingCachedReorderConfig.isPurchasable).toBe(false);
  });

  test("18. Stage 3D-2A: JJ-ORD-2718 aligns across orders & tracking, preserves unchanged orders, and reorders prod-b01 at canonical ₹1,45,000", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });

    // 1. Homepage MyOrdersSection: JJ-ORD-2718 + preserved JJ-ORD-2940, JJ-ORD-1042, JJ-ORD-3115
    await page.goto("/");
    await page.evaluate(() => window.localStorage.removeItem("caratcraft_cart_v1"));

    await expect(page.getByTestId("my-orders-total-JJ-ORD-2718")).toContainText("₹1,48,200");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2718")).toContainText(
      "Noor Classic Diamond Tennis Bracelet"
    );
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2718")).toContainText("₹94,600");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2718")).toContainText(
      "Iris Emerald Drop Earrings"
    );
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2718")).toContainText("₹53,600");

    await expect(page.getByTestId("my-orders-total-JJ-ORD-2940")).toContainText("₹1,15,200");
    await expect(page.getByTestId("my-orders-items-JJ-ORD-2940")).toContainText("Not recorded");
    await expect(page.getByTestId("my-orders-total-JJ-ORD-1042")).toContainText("₹1,38,419");
    await expect(page.getByTestId("my-orders-total-JJ-ORD-3115")).toContainText("₹99,600");

    // Expand JJ-ORD-2718 breakdown
    await page.getByTestId("my-orders-toggle-JJ-ORD-2718").click();
    await expect(page.getByTestId("my-orders-expanded-item-JJ-ORD-2718-prod-b01")).toContainText(
      "JJ-BR-401"
    );
    await expect(page.getByTestId("my-orders-expanded-item-JJ-ORD-2718-prod-b01")).toContainText(
      "HUID-19W5C7"
    );
    await expect(
      page.getByTestId("my-orders-expanded-subtotal-JJ-ORD-2718-prod-b01")
    ).toHaveText("₹94,600");

    await expect(page.getByTestId("my-orders-expanded-item-JJ-ORD-2718-prod-e03")).toContainText(
      "JJ-ER-203"
    );
    await expect(page.getByTestId("my-orders-expanded-item-JJ-ORD-2718-prod-e03")).toContainText(
      "HUID-19W5C9"
    );
    await expect(
      page.getByTestId("my-orders-expanded-subtotal-JJ-ORD-2718-prod-e03")
    ).toHaveText("₹53,600");

    // Reorder gating: prod-e03 (Emerald) unavailable; prod-b01 adds ONLY prod-b01 at canonical ₹1,45,000
    await expect(page.getByTestId("my-orders-expanded-add-JJ-ORD-2718-prod-e03")).toBeDisabled();
    await expect(page.getByTestId("my-orders-expanded-add-JJ-ORD-2718-prod-e03")).toContainText(
      "Unavailable"
    );
    await expect(page.getByTestId("my-orders-expanded-add-JJ-ORD-2718-prod-b01")).toBeEnabled();

    await page.getByTestId("my-orders-reorder-JJ-ORD-2718").click();
    const cartAfterHomeReorder = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(cartAfterHomeReorder.items).toHaveLength(1);
    expect(cartAfterHomeReorder.items[0].productId).toBe("prod-b01");
    expect(cartAfterHomeReorder.items[0].unitPriceSnapshot).toBe(145000);
    expect(cartAfterHomeReorder.items[0].unitPriceSnapshot).not.toBe(94600);
    expect(cartAfterHomeReorder.items[0].unitPriceSnapshot).not.toBe(53600);

    // 2. /orders route: verify JJ-ORD-2718 display and item reorder canonical pricing
    await page.goto("/orders");
    await page.evaluate(() => window.localStorage.removeItem("caratcraft_cart_v1"));
    const ord2718Block = page.locator("div.divide-y > div.p-6", { hasText: "JJ-ORD-2718" });
    await expect(ord2718Block).toContainText("₹1,48,200");
    await ord2718Block.getByRole("button", { name: /View 2 Items/i }).click();
    await expect(ord2718Block).toContainText("Noor Classic Diamond Tennis Bracelet");
    await expect(ord2718Block).toContainText("JJ-BR-401");
    await expect(ord2718Block).toContainText("HUID-19W5C7");
    await expect(ord2718Block).toContainText("₹94,600");
    await expect(ord2718Block).toContainText("Iris Emerald Drop Earrings");
    await expect(ord2718Block).toContainText("JJ-ER-203");
    await expect(ord2718Block).toContainText("HUID-19W5C9");
    await expect(ord2718Block).toContainText("₹53,600");
    await expect(ord2718Block.getByRole("button", { name: "Unavailable" })).toBeDisabled();
    await ord2718Block.getByRole("button", { name: "Reorder Item" }).click();

    const cartAfterOrdersReorder = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}")
    );
    expect(cartAfterOrdersReorder.items).toHaveLength(1);
    expect(cartAfterOrdersReorder.items[0].productId).toBe("prod-b01");
    expect(cartAfterOrdersReorder.items[0].unitPriceSnapshot).toBe(145000);

    // 3. Homepage /?order=JJ-ORD-2718#track-order aligns with JJ-ORD-2718
    await page.goto("/?order=JJ-ORD-2718#track-order");
    const trackResult = page.getByTestId("track-order-result");
    await expect(trackResult).toContainText("JJ-ORD-2718");
    await expect(trackResult).toContainText("Noor Classic Diamond Tennis Bracelet");
    await expect(trackResult).toContainText("Iris Emerald Drop Earrings");
    await expect(trackResult).toContainText("₹1,48,200");
    await expect(trackResult).toContainText("HUID-19W5C7");
    await expect(trackResult).toContainText("HUID-19W5C9");
    await expect(trackResult).not.toContainText("22KT");
    await expect(trackResult).not.toContainText("₹94,600");

    // 4. Dedicated /track-order?order=JJ-ORD-2718 aligns with JJ-ORD-2718
    await page.goto("/track-order?order=JJ-ORD-2718");
    await expect(page.locator("main")).toContainText("JJ-ORD-2718");
    await expect(page.locator("main")).toContainText(
      "Noor Classic Diamond Tennis Bracelet & Iris Emerald Drop Earrings"
    );
    await expect(page.locator("main")).toContainText("HUID-19W5C7");
    await expect(page.locator("main")).toContainText("HUID-19W5C9");
    await expect(page.locator("main")).not.toContainText("22KT");

    // 5. Preserved tracking entries remain unchanged
    await page.goto("/?order=JJ-ORD-1042#track-order");
    await expect(trackResult).toContainText("Noor Celestial Diamond Band");
    await expect(trackResult).toContainText("₹73,619");

    await page.goto("/?order=JJ-ORD-3115#track-order");
    await expect(trackResult).toContainText("Virasat Classic Kundan Band");
    await expect(trackResult).toContainText("₹49,800");
  });
});
