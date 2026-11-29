import { reactRouter } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

function normalizeBase(rawBase: string | undefined): string {
  const trimmed = (rawBase ?? "/jawedjewellers").trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

function devRootRedirectPlugin(base: string): Plugin {
  return {
    name: "caratcraft-dev-root-redirect",
    configureServer(server) {
      if (base === "/") return;
      const baseNoSlash = base.endsWith("/") ? base.slice(0, -1) : base;
      server.middlewares.use((req, res, next) => {
        if (
          req.url === "/" ||
          req.url === "/index.html" ||
          req.url === baseNoSlash
        ) {
          res.statusCode = 302;
          res.setHeader("Location", base);
          res.end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const isTestTelemetry =
    mode === "development" || process.env.CARATCRAFT_TEST_BUILD === "true";
  const base = normalizeBase(process.env.CARATCRAFT_BASE_PATH);

  return {
    base,
    define: {
      __CARATCRAFT_TEST_TELEMETRY__: JSON.stringify(isTestTelemetry),
    },
    plugins: [
      devRootRedirectPlugin(base),
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tailwindcss(),
      reactRouter(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
  };
});
