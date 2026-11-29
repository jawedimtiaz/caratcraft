import * as React from "react";
import { Link, useNavigate } from "react-router";
import { Container } from "~/components/layout/container";
import { Button } from "~/components/ui/button";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { filterProducts } from "~/utils/catalogue-filters";
import { DEFAULT_FILTER_STATE } from "~/utils/catalogue-url-state";
import { DEMO_SEARCH_SUGGESTIONS } from "./navigation-data";

export interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("");
  const [submittedQuery, setSubmittedQuery] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const descId = React.useId();

  // Escape key, focus trapping and focus restoration
  React.useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement as HTMLElement | null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(focusTimer);
      if (triggerRef.current && typeof triggerRef.current.focus === "function") {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const activeQuery = (submittedQuery || query).trim();
  const matchedProducts = React.useMemo(() => {
    if (!activeQuery) return [];
    return filterProducts(SYNTHETIC_CATALOGUE_PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      query: activeQuery,
    });
  }, [activeQuery]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSubmittedQuery(trimmed);
    onClose();
    navigate(`/catalogue?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setSubmittedQuery(suggestion);
  };

  const handleClear = () => {
    setQuery("");
    setSubmittedQuery(null);
    inputRef.current?.focus();
  };

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="w-full max-h-[90vh] overflow-y-auto bg-white border-b border-neutral-200 shadow-2xl py-6 focus:outline-hidden"
      >
        <Container size="md">
          {/* Header row */}
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#b45309]">
                Jawed Jewellers Catalogue Search
              </span>
              <h2
                id={titleId}
                className="text-lg font-serif font-bold text-[#0f172a]"
              >
                Search Jewellery Collections
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search overlay"
              data-testid="btn-close-search"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p id={descId} className="sr-only">
            Search for rings, earrings, necklaces, bracelets, and bridal collections across the Jawed Jewellers demonstration catalogue.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className="mt-6">
            <div className="relative flex items-center">
              <span className="absolute left-4 text-neutral-400 pointer-events-none" aria-hidden="true">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSubmittedQuery(null);
                }}
                placeholder="Search rings, diamonds, gold purity, or collection names..."
                aria-label="Search keywords"
                data-testid="input-search-field"
                className="w-full pl-12 pr-28 py-3.5 text-base text-[#0f172a] bg-neutral-50 border border-neutral-300 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#b45309] focus:border-transparent min-h-[48px]"
              />

              <div className="absolute right-2 flex items-center gap-1.5">
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search input"
                    data-testid="btn-clear-search"
                    className="cursor-pointer p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/60 rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  data-testid="btn-submit-search"
                  className="min-h-[44px] px-4"
                >
                  Search
                </Button>
              </div>
            </div>
          </form>

          {/* Live Matching Results */}
          {activeQuery && (
            <div
              role="status"
              data-testid="search-results-feedback"
              className="mt-6 p-4 rounded-xl bg-[#FAF8F5] border border-amber-200/80 text-xs text-[#0f172a] space-y-3 animate-in fade-in"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#b45309] block text-[10px]">
                    Catalogue Search Results
                  </span>
                  <p className="mt-0.5 text-sm font-medium">
                    {matchedProducts.length} matching{" "}
                    {matchedProducts.length === 1 ? "design" : "designs"} for{" "}
                    <span className="font-mono font-bold text-[#064e3b]">"{activeQuery}"</span>
                  </p>
                </div>
                <Link
                  to={`/catalogue?q=${encodeURIComponent(activeQuery)}`}
                  onClick={onClose}
                  data-testid="search-view-all-catalogue-link"
                  className="self-start sm:self-auto text-xs font-bold text-[#064e3b] hover:text-[#043628] inline-flex items-center gap-1 underline underline-offset-2 min-h-[44px]"
                >
                  View Results in Catalogue &rarr;
                </Link>
              </div>

              {matchedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-amber-200/60">
                  {matchedProducts.slice(0, 4).map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.slug}`}
                      onClick={onClose}
                      data-testid={`search-result-${prod.slug}`}
                      className="flex items-center gap-3 p-2.5 rounded-lg bg-white border border-neutral-200 hover:border-[#b45309] transition-colors"
                    >
                      <img
                        src={prod.images.primary}
                        alt={prod.images.altText}
                        className="w-12 h-12 rounded-md object-cover bg-[#FAF8F5] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-serif font-bold text-xs text-[#0f172a] truncate">
                          {prod.title}
                        </p>
                        <p className="text-[11px] text-neutral-500 truncate">
                          {prod.purity} {prod.metal}
                        </p>
                        <p className="text-xs font-mono font-bold text-[#064e3b]">
                          ₹{prod.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-neutral-600 pt-1">
                  No direct matches found. Try searching for "Noor", "Solitaire", "Jhumkas", "Choker", or browse the full catalogue.
                </p>
              )}
            </div>
          )}

          {/* Demonstration Suggestions */}
          <div className="mt-6 pt-4 border-t border-neutral-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
              Popular Jewellery Searches
            </h3>
            <div className="flex flex-wrap gap-2">
              {DEMO_SEARCH_SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  data-testid={`search-suggestion-${idx}`}
                  className="cursor-pointer text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 hover:text-[#064e3b] px-3 py-2 min-h-[44px] rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};
