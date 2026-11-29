import { test as base, expect } from "@playwright/test";

export const BASE_PATH = (
  process.env.CARATCRAFT_BASE_PATH ?? "/jawedjewellers"
).replace(/\/$/, "");

export function withBase(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (!BASE_PATH || BASE_PATH === "/") {
    return path;
  }
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  if (path === "/") {
    return `${BASE_PATH}/`;
  }
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

export const test = base.extend({
  page: async ({ page }, use) => {
    const originalGoto = page.goto.bind(page);
    page.goto = (url, options) => originalGoto(withBase(url), options);
    await use(page);
  },
  request: async ({ request }, use) => {
    const originalGet = request.get.bind(request);
    request.get = (url, options) => originalGet(withBase(url), options);
    await use(request);
  },
});

export { expect };
