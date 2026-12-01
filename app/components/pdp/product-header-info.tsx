/**
 * Phase 6.4 PDP Product Header Info (Breadcrumbs, Title, Ratings, Badges)
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Breadcrumbs, formatSegmentLabel } from "~/components/layout/Breadcrumbs";
import { ProductShareButton } from "~/components/pdp/ProductShareButton";
import type { ProductDetail } from "~/types/product-detail";

interface ProductHeaderInfoProps {
  product: ProductDetail;
}

export const ProductHeaderInfo: React.FC<ProductHeaderInfoProps> = ({ product }) => {
  const categoryTitle = formatSegmentLabel(product.category);

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* Unified Semantic Breadcrumb Navigation */}
      <Breadcrumbs
        testId="pdp-breadcrumbs"
        variant="inline"
        items={[
          { label: "Home", to: "/" },
          { label: "Jewellery", to: "/catalogue" },
          { label: categoryTitle, to: `/catalogue/${product.category}` },
          { label: product.title },
        ]}
      />

      {/* Merchandising & Collection Badges + Share Button */}
      <div className="flex items-center gap-2 flex-wrap pt-1">
        {product.badge && (
          <span
            data-testid="pdp-merchandising-badge"
            className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase bg-[#064E3B] text-white shadow-xs"
          >
            {product.badge}
          </span>
        )}
        {product.collection && (
          <span
            data-testid="pdp-collection-badge"
            className="px-2.5 py-0.5 rounded text-[11px] font-medium tracking-wide uppercase bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]"
          >
            {product.collection} Collection
          </span>
        )}
        <div className="ml-auto flex items-center gap-2.5">
          <span
            data-testid="pdp-sku-badge"
            className="text-xs font-mono text-[#64748B]"
          >
            SKU: {product.sku}
          </span>
          <ProductShareButton
            productTitle={product.title}
            productSubtitle={product.subtitle}
            productSlug={product.slug}
            productImageUrl={product.images.primary}
            priceFormatted={`₹${product.price.toLocaleString("en-IN")}`}
            sku={product.sku}
            testIdPrefix="pdp-share"
          />
        </div>
      </div>

      {/* Primary H1 Product Title */}
      <h1
        data-testid="pdp-product-title"
        className="font-serif text-2xl sm:text-3xl lg:text-3xl font-bold text-[#0F172A] tracking-tight leading-snug"
      >
        {product.title}
      </h1>

      {/* Subtitle / Tagline */}
      <p className="text-sm text-[#475569] leading-relaxed">
        {product.subtitle}
      </p>

      {/* Ratings & Social Proof Strip (Demonstration Disclosed) */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 border-b border-[#F1F5F9] pb-3 text-xs">
        <div
          data-testid="pdp-rating-badge"
          className="flex items-center gap-1 bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded font-bold"
        >
          <span aria-hidden="true">★</span>
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <span aria-hidden="true" className="text-[#CBD5E1]">•</span>
        <span data-testid="pdp-rating-disclosure-label" className="font-medium text-[#475569]">
          Demo rating
        </span>
        <span aria-hidden="true" className="text-[#CBD5E1]">•</span>
        <span data-testid="pdp-review-count-label" className="text-[#64748B]">
          {product.reviewCount} sample reviews
        </span>
        <span aria-hidden="true" className="text-[#CBD5E1]">•</span>
        <span data-testid="pdp-header-stock-label" className="font-medium text-[#064E3B]">
          Demo stock & Artisan craft
        </span>
      </div>
    </div>
  );
};
