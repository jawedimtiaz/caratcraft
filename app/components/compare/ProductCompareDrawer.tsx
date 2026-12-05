import * as React from "react";
import { Link } from "react-router";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { useCompare } from "~/context/compare-context";
import { useWishlist } from "~/context/wishlist-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { resolveDefaultProductConfiguration } from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";

interface SpecRowDefinition {
  id: string;
  label: string;
  getComparableValue: (p: CatalogueProduct) => string;
  renderCell: (p: CatalogueProduct) => React.ReactNode;
}

const SPECIFICATION_ROWS: SpecRowDefinition[] = [
  {
    id: "price",
    label: "Price & Savings",
    getComparableValue: (p) => {
      const resolution = resolveDefaultProductConfiguration(p);
      const pricing = resolution.pricing;
      return resolution.isPurchasable && pricing?.sellingPricePreGst !== null && pricing
        ? `${pricing.sellingPricePreGst}-${pricing.retailPrice ?? "no-mrp"}`
        : "price-unavailable";
    },
    renderCell: (p) => {
      const resolution = resolveDefaultProductConfiguration(p);
      const pricing = resolution.pricing;
      const sellingPrice = resolution.isPurchasable ? pricing?.sellingPricePreGst ?? null : null;
      const retailPrice = resolution.isPurchasable ? pricing?.retailPrice ?? null : null;
      return (
        <div className="space-y-1 font-mono tabular-nums">
          {sellingPrice === null ? (
            <div className="text-sm font-semibold text-neutral-500">Price unavailable</div>
          ) : (
            <>
              <div className="text-base font-bold text-[#064e3b]">
                ₹{sellingPrice.toLocaleString("en-IN")}
              </div>
              {retailPrice !== null && retailPrice > sellingPrice && (
                <div className="text-xs text-neutral-400 line-through">
                  MRP ₹{retailPrice.toLocaleString("en-IN")}
                </div>
              )}
            </>
          )}
        </div>
      );
    },
  },
  {
    id: "category",
    label: "Jewellery Type",
    getComparableValue: (p) => p.category,
    renderCell: (p) => (
      <span className="capitalize font-medium text-[#0f172a]">
        {p.category}
      </span>
    ),
  },
  {
    id: "metal-purity",
    label: "Metal & Gold Purity",
    getComparableValue: (p) => `${p.purity} ${p.metal}`,
    renderCell: (p) => (
      <div>
        <div className="font-semibold text-[#0f172a]">{p.metal}</div>
        <div className="text-xs text-neutral-600 mt-0.5">
          BIS Hallmarked {p.purity}
        </div>
      </div>
    ),
  },
  {
    id: "weight",
    label: "Gross Weight",
    getComparableValue: (p) => `${p.weightGrams.toFixed(2)}`,
    renderCell: (p) => (
      <div className="font-mono tabular-nums">
        <span className="font-semibold text-[#0f172a]">
          {p.weightGrams.toFixed(1)} g
        </span>
        <span className="text-xs text-neutral-500 ml-1.5">
          ({p.weightRange})
        </span>
      </div>
    ),
  },
  {
    id: "gemstone",
    label: "Diamond / Gemstone",
    getComparableValue: (p) =>
      `${p.diamondSpec ?? ""}-${p.gemstone ?? "Fine Gold"}`,
    renderCell: (p) => (
      <div>
        <div className="font-medium text-[#0f172a]">
          {p.diamondSpec
            ? `${p.diamondSpec} Certified Diamond`
            : p.gemstone && p.gemstone !== "None"
              ? p.gemstone
              : "Pure Handcrafted Gold"}
        </div>
        {p.gemstone && p.gemstone !== "None" && p.diamondSpec && (
          <div className="text-xs text-neutral-500 mt-0.5">
            Primary Stone: {p.gemstone}
          </div>
        )}
      </div>
    ),
  },
  {
    id: "collection",
    label: "Atelier Collection & Style",
    getComparableValue: (p) => `${p.collection ?? ""}-${p.style ?? ""}`,
    renderCell: (p) => (
      <div>
        <div className="font-semibold text-[#064e3b]">
          {p.collection ? `${p.collection} Collection` : "Signature Atelier"}
        </div>
        {p.style && (
          <div className="text-xs text-neutral-600 mt-0.5">
            Setting Style: {p.style}
          </div>
        )}
      </div>
    ),
  },
  {
    id: "occasion",
    label: "Recommended Occasion",
    getComparableValue: (p) => p.occasion ?? "Fine Jewellery",
    renderCell: (p) => (
      <span className="text-neutral-800">
        {p.occasion ?? "Versatile Fine Wear"}
      </span>
    ),
  },
  {
    id: "rating",
    label: "Client Rating",
    getComparableValue: (p) => `${p.rating.toFixed(1)}`,
    renderCell: (p) => (
      <div className="font-mono tabular-nums flex items-center gap-1.5">
        <span className="font-bold text-[#064e3b]">
          ★ {p.rating.toFixed(1)}
        </span>
        <span className="text-xs font-sans text-neutral-500">
          ({p.reviewCount} reviews)
        </span>
      </div>
    ),
  },
  {
    id: "dispatch",
    label: "Dispatch & Availability",
    getComparableValue: (p) => `${p.readyToShip}-${p.deliveryDays}`,
    renderCell: (p) => (
      <div>
        <div
          className={`font-semibold ${
            p.readyToShip ? "text-[#064e3b]" : "text-[#b45309]"
          }`}
        >
          {p.readyToShip
            ? `Express ${p.deliveryDays}-Day Insured Dispatch`
            : `Made-to-Order (${p.deliveryDays} Days)`}
        </div>
        <div className="text-[11px] text-neutral-500 mt-0.5">
          {p.inStock ? "In Vault Stock · Insured Transit" : "Atelier Queue"}
        </div>
      </div>
    ),
  },
  {
    id: "sku",
    label: "SKU & Certification",
    getComparableValue: (p) => p.sku,
    renderCell: (p) => (
      <div className="space-y-0.5">
        <div className="font-mono text-xs font-semibold text-neutral-800">
          {p.sku}
        </div>
        <div className="text-[11px] text-neutral-500">
          BIS 6-Digit HUID + IGI/GIA Dossier
        </div>
      </div>
    ),
  },
];

