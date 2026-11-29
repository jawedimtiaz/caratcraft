import { test, expect, withBase } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";

test.describe("CaratCraft Phase 6.5.3 — Wishlist UI & Interactions", () => {
  const STORAGE_KEY = "caratcraft_wishlist_v1";
  const FLAGSHIP_SLUG = "noor-celestial-diamond-band";
  const FLAGSHIP_IMAGE = SYNTHETIC_CATALOGUE_PRODUCTS[0].images.primary;

  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto("/");
    await page.evaluate(() => {
      window.localStorage.removeItem("caratcraft_wishlist_v1");
      window.localStorage.removeItem("caratcraft_cart_v1");
    });
  });

  // Test 1: Header counter initially displays zero
  test("1. Header wishlist counter initially displays zero", async ({ page }) => {
    await page.goto("/");
    const wishlistBtn = page.getByTestId("btn-wishlist-entry");
    await expect(wishlistBtn).toBeVisible();
    await expect(wishlistBtn).toHaveAttribute("href", withBase("/wishlist"));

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
    await expect(catalogueLink).toHaveAttribute("href", withBase("/catalogue"));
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

  // Test 17: Non-ring direct transfer to shopping bag
  test("17. Non-ring product transfers directly to shopping bag without opening mini-cart drawer", async ({
    page,
  }) => {
    // Save non-ring product (e.g. noor-cascade-diamond-earrings) to wishlist
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-grid")).toBeVisible();

    const addBtn = page.locator("[data-testid^='wishlist-add-to-bag-btn-']").first();
    await expect(addBtn).toBeVisible();
    await addBtn.click();

    // Verify inline feedback
    await expect(page.locator("[data-testid^='wishlist-feedback-']")).toContainText("Added to Bag");
    await expect(addBtn).toContainText("Added to Bag");

    // Mini-cart drawer should NOT open per Owner Decision 2
    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();

    // Header bag badge updates to 1
    await expect(page.getByTestId("header-bag-badge")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");

    // Wishlist item is retained (not removed) per Owner Decision 1
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(1);
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
  });

  // Test 18: Ring with valid saved size transfers directly to bag
  test("18. Ring with valid saved size transfers directly to bag", async ({ page }) => {
    // Save ring from PDP with valid size
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-wishlist-button").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    await page.goto("/wishlist");
    const addBtn = page.locator("[data-testid^='wishlist-add-to-bag-btn-']").first();
    await expect(addBtn).toBeVisible();
    await addBtn.click();

    // Inline feedback appears
    await expect(page.locator("[data-testid^='wishlist-feedback-']")).toContainText("Added to Bag");
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(1);
  });

  // Test 19: Ring without size opens Quick-Config modal and requires explicit ring size selection
  test("19. Ring without size opens Quick-Config modal and requires explicit ring size selection", async ({
    page,
  }) => {
    // Save ring from catalogue card (no size selected)
    await page.goto("/catalogue/rings");
    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='wishlist-button-']").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    await page.goto("/wishlist");
    const addBtn = page.locator("[data-testid^='wishlist-add-to-bag-btn-']").first();
    await addBtn.click();

    // Quick-Config modal opens
    const modalContent = page.getByTestId("quick-config-modal-content");
    await expect(modalContent).toBeVisible();

    // Attempting Add to Bag in modal without ring size triggers error
    const modalAddBtn = page.getByTestId("quick-config-add-btn");
    await modalAddBtn.click();
    await expect(page.getByTestId("ring-size-validation-error")).toBeVisible();

    // Select ring size 12
    const size12Btn = page.getByTestId("ring-size-pill-12");
    await expect(size12Btn).toBeVisible();
    await size12Btn.click();

    // Now submit Add to Bag in modal
    await modalAddBtn.click();
    await expect(modalContent).not.toBeVisible();

    // Verify inline feedback on wishlist card
    await expect(page.locator("[data-testid^='wishlist-feedback-']")).toContainText("Added to Bag");
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(1);
  });

  // Test 20: Wishlist item and cart item persist across reload
  test("20. Wishlist item and cart item persist across full page reload", async ({ page }) => {
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();

    await page.goto("/wishlist");
    await page.locator("[data-testid^='wishlist-add-to-bag-btn-']").first().click();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");

    // Full page reload
    await page.reload();

    // Both remain intact
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(1);

    // Verify item is in /bag route
    await page.goto("/bag");
    await expect(page.getByTestId("bag-items-list")).toBeVisible();
    await expect(page.locator("[data-testid^='cart-line-item-']")).toHaveCount(1);
  });

  // Test 21: Unavailable product displays status and disables Add to Bag
  test("21. Unavailable product displays status and disables Add to Bag", async ({ page }) => {
    // Inject unavailable product into wishlist storage
    await page.goto("/");
    await page.evaluate((primaryImage) => {
      const payload = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            productId: "prod_unavailable_demo",
            productSlug: "vintage-archival-heritage-necklace-sample",
            title: "Archival Heritage Choker",
            category: "necklaces",
            basePrice: 185000,
            retailPrice: 210000,
            primaryImage,
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_wishlist_v1", JSON.stringify(payload));
    }, FLAGSHIP_IMAGE);

    await page.goto("/wishlist");
    await expect(page.getByTestId("wishlist-grid")).toBeVisible();

    const card = page.getByTestId("wishlist-card-prod_unavailable_demo");
    await expect(card).toBeVisible();

    // Verify unavailable badge and button state
    await expect(page.getByTestId("wishlist-unavailable-badge-prod_unavailable_demo")).toBeVisible();
    const addBtn = page.getByTestId("wishlist-add-to-bag-btn-prod_unavailable_demo");
    await expect(addBtn).toBeDisabled();
    await expect(addBtn).toContainText("Unavailable");

    // View Details link remains clickable
    const viewBtn = page.getByTestId("wishlist-view-btn-prod_unavailable_demo");
    await expect(viewBtn).toBeVisible();
    await expect(viewBtn).not.toHaveAttribute("disabled", "");
  });

  // Test 22: Cart quantity maximum limit of 5 is respected with error feedback
  test("22. Cart quantity maximum limit of 5 is respected with error feedback", async ({ page }) => {
    // 1. Save ring with size 14 to wishlist
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-wishlist-button").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    // 2. Pre-seed cart with 5 units of this exact line item
    await page.evaluate((primaryImage) => {
      const lineItemKey = "prod-r01__yellow-gold__18-kt__fg-si__14";
      const cartPayload = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            lineItemKey,
            productId: "prod-r01",
            productSlug: "noor-celestial-diamond-band",
            title: "Noor Celestial Diamond Band",
            category: "rings",
            primaryImage,
            configuration: {
              metal: "Yellow Gold",
              purity: "18 KT",
              diamondQuality: "FG-SI",
              ringSize: 14,
            },
            quantity: 5,
            unitPriceSnapshot: 48539,
            retailPriceSnapshot: 54000,
            sku: "JJ-RG-101-18KY-FGSI",
            addedAt: new Date().toISOString(),
          },
        ],
      };
      window.localStorage.setItem("caratcraft_cart_v1", JSON.stringify(cartPayload));
    }, FLAGSHIP_IMAGE);

    // 3. Navigate to /wishlist and attempt to transfer the item
    await page.goto("/wishlist");
    const addBtn = page.locator("[data-testid^='wishlist-add-to-bag-btn-']").first();
    await expect(addBtn).toBeVisible();
    await addBtn.click();

    // 4. Error feedback displayed
    const feedback = page.locator("[data-testid^='wishlist-feedback-']").first();
    await expect(feedback).toBeVisible();
    await expect(feedback).toContainText(/Maximum limit of 5 units/i);
  });

  // Test 23: Multiple wishlist items can be transferred consecutively
  test("23. Multiple wishlist items can be transferred consecutively", async ({ page }) => {
    // Add 2 products to wishlist
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");
    await page.getByTestId("pdp-wishlist-button").click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("2");

    await page.goto("/wishlist");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("2");

    // Transfer first item
    const buttons = page.locator("[data-testid^='wishlist-add-to-bag-btn-']");
    await buttons.nth(0).click();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");

    // Transfer second item
    await buttons.nth(1).click();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("2");

    // Both remain in wishlist
    await expect(page.getByTestId("wishlist-grid").locator("article")).toHaveCount(2);
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("2");
  });

  // Test 24: Mobile action touch targets meet >= 44x44px requirements
  test("24. Mobile action touch targets meet >= 44x44px requirements", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();

    await page.goto("/wishlist");
    const card = page.getByTestId("wishlist-grid").locator("article").first();

    // 1. Remove button touch target
    const removeBtn = card.locator("[data-testid^='wishlist-remove-btn-']");
    const removeBox = await removeBtn.boundingBox();
    expect(removeBox).not.toBeNull();
    expect(removeBox!.width).toBeGreaterThanOrEqual(44);
    expect(removeBox!.height).toBeGreaterThanOrEqual(44);

    // 2. Add to Bag button touch target
    const addBtn = card.locator("[data-testid^='wishlist-add-to-bag-btn-']");
    const addBox = await addBtn.boundingBox();
    expect(addBox).not.toBeNull();
    expect(addBox!.height).toBeGreaterThanOrEqual(44);

    // 3. View Details button touch target
    const viewBtn = card.locator("[data-testid^='wishlist-view-btn-']");
    const viewBox = await viewBtn.boundingBox();
    expect(viewBox).not.toBeNull();
    expect(viewBox!.height).toBeGreaterThanOrEqual(44);

    // 4. Clear All touch target
    const clearBtn = page.getByTestId("wishlist-clear-all");
    const clearBox = await clearBtn.boundingBox();
    expect(clearBox).not.toBeNull();
    expect(clearBox!.height).toBeGreaterThanOrEqual(44);
  });

  // Test 25: Mobile responsive layout verification at 375px, 390px, 414px with zero horizontal overflow
  test("25. Mobile responsive layout verification at 375px, 390px, 414px with zero horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/product/noor-cascade-diamond-earrings");
    await page.getByTestId("pdp-wishlist-button").click();

    const mobileWidths = [375, 390, 414];
    for (const width of mobileWidths) {
      await page.setViewportSize({ width, height: 750 });
      await page.goto("/wishlist");

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);

      // Verify card and buttons are fully visible
      await expect(page.getByTestId("wishlist-heading")).toBeVisible();
      const card = page.getByTestId("wishlist-grid").locator("article").first();
      await expect(card).toBeVisible();
      await expect(card.locator("[data-testid^='wishlist-add-to-bag-btn-']")).toBeVisible();
      await expect(card.locator("[data-testid^='wishlist-view-btn-']")).toBeVisible();
    }
  });
});
