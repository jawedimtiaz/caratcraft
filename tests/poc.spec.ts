import { test, expect } from "@playwright/test";

test.describe("CaratCraft Architecture POC Smoke Tests", () => {
  // Scenario 1: Root page loads with 200 OK and expected title / branding
  test("1. Root page loads with 200 OK and Jawed Jewellers branding", async ({
    page,
  }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Jawed Jewellers/i);
    await expect(
      page.getByRole("heading", { name: "JAWED JEWELLERS" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "CaratCraft Technical POC" })
    ).toBeVisible();
    await expect(page.getByText("workerd V8 Isolates")).toBeVisible();
  });

  // Scenario 2: Product route loads with 200 OK and displays product name
  test("2. Product route loads with 200 OK and displays product details", async ({
    page,
  }) => {
    const response = await page.goto("/poc/product");
    expect(response?.status()).toBe(200);
    const titleLocator = page.getByTestId("product-title");
    await expect(titleLocator).toHaveText("Noor Diamond Band");
    await expect(page.getByText("SKU: JJ-RNG-042")).toBeVisible();
    await expect(page.getByTestId("product-price")).toHaveText("₹74,850");
  });

  // Scenario 3: Changing variant updates displayed price
  test("3. Changing variant updates displayed price reactively", async ({
    page,
  }) => {
    await page.goto("/poc/product");
    const priceLocator = page.getByTestId("product-price");
    await expect(priceLocator).toHaveText("₹74,850");

    // Click 14KT Yellow Gold pill
    const pill14k = page.getByTestId("variant-pill-14k-yellow");
    await pill14k.click();
    await expect(priceLocator).toHaveText("₹59,676");
    await expect(page.getByText("3.75g @ ₹5,850/g")).toBeVisible();

    // Click 18KT Rose Gold pill
    const pillRose = page.getByTestId("variant-pill-18k-rose");
    await pillRose.click();
    await expect(priceLocator).toHaveText("₹76,091");

    // Click back to 18KT Yellow Gold
    const pill18kYellow = page.getByTestId("variant-pill-18k-yellow");
    await pill18kYellow.click();
    await expect(priceLocator).toHaveText("₹74,850");
  });

  // Scenario 4: Business Hub route loads and displays three metric cards
  test("4. Business Hub route loads and displays three operational metric cards", async ({
    page,
  }) => {
    const response = await page.goto("/business-hub");
    expect(response?.status()).toBe(200);
    await expect(page.getByTestId("hub-title")).toBeVisible();

    // Check Open Enquiries
    await expect(page.getByTestId("metric-card-enquiries")).toBeVisible();
    await expect(page.getByTestId("metric-enquiries-count")).toHaveText("12");

    // Check Scheduled Appointments
    await expect(page.getByTestId("metric-card-appointments")).toBeVisible();
    await expect(page.getByTestId("metric-appointments-count")).toHaveText("6");

    // Check Active Catalogue Items
    await expect(page.getByTestId("metric-card-catalogue")).toBeVisible();
    await expect(page.getByTestId("metric-catalogue-count")).toHaveText("124");
  });

  // Scenario 5: /health route returns 200 OK and valid JSON with status 'healthy'
  test("5. /health route returns 200 OK and valid JSON health payload", async ({
    request,
  }) => {
    const response = await request.get("/health");
    expect(response.status()).toBe(200);
    const contentType = response.headers()["content-type"];
    expect(contentType).toContain("application/json");

    const body = await response.json();
    expect(body.status).toBe("healthy");
    expect(body.server).toBe("cloudflare-workers");
    expect(body.brand).toBe("Jawed Jewellers");
    expect(body.project).toBe("CaratCraft");
    expect(body.timestamp).toBeDefined();
  });

  // Scenario 6: Non-existent route returns 404 page
  test("6. Non-existent route returns 404 error page", async ({ page }) => {
    const response = await page.goto("/non-existent-route-for-testing");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("404")).toBeVisible();
    await expect(
      page.getByText("The requested page could not be found.")
    ).toBeVisible();
  });

  // Scenario 7: Mobile viewport test (375x667)
  test("7. Mobile viewport (375x667) renders correctly without layout breaks", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "JAWED JEWELLERS" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "CaratCraft Technical POC" })
    ).toBeVisible();

    await page.goto("/poc/product");
    await expect(page.getByTestId("product-title")).toBeVisible();
    await expect(page.getByTestId("product-price")).toBeVisible();
  });

  // Scenario 8: Verify no console errors during navigation
  test("8. Navigation across routes completes without console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    await page.goto("/");
    await page.getByTestId("link-product").click();
    await expect(page).toHaveURL(/\/poc\/product/);
    await expect(page.getByTestId("product-title")).toBeVisible();

    await page.goto("/");
    await page.getByTestId("link-business-hub").click();
    await expect(page).toHaveURL(/\/business-hub/);
    await expect(page.getByTestId("hub-title")).toBeVisible();

    // Verify zero console errors
    expect(errors).toEqual([]);
  });
});
