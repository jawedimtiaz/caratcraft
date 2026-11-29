import { test, expect } from "./test-base";
import * as fs from "node:fs";
import * as path from "node:path";

const PAGES = [
  { name: "homepage", route: "/" },
  { name: "catalogue", route: "/catalogue" },
  { name: "product-detail", route: "/product/jdw-ring-solitaire-01" },
  { name: "wishlist", route: "/wishlist" },
  { name: "bag", route: "/bag" },
  { name: "business-hub", route: "/business-hub" },
  { name: "design-system", route: "/design-system" },
];

const VIEWPORTS = [
  { device: "desktop", width: 1366, height: 768 },
  { device: "mobile", width: 375, height: 812 },
];

test.describe("CaratCraft Phase 6.5.8 Visual QA Screenshot Capture", () => {
  for (const vp of VIEWPORTS) {
    for (const p of PAGES) {
      test(`Capture ${p.name} at ${vp.device} (${vp.width}x${vp.height})`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        
        const response = await page.goto(p.route);
        expect(response?.status()).toBe(200);

        // Wait for network/hydration to settle
        await page.waitForTimeout(1000);

        const screenshotsDir = path.resolve(process.cwd(), "docs/screenshots");
        if (!fs.existsSync(screenshotsDir)) {
          fs.mkdirSync(screenshotsDir, { recursive: true });
        }

        const filePath = path.join(screenshotsDir, `${vp.device}-${p.name}.png`);
        await page.screenshot({ path: filePath, fullPage: true });

        // Verify file was created
        expect(fs.existsSync(filePath)).toBe(true);
      });
    }
  }
});
