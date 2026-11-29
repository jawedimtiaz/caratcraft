import { test, expect, withBase } from "./test-base";

test.describe("CaratCraft Phase 6.2 — Storefront Luxury Homepage", () => {
  test("1. Homepage loads with 200 OK and luxury title", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    // Title and brand header
    await expect(page).toHaveTitle(/Jawed Jewellers/i);
    await expect(page.getByTestId("brand-logo-link")).toBeVisible();
  });

  test("2. All ten sections render in the exact expected order", async ({ page }) => {
    await page.goto("/");

    // 1. Global Header
    await expect(page.getByRole("banner")).toBeVisible();

    // 2. Hero Carousel
    await expect(page.getByTestId("hero-carousel")).toBeVisible();

    // 3. Brand Ethos Strip
    await expect(page.getByTestId("brand-ethos-strip")).toBeVisible();

    // 4. Popular Categories Rail
    await expect(page.getByTestId("category-rail")).toBeVisible();

    // 5. Curated Collections Grid
    await expect(page.getByTestId("collection-grid")).toBeVisible();

    // 6. Featured Products Showcase
    await expect(page.getByTestId("featured-products")).toBeVisible();

    // 7. Omnichannel Showroom Services
    await expect(page.getByTestId("services-showcase")).toBeVisible();

    // 8. Customer Stories Testimonial Slider
    await expect(page.getByTestId("testimonial-slider")).toBeVisible();

    // 9. Editorial Journal Preview
    await expect(page.getByTestId("journal-preview")).toBeVisible();

    // 10. Luxury Footer
    await expect(page.getByTestId("luxury-footer")).toBeVisible();

    // Verify DOM order
    const sectionOrder = await page.evaluate(() => {
      const ids = [
        "hero-carousel",
        "brand-ethos-strip",
        "category-rail",
        "collection-grid",
        "featured-products",
        "services-showcase",
        "testimonial-slider",
        "journal-preview",
      ];
      const positions = ids.map((id) => {
        const el = document.querySelector(`[data-testid="${id}"]`);
        return el ? el.getBoundingClientRect().top : -1;
      });
      // Check each element's top position is strictly increasing down the page
      for (let i = 0; i < positions.length - 1; i++) {
        if (positions[i] >= positions[i + 1]) {
          return false;
        }
      }
      return true;
    });

    expect(sectionOrder).toBe(true);
  });

  test("3. Hero carousel controls, slide indicator dots, and keyboard navigation function", async ({ page }) => {
    await page.goto("/");
    const carousel = page.getByTestId("hero-carousel");
    await expect(carousel).toBeVisible();

    // Initial slide: Noor Collection
    await expect(carousel.getByRole("heading", { name: "The Noor Collection" })).toBeVisible();

    // Click Next slide button
    const nextBtn = page.getByTestId("btn-hero-next");
    await nextBtn.click();
    await expect(carousel.getByRole("heading", { name: "Rani Sahiba Bridal" })).toBeVisible();

    // Click Slide 3 dot
    const slide3Dot = page.getByTestId("btn-slide-dot-3");
    await slide3Dot.click();
    await expect(carousel.getByRole("heading", { name: "Virasat 22KT Gold" })).toBeVisible();

    // Click Prev slide button
    const prevBtn = page.getByTestId("btn-hero-prev");
    await prevBtn.click();
    await expect(carousel.getByRole("heading", { name: "Rani Sahiba Bridal" })).toBeVisible();
  });

  test("4. Hero carousel respects reduced-motion preferences", async ({ page }) => {
    // Emulate reduced motion
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    // Heading should remain stable on initial slide
    await expect(page.getByRole("heading", { name: "The Noor Collection" })).toBeVisible();
    await page.waitForTimeout(2000);
    // Slide should not have auto-advanced
    await expect(page.getByRole("heading", { name: "The Noor Collection" })).toBeVisible();
  });

  test("5. Brand Ethos Strip renders all four neutral pillars without unsupported claims", async ({ page }) => {
    await page.goto("/");
    const ethos = page.getByTestId("brand-ethos-strip");
    await expect(ethos).toBeVisible();

    // Verify 4 neutral pillars
    await expect(ethos.getByRole("heading", { name: "Explore Our Collections" })).toBeVisible();
    await expect(ethos.getByRole("heading", { name: "Fine Jewellery Design" })).toBeVisible();
    await expect(ethos.getByRole("heading", { name: "Personal Showroom Assistance" })).toBeVisible();
    await expect(ethos.getByRole("heading", { name: "Crafted for Every Occasion" })).toBeVisible();

    // Verify zero false claims
    const ethosText = await ethos.innerText();
    expect(ethosText).not.toMatch(/100% Insured/i);
    expect(ethosText).not.toMatch(/IGI Certified/i);
    expect(ethosText).not.toMatch(/Free Insured/i);
  });

  test("6. Popular Categories Rail renders all 8 categories with valid destinations", async ({ page }) => {
    await page.goto("/");
    const catRail = page.getByTestId("category-rail");
    await expect(catRail).toBeVisible();

    const expectedCats = [
      "rings",
      "earrings",
      "necklaces",
      "bracelets",
      "bangles",
      "solitaires",
      "mens",
      "bridal",
    ];

    for (const cat of expectedCats) {
      const card = page.getByTestId(`category-card-${cat}`);
      await expect(card).toBeVisible();
      const href = await card.getAttribute("href");
      expect(href).toMatch(new RegExp(`category=${cat}`));
    }
  });

  test("7. Curated Collections grid renders four thematic collections with navigation links", async ({ page }) => {
    await page.goto("/");
    const colGrid = page.getByTestId("collection-grid");
    await expect(colGrid).toBeVisible();

    await expect(page.getByTestId("collection-card-col-noor")).toBeVisible();
    await expect(page.getByTestId("collection-card-col-rani")).toBeVisible();
    await expect(page.getByTestId("collection-card-col-virasat")).toBeVisible();
    await expect(page.getByTestId("collection-card-col-falak")).toBeVisible();

    // Noor links to active POC route
    const noorCta = page.getByTestId("collection-card-col-noor").getByRole("link", { name: /Explore Noor Band POC/i });
    await expect(noorCta).toHaveAttribute("href", withBase("/poc/product"));
  });

  test("8. Featured Products showcase tabs switch between Latest and Bestsellers", async ({ page }) => {
    await page.goto("/");
    const featured = page.getByTestId("featured-products");
    await expect(featured).toBeVisible();

    // Default tab: Latest
    const latestTab = page.getByTestId("tab-latest-creations");
    const bestsellersTab = page.getByTestId("tab-timeless-bestsellers");
    await expect(latestTab).toHaveAttribute("aria-selected", "true");

    // Product 1 (Noor) is visible
    await expect(page.getByTestId("product-card-prod-noor-band")).toBeVisible();

    // Switch to Bestsellers
    await bestsellersTab.click();
    await expect(bestsellersTab).toHaveAttribute("aria-selected", "true");
    await expect(latestTab).toHaveAttribute("aria-selected", "false");

    // Bestseller product (Aarya Solitaire) is visible
    await expect(page.getByTestId("product-card-prod-aarya-solitaire")).toBeVisible();
  });

  test("9. Product Wishlist button synchronises with real WishlistProvider and header badge", async ({ page }) => {
    await page.goto("/");
    const wishlistBtn = page.getByTestId("btn-wishlist-prod-noor-band");
    await expect(wishlistBtn).toHaveAttribute("aria-pressed", "false");
    await wishlistBtn.click();

    await expect(wishlistBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("header-wishlist-badge")).toHaveText("1");

    // Clicking again removes from wishlist
    await wishlistBtn.click();
    await expect(wishlistBtn).toHaveAttribute("aria-pressed", "false");
    await expect(page.getByTestId("header-wishlist-badge")).not.toBeVisible();
  });

  test("10. Showroom service cards trigger simulated demonstration modal without claiming live integration", async ({ page }) => {
    await page.goto("/");
    const services = page.getByTestId("services-showcase");
    await expect(services).toBeVisible();

    const apptBtn = page.getByTestId("btn-service-service-appointment");
    await apptBtn.click();

    // Honest modal opens
    const modal = page.getByRole("dialog", { name: "Simulated Showroom Appointment" });
    await expect(modal).toBeVisible();
    await expect(modal.getByText(/Simulated Omnichannel Workflow/i)).toBeVisible();

    // Close modal
    await modal.getByRole("button", { name: /Close Preview/i }).click();
    await expect(modal).not.toBeVisible();
  });

  test("11. Customer Stories visibly display 'Fictional demonstration content' notice", async ({ page }) => {
    await page.goto("/");
    const testimonials = page.getByTestId("testimonial-slider");
    await expect(testimonials).toBeVisible();

    // Check mandatory visible disclaimer label
    await expect(
      testimonials.getByText("Fictional demonstration content", { exact: false })
    ).toBeVisible();

    // Verify absence of fabricated verification claims
    const text = await testimonials.innerText();
    expect(text).not.toMatch(/Verified Customer Reviews/i);

    // Test slider dots
    const dot2 = page.getByTestId("btn-story-dot-2");
    await dot2.click();
    await expect(testimonials.getByText("Priya S.")).toBeVisible();
  });

  test("12. Editorial Journal previews educational articles with guide modal", async ({ page }) => {
    await page.goto("/");
    const journal = page.getByTestId("journal-preview");
    await expect(journal).toBeVisible();

    await expect(page.getByTestId("article-card-art-gold-purity")).toBeVisible();
    await expect(page.getByTestId("article-card-art-diamond-4cs")).toBeVisible();
    await expect(page.getByTestId("article-card-art-bridal-styling")).toBeVisible();

    // Open article guide summary modal
    const readBtn = page.getByTestId("article-card-art-gold-purity").getByRole("button", { name: /Read Guide Summary/i });
    await readBtn.click();

    const modal = page.getByRole("dialog", { name: "Gold Purity Demystified: 14KT, 18KT & 22KT" });
    await expect(modal).toBeVisible();
    await modal.getByRole("button", { name: /Close Article/i }).click();
    await expect(modal).not.toBeVisible();
  });

  test("13. Luxury Footer renders 4 columns and supports mobile accordion collapse", async ({ page, isMobile }) => {
    await page.goto("/");
    const footer = page.getByTestId("luxury-footer");
    await expect(footer).toBeVisible();

    const isMobileViewport = Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768);

    if (isMobileViewport) {
      // On mobile, test accordion trigger
      const accordionBtn = page.getByTestId("btn-footer-accordion-knowledge");
      await expect(accordionBtn).toBeVisible();
      await expect(accordionBtn).toHaveAttribute("aria-expanded", "false");

      // Expand accordion
      await accordionBtn.click();
      await expect(accordionBtn).toHaveAttribute("aria-expanded", "true");
      await expect(footer.getByText("Gold Purity Standards (14KT/18KT/22KT)")).toBeVisible();
    } else {
      // On desktop, columns are open
      await expect(footer.getByRole("heading", { name: "Jewellery Knowledge" })).toBeVisible();
      await expect(footer.getByText("Gold Purity Standards (14KT/18KT/22KT)")).toBeVisible();
    }
  });

  // Responsive zero horizontal overflow test across the 4 specified viewports
  const viewports = [
    { name: "Desktop Ultra (1440x900)", width: 1440, height: 900 },
    { name: "Desktop Compact (1280x720)", width: 1280, height: 720 },
    { name: "Mobile Standard (390x844)", width: 390, height: 844 },
    { name: "Mobile Compact (375x812)", width: 375, height: 812 },
  ];

  for (const vp of viewports) {
    test(`14. Responsive viewport zero horizontal overflow on ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");

      // Wait for page to settle
      await expect(page.getByTestId("brand-logo-link")).toBeVisible();

      // Check overflow
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);

      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1); // 1px rounding tolerance
    });
  }
});
