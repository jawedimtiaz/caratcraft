import * as React from "react";
import { useMatches } from "react-router";
import {
  buildPageMeta,
  DEFAULT_OG_IMAGE,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  DEFAULT_SITE_NAME,
  formatMetaDescription,
  formatSeoTitle,
  usePageSeo,
  type SeoMetadataInput,
} from "~/utils/seo";

export interface LoaderMetaTagsPayload extends SeoMetadataInput {
  sku?: string;
  category?: string;
  collection?: string;
  inStock?: boolean;
}

export interface MetaTagsProps extends Partial<LoaderMetaTagsPayload> {
  /** Page or product title to set in document <head> (<title>, og:title, twitter:title). */
  title?: string;
  /** Page or product meta description (<meta name="description">, og:description, twitter:description). */
  description?: string;
  /** Optional explicit loader metaTags payload returned by a React Router loader function. */
  loaderMeta?: LoaderMetaTagsPayload | null;
  /** Optional test ID for the MetaTags head marker element. @default "meta-tags" */
  testId?: string;
}

interface RouteLoaderWithMetaTags {
  metaTags?: LoaderMetaTagsPayload;
}

/**
 * Helper used inside React Router `loader` functions to construct a standardized
 * `metaTags` payload for product and catalogue pages.
 */
export function createLoaderMetaTags(
  input: LoaderMetaTagsPayload,
): LoaderMetaTagsPayload {
  return {
    siteName: DEFAULT_SITE_NAME,
    appendSiteName: true,
    ogType: "product",
    ogImage: DEFAULT_OG_IMAGE,
    priceCurrency: "INR",
    ...input,
    title: formatSeoTitle(
      input.title,
      input.siteName ?? DEFAULT_SITE_NAME,
      input.appendSiteName ?? true,
    ),
    description: formatMetaDescription(input.description),
  };
}

/**
 * Helper used inside React Router `meta({ data })` exports to convert the
 * loader's `metaTags` object into React Router MetaDescriptors for SSR <head>.
 */
export function buildMetaFromLoaderData(
  loaderData: { metaTags?: LoaderMetaTagsPayload } | undefined | null,
  fallback?: SeoMetadataInput,
) {
  const source = loaderData?.metaTags ?? fallback;
  if (!source) {
    return buildPageMeta({
      title: DEFAULT_SEO_TITLE,
      description: DEFAULT_SEO_DESCRIPTION,
    });
  }
  return buildPageMeta(source);
}

/**
 * `MetaTags` component that accepts `title` and `description` props and integrates
 * with React Router's `loader` functions to dynamically update document `<head>`
 * elements (`<title>`, `<meta name="description">`, OpenGraph, Twitter Card,
 * canonical URL, and Schema.org Product JSON-LD) across different product pages.
 */
