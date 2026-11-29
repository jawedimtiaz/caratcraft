import { reactRouter } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const isTestTelemetry =
    mode === "development" || process.env.CARATCRAFT_TEST_BUILD === "true";

  return {
    define: {
      __CARATCRAFT_TEST_TELEMETRY__: JSON.stringify(isTestTelemetry),
    },
    plugins: [
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tailwindcss(),
      reactRouter(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
  };
});
