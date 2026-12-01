import * as React from "react";
import type { MetaDescriptor } from "react-router";

export const DEFAULT_SITE_NAME = "Jawed Jewellers";
export const DEFAULT_SEO_TITLE =
  "Jawed Jewellers — Luxury Handcrafted Fine Jewellery";
export const DEFAULT_SEO_DESCRIPTION =
  "Explore signature 18KT & 22KT gold diamond bands, regal bridal sets, and handcrafted heirloom jewellery by Jawed Jewellers.";
export const DEFAULT_OG_IMAGE = "/jawedjeweller/assets/products/prod-s01.webp";

export interface SeoMetadataInput {
  title: string;
  description: string;
  siteName?: string;
  appendSiteName?: boolean;
  ogType?: "website" | "product" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  canonicalUrl?: string;
  twitterCard?: "summary" | "summary_large_image";
  keywords?: string[];
  priceAmount?: number;
  priceCurrency?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function formatSeoTitle(
  rawTitle: string,
  siteName: string = DEFAULT_SITE_NAME,
  appendSiteName: boolean = true,
): string {
  const cleanTitle = rawTitle.trim();
  if (!cleanTitle) return siteName;
  if (!appendSiteName) return cleanTitle;
  const alreadyBranded = cleanTitle.toLowerCase().includes(siteName.toLowerCase());
  return alreadyBranded ? cleanTitle : `${cleanTitle} — ${siteName}`;
}

export function formatMetaDescription(rawDescription: string, maxLength = 160): string {
  const collapsed = rawDescription.replace(/\s+/g, " ").trim();
  if (!collapsed) return DEFAULT_SEO_DESCRIPTION;
  if (collapsed.length <= maxLength) return collapsed;

  const sliced = collapsed.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

/**
 * Generates React Router route `meta()` descriptors for SSR and route transitions
 * including <title>, <meta name="description">, OpenGraph, and Twitter card tags.
 */
export function buildPageMeta(input: SeoMetadataInput): MetaDescriptor[] {
  const siteName = input.siteName ?? DEFAULT_SITE_NAME;
  const resolvedTitle = formatSeoTitle(
    input.title,
    siteName,
    input.appendSiteName ?? true,
  );
  const resolvedDescription = formatMetaDescription(input.description);
  const ogType = input.ogType ?? "website";
  const twitterCard = input.twitterCard ?? "summary_large_image";
  const ogImage = input.ogImage ?? DEFAULT_OG_IMAGE;
  const ogImageAlt = input.ogImageAlt ?? resolvedTitle;

  const descriptors: MetaDescriptor[] = [
    { title: resolvedTitle },
    { name: "description", content: resolvedDescription },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: siteName },
    { property: "og:title", content: resolvedTitle },
    { property: "og:description", content: resolvedDescription },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: ogImageAlt },
    { name: "twitter:card", content: twitterCard },
    { name: "twitter:title", content: resolvedTitle },
    { name: "twitter:description", content: resolvedDescription },
    { name: "twitter:image", content: ogImage },
  ];

  if (input.keywords && input.keywords.length > 0) {
    descriptors.push({ name: "keywords", content: input.keywords.join(", ") });
  }

  if (typeof input.priceAmount === "number") {
    descriptors.push({
      property: "product:price:amount",
      content: String(input.priceAmount),
    });
    descriptors.push({
      property: "product:price:currency",
      content: input.priceCurrency ?? "INR",
    });
  }

  if (input.canonicalUrl) {
    descriptors.push({ property: "og:url", content: input.canonicalUrl });
    descriptors.push({ tagName: "link", rel: "canonical", href: input.canonicalUrl });
  }

  if (input.noIndex) {
    descriptors.push({ name: "robots", content: "noindex, nofollow" });
  }

  return descriptors;
}

/**
 * Convenience helper function that accepts a title and description
 * and returns a standard object of meta descriptors including OpenGraph and Twitter tags.
 */
