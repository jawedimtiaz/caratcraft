import { test, expect, BASE_PATH, withBase } from "./test-base";

const TARGET_ROUTES = [
  { path: "/", expectedStatus: 200, name: "Homepage" },
  { path: "/catalogue", expectedStatus: 200, name: "Catalogue" },
  {
    path: "/product/noor-celestial-diamond-band",
    expectedStatus: 200,
    name: "Product Detail",
  },
  { path: "/business-hub", expectedStatus: 200, name: "Business Hub" },
  { path: "/contact", expectedStatus: 200, name: "Contact" },
  { path: "/loyalty", expectedStatus: 200, name: "Loyalty" },
  { path: "/does-not-exist", expectedStatus: 404, name: "404 Recovery" },
] as const;

const VIEWPORTS = [
  { name: "Desktop 1440x900", width: 1440, height: 900 },
  { name: "Tablet 768x1024", width: 768, height: 1024 },
  { name: "Mobile 375x812", width: 375, height: 812 },
] as const;

const EXPECTED_FONT_FAMILIES = ["Inter", "Cormorant Garamond"] as const;

function isExpected404ConsoleMessage(
  routePath: string,
  expectedStatus: number,
  text: string,
  locationUrl?: string,
): boolean {
  if (expectedStatus !== 404) return false;
  const is404ResourceMsg =
    text.includes("Failed to load resource") && text.includes("404");
  if (!is404ResourceMsg) return false;
  return !locationUrl || locationUrl.includes(routePath);
}

