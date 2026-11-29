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

function resolveCatalogueProduct(featured: FeaturedProduct): CatalogueProduct | undefined {
  if (featured.catalogueProductId) {
    return SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === featured.catalogueProductId);
  }
  return SYNTHETIC_CATALOGUE_PRODUCTS.find(
    (p) => p.sku === featured.sku || `/product/${p.slug}` === featured.href
  );
}

export const FeaturedProducts: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<"latest" | "bestsellers">("latest");
  const { isWishlisted, toggleWishlist } = useWishlist();

  const products: FeaturedProduct[] =
    activeTab === "latest" ? FEATURED_PRODUCTS_LATEST : FEATURED_PRODUCTS_BESTSELLERS;

  return (
    <section
      aria-label="Featured Jewellery Showcase"
      className="py-16 bg-[#fafaf9] border-b border-neutral-200"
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
          <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 max-w-xl mx-auto">
            Explore handcrafted fine jewellery with transparent itemized pricing breakdowns and authentic artisan details.
          </p>

          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Product Showcase Filter"
            className="inline-flex items-center gap-1 mt-6 p-1 rounded-full bg-neutral-200/70 border border-neutral-300/60"
          >
            <button
              role="tab"
              type="button"
              id="tab-latest"
              aria-controls="tabpanel-products"
              aria-selected={activeTab === "latest"}
              onClick={() => setActiveTab("latest")}
              className={`min-h-[44px] min-w-[44px] px-5 py-2 rounded-full text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#b45309] ${
                activeTab === "latest"
                  ? "bg-white text-[#064e3b] shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
              data-testid="tab-latest-creations"
            >
              Latest Creations
            </button>

            <button
              role="tab"
              type="button"
              id="tab-bestsellers"
              aria-controls="tabpanel-products"
              aria-selected={activeTab === "bestsellers"}
              onClick={() => setActiveTab("bestsellers")}
              className={`min-h-[44px] min-w-[44px] px-5 py-2 rounded-full text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#b45309] ${
                activeTab === "bestsellers"
                  ? "bg-white text-[#064e3b] shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
              data-testid="tab-timeless-bestsellers"
            >
              Timeless Bestsellers
            </button>
          </div>
        </div>

        {/* Product Cards Grid: 1-col on xs, 2-col on sm, 4-col on lg */}
        <div
          role="tabpanel"
          id="tabpanel-products"
          aria-labelledby={activeTab === "latest" ? "tab-latest" : "tab-bestsellers"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => {
            const catalogMatch = resolveCatalogueProduct(product);
            const wishlistProductId = catalogMatch?.id ?? product.id;
            const saved = isWishlisted(wishlistProductId);

            const handleToggleWishlist = () => {
              if (catalogMatch) {
                toggleWishlist(catalogMatch);
              }
            };

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-xs hover:border-amber-300 hover:shadow-lg transition-all duration-300 relative"
                data-testid={`product-card-${product.id}`}
              >
                <div>
                  {/* Visual Jewellery Artwork Container */}
                  <div className="relative w-full aspect-square rounded-lg bg-[#FAF8F5] border border-neutral-100 flex items-center justify-center overflow-hidden mb-4">
                    {catalogMatch ? (
                      <img
                        src={catalogMatch.images.primary}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-white/80 border border-amber-200/50 flex items-center justify-center shadow-xs">
                        <span className="text-3xl" aria-hidden="true">💎</span>
                      </div>
                    )}

                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute top-2 left-2 inline-flex items-center rounded-sm bg-[#064e3b] px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide shadow-xs">
                        {product.badge}
                      </span>
                    )}

                    {/* Persistent Wishlist Toggle Button */}
                    <button
                      type="button"
                      onClick={handleToggleWishlist}
                      aria-label={
                        saved
                          ? `Remove ${product.name} from Wishlist`
                          : `Save ${product.name} to Wishlist`
                      }
                      aria-pressed={saved}
                      className={`absolute top-2 right-2 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full shadow-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#b45309] cursor-pointer ${
                        saved
                          ? "bg-white text-[#DC2626] border border-[#DC2626]/20"
                          : "bg-white/90 hover:bg-white text-neutral-500 hover:text-[#DC2626]"
                      }`}
                      data-testid={`btn-wishlist-${product.id}`}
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

                  {/* SKU & Category Metadata */}
                  <div className="flex items-center justify-between text-[10px] text-neutral-400 uppercase tracking-wider mb-1">
                    <span>{product.category}</span>
                    <span className="font-mono">{product.sku}</span>
                  </div>

                  {/* Product Name */}
                  <h3 className="font-serif text-base font-bold text-[#0f172a] group-hover:text-[#064e3b] transition-colors leading-snug">
                    {product.name}
                  </h3>

                  {/* Subtitle / Spec */}
                  <p className="text-[11px] text-neutral-500 mt-1 line-clamp-1">
                    {product.subtitle}
                  </p>

                  {/* Specs Pill */}
                  <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-[10px] text-neutral-600">
                    <span className="inline-block rounded-xs bg-neutral-100 px-1.5 py-0.5 font-medium">
                      {product.metalPurity}
                    </span>
                    <span className="inline-block rounded-xs bg-neutral-100 px-1.5 py-0.5 font-mono">
                      {product.grossWeight}
                    </span>
                    {product.diamondWeight && (
                      <span className="inline-block rounded-xs bg-amber-50 text-amber-800 border border-amber-200/60 px-1.5 py-0.5 font-mono">
                        {product.diamondWeight}
                      </span>
                    )}
                  </div>
                </div>

                {/* Price & Primary CTA */}
                <div className="mt-4 pt-3 border-t border-neutral-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base sm:text-lg font-bold text-[#064e3b]">
                      ₹{product.demonstrationPrice.toLocaleString("en-IN")}
                    </span>
                    {product.mrp > product.demonstrationPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        ₹{product.mrp.toLocaleString("en-IN")}
                      </span>
                    )}
                    {product.discountPercentage && (
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1 rounded">
                        {product.discountPercentage}% OFF
                      </span>
                    )}
                  </div>

                  <div className="mt-3">
                    <Link
                      to={product.href}
                      className="inline-flex items-center justify-center w-full min-h-[44px] rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus:outline-none focus:ring-2 focus:ring-[#b45309] focus:ring-offset-2"
                    >
                      {product.isPocProduct ? "Explore Variant POC →" : "View Details →"}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notice on scope */}
        <div className="mt-8 text-center text-[11px] text-neutral-500 max-w-xl mx-auto">
          The Noor Diamond Eternity Band opens our interactive Product Variant POC, while every other featured design opens its full configurable Product Detail Page.
        </div>
      </Container>
    </section>
  );
};