export const MetaTags: React.FC<MetaTagsProps> = ({
  title,
  description,
  loaderMeta,
  siteName,
  appendSiteName = true,
  ogType,
  ogImage,
  ogImageAlt,
  canonicalUrl,
  twitterCard = "summary_large_image",
  keywords,
  priceAmount,
  priceCurrency,
  sku,
  category,
  inStock,
  noIndex,
  jsonLd,
  testId = "meta-tags",
}) => {
  const matches = useMatches();

  // Discover `metaTags` returned by the active React Router route loader
  const activeRouteLoaderMeta = React.useMemo<
    LoaderMetaTagsPayload | undefined
  >(() => {
    if (loaderMeta) return loaderMeta;
    for (let i = matches.length - 1; i >= 0; i -= 1) {
      const matchData = matches[i]?.loaderData as
        | RouteLoaderWithMetaTags
        | undefined;
      if (matchData && matchData.metaTags) {
        return matchData.metaTags;
      }
    }
    return undefined;
  }, [loaderMeta, matches]);

  const effectiveSiteName =
    siteName ?? activeRouteLoaderMeta?.siteName ?? DEFAULT_SITE_NAME;
  const rawTitle =
    title ?? activeRouteLoaderMeta?.title ?? DEFAULT_SEO_TITLE;
  const rawDescription =
    description ??
    activeRouteLoaderMeta?.description ??
    DEFAULT_SEO_DESCRIPTION;
  const effectiveOgType =
    ogType ?? activeRouteLoaderMeta?.ogType ?? "website";
  const effectiveOgImage =
    ogImage ?? activeRouteLoaderMeta?.ogImage ?? DEFAULT_OG_IMAGE;
  const effectiveCanonicalUrl =
    canonicalUrl ?? activeRouteLoaderMeta?.canonicalUrl;
  const effectiveKeywords = keywords ?? activeRouteLoaderMeta?.keywords;
  const effectivePriceAmount =
    priceAmount ?? activeRouteLoaderMeta?.priceAmount;
  const effectivePriceCurrency =
    priceCurrency ?? activeRouteLoaderMeta?.priceCurrency ?? "INR";
  const effectiveSku = sku ?? activeRouteLoaderMeta?.sku;
  const effectiveCategory = category ?? activeRouteLoaderMeta?.category;
  const effectiveInStock = inStock ?? activeRouteLoaderMeta?.inStock;
  const effectiveNoIndex =
    noIndex ?? activeRouteLoaderMeta?.noIndex ?? false;

  const resolvedTitle = React.useMemo(
    () => formatSeoTitle(rawTitle, effectiveSiteName, appendSiteName),
    [rawTitle, effectiveSiteName, appendSiteName],
  );

  const resolvedDescription = React.useMemo(
    () => formatMetaDescription(rawDescription),
    [rawDescription],
  );

  const effectiveOgImageAlt =
    ogImageAlt ?? activeRouteLoaderMeta?.ogImageAlt ?? resolvedTitle;

  usePageSeo({
    title: rawTitle,
    description: rawDescription,
    siteName: effectiveSiteName,
    appendSiteName,
    ogType: effectiveOgType,
    ogImage: effectiveOgImage,
    ogImageAlt: effectiveOgImageAlt,
    canonicalUrl: effectiveCanonicalUrl,
    twitterCard,
    keywords: effectiveKeywords,
    priceAmount: effectivePriceAmount,
    priceCurrency: effectivePriceCurrency,
    noIndex: effectiveNoIndex,
  });

  const resolvedJsonLd = React.useMemo(() => {
    if (jsonLd) return jsonLd;
    if (activeRouteLoaderMeta?.jsonLd) return activeRouteLoaderMeta.jsonLd;
    if (effectiveOgType === "product") {
      return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: resolvedTitle,
        description: resolvedDescription,
        ...(effectiveSku ? { sku: effectiveSku } : {}),
        ...(effectiveCategory ? { category: effectiveCategory } : {}),
        image: effectiveOgImage,
        brand: {
          "@type": "Brand",
          name: effectiveSiteName,
        },
        ...(effectivePriceAmount !== undefined
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: effectivePriceCurrency,
                price: effectivePriceAmount,
                availability:
                  effectiveInStock === false
                    ? "https://schema.org/OutOfStock"
                    : "https://schema.org/InStock",
              },
            }
          : {}),
      };
    }
    return undefined;
  }, [
    jsonLd,
    activeRouteLoaderMeta?.jsonLd,
    effectiveOgType,
    resolvedTitle,
    resolvedDescription,
    effectiveSku,
    effectiveCategory,
    effectiveOgImage,
    effectiveSiteName,
    effectivePriceAmount,
    effectivePriceCurrency,
    effectiveInStock,
  ]);

  const serializedJsonLd = React.useMemo(() => {
    if (!resolvedJsonLd) return null;
    try {
      return JSON.stringify(resolvedJsonLd);
    } catch {
      return null;
    }
  }, [resolvedJsonLd]);

  return (
    <>
      <span
        hidden
        aria-hidden="true"
        data-testid={testId}
        data-meta-title={resolvedTitle}
        data-meta-description={resolvedDescription}
        data-seo-title={resolvedTitle}
        data-seo-description={resolvedDescription}
        data-og-type={effectiveOgType}
        data-og-site-name={effectiveSiteName}
        data-og-image={effectiveOgImage}
        data-twitter-card={twitterCard}
        data-canonical-url={effectiveCanonicalUrl ?? ""}
        data-product-sku={effectiveSku ?? ""}
        data-product-price={
          effectivePriceAmount !== undefined ? String(effectivePriceAmount) : ""
        }
      />
      {testId !== "seo-head-manager" && (
        <span
          hidden
          aria-hidden="true"
          data-testid="seo-head-manager"
          data-seo-title={resolvedTitle}
          data-seo-description={resolvedDescription}
          data-og-type={effectiveOgType}
          data-og-site-name={effectiveSiteName}
          data-og-image={effectiveOgImage}
          data-twitter-card={twitterCard}
          data-canonical-url={effectiveCanonicalUrl ?? ""}
        />
      )}
      {serializedJsonLd && (
        <span
          hidden
          aria-hidden="true"
          data-testid={`${testId}-jsonld`}
          data-jsonld={serializedJsonLd}
        />
      )}
    </>
  );
};

export {
  RootMetaTags,
  DEFAULT_ROOT_META_CONFIG,
  type RootMetaTagsProps,
} from "./root-meta-tags";

export default MetaTags;