export function getMetaTags(title: string, description: string): Record<string, string>[] {
  const pageMeta = buildPageMeta({ title, description });
  return pageMeta.map((descriptor) => {
    const entry: Record<string, string> = {};
    if ("title" in descriptor && typeof descriptor.title === "string") {
      entry.title = descriptor.title;
    } else if ("name" in descriptor && typeof descriptor.name === "string" && typeof descriptor.content === "string") {
      entry.name = descriptor.name;
      entry.content = descriptor.content;
    } else if ("property" in descriptor && typeof descriptor.property === "string" && typeof descriptor.content === "string") {
      entry.property = descriptor.property;
      entry.content = descriptor.content;
    }
    return entry;
  });
}

function upsertMetaTag(
  attrName: "name" | "property",
  attrValue: string,
  content: string,
): void {
  if (typeof document === "undefined") return;
  const selector = `meta[${attrName}="${attrValue}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === "undefined") return;
  let linkEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!linkEl) {
    linkEl = document.createElement("link");
    linkEl.setAttribute("rel", "canonical");
    document.head.appendChild(linkEl);
  }
  linkEl.setAttribute("href", href);
}

/**
 * Dynamically updates document title, meta description, OpenGraph, and Twitter card tags
 * in the browser DOM for client-side route or state updates.
 */
export function applyDocumentSeo(input: SeoMetadataInput): void {
  if (typeof document === "undefined") return;

  const siteName = input.siteName ?? DEFAULT_SITE_NAME;
  const resolvedTitle = formatSeoTitle(
    input.title,
    siteName,
    input.appendSiteName ?? true,
  );
  const resolvedDescription = formatMetaDescription(input.description);
  const rawImage = input.ogImage ?? DEFAULT_OG_IMAGE;
  const resolvedImage =
    typeof window !== "undefined" && rawImage.startsWith("/")
      ? `${window.location.origin}${rawImage}`
      : rawImage;
  const resolvedImageAlt = input.ogImageAlt ?? resolvedTitle;

  document.title = resolvedTitle;
  upsertMetaTag("name", "description", resolvedDescription);
  upsertMetaTag("property", "og:type", input.ogType ?? "website");
  upsertMetaTag("property", "og:site_name", siteName);
  upsertMetaTag("property", "og:title", resolvedTitle);
  upsertMetaTag("property", "og:description", resolvedDescription);
  upsertMetaTag("property", "og:image", resolvedImage);
  upsertMetaTag("property", "og:image:alt", resolvedImageAlt);
  upsertMetaTag("name", "twitter:card", input.twitterCard ?? "summary_large_image");
  upsertMetaTag("name", "twitter:title", resolvedTitle);
  upsertMetaTag("name", "twitter:description", resolvedDescription);
  upsertMetaTag("name", "twitter:image", resolvedImage);

  if (input.keywords && input.keywords.length > 0) {
    upsertMetaTag("name", "keywords", input.keywords.join(", "));
  }

  if (typeof input.priceAmount === "number") {
    upsertMetaTag("property", "product:price:amount", String(input.priceAmount));
    upsertMetaTag("property", "product:price:currency", input.priceCurrency ?? "INR");
  }

  const canonical =
    input.canonicalUrl ??
    (typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : undefined);

  if (canonical) {
    upsertMetaTag("property", "og:url", canonical);
    upsertCanonicalLink(canonical);
  }
}

/**
 * React hook for dynamically synchronizing page title, meta description,
 * and OpenGraph tags on mount or whenever dynamic SEO metadata props change.
 */
export function usePageSeo(input: SeoMetadataInput): void {
  const {
    title,
    description,
    siteName,
    appendSiteName,
    ogType,
    ogImage,
    ogImageAlt,
    canonicalUrl,
    twitterCard,
    priceAmount,
    priceCurrency,
    noIndex,
  } = input;
  const keywordsKey = input.keywords?.join(",") ?? "";

  React.useEffect(() => {
    applyDocumentSeo({
      title,
      description,
      siteName,
      appendSiteName,
      ogType,
      ogImage,
      ogImageAlt,
      canonicalUrl,
      twitterCard,
      keywords: keywordsKey ? keywordsKey.split(",") : undefined,
      priceAmount,
      priceCurrency,
      noIndex,
    });
  }, [
    title,
    description,
    siteName,
    appendSiteName,
    ogType,
    ogImage,
    ogImageAlt,
    canonicalUrl,
    twitterCard,
    keywordsKey,
    priceAmount,
    priceCurrency,
    noIndex,
  ]);
}
