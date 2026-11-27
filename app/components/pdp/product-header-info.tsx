/**
 * Phase 6.4 PDP Product Header Info (Breadcrumbs, Title, Ratings, Badges)
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import type { ProductDetail } from "~/types/product-detail";

interface ProductHeaderInfoProps {
  product: ProductDetail;
}

export const ProductHeaderInfo: React.FC<ProductHeaderInfoProps> = ({ product }) => {
  const categoryTitle =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* Semantic Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        data-testid="pdp-breadcrumbs"
        className="flex items-center gap-1.5 text-xs text-[#64748B] overflow-x-auto whitespace-nowrap scrollbar-none py-1"
      >
        <Link to="/" className="hover:text-[#B45309] transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/catalogue" className="hover:text-[#B45309] transition-colors">
          Jewellery
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/catalogue/${product.category}`}
          className="hover:text-[#B45309] transition-colors"
        >
          {categoryTitle}
        </Link>
        <span aria-hidden="true">/</span>
        <span
          aria-current="page"
          className="text-[#0F172A] font-medium truncate max-w-[200px] sm:max-w-none"
        >
          {product.title}
        </span>
      </nav>

      {/* Merchandising & Collection Badges */}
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
        <span
          data-testid="pdp-sku-badge"
          className="text-xs font-mono text-[#64748B] ml-auto"
        >
          SKU: {product.sku}
        </span>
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
