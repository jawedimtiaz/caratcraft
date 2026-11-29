import type { Config } from "@react-router/dev/config";

function normalizeBasename(rawBase: string | undefined): string {
  const trimmed = (rawBase ?? "/jawedjewellers").trim();
  if (!trimmed || trimmed === "/") return "/";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  // React Router dev requires `basename` to begin with Vite `base` (which includes a trailing slash).
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export default {
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  basename: normalizeBasename(process.env.CARATCRAFT_BASE_PATH),
} satisfies Config;
