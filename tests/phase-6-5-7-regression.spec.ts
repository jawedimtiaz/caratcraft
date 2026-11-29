import { test as rawTest, expect } from "@playwright/test";
import { BASE_PATH, withBase } from "./test-base";

const UI_ROUTES = [
  "/",
  "/catalogue",
  "/product/noor-celestial-diamond-band",
  "/wishlist",
  "/bag",
  "/poc/product",
  "/business-hub",
  "/design-system",
];

const SIX_VIEWPORTS = [
  { name: "320x720 Compact Mobile", width: 320, height: 720 },
  { name: "375x812 Standard Mobile", width: 375, height: 812 },
  { name: "430x932 Large Mobile", width: 430, height: 932 },
  { name: "768x1024 Tablet Portrait", width: 768, height: 1024 },
  { name: "1366x768 Standard Laptop", width: 1366, height: 768 },
  { name: "1920x1080 Desktop FHD", width: 1920, height: 1080 },
];

rawTest.describe("CaratCraft Phase 6.5.7 — Subpath, Storefront Remediation & 6-Viewport QA", () => {
  // 1. Subpath deployment verification (F-02, F-08)
  rawTest("1. Subpath /jawedjewellers (with and without trailing slash) loads with zero asset 404s and security headers", async ({
    page,
    request,
  }) => {
    const failedAssets: string[] = [];
    const loadedSubpathAssets: string[] = [];

    page.on("response", (res) => {
      const url = res.url();
      if (url.includes(`${BASE_PATH}/assets/`) || url.endsWith(`${BASE_PATH}/favicon.ico`)) {
        if (res.status() >= 400) {
          failedAssets.push(`${res.status()} ${url}`);
        } else {
          loadedSubpathAssets.push(url);
        }
      }
    });

    // Without trailing slash
    const resNoSlash = await page.goto(BASE_PATH, { waitUntil: "networkidle" });
    expect(resNoSlash?.status()).toBe(200);
    await expect(page.getByTestId("brand-logo-link")).toBeVisible();
    await expect(page.getByRole("heading", { name: "CaratCraft Technical POC" })).toBeVisible();

    // Verify headers on SSR document
    const headers = resNoSlash?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["content-security-policy"]).toContain("fonts.googleapis.com");
    expect(headers["content-security-policy"]).toContain("fonts.gstatic.com");
    expect(headers["cache-control"]).toContain("must-revalidate");

    // With trailing slash
    const resWithSlash = await page.goto(`${BASE_PATH}/`, { waitUntil: "networkidle" });
    expect(resWithSlash?.status()).toBe(200);
    expect(failedAssets).toEqual([]);
    expect(loadedSubpathAssets.length).toBeGreaterThan(0);

    // Verify immutable cache headers on a loaded JS/CSS bundle under /jawedjewellers/assets/
    const assetUrl = loadedSubpathAssets.find((u) => u.includes(`${BASE_PATH}/assets/`));
    expect(assetUrl).toBeDefined();
    const assetRes = await request.get(assetUrl!);
    expect(assetRes.status()).toBe(200);
    expect(assetRes.headers()["cache-control"]).toContain("immutable");

    // Verify favicon under subpath
    const favRes = await request.get(`${BASE_PATH}/favicon.ico`);
    expect(favRes.status()).toBe(200);
  });

  // 2. Direct deep-link access and browser reload across all 9 routes under /jawedjewellers
  rawTest("2. All 9 routes support direct deep-link access and reload under /jawedjewellers", async ({
    page,
    request,
  }) => {
    for (const route of UI_ROUTES) {
      const target = withBase(route);
      const res = await page.goto(target, { waitUntil: "domcontentloaded" });
      expect(res?.status(), `Direct GET ${target}`).toBe(200);

      const reloadRes = await page.reload({ waitUntil: "domcontentloaded" });
      expect(reloadRes?.status(), `Reload GET ${target}`).toBe(200);
    }

    // 9th route: /jawedjewellers/health
    const healthRes = await request.get(`${BASE_PATH}/health`);
    expect(healthRes.status()).toBe(200);
    expect(healthRes.headers()["cache-control"]).toBe("no-store");
    const healthJson = await healthRes.json();
    expect(healthJson.status).toBe("healthy");
    expect(healthJson.brand).toBe("Jawed Jewellers");
  });

  // 3. Non-interference outside /jawedjewellers & public asset hygiene (F-01, F-02)
  rawTest("3. Paths outside /jawedjewellers and deleted reference screenshots return 404", async ({
    request,
  }) => {
    const outside1 = await request.get("/other-project", { maxRedirects: 0 });
    expect(outside1.status()).toBe(404);

    // Unsafe wildcard boundary check: /jawedjewellers-other must NOT match CaratCraft
    const outside2 = await request.get("/jawedjewellers-other", { maxRedirects: 0 });
    expect(outside2.status()).toBe(404);

    // F-01: Deleted reference screenshots must return 404
    const ref1 = await request.get(`${BASE_PATH}/assets/aistudio/image_ae53e4c1.png`);
    expect(ref1.status()).toBe(404);
    const ref2 = await request.get(`${BASE_PATH}/assets/aistudio/image_8f74ac5d.png`);
    expect(ref2.status()).toBe(404);
  });

  // 4. F-03: Catalogue "Details" button navigates to real PDP /product/:slug
  rawTest("4. Catalogue Details button navigates directly to real product detail page (F-03)", async ({
    page,
  }) => {
    await page.goto(withBase("/catalogue/rings"));
    const firstDetailsLink = page.locator("[data-testid^='product-details-link-']").first();
    await expect(firstDetailsLink).toBeVisible();
    const href = await firstDetailsLink.getAttribute("href");
    expect(href).toMatch(new RegExp(`^${BASE_PATH}/product/`));
    expect(href).not.toContain("/poc/product");

    await firstDetailsLink.click();
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}/product/`));
    await expect(page.getByTestId("pdp-master-layout")).toBeVisible();
  });

  // 5. F-07: Search overlay executes real catalogue search & filters /catalogue?q=...
  rawTest("5. Header search overlay previews live matches and filters /catalogue?q= (F-07)", async ({
    page,
  }) => {
    await page.goto(withBase("/"));
    await page.getByTestId("btn-open-search").click();

    const searchInput = page.getByTestId("input-search-field");
    await searchInput.fill("Emerald");
    await expect(page.getByTestId("search-results-feedback")).toBeVisible();
    await expect(page.getByTestId("search-view-all-catalogue-link")).toBeVisible();

    await page.getByTestId("search-view-all-catalogue-link").click();
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}/catalogue\\?q=Emerald`));
    await expect(page.getByTestId("active-filter-chips")).toContainText('Search: "Emerald"');
    await expect(page.getByTestId("product-grid").locator("article").first()).toBeVisible();

    // Verify Bridal and Men's category shortcuts return non-empty results
    await page.goto(withBase("/catalogue?category=bridal"));
    await expect(page.getByTestId("product-grid").locator("article").first()).toBeVisible();

    await page.goto(withBase("/catalogue?category=mens"));
    await expect(page.getByTestId("product-grid").locator("article").first()).toBeVisible();
  });

  // 6. F-06 & F-16: Single H1 per storefront page + Business Hub visible on tablet & mobile drawer
  rawTest("6. Storefront pages enforce single H1 and Business Hub is accessible on tablet and mobile drawer (F-06, F-16)", async ({
    page,
  }) => {
    for (const route of ["/", "/catalogue", "/product/noor-celestial-diamond-band", "/wishlist", "/bag"]) {
      await page.goto(withBase(route));
      const h1Count = await page.locator("h1").count();
      expect(h1Count, `Expected exactly 1 <h1> on ${route}`).toBe(1);
    }

    // Tablet portrait (768x1024): Business Hub visible in header
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(withBase("/"));
    await expect(page.getByTestId("header-business-hub-link")).toBeVisible();

    // Compact mobile (320x720): Business Hub visible inside Mobile Nav Drawer
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(withBase("/"));
    await page.getByTestId("btn-open-mobile-nav").click();
    const drawerHubLink = page.getByTestId("mobile-drawer-business-hub-link");
    await expect(drawerHubLink).toBeVisible();
    await drawerHubLink.click();
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}/business-hub`));
    await expect(page.getByTestId("hub-title")).toBeVisible();
  });

  // 7. F-09: /poc/product pricing arithmetic across all 3 variants + working CTA modal feedback
  rawTest("7. POC product pricing arithmetic is exact across all variants and CTAs open demonstration modal (F-09)", async ({
    page,
  }) => {
    await page.goto(withBase("/poc/product"));

    // Default 18KT Yellow Gold: 31,875 + 34,500 + 5,100 = 71,475; GST 3% = 2,144; Total = 73,619
    await expect(page.getByTestId("poc-metal-value")).toHaveText("₹31,875");
    await expect(page.getByTestId("poc-diamond-value")).toHaveText("₹34,500");
    await expect(page.getByTestId("poc-making-charges")).toHaveText("₹5,100");
    await expect(page.getByTestId("poc-subtotal")).toHaveText("₹71,475");
    await expect(page.getByTestId("poc-gst")).toHaveText("₹2,144");
    await expect(page.getByTestId("poc-total-payable")).toHaveText("₹73,619");
    await expect(page.getByTestId("product-price")).toHaveText("₹73,619");

    // 14KT Yellow Gold: 21,938 + 31,500 + 4,500 = 57,938; GST 3% = 1,738; Total = 59,676
    await page.getByTestId("variant-pill-14k-yellow").click();
    await expect(page.getByTestId("poc-subtotal")).toHaveText("₹57,938");
    await expect(page.getByTestId("poc-gst")).toHaveText("₹1,738");
    await expect(page.getByTestId("poc-total-payable")).toHaveText("₹59,676");

    // 18KT Rose Gold: 32,725 + 35,500 + 5,650 = 73,875; GST 3% = 2,216; Total = 76,091
    await page.getByTestId("variant-pill-18k-rose").click();
    await expect(page.getByTestId("poc-subtotal")).toHaveText("₹73,875");
    await expect(page.getByTestId("poc-gst")).toHaveText("₹2,216");
    await expect(page.getByTestId("poc-total-payable")).toHaveText("₹76,091");

    // Appointment CTA opens demonstration modal
    await page.getByTestId("poc-book-appointment-btn").click();
    const dialog = page.getByTestId("poc-action-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Showroom Appointment Request (Demo)");
    await page.getByTestId("poc-action-dialog-close").click();
    await expect(dialog).not.toBeVisible();

    // Enquire CTA opens demonstration modal
    await page.getByTestId("poc-enquire-btn").click();
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Product Consultation Enquiry (Demo)");
    await page.getByTestId("poc-action-dialog-close").click();
    await expect(dialog).not.toBeVisible();
  });

  // 8. F-10 & F-11: Homepage wishlist sync + PDP wishlist saved/removed modal accuracy
  rawTest("8. Homepage and PDP wishlist toggles synchronise accurately and show saved vs removed feedback (F-10, F-11)", async ({
    page,
  }) => {
    await page.goto(withBase("/"));
    await page.evaluate(() => window.localStorage.removeItem("caratcraft_wishlist_v1"));
    await page.reload();

    // Toggle wishlist on Homepage featured product
    const homeWishBtn = page.getByTestId("btn-wishlist-prod-noor-band");
    await homeWishBtn.click();
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    // Navigate to PDP of that same product, confirm hydrated wishlisted state, then toggle remove
    await page.goto(withBase("/product/noor-celestial-diamond-band"));
    const pdpWishlistBtn = page.getByTestId("pdp-wishlist-button");
    await expect(pdpWishlistBtn).toHaveAttribute("aria-pressed", "true");
    await pdpWishlistBtn.click();
    await expect(page.getByTestId("demo-feedback-title")).toHaveText("Removed from Demonstration Wishlist");
    await page.getByTestId("feedback-modal-close-button").click();

    // Toggle again on PDP -> must say Saved
    await pdpWishlistBtn.click();
    await expect(page.getByTestId("demo-feedback-title")).toHaveText("Saved to Demonstration Wishlist");
    await page.getByTestId("feedback-modal-close-button").click();
  });

  // 9. F-12, F-14, F-15: Branded 404 recovery, Mumbai consistency, and Business Hub honest demo status
  rawTest("9. Branded 404 recovery, Mumbai showroom consistency, and Business Hub honest demo status (F-12, F-14, F-15)", async ({
    page,
  }) => {
    // Branded 404 under /jawedjewellers
    const res404 = await page.goto(withBase("/non-existent-demo-page"));
    expect(res404?.status()).toBe(404);
    await expect(page.getByTestId("branded-error-page")).toBeVisible();
    await expect(page.getByTestId("error-status-heading")).toHaveText("404");
    await expect(page.getByTestId("error-home-link")).toHaveAttribute(
      "href",
      /^\/jawedjewellers\/?$/
    );
    await expect(page.getByTestId("error-catalogue-link")).toHaveAttribute(
      "href",
      withBase("/catalogue")
    );

    // F-14: Design system has Mumbai copy and zero Patna references
    await page.goto(withBase("/design-system"));
    const dsBody = await page.locator("body").innerText();
    expect(dsBody).not.toMatch(/\bPatna\b/i);

    // F-15: Business Hub displays honest simulated status
    await page.goto(withBase("/business-hub"));
    await expect(page.getByTestId("hub-demo-status")).toContainText("Demo Status: Simulated Data");
    const hubBody = await page.locator("body").innerText();
    expect(hubBody).not.toMatch(/Real-time demonstration metrics/i);
  });

  // 10. F-04 & F-17: Full 6-Viewport Responsive QA Matrix across ALL 8 UI routes (0px overflow & 0 console errors)
  for (const vp of SIX_VIEWPORTS) {
    rawTest(`10. 6-Viewport QA Matrix — ${vp.name}: zero horizontal overflow and zero console errors across all 8 UI routes`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(`[${page.url()}] ${msg.text()}`);
        }
      });
      page.on("pageerror", (err) => {
        pageErrors.push(`[${page.url()}] ${err.message}`);
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const route of UI_ROUTES) {
        const target = withBase(route);
        const res = await page.goto(target, { waitUntil: "domcontentloaded" });
        expect(res?.status(), `${vp.name} GET ${target}`).toBe(200);

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));

        expect(
          metrics.scrollWidth,
          `Horizontal overflow on ${route} at ${vp.name} (scrollWidth=${metrics.scrollWidth}, clientWidth=${metrics.clientWidth})`
        ).toBeLessThanOrEqual(metrics.clientWidth);
      }

      expect(consoleErrors, `Console errors at ${vp.name}`).toEqual([]);
      expect(pageErrors, `Page errors at ${vp.name}`).toEqual([]);
    });
  }
});
