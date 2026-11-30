import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { useWishlist } from "~/context/wishlist-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import {
  FEATURED_PRODUCTS_LATEST,
  FEATURED_PRODUCTS_BESTSELLERS,
} from "~/data/homepage";
import type { CatalogueProduct } from "~/types/catalogue";
import type { FeaturedProduct } from "~/types/homepage";

export type FeaturedTabKey = "latest" | "top-rated" | "bestsellers";

export interface FeaturedProductsProps {
  topRatedProducts?: CatalogueProduct[];
  defaultTab?: FeaturedTabKey;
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

function resolveCatalogueProduct(featured: FeaturedProduct): CatalogueProduct | undefined {
  if (featured.catalogueProductId) {
    return SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === featured.catalogueProductId);
  }
  return SYNTHETIC_CATALOGUE_PRODUCTS.find(
    (p) => p.sku === featured.sku || `/product/${p.slug}` === featured.href,
  );
}

function mapFeaturedToCardModel(featured: FeaturedProduct): ResolvedCardModel {
  const match = resolveCatalogueProduct(featured);
  return {
    cardId: featured.id,
    wishlistId: match?.id ?? featured.id,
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
    imageSrc: match?.images.primary ?? "/jawedjeweller/assets/products/hero-noor.webp",
    imageAlt: match?.images.altText ?? featured.name,
    rating: match?.rating,
    reviewCount: match?.reviewCount,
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

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  topRatedProducts,
  defaultTab = "latest",
}) => {
  const [activeTab, setActiveTab] = React.useState<FeaturedTabKey>(defaultTab);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});
  const { isWishlisted, toggleWishlist } = useWishlist();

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

  const handleImageError = React.useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const activeTabButtonId =
    activeTab === "latest"
      ? "tab-latest"
      : activeTab === "top-rated"
        ? "tab-top-rated"
        : "tab-bestsellers";

  return (
    <section
      aria-label="Featured Jewellery Showcase"
      className="py-16 bg-[#fafaf9] border-b border-neutral-200 font-sans"
      data-testid="featured-products"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
            Curated Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1">
            Featured Jewellery Designs
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 max-w-xl mx-auto">
            Explore top-rated creations and signature pieces with transparent pricing breakdowns and studio craftsmanship detail.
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
              onClick={() => setActiveTab("latest")}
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
              onClick={() => setActiveTab("top-rated")}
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
              onClick={() => setActiveTab("bestsellers")}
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

        {/* Responsive Product Grid: 1-col xs, 2-col sm, 4-col lg */}
        <div
          role="tabpanel"
          id="tabpanel-products"
          aria-labelledby={activeTabButtonId}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {cards.map((item) => {
            const saved = isWishlisted(item.wishlistId);
            const isBroken = Boolean(failedImages[item.cardId]);

            const handleToggleWishlist = () => {
              if (item.catalogueProduct) {
                toggleWishlist(item.catalogueProduct);
              }
            };

            return (
              <article
                key={item.cardId}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-xs hover:border-amber-300 hover:shadow-md transition-all duration-200 relative"
                data-testid={`product-card-${item.cardId}`}
              >
                <div>
                  {/* 1:1 Studio Product Media Frame */}
                  <div className="relative w-full aspect-square rounded-lg bg-[#FAF8F5] border border-neutral-100 flex items-center justify-center overflow-hidden mb-4">
                    {isBroken ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#FAF8F5] to-[#F1ECE2]">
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
                        onError={() => handleImageError(item.cardId)}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none"
                      />
                    )}

                    {/* Single subtle badge */}
                    {item.badge && (
                      <span className="absolute top-2 left-2 inline-flex items-center rounded-sm bg-[#064e3b] px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide shadow-xs">
                        {item.badge}
                      </span>
                    )}

                    {/* Persistent Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={handleToggleWishlist}
                      aria-label={
                        saved
                          ? `Remove ${item.name} from Wishlist`
                          : `Save ${item.name} to Wishlist`
                      }
                      aria-pressed={saved}
                      className={`absolute top-2 right-2 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer ${
                        saved
                          ? "bg-white text-[#DC2626] border border-[#DC2626]/20"
                          : "bg-white/90 hover:bg-white text-neutral-600 hover:text-[#DC2626]"
                      }`}
                      data-testid={`btn-wishlist-${item.cardId}`}
                    >
                      <svg
                        className={`w-5 h-5 ${saved ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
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
                    {item.name}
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

                {/* Price & Primary CTA */}
                <div className="mt-4 pt-3 border-t border-neutral-100">
                  <div className="flex items-baseline gap-2 flex-wrap">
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

                  <div className="mt-3">
                    <Link
                      to={item.href}
                      className="inline-flex items-center justify-center w-full min-h-[44px] rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
                    >
                      {item.isPocProduct ? "Explore Variant POC →" : "View Details →"}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scope & Catalogue Link */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-[11px] text-neutral-600">
          <span>
            The Noor Diamond Eternity Band opens our interactive Product Variant POC; all other featured pieces link directly to their Product Detail Pages.
          </span>
          <Link
            to="/catalogue?sort=rating"
            data-testid="featured-explore-top-rated"
            className="font-semibold text-[#064e3b] hover:text-[#b45309] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Browse All Top-Rated →
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProducts;
