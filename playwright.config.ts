import { defineConfig, devices } from "@playwright/test";

const isWindows = process.platform === "win32";
const npxCommand = isWindows ? "npx.cmd" : "npx";
const buildPrefix = isWindows ? `call ${npxCommand}` : npxCommand;

const webServerEnv: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string"
    )
  ),
  CARATCRAFT_TEST_BUILD: "true",
};

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:8787",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chrome",
      use: {
        viewport: { width: 375, height: 667 },
        isMobile: true,
      },
    },
  ],
  webServer: {
    command: `${buildPrefix} react-router build && ${npxCommand} wrangler dev --port 8787 --ip 127.0.0.1`,
    url: "http://127.0.0.1:8787/jawedjewellers/health",
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
    env: webServerEnv,
  },
});
