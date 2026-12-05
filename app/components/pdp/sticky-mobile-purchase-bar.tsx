/**
 * Phase 6.4 PDP Sticky Mobile Purchase Bar Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface StickyMobilePurchaseBarProps {
  sellingPrice: number | null;
  retailPrice: number | null;
  gstAmount: number | null;
  totalWithGst: number | null;
  onAddToBag: () => void;
  onAddToWishlist: () => void;
  isWishlisted?: boolean;
  isPurchasable?: boolean;
  canWishlist?: boolean;
}

export const StickyMobilePurchaseBar: React.FC<StickyMobilePurchaseBarProps> = ({
  sellingPrice,
  retailPrice,
  gstAmount,
  totalWithGst,
  onAddToBag,
  onAddToWishlist,
  isWishlisted = false,
  isPurchasable = true,
  canWishlist = true,
}) => {
  const showPrice = isPurchasable && sellingPrice !== null;
  const showRetail = showPrice && retailPrice !== null && retailPrice > sellingPrice;

  return (
    <div
      data-testid="pdp-sticky-mobile-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] p-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3"
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      {/* Price block */}
      <div className="flex flex-col">
        <span
          data-testid="sticky-mobile-price"
          className={`text-lg font-bold font-sans leading-tight ${
            showPrice ? "text-[#0F172A]" : "text-[#DC2626] text-sm"
          }`}
        >
            {showPrice ? formatCurrencyINR(sellingPrice) : "Price unavailable"}
        </span>
        {showPrice && (
          <span className="text-[10px] font-medium text-[#064E3B]">
            Pre-GST Demo Price
          </span>
        )}
        {showPrice && (
          <span data-testid="sticky-mobile-gst-summary" className="text-[9px] text-[#64748B]">
            + {formatCurrencyINR(gstAmount ?? 0)} GST · Est. {formatCurrencyINR(totalWithGst ?? sellingPrice)}
          </span>
        )}
        {showRetail && retailPrice !== null && (
          <span className="text-[11px] text-[#94A3B8] line-through font-sans">
            {formatCurrencyINR(retailPrice)}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAddToWishlist}
          disabled={!isWishlisted && !canWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={isWishlisted}
          data-testid="sticky-wishlist-button"
          className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            !isWishlisted && !canWishlist
              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
              : isWishlisted
              ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
              : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626]"
          }`}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={onAddToBag}
          disabled={!isPurchasable || sellingPrice === null}
          data-testid="sticky-add-to-bag-button"
          className={`px-6 py-2.5 rounded-lg text-white text-sm font-semibold shadow-md min-h-[44px] flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            isPurchasable && sellingPrice !== null
              ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
          }`}
        >
          <span>🛍️</span> Add to Bag
        </button>
      </div>
    </div>
  );
};
