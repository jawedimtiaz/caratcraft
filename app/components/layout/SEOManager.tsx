/**
 * CaratCraft SEOManager Component
 * Dynamically synchronizes document title, meta description, and OpenGraph/Twitter tags
 * using the `getMetaTags` and `applyDocumentSeo` utilities on route location changes.
 */

import * as React from "react";
import { useLocation, useMatches } from "react-router";
import { applyDocumentSeo, getMetaTags, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from "~/utils/seo";

interface RouteModuleWithMeta {
  meta?:
    | Record<string, unknown>[]
    | ((args: {
        loaderData: unknown;
        data: unknown;
        params: Record<string, string | undefined>;
        location: ReturnType<typeof useLocation>;
        matches: unknown[];
      }) => Record<string, unknown>[]);
}

export const SEOManager: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const matches = useMatches();

  React.useEffect(() => {
    try {
      const routeModules = (
        window as unknown as {
          __reactRouterRouteModules?: Record<string, RouteModuleWithMeta>;
        }
      ).__reactRouterRouteModules;

      if (!routeModules) return;

      let activeTitle = DEFAULT_SEO_TITLE;
      let activeDescription = DEFAULT_SEO_DESCRIPTION;
      let activeCanonicalUrl: string | undefined;
      const builtMatches: Array<Record<string, unknown>> = [];

      for (const match of matches) {
        const mod = routeModules[match.id];
        const entry: Record<string, unknown> = {
          id: match.id,
          loaderData: match.loaderData,
          data: match.loaderData,
          params: match.params,
          pathname: match.pathname,
          handle: match.handle,
          meta: [],
        };
        builtMatches.push(entry);

        if (mod?.meta) {
          const result =
            typeof mod.meta === "function"
              ? mod.meta({
                  loaderData: match.loaderData,
                  data: match.loaderData,
                  params: match.params,
                  location,
                  matches: builtMatches,
                })
              : mod.meta;

          if (Array.isArray(result)) {
            entry.meta = result;
            for (const item of result) {
              if (!item || typeof item !== "object") continue;
              if (typeof item.title === "string") {
                activeTitle = item.title;
              } else if (item.name === "description" && typeof item.content === "string") {
                activeDescription = item.content;
              } else if (
                item.tagName === "link" &&
                item.rel === "canonical" &&
                typeof item.href === "string"
              ) {
                activeCanonicalUrl = item.href;
              }
            }
          }
        }
      }

      // Generate standardized descriptors using getMetaTags
      const metaTagsList = getMetaTags(activeTitle, activeDescription);
      
      applyDocumentSeo({
        title: activeTitle,
        description: activeDescription,
        canonicalUrl:
          activeCanonicalUrl ??
          `${window.location.origin}${window.location.pathname}`,
      });

      if (import.meta.env.DEV) {
        console.info(`[SEOManager] Updated document head for path: ${location.pathname}`, metaTagsList);
      }
    } catch {
      // Fallback if route modules registry is unready
    }
  }, [location, matches]);

  return <>{children}</>;
};

export default SEOManager;
