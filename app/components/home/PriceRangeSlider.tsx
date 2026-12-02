import * as React from "react";

export interface PriceBracket {
  key: string;
  label: string;
  min: number;
  max: number;
}

export interface PriceRangeSliderProps {
  minLimit?: number;
  maxLimit?: number;
  step?: number;
  currentMin: number;
  currentMax: number;
  onRangeChange: (min: number, max: number) => void;
  brackets?: PriceBracket[];
  selectedBrackets?: string[];
  onToggleBracket?: (key: string) => void;
  onReset: () => void;
  isFilterActive: boolean;
  itemCount: number;
  totalCount: number;
  onRefresh?: () => void;
  isFetching?: boolean;
  className?: string;
}

export const DEFAULT_PRICE_BRACKETS: PriceBracket[] = [
  { key: "under-75k", label: "Under ₹75,000", min: 0, max: 75000 },
  { key: "75k-125k", label: "₹75,000 – ₹1,25,000", min: 75000, max: 125000 },
  { key: "above-125k", label: "Above ₹1,25,000", min: 125000, max: Number.POSITIVE_INFINITY },
];

export const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  minLimit = 50000,
  maxLimit = 300000,
  step = 5000,
  currentMin,
  currentMax,
  onRangeChange,
  brackets = DEFAULT_PRICE_BRACKETS,
  selectedBrackets = [],
  onToggleBracket,
  onReset,
  isFilterActive,
  itemCount,
  totalCount,
  onRefresh,
  isFetching = false,
  className = "",
}) => {
  const minPercent = Math.min(
    Math.max(Math.round(((currentMin - minLimit) / (maxLimit - minLimit)) * 100), 0),
    100,
  );
  const maxPercent = Math.min(
    Math.max(Math.round(((currentMax - minLimit) / (maxLimit - minLimit)) * 100), 0),
    100,
  );

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    const validMin = Math.min(val, currentMax - step);
    onRangeChange(validMin, currentMax);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    const validMax = Math.max(val, currentMin + step);
    onRangeChange(currentMin, validMax);
  };

  const formattedRangeText = React.useMemo(() => {
    const isAtMin = currentMin <= minLimit;
    const isAtMax = currentMax >= maxLimit;

    if (isAtMin && isAtMax) {
      return "Any (₹3,00,000+)";
    }
    if (isAtMin) {
      return `Up to ₹${currentMax.toLocaleString("en-IN")}`;
    }
    if (isAtMax) {
      return `From ₹${currentMin.toLocaleString("en-IN")}+`;
    }
    return `₹${currentMin.toLocaleString("en-IN")} – ₹${currentMax.toLocaleString("en-IN")}`;
  }, [currentMin, currentMax, minLimit, maxLimit]);

  return (
    <div
      data-testid="featured-price-filter"
      aria-label="Filter featured products by price"
      className={`mb-8 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 shadow-2xs ${className}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        {/* Checkbox Price Tiers */}
        {brackets.length > 0 && onToggleBracket && (
          <fieldset className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
            <legend className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-1 sm:mb-0 sm:mr-1">
              Filter by Price:
            </legend>
            <div className="flex flex-wrap items-center gap-2.5">
              {brackets.map((bracket) => {
                const checked = selectedBrackets.includes(bracket.key);
                return (
                  <label
                    key={bracket.key}
                    data-testid={`price-checkbox-label-${bracket.key}`}
                    className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer select-none ${
                      checked
                        ? "border-[#064e3b] bg-emerald-50/70 text-[#064e3b] font-semibold"
                        : "border-neutral-200 bg-[#FAF8F5] text-neutral-700 hover:border-[#b45309]/60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBracket(bracket.key)}
                      data-testid={`price-checkbox-${bracket.key}`}
                      className="h-4 w-4 rounded border-neutral-300 text-[#064e3b] accent-[#064e3b] focus:ring-[#b45309] cursor-pointer"
                    />
                    <span className="font-mono tabular-nums">{bracket.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Dynamic Dual Range Slider & Real-time Readout */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-5 pt-3 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
          <div className="flex flex-col gap-1.5 min-w-[240px] sm:min-w-[280px]">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="featured-max-price-slider" className="text-neutral-600 font-medium">
                Max Budget:
              </label>
              <span
                data-testid="featured-price-slider-value"
                className="font-mono font-bold tabular-nums text-[#064e3b]"
              >
                {formattedRangeText}
              </span>
            </div>

            {/* Slider track with gradient fill */}
            <div className="relative w-full h-5 flex items-center">
              {/* Neutral background track */}
              <div className="absolute w-full h-2 rounded-full bg-neutral-200" />

              {/* Active filled track */}
              <div
                className="absolute h-2 rounded-full bg-gradient-to-r from-[#064e3b] via-[#047857] to-[#b45309]"
                style={{
                  left: `${minPercent}%`,
                  width: `${Math.max(maxPercent - minPercent, 2)}%`,
                }}
              />

              {/* Accessible Min Slider Input */}
              <input
                id="featured-min-price-slider"
                type="range"
                min={minLimit}
                max={maxLimit}
                step={step}
                value={currentMin}
                onChange={handleMinChange}
                aria-label="Minimum price range slider"
                data-testid="featured-price-slider-min"
                className="pointer-events-auto absolute w-full h-2 opacity-0 cursor-pointer z-10"
              />

              {/* Accessible Max Slider Input */}
              <input
                id="featured-max-price-slider"
                type="range"
                min={minLimit}
                max={maxLimit}
                step={step}
                value={currentMax}
                onChange={handleMaxChange}
                aria-label="Maximum price range slider"
                data-testid="featured-price-slider"
                className="pointer-events-auto absolute w-full h-2 accent-[#064e3b] cursor-pointer z-20"
              />
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
              <span>₹{(minLimit / 1000).toFixed(0)}k</span>
              <span>₹1,50,000</span>
              <span>₹{(maxLimit / 100000).toFixed(0)}L+</span>
            </div>
          </div>

          {/* Counts, Refresh and Reset actions */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span
              data-testid="featured-price-filter-count"
              className="text-[11px] font-mono tabular-nums text-neutral-500 whitespace-nowrap"
            >
              {isFetching ? "Fetching showcase..." : `Showing ${itemCount} of ${totalCount}`}
            </span>

            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                aria-label="Refresh featured products showcase"
                data-testid="btn-featured-refresh-skeleton"
                className="inline-flex items-center justify-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md border border-neutral-200 bg-[#FAF8F5] hover:border-[#064e3b] text-[11px] font-medium text-neutral-700 hover:text-[#064e3b] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">↻</span>
                <span>Refresh</span>
              </button>
            )}

            {isFilterActive && (
              <button
                type="button"
                onClick={onReset}
                data-testid="btn-reset-price-filter"
                className="inline-flex items-center justify-center min-h-[36px] px-2.5 py-1 rounded-md border border-neutral-300 bg-white hover:border-[#b45309] text-xs font-semibold text-[#b45309] hover:text-[#064e3b] transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceRangeSlider;