test.describe("DEF-001 Regression — Hydration & Self-Hosted Fonts", () => {
  test("1. SSR document heads exclude external Google Fonts and serve expected status codes", async ({
    request,
  }) => {
    for (const route of TARGET_ROUTES) {
      const response = await request.get(route.path);
      expect(response.status(), `SSR GET ${route.path}`).toBe(
        route.expectedStatus,
      );

      const html = await response.text();
      const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
      const headHtml = headMatch?.[1] ?? html;

      expect(
        headHtml,
        `SSR <head> on ${route.path} must not contain fonts.googleapis.com`,
      ).not.toContain("fonts.googleapis.com");
      expect(
        headHtml,
        `SSR <head> on ${route.path} must not contain fonts.gstatic.com`,
      ).not.toContain("fonts.gstatic.com");
      expect(
        headHtml,
        `SSR <head> on ${route.path} must include subpath stylesheet`,
      ).toContain(`${BASE_PATH}/assets/`);
      expect(
        headHtml,
        `SSR <head> on ${route.path} must include favicon`,
      ).toContain(`${BASE_PATH}/favicon.ico`);
    }
  });

  test("2. Self-hosted WOFF2 fonts load from same-origin subpath with zero hydration/page errors across all routes", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const externalFontRequests: string[] = [];
    const failedFontRequests: string[] = [];
    const loadedFontResponses: Array<{
      url: string;
      status: number;
      contentType: string;
    }> = [];

    let currentRoute: (typeof TARGET_ROUTES)[number] = TARGET_ROUTES[0];

    page.on("pageerror", (err) => {
      pageErrors.push(`[${page.url()}] ${err.message}`);
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        const text = msg.text();
        const locUrl = msg.location()?.url;
        if (
          !isExpected404ConsoleMessage(
            currentRoute.path,
            currentRoute.expectedStatus,
            text,
            locUrl,
          )
        ) {
          consoleErrors.push(`[${page.url()}] ${text}`);
        }
      }
    });
    page.on("request", (req) => {
      const url = req.url();
      if (
        url.includes("fonts.googleapis.com") ||
        url.includes("fonts.gstatic.com")
      ) {
        externalFontRequests.push(url);
      }
    });
    page.on("requestfailed", (req) => {
      const url = req.url();
      if (
        req.resourceType() === "font" ||
        url.endsWith(".woff2") ||
        url.includes("fonts.googleapis.com") ||
        url.includes("fonts.gstatic.com")
      ) {
        failedFontRequests.push(
          `${url} (${req.failure()?.errorText ?? "failed"})`,
        );
      }
    });
    page.on("response", (res) => {
      const url = res.url();
      if (res.request().resourceType() === "font" || url.endsWith(".woff2")) {
        if (res.status() >= 400) {
          failedFontRequests.push(`${res.status()} ${url}`);
        } else {
          loadedFontResponses.push({
            url,
            status: res.status(),
            contentType: res.headers()["content-type"] ?? "",
          });
        }
      }
    });

    for (const route of TARGET_ROUTES) {
      currentRoute = route;
      const res = await page.goto(route.path, { waitUntil: "networkidle" });
      expect(res?.status(), `GET ${route.path}`).toBe(route.expectedStatus);

      // Verify no external Google Fonts links in live DOM head
      const externalLinksCount = await page.evaluate(
        () =>
          document.head.querySelectorAll(
            'link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]',
          ).length,
      );
      expect(
        externalLinksCount,
        `External Google Fonts links on ${route.path}`,
      ).toBe(0);

      // Verify exactly one #caratcraft-root-jsonld element
      const jsonLdCount = await page.evaluate(
        () => document.querySelectorAll("#caratcraft-root-jsonld").length,
      );
      expect(jsonLdCount, `#caratcraft-root-jsonld count on ${route.path}`).toBe(
        1,
      );

      // Verify fonts actually load via document.fonts (not just CSS declaration)
      const fontStatus = await page.evaluate(async (families) => {
        await document.fonts.ready;
        const loadedFaces = Array.from(document.fonts)
          .filter((face) => face.status === "loaded")
          .map((face) => ({
            family: face.family.replace(/^["']|["']$/g, ""),
            weight: face.weight,
            style: face.style,
            status: face.status,
          }));

        const bodyFontFamily = getComputedStyle(document.body).fontFamily;
        const serifEl = document.querySelector(".font-serif");
        const serifFontFamily = serifEl
          ? getComputedStyle(serifEl).fontFamily
          : null;

        const checks = {
          interRegular: document.fonts.check('400 16px "Inter"'),
          interBold: document.fonts.check('700 16px "Inter"'),
          cormorantRegular: document.fonts.check('400 24px "Cormorant Garamond"'),
          cormorantBold: document.fonts.check('700 24px "Cormorant Garamond"'),
        };

        const loadedFamilies = families.filter((fam) =>
          loadedFaces.some((face) => face.family === fam),
        );

        return {
          loadedFaces,
          loadedFamilies,
          bodyFontFamily,
          serifFontFamily,
          checks,
        };
      }, [...EXPECTED_FONT_FAMILIES]);

      expect(
        fontStatus.loadedFamilies,
        `Loaded font families on ${route.path}`,
      ).toEqual([...EXPECTED_FONT_FAMILIES]);
      expect(
        fontStatus.checks.interRegular,
        `Inter 400 loaded check on ${route.path}`,
      ).toBe(true);
      expect(
        fontStatus.checks.interBold,
        `Inter 700 loaded check on ${route.path}`,
      ).toBe(true);
      expect(
        fontStatus.checks.cormorantRegular,
        `Cormorant Garamond 400 loaded check on ${route.path}`,
      ).toBe(true);
      expect(
        fontStatus.checks.cormorantBold,
        `Cormorant Garamond 700 loaded check on ${route.path}`,
      ).toBe(true);
      expect(fontStatus.bodyFontFamily).toContain("Inter");
      if (fontStatus.serifFontFamily !== null) {
        expect(fontStatus.serifFontFamily).toContain("Cormorant Garamond");
      }

      // Reload check to confirm hydration consistency on refresh
      const reloadRes = await page.reload({ waitUntil: "networkidle" });
      expect(reloadRes?.status(), `Reload ${route.path}`).toBe(
        route.expectedStatus,
      );
      const postReloadJsonLdCount = await page.evaluate(
        () => document.querySelectorAll("#caratcraft-root-jsonld").length,
      );
      expect(
        postReloadJsonLdCount,
        `Post-reload #caratcraft-root-jsonld count on ${route.path}`,
      ).toBe(1);
    }

    // Verify font network requests used same-origin CaratCraft subpath assets
    expect(externalFontRequests).toEqual([]);
    expect(failedFontRequests).toEqual([]);
    expect(loadedFontResponses.length).toBeGreaterThanOrEqual(2);

    const expectedOrigin = new URL(page.url()).origin;
    for (const fontRes of loadedFontResponses) {
      const parsed = new URL(fontRes.url);
      expect(parsed.origin).toBe(expectedOrigin);
      expect(parsed.pathname.startsWith(`${BASE_PATH}/assets/`)).toBe(true);
      expect(parsed.pathname.endsWith(".woff2")).toBe(true);
      expect(fontRes.status).toBe(200);
      expect(fontRes.contentType).toContain("font/woff2");
    }

    expect(
      loadedFontResponses.some((r) => r.url.includes("/inter-")),
      "At least one Inter WOFF2 asset loaded over same-origin",
    ).toBe(true);
    expect(
      loadedFontResponses.some((r) => r.url.includes("/cormorant-garamond-")),
      "At least one Cormorant Garamond WOFF2 asset loaded over same-origin",
    ).toBe(true);

    // Zero hydration or uncaught runtime errors
    expect(pageErrors, "Uncaught page errors").toEqual([]);
    expect(consoleErrors, "Console errors (including hydration #418)").toEqual(
      [],
    );
  });

  for (const vp of VIEWPORTS) {
    test(`3. Clean hydration, fonts, and layout at ${vp.name}`, async ({
      page,
      isMobile,
    }) => {
      test.skip(
        Boolean(isMobile),
        "Explicit multi-viewport matrix runs under chromium project",
      );

      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      let currentRoute: (typeof TARGET_ROUTES)[number] = TARGET_ROUTES[0];

      page.on("pageerror", (err) => {
        pageErrors.push(`[${page.url()}] ${err.message}`);
      });
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          const text = msg.text();
          const locUrl = msg.location()?.url;
          if (
            !isExpected404ConsoleMessage(
              currentRoute.path,
              currentRoute.expectedStatus,
              text,
              locUrl,
            )
          ) {
            consoleErrors.push(`[${page.url()}] ${text}`);
          }
        }
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const route of TARGET_ROUTES) {
        currentRoute = route;
        const res = await page.goto(withBase(route.path), {
          waitUntil: "networkidle",
        });
        expect(res?.status(), `${vp.name} GET ${route.path}`).toBe(
          route.expectedStatus,
        );

        const heading = page.locator("h1").first();
        await expect(
          heading,
          `Primary h1 visible on ${route.path} at ${vp.name}`,
        ).toBeVisible();

        const layoutState = await page.evaluate(async (families) => {
          await document.fonts.ready;
          const loadedFamilies = families.filter((fam) =>
            Array.from(document.fonts).some(
              (face) =>
                face.status === "loaded" &&
                face.family.replace(/^["']|["']$/g, "") === fam,
            ),
          );
          const mainEl = document.querySelector("main");
          const mainRect = mainEl?.getBoundingClientRect();

          return {
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            jsonLdCount: document.querySelectorAll("#caratcraft-root-jsonld")
              .length,
            loadedFamilies,
            mainWidth: mainRect?.width ?? 0,
            mainHeight: mainRect?.height ?? 0,
          };
        }, [...EXPECTED_FONT_FAMILIES]);

        expect(
          layoutState.scrollWidth,
          `No horizontal overflow on ${route.path} at ${vp.name}`,
        ).toBeLessThanOrEqual(layoutState.clientWidth);
        expect(
          layoutState.jsonLdCount,
          `Single #caratcraft-root-jsonld on ${route.path} at ${vp.name}`,
        ).toBe(1);
        expect(
          layoutState.loadedFamilies,
          `Loaded font families on ${route.path} at ${vp.name}`,
        ).toEqual([...EXPECTED_FONT_FAMILIES]);
        expect(
          layoutState.mainWidth,
          `Main width > 0 on ${route.path} at ${vp.name}`,
        ).toBeGreaterThan(0);
        expect(
          layoutState.mainHeight,
          `Main height > 0 on ${route.path} at ${vp.name}`,
        ).toBeGreaterThan(0);
      }

      expect(pageErrors, `Page errors at ${vp.name}`).toEqual([]);
      expect(consoleErrors, `Console errors at ${vp.name}`).toEqual([]);
    });
  }
});
