import type {
  CatalogueFilterState,
  ProductCategory,
  MetalType,
  GoldPurity,
  OccasionType,
  GemstoneType,
  RingStyle,
  WeightRange,
  ProductCollection,
  PriceBracket,
  SortOptionKey,
} from "~/types/catalogue";

const VALID_CATEGORIES: ProductCategory[] = [
  "rings",
  "earrings",
  "necklaces",
  "bracelets",
  "solitaires",
  "bangles",
];

const VALID_PRICE_BRACKETS: PriceBracket[] = [
  "under-15000",
  "15001-30000",
  "30001-50000",
  "50001-100000",
  "above-100000",
];

const VALID_METALS: MetalType[] = ["Yellow Gold", "Rose Gold", "White Gold", "Platinum"];
const VALID_PURITIES: GoldPurity[] = ["14 KT", "18 KT", "22 KT"];
const VALID_OCCASIONS: OccasionType[] = [
  "Daily Wear",
  "Office Wear",
  "Party & Evening",
  "Bridal & Wedding",
];
const VALID_GEMSTONES: GemstoneType[] = [
  "Diamond",
  "Emerald",
  "Ruby",
  "Sapphire",
  "Pearl",
  "None",
];
const VALID_STYLES: RingStyle[] = [
  "Solitaire",
  "Halo",
  "Eternity",
  "Cocktail",
  "Band",
  "Three Stone",
];
const VALID_WEIGHTS: WeightRange[] = ["0-2g", "2-4g", "4-6g", ">6g"];
const VALID_COLLECTIONS: ProductCollection[] = [
  "Noor",
  "Rani Sahiba",
  "Virasat",
  "Falak",
  "Iris",
];
const VALID_SORTS: SortOptionKey[] = [
  "featured",
  "latest",
  "discount",
  "price_asc",
  "price_desc",
  "rating",
];

export const DEFAULT_FILTER_STATE: CatalogueFilterState = {
  category: undefined,
  query: undefined,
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
  sort: "featured",
};

/**
 * Parse URLSearchParams and optional route category parameter into strongly-typed CatalogueFilterState.
 * Robust against invalid or malicious query parameters.
 */
