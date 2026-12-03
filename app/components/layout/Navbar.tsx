import * as React from "react";
import { Link, useNavigate } from "react-router";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { ProductCategory } from "~/types/catalogue";
import { CATEGORY_LABELS, filterProducts } from "~/utils/catalogue-filters";
import { DEFAULT_FILTER_STATE } from "~/utils/catalogue-url-state";
import { Container } from "./container";

export interface NavbarLink {
  id: string;
  label: string;
  to: string;
}

const DEFAULT_NAV_LINKS: NavbarLink[] = [
  { id: "home", label: "Home", to: "/" },
  { id: "collection", label: "Collection", to: "/catalogue" },
  { id: "contact", label: "Contact", to: "/business-hub" },
];

const CATEGORY_OPTIONS: { value: "" | ProductCategory; label: string }[] = [
  { value: "", label: "All Categories" },
  { value: "rings", label: CATEGORY_LABELS.rings },
  { value: "earrings", label: CATEGORY_LABELS.earrings },
  { value: "necklaces", label: CATEGORY_LABELS.necklaces },
  { value: "bracelets", label: CATEGORY_LABELS.bracelets },
  { value: "solitaires", label: CATEGORY_LABELS.solitaires },
  { value: "bangles", label: CATEGORY_LABELS.bangles },
];

export interface NavbarProps {
  links?: NavbarLink[];
}

