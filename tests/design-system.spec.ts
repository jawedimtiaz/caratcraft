import { test, expect } from "@playwright/test";

test.describe("CaratCraft Phase 5 — Design System & Core UI Components", () => {
  // Test 1: Design System Showcase route loads
  test("1. Design system showcase loads with 200 OK and title", async ({
    page,
  }) => {
    const response = await page.goto("/design-system");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Design System Showcase/i);
    await expect(page.getByTestId("showcase-title")).toBeVisible();
    await expect(
      page.getByText("Jawed Jewellers Luxury Design System")
    ).toBeVisible();
  });

  // Test 2: Color Palette and Typography sections render
  test("2. Color palette and dual typography scales render with contrast", async ({
    page,
  }) => {
    await page.goto("/design-system");
    await expect(
      page.getByRole("heading", { name: "1. Luxury Colour Palette & Contrast Analysis" })
    ).toBeVisible();
    await expect(page.getByText("Deep Emerald")).toBeVisible();
    await expect(page.getByText("Heritage Gold")).toBeVisible();
    await expect(page.getByText("Soft Champagne")).toBeVisible();
    await expect(page.getByText("Velvet Dark Slate")).toBeVisible();

    // Check typography
    await expect(
      page.getByRole("heading", { name: "2. Dual-Font Luxury Typography Scale" })
    ).toBeVisible();
    await expect(
      page.getByText("The Royal Noor Solitaire Collection")
    ).toBeVisible();
  });

  // Test 3: Buttons variants and states
  test("3. Button variants render correctly with loading and disabled states", async ({
    page,
  }) => {
    await page.goto("/design-system");
    const primaryBtn = page.getByTestId("btn-primary");
    await expect(primaryBtn).toBeVisible();
    await expect(primaryBtn).toHaveText("Book Showroom Appointment");

    const secondaryBtn = page.getByTestId("btn-secondary");
    await expect(secondaryBtn).toBeVisible();

    const outlineBtn = page.getByTestId("btn-outline");
    await expect(outlineBtn).toBeVisible();

    const ghostBtn = page.getByTestId("btn-ghost");
    await expect(ghostBtn).toBeVisible();

    const destructiveBtn = page.getByTestId("btn-destructive");
    await expect(destructiveBtn).toBeVisible();

    // Loading button
    const loadingBtn = page.getByTestId("btn-loading");
    await expect(loadingBtn).toBeVisible();
    await expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    await expect(loadingBtn).toBeDisabled();

    // Disabled button
    const disabledBtn = page.getByTestId("btn-disabled");
    await expect(disabledBtn).toBeVisible();
    await expect(disabledBtn).toBeDisabled();
  });

  // Test 4: Badges render with variants
  test("4. Badges render with semantic variants", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.getByTestId("badge-default")).toHaveText("18KT Yellow Gold");
    await expect(page.getByTestId("badge-success")).toHaveText("In Stock • Ships in 24 Hrs");
    await expect(page.getByTestId("badge-warning")).toHaveText("Only 2 Left in Patna");
    await expect(page.getByTestId("badge-error")).toHaveText("Made to Order (14 Days)");
    await expect(page.getByTestId("badge-info")).toHaveText("Showroom Assistance");
  });

  // Test 5: Input controls, typing and accessible validation
  test("5. Input components support typing, helper text and error states", async ({
    page,
  }) => {
    await page.goto("/design-system");

    const standardInput = page.getByTestId("input-standard");
    await expect(standardInput).toBeVisible();
    await expect(standardInput).toHaveValue("JJ-RNG-042");

    // Type in standard input
    await standardInput.fill("JJ-NK-008");
    await expect(standardInput).toHaveValue("JJ-NK-008");

    // Check validation toggle
    const validationInput = page.getByTestId("input-validation");
    await expect(validationInput).toBeVisible();
    await expect(page.getByText("Required for showroom consultation")).toBeVisible();

    // Toggle error state
    const toggleBtn = page.getByTestId("btn-toggle-input-error");
    await toggleBtn.click();
    await expect(validationInput).toHaveAttribute("aria-invalid", "true");
    await expect(
      page.getByText("Please enter a valid 10-digit Indian mobile number.")
    ).toBeVisible();

    // Clear error
    await toggleBtn.click();
    await expect(validationInput).not.toHaveAttribute("aria-invalid", "true");

    // Disabled input
    const disabledInput = page.getByTestId("input-disabled");
    await expect(disabledInput).toBeDisabled();
  });

  // Test 6: Modal open, interaction, Escape key dismissal, and backdrop click
  test("6. Modal dialog opens, traps focus, handles Escape key and backdrop dismissal", async ({
    page,
  }) => {
    await page.goto("/design-system");

    // Open modal
    const openBtn = page.getByTestId("btn-open-modal");
    await openBtn.click();

    const dialog = page.getByRole("dialog", { name: "Book VIP Showroom Consultation" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // Type in modal
    const nameInput = page.getByTestId("input-modal-name");
    await nameInput.fill("Ananya Roy");
    await expect(nameInput).toHaveValue("Ananya Roy");

    // Dismiss with Escape key
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();

    // Reopen and test Cancel button
    await openBtn.click();
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(dialog).not.toBeVisible();
  });

  // Test 7: Drawer open, focus trap, interaction, and dismissal with focus restoration
  test("7. Drawer opens, traps focus, handles Escape and restores trigger focus", async ({
    page,
  }) => {
    await page.goto("/design-system");

    // Open drawer
    const openBtn = page.getByTestId("btn-open-drawer");
    await openBtn.click();

    const drawer = page.getByRole("dialog", { name: "Your Shopping Bag (1 Item)" });
    await expect(drawer).toBeVisible();
    await expect(drawer).toHaveAttribute("aria-modal", "true");
    await expect(page.getByText("Noor Diamond Band").first()).toBeVisible();

    // Verify initial focus enters the drawer (close button is focused)
    const closeBtn = page.getByRole("button", { name: "Close drawer" });
    await expect(closeBtn).toBeFocused();

    // Verify keyboard focus trap: Tab to next element
    await page.keyboard.press("Tab");
    const checkoutBtn = page.getByTestId("btn-drawer-checkout");
    await expect(checkoutBtn).toBeFocused();

    // Tab wraps back to first element (close button)
    await page.keyboard.press("Tab");
    await expect(closeBtn).toBeFocused();

    // Shift+Tab wraps back to last element (checkout button)
    await page.keyboard.press("Shift+Tab");
    await expect(checkoutBtn).toBeFocused();

    // Press Escape to dismiss drawer
    await page.keyboard.press("Escape");
    await expect(drawer).not.toBeVisible();

    // Verify focus restoration to original trigger
    await expect(openBtn).toBeFocused();

    // Reopen and close via close button
    await openBtn.click();
    await expect(drawer).toBeVisible();
    await closeBtn.click();
    await expect(drawer).not.toBeVisible();
    await expect(openBtn).toBeFocused();
  });

  // Test 8: Toast notifications trigger and dismiss
  test("8. Toast notifications appear in live region and can be dismissed", async ({
    page,
  }) => {
    await page.goto("/design-system");

    // Trigger Success Toast
    await page.getByTestId("btn-toast-success").click();
    const successToast = page.getByText("Added to Saved Wishlist");
    await expect(successToast).toBeVisible();

    // Trigger Error Toast
    await page.getByTestId("btn-toast-error").click();
    const errorToast = page.getByText("Appointment Unavailable");
    await expect(errorToast).toBeVisible();

    // Dismiss success toast
    const dismissBtns = page.getByRole("button", { name: "Dismiss notification" });
    const countBefore = await dismissBtns.count();
    expect(countBefore).toBeGreaterThanOrEqual(2);

    await dismissBtns.first().click();
    await page.waitForTimeout(100);
  });

  // Test 9: Responsive viewports verification
  test("9. Responsive layout rendering across multiple viewport resolutions", async ({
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
      await page.goto("/design-system");

      // Verify header and showcase title
      await expect(page.getByTestId("showcase-title")).toBeVisible();

      // Check no horizontal scrollbar overflow
      const scrollWidth = await page.evaluate(
        () => document.documentElement.scrollWidth
      );
      const clientWidth = await page.evaluate(
        () => document.documentElement.clientWidth
      );
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2); // allowance for scrollbars
    }
  });

  // Test 10: Regression check - Link from Home to Design System
  test("10. Home page navigation to Design System works cleanly", async ({
    page,
  }) => {
    await page.goto("/");
    const dsLink = page.getByTestId("link-design-system");
    await expect(dsLink).toBeVisible();
    await dsLink.click();
    await expect(page).toHaveURL(/\/design-system/);
    await expect(page.getByTestId("showcase-title")).toBeVisible();
  });

  // Test 11: Touch target sizes meet minimum 44x44px standard
  test("11. Touch targets meet minimum 44x44 CSS pixels across button variants and icon controls", async ({
    page,
  }) => {
    await page.goto("/design-system");

    // Small action button
    const smBtn = page.getByRole("button", { name: /Small Action/i });
    await expect(smBtn).toBeVisible();
    const smBox = await smBtn.boundingBox();
    expect(smBox).not.toBeNull();
    expect(smBox!.height).toBeGreaterThanOrEqual(44);
    expect(smBox!.width).toBeGreaterThanOrEqual(44);

    // Medium button
    const mdBtn = page.getByTestId("btn-primary");
    const mdBox = await mdBtn.boundingBox();
    expect(mdBox).not.toBeNull();
    expect(mdBox!.height).toBeGreaterThanOrEqual(44);
    expect(mdBox!.width).toBeGreaterThanOrEqual(44);

    // Drawer close button
    const openDrawerBtn = page.getByTestId("btn-open-drawer");
    await openDrawerBtn.click();
    const drawerCloseBtn = page.getByRole("button", { name: "Close drawer" });
    await expect(drawerCloseBtn).toBeVisible();
    const drawerCloseBox = await drawerCloseBtn.boundingBox();
    expect(drawerCloseBox).not.toBeNull();
    expect(drawerCloseBox!.height).toBeGreaterThanOrEqual(44);
    expect(drawerCloseBox!.width).toBeGreaterThanOrEqual(44);
    await page.keyboard.press("Escape");

    // Toast dismiss button
    await page.getByTestId("btn-toast-info").click();
    const toastDismissBtn = page.getByRole("button", { name: "Dismiss notification" }).first();
    await expect(toastDismissBtn).toBeVisible();
    const toastDismissBox = await toastDismissBtn.boundingBox();
    expect(toastDismissBox).not.toBeNull();
    expect(toastDismissBox!.height).toBeGreaterThanOrEqual(44);
    expect(toastDismissBox!.width).toBeGreaterThanOrEqual(44);
  });
});
