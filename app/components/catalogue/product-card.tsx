import * as React from "react";
import { Link } from "react-router";
import type { CatalogueProduct } from "~/types/catalogue";
import { useCompare } from "~/context/compare-context";
import { useWishlist } from "~/context/wishlist-context";
import { resolveDefaultProductConfiguration } from "~/data/product-detail";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface ProductCardProps {
  product: CatalogueProduct;
  onWishlistClick?: (product: CatalogueProduct) => void;
  onQuickViewClick: (product: CatalogueProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onWishlistClick,
  onQuickViewClick,
}) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const saved = isWishlisted(product.id);
  const comparing = isComparing(product.id);
  const defaultPricing = resolveDefaultProductConfiguration(product);
  const sellingPrice = defaultPricing.isPurchasable
    ? (defaultPricing.pricing?.sellingPricePreGst ?? null)
    : null;
  const retailPrice = defaultPricing.isPurchasable
    ? (defaultPricing.pricing?.retailPrice ?? null)
    : null;
  const canAddToBag = defaultPricing.isPurchasable;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    onWishlistClick?.(product);
  };

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(product);
  };

  const hasDiscount = sellingPrice !== null && retailPrice !== null;

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white border border-[#E2E8F0] rounded-lg overflow-hidden hover:border-[#B45309]/60 hover:shadow-xl transition-all duration-300"
    >
      {/* Media Container (Strict 1:1 Aspect Ratio) */}
      <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden">
        <img
          src={product.images.primary}
          alt={product.images.altText}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Merchandising Badge */}
        {product.badge && (
          <span
            data-testid={`product-badge-${product.id}`}
            className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide uppercase bg-[#064E3B] text-white shadow-sm"
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist Toggle Button (Accessible >=44x44 touch target) */}
        <button
          type="button"
          onClick={handleWishlistToggle}
          data-testid={`wishlist-button-${product.id}`}
          aria-label={saved ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            saved
              ? "bg-white text-[#DC2626] border border-[#DC2626]/20"
              : "bg-white/90 hover:bg-white text-[#64748B] hover:text-[#DC2626]"
          }`}
        >
          <svg
            className={`w-5 h-5 ${saved ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
            viewBox="0 0 24 24"
            strokeWidth={saved ? "2" : "1.75"}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Ready to Ship indicator */}
        {product.readyToShip && (
          <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-[#064E3B] bg-white/95 px-2 py-0.5 rounded shadow-sm border border-[#064E3B]/20">
            ⚡ Express {product.deliveryDays}D Dispatch
          </span>
        )}
      </div>

      {/* Card Content & Metadata */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Dual Pricing */}
          <div className="flex items-baseline gap-2 mb-1">
            <span
              className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight font-sans"
              data-testid={`product-price-${product.id}`}
            >
              {sellingPrice === null ? "Price unavailable" : formatCurrencyINR(sellingPrice)}
            </span>
            {hasDiscount && (
              <span
                className="text-xs text-[#94A3B8] line-through font-sans"
                data-testid={`product-retail-price-${product.id}`}
              >
                {formatCurrencyINR(retailPrice!)}
              </span>
            )}
            {hasDiscount && product.discountPercentage > 0 && (
              <span className="text-[11px] font-bold text-[#B45309]">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>
          {sellingPrice !== null && (
            <p className="text-[10px] font-medium text-[#64748B] mb-1">
              Pre-GST Demo Price
            </p>
          )}

          {/* Product Title */}
          <h3 className="font-serif text-sm sm:text-base font-medium text-[#0F172A] line-clamp-1 group-hover:text-[#B45309] transition-colors">
            <Link
              to={`/product/${product.slug}`}
              data-testid={`product-link-${product.id}`}
              className="focus:outline-none focus:underline"
            >
              {product.title}
            </Link>
          </h3>

          {/* Luxury Specifications Line */}
          <p className="mt-1 text-xs text-[#64748B] font-sans">
            {product.purity} {product.metal}
            {product.diamondSpec
              ? ` • ${product.diamondSpec} Diamond`
              : product.gemstone && product.gemstone !== "None"
              ? ` • ${product.gemstone}`
              : " • Fine Gold"}
          </p>

          {/* Promotional Incentive */}
          {product.makingChargeOffer && (
            <p className="mt-1 text-[11px] font-medium text-[#059669]">
              {product.makingChargeOffer}
            </p>
          )}
        </div>

        {/* Card Actions */}
        <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!canAddToBag}
              onClick={() => onQuickViewClick(product)}
              data-testid={`add-to-bag-${product.id}`}
              className={`flex-1 min-h-[44px] py-2 px-3 text-xs font-semibold rounded transition-colors focus:outline-none focus:ring-2 focus:ring-[#064E3B] ${canAddToBag ? "bg-[#064E3B] text-white hover:bg-[#043327]" : "bg-neutral-200 text-neutral-500 cursor-not-allowed"}`}
            >
              Add to Bag
            </button>
            <Link
              to={`/product/${product.slug}`}
              data-testid={`product-details-link-${product.id}`}
              className="min-h-[44px] px-3 flex items-center justify-center text-xs font-semibold rounded border border-[#CBD5E1] text-[#334155] hover:border-[#B45309] hover:text-[#B45309] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Details
            </Link>
          </div>

          <button
            type="button"
            onClick={handleCompareToggle}
            aria-pressed={comparing}
            aria-label={
              comparing
                ? `Remove ${product.title} from comparison`
                : `Compare ${product.title} specifications`
            }
            data-testid={`compare-button-${product.id}`}
            className={`w-full min-h-[38px] px-3 py-1.5 rounded border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
              comparing
                ? "border-[#064E3B] bg-emerald-50 text-[#064E3B]"
                : "border-[#E2E8F0] bg-[#FAF8F5] text-[#334155] hover:border-[#B45309] hover:text-[#064E3B]"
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
    </article>
  );
};

