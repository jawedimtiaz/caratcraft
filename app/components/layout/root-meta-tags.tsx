import * as React from "react";
import { useLocation, useMatches } from "react-router";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  DEFAULT_SITE_NAME,
  formatMetaDescription,
  formatSeoTitle,
} from "~/utils/seo";

export interface RootMetaTagsProps {
  /** Page or site title for `<title>`, `og:title`, and `twitter:title`. */
  title?: string;
  /** Meta description for `<meta name="description">`, `og:description`, and `twitter:description`. */
  description?: string;
  /** Brand / site name for `og:site_name` and title formatting. */
  siteName?: string;
  /** Whether to append the site name to `title` if not already included. @default true */
  appendSiteName?: boolean;
  /** Open Graph content type (`og:type`). @default "website" */
  ogType?: "website" | "product" | "article";
  /** Open Graph & Twitter share image URL (`og:image`, `twitter:image`). */
  ogImage?: string;
  /** Accessible alt text for the Open Graph share image (`og:image:alt`). */
  ogImageAlt?: string;
  /** Canonical and Open Graph URL (`og:url`, `<link rel="canonical">`). */
  ogUrl?: string;
  /** Open Graph locale (`og:locale`). @default "en_IN" */
  ogLocale?: string;
  /** Twitter card layout (`twitter:card`). @default "summary_large_image" */
  twitterCard?: "summary" | "summary_large_image";
  /** Optional SEO keywords (`<meta name="keywords">`). */
  keywords?: string[];
  /** Optional Schema.org JSON-LD object; defaults to Jawed Jewellers `JewelryStore` schema. */
  jsonLd?: Record<string, unknown>;
  /**
   * Controls whether the component renders SSR `<head>` elements (`"head"`) or
   * synchronizes fallback document metadata on the client (`"client"`).
   */
  mode?: "head" | "client";
}

export const DEFAULT_ROOT_META_CONFIG: Required<
  Pick<
    RootMetaTagsProps,
    | "title"
    | "description"
    | "siteName"
    | "ogType"
    | "ogImage"
    | "ogImageAlt"
    | "ogLocale"
    | "twitterCard"
  >
> & { keywords: string[] } = {
  title: DEFAULT_SEO_TITLE,
  description: DEFAULT_SEO_DESCRIPTION,
  siteName: DEFAULT_SITE_NAME,
  ogType: "website",
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: DEFAULT_SEO_TITLE,
  ogLocale: "en_IN",
  twitterCard: "summary_large_image",
  keywords: [
    "Jawed Jewellers",
    "fine jewellery",
    "18KT gold jewellery",
    "22KT bridal gold",
    "BIS hallmarked diamonds",
    "solitaire rings",
  ],
};

/**
 * Route IDs whose `meta()` export already emits complete Open Graph + Twitter
 * tags via `buildPageMeta` / `buildMetaFromLoaderData`.
 */
const ROUTES_WITH_FULL_ROUTE_OG = new Set([
  "routes/home",
  "routes/catalogue",
  "routes/product",
  "routes/poc.product",
  "routes/contact",
]);

/**
 * Route IDs whose `meta()` export emits `<title>` and `<meta name="description">`
 * but relies on RootMetaTags for Open Graph and Twitter social card defaults.
 */
const ROUTES_WITH_BASIC_ROUTE_META = new Set([
  "routes/bag",
  "routes/wishlist",
  "routes/loyalty",
  "routes/orders",
  "routes/track-order",
  "routes/rewards-catalog",
  "routes/business-hub",
  "routes/design-system",
]);

interface RouteLoaderMetadataShape {
  canonicalUrl?: string;
  metaTags?: {
    title?: string;
    description?: string;
    ogType?: "website" | "product" | "article";
    ogImage?: string;
    ogImageAlt?: string;
    canonicalUrl?: string;
  };
}

function resolveAbsoluteUrl(
  rawUrl: string,
  origin?: string,
): string {
  if (!rawUrl.startsWith("/")) return rawUrl;
  if (origin) return `${origin}${rawUrl}`;
  if (typeof window !== "undefined") {
    return `${window.location.origin}${rawUrl}`;
  }
  return rawUrl;
}

