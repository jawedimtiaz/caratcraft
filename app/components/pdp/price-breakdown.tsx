/**
 * Phase 6.4 PDP Transparent Price Breakdown Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type {
  PriceBreakupDetails,
  VariantPricingResult,
} from "~/types/product-detail";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface PriceBreakdownProps {
  breakup: PriceBreakupDetails | null;
  pricing?: VariantPricingResult;
  isOpen: boolean;
  onToggle: () => void;
}

export const PriceBreakdown: React.FC<PriceBreakdownProps> = ({
  breakup,
  pricing,
  isOpen,
  onToggle,
}) => {
  const hasSummaryPricing =
    pricing?.isPurchasable === true &&
    pricing.sellingPricePreGst !== null &&
    pricing.breakup === null;

  if (!breakup && !hasSummaryPricing) {
    return (
      <div
        data-testid="pdp-price-breakdown-container"
        className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-xs p-4 text-xs text-[#64748B]"
      >
        <p data-testid="price-breakdown-unavailable">
          {pricing?.unavailableReason ||
            "Price breakdown is unavailable for this configuration. Please select a supported configuration."}
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="pdp-price-breakdown-container"
      className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-xs"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="pdp-price-breakdown-content"
        data-testid="price-breakdown-accordion-toggle"
        className="w-full flex items-center justify-between p-4 bg-[#FAF8F5] text-left hover:bg-[#F5F2EB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
      >
        <div className="flex items-center gap-2">
          <span className="font-serif text-base font-bold text-[#0F172A]">
            {hasSummaryPricing ? "Demo Price & Tax Summary" : "Transparent Price Breakup"}
          </span>
          <span className="text-[11px] font-semibold text-[#064E3B] bg-[#064E3B]/10 px-2 py-0.5 rounded">
            {hasSummaryPricing ? "Pre-GST Price" : "100% Itemized"}
          </span>
        </div>
        <span className="text-sm text-[#B45309] font-mono">
          {isOpen ? "▲ Hide" : "▼ Show"}
        </span>
      </button>

      {isOpen && (
        <div
          id="pdp-price-breakdown-content"
          data-testid="pdp-price-breakdown-content"
          className="p-4 flex flex-col gap-3 text-xs"
        >
          {hasSummaryPricing && pricing ? (
            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
              <table className="w-full text-left" data-testid="price-breakdown-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2.5">Component</th>
                    <th className="p-2.5">Source / Note</th>
                    <th className="p-2.5 text-right">Value (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
                  <tr className="bg-[#FAF8F5] font-semibold">
                    <td className="p-2.5 text-[#0F172A]">Demo Selling Price (Pre-GST)</td>
                    <td className="p-2.5">Canonical price for this supported configuration</td>
                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
                      {formatCurrencyINR(pricing.sellingPricePreGst!)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
                    <td className="p-2.5">Illustrative demo tax applied on pre-GST price</td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(pricing.gstAmount ?? 0)}
                    </td>
                  </tr>
                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Estimated Total (Incl. 3% Demo GST)
                    </td>
                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
                      {formatCurrencyINR(pricing.totalWithGst ?? pricing.sellingPricePreGst!)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : breakup ? (
            <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
              <table className="w-full text-left" data-testid="price-breakdown-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2.5">Component</th>
                    <th className="p-2.5">Specification / Rate</th>
                    <th className="p-2.5 text-right">Value (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-[#475569]">
                  {/* 1. Metal */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Precious Metal</td>
                    <td className="p-2.5">
                      {breakup.netGoldWeight}g @ {formatCurrencyINR(breakup.goldRatePerGram)}/g ({breakup.purityPct}%)
                    </td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.metalValue)}
                    </td>
                  </tr>

                  {/* 2. Diamonds */}
                  {breakup.diamondValue > 0 && (
                    <tr>
                      <td className="p-2.5 font-medium text-[#0F172A]">Diamonds & Gems</td>
                      <td className="p-2.5">Precision cut & hand-set</td>
                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                        {formatCurrencyINR(breakup.diamondValue)}
                      </td>
                    </tr>
                  )}

                  {/* 3. Gemstones */}
                  {breakup.gemstoneValue > 0 && (
                    <tr>
                      <td className="p-2.5 font-medium text-[#0F172A]">Precious Gemstones</td>
                      <td className="p-2.5">Natural color stones</td>
                      <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                        {formatCurrencyINR(breakup.gemstoneValue)}
                      </td>
                    </tr>
                  )}

                  {/* 4. Making Charges */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">
                      Making Charges
                      <span className="block text-[10px] text-[#064E3B] font-semibold">
                        (Flat 50% Promotional Discount)
                      </span>
                    </td>
                    <td className="p-2.5">
                      <span className="line-through text-[#94A3B8]">
                        {formatCurrencyINR(breakup.makingChargesGross)}
                      </span>{" "}
                      → Net Fee
                    </td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.makingChargesNet)}
                    </td>
                  </tr>

                  {/* 5. Subtotal */}
                  <tr className="bg-[#FAF8F5] font-semibold">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Subtotal (Pre-tax)
                    </td>
                    <td className="p-2.5 text-right font-mono text-[#0F172A]">
                      {formatCurrencyINR(breakup.subtotal)}
                    </td>
                  </tr>

                  {/* 6. Simulated GST */}
                  <tr>
                    <td className="p-2.5 font-medium text-[#0F172A]">Simulated 3% GST</td>
                    <td className="p-2.5">Illustrative demo tax calculation (Not statutory billing)</td>
                    <td className="p-2.5 text-right font-mono font-medium text-[#0F172A]">
                      {formatCurrencyINR(breakup.gstAmount)}
                    </td>
                  </tr>

                  {/* 7. Total All-Inclusive Price */}
                  <tr className="bg-[#FEF3C7]/60 font-bold border-t-2 border-[#B45309]">
                    <td className="p-2.5 text-[#0F172A]" colSpan={2}>
                      Total Illustrative Selling Price
                    </td>
                    <td className="p-2.5 text-right font-mono text-sm text-[#064E3B]">
                      {formatCurrencyINR(breakup.totalPrice)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : null}

          {/* Mandatory Demonstration Disclosure Notice */}
          <div
            data-testid="price-breakdown-disclosure"
            className="text-[11px] leading-relaxed text-[#64748B] bg-[#FAF8F5] p-2.5 rounded border border-[#E2E8F0]"
          >
            <span className="font-semibold text-[#0F172A]">Transparency Note:</span>{" "}
            Illustrative demonstration pricing and simulated GST calculation only. Not a live jewellery quotation, tax invoice, or billing calculation. No claim of statutory tax compliance.
          </div>
        </div>
      )}
    </div>
  );
};
