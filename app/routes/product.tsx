/**
 * Phase 6.4 Storefront Product Detail Page (PDP) Route
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { GlobalHeader } from "~/components/navigation/global-header";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { useWishlist } from "~/context/wishlist-context";
import { DeliveryChecker } from "~/components/pdp/delivery-checker";
import { DemonstrationFeedbackModal } from "~/components/pdp/demonstration-feedback-modal";
import { PriceBreakdown } from "~/components/pdp/price-breakdown";
import { ProductConfigurator } from "~/components/pdp/product-configurator";
import { ProductGallery } from "~/components/pdp/ProductGallery";
import { ProductGuidance } from "~/components/pdp/product-guidance";
import { ProductHeaderInfo } from "~/components/pdp/product-header-info";
import { ProductPrice } from "~/components/pdp/product-price";
import { ProductSpecifications } from "~/components/pdp/product-specifications";
import { RelatedProducts } from "~/components/pdp/related-products";
import { StickyMobilePurchaseBar } from "~/components/pdp/sticky-mobile-purchase-bar";
import { FAQSection } from "~/components/home/FAQSection";
import {
  MetaTags,
  buildMetaFromLoaderData,
  createLoaderMetaTags,
  type LoaderMetaTagsPayload,
} from "~/components/layout/MetaTags";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  ActiveVariantSelection,
  ProductDetail,
} from "~/types/product-detail";
import { resolveVariantPricing } from "~/utils/product-pricing";
import {
  buildVariantSearchParams,
  parseVariantUrlState,
  resolveProductVariant,
} from "~/utils/product-url-state";
import { buildPageMeta } from "~/utils/seo";
import type { Route } from "./+types/product";

export function meta({
  loaderData,
  data,
  params,
}: {
  loaderData?: { metaTags?: LoaderMetaTagsPayload };
  data?: { metaTags?: LoaderMetaTagsPayload };
  params?: { slug?: string };
}) {
  const resolvedLoaderData = loaderData ?? data;
  if (resolvedLoaderData?.metaTags) {
    return buildMetaFromLoaderData(resolvedLoaderData);
  }

  const product = params?.slug ? getProductDetailBySlug(params.slug) : undefined;
  if (!product) {
    return buildPageMeta({
      title: "Product Not Found — Jawed Jewellers",
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      noIndex: true,
    });
  }

  return buildPageMeta({
    title: `${product.title} — Jawed Jewellers Luxury Collection`,
    description: `${product.subtitle}. Handcrafted in ${product.defaultPurity} ${product.defaultMetal} with BIS hallmark certification by Jawed Jewellers.`,
    ogType: "product",
    ogImage: product.images.primary,
    ogImageAlt: product.images.altText || product.title,
    priceAmount: product.price,
    priceCurrency: "INR",
  });
}

export function loader({ params, request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const canonicalUrl = `${reqUrl.origin}${reqUrl.pathname}`;
  const slug = params.slug;

  if (!slug) {
    const notFoundMeta = createLoaderMetaTags({
      title: "Product Not Found — Jawed Jewellers",
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      canonicalUrl,
      ogType: "website",
      noIndex: true,
    });
    return { product: null, slug: "", metaTags: notFoundMeta };
  }

  const product = getProductDetailBySlug(slug);
  if (!product) {
    const notFoundMeta = createLoaderMetaTags({
      title: `Jewellery Design Not Found (${slug}) — Jawed Jewellers`,
      description:
        "The requested luxury jewellery piece could not be located in our catalogue. Explore handcrafted gold and diamond designs by Jawed Jewellers.",
      canonicalUrl,
      ogType: "website",
      noIndex: true,
    });
    return { product: null, slug, metaTags: notFoundMeta };
  }

  const urlState = parseVariantUrlState(reqUrl.searchParams, product);
  const initialSelection = urlState.selection;
  const variantResolution = resolveProductVariant(product, initialSelection, {
    hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam,
  });
  const initialPricing = resolveVariantPricing(
    product,
    variantResolution.variant,
    initialSelection,
    { hasUnsupportedUrlParam: urlState.hasUnsupportedUrlParam }
  );
  const metaPriceAmount = initialPricing.isPurchasable
    ? initialPricing.pricingSource === "catalogue-vvs-ef-default"
      ? (initialPricing.sellingPricePreGst ?? undefined)
      : (initialPricing.totalWithGst ?? undefined)
    : undefined;

  const metaTags = createLoaderMetaTags({
    title: `${product.title} — Jawed Jewellers Luxury Collection`,
    description: `${product.subtitle}. Handcrafted in ${initialSelection.purity} ${initialSelection.metal} with BIS hallmark certification by Jawed Jewellers.`,
    canonicalUrl,
    ogType: "product",
    ogImage: product.images.primary,
    ogImageAlt: product.images.altText || product.title,
    priceAmount: metaPriceAmount,
    priceCurrency: "INR",
    sku: variantResolution.variant?.sku || product.sku,
    category: product.category,
    collection: product.collection,
    inStock: Boolean(variantResolution.variant?.inStock && initialPricing.isPurchasable),
    keywords: [
      product.title,
      `${initialSelection.purity} ${initialSelection.metal}`,
      product.category,
      product.collection ?? "Jawed Jewellers",
      "BIS Hallmarked Jewellery",
    ],
  });

  return {
    product,
    slug,
    metaTags,
  };
}

export default function ProductDetailPage({ loaderData }: Route.ComponentProps) {
  const { product, slug, metaTags } = loaderData;

  // Handle Invalid Product Slug (Graceful 404 Not-Found State)
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
        <MetaTags
          title={metaTags.title}
          description={metaTags.description}
          loaderMeta={metaTags}
          noIndex
        />
        <GlobalHeader />
        <main
          id="main-content"
          data-testid="pdp-not-found-container"
          className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto py-24"
        >
          <div className="w-16 h-16 rounded-full bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center text-2xl mb-4" aria-hidden="true">
            🔍
          </div>
          <h1
            data-testid="pdp-not-found-title"
            className="font-serif text-3xl font-bold text-[#0F172A] mb-2"
          >
            Jewellery Design Not Found
          </h1>
          <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
            We could not find the creation matching <code className="font-mono text-[#0F172A] bg-white px-2 py-0.5 rounded border">"{slug}"</code>. It may have been discontinued or moved to our private vault.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/catalogue"
              data-testid="back-to-catalogue-link"
              className="px-6 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#064E3B]/90 text-white text-xs font-semibold shadow-xs"
            >
              Explore Full Catalogue
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-lg bg-white border border-[#E2E8F0] hover:bg-[#FAF8F5] text-[#0F172A] text-xs font-semibold shadow-xs"
            >
              Return Home
            </Link>
          </div>
        </main>
        <FooterFoundation />
      </div>
    );
  }

  return <ActiveProductDetailView product={product} loaderMeta={metaTags} />;
}

/**
 * Inner view for valid product detail rendering
 */