function ensureHeadMeta(
  attr: "name" | "property",
  key: string,
  content: string,
): void {
  if (typeof document === "undefined") return;
  const selector = `meta[${attr}="${CSS.escape(key)}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);
  if (!existing) {
    const el = document.createElement("meta");
    el.setAttribute(attr, key);
    el.setAttribute("content", content);
    document.head.appendChild(el);
  } else if (!existing.getAttribute("content")) {
    existing.setAttribute("content", content);
  }
}

function ensureCanonicalLink(href: string): void {
  if (typeof document === "undefined" || !href) return;
  const existing = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!existing) {
    const linkEl = document.createElement("link");
    linkEl.setAttribute("rel", "canonical");
    linkEl.setAttribute("href", href);
    document.head.appendChild(linkEl);
  }
}

function ensureRootJsonLd(serialized: string): void {
  if (typeof document === "undefined" || !serialized) return;
  const id = "caratcraft-root-jsonld";
  let scriptEl = document.getElementById(id) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement("script");
    scriptEl.id = id;
    scriptEl.type = "application/ld+json";
    document.head.appendChild(scriptEl);
  }
  if (scriptEl.textContent !== serialized) {
    scriptEl.textContent = serialized;
  }
}

/**
 * Root-level SEO and Open Graph metadata component rendered in `app/root.tsx`'s `Layout`.
 *
 * - On SSR (`mode="head"`), renders configurable `<title>`, `<meta name="description">`,
 *   Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:image`,
 *   `og:image:alt`, `og:url`, `og:locale`), Twitter Card tags, canonical `<link>`, and
 *   Schema.org `JewelryStore` JSON-LD without duplicating route-specific `<Meta />` tags.
 * - On the client (`mode="client"`), ensures fallback Open Graph, Twitter, canonical, and
 *   JSON-LD tags remain synchronized in `document.head` without overriding route-level SEO.
 */
