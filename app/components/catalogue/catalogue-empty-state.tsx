import * as React from "react";

interface CatalogueEmptyStateProps {
  onResetFilters: () => void;
}

export const CatalogueEmptyState: React.FC<CatalogueEmptyStateProps> = ({
  onResetFilters,
}) => {
  return (
    <div
      data-testid="catalogue-empty-state"
      className="py-16 px-4 text-center flex flex-col items-center justify-center max-w-md mx-auto"
    >
      <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] flex items-center justify-center mb-4 text-[#B45309]">
        <svg
          className="w-8 h-8 stroke-currentColor fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </div>

      <h3 className="font-serif text-2xl font-normal text-[#0F172A] mb-2">
        No designs match your selected filters
      </h3>
      <p className="text-xs sm:text-sm text-[#64748B] mb-6 leading-relaxed">
        We could not find any fine jewellery matching that exact combination of criteria. Try removing one or more filters to browse our wider showroom collection.
      </p>

      <button
        type="button"
        onClick={onResetFilters}
        data-testid="reset-filters-button"
        className="min-h-[44px] px-6 py-2.5 rounded bg-[#064E3B] text-white font-sans text-xs font-semibold uppercase tracking-wider hover:bg-[#043327] transition-colors focus:outline-none focus:ring-2 focus:ring-[#064E3B]"
      >
        Reset All Filters
      </button>
    </div>
  );
};