export function parseUrlFilterState(
  searchParams: URLSearchParams,
  pathCategory?: string
): CatalogueFilterState {
  const state: CatalogueFilterState = { ...DEFAULT_FILTER_STATE };

  // Category: prefer path parameter if valid, otherwise check search params
  const rawCat = (pathCategory || searchParams.get("category") || "").toLowerCase().trim();
  if (VALID_CATEGORIES.includes(rawCat as ProductCategory)) {
    state.category = rawCat as ProductCategory;
  } else if (rawCat === "bridal") {
    state.occasions = ["Bridal & Wedding"];
  } else if (rawCat === "mens" || rawCat === "mens-jewellery") {
    state.metals = ["Platinum"];
  }

  // Search query
  const rawQuery = searchParams.get("q")?.trim();
  if (rawQuery) {
    state.query = rawQuery.slice(0, 100);
  }

  // Price ranges
  const rawPrice = searchParams.get("price");
  if (rawPrice) {
    const list = rawPrice.split(",").map((s) => s.trim().toLowerCase());
    state.priceRanges = list.filter((s): s is PriceBracket =>
      VALID_PRICE_BRACKETS.includes(s as PriceBracket)
    );
  }

  // Metals
  const rawMetal = searchParams.get("metal");
  if (rawMetal) {
    const list = rawMetal.split(",").map((s) => s.trim());
    state.metals = list.filter((s): s is MetalType => VALID_METALS.includes(s as MetalType));
  }

  // Purities
  const rawPurity = searchParams.get("purity");
  if (rawPurity) {
    const list = rawPurity.split(",").map((s) => s.trim().toUpperCase());
    state.purities = list.filter((s): s is GoldPurity =>
      VALID_PURITIES.includes(s as GoldPurity)
    );
  }

  // Occasions
  const rawOccasion = searchParams.get("occasion");
  if (rawOccasion) {
    const list = rawOccasion.split(",").map((s) => s.trim());
    state.occasions = list.filter((s): s is OccasionType =>
      VALID_OCCASIONS.includes(s as OccasionType)
    );
  }

  // Ring sizes
  const rawRingSize = searchParams.get("ringSize");
  if (rawRingSize) {
    const list = rawRingSize
      .split(",")
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n) && n >= 6 && n <= 30);
    state.ringSizes = list;
  }

  // Gemstones
  const rawGemstone = searchParams.get("gemstone");
  if (rawGemstone) {
    const list = rawGemstone.split(",").map((s) => s.trim());
    state.gemstones = list.filter((s): s is GemstoneType =>
      VALID_GEMSTONES.includes(s as GemstoneType)
    );
  }

  // Styles
  const rawStyle = searchParams.get("style");
  if (rawStyle) {
    const list = rawStyle.split(",").map((s) => s.trim());
    state.styles = list.filter((s): s is RingStyle => VALID_STYLES.includes(s as RingStyle));
  }

  // Weight ranges
  const rawWeight = searchParams.get("weight");
  if (rawWeight) {
    const list = rawWeight.split(",").map((s) => s.trim());
    state.weightRanges = list.filter((s): s is WeightRange =>
      VALID_WEIGHTS.includes(s as WeightRange)
    );
  }

  // Collections (case-insensitive & hyphen-tolerant mapping, e.g. "rani-sahiba" -> "Rani Sahiba")
  const rawCollection = searchParams.get("collection");
  if (rawCollection) {
    const list = rawCollection
      .split(",")
      .map((s) => s.trim().toLowerCase().replace(/-/g, " "));
    state.collections = VALID_COLLECTIONS.filter((c) =>
      list.includes(c.toLowerCase())
    );
  }

  // Ready to Ship
  if (searchParams.get("rts") === "true") {
    state.readyToShipOnly = true;
  }

  // Sort
  const rawSort = searchParams.get("sort")?.toLowerCase().trim();
  if (rawSort && VALID_SORTS.includes(rawSort as SortOptionKey)) {
    state.sort = rawSort as SortOptionKey;
  }

  return state;
}

/**
 * Serialize CatalogueFilterState into clean URLSearchParams.
 * Omits default and empty parameters to keep URLs concise and bookmark-friendly.
 */
export function serializeFilterStateToParams(
  state: CatalogueFilterState,
  includeCategoryParam: boolean = true
): URLSearchParams {
  const params = new URLSearchParams();

  if (includeCategoryParam && state.category) {
    params.set("category", state.category);
  }

  if (state.query && state.query.trim()) {
    params.set("q", state.query.trim());
  }

  if (state.priceRanges.length > 0) {
    params.set("price", state.priceRanges.join(","));
  }

  if (state.metals.length > 0) {
    params.set("metal", state.metals.join(","));
  }

  if (state.purities.length > 0) {
    params.set("purity", state.purities.join(","));
  }

  if (state.occasions.length > 0) {
    params.set("occasion", state.occasions.join(","));
  }

  if (state.ringSizes.length > 0) {
    params.set("ringSize", state.ringSizes.join(","));
  }

  if (state.gemstones.length > 0) {
    params.set("gemstone", state.gemstones.join(","));
  }

  if (state.styles.length > 0) {
    params.set("style", state.styles.join(","));
  }

  if (state.weightRanges.length > 0) {
    params.set("weight", state.weightRanges.join(","));
  }

  if (state.collections.length > 0) {
    params.set("collection", state.collections.map((c) => c.toLowerCase()).join(","));
  }

  if (state.readyToShipOnly) {
    params.set("rts", "true");
  }

  if (state.sort && state.sort !== "featured") {
    params.set("sort", state.sort);
  }

  return params;
}