export const RootMetaTags: React.FC<RootMetaTagsProps> = ({
  title = DEFAULT_ROOT_META_CONFIG.title,
  description = DEFAULT_ROOT_META_CONFIG.description,
  siteName = DEFAULT_ROOT_META_CONFIG.siteName,
  appendSiteName = true,
  ogType = DEFAULT_ROOT_META_CONFIG.ogType,
  ogImage = DEFAULT_ROOT_META_CONFIG.ogImage,
  ogImageAlt,
  ogUrl,
  ogLocale = DEFAULT_ROOT_META_CONFIG.ogLocale,
  twitterCard = DEFAULT_ROOT_META_CONFIG.twitterCard,
  keywords = DEFAULT_ROOT_META_CONFIG.keywords,
  jsonLd,
  mode = "head",
}) => {
  const matches = useMatches();
  const location = useLocation();

  const leafMatch = matches[matches.length - 1];
  const leafId = leafMatch?.id ?? "";
  const leafData = leafMatch?.loaderData as RouteLoaderMetadataShape | undefined;

  const hasFullRouteOg =
    ROUTES_WITH_FULL_ROUTE_OG.has(leafId) || Boolean(leafData?.metaTags);
  const hasBasicRouteMeta =
    hasFullRouteOg || ROUTES_WITH_BASIC_ROUTE_META.has(leafId);

  const resolvedTitle = formatSeoTitle(
    leafData?.metaTags?.title ?? title,
    siteName,
    appendSiteName,
  );
  const resolvedDescription = formatMetaDescription(
    leafData?.metaTags?.description ?? description,
  );
  const resolvedOgType = leafData?.metaTags?.ogType ?? ogType;
  const resolvedCanonical =
    ogUrl ?? leafData?.metaTags?.canonicalUrl ?? leafData?.canonicalUrl;

  let canonicalOrigin: string | undefined;
  if (resolvedCanonical) {
    try {
      canonicalOrigin = new URL(resolvedCanonical).origin;
    } catch {
      canonicalOrigin = undefined;
    }
  }

  const resolvedOgImage = resolveAbsoluteUrl(
    leafData?.metaTags?.ogImage ?? ogImage,
    canonicalOrigin,
  );
  const resolvedOgImageAlt =
    ogImageAlt ?? leafData?.metaTags?.ogImageAlt ?? resolvedTitle;

  const structuredData = React.useMemo(() => {
    if (jsonLd) return jsonLd;
    return {
      "@context": "https://schema.org",
      "@type": "JewelryStore",
      name: siteName,
      description: resolvedDescription,
      ...(resolvedCanonical ? { url: resolvedCanonical } : {}),
      image: resolvedOgImage,
      currenciesAccepted: "INR",
      priceRange: "₹₹₹",
    };
  }, [jsonLd, siteName, resolvedDescription, resolvedCanonical, resolvedOgImage]);

  const serializedJsonLd = React.useMemo(() => {
    try {
      return JSON.stringify(structuredData);
    } catch {
      return "";
    }
  }, [structuredData]);

  React.useEffect(() => {
    if (mode !== "client" || typeof document === "undefined") return;

    const currentUrl =
      resolvedCanonical ??
      (typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "");
    const activeTitle = document.title || resolvedTitle;
    const existingDesc =
      document.head
        .querySelector<HTMLMetaElement>('meta[name="description"]')
        ?.getAttribute("content") || resolvedDescription;

    if (!document.title) {
      document.title = resolvedTitle;
    }
    ensureHeadMeta("name", "description", existingDesc);
    if (keywords.length > 0) {
      ensureHeadMeta("name", "keywords", keywords.join(", "));
    }
    ensureHeadMeta("property", "og:type", resolvedOgType);
    ensureHeadMeta("property", "og:site_name", siteName);
    ensureHeadMeta("property", "og:title", activeTitle);
    ensureHeadMeta("property", "og:description", existingDesc);
    ensureHeadMeta("property", "og:image", resolvedOgImage);
    ensureHeadMeta("property", "og:image:alt", resolvedOgImageAlt);
    ensureHeadMeta("property", "og:locale", ogLocale);
    if (currentUrl) {
      ensureHeadMeta("property", "og:url", currentUrl);
      ensureCanonicalLink(currentUrl);
    }
    ensureHeadMeta("name", "twitter:card", twitterCard);
    ensureHeadMeta("name", "twitter:title", activeTitle);
    ensureHeadMeta("name", "twitter:description", existingDesc);
    ensureHeadMeta("name", "twitter:image", resolvedOgImage);
    if (serializedJsonLd) {
      ensureRootJsonLd(serializedJsonLd);
    }
  }, [
    mode,
    location.pathname,
    resolvedTitle,
    resolvedDescription,
    resolvedOgType,
    siteName,
    resolvedOgImage,
    resolvedOgImageAlt,
    ogLocale,
    resolvedCanonical,
    twitterCard,
    keywords,
    serializedJsonLd,
  ]);

  if (mode === "client") {
    return (
      <span
        hidden
        aria-hidden="true"
        data-testid="root-meta-tags"
        data-meta-title={resolvedTitle}
        data-meta-description={resolvedDescription}
        data-og-type={resolvedOgType}
        data-og-site-name={siteName}
        data-og-image={resolvedOgImage}
        data-og-locale={ogLocale}
        data-twitter-card={twitterCard}
      />
    );
  }

  return (
    <>
      {!hasBasicRouteMeta && <title>{resolvedTitle}</title>}
      {!hasBasicRouteMeta && (
        <meta name="description" content={resolvedDescription} />
      )}
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(", ")} />
      )}
      {!hasFullRouteOg && (
        <>
          <meta property="og:type" content={resolvedOgType} />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:title" content={resolvedTitle} />
          <meta property="og:description" content={resolvedDescription} />
          <meta property="og:image" content={resolvedOgImage} />
          <meta property="og:image:alt" content={resolvedOgImageAlt} />
          {resolvedCanonical && (
            <meta property="og:url" content={resolvedCanonical} />
          )}
          <meta name="twitter:card" content={twitterCard} />
          <meta name="twitter:title" content={resolvedTitle} />
          <meta name="twitter:description" content={resolvedDescription} />
          <meta name="twitter:image" content={resolvedOgImage} />
          {resolvedCanonical && (
            <link rel="canonical" href={resolvedCanonical} />
          )}
        </>
      )}
      <meta property="og:locale" content={ogLocale} />
      {serializedJsonLd && (
        <script
          id="caratcraft-root-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
        />
      )}
    </>
  );
};

export default RootMetaTags;
