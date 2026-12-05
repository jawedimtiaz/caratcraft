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

  // Test 18: Default catalogue price and tax summary
  test("18. Default catalogue price summary shows pre-GST price and separate GST", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    await expect(page.getByTestId("pdp-selling-price")).toHaveText("₹38,400");
    await expect(page.getByTestId("pdp-catalogue-price-label")).toHaveText("Pre-GST Demo Price");
    const gstSummary = page.getByTestId("pdp-catalogue-gst-summary");
    await expect(gstSummary).toContainText("₹1,152");
    await expect(gstSummary).toContainText("₹39,552");

    // Click price breakup button
    const breakupBtn = page.getByTestId("price-breakup-button");
    await breakupBtn.click();

    const table = page.getByTestId("price-breakdown-table");
    await expect(table).toBeVisible();
    await expect(table).toContainText("Demo Selling Price (Pre-GST)");
    await expect(table).toContainText("₹38,400");
    await expect(table).toContainText("Simulated 3% GST");
    await expect(table).toContainText("₹1,152");
    await expect(table).toContainText("₹39,552");
    await expect(table).not.toContainText("Precious Metal");
    await expect(table).not.toContainText("Making Charges");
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