export const Navbar: React.FC<NavbarProps> = ({ links = DEFAULT_NAV_LINKS }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"" | ProductCategory>("");
  const [isResultsOpen, setIsResultsOpen] = React.useState(false);

  const searchContainerRef = React.useRef<HTMLDivElement | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  const trimmedQuery = searchQuery.trim();
  const hasActiveFilter = Boolean(trimmedQuery || selectedCategory);

  const filteredProducts = React.useMemo(() => {
    if (!hasActiveFilter) return [];
    return filterProducts(SYNTHETIC_CATALOGUE_PRODUCTS, {
      ...DEFAULT_FILTER_STATE,
      query: trimmedQuery,
      category: selectedCategory || undefined,
    });
  }, [hasActiveFilter, trimmedQuery, selectedCategory]);

  // Close live search popover on outside click or Escape
  React.useEffect(() => {
    if (!isResultsOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsResultsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsResultsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isResultsOpen]);

  const buildCatalogueDestination = (
    queryText: string,
    categoryValue: "" | ProductCategory,
  ) => {
    const base = categoryValue ? `/catalogue/${categoryValue}` : "/catalogue";
    const trimmed = queryText.trim();
    return trimmed ? `${base}?q=${encodeURIComponent(trimmed)}` : base;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!hasActiveFilter) {
      searchInputRef.current?.focus();
      return;
    }
    setIsResultsOpen(false);
    navigate(buildCatalogueDestination(searchQuery, selectedCategory));
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setIsResultsOpen(false);
    searchInputRef.current?.focus();
  };

  return (
    <nav
      aria-label="Storefront Quick Links"
      data-testid="layout-navbar"
      className="relative z-20 bg-[#062019] text-neutral-100 border-b border-white/10 font-sans"
    >
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 py-2 md:py-1.5">
          {/* Primary Navigation Links */}
          <div className="flex items-center justify-center md:justify-start gap-6 sm:gap-8">
            <span className="hidden lg:inline font-serif text-sm tracking-wide text-amber-200/90 whitespace-nowrap shrink-0">
              Jawed Jewellers Atelier
            </span>

            <ul className="flex items-center justify-center gap-6 sm:gap-7">
              {links.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    data-testid={`navbar-link-${item.id}`}
                    className="inline-flex items-center min-h-[44px] text-xs font-medium tracking-wide text-neutral-100 hover:text-amber-300 underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xs px-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Product Search & Category Filter */}
          <div ref={searchContainerRef} className="relative w-full md:w-auto">
            <form
              role="search"
              aria-label="Filter jewellery by name or category"
              onSubmit={handleSubmit}
              data-testid="navbar-search-form"
              className="flex items-center gap-1.5 w-full md:w-auto"
            >
              <label htmlFor="navbar-category-select" className="sr-only">
                Filter by category
              </label>
              <select
                id="navbar-category-select"
                value={selectedCategory}
                onChange={(e) => {
                  const val = e.target.value as "" | ProductCategory;
                  setSelectedCategory(val);
                  setIsResultsOpen(Boolean(val || searchQuery.trim()));
                }}
                aria-label="Filter products by category"
                data-testid="navbar-category-select"
                className="min-h-[44px] max-w-[104px] sm:max-w-[132px] px-2 rounded-md bg-[#0A2E24] border border-white/20 text-xs text-neutral-100 focus:outline-none focus:ring-2 focus:ring-amber-300 shrink-0 cursor-pointer"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value || "all"} value={opt.value} className="bg-[#062019] text-white">
                    {opt.label}
                  </option>
                ))}
              </select>

              <label htmlFor="navbar-product-search" className="sr-only">
                Search products by name or category
              </label>
              <div className="relative flex-1 min-w-0 md:w-52 lg:w-64">
                <input
                  ref={searchInputRef}
                  id="navbar-product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setSearchQuery(nextVal);
                    setIsResultsOpen(Boolean(nextVal.trim() || selectedCategory));
                  }}
                  onFocus={() => {
                    if (hasActiveFilter) {
                      setIsResultsOpen(true);
                    }
                  }}
                  placeholder="Search name or category..."
                  aria-expanded={isResultsOpen && hasActiveFilter}
                  aria-controls="navbar-search-results"
                  data-testid="navbar-search-input"
                  className="w-full min-h-[44px] pl-3 pr-7 rounded-md bg-[#0A2E24] border border-white/20 text-xs text-white placeholder:text-neutral-300/80 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear product filter"
                    data-testid="navbar-search-clear"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-neutral-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-amber-300 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              <button
                type="submit"
                data-testid="navbar-search-submit"
                className="min-h-[44px] min-w-[44px] px-3 sm:px-3.5 rounded-md bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Live Filtered Product Results Dropdown */}
            {isResultsOpen && hasActiveFilter && (
              <div
                id="navbar-search-results"
                role="region"
                aria-label="Filtered jewellery results"
                data-testid="navbar-search-results"
                className="absolute left-0 right-0 md:left-auto md:right-0 md:w-[420px] mt-2 rounded-xl bg-white text-[#0F172A] border border-[#E2E8F0] shadow-2xl overflow-hidden z-40"
              >
                <div className="px-4 py-2.5 bg-[#FAF8F5] border-b border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#064E3B] tabular-nums">
                    {filteredProducts.length} {filteredProducts.length === 1 ? "design" : "designs"} matched
                  </span>
                  <Link
                    to={buildCatalogueDestination(searchQuery, selectedCategory)}
                    onClick={() => setIsResultsOpen(false)}
                    data-testid="navbar-search-view-all"
                    className="font-semibold text-[#B45309] hover:text-[#92400E] underline underline-offset-2 whitespace-nowrap"
                  >
                    View all in Catalogue →
                  </Link>
                </div>

                {filteredProducts.length === 0 ? (
                  <div
                    data-testid="navbar-search-empty"
                    className="p-5 text-center text-xs text-[#64748B]"
                  >
                    No jewellery pieces matched your filter. Try another name or category.
                  </div>
                ) : (
                  <ul className="divide-y divide-[#F1F5F9] max-h-80 overflow-y-auto">
                    {filteredProducts.slice(0, 6).map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setIsResultsOpen(false)}
                          data-testid={`navbar-result-${product.id}`}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#FAF8F5] transition-colors"
                        >
                          <img
                            src={product.images.primary}
                            alt={product.images.altText}
                            width={48}
                            height={48}
                            loading="lazy"
                            decoding="async"
                            className="w-12 h-12 rounded-md object-cover bg-[#FAF8F5] border border-[#E2E8F0] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-sm font-semibold text-[#0F172A] truncate">
                              {product.title}
                            </p>
                            <p className="text-[11px] text-[#64748B] capitalize truncate">
                              {CATEGORY_LABELS[product.category]} · {product.purity} {product.metal}
                            </p>
                          </div>
                          <span className="font-mono tabular-nums text-xs font-semibold text-[#064E3B] shrink-0">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
