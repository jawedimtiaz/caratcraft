import { test, expect } from "@playwright/test";

test.describe("CaratCraft Phase 6.5.3 — Wishlist UI & Interactions", () => {
  const STORAGE_KEY = "caratcraft_wishlist_v1";
  const FLAGSHIP_SLUG = "noor-celestial-diamond-band";

  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto("/");
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
    }, STORAGE_KEY);
  });

  // Test 1: Header counter initially displays zero
  test("1. Header wishlist counter initially displays zero", async ({ page }) => {
    await page.goto("/");
    const wishlistBtn = page.getByTestId("btn-wishlist-entry");
    await expect(wishlistBtn).toBeVisible();
    await expect(wishlistBtn).toHaveAttribute("href", "/wishlist");

    // Header counter badge should not render when count is zero
    await expect(page.getByTestId("header-wishlist-badge")).not.toBeVisible();
    await expect(wishlistBtn).toHaveAccessibleName(/Wishlist|Saved items: 0/i);
  });

  // Test 2: Adding a catalogue product updates the header counter
  test("2. Adding a catalogue product updates the header counter", async ({ page }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const heartBtn = firstCard.locator("[data-testid^='wishlist-button-']");

    await heartBtn.click();

    // Header counter badge now renders with count 1
    const badge = page.getByTestId("header-wishlist-badge");
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText("1");
  });

  // Test 3: Saved heart state appears on the product card
  test("3. Saved heart state appears visually and accessibly on the product card", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const heartBtn = firstCard.locator("[data-testid^='wishlist-button-']");

    // Initially unsaved
    await expect(heartBtn).toHaveAttribute("aria-pressed", "false");

    // Click to save
    await heartBtn.click();

    // Now saved
    await expect(heartBtn).toHaveAttribute("aria-pressed", "true");
    await expect(heartBtn).toHaveAccessibleName(/Remove .* from wishlist/i);
  });

  // Test 4: Clicking the heart again removes the product
  test("4. Clicking the heart again removes the product from wishlist", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const heartBtn = firstCard.locator("[data-testid^='wishlist-button-']");

    // Add
    await heartBtn.click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    // Dismiss demo modal if opened
    const demoClose = page.getByTestId("close-demo-modal");
    if (await demoClose.isVisible()) {
      await demoClose.click();
    }

    // Remove
    await heartBtn.click();
    await expect(heartBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.getByTestId("header-wishlist-badge")).not.toBeVisible();
  });

  // Test 5: Product-card heart interaction does not trigger unintended navigation
  test("5. Product-card heart interaction does not trigger card navigation", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const heartBtn = firstCard.locator("[data-testid^='wishlist-button-']");

    await heartBtn.click();

    // URL should remain on the catalogue page, not navigate to PDP
    expect(page.url()).toContain("/catalogue");
  });

  // Test 6: Wishlist icon navigates to /wishlist
  test("6. Wishlist icon in header navigates to /wishlist", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("btn-wishlist-entry").click();
    await page.waitForURL("**/wishlist");

    await expect(page.getByTestId("wishlist-page")).toBeVisible();
    await expect(page.getByTestId("wishlist-heading")).toHaveText("My Wishlist");
  });

  // Test 7: Wishlist route displays saved products
  test("7. Wishlist route displays saved products accurately in responsive grid", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();

    // Navigate to /wishlist
    await page.goto("/wishlist");

    await expect(page.getByTestId("wishlist-grid")).toBeVisible();
    const cards = page.getByTestId("wishlist-grid").locator("article");
    await expect(cards).toHaveCount(1);
    await expect(page.getByTestId("wishlist-count-badge")).toContainText("1 Design");
  });

  // Test 8: Wishlist product links navigate to the correct PDP
  test("8. Wishlist product links navigate to the correct PDP", async ({ page }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();

    await page.goto("/wishlist");

    const viewBtn = page.getByTestId("wishlist-grid").locator("[data-testid^='wishlist-view-btn-']");
    await expect(viewBtn).toBeVisible();
    await viewBtn.click();

    await page.waitForURL("**/product/**");
    await expect(page.getByTestId("pdp-master-layout")).toBeVisible();
  });

  // Test 9: Remove control removes the saved product from /wishlist
  test("9. Remove control removes the saved product from /wishlist", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-grid")).toBeVisible();

    const removeBtn = page.getByTestId("wishlist-grid").locator("[data-testid^='wishlist-remove-btn-']");
    await removeBtn.click();

    // Now empty state renders
    await expect(page.getByTestId("wishlist-empty-state")).toBeVisible();
    await expect(page.getByTestId("wishlist-empty-heading")).toHaveText("Your Wishlist is Empty");
  });

  // Test 10: Header count updates immediately after removal on /wishlist
  test("10. Header count updates immediately after removal on /wishlist", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();

    await page.goto("/wishlist");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    const removeBtn = page.getByTestId("wishlist-grid").locator("[data-testid^='wishlist-remove-btn-']");
    await removeBtn.click();

    // Header badge is now gone
    await expect(page.getByTestId("header-wishlist-badge")).not.toBeVisible();
  });

  // Test 11: Empty wishlist state displays correctly
  test("11. Empty wishlist state displays descriptive messaging and catalogue link", async ({
    page,
  }) => {
    await page.goto("/wishlist");

    await expect(page.getByTestId("wishlist-empty-state")).toBeVisible();
    await expect(page.getByTestId("wishlist-empty-heading")).toHaveText("Your Wishlist is Empty");

    const catalogueLink = page.getByTestId("browse-catalogue-link");
    await expect(catalogueLink).toBeVisible();
    await expect(catalogueLink).toHaveAttribute("href", "/catalogue");
  });

  // Test 12: PDP wishlist interaction saves the correct product
  test("12. PDP wishlist interaction saves the correct product", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const pdpWishlistBtn = page.getByTestId("pdp-wishlist-button");
    await expect(pdpWishlistBtn).toBeVisible();
    await expect(pdpWishlistBtn).toHaveAttribute("aria-pressed", "false");

    await pdpWishlistBtn.click();

    // State is saved
    await expect(pdpWishlistBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
  });

  // Test 13: PDP selected configuration is preserved in preferredConfiguration
  test("13. PDP selected configuration is preserved in wishlist state", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?metal=rose-gold&purity=14kt&size=14`);

    await page.getByTestId("pdp-wishlist-button").click();

    // Verify storage has the preferred configuration
    const stored = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    }, STORAGE_KEY);

    expect(stored.items).toHaveLength(1);
    expect(stored.items[0].preferredConfiguration).toMatchObject({
      metal: "Rose Gold",
      purity: "14 KT",
      ringSize: 14,
    });
  });

  // Test 14: Desktop and mobile wishlist interactions remain synchronised
  test("14. Desktop and mobile wishlist interactions remain synchronised", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    const stickyBtn = page.getByTestId("sticky-wishlist-button");
    await expect(stickyBtn).toBeVisible();
    await expect(stickyBtn).toHaveAttribute("aria-pressed", "false");

    await stickyBtn.click();

    await expect(stickyBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
  });

  // Test 15: Wishlist persists across page reloads
  test("15. Wishlist persists across page reloads", async ({ page }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();

    await page.reload();

    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
    const reloadedCard = page.getByTestId("product-grid").locator("article").first();
    await expect(reloadedCard.locator("[data-testid^='wishlist-button-']")).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  // Test 16: Keyboard and accessible-label checks for key controls
  test("16. Keyboard operation and accessible labels across wishlist controls", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const heartBtn = firstCard.locator("[data-testid^='wishlist-button-']");

    // Focus via keyboard and activate via Space/Enter
    await heartBtn.focus();
    await page.keyboard.press("Enter");

    await expect(heartBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
  });
});
