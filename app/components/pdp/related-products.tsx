/**
 * Phase 6.4 PDP Related Products Recommendations Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { CatalogueProduct } from "~/types/catalogue";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface RelatedProductsProps {
  currentProductId: string;
  category: string;
  collection?: string;
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({
  currentProductId,
  category,
  collection,
}) => {
  // Find up to 4 recommendations from same category or collection
  const recommendations: CatalogueProduct[] = React.useMemo(() => {
    return SYNTHETIC_CATALOGUE_PRODUCTS.filter(
      (p) => p.id !== currentProductId && (p.category === category || (collection && p.collection === collection))
    ).slice(0, 4);
  }, [currentProductId, category, collection]);

  if (recommendations.length === 0) return null;

  return (
    <section
      data-testid="pdp-related-products-section"
      aria-label="Related Product Recommendations"
      className="flex flex-col gap-4 pt-8 border-t border-[#E2E8F0]"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
            You May Also Admire
          </h2>
          <p className="text-xs text-[#64748B]">
            Complementary creations curated from the {collection || "Jawed Jewellers"} collection.
          </p>
        </div>
        <Link
          to={`/catalogue/${category}`}
          className="text-xs font-semibold text-[#B45309] hover:underline"
        >
          View all in {category} →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-testid="related-products-grid">
        {recommendations.map((prod) => (
          <article
            key={prod.id}
            data-testid={`related-product-card-${prod.id}`}
            className="group flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#B45309]/50 hover:shadow-md transition-all duration-300"
          >
            {/* 1:1 Aspect ratio thumbnail */}
            <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden">
              <img
                src={prod.images.primary}
                alt={prod.images.altText}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              {prod.badge && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-[#064E3B] text-white">
                  {prod.badge}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-3 flex flex-col flex-1 justify-between gap-1.5">
              <div>
                <span className="text-[11px] text-[#64748B] uppercase tracking-wider block">
                  {prod.metal} • {prod.purity}
                </span>
                <h3 className="font-serif text-xs sm:text-sm font-semibold text-[#0F172A] line-clamp-1 group-hover:text-[#B45309] transition-colors">
                  <Link
                    to={`/product/${prod.slug}`}
                    data-testid={`related-product-link-${prod.id}`}
                    className="focus:outline-none focus:underline"
                  >
                    {prod.title}
                  </Link>
                </h3>
              </div>

              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-sm font-bold font-sans text-[#0F172A]">
                  {formatCurrencyINR(prod.price)}
                </span>
                {prod.retailPrice > prod.price && (
                  <span className="text-[11px] text-[#94A3B8] line-through font-sans">
                    {formatCurrencyINR(prod.retailPrice)}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
