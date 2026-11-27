/**
 * Phase 6.4 PDP Purity Variant Selector
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { GoldPurity } from "~/types/catalogue";

interface PuritySelectorProps {
  supportedPurities: GoldPurity[];
  selectedPurity: GoldPurity;
  onSelectPurity: (purity: GoldPurity) => void;
  availablePurities?: GoldPurity[];
}

const PURITY_DESCRIPTIONS: Record<GoldPurity, string> = {
  "14 KT": "58.3% Fine Gold",
  "18 KT": "75.0% Fine Gold",
  "22 KT": "91.6% Pure Gold",
};

export const PuritySelector: React.FC<PuritySelectorProps> = ({
  supportedPurities,
  selectedPurity,
  onSelectPurity,
  availablePurities,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full" data-testid="pdp-purity-selector">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0F172A] uppercase tracking-wider">
          Gold Purity:
        </span>
        <span className="font-medium text-[#B45309]" data-testid="selected-purity-name">
          {selectedPurity} ({PURITY_DESCRIPTIONS[selectedPurity] || ""})
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Select gold purity"
        className="flex items-center gap-2 flex-wrap"
      >
        {supportedPurities.map((purity) => {
          const isSelected = selectedPurity === purity;
          const isAvailable = availablePurities ? availablePurities.includes(purity) : true;

          return (
            <button
              key={purity}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!isAvailable}
              data-testid={`purity-option-${purity.toLowerCase().replace(/\s+/g, "")}`}
              onClick={() => onSelectPurity(purity)}
              className={`flex-1 min-w-[90px] min-h-[44px] flex flex-col items-center justify-center px-3 py-1.5 rounded-lg border text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                isSelected
                  ? "border-[#B45309] bg-[#FEF3C7]/40 ring-1 ring-[#B45309] text-[#0F172A] font-bold shadow-xs"
                  : isAvailable
                  ? "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#475569]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-40 cursor-not-allowed"
              }`}
            >
              <span>{purity}</span>
              <span className="text-[10px] text-[#64748B] font-normal">
                {purity === "14 KT" ? "58.3%" : purity === "18 KT" ? "75.0%" : "91.6%"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
