import * as React from "react";
import { useSearchParams, useParams, Link } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { Modal } from "~/components/ui/modal";

import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type {
  CatalogueProduct,
  CatalogueFilterState,
  SortOptionKey,
  PriceBracket,
  MetalType,
  GoldPurity,
  OccasionType,
  GemstoneType,
  RingStyle,
  WeightRange,
  ProductCollection,
} from "~/types/catalogue";
import {
  filterProducts,
  sortProducts,
  buildFilterFacetGroups,
} from "~/utils/catalogue-filters";
import {
  parseUrlFilterState,
  serializeFilterStateToParams,
} from "~/utils/catalogue-url-state";

import { CatalogueHeader } from "~/components/catalogue/catalogue-header";
import { FilterSidebar } from "~/components/catalogue/filter-sidebar";
import { ActiveFilterChips } from "~/components/catalogue/active-filter-chips";
import { SortControl } from "~/components/catalogue/sort-control";
import { ProductGrid } from "~/components/catalogue/product-grid";
import { LoadMore } from "~/components/catalogue/load-more";
import { MobileFilterDrawer } from "~/components/catalogue/mobile-filter-drawer";
import { MobileSortSheet } from "~/components/catalogue/mobile-sort-sheet";
import { CatalogueEmptyState } from "~/components/catalogue/catalogue-empty-state";
import { QuickConfigModal } from "~/components/catalogue/quick-config-modal";

export function meta({ params }: { params?: { category?: string } }) {
  const cat = params?.category ? params.category.charAt(0).toUpperCase() + params.category.slice(1) : "Catalogue";
  return [
    { title: `Jawed Jewellers — ${cat} & Fine Handcrafted Jewellery` },
    {
      name: "description",
      content:
        "Explore our fine jewellery collection of solid gold, platinum, and brilliant diamond designs handcrafted by Jawed Jewellers.",
    },
  ];
}

const BATCH_SIZE = 20;

