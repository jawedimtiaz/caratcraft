import type {
  CatalogueProduct,
  CatalogueFilterState,
  PriceBracket,
  FilterFacetGroup,
  ProductCategory,
  SortOptionKey,
} from "~/types/catalogue";
import { resolveDefaultProductConfiguration } from "~/data/product-detail";

function getAvailableCataloguePrice(product: CatalogueProduct): number | null {
  const resolution = resolveDefaultProductConfiguration(product);
  return resolution.isPurchasable ? resolution.pricing?.sellingPricePreGst ?? null : null;
}

export const PRICE_BRACKETS: { value: PriceBracket; label: string; min: number; max: number }[] = [
  { value: "under-15000", label: "Under ₹15,000", min: 0, max: 14999 },
  { value: "15001-30000", label: "₹15,001 - ₹30,000", min: 15001, max: 30000 },
  { value: "30001-50000", label: "₹30,001 - ₹50,000", min: 30001, max: 50000 },
  { value: "50001-100000", label: "₹50,001 - ₹1,00,000", min: 50001, max: 100000 },
  { value: "above-100000", label: "Above ₹1,00,000", min: 100001, max: Infinity },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  bracelets: "Bracelets",
  solitaires: "Solitaires",
  bangles: "Bangles",
};

export const SORT_OPTIONS: { key: SortOptionKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "latest", label: "Latest Creations" },
  { key: "discount", label: "Highest Discount" },
  { key: "price_asc", label: "Price: Low to High" },
  { key: "price_desc", label: "Price: High to Low" },
  { key: "rating", label: "Customer Rating" },
];

/**
 * Filter catalogue products according to active filter state.
 * Semantics:
 * - OR logic within the same multi-select facet
 * - AND logic across different facets
 */
export function filterProducts(
  products: CatalogueProduct[],
  state: CatalogueFilterState
): CatalogueProduct[] {
  return products.filter((prod) => {
    // 0. Keyword Search Query (?q=...)
    if (state.query && state.query.trim()) {
      const tokens = state.query
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(Boolean);
      if (tokens.length > 0) {
        const haystack = [
          prod.title,
          prod.sku,
          prod.category,
          prod.metal,
          prod.purity,
          prod.gemstone || "",
          prod.style || "",
          prod.occasion || "",
          prod.collection || "",
          prod.description,
        ]
          .join(" ")
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, " ");
        const matchesAll = tokens.every((t) => haystack.includes(t));
        if (!matchesAll) return false;
      }
    }

    // 1. Category (P0)
    if (state.category && prod.category !== state.category) {
      return false;
    }

    // 2. Price Ranges (P0) - OR within priceRanges
    if (state.priceRanges.length > 0) {
      const availablePrice = getAvailableCataloguePrice(prod);
      if (availablePrice === null) return false;
      const matchesPrice = state.priceRanges.some((rangeKey) => {
        const bracket = PRICE_BRACKETS.find((b) => b.value === rangeKey);
        if (!bracket) return false;
        return availablePrice >= bracket.min && availablePrice <= bracket.max;
      });
      if (!matchesPrice) return false;
    }

    // 3. Metals (P0) - OR within metals
    if (state.metals.length > 0) {
      if (!state.metals.includes(prod.metal)) {
        return false;
      }
    }

    // 4. Purities (P0) - OR within purities
    if (state.purities.length > 0) {
      if (!state.purities.includes(prod.purity)) {
        return false;
      }
    }

    // 5. Occasions (P0) - OR within occasions
    if (state.occasions.length > 0) {
      if (!prod.occasion || !state.occasions.includes(prod.occasion)) {
        return false;
      }
    }

    // 6. Ring Sizes (P0) - OR within ringSizes
    if (state.ringSizes.length > 0) {
      if (!prod.ringSizes || !state.ringSizes.some((s) => prod.ringSizes?.includes(s))) {
        return false;
      }
    }

    // 7. Gemstones (P1) - OR within gemstones
    if (state.gemstones.length > 0) {
      if (!prod.gemstone || !state.gemstones.includes(prod.gemstone)) {
        return false;
      }
    }

    // 8. Styles (P1) - OR within styles
    if (state.styles.length > 0) {
      if (!prod.style || !state.styles.includes(prod.style)) {
        return false;
      }
    }

    // 9. Weight Ranges (P1) - OR within weightRanges
    if (state.weightRanges.length > 0) {
      if (!state.weightRanges.includes(prod.weightRange)) {
        return false;
      }
    }

    // 10. Collections (P1) - OR within collections
    if (state.collections.length > 0) {
      if (!prod.collection || !state.collections.includes(prod.collection)) {
        return false;
      }
    }

    // 11. Ready to Ship (P2)
    if (state.readyToShipOnly && !prod.readyToShip) {
      return false;
    }

    return true;
  });
}

/**
 * Sort products according to active sort option.
 */
