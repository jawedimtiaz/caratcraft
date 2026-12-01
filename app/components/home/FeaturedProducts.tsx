import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { ProductShareButton } from "~/components/pdp/ProductShareButton";
import { Modal } from "~/components/ui/modal";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { useCompare } from "~/context/compare-context";
import { useWishlist } from "~/context/wishlist-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { getProductDetailBySlug } from "~/data/product-detail";
import {
  FEATURED_PRODUCTS_LATEST,
  FEATURED_PRODUCTS_BESTSELLERS,
} from "~/data/homepage";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";
import type { FeaturedProduct } from "~/types/homepage";

import {
  FeaturedProductsSkeletonGrid,
  FeaturedProductCardSkeleton,
} from "./FeaturedProductSkeleton";

export { FeaturedProductsSkeletonGrid, FeaturedProductCardSkeleton };
export type FeaturedTabKey = "latest" | "top-rated" | "bestsellers";

export interface FeaturedProductsProps {
  topRatedProducts?: CatalogueProduct[];
  defaultTab?: FeaturedTabKey;
  isLoading?: boolean;
  skeletonCount?: number;
  transitionDelayMs?: number;
}

interface ResolvedCardModel {
  cardId: string;
  wishlistId: string;
  sku: string;
  name: string;
  subtitle: string;
  category: string;
  metalPurity: string;
  grossWeight: string;
  diamondWeight?: string;
  mrp: number;
  demonstrationPrice: number;
  discountPercentage?: number;
  badge?: string;
  href: string;
  isPocProduct?: boolean;
  imageSrc: string;
  imageAlt: string;
  rating?: number;
  reviewCount?: number;
  catalogueProduct?: CatalogueProduct;
}

export function getTopRatedCatalogueProducts(limit = 4): CatalogueProduct[] {
  return [...SYNTHETIC_CATALOGUE_PRODUCTS]
    .filter((item) => item.inStock)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

function resolveCatalogueProduct(featured: FeaturedProduct): CatalogueProduct {
  const matched = featured.catalogueProductId
    ? SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === featured.catalogueProductId)
    : SYNTHETIC_CATALOGUE_PRODUCTS.find(
        (p) => p.sku === featured.sku || `/product/${p.slug}` === featured.href,
      );

  if (matched) {
    return matched;
  }

  const baseFallback = SYNTHETIC_CATALOGUE_PRODUCTS[0];
  return {
    ...baseFallback,
    id: featured.catalogueProductId ?? featured.id,
    slug: featured.href.replace(/^\/product\//, "") || featured.id,
    sku: featured.sku,
    title: featured.name,
    description: featured.subtitle,
    weightGrams: Number.parseFloat(featured.grossWeight) || baseFallback.weightGrams,
    diamondSpec: featured.diamondWeight,
    price: featured.demonstrationPrice,
    retailPrice: featured.mrp,
    discountPercentage: featured.discountPercentage ?? 0,
  };
}

function mapFeaturedToCardModel(featured: FeaturedProduct): ResolvedCardModel {
  const match = resolveCatalogueProduct(featured);
  return {
    cardId: featured.id,
    wishlistId: match.id,
    sku: featured.sku,
    name: featured.name,
    subtitle: featured.subtitle,
    category: featured.category,
    metalPurity: featured.metalPurity,
    grossWeight: featured.grossWeight,
    diamondWeight: featured.diamondWeight,
    mrp: featured.mrp,
    demonstrationPrice: featured.demonstrationPrice,
    discountPercentage: featured.discountPercentage,
    badge: featured.badge,
    href: featured.href,
    isPocProduct: featured.isPocProduct,
    imageSrc: match.images.primary,
    imageAlt: match.images.altText || featured.name,
    rating: match.rating,
    reviewCount: match.reviewCount,
    catalogueProduct: match,
  };
}

function mapCatalogueToCardModel(product: CatalogueProduct): ResolvedCardModel {
  return {
    cardId: `top-${product.id}`,
    wishlistId: product.id,
    sku: product.sku,
    name: product.title,
    subtitle: product.description,
    category: product.category,
    metalPurity: `${product.purity} ${product.metal}`,
    grossWeight: `${product.weightGrams.toFixed(1)}g`,
    diamondWeight: product.diamondSpec,
    mrp: product.retailPrice,
    demonstrationPrice: product.price,
    discountPercentage: product.discountPercentage,
    badge: product.badge ?? `Rated ${product.rating.toFixed(1)}`,
    href: `/product/${product.slug}`,
    imageSrc: product.images.primary,
    imageAlt: product.images.altText,
    rating: product.rating,
    reviewCount: product.reviewCount,
    catalogueProduct: product,
  };
}

function resolveDefaultConfiguration(product: CatalogueProduct): SelectedConfiguration {
  const detail = getProductDetailBySlug(product.slug);
  const firstVariant = detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
  const isRing = detail ? detail.isRing : product.category === "rings" || product.category === "solitaires";

  return {
    metal: firstVariant?.metal ?? detail?.defaultMetal ?? product.metal,
    purity: firstVariant?.purity ?? detail?.defaultPurity ?? product.purity,
    diamondQuality: firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
    ringSize: isRing ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12) : undefined,
  };
}

