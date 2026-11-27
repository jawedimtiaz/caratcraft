import * as React from "react";

interface LoadMoreProps {
  currentlyShowing: number;
  totalDesigns: number;
  onLoadMore: () => void;
  isLoading?: boolean;
}

export const LoadMore: React.FC<LoadMoreProps> = ({
  currentlyShowing,
  totalDesigns,
  onLoadMore,
  isLoading = false,
}) => {
  if (totalDesigns === 0) return null;

  const hasMore = currentlyShowing < totalDesigns;
  const progressPercent = Math.min(100, Math.round((currentlyShowing / totalDesigns) * 100));

  return (
    <div
      data-testid="load-more-section"
      className="mt-12 mb-8 flex flex-col items-center justify-center text-center space-y-3"
    >
      {/* Progress counter text */}
      <p className="text-xs font-medium text-[#64748B] font-sans" data-testid="load-more-counter">
        Showing <span className="font-bold text-[#0F172A]">{currentlyShowing}</span> of{" "}
        <span className="font-bold text-[#0F172A]">{totalDesigns}</span> designs
      </p>

      {/* Visual progress bar */}
      <div className="w-48 h-1 bg-[#E2E8F0] rounded-full overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#064E3B] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Button or End of Results */}
      {hasMore ? (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={isLoading}
          data-testid="load-more-button"
          className="min-h-[44px] px-8 py-2.5 rounded font-sans text-xs font-semibold uppercase tracking-wider bg-white border border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0F172A] disabled:opacity-50"
        >
          {isLoading ? "Loading Designs..." : "Load More Designs"}
        </button>
      ) : (
        <p className="text-xs text-[#94A3B8] font-sans italic pt-2" data-testid="end-of-results">
          You have viewed all {totalDesigns} handcrafted designs
        </p>
      )}
    </div>
  );
};