export function sortProducts(
  products: CatalogueProduct[],
  sortKey: SortOptionKey
): CatalogueProduct[] {
  const list = [...products];

  switch (sortKey) {
    case "price_asc":
      return list.sort((a, b) => a.price - b.price);
    case "price_desc":
      return list.sort((a, b) => b.price - a.price);
    case "latest":
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "discount":
      return list.sort((a, b) => b.discountPercentage - a.discountPercentage);
    case "rating":
      return list.sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.reviewCount - a.reviewCount;
      });
    case "featured":
    default:
      // Merchandised default order preserving original catalogue priority
      return list;
  }
}

/**
 * Build dynamic facet groups and accurate design count badges.
 */
export function buildFilterFacetGroups(
  allProducts: CatalogueProduct[],
  activeFilteredProducts: CatalogueProduct[],
  state: CatalogueFilterState
): FilterFacetGroup[] {
  // Scoped baseline products for counts: either all products in category or all products
  const categoryBase = state.category
    ? allProducts.filter((p) => p.category === state.category)
    : allProducts;

  // Helper to count matches when a single option in facet is tested
  const countInBase = (predicate: (p: CatalogueProduct) => boolean) =>
    categoryBase.filter(predicate).length;

  const groups: FilterFacetGroup[] = [
    // 1. Price (P0) - Default expanded
    {
      id: "price",
      title: "Price",
      priority: "P0",
      expandedByDefault: true,
      options: PRICE_BRACKETS.map((b) => ({
        value: b.value,
        label: b.label,
        count: countInBase((p) => {
          const availablePrice = getAvailableCataloguePrice(p);
          return availablePrice !== null && availablePrice >= b.min && availablePrice <= b.max;
        }),
        selected: state.priceRanges.includes(b.value),
      })),
    },

    // 2. Metal (P0)
    {
      id: "metal",
      title: "Metal & Colour",
      priority: "P0",
      options: (["Yellow Gold", "Rose Gold", "White Gold", "Platinum"] as const).map((m) => ({
        value: m,
        label: m,
        count: countInBase((p) => p.metal === m),
        selected: state.metals.includes(m),
      })),
    },

    // 3. Purity (P0)
    {
      id: "purity",
      title: "Gold Purity",
      priority: "P0",
      options: (["14 KT", "18 KT", "22 KT"] as const).map((pu) => ({
        value: pu,
        label: pu,
        count: countInBase((p) => p.purity === pu),
        selected: state.purities.includes(pu),
      })),
    },

    // 4. Occasion (P0)
    {
      id: "occasion",
      title: "Occasion",
      priority: "P0",
      options: (["Daily Wear", "Office Wear", "Party & Evening", "Bridal & Wedding"] as const).map(
        (o) => ({
          value: o,
          label: o,
          count: countInBase((p) => p.occasion === o),
          selected: state.occasions.includes(o),
        })
      ),
    },

    // 5. Ring Sizes (P0 - only if category is rings or all)
    ...(!state.category || state.category === "rings"
      ? [
          {
            id: "ringSize",
            title: "Ring Size",
            priority: "P0" as const,
            options: [8, 10, 12, 14, 16, 18, 20].map((s) => ({
              value: String(s),
              label: `Size ${s}`,
              count: countInBase((p) => p.ringSizes?.includes(s) ?? false),
              selected: state.ringSizes.includes(s),
            })),
          },
        ]
      : []),

    // 6. Gemstone (P1)
    {
      id: "gemstone",
      title: "Gemstone",
      priority: "P1",
      options: (["Diamond", "Emerald", "Ruby", "Sapphire", "Pearl", "None"] as const).map((g) => ({
        value: g,
        label: g === "None" ? "Plain Gold" : g,
        count: countInBase((p) => p.gemstone === g),
        selected: state.gemstones.includes(g),
      })),
    },

    // 7. Ring Style (P1 - only if rings, solitaires or all)
    ...(!state.category || state.category === "rings" || state.category === "solitaires"
      ? [
          {
            id: "style",
            title: "Style & Silhouette",
            priority: "P1" as const,
            options: (["Solitaire", "Halo", "Eternity", "Cocktail", "Band", "Three Stone"] as const).map(
              (st) => ({
                value: st,
                label: st,
                count: countInBase((p) => p.style === st),
                selected: state.styles.includes(st),
              })
            ),
          },
        ]
      : []),

    // 8. Weight Range (P1)
    {
      id: "weight",
      title: "Weight Range",
      priority: "P1",
      options: (["0-2g", "2-4g", "4-6g", ">6g"] as const).map((w) => ({
        value: w,
        label: w,
        count: countInBase((p) => p.weightRange === w),
        selected: state.weightRanges.includes(w),
      })),
    },

    // 9. Collections (P1)
    {
      id: "collection",
      title: "Collections",
      priority: "P1",
      options: (["Noor", "Rani Sahiba", "Virasat", "Falak", "Iris"] as const).map((c) => ({
        value: c,
        label: c,
        count: countInBase((p) => p.collection === c),
        selected: state.collections.includes(c),
      })),
    },
  ];

  return groups;
}