function ActiveProductDetailView({
  product,
  loaderMeta,
}: {
  product: ProductDetail;
  loaderMeta: LoaderMetaTagsPayload;
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialUrlState = React.useMemo(
    () => parseVariantUrlState(searchParams, product),
    [searchParams, product]
  );

  // Read initial selection from URL query parameters (or product defaults)
  const [selection, setSelection] = React.useState<ActiveVariantSelection>(
    () => initialUrlState.selection
  );
  const [hasUnsupportedUrlParam, setHasUnsupportedUrlParam] = React.useState<boolean>(
    () => initialUrlState.hasUnsupportedUrlParam
  );
  const [requestedUrlSummary, setRequestedUrlSummary] = React.useState<string | undefined>(
    () => initialUrlState.requestedSummary
  );

  // Sync state when URL search params change (e.g. Browser Back/Forward or direct link)
  React.useEffect(() => {
    setSelection(initialUrlState.selection);
    setHasUnsupportedUrlParam(initialUrlState.hasUnsupportedUrlParam);
    setRequestedUrlSummary(initialUrlState.requestedSummary);
  }, [initialUrlState]);

  // Cart & Wishlist context integration
  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();
  const { isWishlisted: checkIsWishlisted, toggleWishlist } = useWishlist();
  const isWishlisted = checkIsWishlisted(product.id);

  // UI state
  const [isBreakdownOpen, setIsBreakdownOpen] = React.useState(false);
  const [hasRingSizeError, setHasRingSizeError] = React.useState(false);
  const [feedbackModal, setFeedbackModal] = React.useState<{
    actionType: "bag" | "wishlist";
    wishlistAction?: "saved" | "removed";
  } | null>(null);

  // Strict variant resolution (never silently falls back to variants[0])
  const variantResolution = React.useMemo(
    () =>
      resolveProductVariant(product, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, selection, hasUnsupportedUrlParam]
  );
  const activeVariant = variantResolution.variant;

  // Deterministic pricing resolution with explicit provenance
  const pricing = React.useMemo(
    () =>
      resolveVariantPricing(product, activeVariant, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, activeVariant, selection, hasUnsupportedUrlParam]
  );

  const displayedPdpPrice = React.useMemo(() => {
    if (!pricing.isPurchasable) return null;
    return pricing.pricingSource === "catalogue-vvs-ef-default"
      ? pricing.sellingPricePreGst
      : pricing.totalWithGst;
  }, [pricing]);

  // Update selection and sync URL query parameters
  const handleSelectionChange = (newSelection: ActiveVariantSelection) => {
    setSelection(newSelection);
    setHasUnsupportedUrlParam(false);
    setRequestedUrlSummary(undefined);
    if (newSelection.ringSize) {
      setHasRingSizeError(false);
    }

    const newParams = buildVariantSearchParams(newSelection, product.isRing);
    setSearchParams(newParams);
  };

  // Add to Bag action handler (requires valid supported priced variant and ring size on rings)
  const handleAddToBag = () => {
    if (
      !variantResolution.isAvailable ||
      !activeVariant ||
      !pricing.isPurchasable ||
      pricing.sellingPricePreGst === null
    ) {
      return;
    }

    if (product.isRing && !selection.ringSize) {
      setHasRingSizeError(true);
      // Scroll into view
      const sizeSelectorEl = document.querySelector('[data-testid="pdp-ring-size-selector"]');
      sizeSelectorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setHasRingSizeError(false);

    const res = addToCart(
      {
        id: product.id,
        slug: product.slug,
        title: product.title,
        category: product.category,
        images: product.images,
        price: pricing.sellingPricePreGst,
        retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
        sku: activeVariant.sku || product.sku,
        isRing: product.isRing,
      },
      {
        metal: selection.metal,
        purity: selection.purity,
        diamondQuality: selection.diamondQuality,
        ringSize: selection.ringSize,
      },
      1
    );

    if (res.success) {
      openMiniCart();
    }
  };

  // Wishlist toggle handler (prevents saving unsupported configurations)
  const handleAddToWishlist = () => {
    if (!isWishlisted && !variantResolution.isAvailable) {
      return;
    }
    const wasWishlisted = isWishlisted;
    toggleWishlist(product, {
      metal: selection.metal,
      purity: selection.purity,
      diamondQuality: selection.diamondQuality,
      ringSize: selection.ringSize,
    });
    setFeedbackModal({
      actionType: "wishlist",
      wishlistAction: wasWishlisted ? "removed" : "saved",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
      <MetaTags
        title={`${product.title} — Jawed Jewellers Luxury Collection`}
        description={`${product.subtitle}. Handcrafted in ${selection.purity} ${selection.metal} with BIS hallmark certification by Jawed Jewellers.`}
        loaderMeta={loaderMeta}
        ogType="product"
        ogImage={product.images.primary}
        ogImageAlt={product.images.altText || product.title}
        priceAmount={displayedPdpPrice ?? undefined}
        priceCurrency="INR"
        sku={activeVariant?.sku || product.sku}
        category={product.category}
        inStock={Boolean(activeVariant?.inStock && pricing.isPurchasable)}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.subtitle,
          sku: activeVariant?.sku || product.sku,
          image: product.images.primary,
          brand: {
            "@type": "Brand",
            name: "Jawed Jewellers",
          },
          ...(displayedPdpPrice !== null && activeVariant
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "INR",
                  price: displayedPdpPrice,
                  availability: activeVariant.inStock
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                },
              }
            : {}),
        }}
      />
      <GlobalHeader />

      <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Measured Asymmetric Layout:
            On Desktop (>=1024px): Left Media Column ~67% (8 cols) / Right Configuration Column ~33% (4 cols) with gutter.
            On Mobile (<768px): Single-column stack. */}
        <div
          data-testid="pdp-master-layout"
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start w-full"
        >
          {/* LEFT MEDIA COLUMN (~67% / 8 columns on desktop) */}
          <div
            data-testid="pdp-media-column"
            className="w-full lg:w-[66.8%] flex flex-col gap-8 shrink-0"
          >
            {/* Gallery Viewport and Thumbnails */}
            <ProductGallery
              images={activeVariant?.images || product.gallery}
              productTitle={product.title}
            />

            {/* Desktop Technical Specifications */}
            <div className="hidden lg:block">
              <ProductSpecifications
                sections={product.specifications}
                isRing={product.isRing}
              />
            </div>

            {/* Desktop Guidance Cards */}
            <div className="hidden lg:block">
              <ProductGuidance />
            </div>
          </div>

          {/* RIGHT CONFIGURATION COLUMN (~33% / 4 columns on desktop, sticky buy box) */}
          <div
            data-testid="pdp-configuration-column"
            className="w-full lg:w-[33.2%] flex flex-col gap-6 lg:sticky lg:top-24 h-fit"
          >
            {/* Header info: Breadcrumb, Badges, Title, Rating */}
            <ProductHeaderInfo product={product} />

            {/* Price section with disclosures */}
            <ProductPrice
              sellingPrice={displayedPdpPrice}
              retailPrice={pricing.retailPrice}
              pricingSource={pricing.pricingSource}
              gstAmount={pricing.gstAmount}
              totalWithGst={pricing.totalWithGst}
              priceLabel={pricing.priceLabel}
              unavailableReason={pricing.unavailableReason}
              makingChargeOffer={product.makingChargeOffer}
              isBreakdownOpen={isBreakdownOpen}
              onToggleBreakdown={() => setIsBreakdownOpen((prev) => !prev)}
            />

            {/* Collapsible itemized price breakup */}
            <PriceBreakdown
              breakup={pricing.breakup}
              pricing={pricing}
              isOpen={isBreakdownOpen}
              onToggle={() => setIsBreakdownOpen((prev) => !prev)}
            />

            {/* Multi-axis variant configurator & purchase buttons */}
            <ProductConfigurator
              product={product}
              selection={selection}
              onChangeSelection={handleSelectionChange}
              onAddToBag={handleAddToBag}
              onAddToWishlist={handleAddToWishlist}
              isWishlisted={isWishlisted}
              hasRingSizeError={hasRingSizeError}
              hasUnsupportedUrlParam={hasUnsupportedUrlParam}
              requestedUrlSummary={requestedUrlSummary}
              pricing={pricing}
            />

            {/* Simulated Indian PIN code delivery checker */}
            <DeliveryChecker />

            {/* Mobile-only view of Specifications & Guidance */}
            <div className="lg:hidden flex flex-col gap-6 pt-4">
              <ProductSpecifications
                sections={product.specifications}
                isRing={product.isRing}
              />
              <ProductGuidance />
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS RECOMMENDATIONS */}
        <div className="mt-12 pb-8">
          <RelatedProducts
            currentProductId={product.id}
            category={product.category}
            collection={product.collection}
          />
        </div>
      </main>

      {/* FREQUENTLY ASKED QUESTIONS: JEWELRY CARE, SHIPPING & RETURNS */}
      <FAQSection
        compact
        defaultOpenId="jewelry-care-cleaning"
        heading="Jewelry Care, Shipping & Returns FAQ"
      />

      {/* MOBILE STICKY PURCHASE ACTION BAR (< 768px) */}
      <StickyMobilePurchaseBar
        sellingPrice={displayedPdpPrice}
        retailPrice={pricing.retailPrice}
        onAddToBag={handleAddToBag}
        onAddToWishlist={handleAddToWishlist}
        isWishlisted={isWishlisted}
        isPurchasable={pricing.isPurchasable}
        canWishlist={variantResolution.isAvailable}
        isCataloguePreGst={pricing.pricingSource === "catalogue-vvs-ef-default"}
      />

      {/* DEMONSTRATION FEEDBACK MODAL (Bag / Wishlist) */}
      <DemonstrationFeedbackModal
        isOpen={feedbackModal !== null}
        onClose={() => setFeedbackModal(null)}
        actionType={feedbackModal?.actionType || "bag"}
        wishlistAction={feedbackModal?.wishlistAction || "saved"}
        product={product}
        selection={selection}
        activePrice={displayedPdpPrice}
      />

      <FooterFoundation />
    </div>
  );
}