export const ProductCompareDrawer: React.FC = () => {
  const {
    compareItems,
    compareCount,
    maxCompareItems,
    isCompareModalOpen,
    lastLimitNotice,
    addToCompare,
    removeFromCompare,
    clearCompare,
    openCompareModal,
    closeCompareModal,
    dismissLimitNotice,
  } = useCompare();

  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [highlightDifferences, setHighlightDifferences] = React.useState(false);
  const [addedToBagMap, setAddedToBagMap] = React.useState<
    Record<string, boolean>
  >({});
  const [failedImages, setFailedImages] = React.useState<
    Record<string, boolean>
  >({});

  // Close modal on Escape key
  React.useEffect(() => {
    if (!isCompareModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCompareModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCompareModalOpen, closeCompareModal]);

  const suggestedCompanionProduct = React.useMemo(() => {
    const selectedIds = new Set(compareItems.map((i) => i.id));
    const preferredCategory = compareItems[0]?.category;
    return (
      SYNTHETIC_CATALOGUE_PRODUCTS.find(
        (p) =>
          p.inStock &&
          !selectedIds.has(p.id) &&
          (preferredCategory ? p.category === preferredCategory : true),
      ) ??
      SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => !selectedIds.has(p.id)) ??
      null
    );
  }, [compareItems]);

  const handleAddToCartFromCompare = (product: CatalogueProduct) => {
    const resolvedDefault = resolveDefaultProductConfiguration(product);
    if (!resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
      return;
    }
    const res = addToCart(product, resolvedDefault.configuration, 1);
    if (res.success) {
      setAddedToBagMap((prev) => ({ ...prev, [product.id]: true }));
      openMiniCart();
      window.setTimeout(() => {
        setAddedToBagMap((prev) => ({ ...prev, [product.id]: false }));
      }, 1800);
    }
  };

  if (compareCount === 0 && !isCompareModalOpen && !lastLimitNotice) {
    return null;
  }

  return (
    <>
      {/* Floating Bottom Comparison Bar */}
      {compareCount > 0 && (
        <aside
          aria-label="Selected products for comparison"
          data-testid="compare-floating-bar"
          className="fixed bottom-16 md:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl rounded-2xl bg-[#0f172a] text-white border border-neutral-700/80 shadow-2xl px-4 py-3 font-sans"
        >
          {lastLimitNotice && (
            <div
              role="alert"
              data-testid="compare-limit-alert"
              className="mb-2.5 flex items-center justify-between gap-2 rounded-lg bg-amber-950/90 border border-amber-500/40 px-3 py-1.5 text-xs text-amber-200"
            >
              <span>{lastLimitNotice}</span>
              <button
                type="button"
                onClick={dismissLimitNotice}
                aria-label="Dismiss comparison limit notice"
                className="text-amber-300 hover:text-white font-bold px-1.5 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Left: Selected Product Chips */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:pb-0">
              <div className="shrink-0 pr-1">
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold block">
                  Compare Tray
                </span>
                <span
                  data-testid="compare-tray-count"
                  className="text-xs font-mono tabular-nums text-neutral-300"
                >
                  {compareCount} of {maxCompareItems} selected
                </span>
              </div>

              {compareItems.map((item) => (
                <div
                  key={item.id}
                  data-testid={`compare-tray-item-${item.id}`}
                  className="flex items-center gap-2 rounded-xl bg-neutral-800/90 border border-neutral-700 pl-1.5 pr-2 py-1 shrink-0"
                >
                  {failedImages[item.id] ? (
                    <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-700 flex items-center justify-center text-[10px] font-serif font-bold text-amber-300 shrink-0">
                      JJ
                    </div>
                  ) : (
                    <img
                      src={item.images.primary}
                      alt={item.images.altText || item.title}
                      width={32}
                      height={32}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="w-8 h-8 rounded-lg object-cover bg-white shrink-0"
                    />
                  )}
                  <div className="max-w-[115px] min-w-0">
                    <p className="text-xs font-medium text-white truncate">
                      {item.title}
                    </p>
                    <p
                      data-testid={`compare-tray-price-${item.id}`}
                      className="text-[10px] font-mono tabular-nums text-amber-300"
                    >
                      {(() => {
                        const resolution = resolveDefaultProductConfiguration(item);
                        const price = resolution.pricing?.sellingPricePreGst;
                        return resolution.isPurchasable && price !== null && price !== undefined
                          ? `₹${price.toLocaleString("en-IN")}`
                          : "Price unavailable";
                      })()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCompare(item.id)}
                    aria-label={`Remove ${item.title} from comparison`}
                    data-testid={`compare-tray-remove-${item.id}`}
                    className="w-6 h-6 rounded-full hover:bg-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}

              {/* Quick Companion Suggestion when fewer than max items are selected */}
              {compareCount < maxCompareItems && suggestedCompanionProduct && (
                <button
                  type="button"
                  onClick={() => addToCompare(suggestedCompanionProduct)}
                  data-testid="compare-add-suggested-btn"
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-dashed border-neutral-600 hover:border-amber-400 text-neutral-300 hover:text-amber-300 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  + Add Similar Piece
                </button>
              )}
            </div>

            {/* Right: Compare & Clear Actions */}
            <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                data-testid="compare-clear-all"
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-700 hover:border-neutral-500 text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={openCompareModal}
                data-testid="compare-open-modal-btn"
                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#b45309] hover:bg-[#92400e] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm cursor-pointer"
              >
                Compare Now ({compareCount})
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Side-by-Side Comparison Table Modal */}
      {isCompareModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          data-testid="compare-modal"
          className="fixed inset-0 z-[45] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeCompareModal();
            }
          }}
        >
          <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-neutral-200 shadow-2xl overflow-hidden font-sans">
            {/* Modal Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 bg-[#FAF8F5] border-b border-neutral-200">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309]">
                  Side-by-Side Jewellery Dossier
                </p>
                <h2
                  id="compare-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-[#064e3b]"
                >
                  Compare Jewellery Specifications ({compareCount}{" "}
                  {compareCount === 1 ? "Piece" : "Pieces"})
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {compareCount > 1 && (
                  <label className="inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-medium text-neutral-800 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={highlightDifferences}
                      onChange={(e) =>
                        setHighlightDifferences(e.target.checked)
                      }
                      data-testid="compare-highlight-differences"
                      className="h-4 w-4 rounded border-neutral-300 text-[#064e3b] accent-[#064e3b] cursor-pointer"
                    />
                    <span>Highlight Differences</span>
                  </label>
                )}

                {compareCount < maxCompareItems &&
                  suggestedCompanionProduct && (
                    <button
                      type="button"
                      onClick={() => addToCompare(suggestedCompanionProduct)}
                      data-testid="compare-modal-add-suggested"
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-xs font-semibold text-[#064e3b] transition-colors cursor-pointer"
                    >
                      + Add {suggestedCompanionProduct.title}
                    </button>
                  )}

                {compareCount > 0 && (
                  <button
                    type="button"
                    onClick={clearCompare}
                    data-testid="compare-modal-clear-all"
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-rose-600 text-xs font-medium text-neutral-700 hover:text-rose-700 transition-colors cursor-pointer"
                  >
                    Clear All
                  </button>
                )}

                <button
                  type="button"
                  onClick={closeCompareModal}
                  aria-label="Close comparison table"
                  data-testid="compare-modal-close"
                  className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Modal Body: Side-by-Side Comparison Table */}
            <div className="flex-1 overflow-auto p-3 sm:p-6">
              {compareCount === 0 ? (
                <div
                  data-testid="compare-empty-state"
                  className="py-12 text-center"
                >
                  <p className="font-serif text-lg font-bold text-[#0f172a]">
                    No jewellery items selected for comparison
                  </p>
                  <p className="text-xs text-neutral-600 mt-1">
                    Click the &ldquo;Compare&rdquo; button on any product card
                    to inspect specifications side by side.
                  </p>
                </div>
              ) : (
                <div
                  data-testid="compare-table-scroll-container"
                  className="overflow-x-auto rounded-xl border border-neutral-200"
                >
                  <table
                    data-testid="compare-specs-table"
                    className="w-full text-left border-collapse min-w-full sm:min-w-[640px]"
                  >
                    <thead>
                      <tr className="border-b border-neutral-200 bg-[#FAF8F5] align-top">
                        <th
                          scope="col"
                          className="p-2.5 sm:p-4 w-[112px] min-w-[112px] sm:w-[210px] sm:min-w-[210px] text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-500 bg-[#FAF8F5] sm:sticky sm:left-0 sm:z-10 border-r border-neutral-200"
                        >
                          Specification
                          <p className="mt-1.5 text-[11px] font-normal normal-case text-neutral-500">
                            Comparing {compareCount} of {maxCompareItems} maximum
                            creations.
                          </p>
                        </th>

                        {compareItems.map((product) => {
                          const isAdded = Boolean(addedToBagMap[product.id]);
                          const saved = isWishlisted(product.id);

                          return (
                            <th
                              key={product.id}
                              scope="col"
                              data-testid={`compare-col-header-${product.id}`}
                              className="p-3 sm:p-4 min-w-[190px] sm:min-w-[210px] max-w-[260px] border-r last:border-r-0 border-neutral-200 bg-white align-top font-normal"
                            >
                              <div className="relative">
                                <button
                                  type="button"
                                  onClick={() => removeFromCompare(product.id)}
                                  aria-label={`Remove ${product.title} from comparison table`}
                                  data-testid={`compare-table-remove-${product.id}`}
                                  className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/95 hover:bg-rose-50 border border-neutral-200 text-neutral-500 hover:text-rose-700 flex items-center justify-center text-xs shadow-2xs transition-colors cursor-pointer"
                                >
                                  ✕
                                </button>

                                <Link
                                  to={`/product/${product.slug}`}
                                  onClick={closeCompareModal}
                                  className="block w-32 h-32 mx-auto rounded-xl overflow-hidden bg-[#FAF8F5] border border-neutral-200"
                                >
                                  {failedImages[product.id] ? (
                                    <div className="w-full h-full flex items-center justify-center font-serif font-bold text-sm text-[#064e3b]">
                                      {product.title}
                                    </div>
                                  ) : (
                                    <img
                                      src={product.images.primary}
                                      alt={
                                        product.images.altText || product.title
                                      }
                                      width={128}
                                      height={128}
                                      data-testid={`compare-item-image-${product.id}`}
                                      onError={() =>
                                        setFailedImages((prev) => ({
                                          ...prev,
                                          [product.id]: true,
                                        }))
                                      }
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </Link>
                              </div>

                              <div className="mt-3 text-center">
                                <Link
                                  to={`/product/${product.slug}`}
                                  onClick={closeCompareModal}
                                  data-testid={`compare-item-title-${product.id}`}
                                  className="font-serif text-base font-bold text-[#0f172a] hover:text-[#064e3b] hover:underline line-clamp-2"
                                >
                                  {product.title}
                                </Link>

                                <div className="mt-3 flex items-center justify-center gap-2">
                                  {(() => {
                                    const isPurchasable =
                                      resolveDefaultProductConfiguration(product).isPurchasable;
                                    return (
                                      <button
                                        type="button"
                                        disabled={!isPurchasable}
                                        onClick={() =>
                                          handleAddToCartFromCompare(product)
                                        }
                                        data-testid={`compare-table-add-to-bag-${product.id}`}
                                        className={`flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                          !isPurchasable
                                            ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                                            : isAdded
                                              ? "bg-[#b45309] text-white cursor-pointer"
                                              : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
                                        }`}
                                      >
                                        {!isPurchasable
                                          ? "Unavailable"
                                          : isAdded
                                            ? "Added ✓"
                                            : "Add to Bag"}
                                      </button>
                                    );
                                  })()}

                                  <button
                                    type="button"
                                    onClick={() => toggleWishlist(product)}
                                    aria-label={
                                      saved
                                        ? `Remove ${product.title} from wishlist`
                                        : `Save ${product.title} to wishlist`
                                    }
                                    aria-pressed={saved}
                                    data-testid={`compare-table-wishlist-${product.id}`}
                                    className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                      saved
                                        ? "border-rose-300 bg-rose-50 text-rose-700"
                                        : "border-neutral-300 bg-white text-neutral-600 hover:text-rose-700"
                                    }`}
                                  >
                                    {saved ? "♥" : "♡"}
                                  </button>
                                </div>
                              </div>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-neutral-200 text-xs">
                      {SPECIFICATION_ROWS.map((row) => {
                        const distinctValues = new Set(
                          compareItems.map((item) =>
                            row.getComparableValue(item),
                          ),
                        );
                        const hasDifference =
                          compareItems.length > 1 && distinctValues.size > 1;
                        const isHighlighted =
                          highlightDifferences && hasDifference;

                        return (
                          <tr
                            key={row.id}
                            data-testid={`compare-row-${row.id}`}
                            data-has-difference={hasDifference ? "true" : "false"}
                            className={
                              isHighlighted
                                ? "bg-amber-50/70"
                                : "hover:bg-[#FAF8F5]/60"
                            }
                          >
                            <th
                              scope="row"
                              className={`w-[112px] min-w-[112px] sm:w-[210px] sm:min-w-[210px] py-3 px-2.5 sm:py-3.5 sm:px-4 font-semibold text-neutral-700 sm:sticky sm:left-0 sm:z-10 border-r border-neutral-200 ${
                                isHighlighted
                                  ? "bg-amber-50 text-[#92400e]"
                                  : "bg-[#FAF8F5]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span>{row.label}</span>
                                {isHighlighted && (
                                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-200/70 text-[#92400e]">
                                    Diff
                                  </span>
                                )}
                              </div>
                            </th>

                            {compareItems.map((product) => (
                              <td
                                key={`${row.id}-${product.id}`}
                                data-testid={`compare-cell-${row.id}-${product.id}`}
                                className="py-3.5 px-4 border-r last:border-r-0 border-neutral-200 align-top"
                              >
                                {row.renderCell(product)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCompareDrawer;
