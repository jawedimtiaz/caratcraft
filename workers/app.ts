import { createRequestHandler } from "react-router";

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

const DEFAULT_BASE_PATH = "/jawedjeweller";

function normalizeBasePath(raw: string | undefined): string {
  const trimmed = (raw ?? DEFAULT_BASE_PATH).trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading.slice(0, -1) : withLeading;
}

const CARATCRAFT_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

function applySecurityHeaders(
  response: Response,
  options: {
    cacheControl?: string;
    isDocument?: boolean;
    isProduction?: boolean;
  }
): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  if (options.isDocument) {
    const csp = options.isProduction
      ? `${CARATCRAFT_CSP}; frame-ancestors 'self'`
      : CARATCRAFT_CSP.replace("connect-src 'self'", "connect-src 'self' ws: wss:");
    headers.set("Content-Security-Policy", csp);
  }

  if (options.cacheControl) {
    headers.set("Cache-Control", options.cacheControl);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const basePath = normalizeBasePath(env.CARATCRAFT_BASE_PATH);
    const isLocalHost =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";
    const isProduction = import.meta.env.MODE === "production";

    if (basePath !== "/") {
      const isWithinBase =
        url.pathname === basePath || url.pathname.startsWith(`${basePath}/`);

      if (!isWithinBase) {
        // Local developer preview convenience only; never interferes with non-local hostnames.
        if (isLocalHost && url.pathname === "/") {
          return Response.redirect(new URL(`${basePath}/`, url), 302);
        }
        return new Response("Not Found", {
          status: 404,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }

      // Rewrite subpath static assets (/jawedjeweller/assets/* and /jawedjeweller/favicon.ico)
      // to root paths in the Cloudflare ASSETS bundle so built files resolve cleanly.
      if (
        env.ASSETS &&
        (request.method === "GET" || request.method === "HEAD")
      ) {
        const strippedPath = url.pathname.slice(basePath.length) || "/";
        const isStaticAssetRequest =
          strippedPath.startsWith("/assets/") ||
          strippedPath === "/favicon.ico" ||
          strippedPath === "/robots.txt";

        if (isStaticAssetRequest) {
          const assetUrl = new URL(request.url);
          assetUrl.pathname = strippedPath;
          const assetRequest = new Request(assetUrl.toString(), request);
          const assetResponse = await env.ASSETS.fetch(assetRequest);

          if (assetResponse.status !== 404) {
            const isImmutableBundle = strippedPath.startsWith("/assets/");
            return applySecurityHeaders(assetResponse, {
              cacheControl: isImmutableBundle
                ? "public, max-age=31536000, immutable"
                : "public, max-age=86400",
              isDocument: false,
              isProduction,
            });
          }

          return new Response("Not Found", {
            status: 404,
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
              "X-Content-Type-Options": "nosniff",
            },
          });
        }
      }
    }

    let handlerRequest: Request = request;
    if (basePath !== "/" && url.pathname === basePath) {
      const normalizedUrl = new URL(request.url);
      normalizedUrl.pathname = `${basePath}/`;
      handlerRequest = new Request(normalizedUrl.toString(), request);
    }

    const response = await requestHandler(handlerRequest);

    const isHealthEndpoint =
      url.pathname === `${basePath}/health` || url.pathname === "/health";
    const contentType = response.headers.get("Content-Type") ?? "";
    const isHtml = contentType.includes("text/html");

    return applySecurityHeaders(response, {
      cacheControl: isHealthEndpoint
        ? "no-store"
        : isHtml
          ? "public, max-age=0, must-revalidate"
          : undefined,
      isDocument: isHtml,
      isProduction,
    });
  },
} satisfies ExportedHandler<Env>;
