import { test, expect } from "@playwright/test";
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
      metal: "Rose Gold" as const,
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
