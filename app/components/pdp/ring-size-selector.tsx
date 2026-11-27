/**
 * Phase 6.4 PDP Ring Size Selector & Validation Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { RingSizeOption } from "~/types/product-detail";
import { INDIAN_RING_SIZES } from "~/utils/product-pricing";

interface RingSizeSelectorProps {
  sizeOptions?: RingSizeOption[];
  selectedSize?: number;
  onSelectSize: (size: number) => void;
  onOpenGuide: () => void;
  hasValidationError?: boolean;
}

export const RingSizeSelector: React.FC<RingSizeSelectorProps> = ({
  sizeOptions = INDIAN_RING_SIZES,
  selectedSize,
  onSelectSize,
  onOpenGuide,
  hasValidationError = false,
}) => {
  const selectedOption = sizeOptions.find((s) => s.size === selectedSize);

  return (
    <div
      className={`flex flex-col gap-2.5 p-3.5 rounded-xl border transition-all ${
        hasValidationError
          ? "border-[#DC2626] bg-[#FEF2F2]/60 ring-2 ring-[#DC2626]/20"
          : "border-[#E2E8F0] bg-white"
      }`}
      data-testid="pdp-ring-size-selector"
    >
      {/* Header bar with Guide Trigger */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-[#0F172A] uppercase tracking-wider">
            Ring Size (Indian):
          </span>
          {selectedOption ? (
            <span
              className="font-medium text-[#B45309]"
              data-testid="selected-ring-size-label"
            >
              Size {selectedOption.size} ({selectedOption.circumferenceMm} mm circ. / {selectedOption.diameterMm} mm dia.)
            </span>
          ) : (
            <span className="text-[#DC2626] font-medium" data-testid="unselected-ring-size-prompt">
              Required
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenGuide}
          data-testid="ring-size-guide-trigger"
          className="text-xs font-semibold text-[#B45309] hover:text-[#92400E] underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-[#B45309] rounded px-1"
        >
          <span>📏</span> Size Guide / Learn How
        </button>
      </div>

      {/* Validation Alert when Add to Bag is clicked without size */}
      {hasValidationError && (
        <div
          role="alert"
          aria-live="assertive"
          data-testid="ring-size-validation-error"
          className="text-xs font-semibold text-[#DC2626] flex items-center gap-1.5"
        >
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          Please select your ring size to proceed.
        </div>
      )}

      {/* Sizing Grid (Sizes 5 to 25) */}
      <div
        role="radiogroup"
        aria-label="Select ring size"
        className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 max-h-48 overflow-y-auto pr-1"
      >
        {sizeOptions.map((opt) => {
          const isSelected = selectedSize === opt.size;
          return (
            <button
              key={opt.size}
              type="button"
              role="radio"
              aria-checked={isSelected}
              data-testid={`ring-size-pill-${opt.size}`}
              onClick={() => onSelectSize(opt.size)}
              className={`flex flex-col items-center justify-center p-1.5 rounded-lg border text-center transition-all min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                isSelected
                  ? "border-[#B45309] bg-[#FEF3C7] text-[#0F172A] font-bold shadow-xs ring-1 ring-[#B45309]"
                  : opt.inStock
                  ? "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#0F172A]"
                  : "border-[#E2E8F0] bg-[#FAF8F5] text-[#64748B]"
              }`}
            >
              <span className="text-xs font-bold">{opt.size}</span>
              <span className="text-[10px] text-[#64748B]">
                {opt.circumferenceMm}mm
              </span>
              <span
                className={`text-[8px] font-semibold tracking-tighter ${
                  opt.inStock ? "text-[#064E3B]" : "text-[#B45309]"
                }`}
              >
                {opt.inStock ? "Demo stock" : "Simulated order"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sizing Annotation Note */}
      <div className="flex items-center justify-between text-[11px] text-[#64748B] pt-1 border-t border-[#F1F5F9]">
        <span>Illustrative availability: Sizes 10–18 (Demo stock)</span>
        <span>Simulated made-to-order: 5–9, 19–25</span>
      </div>
    </div>
  );
};
