import * as React from "react";
import { Link, useNavigate } from "react-router";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { CatalogueProduct, ProductCategory } from "~/types/catalogue";
import { CATEGORY_LABELS } from "~/utils/catalogue-filters";

const JEWELLERY_TYPES: { value: "" | ProductCategory; label: string }[] = [
  { value: "", label: "All Types" },
  { value: "rings", label: "Rings" },
  { value: "earrings", label: "Earrings" },
  { value: "necklaces", label: "Necklaces" },
  { value: "bracelets", label: "Bracelets" },
  { value: "bangles", label: "Bangles" },
  { value: "solitaires", label: "Solitaires" },
];

const QUICK_TYPE_CHIPS: { label: string; query: string; category?: ProductCategory }[] = [
  { label: "Solitaire Rings", query: "Solitaire", category: "solitaires" },
  { label: "Diamond Bands", query: "Noor", category: "rings" },
  { label: "Drop Earrings", query: "Earrings", category: "earrings" },
  { label: "Polki Chokers", query: "Choker", category: "necklaces" },
  { label: "22KT Bangles", query: "Bangles", category: "bangles" },
];

export function matchProductsByNameOrType(
  products: CatalogueProduct[],
  rawQuery: string,
  selectedType: "" | ProductCategory,
): CatalogueProduct[] {
  const normalizedQuery = rawQuery.trim().toLowerCase();

  return products.filter((product) => {
    if (selectedType && product.category !== selectedType) {
      return false;
    }

    if (!normalizedQuery) {
      return Boolean(selectedType);
    }

    const typeLabel = CATEGORY_LABELS[product.category]?.toLowerCase() ?? "";
    const searchableFields = [
      product.title,
      product.category,
      typeLabel,
      product.collection ?? "",
      product.metal,
      product.purity,
      product.gemstone ?? "",
      product.sku,
      product.description,
    ]
      .join(" ")
      .toLowerCase();

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return tokens.every((token) => searchableFields.includes(token));
  });
}

export interface HeaderSearchBarProps {
  className?: string;
  onResultClick?: () => void;
}

