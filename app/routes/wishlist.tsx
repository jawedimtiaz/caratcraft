/**
 * Phase 6.5.6 Storefront Dedicated Wishlist Route (/wishlist)
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * Implements Wishlist-to-Bag transfer, canonical ring validation routing,
 * dual card actions, inline success feedback, and mobile touch target polish.
 */

import * as React from "react";
import { Link } from "react-router";
import { QuickConfigModal } from "~/components/catalogue/quick-config-modal";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { GlobalHeader } from "~/components/navigation/global-header";
import { useCart } from "~/context/cart-context";
import { useWishlist } from "~/context/wishlist-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import {
  getProductDetailBySlug,
  LEGACY_STANDALONE_DETAIL_IDS,
} from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration, WishlistItem } from "~/types/commerce";
import {
  formatCurrencyINR,
  resolveVariantPricing,
} from "~/utils/product-pricing";
import {
  DIAMOND_TO_SLUG_MAP,
  METAL_TO_SLUG_MAP,
  PURITY_TO_SLUG_MAP,
  resolveProductVariant,
} from "~/utils/product-url-state";

export function meta() {
  return [
    { title: "My Wishlist — Jawed Jewellers Luxury Collection" },
    {
      name: "description",
      content:
        "Review your saved fine jewellery pieces handcrafted in solid gold and diamonds by Jawed Jewellers.",
    },
  ];
}

