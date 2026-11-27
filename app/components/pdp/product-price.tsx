/**
 * Phase 6.4 PDP Product Price Component & Mandatory Disclosures
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface ProductPriceProps {
  sellingPrice: number;
  retailPrice: number;
  makingChargeOffer?: string;
  onToggleBreakdown?: () => void;
  isBreakdownOpen?: boolean;
}

export const ProductPrice: React.FC<ProductPriceProps> = ({
  sellingPrice,
  retailPrice,
  makingChargeOffer = "Flat 50% off Making Charges",
  onToggleBreakdown,
  isBreakdownOpen = false,
}) => {
  const hasDiscount = retailPrice > sellingPrice;
  const discountPercent = hasDiscount
    ? Math.round(((retailPrice - sellingPrice) / retailPrice) * 100)
    : 0;

  return (
    <section
      data-testid="pdp-price-section"
      aria-label="Product Pricing"
      className="flex flex-col gap-2.5 p-4 bg-[#FAF8F5] rounded-xl border border-[#E2E8F0]"
    >
      {/* Price Presentation Bar */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <span
          data-testid="pdp-selling-price"
          className="text-2xl sm:text-3xl font-bold font-sans text-[#0F172A] tracking-tight"
        >
          {formatCurrencyINR(sellingPrice)}
        </span>

        {hasDiscount && (
          <span
            data-testid="pdp-retail-price"
            className="text-sm sm:text-base text-[#94A3B8] line-through font-sans"
          >
            {formatCurrencyINR(retailPrice)}
          </span>
        )}

        {discountPercent > 0 && (
          <span
            data-testid="pdp-discount-badge"
            className="px-2 py-0.5 rounded text-xs font-bold bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/20"
          >
            {discountPercent}% OFF
          </span>
        )}

        {onToggleBreakdown && (
          <button
            type="button"
            onClick={onToggleBreakdown}
            aria-expanded={isBreakdownOpen}
            data-testid="price-breakup-button"
            className="ml-auto text-xs font-semibold text-[#B45309] hover:text-[#92400E] underline focus:outline-none focus:ring-2 focus:ring-[#B45309] rounded px-1 py-0.5"
          >
            {isBreakdownOpen ? "Hide Price Breakup ▲" : "View Price Breakup ▼"}
          </button>
        )}
      </div>

      {/* Promotional Banner & Tax Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-[#64748B]">
        <span
          data-testid="pdp-promo-offer"
          className="font-medium text-[#064E3B] flex items-center gap-1"
        >
          <span aria-hidden="true">🏷️</span> {makingChargeOffer}
        </span>
        <span data-testid="pdp-tax-notice" className="italic">
          (Illustrative demo pricing · Simulated 3% GST calculation)
        </span>
      </div>

      {/* Mandatory Demonstration Disclosure Notice */}
      <div
        data-testid="pdp-pricing-disclosure"
        className="text-[11px] leading-relaxed text-[#64748B] bg-white/80 p-2 rounded border border-[#E2E8F0]"
      >
        <span className="font-semibold text-[#0F172A]">Pricing Disclosure:</span>{" "}
        Illustrative demonstration pricing and simulated GST calculation only. Not a live jewellery quotation, tax invoice, or billing calculation. No statutory tax compliance claimed.
      </div>
    </section>
  );
};
