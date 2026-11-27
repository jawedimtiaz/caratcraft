/**
 * Phase 6.4 PDP Metal Variant Selector
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { MetalType } from "~/types/catalogue";

interface MetalSelectorProps {
  supportedMetals: MetalType[];
  selectedMetal: MetalType;
  onSelectMetal: (metal: MetalType) => void;
  availableMetals?: MetalType[]; // Metals available given current other options
}

const METAL_SWATCH_COLORS: Record<MetalType, { bg: string; border: string }> = {
  "Yellow Gold": { bg: "#D97706", border: "#B45309" },
  "Rose Gold": { bg: "#F43F5E", border: "#BE123C" },
  "White Gold": { bg: "#94A3B8", border: "#64748B" },
  Platinum: { bg: "#E2E8F0", border: "#94A3B8" },
};

export const MetalSelector: React.FC<MetalSelectorProps> = ({
  supportedMetals,
  selectedMetal,
  onSelectMetal,
  availableMetals,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full" data-testid="pdp-metal-selector">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0F172A] uppercase tracking-wider">
          Metal Tone:
        </span>
        <span className="font-medium text-[#B45309]" data-testid="selected-metal-name">
          {selectedMetal}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Select metal tone"
        className="flex items-center gap-3 flex-wrap"
      >
        {supportedMetals.map((metal) => {
          const isSelected = selectedMetal === metal;
          const isAvailable = availableMetals ? availableMetals.includes(metal) : true;
          const swatch = METAL_SWATCH_COLORS[metal] || METAL_SWATCH_COLORS["Yellow Gold"];

          return (
            <button
              key={metal}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!isAvailable}
              aria-label={metal}
              data-testid={`metal-swatch-${metal.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => onSelectMetal(metal)}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                isSelected
                  ? "border-[#B45309] bg-[#FEF3C7]/40 ring-1 ring-[#B45309] text-[#0F172A] shadow-xs"
                  : isAvailable
                  ? "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#475569]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-40 cursor-not-allowed"
              }`}
            >
              {/* Circular Swatch Dot */}
              <span
                className="w-4 h-4 rounded-full border shadow-inner shrink-0"
                style={{ backgroundColor: swatch.bg, borderColor: swatch.border }}
                aria-hidden="true"
              />
              <span>{metal}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
