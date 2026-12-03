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
