import * as React from "react";
import type { CatalogueFilterState } from "~/types/catalogue";
import { PRICE_BRACKETS } from "~/utils/catalogue-filters";

interface ActiveFilterChipsProps {
  filterState: CatalogueFilterState;
  onRemovePriceRange: (range: string) => void;
  onRemoveMetal: (metal: string) => void;
  onRemovePurity: (purity: string) => void;
  onRemoveOccasion: (occasion: string) => void;
  onRemoveRingSize: (size: number) => void;
  onRemoveGemstone: (gemstone: string) => void;
  onRemoveStyle: (style: string) => void;
  onRemoveWeightRange: (weight: string) => void;
  onRemoveCollection: (collection: string) => void;
  onRemoveReadyToShip: () => void;
  onRemoveQuery?: () => void;
  onClearAll: () => void;
}

interface ChipItem {
  id: string;
  label: string;
  onRemove: () => void;
}

export const ActiveFilterChips: React.FC<ActiveFilterChipsProps> = ({
  filterState,
  onRemovePriceRange,
  onRemoveMetal,
  onRemovePurity,
  onRemoveOccasion,
  onRemoveRingSize,
  onRemoveGemstone,
  onRemoveStyle,
  onRemoveWeightRange,
  onRemoveCollection,
  onRemoveReadyToShip,
  onRemoveQuery,
  onClearAll,
}) => {
  const chips: ChipItem[] = [];

  if (filterState.query && onRemoveQuery) {
    chips.push({
      id: "search-query",
      label: `Search: "${filterState.query}"`,
      onRemove: onRemoveQuery,
    });
  }

  // Price ranges
  filterState.priceRanges.forEach((pr) => {
    const bracket = PRICE_BRACKETS.find((b) => b.value === pr);
    chips.push({
      id: `price-${pr}`,
      label: bracket ? bracket.label : pr,
      onRemove: () => onRemovePriceRange(pr),
    });
  });

  // Metals
  filterState.metals.forEach((m) => {
    chips.push({
      id: `metal-${m}`,
      label: m,
      onRemove: () => onRemoveMetal(m),
    });
  });

  // Purities
  filterState.purities.forEach((pu) => {
    chips.push({
      id: `purity-${pu}`,
      label: pu,
      onRemove: () => onRemovePurity(pu),
    });
  });

  // Occasions
  filterState.occasions.forEach((o) => {
    chips.push({
      id: `occasion-${o}`,
      label: o,
      onRemove: () => onRemoveOccasion(o),
    });
  });

  // Ring sizes
  filterState.ringSizes.forEach((s) => {
    chips.push({
      id: `ringSize-${s}`,
      label: `Size ${s}`,
      onRemove: () => onRemoveRingSize(s),
    });
  });

  // Gemstones
  filterState.gemstones.forEach((g) => {
    chips.push({
      id: `gemstone-${g}`,
      label: g === "None" ? "Plain Gold" : g,
      onRemove: () => onRemoveGemstone(g),
    });
  });

  // Styles
  filterState.styles.forEach((st) => {
    chips.push({
      id: `style-${st}`,
      label: st,
      onRemove: () => onRemoveStyle(st),
    });
  });

  // Weight ranges
  filterState.weightRanges.forEach((w) => {
    chips.push({
      id: `weight-${w}`,
      label: w,
      onRemove: () => onRemoveWeightRange(w),
    });
  });

  // Collections
  filterState.collections.forEach((c) => {
    chips.push({
      id: `collection-${c}`,
      label: `${c} Collection`,
      onRemove: () => onRemoveCollection(c),
    });
  });

  // Ready to Ship
  if (filterState.readyToShipOnly) {
    chips.push({
      id: "rts",
      label: "Ready to Ship",
      onRemove: onRemoveReadyToShip,
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      data-testid="active-filter-chips"
      className="flex flex-wrap items-center gap-2 py-3 border-b border-[#E2E8F0] mb-6"
      aria-label="Active Filters"
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mr-1">
        Active Filters:
      </span>
      {chips.map((chip) => (
        <span
          key={chip.id}
          data-testid={`filter-chip-${chip.id}`}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#064E3B]/10 text-[#064E3B] border border-[#064E3B]/20 transition-colors"
        >
          {chip.label}
          <button
            type="button"
            onClick={chip.onRemove}
            data-testid={`remove-chip-${chip.id}`}
            aria-label={`Remove filter: ${chip.label}`}
            className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#064E3B]/20 text-[#064E3B] focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        data-testid="clear-all-filters"
        className="text-xs font-semibold text-[#B45309] hover:text-[#92400E] underline ml-2 py-1 px-2 focus:outline-none focus:ring-2 focus:ring-[#B45309] rounded"
      >
        Clear All
      </button>
    </div>
  );
};