export default function WishlistRoute() {
  const { items, wishlistCount, isHydrated, removeFromWishlist, clearWishlist } =
    useWishlist();
  const { addToCart } = useCart();

  // Quick-Config modal state for items requiring explicit configuration (e.g. ring size)
  const [configModalProduct, setConfigModalProduct] = React.useState<CatalogueProduct | null>(null);
  const [configModalInitialSelection, setConfigModalInitialSelection] = React.useState<
    Partial<SelectedConfiguration> | undefined
  >(undefined);
  const [configModalTargetItemId, setConfigModalTargetItemId] = React.useState<string | null>(null);

  // Per-card feedback state and operation locking
  const [feedbackMap, setFeedbackMap] = React.useState<
    Record<string, { type: "success" | "error"; message: string }>
  >({});
  const [transferringMap, setTransferringMap] = React.useState<Record<string, boolean>>({});

  // Helper to resolve canonical product data strictly by slug + verified identity
  const resolveCanonical = React.useCallback((item: WishlistItem) => {
    const slugCatalog = SYNTHETIC_CATALOGUE_PRODUCTS.find(
      (p) => p.slug === item.productSlug
    );
    const slugDetail = getProductDetailBySlug(item.productSlug);

    let isIdentityValid = false;
    if (slugCatalog) {
      isIdentityValid = item.productId === slugCatalog.id;
    } else if (slugDetail) {
      const legacyId = LEGACY_STANDALONE_DETAIL_IDS[slugDetail.slug];
      isIdentityValid =
        item.productId === slugDetail.id ||
        (legacyId !== undefined && item.productId === legacyId);
    }

    const canonical = isIdentityValid ? slugCatalog : undefined;
    const detail = isIdentityValid ? slugDetail : undefined;
    const sourceProduct = canonical || detail;

    const title = sourceProduct ? sourceProduct.title : item.title;
    const slug = sourceProduct ? sourceProduct.slug : item.productSlug;
    let price: number | null = sourceProduct ? sourceProduct.price : item.basePrice;
    let retailPrice: number | null = sourceProduct
      ? sourceProduct.retailPrice
      : item.retailPrice;
    const image = sourceProduct ? sourceProduct.images.primary : item.primaryImage;
    const category = sourceProduct ? sourceProduct.category : item.category;

    // Availability evaluation: unavailable if identity conflicts, product missing, or out of stock
    const isUnavailable =
      !isIdentityValid ||
      !sourceProduct ||
      sourceProduct.inStock === false ||
      (detail ? detail.inStock === false : false);

    let pricingSource: "catalogue-vvs-ef-default" | "standard" | "price-unavailable" =
      isUnavailable || !detail ? "price-unavailable" : "standard";
    if (isUnavailable || !detail) {
      price = null;
      retailPrice = null;
    }
    if (!isUnavailable && detail) {
      const cardSelection = item.preferredConfiguration
        ? {
            metal: item.preferredConfiguration.metal,
            purity: item.preferredConfiguration.purity,
            diamondQuality: item.preferredConfiguration.diamondQuality,
            ringSize: item.preferredConfiguration.ringSize,
          }
        : {
            metal: detail.defaultMetal,
            purity: detail.defaultPurity,
            diamondQuality: detail.defaultDiamondQuality,
            ringSize: detail.isRing ? detail.defaultRingSize : undefined,
          };

      const isVvsEfConfiguration =
        item.preferredConfiguration?.diamondQuality === "VVS-EF" ||
        detail.defaultDiamondQuality === "VVS-EF";

      const variantResolution = resolveProductVariant(detail, cardSelection, {
        requireRingSize: false,
      });
      const pricingResult = resolveVariantPricing(
        detail,
        variantResolution.variant,
        cardSelection
      );

      if (
        pricingResult.pricingSource === "catalogue-vvs-ef-default" &&
        pricingResult.sellingPricePreGst !== null
      ) {
        pricingSource = "catalogue-vvs-ef-default";
        price = pricingResult.sellingPricePreGst;
        retailPrice = pricingResult.sellingPricePreGst;
      } else if (
        !variantResolution.isAvailable ||
        !pricingResult.isPurchasable ||
        pricingResult.sellingPricePreGst === null ||
        isVvsEfConfiguration
      ) {
        pricingSource = "price-unavailable";
        price = null;
        retailPrice = null;
      }
    }

    // Build URL, preserving preferred variant query parameters if present
    let url = `/product/${slug}`;
    if (item.preferredConfiguration) {
      const params = new URLSearchParams();
      if (item.preferredConfiguration.metal) {
        params.set("metal", METAL_TO_SLUG_MAP[item.preferredConfiguration.metal] || "yellow-gold");
      }
      if (item.preferredConfiguration.purity) {
        params.set("purity", PURITY_TO_SLUG_MAP[item.preferredConfiguration.purity] || "18kt");
      }
      if (item.preferredConfiguration.diamondQuality) {
        params.set(
          "diamond",
          DIAMOND_TO_SLUG_MAP[item.preferredConfiguration.diamondQuality] ||
            item.preferredConfiguration.diamondQuality.toLowerCase()
        );
      }
      if (item.preferredConfiguration.ringSize) {
        params.set("size", item.preferredConfiguration.ringSize.toString());
      }
      const qs = params.toString();
      if (qs) {
        url += `?${qs}`;
      }
    }

    return {
      title,
      slug,
      price,
      retailPrice,
      pricingSource,
      image,
      category,
      url,
      isUnavailable: Boolean(isUnavailable),
      detail,
      canonical,
    };
  }, []);

  // Handle transfer to Shopping Bag
  const handleTransferToBag = React.useCallback(
    (item: WishlistItem) => {
      if (transferringMap[item.productId]) return;

      const canonical = resolveCanonical(item);

      // 1. Availability check
      if (
        canonical.isUnavailable ||
        !canonical.detail ||
        canonical.pricingSource === "price-unavailable"
      ) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message:
              canonical.pricingSource === "price-unavailable" && !canonical.isUnavailable
                ? "Pricing is currently unavailable for this creation."
                : "This creation is currently unavailable.",
          },
        }));
        return;
      }

      const detail = canonical.detail;
      const isRing = detail.isRing;
      const ringSize = item.preferredConfiguration?.ringSize;

      // 2. Canonical ring check: require explicit ring size selection if missing
      if (isRing && (ringSize === undefined || ringSize === null || isNaN(ringSize))) {
        setConfigModalProduct(canonical.canonical || detail);
        setConfigModalInitialSelection(
          item.preferredConfiguration || {
            metal: detail.defaultMetal,
            purity: detail.defaultPurity,
            diamondQuality: detail.defaultDiamondQuality,
          }
        );
        setConfigModalTargetItemId(item.productId);
        return;
      }

      // 3. Configuration construction & strict variant/pricing validation (no variants[0] fallback)
      const configuration: SelectedConfiguration = {
        metal: item.preferredConfiguration?.metal || detail.defaultMetal,
        purity: item.preferredConfiguration?.purity || detail.defaultPurity,
        diamondQuality: item.preferredConfiguration?.diamondQuality ?? detail.defaultDiamondQuality,
        ringSize,
      };

      const variantResolution = resolveProductVariant(detail, configuration, {
        requireRingSize: isRing,
      });

      if (!variantResolution.isAvailable || !variantResolution.variant) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message: "Saved configuration is currently unavailable for this design.",
          },
        }));
        return;
      }

      const pricing = resolveVariantPricing(
        detail,
        variantResolution.variant,
        configuration
      );
      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message:
              pricing.unavailableReason ||
              "Pricing is unavailable for the saved configuration.",
          },
        }));
        return;
      }

      setTransferringMap((prev) => ({ ...prev, [item.productId]: true }));

      // 4. Cart mutation via canonical addToCart
      const res = addToCart(
        {
          id: detail.id,
          slug: detail.slug,
          title: canonical.title,
          category: canonical.category,
          images: {
            primary: detail.images.primary,
          },
          price: pricing.sellingPricePreGst,
          retailPrice: pricing.retailPrice ?? pricing.sellingPricePreGst,
          sku: variantResolution.variant.sku || detail.sku,
          isRing,
        },
        configuration,
        1
      );

      setTransferringMap((prev) => ({ ...prev, [item.productId]: false }));

      if (res.success) {
        // Owner Decision: Retain wishlist item (do not remove). Show inline success feedback.
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: { type: "success", message: "Added to Bag" },
        }));
        setTimeout(() => {
          setFeedbackMap((prev) => {
            const next = { ...prev };
            delete next[item.productId];
            return next;
          });
        }, 3500);
      } else {
        setFeedbackMap((prev) => ({
          ...prev,
          [item.productId]: {
            type: "error",
            message: res.error || "Unable to add creation to shopping bag.",
          },
        }));
      }
    },
    [addToCart, resolveCanonical, transferringMap]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
      <GlobalHeader />

      <main
        id="main-content"
        data-testid="wishlist-page"
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      >
        {/* Semantic Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          data-testid="wishlist-breadcrumbs"
          className="flex items-center gap-2 text-xs text-[#64748B] mb-6"
        >
          <Link to="/" className="hover:text-[#064E3B] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-semibold" aria-current="page">
            My Wishlist
          </span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
          <div>
            <h1
              data-testid="wishlist-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight"
            >
              My Wishlist
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Your curated selection of handcrafted fine jewellery designs.
            </p>
          </div>

          {/* Right Header Actions */}
          {isHydrated && items.length > 0 && (
            <div className="flex items-center gap-3">
              <span
                data-testid="wishlist-count-badge"
                className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] text-xs font-semibold text-[#064E3B]"
              >
                {wishlistCount} {wishlistCount === 1 ? "Design" : "Designs"}
              </span>
              <button
                type="button"
                onClick={clearWishlist}
                data-testid="wishlist-clear-all"
                className="min-h-[44px] px-3 inline-flex items-center justify-center text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors focus:outline-none focus:underline"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Wishlist Content (Hydration-safe) */}
        {!isHydrated ? (
          /* Neutral Loading Shell */
          <div
            data-testid="wishlist-loading-state"
            className="py-16 text-center text-xs text-[#64748B]"
          >
            Loading your saved jewellery designs...
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div
            data-testid="wishlist-empty-state"
            className="flex flex-col items-center justify-center py-16 sm:py-24 text-center max-w-md mx-auto"
          >
            <div
              className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] flex items-center justify-center text-2xl text-[#B45309] mb-4 shadow-xs"
              aria-hidden="true"
            >
              ♡
            </div>
            <h2
              data-testid="wishlist-empty-heading"
              className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A] mb-2"
            >
              Your Wishlist is Empty
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-6">
              You have not saved any jewellery pieces yet. Explore our handcrafted
              collections to save your favourite creations and review them anytime.
            </p>
            <Link
              to="/catalogue"
              data-testid="browse-catalogue-link"
              className="px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#064E3B] hover:bg-[#064E3B]/90 text-white font-semibold text-xs sm:text-sm shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Explore Catalogue &rarr;
            </Link>
          </div>
        ) : (
          /* Populated Wishlist Grid */
          <div
            data-testid="wishlist-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {items.map((item) => {
              const canonical = resolveCanonical(item);
              const isVvsEfCatalogue =
                canonical.pricingSource === "catalogue-vvs-ef-default";
              const isPriceUnavailable =
                canonical.pricingSource === "price-unavailable" ||
                canonical.price === null;
              const isTransferDisabled = canonical.isUnavailable || isPriceUnavailable;
              const hasDiscount =
                !isVvsEfCatalogue &&
                !isPriceUnavailable &&
                canonical.retailPrice !== null &&
                canonical.price !== null &&
                canonical.retailPrice > canonical.price;
              const feedback = feedbackMap[item.productId];
              const isTransferring = transferringMap[item.productId];

              return (
                <article
                  key={item.productId}
                  data-testid={`wishlist-card-${item.productId}`}
                  className="group relative flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#B45309]/40 hover:shadow-md transition-all duration-300"
                >
                  {/* Media Container (1:1 Aspect Ratio) */}
                  <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden">
                    <img
                      src={canonical.image}
                      alt={canonical.title}
                      loading="lazy"
                      className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${
                        canonical.isUnavailable ? "grayscale opacity-60" : ""
                      }`}
                    />

                    {/* Unavailable Status Badge */}
                    {canonical.isUnavailable && (
                      <span
                        data-testid={`wishlist-unavailable-badge-${item.productId}`}
                        className="absolute inset-0 bg-neutral-900/60 flex items-center justify-center text-[11px] font-bold text-white uppercase tracking-wider text-center px-2"
                      >
                        Unavailable
                      </span>
                    )}

                    {/* Remove button (enforcing >= 44x44px touch target) */}
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.productId)}
                      data-testid={`wishlist-remove-btn-${item.productId}`}
                      aria-label={`Remove ${canonical.title} from wishlist`}
                      className="absolute top-2 right-2 min-w-[44px] min-h-[44px] p-2.5 flex items-center justify-center rounded-full bg-white/95 text-[#64748B] hover:text-[#DC2626] hover:bg-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>

                    {/* Category Tag */}
                    <span className="absolute bottom-2 left-2 text-[10px] uppercase font-bold tracking-wider text-[#064E3B] bg-white/95 px-2 py-0.5 rounded shadow-xs border border-[#064E3B]/20">
                      {canonical.category}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      {/* Price row */}
                      <div className="flex items-baseline flex-wrap gap-2 mb-1">
                        {isPriceUnavailable ? (
                          <span
                            data-testid={`wishlist-price-${item.productId}`}
                            className="text-sm sm:text-base font-semibold text-[#B91C1C] tracking-tight font-sans"
                          >
                            Price Unavailable
                          </span>
                        ) : (
                          <>
                            <span
                              data-testid={`wishlist-price-${item.productId}`}
                              className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight font-sans"
                            >
                              {formatCurrencyINR(canonical.price!)}
                            </span>
                            {isVvsEfCatalogue ? (
                              <span
                                data-testid={`wishlist-pre-gst-label-${item.productId}`}
                                className="text-[11px] font-medium text-[#64748B] font-sans"
                              >
                                Pre-GST (Catalogue Price)
                              </span>
                            ) : (
                              hasDiscount && (
                                <span className="text-xs text-[#94A3B8] line-through font-sans">
                                  {formatCurrencyINR(canonical.retailPrice!)}
                                </span>
                              )
                            )}
                          </>
                        )}
                      </div>

                      {/* Product Title Link */}
                      <h3 className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] line-clamp-2 group-hover:text-[#064E3B] transition-colors">
                        <Link
                          to={canonical.url}
                          data-testid={`wishlist-item-title-${item.productId}`}
                          className="focus:outline-none focus:underline"
                        >
                          {canonical.title}
                        </Link>
                      </h3>

                      {/* Preferred Configuration Badges */}
                      {item.preferredConfiguration && (
                        <div className="flex items-center gap-1.5 flex-wrap mt-2 text-[11px] text-[#64748B]">
                          <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            {item.preferredConfiguration.metal}
                          </span>
                          <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            {item.preferredConfiguration.purity}
                          </span>
                          {item.preferredConfiguration.ringSize && (
                            <span className="bg-[#FAF8F5] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                              Size {item.preferredConfiguration.ringSize}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Inline Feedback Banner */}
                    {feedback && (
                      <div
                        role={feedback.type === "success" ? "status" : "alert"}
                        data-testid={`wishlist-feedback-${item.productId}`}
                        className={`p-2 rounded text-[11px] font-medium text-center ${
                          feedback.type === "success"
                            ? "bg-emerald-50 text-[#064E3B] border border-emerald-200"
                            : "bg-red-50 text-[#DC2626] border border-red-200"
                        }`}
                      >
                        {feedback.message}
                      </div>
                    )}

                    {/* Dual Action Controls (Primary: Add to Bag; Secondary: View Details) */}
                    <div className="flex flex-col gap-2 mt-auto pt-2">
                      <button
                        type="button"
                        disabled={isTransferDisabled || isTransferring}
                        onClick={() => handleTransferToBag(item)}
                        aria-label={
                          isTransferDisabled
                            ? `${canonical.title} is currently unavailable`
                            : `Add ${canonical.title} to Shopping Bag`
                        }
                        data-testid={`wishlist-add-to-bag-btn-${item.productId}`}
                        className={`w-full min-h-[44px] px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                          isTransferDisabled
                            ? "bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed"
                            : feedback?.type === "success"
                            ? "bg-emerald-700 text-white shadow-sm"
                            : "bg-[#064E3B] hover:bg-[#064E3B]/90 text-white shadow-sm cursor-pointer"
                        }`}
                      >
                        {isTransferDisabled ? (
                          <span>Unavailable</span>
                        ) : feedback?.type === "success" ? (
                          <span>Added to Bag ✓</span>
                        ) : (
                          <span>Add to Bag</span>
                        )}
                      </button>

                      <Link
                        to={canonical.url}
                        data-testid={`wishlist-view-btn-${item.productId}`}
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-neutral-100 text-[#0F172A] border border-[#E2E8F0] text-xs font-medium text-center flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Quick-Config Modal for items requiring configuration / ring-size input */}
      <QuickConfigModal
        isOpen={Boolean(configModalProduct)}
        onClose={() => {
          setConfigModalProduct(null);
          setConfigModalInitialSelection(undefined);
          setConfigModalTargetItemId(null);
        }}
        product={configModalProduct}
        initialSelection={configModalInitialSelection}
        openDrawerOnSuccess={false} // Owner Decision: Inline success feedback without opening mini-cart drawer
        onSuccess={() => {
          if (configModalTargetItemId) {
            const id = configModalTargetItemId;
            setFeedbackMap((prev) => ({
              ...prev,
              [id]: { type: "success", message: "Added to Bag" },
            }));
            setTimeout(() => {
              setFeedbackMap((prev) => {
                const next = { ...prev };
                delete next[id];
                return next;
              });
            }, 3500);
          }
        }}
      />

      <FooterFoundation />
    </div>
  );
}
