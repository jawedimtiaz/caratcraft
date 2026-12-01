import * as React from "react";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_SITE_NAME,
  formatMetaDescription,
  formatSeoTitle,
  usePageSeo,
  type SeoMetadataInput,
} from "~/utils/seo";

export interface SeoHeadProps extends SeoMetadataInput {
  /** Optional custom test ID for the SEO head manager marker element. */
  testId?: string;
}

/**
 * Declarative component that dynamically manages document <head> elements:
 * - <title>
 * - <meta name="description"> & <meta name="keywords">
 * - OpenGraph social cards (og:title, og:description, og:type, og:site_name, og:url, og:image)
 * - Product OpenGraph metadata (product:price:amount, product:price:currency)
 * - Twitter / X card metadata (twitter:card, twitter:title, twitter:description, twitter:image)
 * - Canonical link (<link rel="canonical">)
 * - Schema.org JSON-LD structured data (<script type="application/ld+json">)
 */
export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  siteName = DEFAULT_SITE_NAME,
  appendSiteName = true,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  canonicalUrl,
  twitterCard = "summary_large_image",
  keywords,
  priceAmount,
  priceCurrency = "INR",
  noIndex = false,
  jsonLd,
  testId = "seo-head-manager",
}) => {
  const resolvedTitle = React.useMemo(
    () => formatSeoTitle(title, siteName, appendSiteName),
    [title, siteName, appendSiteName],
  );

  const resolvedDescription = React.useMemo(
    () => formatMetaDescription(description),
    [description],
  );

  usePageSeo({
    title,
    description,
    siteName,
    appendSiteName,
    ogType,
    ogImage,
    ogImageAlt: ogImageAlt ?? resolvedTitle,
    canonicalUrl,
    twitterCard,
    keywords,
    priceAmount,
    priceCurrency,
    noIndex,
  });

  const serializedJsonLd = React.useMemo(() => {
    if (!jsonLd) return null;
    try {
      return JSON.stringify(jsonLd);
    } catch {
      return null;
    }
  }, [jsonLd]);

  return (
    <>
      <span
        hidden
        aria-hidden="true"
        data-testid={testId}
        data-seo-title={resolvedTitle}
        data-seo-description={resolvedDescription}
        data-og-type={ogType}
        data-og-site-name={siteName}
        data-og-image={ogImage}
        data-twitter-card={twitterCard}
        data-canonical-url={canonicalUrl ?? ""}
      />
      {serializedJsonLd && (
        <script
          type="application/ld+json"
          data-testid={`${testId}-jsonld`}
          dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
        />
      )}
    </>
  );
};

export {
  MetaTags,
  createLoaderMetaTags,
  buildMetaFromLoaderData,
  type MetaTagsProps,
  type LoaderMetaTagsPayload,
} from "./MetaTags";

export default SeoHead;

