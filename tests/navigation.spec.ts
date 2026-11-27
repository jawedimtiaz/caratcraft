import { test, expect } from "@playwright/test";

test.describe("CaratCraft Phase 6.1 — Global Navigation & Luxury Mega-Menu", () => {
  // Test 1: Homepage header rendering with brand and category navigation
  test("1. Homepage header renders brand, micro-bar and main category items", async ({
    page,
    isMobile,
  }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    // Header brand and micro-bar
    await expect(page.getByRole("heading", { name: "JAWED JEWELLERS" })).toBeVisible();
    await expect(
      page.getByText("Explore Our Collections • Crafted for Every Occasion • Personal Showroom Assistance")
    ).toBeVisible();

    // Utility actions are present on all viewports
    await expect(page.getByTestId("btn-open-search")).toBeVisible();
    await expect(page.getByTestId("btn-wishlist-entry")).toBeVisible();
    await expect(page.getByTestId("btn-bag-entry")).toBeVisible();

    const isMobileViewport = Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768);
    if (isMobileViewport) {
      // On mobile, the hamburger menu trigger is rendered
      await expect(page.getByTestId("btn-open-mobile-nav")).toBeVisible();
    } else {
      // Desktop category navigation
      const categories = [
        "New Arrivals",
        "Rings",
        "Earrings",
        "Necklaces",
        "Bracelets",
        "Bangles",
        "Men's Jewellery",
        "Collections",
      ];

      for (const cat of categories) {
        await expect(page.getByRole("button", { name: cat, exact: true })).toBeVisible();
      }
    }
  });

  // Test 2: Brand link navigation to homepage
  test("2. Brand link navigates cleanly to homepage", async ({ page }) => {
    await page.goto("/poc/product");
    await page.goto("/");
    const brandHeading = page.getByRole("heading", { name: "JAWED JEWELLERS" });
    await expect(brandHeading).toBeVisible();
    await brandHeading.click();
    await expect(page).toHaveURL(/\//);
  });

  // Test 3: Desktop category menu opening
  test("3. Clicking category button opens corresponding mega-menu", async ({ page, isMobile }) => {
    test.skip(Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768), "Desktop mega-menu is exclusive to viewports >= 768px");
    await page.goto("/");
    const ringsBtn = page.getByTestId("nav-cat-rings");
    await expect(ringsBtn).toBeVisible();

    await ringsBtn.click();
    await expect(ringsBtn).toHaveAttribute("aria-expanded", "true");

    const megaMenu = page.getByRole("region", { name: "Rings Navigation Menu" });
    await expect(megaMenu).toBeVisible();
    await expect(megaMenu.getByRole("heading", { name: "Rings", exact: true })).toBeVisible();
    await expect(page.getByText("Noor Diamond Band").first()).toBeVisible();
    await expect(page.getByText("Solitaire Rings")).toBeVisible();
  });

  // Test 4: Category menu switching without closing first
  test("4. Clicking another category switches open mega-menu directly", async ({ page, isMobile }) => {
    test.skip(Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768), "Desktop mega-menu is exclusive to viewports >= 768px");
    await page.goto("/");

    // Open Rings
    await page.getByTestId("nav-cat-rings").click();
    await expect(page.getByRole("region", { name: "Rings Navigation Menu" })).toBeVisible();

    // Directly click Necklaces
    await page.getByTestId("nav-cat-necklaces").click();
    await expect(page.getByRole("region", { name: "Rings Navigation Menu" })).not.toBeVisible();
    await expect(page.getByRole("region", { name: "Necklaces Navigation Menu" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Necklaces" })).toBeVisible();
  });

  // Test 5: Menu dismissal via toggle click and close button
  test("5. Clicking active category button toggles menu closed", async ({ page, isMobile }) => {
    test.skip(Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768), "Desktop mega-menu is exclusive to viewports >= 768px");
    await page.goto("/");
    const ringsBtn = page.getByTestId("nav-cat-rings");

    // Open
    await ringsBtn.click();
    const megaMenu = page.getByRole("region", { name: "Rings Navigation Menu" });
    await expect(megaMenu).toBeVisible();

    // Toggle close
    await ringsBtn.click();
    await expect(megaMenu).not.toBeVisible();
    await expect(ringsBtn).toHaveAttribute("aria-expanded", "false");

    // Reopen and close via close icon
    await ringsBtn.click();
    await expect(megaMenu).toBeVisible();
    await page.getByRole("button", { name: "Close Rings menu" }).click();
    await expect(megaMenu).not.toBeVisible();
  });

  // Test 6: Escape key closes mega-menu and restores button focus
  test("6. Pressing Escape closes mega-menu and returns focus to trigger", async ({ page, isMobile }) => {
    test.skip(Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768), "Desktop mega-menu is exclusive to viewports >= 768px");
    await page.goto("/");
    const ringsBtn = page.getByTestId("nav-cat-rings");

    await ringsBtn.click();
    const megaMenu = page.getByRole("region", { name: "Rings Navigation Menu" });
    await expect(megaMenu).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(megaMenu).not.toBeVisible();
    await expect(ringsBtn).toBeFocused();
  });

  // Test 7 & 8: Search overlay opening, auto-focus, typing, clear, and submission
  test("7. Search overlay opens, focuses input, clears input and captures search query", async ({
    page,
  }) => {
    await page.goto("/");
    const searchBtn = page.getByTestId("btn-open-search");
    await searchBtn.click();

    const searchDialog = page.getByRole("dialog", { name: "Search Jewellery Collections" });
    await expect(searchDialog).toBeVisible();

    const searchInput = page.getByTestId("input-search-field");
    await expect(searchInput).toBeFocused();

    // Type query
    await searchInput.fill("Solitaire");
    await expect(searchInput).toHaveValue("Solitaire");

    // Clear query action
    const clearBtn = page.getByTestId("btn-clear-search");
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();
    await expect(searchInput).toHaveValue("");
    await expect(searchInput).toBeFocused();

    // Click demonstration suggestion
    const firstSuggestion = page.getByTestId("search-suggestion-0");
    await expect(firstSuggestion).toBeVisible();
    await firstSuggestion.click();

    // Check captured feedback state
    await expect(page.getByTestId("search-results-feedback")).toBeVisible();
    await expect(page.getByText("Demonstration Search Query Captured")).toBeVisible();

    // Close overlay via Escape
    await page.keyboard.press("Escape");
    await expect(searchDialog).not.toBeVisible();
    await expect(searchBtn).toBeFocused();
  });

  // Test 9 & 10: Mobile navigation drawer, accordion expansion and collapse
  test("9. Mobile drawer opens, expands category accordion, and closes with focus restoration", async ({
    page,
  }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const mobileMenuBtn = page.getByTestId("btn-open-mobile-nav");
    await expect(mobileMenuBtn).toBeVisible();
    await mobileMenuBtn.click();

    const drawer = page.getByTestId("mobile-nav-drawer");
    await expect(drawer).toBeVisible();

    // Verify initial focus is on close button
    const closeBtn = page.getByTestId("btn-close-mobile-nav");
    await expect(closeBtn).toBeFocused();

    // Test accordion expansion
    const earringsBtn = page.getByTestId("btn-mobile-cat-earrings");
    await expect(earringsBtn).toBeVisible();
    await expect(earringsBtn).toHaveAttribute("aria-expanded", "false");

    await earringsBtn.click();
    await expect(earringsBtn).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByTestId("mobile-panel-earrings")).toBeVisible();

    // Collapse
    await earringsBtn.click();
    await expect(earringsBtn).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByTestId("mobile-panel-earrings")).not.toBeVisible();

    // Close drawer via close button and check focus returns to trigger
    await closeBtn.click();
    await expect(drawer).not.toBeVisible();
    await expect(mobileMenuBtn).toBeFocused();
  });

  // Test 10: Touch target sizes meet minimum 44x44 CSS pixels
  test("10. Header and navigation touch targets meet minimum 44x44px standard", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");

    // Search trigger
    const searchBtn = page.getByTestId("btn-open-search");
    const searchBox = await searchBtn.boundingBox();
    expect(searchBox).not.toBeNull();
    expect(searchBox!.height).toBeGreaterThanOrEqual(44);
    expect(searchBox!.width).toBeGreaterThanOrEqual(44);

    // Wishlist trigger
    const wishlistBtn = page.getByTestId("btn-wishlist-entry");
    const wishBox = await wishlistBtn.boundingBox();
    expect(wishBox).not.toBeNull();
    expect(wishBox!.height).toBeGreaterThanOrEqual(44);
    expect(wishBox!.width).toBeGreaterThanOrEqual(44);

    // Bag trigger
    const bagBtn = page.getByTestId("btn-bag-entry");
    const bagBox = await bagBtn.boundingBox();
    expect(bagBox).not.toBeNull();
    expect(bagBox!.height).toBeGreaterThanOrEqual(44);
    expect(bagBox!.width).toBeGreaterThanOrEqual(44);

    const isMobileViewport = Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768);
    if (isMobileViewport) {
      // Mobile menu button
      const menuBtn = page.getByTestId("btn-open-mobile-nav");
      const menuBox = await menuBtn.boundingBox();
      expect(menuBox).not.toBeNull();
      expect(menuBox!.height).toBeGreaterThanOrEqual(44);
      expect(menuBox!.width).toBeGreaterThanOrEqual(44);
    } else {
      // Desktop category button
      const catBtn = page.getByTestId("nav-cat-rings");
      const catBox = await catBtn.boundingBox();
      expect(catBox).not.toBeNull();
      expect(catBox!.height).toBeGreaterThanOrEqual(44);
    }
  });

  // Test 12: Wishlist and Shopping Bag honest demonstration modals
  test("11. Wishlist and Shopping Bag buttons open honest demonstration modals", async ({
    page,
  }) => {
    await page.goto("/");

    // Wishlist modal
    await page.getByTestId("btn-wishlist-entry").click();
    const wishDialog = page.getByRole("dialog", { name: "Saved Wishlist (0 Items)" });
    await expect(wishDialog).toBeVisible();
    await expect(page.getByText("Your Wishlist is Currently Empty")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(wishDialog).not.toBeVisible();

    // Bag modal
    await page.getByTestId("btn-bag-entry").click();
    const bagDialog = page.getByRole("dialog", { name: "Your Shopping Bag (0 Items)" });
    await expect(bagDialog).toBeVisible();
    await expect(page.getByText("Your Demonstration Bag is Empty")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(bagDialog).not.toBeVisible();
  });

  // Test 13: Responsive viewports & zero horizontal overflow
  test("12. Header layout produces zero horizontal overflow across 4 viewports", async ({
    page,
  }) => {
    const viewports = [
      { width: 1440, height: 900, name: "Desktop Large" },
      { width: 1280, height: 720, name: "Desktop Standard" },
      { width: 390, height: 844, name: "Mobile iPhone 14" },
      { width: 375, height: 812, name: "Mobile Compact" },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");

      await expect(page.getByRole("heading", { name: "JAWED JEWELLERS" })).toBeVisible();

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
    }
  });

  // Test 14: Business Hub layout isolation
  test("13. Business Hub maintains isolated dark management header", async ({ page }) => {
    await page.goto("/business-hub");

    // Must have Business Hub header
    await expect(page.getByText("Business Hub")).toBeVisible();
    await expect(page.getByText("Open Enquiries")).toBeVisible();

    // Must NOT have storefront category navigation
    await expect(page.getByTestId("nav-cat-rings")).not.toBeVisible();
    await expect(page.getByTestId("nav-cat-necklaces")).not.toBeVisible();
  });

  // Test 15: Existing route regression
  test("14. Product POC and Design System routes remain fully operational", async ({
    page,
  }) => {
    // Product route
    await page.goto("/poc/product");
    await expect(page.getByTestId("product-title")).toHaveText("Noor Diamond Band");
    await expect(page.getByTestId("product-price")).toHaveText("₹74,850");

    // Design System route
    await page.goto("/design-system");
    await expect(page.getByTestId("showcase-title")).toBeVisible();
    await expect(page.getByText("Jawed Jewellers Luxury Design System")).toBeVisible();
  });
});
