/**
 * Phase 6.4 PDP Diamond Quality Selector
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { DiamondQuality } from "~/types/product-detail";

interface DiamondQualitySelectorProps {
  supportedQualities: DiamondQuality[];
  selectedQuality: DiamondQuality;
  onSelectQuality: (quality: DiamondQuality) => void;
  availableQualities?: DiamondQuality[];
}

const QUALITY_INFO: Record<DiamondQuality, { title: string; desc: string }> = {
  "FG-SI": { title: "FG-SI", desc: "Fine White • Slightly Included" },
  "GH-VS": { title: "GH-VS", desc: "Near Colorless • Very Slightly Included" },
  VVS: { title: "VVS", desc: "Rare White • Very Very Slightly Included" },
  "VVS-EF": { title: "VVS-EF", desc: "Exceptional White • Very Very Slightly Included" },
};

export const DiamondQualitySelector: React.FC<DiamondQualitySelectorProps> = ({
  supportedQualities,
  selectedQuality,
  onSelectQuality,
  availableQualities,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full" data-testid="pdp-diamond-quality-selector">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0F172A] uppercase tracking-wider">
          Diamond Quality:
        </span>
        <span className="font-medium text-[#B45309]" data-testid="selected-diamond-quality-name">
          {selectedQuality} ({QUALITY_INFO[selectedQuality]?.desc || ""})
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Select diamond quality grade"
        className="flex items-center gap-2 flex-wrap"
      >
        {supportedQualities.map((quality) => {
          const isSelected = selectedQuality === quality;
          const isAvailable = availableQualities ? availableQualities.includes(quality) : true;
          const info = QUALITY_INFO[quality] || { title: quality, desc: "" };

          return (
            <button
              key={quality}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!isAvailable}
              data-testid={`diamond-quality-${quality.toLowerCase()}`}
              onClick={() => onSelectQuality(quality)}
              className={`flex-1 min-w-[100px] min-h-[44px] flex flex-col items-center justify-center px-3 py-1.5 rounded-lg border text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                isSelected
                  ? "border-[#B45309] bg-[#FEF3C7]/40 ring-1 ring-[#B45309] text-[#0F172A] font-bold shadow-xs"
                  : isAvailable
                  ? "border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-[#475569]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-40 cursor-not-allowed"
              }`}
            >
              <span>{quality}</span>
              <span className="text-[10px] text-[#64748B] font-normal truncate max-w-[120px]">
                {info.desc.split("•")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