export default function CatalogueRoute() {
  const [searchParams, setSearchParams] = useSearchParams();
  const routeParams = useParams<{ category?: string }>();

  // Parse active state directly from URL
  const filterState = React.useMemo(() => {
    return parseUrlFilterState(searchParams, routeParams.category);
  }, [searchParams, routeParams.category]);

  // Pagination batching
  const [visibleCount, setVisibleCount] = React.useState<number>(BATCH_SIZE);

  // Mobile drawer states
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = React.useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = React.useState(false);

  // Quick Config modal product
  const [quickConfigProduct, setQuickConfigProduct] = React.useState<CatalogueProduct | null>(null);

  // Honest demonstration modal
  const [demoModalItem, setDemoModalItem] = React.useState<{
    product: CatalogueProduct;
    action: "wishlist" | "bag";
  } | null>(null);

  // Reset pagination whenever filters or sort changes
  React.useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [
    filterState.category,
    filterState.priceRanges,
    filterState.metals,
    filterState.purities,
    filterState.occasions,
    filterState.ringSizes,
    filterState.gemstones,
    filterState.styles,
    filterState.weightRanges,
    filterState.collections,
    filterState.readyToShipOnly,
    filterState.sort,
  ]);

  // Compute filtered and sorted products
  const filteredProducts = React.useMemo(() => {
    return filterProducts(SYNTHETIC_CATALOGUE_PRODUCTS, filterState);
  }, [filterState]);

  const sortedProducts = React.useMemo(() => {
    return sortProducts(filteredProducts, filterState.sort);
  }, [filteredProducts, filterState.sort]);

  const visibleProducts = React.useMemo(() => {
    return sortedProducts.slice(0, visibleCount);
  }, [sortedProducts, visibleCount]);

  // Facet groups with accurate design counts
  const facetGroups = React.useMemo(() => {
    return buildFilterFacetGroups(
      SYNTHETIC_CATALOGUE_PRODUCTS,
      filteredProducts,
      filterState
    );
  }, [filteredProducts, filterState]);

  // Helper to commit state changes to URL search params
  const updateUrlState = (nextState: CatalogueFilterState) => {
    // If route has path category, don't duplicate category in search params
    const includeCategoryParam = !routeParams.category;
    const newParams = serializeFilterStateToParams(nextState, includeCategoryParam);
    setSearchParams(newParams, { replace: false });
  };

  // Handlers for individual filter facet toggles
  const handleOptionToggle = (groupId: string, optionValue: string) => {
    const next: CatalogueFilterState = { ...filterState };

    switch (groupId) {
      case "price": {
        const val = optionValue as PriceBracket;
        next.priceRanges = next.priceRanges.includes(val)
          ? next.priceRanges.filter((x) => x !== val)
          : [...next.priceRanges, val];
        break;
      }
      case "metal": {
        const val = optionValue as MetalType;
        next.metals = next.metals.includes(val)
          ? next.metals.filter((x) => x !== val)
          : [...next.metals, val];
        break;
      }
      case "purity": {
        const val = optionValue as GoldPurity;
        next.purities = next.purities.includes(val)
          ? next.purities.filter((x) => x !== val)
          : [...next.purities, val];
        break;
      }
      case "occasion": {
        const val = optionValue as OccasionType;
        next.occasions = next.occasions.includes(val)
          ? next.occasions.filter((x) => x !== val)
          : [...next.occasions, val];
        break;
      }
      case "ringSize": {
        const val = parseInt(optionValue, 10);
        next.ringSizes = next.ringSizes.includes(val)
          ? next.ringSizes.filter((x) => x !== val)
          : [...next.ringSizes, val];
        break;
      }
      case "gemstone": {
        const val = optionValue as GemstoneType;
        next.gemstones = next.gemstones.includes(val)
          ? next.gemstones.filter((x) => x !== val)
          : [...next.gemstones, val];
        break;
      }
      case "style": {
        const val = optionValue as RingStyle;
        next.styles = next.styles.includes(val)
          ? next.styles.filter((x) => x !== val)
          : [...next.styles, val];
        break;
      }
      case "weight": {
        const val = optionValue as WeightRange;
        next.weightRanges = next.weightRanges.includes(val)
          ? next.weightRanges.filter((x) => x !== val)
          : [...next.weightRanges, val];
        break;
      }
      case "collection": {
        const val = optionValue as ProductCollection;
        next.collections = next.collections.includes(val)
          ? next.collections.filter((x) => x !== val)
          : [...next.collections, val];
        break;
      }
    }

    updateUrlState(next);
  };

  // Toggle ready to ship
  const handleToggleReadyToShip = () => {
    updateUrlState({
      ...filterState,
      readyToShipOnly: !filterState.readyToShipOnly,
    });
  };

  // Sort change handler
  const handleSortChange = (sortKey: SortOptionKey) => {
    updateUrlState({
      ...filterState,
      sort: sortKey,
    });
  };

  // Clear all filters handler
  const handleClearAll = () => {
    updateUrlState({
      ...filterState,
      priceRanges: [],
      metals: [],
      purities: [],
      occasions: [],
      ringSizes: [],
      gemstones: [],
      styles: [],
      weightRanges: [],
      collections: [],
      readyToShipOnly: false,
    });
  };

  // Individual chip dismissal handlers
  const handleRemovePriceRange = (range: string) => {
    updateUrlState({
      ...filterState,
      priceRanges: filterState.priceRanges.filter((r) => r !== range),
    });
  };

  const handleRemoveMetal = (metal: string) => {
    updateUrlState({
      ...filterState,
      metals: filterState.metals.filter((m) => m !== metal),
    });
  };

  const handleRemovePurity = (purity: string) => {
    updateUrlState({
      ...filterState,
      purities: filterState.purities.filter((p) => p !== purity),
    });
  };

  const handleRemoveOccasion = (occasion: string) => {
    updateUrlState({
      ...filterState,
      occasions: filterState.occasions.filter((o) => o !== occasion),
    });
  };

  const handleRemoveRingSize = (size: number) => {
    updateUrlState({
      ...filterState,
      ringSizes: filterState.ringSizes.filter((s) => s !== size),
    });
  };

  const handleRemoveGemstone = (gemstone: string) => {
    updateUrlState({
      ...filterState,
      gemstones: filterState.gemstones.filter((g) => g !== gemstone),
    });
  };

  const handleRemoveStyle = (style: string) => {
    updateUrlState({
      ...filterState,
      styles: filterState.styles.filter((s) => s !== style),
    });
  };

  const handleRemoveWeightRange = (weight: string) => {
    updateUrlState({
      ...filterState,
      weightRanges: filterState.weightRanges.filter((w) => w !== weight),
    });
  };

  const handleRemoveCollection = (collection: string) => {
    updateUrlState({
      ...filterState,
      collections: filterState.collections.filter((c) => c !== collection),
    });
  };

  const handleRemoveReadyToShip = () => {
    updateUrlState({
      ...filterState,
      readyToShipOnly: false,
    });
  };

  // Check if any non-category filters are active
  const hasActiveFilters =
    filterState.priceRanges.length > 0 ||
    filterState.metals.length > 0 ||
    filterState.purities.length > 0 ||
    filterState.occasions.length > 0 ||
    filterState.ringSizes.length > 0 ||
    filterState.gemstones.length > 0 ||
    filterState.styles.length > 0 ||
    filterState.weightRanges.length > 0 ||
    filterState.collections.length > 0 ||
    filterState.readyToShipOnly;

  const activeFilterCount =
    filterState.priceRanges.length +
    filterState.metals.length +
    filterState.purities.length +
    filterState.occasions.length +
    filterState.ringSizes.length +
    filterState.gemstones.length +
    filterState.styles.length +
    filterState.weightRanges.length +
    filterState.collections.length +
    (filterState.readyToShipOnly ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#0F172A] flex flex-col font-sans selection:bg-[#B45309]/20 selection:text-[#B45309]">
      <GlobalHeader />

      <main id="main-content" className="flex-1 pb-24 md:pb-16" data-testid="catalogue-page">
        <Container size="lg">
          {/* Header & Breadcrumb */}
          <CatalogueHeader
            category={filterState.category}
            totalDesigns={filteredProducts.length}
          />

          {/* Active Filter Chips */}
          <ActiveFilterChips
            filterState={filterState}
            onRemovePriceRange={handleRemovePriceRange}
            onRemoveMetal={handleRemoveMetal}
            onRemovePurity={handleRemovePurity}
            onRemoveOccasion={handleRemoveOccasion}
            onRemoveRingSize={handleRemoveRingSize}
            onRemoveGemstone={handleRemoveGemstone}
            onRemoveStyle={handleRemoveStyle}
            onRemoveWeightRange={handleRemoveWeightRange}
            onRemoveCollection={handleRemoveCollection}
            onRemoveReadyToShip={handleRemoveReadyToShip}
            onClearAll={handleClearAll}
          />

          {/* Master 2-Column Responsive Layout */}
          <div className="flex items-start gap-8">
            {/* Desktop Filter Sidebar */}
            <FilterSidebar
              groups={facetGroups}
              readyToShipOnly={filterState.readyToShipOnly}
              onToggleReadyToShip={handleToggleReadyToShip}
              onOptionToggle={handleOptionToggle}
              onClearAll={handleClearAll}
              hasActiveFilters={hasActiveFilters}
            />

            {/* Right Product Grid Column */}
            <div className="flex-1 min-w-0">
              {/* Top Controls Row (Sort Dropdown & Results Counter) */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F1F5F9]">
                <span className="text-xs text-[#64748B]">
                  Showing {visibleProducts.length} of {filteredProducts.length} designs
                </span>

                {/* Desktop Sort Control */}
                <div className="hidden md:block">
                  <SortControl
                    currentSort={filterState.sort}
                    onSortChange={handleSortChange}
                  />
                </div>
              </div>

              {/* Product Grid or Empty State */}
              {sortedProducts.length > 0 ? (
                <>
                  <ProductGrid
                    products={visibleProducts}
                    onWishlistClick={(prod) =>
                      setDemoModalItem({ product: prod, action: "wishlist" })
                    }
                    onQuickViewClick={(prod) =>
                      setQuickConfigProduct(prod)
                    }
                  />

                  {/* Load More Pagination */}
                  <LoadMore
                    currentlyShowing={visibleProducts.length}
                    totalDesigns={sortedProducts.length}
                    onLoadMore={() => setVisibleCount((prev) => prev + BATCH_SIZE)}
                  />
                </>
              ) : (
                <CatalogueEmptyState onResetFilters={handleClearAll} />
              )}
            </div>
          </div>
        </Container>
      </main>

      {/* Mobile Sticky Bottom Toolbar (visible on screens < md) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#CBD5E1] p-3 shadow-lg flex items-center gap-3"
        data-testid="mobile-action-bar"
      >
        <button
          type="button"
          onClick={() => setIsMobileSortOpen(true)}
          data-testid="mobile-sort-trigger"
          className="flex-1 min-h-[44px] flex items-center justify-center gap-2 rounded border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] shadow-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="16" y2="6" />
            <line x1="4" y1="12" x2="12" y2="12" />
            <line x1="4" y1="18" x2="8" y2="18" />
          </svg>
          <span>Sort</span>
        </button>

        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen(true)}
          data-testid="mobile-filter-trigger"
          className="flex-1 min-h-[44px] flex items-center justify-center gap-2 rounded bg-[#064E3B] text-xs font-semibold text-white shadow-sm"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <span>Filter {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}</span>
        </button>
      </div>

      {/* Mobile Modals */}
      <MobileFilterDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        groups={facetGroups}
        readyToShipOnly={filterState.readyToShipOnly}
        onToggleReadyToShip={handleToggleReadyToShip}
        onOptionToggle={handleOptionToggle}
        onClearAll={handleClearAll}
        matchingDesignCount={filteredProducts.length}
      />

      <MobileSortSheet
        isOpen={isMobileSortOpen}
        onClose={() => setIsMobileSortOpen(false)}
        currentSort={filterState.sort}
        onSelectSort={handleSortChange}
      />

      {/* Quick Config Modal */}
      <QuickConfigModal
        isOpen={quickConfigProduct !== null}
        onClose={() => setQuickConfigProduct(null)}
        product={quickConfigProduct}
      />

      {/* Honest Demonstration Modal (Wishlist) */}
      {demoModalItem && (
        <Modal
          isOpen={true}
          onClose={() => setDemoModalItem(null)}
          title={
            demoModalItem.action === "wishlist"
              ? "Wishlist Demonstration Notice"
              : "Shopping Bag Demonstration Notice"
          }
          description="Fictional Demonstration Feature"
          maxWidth="md"
        >
          <div className="space-y-4 text-xs text-[#475569]">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 font-medium">
              You selected <strong>{demoModalItem.product.title}</strong> (
              {demoModalItem.product.sku}) at{" "}
              <strong>₹{demoModalItem.product.price.toLocaleString("en-IN")}</strong>.
            </div>

            <p>
              In this demonstration environment, personal wishlist persistence and cart checkout
              are scheduled for <strong>Phase 6.5</strong>.
            </p>

            <p>
              To experience interactive pricing recalculation with live variant selection right now,
              explore our <strong>Noor Diamond Band Proof-of-Concept</strong>.
            </p>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDemoModalItem(null)}
                data-testid="close-demo-modal"
                className="min-h-[44px] px-4 rounded border border-[#CBD5E1] text-[#334155] hover:bg-neutral-50 font-medium"
              >
                Close Notice
              </button>
              <Link
                to="/poc/product"
                onClick={() => setDemoModalItem(null)}
                className="min-h-[44px] inline-flex items-center px-4 rounded bg-[#064E3B] text-white hover:bg-[#043327] font-medium"
              >
                Explore Noor POC &rarr;
              </Link>
            </div>
          </div>
        </Modal>
      )}

      <FooterFoundation />
    </div>
  );
}
