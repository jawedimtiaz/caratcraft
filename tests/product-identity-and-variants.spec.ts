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
    expect(vvsEfProducts.length).toBeGreaterThan(0);
    for (const cat of vvsEfProducts) {
      const detail = getProductDetailBySlug(cat.slug)!;
      const res = resolveVariantPricing(detail, detail.variants[0], {
        metal: cat.metal,
        purity: cat.purity,
        diamondQuality: "VVS-EF",
        ringSize: detail.isRing ? detail.defaultRingSize : undefined,
      });
      expect(res.pricingSource).toBe("catalogue-vvs-ef-default");
      expect(res.isPurchasable).toBe(true);
      expect(res.sellingPricePreGst).toBe(cat.price);
      expect(res.gstAmount).toBe(Math.round(cat.price * 0.03));
      expect(res.totalWithGst).toBe(cat.price + Math.round(cat.price * 0.03));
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
});
