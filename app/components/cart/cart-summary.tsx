/**
 * Phase 6.5.5 Reusable Cart Order Summary Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { CartSummary as CartSummaryType } from "~/types/commerce";
import { formatCurrencyINR } from "~/utils/product-pricing";

export interface CartSummaryProps {
  summary: CartSummaryType;
  onClearCart?: () => void;
  showClearCart?: boolean;
  isCompact?: boolean;
  primaryAction?: React.ReactNode;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  summary,
  onClearCart,
  showClearCart = false,
  isCompact = false,
  primaryAction,
}) => {
  return (
    <section
      data-testid="cart-summary-section"
      aria-label="Order & Pricing Summary"
      className={`bg-white border border-[#E2E8F0] rounded-xl flex flex-col gap-3.5 ${
        isCompact ? "p-4" : "p-5 sm:p-6 shadow-xs"
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
        <h3 className="font-serif font-bold text-base sm:text-lg text-[#0F172A]">
          Order Summary
        </h3>
        <span
          data-testid="summary-total-qty"
          className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] text-[#064E3B]"
        >
          {summary.totalQuantity} {summary.totalQuantity === 1 ? "Piece" : "Pieces"} (
          {summary.uniqueLineCount} {summary.uniqueLineCount === 1 ? "Design" : "Designs"})
        </span>
      </div>

      {/* Breakdown Rows */}
      <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#475569]">
        {/* Subtotal */}
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span
            data-testid="summary-subtotal"
            className="font-semibold text-[#0F172A]"
          >
            {formatCurrencyINR(summary.subtotal)}
          </span>
        </div>

        {/* Savings (if present) */}
        {summary.totalSavings > 0 && (
          <div className="flex items-center justify-between text-[#059669]">
            <span>Promotional Savings</span>
            <span data-testid="summary-savings" className="font-semibold">
              &minus;{formatCurrencyINR(summary.totalSavings)}
            </span>
          </div>
        )}

        {/* Simulated GST */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span>Simulated GST (3%)</span>
            <span
              className="text-[10px] text-[#B45309] font-medium"
              title="Demonstration statutory tax calculation"
            >
              (Demo)
            </span>
          </div>
          <span
            data-testid="summary-gst"
            className="font-semibold text-[#0F172A]"
          >
            {formatCurrencyINR(summary.simulatedGst)}
          </span>
        </div>

        {/* Total Divider */}
        <div className="border-t border-[#E2E8F0] pt-2.5 mt-1 flex items-baseline justify-between">
          <span className="font-serif font-bold text-sm sm:text-base text-[#0F172A]">
            Estimated Total
          </span>
          <span
            data-testid="summary-final-total"
            className="font-serif font-bold text-lg sm:text-xl text-[#064E3B]"
          >
            {formatCurrencyINR(summary.finalTotal)}
          </span>
        </div>
      </div>

      {/* Demonstration Disclosure Banner */}
      <div
        data-testid="demo-pricing-disclosure"
        className="p-2.5 bg-[#FEF3C7]/40 border border-[#FDE68A] rounded-lg text-[11px] text-[#92400E] leading-relaxed"
      >
        <strong>Demonstration Storefront:</strong> All prices, promotional discounts, and 3% GST are illustrative figures. No real payment is collected and no actual order is placed.
      </div>

      {/* Primary Action Button (if supplied) */}
      {primaryAction && <div className="pt-1">{primaryAction}</div>}

      {/* Clear All Cart Trigger */}
      {showClearCart && onClearCart && (
        <div className="flex justify-center pt-1 border-t border-[#F1F5F9]">
          <button
            type="button"
            onClick={onClearCart}
            data-testid="btn-clear-cart"
            className="cursor-pointer text-xs font-medium text-neutral-500 hover:text-[#DC2626] transition-colors focus:outline-none focus:underline"
          >
            Clear All Items from Bag
          </button>
        </div>
      )}
    </section>
  );
};
