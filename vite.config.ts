import fs from "node:fs";
import path from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

function normalizeBase(rawBase: string | undefined): string {
  const trimmed = (rawBase ?? "/jawedjeweller").trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

function devRootRedirectPlugin(base: string): Plugin {
  const baseNoSlash = base.endsWith("/") ? base.slice(0, -1) : base;
  const redirectMiddleware = (
    req: { url?: string },
    res: {
      statusCode: number;
      setHeader: (name: string, value: string) => void;
      end: () => void;
    },
    next: () => void,
  ) => {
    const reqPath = (req.url ?? "/").split("?")[0];
    if (
      reqPath === "/" ||
      reqPath === "/index.html" ||
      reqPath === baseNoSlash
    ) {
      res.statusCode = 302;
      res.setHeader("Location", base);
      res.end();
      return;
    }
    next();
  };

  return {
    name: "caratcraft-dev-root-redirect",
    configureServer(server) {
      if (base === "/") return;
      server.middlewares.use(redirectMiddleware);
    },
    configurePreviewServer(server) {
      if (base === "/") return;
      server.middlewares.use(redirectMiddleware);
    },
  };
}

function productAssetsPlugin(base: string): Plugin {
  const productsDir = path.resolve(process.cwd(), "app/assets/images/products");
  const assetsPrefix = `${base}assets/products/`;

  const serveProductAsset = (
    req: { url?: string; method?: string },
    res: {
      statusCode: number;
      setHeader: (name: string, value: string) => void;
      end: (chunk?: unknown) => void;
    } & NodeJS.WritableStream,
    next: () => void,
  ) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    const reqPath = (req.url ?? "/").split("?")[0];
    if (!reqPath.startsWith(assetsPrefix)) {
      next();
      return;
    }

    const filename = reqPath.slice(assetsPrefix.length);
    if (
      !filename ||
      filename.includes("/") ||
      filename.includes("\\") ||
      filename.includes("..") ||
      !filename.endsWith(".webp")
    ) {
      next();
      return;
    }

    const filePath = path.join(productsDir, filename);
    if (!fs.existsSync(filePath)) {
      next();
      return;
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "image/webp");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  };

  return {
    name: "caratcraft-product-assets",
    configureServer(server) {
      server.middlewares.use(serveProductAsset);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveProductAsset);
    },
    writeBundle(outputOptions) {
      const outDir = outputOptions.dir ?? "";
      if (!outDir.endsWith(path.join("build", "client")) && !outDir.endsWith("client")) {
        return;
      }
      if (!fs.existsSync(productsDir)) return;
      const targetDir = path.join(outDir, "assets", "products");
      fs.mkdirSync(targetDir, { recursive: true });
      for (const entry of fs.readdirSync(productsDir)) {
        if (!entry.endsWith(".webp")) continue;
        fs.copyFileSync(path.join(productsDir, entry), path.join(targetDir, entry));
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const isTestTelemetry =
    mode === "development" || process.env.CARATCRAFT_TEST_BUILD === "true";
  const base = normalizeBase(process.env.CARATCRAFT_BASE_PATH);

  return {
    base,
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
    preview: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
    define: {
      __CARATCRAFT_TEST_TELEMETRY__: JSON.stringify(isTestTelemetry),
    },
    plugins: [
      devRootRedirectPlugin(base),
      productAssetsPlugin(base),
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tailwindcss(),
      reactRouter(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
  };
});