export const HeaderSearchBar: React.FC<HeaderSearchBarProps> = ({
  className = "",
  onResultClick,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState("");
  const [selectedType, setSelectedType] = React.useState<"" | ProductCategory>("");
  const [isOpen, setIsOpen] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const trimmedQuery = query.trim();
  const hasFilter = Boolean(trimmedQuery || selectedType);

  const matchedProducts = React.useMemo(() => {
    if (!hasFilter) return [];
    return matchProductsByNameOrType(
      SYNTHETIC_CATALOGUE_PRODUCTS,
      trimmedQuery,
      selectedType,
    );
  }, [hasFilter, trimmedQuery, selectedType]);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const buildCatalogueUrl = React.useCallback(
    (qText: string, typeVal: "" | ProductCategory) => {
      const basePath = typeVal ? `/catalogue/${typeVal}` : "/catalogue";
      const cleanQ = qText.trim();
      return cleanQ ? `${basePath}?q=${encodeURIComponent(cleanQ)}` : basePath;
    },
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasFilter) {
      inputRef.current?.focus();
      setIsOpen(true);
      return;
    }
    setIsOpen(false);
    onResultClick?.();
    navigate(buildCatalogueUrl(query, selectedType));
  };

  const handleClear = () => {
    setQuery("");
    setSelectedType("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      data-testid="header-search-bar"
      className={`relative ${className}`.trim()}
    >
      <form
        role="search"
        aria-label="Search jewelry by name or type"
        onSubmit={handleSubmit}
        data-testid="header-search-form"
        className="flex items-center w-full rounded-lg border border-neutral-300 bg-[#FAF8F5] focus-within:bg-white focus-within:border-[#064e3b] focus-within:ring-2 focus-within:ring-[#b45309]/40 transition-all overflow-hidden"
      >
        <label htmlFor="header-search-type" className="sr-only">
          Jewelry Type
        </label>
        <select
          id="header-search-type"
          value={selectedType}
          onChange={(e) => {
            const nextType = e.target.value as "" | ProductCategory;
            setSelectedType(nextType);
            setIsOpen(true);
          }}
          aria-label="Filter by jewelry type"
          data-testid="header-search-type-select"
          className="min-h-[44px] px-2.5 py-1.5 bg-neutral-100/90 border-r border-neutral-200 text-[11px] font-semibold text-neutral-700 focus:outline-none cursor-pointer shrink-0"
        >
          {JEWELLERY_TYPES.map((typeOpt) => (
            <option key={typeOpt.value || "all"} value={typeOpt.value}>
              {typeOpt.label}
            </option>
          ))}
        </select>

        <div className="relative flex-1 min-w-0">
          <label htmlFor="header-search-input" className="sr-only">
            Search jewelry by name or type
          </label>
          <input
            ref={inputRef}
            id="header-search-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search jewelry by name or type..."
            aria-expanded={isOpen}
            aria-controls="header-search-dropdown"
            data-testid="header-search-input"
            className="w-full min-h-[44px] pl-3 pr-7 py-1.5 bg-transparent text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          {hasFilter && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search query"
              data-testid="header-search-clear"
              className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-neutral-400 hover:text-neutral-700 cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        <button
          type="submit"
          aria-label="Submit jewelry search"
          data-testid="header-search-submit"
          className="inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-3 bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="hidden sm:inline">Find</span>
        </button>
      </form>

      {/* Instant Search Results & Quick Type Suggestions Dropdown */}
      {isOpen && (
        <div
          id="header-search-dropdown"
          role="region"
          aria-label="Header search results"
          data-testid="header-search-results"
          className="absolute left-0 right-0 lg:left-auto lg:right-0 lg:w-[420px] mt-1.5 rounded-xl bg-white border border-neutral-200 shadow-2xl overflow-hidden z-50 text-neutral-900"
        >
          {!hasFilter ? (
            <div className="p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Quick Search by Jewelry Type
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TYPE_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setQuery(chip.query);
                      if (chip.category) {
                        setSelectedType(chip.category);
                      }
                    }}
                    data-testid={`header-search-chip-${chip.query.toLowerCase()}`}
                    className="px-2.5 py-1.5 rounded-md bg-[#FAF8F5] hover:bg-emerald-50 border border-neutral-200 hover:border-[#064e3b] text-xs font-medium text-neutral-700 hover:text-[#064e3b] transition-colors cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="px-3.5 py-2 bg-[#FAF8F5] border-b border-neutral-200 flex items-center justify-between gap-2 text-xs">
                <span
                  data-testid="header-search-count"
                  className="font-semibold text-[#064e3b] tabular-nums"
                >
                  {matchedProducts.length}{" "}
                  {matchedProducts.length === 1 ? "piece" : "pieces"} found
                </span>
                <Link
                  to={buildCatalogueUrl(query, selectedType)}
                  onClick={() => {
                    setIsOpen(false);
                    onResultClick?.();
                  }}
                  data-testid="header-search-view-all"
                  className="font-semibold text-[#b45309] hover:text-[#064e3b] underline underline-offset-2 whitespace-nowrap"
                >
                  View all in Catalogue →
                </Link>
              </div>

              {matchedProducts.length === 0 ? (
                <div
                  data-testid="header-search-empty"
                  className="p-4 text-center text-xs text-neutral-500"
                >
                  No jewelry pieces matched &ldquo;{trimmedQuery || selectedType}&rdquo;. Try searching by name (e.g., &ldquo;Noor&rdquo;, &ldquo;Empress&rdquo;) or type (&ldquo;Rings&rdquo;, &ldquo;Earrings&rdquo;).
                </div>
              ) : (
                <ul className="divide-y divide-neutral-100 max-h-72 overflow-y-auto">
                  {matchedProducts.slice(0, 5).map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => {
                          setIsOpen(false);
                          onResultClick?.();
                        }}
                        data-testid={`header-search-item-${item.id}`}
                        className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#FAF8F5] transition-colors"
                      >
                        <img
                          src={item.images.primary}
                          alt={item.images.altText}
                          width={44}
                          height={44}
                          loading="lazy"
                          className="w-11 h-11 rounded-md object-cover bg-[#FAF8F5] border border-neutral-200 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-sm font-bold text-[#0f172a] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-neutral-500 truncate">
                            <span className="font-semibold text-[#b45309]">
                              {CATEGORY_LABELS[item.category]}
                            </span>{" "}
                            · {item.purity} {item.metal}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-bold text-[#064e3b] shrink-0">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HeaderSearchBar;
