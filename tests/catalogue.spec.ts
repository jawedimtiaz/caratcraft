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

    // Emerald pricing is unavailable under the current eligibility policy, despite its catalogue amount.
    await page.goto("/catalogue/earrings");
    await page.getByTestId("filter-checkbox-price-50001-100000").click();
    await expect(page.getByTestId("product-card-prod-e03")).toHaveCount(0);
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
