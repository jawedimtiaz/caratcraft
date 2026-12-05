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

    // 2. Studio Showcase Hero
    await expect(page.getByTestId("home-hero")).toBeVisible();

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
        "home-hero",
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

  test("3. HomeHero studio highlights, Shop Collections CTA, and piece switcher function", async ({ page }) => {
    await page.goto("/");
    const hero = page.getByTestId("home-hero");
    await expect(hero).toBeVisible();

    await expect(hero.getByRole("heading", { name: /Handcrafted Gold & Solitaire Masterpieces/i })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Shop Collections" })).toHaveAttribute("href", /\/catalogue$/);

    // Default active highlight: Aarya Classic Solitaire
    await expect(hero.getByText("Aarya Classic 1.0ct Solitaire Ring")).toBeVisible();

    // Switch to Bands highlight
    await page.getByTestId("home-hero-thumb-band").click();
    await expect(hero.getByText("Noor Celestial Diamond Band")).toBeVisible();

    // Switch to Bangles highlight
    await page.getByTestId("home-hero-thumb-kada").click();
    await expect(hero.getByText("Virasat Antique Temple Gold Kada")).toBeVisible();
  });

  test("4. HomeHero remains stable and interactive under reduced-motion preferences", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const hero = page.getByTestId("home-hero");
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByText("Aarya Classic 1.0ct Solitaire Ring")).toBeVisible();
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

  test("8. Featured Products showcase tabs switch between Latest, Top Rated, and Bestsellers", async ({ page }) => {
    await page.goto("/");
    const featured = page.getByTestId("featured-products");
    await expect(featured).toBeVisible();

    // Default tab: Latest
    const latestTab = page.getByTestId("tab-latest-creations");
    const topRatedTab = page.getByTestId("tab-top-rated");
    const bestsellersTab = page.getByTestId("tab-timeless-bestsellers");
    await expect(latestTab).toHaveAttribute("aria-selected", "true");

    // Product 1 (Noor) is visible
    await expect(page.getByTestId("product-card-prod-noor-band")).toBeVisible();

    // Switch to Top Rated
    await topRatedTab.click();
    await expect(topRatedTab).toHaveAttribute("aria-selected", "true");
    await expect(latestTab).toHaveAttribute("aria-selected", "false");
    const topRatedCards = featured.locator('[data-testid^="product-card-top-"]');
    await expect(topRatedCards).toHaveCount(4);
    await expect(featured.locator('[data-testid^="product-rating-top-"]').first()).toContainText("5.0");

    // Switch to Bestsellers
    await bestsellersTab.click();
    await expect(bestsellersTab).toHaveAttribute("aria-selected", "true");
    await expect(topRatedTab).toHaveAttribute("aria-selected", "false");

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
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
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
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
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
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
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
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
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

  test("15. HomeHero studio showcase displays bundled WebP product imagery and switches pieces cleanly", async ({ page }) => {
    await page.goto("/");
    const homeHero = page.getByTestId("home-hero");
    await expect(homeHero).toBeVisible();

    const mainImage = page.getByTestId("home-hero-main-image");
    await expect(mainImage).toBeVisible();
    await expect(mainImage).toHaveAttribute("loading", "eager");
    await expect(mainImage).toHaveAttribute("fetchpriority", "high");
    await expect(mainImage).toHaveAttribute("decoding", "async");
    const initialAlt = await mainImage.getAttribute("alt");
    expect(initialAlt && initialAlt.trim().length).toBeGreaterThan(25);
    await expect(homeHero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(homeHero.getByRole("link", { name: "Shop Collections" })).toBeVisible();

    await expect
      .poll(async () =>
        mainImage.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      )
      .toBe(true);

    // Switch preview to Bridal Polki Choker
    await page.getByTestId("home-hero-thumb-bridal").click();
    await expect(homeHero.getByText("Rani Sahiba Heritage Polki Choker")).toBeVisible();
    const switchedMainImage = page.getByTestId("home-hero-main-image");
    await expect(switchedMainImage).toHaveAttribute("loading", "eager");
    await expect(switchedMainImage).toHaveAttribute("fetchpriority", "high");
    const switchedAlt = await switchedMainImage.getAttribute("alt");
    expect(switchedAlt).toContain("Rani Sahiba");
    await expect
      .poll(async () =>
        switchedMainImage.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      )
      .toBe(true);
  });

  test("16. Homepage renders single GlobalHeader primary navigation without duplicate Navbar", async ({ page, isMobile }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
    await page.goto("/");

    // Duplicate Navbar and its search bar must not be rendered on the homepage
    await expect(page.getByTestId("layout-navbar")).toHaveCount(0);
    await expect(page.getByTestId("navbar-search-form")).toHaveCount(0);
    await expect(page.getByTestId("header-search-bar")).toHaveCount(1);
    await expect(page.getByTestId("header-search-bar")).toBeVisible();

    const homeHero = page.getByTestId("home-hero");
    await expect(homeHero).toBeVisible();

    const isMobileViewport = Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768);
    if (isMobileViewport) {
      await page.getByTestId("btn-open-mobile-nav").click();
      const mobileNav = page.getByTestId("mobile-primary-nav");
      await expect(mobileNav).toBeVisible();
      await expect(page.getByTestId("mobile-nav-link-home")).toHaveAttribute("href", /^\/jawedjeweller\/?$/);
      await expect(page.getByTestId("mobile-nav-link-shop")).toHaveAttribute("href", withBase("/catalogue"));
      await expect(page.getByTestId("mobile-nav-link-orders")).toHaveAttribute("href", withBase("/#my-orders"));
      await expect(page.getByTestId("mobile-nav-link-track-order")).toHaveAttribute("href", withBase("/track-order"));
      await expect(page.getByTestId("mobile-nav-link-about")).toHaveAttribute("href", withBase("/#about"));
      await expect(page.getByTestId("mobile-nav-link-contact")).toHaveAttribute("href", withBase("/contact"));
      await expect(page.getByTestId("mobile-drawer-business-hub-link")).toHaveAttribute("href", withBase("/business-hub"));
      await page.getByTestId("btn-close-mobile-nav").click();
    } else {
      const primaryNav = page.getByTestId("primary-nav-header");
      await expect(primaryNav).toBeVisible();
      await expect(page.getByTestId("header-nav-link-home")).toHaveAttribute("href", /^\/jawedjeweller\/?$/);
      await expect(page.getByTestId("header-nav-link-shop")).toHaveAttribute("href", withBase("/catalogue"));
      await expect(page.getByTestId("header-nav-link-orders")).toHaveAttribute("href", withBase("/#my-orders"));
      await expect(page.getByTestId("header-nav-link-track-order")).toHaveAttribute("href", withBase("/track-order"));
      await expect(page.getByTestId("header-nav-link-about")).toHaveAttribute("href", withBase("/#about"));
      await expect(page.getByTestId("header-nav-link-contact")).toHaveAttribute("href", withBase("/contact"));
      await expect(page.getByTestId("header-business-hub-link")).toHaveAttribute("href", withBase("/business-hub"));

      const headerAboveHero = await page.evaluate(() => {
        const headerEl = document.querySelector("header");
        const heroEl = document.querySelector('[data-testid="home-hero"]');
        if (!headerEl || !heroEl) return false;
        return headerEl.getBoundingClientRect().bottom <= heroEl.getBoundingClientRect().top + 1;
      });
      expect(headerAboveHero).toBe(true);

      // Verify Contact link navigates to /contact (and secondary Navbar on /contact also routes Contact -> /contact)
      await page.getByTestId("header-nav-link-contact").click();
      await expect(page).toHaveURL(/\/jawedjeweller\/contact$/);
      await expect(page.getByRole("heading", { name: "Contact Our Atelier" })).toBeVisible();
      await expect(page.getByTestId("navbar-link-contact")).toHaveAttribute("href", withBase("/contact"));
    }
  });

  test("17. Layout Footer displays copyright, social links, and interactive newsletter sign-up", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
    await page.goto("/");
    const footer = page.getByTestId("luxury-footer");

    await expect(footer.getByTestId("footer-copyright")).toContainText(/2026 Jawed Jewellers/i);
    await expect(footer.getByTestId("footer-social-links")).toBeVisible();
    await expect(footer.getByTestId("footer-social-instagram")).toBeVisible();
    await expect(footer.getByTestId("footer-social-pinterest")).toBeVisible();
    await expect(footer.getByTestId("footer-social-youtube")).toBeVisible();
    await expect(footer.getByTestId("footer-social-x")).toBeVisible();

    // Social click displays honest demo profile notice
    await footer.getByTestId("footer-social-instagram").click();
    await expect(footer.getByTestId("footer-social-notice")).toContainText("Instagram");

    // Newsletter invalid input shows validation error
    const emailInput = footer.getByTestId("footer-newsletter-input");
    const submitBtn = footer.getByTestId("footer-newsletter-submit");
    await emailInput.fill("invalid-email");
    await submitBtn.click();
    await expect(footer.getByTestId("footer-newsletter-error")).toBeVisible();

    // Newsletter valid input shows confirmation notice
    await emailInput.fill("atelier.guest@example.com");
    await submitBtn.click();
    await expect(footer.getByTestId("footer-newsletter-success")).toContainText("atelier.guest@example.com");
  });

  test("18. Breadcrumb navigation renders below GlobalHeader and above HomeHero with semantic trail", async ({ page, isMobile }) => {
    await page.goto("/");
    const breadcrumb = page.getByTestId("layout-breadcrumb");
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb).toHaveAttribute("aria-label", "Breadcrumb");
    await expect(breadcrumb).toHaveAttribute("data-route-path", "/");
    await expect(breadcrumb.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("href", withBase("/"));
    await expect(breadcrumb.getByText("Fine Jewellery Atelier")).toHaveAttribute("aria-current", "page");

    const jsonLdText = await page.getByTestId("breadcrumbs-jsonld").textContent();
    expect(jsonLdText).toBeTruthy();
    const parsedSchema = JSON.parse(jsonLdText!);
    expect(parsedSchema["@type"]).toBe("BreadcrumbList");
    expect(parsedSchema.itemListElement).toHaveLength(2);
    expect(parsedSchema.itemListElement[0].name).toBe("Home");

    const isMobileViewport = Boolean(isMobile || (page.viewportSize()?.width ?? 1280) < 768);
    if (!isMobileViewport) {
      const shortcuts = page.getByTestId("breadcrumb-category-shortcuts");
      await expect(shortcuts).toBeVisible();
      await expect(page.getByTestId("breadcrumb-shortcut-rings")).toHaveAttribute("href", withBase("/catalogue/rings"));
      await expect(page.getByTestId("breadcrumb-shortcut-bridal-sets")).toHaveAttribute("href", withBase("/catalogue/bridal"));
    }

    const orderCorrect = await page.evaluate(() => {
      const headerEl = document.querySelector("header");
      const crumbEl = document.querySelector('[data-testid="layout-breadcrumb"]');
      const heroEl = document.querySelector('[data-testid="home-hero"]');
      if (!headerEl || !crumbEl || !heroEl) return false;
      const headerRect = headerEl.getBoundingClientRect();
      const crumbRect = crumbEl.getBoundingClientRect();
      const heroRect = heroEl.getBoundingClientRect();
      return headerRect.bottom <= crumbRect.top + 1 && crumbRect.bottom <= heroRect.top + 1;
    });
    expect(orderCorrect).toBe(true);
  });

  test("19. Header search bar filters products live by name and category and submits to catalogue", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
    await page.goto("/");
    const searchInput = page.getByTestId("header-search-input");
    const categorySelect = page.getByTestId("header-search-type-select");

    // Filter by product name
    await searchInput.fill("Noor");
    const resultsPanel = page.getByTestId("header-search-results");
    await expect(resultsPanel).toBeVisible();
    await expect(resultsPanel).toContainText("Noor Celestial Diamond Band");

    // Clear resets query and returns dropdown to quick-type suggestions
    await page.getByTestId("header-search-clear").click();
    await expect(searchInput).toHaveValue("");
    await expect(page.getByTestId("header-search-count")).not.toBeVisible();
    await expect(resultsPanel).toContainText("Quick Search by Jewelry Type");
    await categorySelect.selectOption("earrings");
    await expect(page.getByTestId("header-search-count")).toBeVisible();
    await expect(resultsPanel).toContainText("Earrings");

    // Submit search with query + category -> navigates to filtered catalogue route
    await searchInput.fill("Diamond");
    await page.getByTestId("header-search-submit").click();
    await expect(page).toHaveURL(/\/catalogue\/earrings\?q=Diamond/);
  });

  test("20. FAQSection renders below FeaturedProducts with interactive accessible accordion", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
    await page.goto("/");
    const featured = page.getByTestId("featured-products");
    const faqSection = page.getByTestId("faq-section");

    await expect(featured).toBeVisible();
    await expect(faqSection).toBeVisible();

    const isBelowFeatured = await page.evaluate(() => {
      const featEl = document.querySelector('[data-testid="featured-products"]');
      const faqEl = document.querySelector('[data-testid="faq-section"]');
      if (!featEl || !faqEl) return false;
      return featEl.getBoundingClientRect().bottom <= faqEl.getBoundingClientRect().top + 1;
    });
    expect(isBelowFeatured).toBe(true);

    // First FAQ item is expanded by default, second is collapsed
    const firstTrigger = page.getByTestId("faq-trigger-hallmark-certification");
    const firstPanel = page.getByTestId("faq-panel-hallmark-certification");
    const secondTrigger = page.getByTestId("faq-trigger-pricing-transparency");
    const secondPanel = page.getByTestId("faq-panel-pricing-transparency");

    await expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(firstPanel).toBeVisible();
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(secondPanel).toBeHidden();

    // Expand second item and collapse first item
    await secondTrigger.click();
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(secondPanel).toBeVisible();

    await firstTrigger.click();
    await expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(firstPanel).toBeHidden();

    // Expand All / Collapse All toggle works cleanly
    const toggleAll = page.getByTestId("faq-toggle-all");
    await toggleAll.click();
    await expect(firstPanel).toBeVisible();
    await expect(secondPanel).toBeVisible();
    await expect(page.getByTestId("faq-panel-jewelry-care-cleaning")).toBeVisible();
    await expect(page.getByTestId("faq-panel-insured-delivery")).toBeVisible();
    await expect(page.getByTestId("faq-panel-returns-exchange")).toBeVisible();
    await expect(page.getByTestId("faq-panel-showroom-appointments")).toBeVisible();

    // Filter by Jewelry Care, Shipping, and Returns category tabs
    await page.getByTestId("faq-category-tab-jewelry-care").click();
    await expect(page.getByTestId("faq-item-jewelry-care-cleaning")).toBeVisible();
    await expect(page.getByTestId("faq-item-polki-kundan-preservation")).toBeVisible();

    await page.getByTestId("faq-category-tab-shipping").click();
    await expect(page.getByTestId("faq-item-insured-delivery")).toBeVisible();
    await expect(page.getByTestId("faq-item-shipping-tracking-packaging")).toBeVisible();

    await page.getByTestId("faq-category-tab-returns").click();
    await expect(page.getByTestId("faq-item-returns-exchange")).toBeVisible();
    await expect(page.getByTestId("faq-item-lifetime-buyback-upgrade")).toBeVisible();
  });

  test("21. NewsletterSignupModal triggers automatically after a user spends 30 seconds on the page", async ({ page }) => {
    await page.clock.install();
    await page.goto("/", { waitUntil: "networkidle" });

    const modalContent = page.getByTestId("newsletter-signup-modal");
    await expect(modalContent).not.toBeVisible();

    // Should remain closed at 29 seconds
    await page.clock.runFor(29000);
    await expect(modalContent).not.toBeVisible();

    // Should appear once 30 seconds on the page have elapsed
    await page.clock.runFor(1500);
    await expect(modalContent).toBeVisible();
    await expect(modalContent).toHaveAttribute("data-trigger-reason", "dwell-30s");

    // Validation error on invalid email
    await page.getByTestId("newsletter-modal-input").fill("bad-email");
    await page.getByTestId("newsletter-modal-submit").click();
    await expect(page.getByTestId("newsletter-modal-error")).toBeVisible();

    // Valid subscription
    await page.getByTestId("newsletter-modal-name-input").fill("Aarav Mehta");
    await page.getByTestId("newsletter-modal-input").fill("style.reader@example.com");
    await page.getByTestId("newsletter-modal-submit").click();
    await expect(page.getByTestId("newsletter-modal-success")).toContainText("style.reader@example.com");
    await page.getByTestId("newsletter-modal-done").click();
    await expect(modalContent).not.toBeVisible();
  });

  test("22. Dynamic SEO utility sets title, meta description, OpenGraph, and canonical tags on homepage", async ({ page }) => {
    await page.goto("/");

    const seoState = await page.evaluate(() => {
      const getMeta = (selector: string) =>
        document.head.querySelector(selector)?.getAttribute("content") ?? null;
      return {
        title: document.title,
        description: getMeta('meta[name="description"]'),
        ogTitle: getMeta('meta[property="og:title"]'),
        ogDescription: getMeta('meta[property="og:description"]'),
        ogSiteName: getMeta('meta[property="og:site_name"]'),
        twitterCard: getMeta('meta[name="twitter:card"]'),
        canonical:
          document.head
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href") ?? null,
      };
    });

    expect(seoState.title).toBe("Jawed Jewellers — Luxury Handcrafted Fine Jewellery");
    expect(seoState.description).toContain("18KT & 22KT gold diamond bands");
    expect(seoState.description!.length).toBeGreaterThanOrEqual(100);
    expect(seoState.description!.length).toBeLessThanOrEqual(160);
    expect(seoState.ogTitle).toBe(seoState.title);
    expect(seoState.ogDescription).toBe(seoState.description);
    expect(seoState.ogSiteName).toBe("Jawed Jewellers");
    expect(seoState.twitterCard).toBe("summary_large_image");
    expect(seoState.canonical).toMatch(/\/jawedjeweller\/?$/);
  });

  test("23. Featured Products dynamic PriceRangeSlider filters products by price range and resets cleanly", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });
    await page.goto("/");
    const featured = page.getByTestId("featured-products");
    await expect(featured).toBeVisible();

    const priceFilter = page.getByTestId("featured-price-filter");
    await expect(priceFilter).toBeVisible();

    const slider = page.getByTestId("featured-price-slider");
    await expect(slider).toBeVisible();

    // Verify initial count shows 4 items in Latest Creations
    const countLabel = page.getByTestId("featured-price-filter-count");
    await expect(countLabel).toContainText("Showing 4 of 4");

    // Click price bracket 'Under ₹75,000'
    const under75kLabel = page.getByTestId("price-checkbox-label-under-75k");
    await under75kLabel.click();

    // Only products with an available resolved price under ₹75,000 appear.
    await expect(page.getByTestId("product-card-prod-noor-band")).toBeVisible();
    await expect(page.getByTestId("product-card-prod-gulmohar-earrings")).not.toBeVisible();
    await expect(page.getByTestId("product-card-prod-mayur-choker")).not.toBeVisible();

    // Reset filter restores all items
    const resetBtn = page.getByTestId("btn-reset-price-filter");
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.getByTestId("product-card-prod-mayur-choker")).toBeVisible();
    await expect(page.getByTestId("product-price-prod-gulmohar-earrings")).toContainText("Price unavailable");
    await expect(page.getByTestId("btn-add-to-cart-prod-gulmohar-earrings")).toBeDisabled();
    await expect(countLabel).toContainText("Showing 4 of 4");
  });

  test("24. Consolidated navigation and search work at Desktop 1440px, Tablet 768px, and Mobile 375px under /jawedjeweller/ reload", async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });

    const viewports = [
      { width: 1440, height: 900, label: "Desktop 1440px" },
      { width: 768, height: 1024, label: "Tablet 768px" },
      { width: 375, height: 812, label: "Mobile 375px" },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const res = await page.goto("/", { waitUntil: "domcontentloaded" });
      expect(res?.status(), `${vp.label} initial load`).toBe(200);

      const reloadRes = await page.reload({ waitUntil: "domcontentloaded" });
      expect(reloadRes?.status(), `${vp.label} browser refresh`).toBe(200);

      await expect(page.getByTestId("layout-navbar")).toHaveCount(0);
      await expect(page.getByTestId("navbar-search-form")).toHaveCount(0);
      await expect(page.getByTestId("header-search-bar")).toHaveCount(1);
      await expect(page.getByTestId("header-search-bar")).toBeVisible();
      await expect(page.getByTestId("btn-wishlist-entry")).toBeVisible();
      await expect(page.getByTestId("btn-bag-entry")).toBeVisible();
      await expect(page.getByTestId("layout-breadcrumb")).toBeVisible();

      if (vp.width >= 768) {
        await expect(page.getByTestId("primary-nav-header")).toBeVisible();
        await expect(page.getByTestId("header-business-hub-link")).toBeVisible();
        await expect(page.getByTestId("nav-cat-rings")).toBeVisible();
        await expect(page.getByTestId("breadcrumb-category-shortcuts")).toBeVisible();
      } else {
        await expect(page.getByTestId("btn-open-mobile-nav")).toBeVisible();
      }

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth, `${vp.label} horizontal overflow`).toBeLessThanOrEqual(overflow.clientWidth + 1);
    }
  });

  test("25. DEF-002 Regression: All eight featured products align card, Details, Quick View, Compare, Wishlist, and Bag with canonical catalogue identity", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
    });

    const expectedCards = [
      {
        tab: "latest" as const,
        cardId: "prod-noor-band",
        canonicalId: "prod-r01",
        sku: "JJ-RG-101",
        title: "Noor Celestial Diamond Band",
        slug: "noor-celestial-diamond-band",
        priceText: "₹38,400",
        basePrice: 38400,
        isPurchasable: true,
      },
      {
        tab: "latest" as const,
        cardId: "prod-gulmohar-earrings",
        canonicalId: "prod-e03",
        sku: "JJ-ER-203",
        title: "Iris Emerald Drop Earrings",
        slug: "iris-emerald-drop-earrings",
        priceText: "Price unavailable",
        basePrice: 64000,
        isPurchasable: false,
      },
      {
        tab: "latest" as const,
        cardId: "prod-mayur-choker",
        canonicalId: "prod-n01",
        sku: "JJ-NK-301",
        title: "Rani Sahiba Heritage Polki Choker",
        slug: "rani-sahiba-heritage-polki-choker",
        priceText: "Price unavailable",
        basePrice: 245000,
        isPurchasable: false,
      },
      {
        tab: "latest" as const,
        cardId: "prod-roop-bracelet",
        canonicalId: "prod-b01",
        sku: "JJ-BR-401",
        title: "Noor Classic Diamond Tennis Bracelet",
        slug: "noor-classic-diamond-tennis-bracelet",
        priceText: "₹1,45,000",
        basePrice: 145000,
        isPurchasable: true,
      },
      {
        tab: "bestsellers" as const,
        cardId: "prod-aarya-solitaire",
        canonicalId: "prod-s01",
        sku: "JJ-SL-501",
        title: "Empress Round Solitaire Ring",
        slug: "empress-round-solitaire-ring",
        priceText: "₹1,75,000",
        basePrice: 175000,
        isPurchasable: true,
      },
      {
        tab: "bestsellers" as const,
        cardId: "prod-chandrakor-jhumka",
        canonicalId: "prod-e06",
        sku: "JJ-ER-206",
        title: "Virasat Antique Jhumkas",
        slug: "virasat-antique-jhumkas",
        priceText: "Price unavailable",
        basePrice: 89000,
        isPurchasable: false,
      },
      {
        tab: "bestsellers" as const,
        cardId: "prod-sultana-rani-haar",
        canonicalId: "prod-n05",
        sku: "JJ-NK-305",
        title: "Virasat Temple Gold Haram",
        slug: "virasat-temple-gold-haram",
        priceText: "Price unavailable",
        basePrice: 210000,
        isPurchasable: false,
      },
      {
        tab: "bestsellers" as const,
        cardId: "prod-kada-heritage",
        canonicalId: "prod-bg01",
        sku: "JJ-BN-601",
        title: "Virasat Antique Gold Bangles Pair",
        slug: "virasat-antique-gold-bangles-pair",
        priceText: "Price unavailable",
        basePrice: 182000,
        isPurchasable: false,
      },
    ];

    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      window.localStorage.removeItem("caratcraft_cart_v1");
      window.localStorage.removeItem("caratcraft_wishlist_v1");
      window.localStorage.removeItem("caratcraft_compare_v1");
    });
    await page.reload({ waitUntil: "networkidle" });

    let activeTab: "latest" | "bestsellers" = "latest";

    for (const item of expectedCards) {
      if (item.tab !== activeTab) {
        await page.getByTestId("tab-timeless-bestsellers").click();
        activeTab = item.tab;
      }

      const card = page.getByTestId(`product-card-${item.cardId}`);
      await expect(card).toBeVisible();

      // 1. Card title, price, and canonical Details URL
      await expect(card.locator("h3")).toHaveText(item.title);
      await expect(page.getByTestId(`product-price-${item.cardId}`)).toContainText(
        item.priceText,
      );
      const detailsLink = page.getByTestId(`link-product-details-${item.cardId}`);
      await expect(detailsLink).toHaveText("Details");
      await expect(detailsLink).toHaveAttribute("href", withBase(`/product/${item.slug}`));

      // 2. Quick View product identity, SKU, price, and link
      await page.getByTestId(`btn-quick-view-${item.cardId}`).click();
      const quickView = page.getByTestId("featured-quick-view-modal");
      await expect(quickView).toBeVisible();
      await expect(page.getByRole("dialog", { name: item.title })).toBeVisible();
      await expect(page.getByRole("dialog", { name: item.title })).toContainText(
        `SKU: ${item.sku}`,
      );
      await expect(page.getByTestId("quick-view-price")).toContainText(item.priceText);
      if (item.canonicalId === "prod-e03") {
        await expect(page.getByTestId("quick-view-price")).not.toContainText("₹64,000");
      }
      await expect(page.getByTestId("quick-view-full-details-link")).toHaveAttribute(
        "href",
        withBase(`/product/${item.slug}`),
      );
      await page.keyboard.press("Escape");
      await expect(quickView).not.toBeVisible();

      // 3. Compare product identity, SKU, and price
      await page.getByTestId(`btn-compare-${item.cardId}`).click();
      const compareIds = await page.evaluate(() =>
        JSON.parse(window.localStorage.getItem("caratcraft_compare_v1") || "[]"),
      );
      expect(compareIds).toEqual([item.canonicalId]);

      await page.getByTestId("compare-open-modal-btn").click();
      const compareModal = page.getByTestId("compare-modal");
      await expect(compareModal).toBeVisible();
      await expect(compareModal).toContainText(item.title);
      await expect(compareModal).toContainText(item.sku);
      await expect(compareModal).toContainText(item.priceText);
      if (item.canonicalId === "prod-e03") {
        await expect(compareModal).not.toContainText("₹64,000");
        await expect(page.getByTestId("compare-cell-price-prod-e03")).toContainText("Price unavailable");
        await expect(page.getByTestId("compare-tray-price-prod-e03")).toContainText("Price unavailable");
      }
      await page.keyboard.press("Escape");
      await expect(compareModal).not.toBeVisible();
      await page.getByTestId("compare-clear-all").click();

      // 4. Wishlist product identity
      const wishlistBtn = page.getByTestId(`btn-wishlist-${item.cardId}`);
      await wishlistBtn.click();
      const wishlistStored = await page.evaluate(() =>
        JSON.parse(window.localStorage.getItem("caratcraft_wishlist_v1") || "{}"),
      );
      expect(wishlistStored.items).toHaveLength(1);
      expect(wishlistStored.items[0]).toMatchObject({
        productId: item.canonicalId,
        productSlug: item.slug,
        title: item.title,
        basePrice: item.basePrice,
      });
      if (item.canonicalId === "prod-e03") {
        await page.goto(withBase("/wishlist"));
        await expect(page.getByTestId("wishlist-price-prod-e03")).toHaveText("Price Unavailable");
        await expect(page.getByTestId("wishlist-add-to-bag-btn-prod-e03")).toBeDisabled();
        const cartAfterBlockedWishlistTransfer = await page.evaluate(() =>
          JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}").items ?? [],
        );
        expect(cartAfterBlockedWishlistTransfer).toEqual([]);
        await page.goto("/", { waitUntil: "networkidle" });
      }
      await wishlistBtn.click();

      // 5. Bag product identity and SKU (or blocked Unavailable state for unpriced gemstone items)
      const addToCartBtn = page.getByTestId(`btn-add-to-cart-${item.cardId}`);
      if (!item.isPurchasable) {
        await expect(addToCartBtn).toBeDisabled();
        await expect(addToCartBtn).toContainText("Unavailable");
      } else {
        await addToCartBtn.click();
        const miniCart = page.getByTestId("mini-cart-drawer");
        await expect(miniCart).toBeVisible();
        await expect(miniCart).toContainText(item.title);
        await expect(miniCart).toContainText(`SKU: ${item.sku}`);

        const cartStored = await page.evaluate(() =>
          JSON.parse(window.localStorage.getItem("caratcraft_cart_v1") || "{}"),
        );
        expect(cartStored.items).toHaveLength(1);
        expect(cartStored.items[0]).toMatchObject({
          productId: item.canonicalId,
          productSlug: item.slug,
          title: item.title,
        });
        expect(cartStored.items[0].sku).toContain(item.sku);

        // Remove line item and close mini-cart before next card
        await page
          .getByTestId(`cart-item-remove-${cartStored.items[0].lineItemKey}`)
          .click();
        await page.keyboard.press("Escape");
        await expect(miniCart).not.toBeVisible();
      }
    }
  });

  test("26. DEF-002 Regression: Invalid featured catalogue mapping renders accessible unavailable state without crashing or exposing actions", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.addInitScript(() => {
      window.sessionStorage.setItem("caratcraft_newsletter_modal_seen", "1");
      (
        window as unknown as {
          __CARATCRAFT_TEST_INVALID_FEATURED__?: Array<{
            id: string;
            catalogueProductId: string;
          }>;
        }
      ).__CARATCRAFT_TEST_INVALID_FEATURED__ = [
        {
          id: "prod-invalid-test",
          catalogueProductId: "prod-nonexistent-999",
        },
      ];
    });

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);

    // Valid featured cards still render normally
    await expect(page.getByTestId("product-card-prod-noor-band")).toBeVisible();

    // Invalid entry renders visible accessible unavailable alert card
    const errorCard = page.getByTestId("featured-mapping-error-prod-invalid-test");
    await expect(errorCard).toBeVisible();
    await expect(errorCard).toHaveAttribute("role", "alert");
    await expect(errorCard).toContainText("Product Unavailable");
    await expect(errorCard).toContainText(
      'Canonical product "prod-nonexistent-999" could not be found in the catalogue.',
    );

    // Zero interactive commerce or navigation actions are exposed on the invalid card
    await expect(errorCard.locator("a")).toHaveCount(0);
    await expect(errorCard.locator("button")).toHaveCount(0);
    await expect(
      page.getByTestId("link-product-details-prod-invalid-test"),
    ).toHaveCount(0);
    await expect(
      page.getByTestId("btn-quick-view-prod-invalid-test"),
    ).toHaveCount(0);
    await expect(page.getByTestId("btn-compare-prod-invalid-test")).toHaveCount(0);
    await expect(page.getByTestId("btn-wishlist-prod-invalid-test")).toHaveCount(0);
    await expect(
      page.getByTestId("btn-add-to-cart-prod-invalid-test"),
    ).toHaveCount(0);

    // Price filter must not treat an unavailable sentinel (price 0) as a valid under-75k product
    await page.getByTestId("price-checkbox-label-under-75k").click();
    await expect(errorCard).toHaveCount(0);
    await page.getByTestId("btn-reset-price-filter").click();
    await expect(errorCard).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