export type PriceBracketKey = "under-75k" | "75k-125k" | "above-125k";

const PRICE_BRACKETS: {
  key: PriceBracketKey;
  label: string;
  min: number;
  max: number;
}[] = [
  { key: "under-75k", label: "Under ₹75,000", min: 0, max: 75000 },
  { key: "75k-125k", label: "₹75,000 – ₹1,25,000", min: 75000, max: 125000 },
  { key: "above-125k", label: "Above ₹1,25,000", min: 125000, max: Number.POSITIVE_INFINITY },
];

const SLIDER_MIN_PRICE = 50000;
const SLIDER_MAX_PRICE = 300000;
const SLIDER_STEP = 5000;

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  topRatedProducts,
  defaultTab = "latest",
  isLoading = false,
  skeletonCount = 4,
  transitionDelayMs = 260,
}) => {
  const [activeTab, setActiveTab] = React.useState<FeaturedTabKey>(defaultTab);
  const [selectedBrackets, setSelectedBrackets] = React.useState<PriceBracketKey[]>([]);
  const [maxPriceLimit, setMaxPriceLimit] = React.useState<number>(SLIDER_MAX_PRICE);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = React.useState<Record<string, boolean>>({});
  const [isFetchingData, setIsFetchingData] = React.useState<boolean>(false);
  const [recentlyAdded, setRecentlyAdded] = React.useState<Record<string, boolean>>({});
  const [wishlistNotice, setWishlistNotice] = React.useState<string | null>(null);
  const [quickViewItem, setQuickViewItem] = React.useState<ResolvedCardModel | null>(null);
  const [quickViewImageIndex, setQuickViewImageIndex] = React.useState<number>(0);
  const fetchTimerRef = React.useRef<number | null>(null);
  const { isWishlisted, toggleWishlist, wishlistCount } = useWishlist();
  const { isComparing, toggleCompare, compareCount, openCompareModal } = useCompare();
  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();

  React.useEffect(() => {
    return () => {
      if (fetchTimerRef.current !== null) {
        window.clearTimeout(fetchTimerRef.current);
      }
    };
  }, []);

  const triggerDataFetchSkeleton = React.useCallback(
    (durationMs = transitionDelayMs) => {
      if (fetchTimerRef.current !== null) {
        window.clearTimeout(fetchTimerRef.current);
      }
      if (durationMs <= 0) {
        setIsFetchingData(false);
        return;
      }
      setIsFetchingData(true);
      fetchTimerRef.current = window.setTimeout(() => {
        setIsFetchingData(false);
        fetchTimerRef.current = null;
      }, durationMs);
    },
    [transitionDelayMs],
  );

  const handleSelectTab = React.useCallback(
    (nextTab: FeaturedTabKey) => {
      if (nextTab === activeTab) return;
      setActiveTab(nextTab);
      triggerDataFetchSkeleton(transitionDelayMs);
    },
    [activeTab, transitionDelayMs, triggerDataFetchSkeleton],
  );

  const showSkeletonGrid = Boolean(isLoading) || isFetchingData;

  const resolvedTopRated = React.useMemo(() => {
    if (topRatedProducts && topRatedProducts.length > 0) {
      return topRatedProducts;
    }
    return getTopRatedCatalogueProducts(4);
  }, [topRatedProducts]);

  const cards = React.useMemo<ResolvedCardModel[]>(() => {
    if (activeTab === "top-rated") {
      return resolvedTopRated.map(mapCatalogueToCardModel);
    }
    if (activeTab === "bestsellers") {
      return FEATURED_PRODUCTS_BESTSELLERS.map(mapFeaturedToCardModel);
    }
    return FEATURED_PRODUCTS_LATEST.map(mapFeaturedToCardModel);
  }, [activeTab, resolvedTopRated]);

  const isPriceFilterActive =
    selectedBrackets.length > 0 || maxPriceLimit < SLIDER_MAX_PRICE;

  const filteredCards = React.useMemo<ResolvedCardModel[]>(() => {
    return cards.filter((item) => {
      const price = item.demonstrationPrice;
      const withinSlider =
        maxPriceLimit >= SLIDER_MAX_PRICE || price <= maxPriceLimit;

      if (!withinSlider) return false;

      if (selectedBrackets.length === 0) return true;

      return selectedBrackets.some((bracketKey) => {
        const bracket = PRICE_BRACKETS.find((b) => b.key === bracketKey);
        if (!bracket) return false;
        return price >= bracket.min && price <= bracket.max;
      });
    });
  }, [cards, maxPriceLimit, selectedBrackets]);

  const handleToggleBracket = React.useCallback((key: PriceBracketKey) => {
    setSelectedBrackets((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }, []);

  const handleResetPriceFilters = React.useCallback(() => {
    setSelectedBrackets([]);
    setMaxPriceLimit(SLIDER_MAX_PRICE);
  }, []);

  const handleImageError = React.useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handleImageLoad = React.useCallback((id: string) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handleOpenQuickView = React.useCallback((item: ResolvedCardModel) => {
    setQuickViewItem(item);
    setQuickViewImageIndex(0);
  }, []);

  const handleCloseQuickView = React.useCallback(() => {
    setQuickViewItem(null);
    setQuickViewImageIndex(0);
  }, []);

  const handleAddToCart = React.useCallback(
    (item: ResolvedCardModel) => {
      const catProduct = item.catalogueProduct ?? SYNTHETIC_CATALOGUE_PRODUCTS[0];
      if (!catProduct) return;

      const config = resolveDefaultConfiguration(catProduct);
      const res = addToCart(catProduct, config, 1);

      if (res.success) {
        setRecentlyAdded((prev) => ({ ...prev, [item.cardId]: true }));
        openMiniCart();
        window.setTimeout(() => {
          setRecentlyAdded((prev) => ({ ...prev, [item.cardId]: false }));
        }, 1800);
      }
    },
    [addToCart, openMiniCart],
  );

  const handleToggleFavorite = React.useCallback(
    (item: ResolvedCardModel, currentlySaved: boolean) => {
      const catProduct = item.catalogueProduct ?? SYNTHETIC_CATALOGUE_PRODUCTS[0];
      if (!catProduct) return;

      const preferredConfig = resolveDefaultConfiguration(catProduct);
      toggleWishlist(catProduct, preferredConfig);
      setWishlistNotice(
        currentlySaved
          ? `Removed ${item.name} from your Wishlist`
          : `Saved ${item.name} to your Wishlist`,
      );
    },
    [toggleWishlist],
  );

  const handleToggleCompare = React.useCallback(
    (item: ResolvedCardModel) => {
      const catProduct = item.catalogueProduct ?? SYNTHETIC_CATALOGUE_PRODUCTS[0];
      if (!catProduct) return;
      toggleCompare(catProduct);
    },
    [toggleCompare],
  );

  const quickViewDetail = React.useMemo(() => {
    if (!quickViewItem?.catalogueProduct) return null;
    return getProductDetailBySlug(quickViewItem.catalogueProduct.slug) ?? null;
  }, [quickViewItem]);

  const quickViewGallery = React.useMemo(() => {
    if (!quickViewItem) return [];
    if (quickViewDetail && quickViewDetail.gallery.length > 0) {
      return quickViewDetail.gallery;
    }
    return [
      {
        id: "primary",
        url: quickViewItem.imageSrc,
        altText: quickViewItem.imageAlt,
        label: "Studio View",
        viewType: "pedestal" as const,
      },
    ];
  }, [quickViewItem, quickViewDetail]);

  const activeTabButtonId =
    activeTab === "latest"
      ? "tab-latest"
      : activeTab === "top-rated"
        ? "tab-top-rated"
        : "tab-bestsellers";

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="py-16 bg-[#fafaf9] border-b border-neutral-200 font-sans"
      data-testid="featured-products"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
            Curated Showcase
          </span>
          <h2
            id="featured-products-heading"
            className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1"
          >
            Featured Products
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl mx-auto">
            Explore top-rated creations and signature pieces with transparent pricing breakdowns, instant bag addition, and studio craftsmanship detail.
          </p>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label="Product Showcase Filter"
            className="inline-flex flex-wrap items-center justify-center gap-1 mt-6 p-1 rounded-full bg-neutral-200/70 border border-neutral-300/60"
          >
            <button
              role="tab"
              type="button"
              id="tab-latest"
              aria-controls="tabpanel-products"
              aria-selected={activeTab === "latest"}
              onClick={() => handleSelectTab("latest")}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                activeTab === "latest"
                  ? "bg-white text-[#064e3b] shadow-xs"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
              data-testid="tab-latest-creations"
            >
              Latest Creations
            </button>

            <button
              role="tab"
              type="button"
              id="tab-top-rated"
              aria-controls="tabpanel-products"
              aria-selected={activeTab === "top-rated"}
              onClick={() => handleSelectTab("top-rated")}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                activeTab === "top-rated"
                  ? "bg-white text-[#064e3b] shadow-xs"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
              data-testid="tab-top-rated"
            >
              Top Rated
            </button>

            <button
              role="tab"
              type="button"
              id="tab-bestsellers"
              aria-controls="tabpanel-products"
              aria-selected={activeTab === "bestsellers"}
              onClick={() => handleSelectTab("bestsellers")}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                activeTab === "bestsellers"
                  ? "bg-white text-[#064e3b] shadow-xs"
                  : "text-neutral-700 hover:text-neutral-900"
              }`}
              data-testid="tab-timeless-bestsellers"
            >
              Timeless Bestsellers
            </button>
          </div>
        </div>

        {/* Price Range Slider & Checkbox Filter Bar */}
        <div
          data-testid="featured-price-filter"
          aria-label="Filter featured products by price"
          className="mb-8 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 shadow-2xs"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Checkbox Price Tiers */}
            <fieldset className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
              <legend className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1 sm:mb-0 sm:mr-1">
                Filter by Price:
              </legend>
              <div className="flex flex-wrap items-center gap-2.5">
                {PRICE_BRACKETS.map((bracket) => {
                  const checked = selectedBrackets.includes(bracket.key);
                  return (
                    <label
                      key={bracket.key}
                      data-testid={`price-checkbox-label-${bracket.key}`}
                      className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer select-none ${
                        checked
                          ? "border-[#064e3b] bg-emerald-50/70 text-[#064e3b] font-semibold"
                          : "border-neutral-200 bg-[#FAF8F5] text-neutral-700 hover:border-[#b45309]/60"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleBracket(bracket.key)}
                        data-testid={`price-checkbox-${bracket.key}`}
                        className="h-4 w-4 rounded border-neutral-300 text-[#064e3b] accent-[#064e3b] focus:ring-[#b45309] cursor-pointer"
                      />
                      <span className="font-mono tabular-nums">{bracket.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Interactive Maximum Price Slider + Count & Reset */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
              <div className="flex items-center gap-3 flex-1 sm:flex-initial">
                <label
                  htmlFor="featured-max-price-slider"
                  className="text-xs text-neutral-600 whitespace-nowrap font-medium"
                >
                  Max Budget:
                  <span
                    data-testid="featured-price-slider-value"
                    className="ml-1.5 font-mono font-bold tabular-nums text-[#064e3b]"
                  >
                    {maxPriceLimit >= SLIDER_MAX_PRICE
                      ? "Any (₹3,00,000+)"
                      : `Up to ₹${maxPriceLimit.toLocaleString("en-IN")}`}
                  </span>
                </label>
                <input
                  id="featured-max-price-slider"
                  type="range"
                  min={SLIDER_MIN_PRICE}
                  max={SLIDER_MAX_PRICE}
                  step={SLIDER_STEP}
                  value={maxPriceLimit}
                  onChange={(e) => setMaxPriceLimit(Number(e.target.value))}
                  aria-label="Maximum price range slider"
                  data-testid="featured-price-slider"
                  className="w-full sm:w-36 h-2 rounded-lg bg-neutral-200 accent-[#064e3b] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span
                  data-testid="featured-price-filter-count"
                  className="text-[11px] font-mono tabular-nums text-neutral-500 whitespace-nowrap"
                >
                  {showSkeletonGrid
                    ? "Fetching showcase..."
                    : `Showing ${filteredCards.length} of ${cards.length}`}
                </span>

                <button
                  type="button"
                  onClick={() => triggerDataFetchSkeleton(650)}
                  aria-label="Refresh featured products showcase"
                  data-testid="btn-featured-refresh-skeleton"
                  className="inline-flex items-center justify-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md border border-neutral-200 bg-[#FAF8F5] hover:border-[#064e3b] text-[11px] font-medium text-neutral-700 hover:text-[#064e3b] transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">↻</span>
                  <span>Refresh</span>
                </button>

                {isPriceFilterActive && (
                  <button
                    type="button"
                    onClick={handleResetPriceFilters}
                    data-testid="btn-reset-price-filter"
                    className="inline-flex items-center justify-center min-h-[36px] px-2.5 py-1 rounded-md border border-neutral-300 bg-white hover:border-[#b45309] text-xs font-semibold text-[#b45309] hover:text-[#064e3b] transition-colors cursor-pointer"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Product Grid or Loading Skeletons: 1-col xs, 2-col sm, 4-col lg */}
        {showSkeletonGrid ? (
          <FeaturedProductsSkeletonGrid
            count={skeletonCount}
            activeTabButtonId={activeTabButtonId}
          />
        ) : filteredCards.length === 0 ? (
          <div
            data-testid="featured-price-empty-state"
            className="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center"
          >
            <p className="font-serif text-lg font-bold text-[#0f172a]">
              No featured creations match the selected price range
            </p>
            <p className="text-xs text-neutral-600 mt-1 max-w-md mx-auto">
              Adjust the maximum budget slider or clear your selected price checkboxes to view all handcrafted pieces in this tab.
            </p>
            <button
              type="button"
              onClick={handleResetPriceFilters}
              data-testid="btn-empty-reset-price-filter"
              className="mt-4 inline-flex items-center justify-center min-h-[44px] px-4 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Reset Price Filter
            </button>
          </div>
        ) : (
        <div
          role="tabpanel"
          id="tabpanel-products"
          aria-labelledby={activeTabButtonId}
          aria-busy="false"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredCards.map((item) => {
            const saved = isWishlisted(item.wishlistId);
            const comparing = isComparing(
              item.catalogueProduct?.id ?? item.wishlistId,
            );
            const isBroken = Boolean(failedImages[item.cardId]);
            const isImageLoaded = Boolean(loadedImages[item.cardId]);
            const isAdded = Boolean(recentlyAdded[item.cardId]);

            return (
              <article
                key={item.cardId}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-xs hover:-translate-y-1 hover:scale-[1.015] hover:border-[#B45309]/60 hover:shadow-xl hover:shadow-[#064e3b]/10 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none motion-reduce:hover:transform-none relative"
                data-testid={`product-card-${item.cardId}`}
              >
                <div>
                  {/* 1:1 Studio Product Media Frame */}
                  <div className="relative w-full aspect-square rounded-lg bg-[#FAF8F5] border border-neutral-100 group-hover:border-[#b45309]/30 group-hover:shadow-inner transition-[border-color,box-shadow] duration-200 flex items-center justify-center overflow-hidden mb-4">
                    {!isBroken && !isImageLoaded && (
                      <div
                        aria-hidden="true"
                        data-testid={`product-image-skeleton-${item.cardId}`}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FAF8F5] via-neutral-200/60 to-[#F1ECE2] animate-pulse"
                      />
                    )}
                    <Link
                      to={item.href}
                      aria-label={`Inspect ${item.name}`}
                      className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
                    >
                      {isBroken ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#FAF8F5] to-[#F1ECE2] group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                          <span className="font-serif text-base text-[#0F172A]">{item.name}</span>
                          <span className="mt-1 text-[11px] text-neutral-500">{item.metalPurity}</span>
                        </div>
                      ) : (
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          width={800}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onLoad={() => handleImageLoad(item.cardId)}
                          onError={() => handleImageError(item.cardId)}
                          className="relative z-10 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      )}
                    </Link>

                    {/* Single subtle badge */}
                    {item.badge && (
                      <span className="pointer-events-none absolute top-2 left-2 z-20 inline-flex items-center rounded-sm bg-[#064e3b] px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide shadow-xs">
                        {item.badge}
                      </span>
                    )}

                    {/* Persistent Wishlist Heart Toggle */}
                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(item, saved)}
                      title={saved ? "Remove from Wishlist" : "Add to Wishlist"}
                      aria-label={
                        saved
                          ? `Remove ${item.name} from Wishlist`
                          : `Save ${item.name} to Wishlist`
                      }
                      aria-pressed={saved}
                      className={`absolute top-2 right-2 z-20 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full shadow-xs transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                        saved
                          ? "bg-rose-50/95 text-[#DC2626] border border-[#DC2626]/30 ring-2 ring-[#DC2626]/15"
                          : "bg-white/95 hover:bg-white text-neutral-600 hover:text-[#DC2626] border border-neutral-200/80"
                      }`}
                      data-testid={`btn-wishlist-${item.cardId}`}
                    >
                      <svg
                        data-testid={`icon-wishlist-heart-${item.cardId}`}
                        className={`w-5 h-5 transition-transform duration-200 ${
                          saved
                            ? "fill-current text-[#DC2626] scale-110"
                            : "fill-none stroke-current"
                        }`}
                        viewBox="0 0 24 24"
                        strokeWidth={saved ? 2 : 1.75}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Clean Metadata Row */}
                  <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 uppercase tracking-wider mb-1">
                    <span className="truncate">{item.category}</span>
                    {typeof item.rating === "number" ? (
                      <span
                        data-testid={`product-rating-${item.cardId}`}
                        className="font-mono tabular-nums text-[#064e3b] font-semibold normal-case shrink-0"
                      >
                        ★ {item.rating.toFixed(1)} ({item.reviewCount ?? 0})
                      </span>
                    ) : (
                      <span className="font-mono">{item.sku}</span>
                    )}
                  </div>

                  {/* Product Title */}
                  <h3 className="font-serif text-base font-bold text-[#0f172a] group-hover:text-[#064e3b] transition-colors leading-snug">
                    <Link
                      to={item.href}
                      className="focus-visible:outline-none focus-visible:underline"
                    >
                      {item.name}
                    </Link>
                  </h3>

                  {/* Subtitle */}
                  <p className="text-xs text-neutral-600 mt-1 line-clamp-1">
                    {item.subtitle}
                  </p>

                  {/* Unboxed Typographic Spec Line */}
                  <p className="mt-2.5 text-[11px] text-neutral-600 font-mono tabular-nums truncate">
                    {item.metalPurity} · {item.grossWeight}
                    {item.diamondWeight ? ` · ${item.diamondWeight}` : ""}
                  </p>
                </div>

                {/* Price, Add to Cart & Quick View Actions */}
                <div className="mt-4 pt-3 border-t border-neutral-100">
                  <div
                    className="flex items-baseline gap-2 flex-wrap"
                    data-testid={`product-price-${item.cardId}`}
                  >
                    <span className="text-base sm:text-lg font-bold font-mono tabular-nums text-[#064e3b]">
                      ₹{item.demonstrationPrice.toLocaleString("en-IN")}
                    </span>
                    {item.mrp > item.demonstrationPrice && (
                      <span className="text-xs font-mono tabular-nums text-neutral-500 line-through">
                        ₹{item.mrp.toLocaleString("en-IN")}
                      </span>
                    )}
                    {item.discountPercentage && (
                      <span className="text-[11px] font-semibold text-emerald-800">
                        {item.discountPercentage}% off
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(item)}
                        data-testid={`btn-add-to-cart-${item.cardId}`}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 cursor-pointer ${
                          isAdded
                            ? "bg-[#B45309] text-white"
                            : "bg-[#064e3b] hover:bg-[#043327] text-white"
                        }`}
                      >
                        <span>{isAdded ? "Added to Cart" : "Add to Cart"}</span>
                      </button>

                      <Link
                        to={item.href}
                        data-testid={`link-product-details-${item.cardId}`}
                        aria-label={`View details for ${item.name}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-sm border border-neutral-300 bg-white hover:border-[#b45309] hover:text-[#064e3b] text-neutral-800 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
                      >
                        {item.isPocProduct ? "POC" : "Details"}
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenQuickView(item)}
                        data-testid={`btn-quick-view-${item.cardId}`}
                        aria-label={`Quick view ${item.name}`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 rounded-sm border border-neutral-200 bg-[#FAF8F5] hover:bg-amber-50/70 hover:border-[#b45309]/60 text-[#0f172a] hover:text-[#064e3b] text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
                      >
                        <svg
                          className="w-4 h-4 text-[#b45309] shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <span>Quick View</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleCompare(item)}
                        data-testid={`btn-compare-${item.cardId}`}
                        aria-pressed={comparing}
                        aria-label={
                          comparing
                            ? `Remove ${item.name} from comparison`
                            : `Compare ${item.name} specifications`
                        }
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 rounded-sm border text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                          comparing
                            ? "border-[#064e3b] bg-emerald-50 text-[#064e3b]"
                            : "border-neutral-200 bg-[#FAF8F5] hover:bg-amber-50/70 hover:border-[#b45309]/60 text-[#0f172a] hover:text-[#064e3b]"
                        }`}
                      >
                        <svg
                          className="w-3.5 h-3.5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z"
                          />
                        </svg>
                        <span>{comparing ? "Comparing ✓" : "Compare"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        )}

        {/* Live Wishlist Status Announcement */}
        <div
          role="status"
          aria-live="polite"
          data-testid="featured-wishlist-feedback"
          className="sr-only"
        >
          {wishlistNotice ?? ""}
        </div>

        {/* Scope, Wishlist Summary, Compare Summary & Catalogue Link */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-[11px] text-neutral-600">
          <span>
            Use &ldquo;Quick View&rdquo; to inspect enlarged imagery, &ldquo;Compare&rdquo; to view pieces side by side, or click &ldquo;Add to Cart&rdquo;.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            {compareCount > 0 && (
              <button
                type="button"
                onClick={openCompareModal}
                data-testid="featured-compare-summary-btn"
                className="font-semibold text-[#b45309] hover:text-[#064e3b] underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                Compare Selected ({compareCount})
              </button>
            )}
            {wishlistCount > 0 && (
              <Link
                to="/wishlist"
                data-testid="featured-wishlist-summary-link"
                className="font-semibold text-[#DC2626] hover:text-[#b45309] underline underline-offset-4 whitespace-nowrap"
              >
                View Saved Favorites ({wishlistCount})
              </Link>
            )}
            <Link
              to="/catalogue?sort=rating"
              data-testid="featured-explore-top-rated"
              className="font-semibold text-[#064e3b] hover:text-[#b45309] underline underline-offset-4 whitespace-nowrap"
            >
              Browse All Top-Rated →
            </Link>
          </div>
        </div>
      </Container>

      {/* Quick View Modal Window */}
      <Modal
        isOpen={Boolean(quickViewItem)}
        onClose={handleCloseQuickView}
        title={quickViewItem ? quickViewItem.name : "Quick View"}
        description={
          quickViewItem
            ? `${quickViewItem.category} · SKU: ${quickViewItem.sku} · ${quickViewItem.metalPurity}`
            : undefined
        }
        maxWidth="xl"
      >
        {quickViewItem && (
          <div
            data-testid="featured-quick-view-modal"
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-neutral-900"
          >
            {/* Left Column: Larger Studio Image & Multi-Angle Thumbnails */}
            <div className="md:col-span-6 flex flex-col gap-3">
              <div className="relative w-full aspect-square rounded-xl bg-[#FAF8F5] border border-neutral-200 overflow-hidden flex items-center justify-center">
                <img
                  src={quickViewGallery[quickViewImageIndex]?.url ?? quickViewItem.imageSrc}
                  alt={quickViewGallery[quickViewImageIndex]?.altText ?? quickViewItem.imageAlt}
                  data-testid="quick-view-large-image"
                  className="w-full h-full object-cover object-center"
                />
                {quickViewItem.badge && (
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-sm bg-[#064e3b] px-2.5 py-1 text-[10px] font-semibold text-white tracking-wide shadow-xs">
                    {quickViewItem.badge}
                  </span>
                )}
              </div>

              {quickViewGallery.length > 1 && (
                <div
                  className="grid grid-cols-4 gap-2"
                  role="group"
                  aria-label="Product studio angles"
                >
                  {quickViewGallery.slice(0, 4).map((angle, idx) => (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => setQuickViewImageIndex(idx)}
                      data-testid={`quick-view-angle-${idx}`}
                      aria-label={`View ${angle.label}`}
                      aria-pressed={quickViewImageIndex === idx}
                      className={`relative aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                        quickViewImageIndex === idx
                          ? "border-[#b45309] ring-2 ring-[#b45309]/25"
                          : "border-neutral-200 opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={angle.url}
                        alt={angle.altText}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Additional Product Details, Specifications & Actions */}
            <div
              data-testid="quick-view-details"
              className="md:col-span-6 flex flex-col justify-between gap-4"
            >
              <div>
                {/* Rating & Collection */}
                <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-2">
                  <span className="uppercase tracking-wider font-semibold text-[#b45309]">
                    {quickViewItem.catalogueProduct?.collection ?? "Signature Atelier Collection"}
                  </span>
                  {typeof quickViewItem.rating === "number" && (
                    <span className="font-mono tabular-nums font-semibold text-[#064e3b]">
                      ★ {quickViewItem.rating.toFixed(1)} ({quickViewItem.reviewCount ?? 0} reviews)
                    </span>
                  )}
                </div>

                {/* Price Breakdown Summary */}
                <div
                  className="p-3.5 rounded-xl bg-[#FAF8F5] border border-neutral-200/80"
                  data-testid="quick-view-price"
                >
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#064e3b]">
                      ₹{quickViewItem.demonstrationPrice.toLocaleString("en-IN")}
                    </span>
                    {quickViewItem.mrp > quickViewItem.demonstrationPrice && (
                      <span className="text-xs font-mono tabular-nums text-neutral-500 line-through">
                        ₹{quickViewItem.mrp.toLocaleString("en-IN")}
                      </span>
                    )}
                    {quickViewItem.discountPercentage && (
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-xs">
                        Save {quickViewItem.discountPercentage}%
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-1">
                    Demonstration price inclusive of gold value, artisan making charges &amp; 3% GST.
                  </p>
                </div>

                {/* Editorial Description */}
                <p
                  data-testid="quick-view-description"
                  className="text-xs sm:text-sm text-neutral-700 leading-relaxed mt-3"
                >
                  {quickViewDetail?.description ??
                    quickViewItem.catalogueProduct?.description ??
                    quickViewItem.subtitle}
                </p>

                {/* Additional Specifications Grid */}
                <dl
                  data-testid="quick-view-specs"
                  className="mt-4 grid grid-cols-2 gap-2.5 text-xs border-t border-b border-neutral-200 py-3"
                >
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500">
                      Metal &amp; Purity
                    </dt>
                    <dd className="font-semibold text-neutral-900 mt-0.5">
                      {quickViewItem.metalPurity}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500">
                      Gross Weight
                    </dt>
                    <dd className="font-mono font-semibold text-neutral-900 mt-0.5">
                      {quickViewItem.grossWeight}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500">
                      Gemstone / Diamond
                    </dt>
                    <dd className="font-semibold text-neutral-900 mt-0.5">
                      {quickViewItem.diamondWeight ??
                        quickViewItem.catalogueProduct?.gemstone ??
                        "Handcrafted Gold"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500">
                      Occasion
                    </dt>
                    <dd className="font-semibold text-neutral-900 mt-0.5">
                      {quickViewItem.catalogueProduct?.occasion ?? "Fine Jewellery"}
                    </dd>
                  </div>
                  {quickViewDetail && quickViewDetail.supportedPurities.length > 0 && (
                    <div className="col-span-2">
                      <dt className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Available Purities &amp; Metals
                      </dt>
                      <dd className="font-medium text-neutral-800 mt-0.5">
                        {quickViewDetail.supportedPurities.join(", ")} ·{" "}
                        {quickViewDetail.supportedMetals.join(", ")}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Quick View Modal Action Buttons */}
              <div className="flex flex-col gap-2.5 pt-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleAddToCart(quickViewItem);
                      handleCloseQuickView();
                    }}
                    data-testid="quick-view-add-to-cart"
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
                  >
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleToggleFavorite(
                        quickViewItem,
                        isWishlisted(quickViewItem.wishlistId),
                      )
                    }
                    data-testid="quick-view-wishlist-btn"
                    aria-pressed={isWishlisted(quickViewItem.wishlistId)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-sm border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                      isWishlisted(quickViewItem.wishlistId)
                        ? "bg-rose-50 text-[#DC2626] border-[#DC2626]/30"
                        : "bg-white text-neutral-700 border-neutral-300 hover:border-[#DC2626] hover:text-[#DC2626]"
                    }`}
                  >
                    <svg
                      className={`w-4 h-4 ${
                        isWishlisted(quickViewItem.wishlistId)
                          ? "fill-current text-[#DC2626]"
                          : "fill-none stroke-current"
                      }`}
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                    <span>
                      {isWishlisted(quickViewItem.wishlistId) ? "Wishlisted" : "Wishlist"}
                    </span>
                  </button>

                  <ProductShareButton
                    productTitle={quickViewItem.name}
                    productSubtitle={quickViewItem.subtitle}
                    productUrl={quickViewItem.href}
                    productImageUrl={quickViewItem.imageSrc}
                    priceFormatted={`₹${quickViewItem.demonstrationPrice.toLocaleString("en-IN")}`}
                    sku={quickViewItem.sku}
                    testIdPrefix="quick-view-share"
                  />
                </div>

                <Link
                  to={quickViewItem.href}
                  onClick={handleCloseQuickView}
                  data-testid="quick-view-full-details-link"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-sm border border-neutral-300 bg-white hover:border-[#b45309] hover:text-[#064e3b] text-neutral-800 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
                >
                  {quickViewItem.isPocProduct
                    ? "Open Interactive Variant POC →"
                    : "View Full Product Details →"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default FeaturedProducts;
