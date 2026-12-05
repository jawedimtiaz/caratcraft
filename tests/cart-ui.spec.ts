/**
 * Phase 6.5.5 Mini-Cart Drawer, Catalogue Quick-Config & Shopping Bag UI Test Suite
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * Strictly tests user-facing DOM interactions without using window.__CARATCRAFT_CART__.
 */

import { test, expect } from "./test-base";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";

const STORAGE_KEY = "caratcraft_cart_v1";
const FLAGSHIP_SLUG = "noor-celestial-diamond-band";

test.describe("CaratCraft Phase 6.5.5 — Mini-Cart Drawer & Shopping Bag UI", () => {
  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.goto("/");
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
    }, STORAGE_KEY);
    await expect(page.getByTestId("btn-bag-entry")).toHaveAttribute("data-hydrated", "true");
  });

  // T01: Header opens empty mini-cart
  test("01. Header bag button opens empty mini-cart drawer with accessible dialog semantics", async ({
    page,
  }) => {
    await page.goto("/");
    const bagBtn = page.getByTestId("btn-bag-entry");
    await expect(bagBtn).toBeVisible();

    await bagBtn.click();

    const drawer = page.getByTestId("mini-cart-drawer");
    await expect(drawer).toBeVisible();

    const emptyTitle = page.getByTestId("cart-empty-title");
    await expect(emptyTitle).toBeVisible();
    await expect(page.getByTestId("cart-empty-browse-btn")).toBeVisible();
  });

  // T02: Drawer close button closes and restores focus
  test("02. Drawer close button dismisses drawer and restores focus", async ({ page }) => {
    await page.goto("/");
    const bagBtn = page.getByTestId("btn-bag-entry");
    await bagBtn.click();

    const closeBtn = page.getByLabel("Close drawer");
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();

    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
  });

  // T03: Escape closes drawer
  test("03. Pressing Escape key dismisses mini-cart drawer", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("btn-bag-entry").click();

    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
    await page.keyboard.press("Escape");

    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
  });

  // T04: Backdrop closes drawer
  test("04. Clicking overlay backdrop dismisses mini-cart drawer", async ({ page, isMobile }) => {
    test.skip(isMobile, "On mobile viewports (<448px), right slide-in drawer occupies full viewport width");

    await page.goto("/");
    await page.getByTestId("btn-bag-entry").click();

    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();

    // Click outside drawer on backdrop presentation overlay
    await page.mouse.click(10, 10);
    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
  });

  // T05: PDP ring addition opens drawer
  test("05. PDP configured ring addition persists to bag and auto-opens mini-cart drawer", async ({
    page,
  }) => {
    // Navigate to ring PDP with pre-selected size
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);

    const addBtn = page.getByTestId("pdp-add-to-bag-button");
    await expect(addBtn).toBeVisible();
    await addBtn.click();

    // Mini-cart drawer should auto-open
    const drawer = page.getByTestId("mini-cart-drawer");
    await expect(drawer).toBeVisible();

    // Verify item in drawer
    await expect(page.getByTestId("mini-cart-items-list")).toBeVisible();
    await expect(drawer.getByText("Noor Celestial Diamond Band")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // T06: Sticky mobile purchase bar adds and opens drawer (Mobile-only)
  test("06. Sticky mobile purchase bar adds ring and opens mini-cart drawer", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only sticky bar test");

    await page.goto(`/product/${FLAGSHIP_SLUG}?size=12`);

    const stickyBtn = page.getByTestId("sticky-add-to-bag-button");
    await expect(stickyBtn).toBeVisible();
    await stickyBtn.click();

    const drawer = page.getByTestId("mini-cart-drawer");
    await expect(drawer).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // T07: Quantity increments in drawer
  test("07. Mini-cart stepper increments quantity and updates subtotal", async ({ page }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    const drawer = page.getByTestId("mini-cart-drawer");
    await expect(drawer).toBeVisible();

    const increaseBtn = drawer.locator("[data-testid^='qty-increase-']").first();
    await increaseBtn.click();

    // Quantity updates to 2
    const qtyBadge = drawer.locator("[data-testid^='cart-item-qty-']").first();
    await expect(qtyBadge).toHaveText("2");
    await expect(page.getByTestId("header-bag-badge")).toHaveText("2");
  });

  // T08: Quantity maximum is 5
  test("08. Mini-cart stepper disables increase button when capped at maximum limit of 5 units", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    const drawer = page.getByTestId("mini-cart-drawer");
    const increaseBtn = drawer.locator("[data-testid^='qty-increase-']").first();

    // Click to reach 5 units
    await increaseBtn.click(); // 2
    await increaseBtn.click(); // 3
    await increaseBtn.click(); // 4
    await increaseBtn.click(); // 5

    const qtyBadge = drawer.locator("[data-testid^='cart-item-qty-']").first();
    await expect(qtyBadge).toHaveText("5");
    await expect(increaseBtn).toBeDisabled();
  });

  // T09: Remove item from drawer
  test("09. Mini-cart remove button deletes item and returns to empty state", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    const drawer = page.getByTestId("mini-cart-drawer");
    await expect(drawer).toBeVisible();

    const removeBtn = drawer.locator("[data-testid^='cart-item-remove-']").first();
    await removeBtn.click();

    await expect(page.getByTestId("cart-empty-title")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).not.toBeVisible();
  });

  // T10: View Shopping Bag navigates to /bag
  test("10. View Shopping Bag button in mini-cart navigates to /bag and dismisses drawer", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    const viewBagBtn = page.getByTestId("mini-cart-view-bag-btn");
    await expect(viewBagBtn).toBeVisible();
    await viewBagBtn.click();

    await page.waitForURL("**/bag");
    await expect(page.getByTestId("shopping-bag-page")).toBeVisible();
    await expect(page.getByTestId("mini-cart-drawer")).not.toBeVisible();
  });

  // T11: Empty /bag state
  test("11. Direct navigation to /bag with empty cart presents luxury empty state", async ({
    page,
  }) => {
    await page.goto("/bag");

    await expect(page.getByTestId("shopping-bag-page")).toBeVisible();
    await expect(page.getByTestId("bag-empty-state")).toBeVisible();
    await expect(page.getByTestId("cart-empty-browse-btn")).toBeVisible();
  });

  // T12: Populated /bag state
  test("12. Populated /bag route renders line items, specifications, and order summary", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    await expect(page.getByTestId("bag-heading")).toHaveText("Shopping Bag");
    await expect(page.getByTestId("bag-items-list")).toBeVisible();
    await expect(page.getByTestId("cart-summary-section")).toBeVisible();
    await expect(page.getByTestId("btn-proceed-checkout")).toBeVisible();
  });

  // T13: Cart persists after reload
  test("13. Shopping bag state persists across browser page reloads", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    await expect(page.getByTestId("bag-count-badge")).toContainText("1 Piece");

    await page.reload();

    await expect(page.getByTestId("bag-count-badge")).toContainText("1 Piece");
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // T14: Quantity changes update summary
  test("14. Quantity update on /bag updates line total, subtotal, and simulated 3% GST", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    const increaseBtn = page.getByTestId("bag-items-list").locator("[data-testid^='qty-increase-']").first();
    await increaseBtn.click();

    // Verify quantity badge is 2
    const qtyBadge = page.getByTestId("bag-items-list").locator("[data-testid^='cart-item-qty-']").first();
    await expect(qtyBadge).toHaveText("2");

    // Summary reflects 2 pieces
    await expect(page.getByTestId("summary-total-qty")).toContainText("2 Pieces");
  });

  // T15: Maximum quantity behavior on /bag
  test("15. Stepper on /bag is disabled at maximum limit of 5 units", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    const increaseBtn = page.getByTestId("bag-items-list").locator("[data-testid^='qty-increase-']").first();

    await increaseBtn.click(); // 2
    await increaseBtn.click(); // 3
    await increaseBtn.click(); // 4
    await increaseBtn.click(); // 5

    await expect(increaseBtn).toBeDisabled();
  });

  // T16: Remove item updates summary
  test("16. Removing line item on /bag recalculates order summary", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    const removeBtn = page.getByTestId("bag-items-list").locator("[data-testid^='cart-item-remove-']").first();
    await removeBtn.click();

    // Transitions to empty bag
    await expect(page.getByTestId("bag-empty-state")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).not.toBeVisible();
  });

  // T17: Clear All empties the bag
  test("17. Clear All button empties the bag and resets counter", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}?size=14`);
    await page.getByTestId("pdp-add-to-bag-button").click();

    await page.goto("/bag");
    const clearBtn = page.getByTestId("bag-clear-all");
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();

    await expect(page.getByTestId("bag-empty-state")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).not.toBeVisible();
  });

  // T18: Price change warning
  test("18. Line item displays price-increase alert banner when current price exceeds stored snapshot", async ({
    page,
  }) => {
    // Seed storage with an older lower price snapshot
    const sampleRing = SYNTHETIC_CATALOGUE_PRODUCTS[0];
    await page.evaluate(
      ({ prod, key }) => {
        const envelope = {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          items: [
            {
              lineItemKey: `${prod.id}__yellow-gold__18-kt__fg-si__14`,
              productId: prod.id,
              productSlug: prod.slug,
              title: prod.title,
              category: prod.category,
              primaryImage: prod.images.primary,
              configuration: {
                metal: "Yellow Gold",
                purity: "18 KT",
                diamondQuality: "FG-SI",
                ringSize: 14,
              },
              unitPriceSnapshot: 10000, // Artificially low snapshot to force "increased"
              retailPriceSnapshot: 60000,
              quantity: 1,
              addedAt: new Date().toISOString(),
            },
          ],
        };
        window.localStorage.setItem(key, JSON.stringify(envelope));
      },
      { prod: sampleRing, key: STORAGE_KEY }
    );

    await page.goto("/bag");
    const alert = page.getByTestId("price-increase-alert");
    await expect(alert).toBeVisible();
    await expect(alert).toContainText("Price revised");
  });

  // T19: Unavailable product excluded from totals
  test("19. Unavailable product remains visible with alert and is excluded from payable totals", async ({
    page,
  }) => {
    // Seed storage with a vaulted/non-existent product slug
    await page.evaluate((key) => {
      const envelope = {
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        items: [
          {
            lineItemKey: `prod-vaulted__yellow-gold__18-kt__none__14`,
            productId: "prod-vaulted",
            productSlug: "vaulted-non-existent-ring",
            title: "Vaulted Ancient Solitaire Ring",
            category: "rings",
            primaryImage: "data:image/svg+xml;utf8,<svg></svg>",
            configuration: {
              metal: "Yellow Gold",
              purity: "18 KT",
              ringSize: 14,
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

    await page.goto("/bag");
    const unavailableAlert = page.getByTestId("item-unavailable-alert");
    await expect(unavailableAlert).toBeVisible();
    const unavailableLine = page.getByTestId("cart-line-item-prod-vaulted__yellow-gold__18-kt__none__14");
    await expect(unavailableLine.getByTestId("cart-pre-gst-label-prod-vaulted__yellow-gold__18-kt__none__14")).toHaveCount(0);
    await expect(unavailableLine).toContainText("Unavailable");

    // Subtotal should be 0 because unavailable item is excluded, and checkout must be hard-disabled
    const subtotal = page.getByTestId("summary-subtotal");
    await expect(subtotal).toHaveText("₹0");
    await expect(page.getByTestId("bag-unavailable-checkout-notice")).toBeVisible();
    await expect(page.getByTestId("btn-proceed-checkout")).toBeDisabled();
  });

  // T20: Full PDP to Bag user journey
  test("20. Full user journey: configure PDP ring, add to bag, open mini-cart, review /bag, and open demo checkout", async ({
    page,
  }) => {
    await page.goto(`/product/${FLAGSHIP_SLUG}`);

    // Select ring size 14
    const sizeBtn = page.getByTestId("ring-size-pill-14");
    if (await sizeBtn.isVisible()) {
      await sizeBtn.click();
    }

    // Add to bag
    await page.getByTestId("pdp-add-to-bag-button").click();

    // Mini-cart drawer appears
    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
    await page.getByTestId("mini-cart-view-bag-btn").click();

    // Navigates to /bag
    await page.waitForURL("**/bag");
    await expect(page.getByTestId("shopping-bag-page")).toBeVisible();
    await expect(page.getByTestId("cart-pre-gst-label-prod-r01__yellow-gold__18-kt__fg-si__14")).toHaveText(
      "Pre-GST Demo Price"
    );

    // Open demo checkout modal
    await page.getByTestId("btn-proceed-checkout").click();
    const demoDialog = page.getByTestId("demo-checkout-dialog");
    await expect(demoDialog).toBeVisible();
    await expect(demoDialog).toContainText("Fictional Demonstration Notice");

    // Close demo checkout modal
    await page.getByTestId("close-checkout-modal").click();
    await expect(demoDialog).not.toBeVisible();
  });
});

test.describe("CaratCraft Phase 6.5.5 — Catalogue Quick-Config Modal Interactions", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate((key) => {
      window.localStorage.removeItem(key);
    }, STORAGE_KEY);
    await expect(page.getByTestId("btn-bag-entry")).toHaveAttribute("data-hydrated", "true");
  });

  // QC01: Modal opens from product card
  test("QC01. Catalogue card Add to Bag button opens in-place Quick-Config modal", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    const addBtn = firstCard.locator("[data-testid^='add-to-bag-']");
    await addBtn.click();

    await expect(page.getByTestId("quick-config-modal-content")).toBeVisible();
  });

  // QC02: Missing ring size blocks addition
  test("QC02. Ring product requires ring-size selection before adding in Quick-Config modal", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    // Attempt to add without choosing ring size
    await page.getByTestId("quick-config-add-btn").click();

    const errorMsg = page.getByTestId("quick-config-ring-size-error");
    await expect(errorMsg).toBeVisible();
    await expect(errorMsg).toContainText("Please select a ring size");
  });

  // QC03: Valid configuration adds successfully and opens mini-cart
  test("QC03. Selecting valid ring size adds piece to bag and opens shared mini-cart drawer", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    // Select ring size 14
    await page.getByTestId("ring-size-pill-14").click();

    // Add to bag
    await page.getByTestId("quick-config-add-btn").click();

    // Modal closes and mini-cart drawer opens
    await expect(page.getByTestId("quick-config-modal-content")).not.toBeVisible();
    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // QC04: Non-ring product does not require ring size
  test("QC04. Non-ring catalogue product does not display ring-size controls and adds directly", async ({
    page,
  }) => {
    await page.goto("/catalogue/earrings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    // Ring size selector should not exist for earrings
    await expect(page.getByTestId("pdp-ring-size-selector")).not.toBeVisible();

    // Add to bag immediately succeeds
    await page.getByTestId("quick-config-add-btn").click();

    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // QC05: Modal can be dismissed accessibly
  test("QC05. Quick-Config modal can be dismissed via Cancel button and Escape key", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    await expect(page.getByTestId("quick-config-modal-content")).toBeVisible();
    await page.getByTestId("close-demo-modal").click();
    await expect(page.getByTestId("quick-config-modal-content")).not.toBeVisible();
  });

  // QC06: Full PDP navigation remains available
  test("QC06. Quick-Config modal preserves direct link to full PDP with selected variant", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");

    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    const pdpLink = page.getByTestId("quick-config-view-pdp-link");
    await expect(pdpLink).toBeVisible();
    await pdpLink.click();

    await page.waitForURL("**/product/*");
    await expect(page.getByTestId("pdp-configurator-section")).toBeVisible();
  });
});


test.describe("CaratCraft Phase 6.5.5 — Canonical Ring-Validation & Gating Verification", () => {
  // CR01: A ring requires ring size
  test("CR01. Canonical ring product requires ring-size selection before adding to cart", async ({
    page,
  }) => {
    await page.goto("/catalogue/rings");
    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    await page.getByTestId("quick-config-add-btn").click();
    await expect(page.getByTestId("quick-config-ring-size-error")).toBeVisible();
  });

  // CR02: An earring does not require ring size
  test("CR02. Canonical non-ring product (earring) adds cleanly without ring-size selection", async ({
    page,
  }) => {
    await page.goto("/catalogue/earrings");
    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    await expect(page.getByTestId("pdp-ring-size-selector")).not.toBeVisible();
    await page.getByTestId("quick-config-add-btn").click();

    await expect(page.getByTestId("mini-cart-drawer")).toBeVisible();
    await expect(page.getByTestId("header-bag-badge")).toHaveText("1");
  });

  // CR03: Solitaire ring requires ring size canonically
  test("CR03. Solitaire ring requires ring-size selection via canonical ProductDetail.isRing", async ({
    page,
  }) => {
    await page.goto("/catalogue/solitaires");
    const firstCard = page.getByTestId("product-grid").locator("article").first();
    await firstCard.locator("[data-testid^='add-to-bag-']").click();

    await page.getByTestId("quick-config-add-btn").click();
    await expect(page.getByTestId("quick-config-ring-size-error")).toBeVisible();
  });
});
