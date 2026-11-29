/**
 * Phase 6.3 Catalogue & PLP Strongly Typed Domain Models
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

export type ProductCategory =
  | "rings"
  | "earrings"
  | "necklaces"
  | "bracelets"
  | "solitaires"
  | "bangles";

export type MetalType =
  | "Yellow Gold"
  | "Rose Gold"
  | "White Gold"
  | "Platinum";

export type GoldPurity = "14 KT" | "18 KT" | "22 KT";

export type OccasionType =
  | "Daily Wear"
  | "Office Wear"
  | "Party & Evening"
  | "Bridal & Wedding";

export type GemstoneType =
  | "Diamond"
  | "Emerald"
  | "Ruby"
  | "Sapphire"
  | "Pearl"
  | "None";

export type RingStyle =
  | "Solitaire"
  | "Halo"
  | "Eternity"
  | "Cocktail"
  | "Band"
  | "Three Stone";

export type WeightRange = "0-2g" | "2-4g" | "4-6g" | ">6g";

export type ProductCollection =
  | "Noor"
  | "Rani Sahiba"
  | "Virasat"
  | "Falak"
  | "Iris";

export type ProductBadge = "Trending" | "Bestseller" | "New" | "Staff Pick";

export type PriceBracket =
  | "under-15000"
  | "15001-30000"
  | "30001-50000"
  | "50001-100000"
  | "above-100000";

export type SortOptionKey =
  | "featured"
  | "latest"
  | "discount"
  | "price_asc"
  | "price_desc"
  | "rating";

export interface CatalogueProduct {
  id: string;
  sku: string;
  slug: string;
  title: string;
  category: ProductCategory;
  metal: MetalType;
  purity: GoldPurity;
  diamondSpec?: string;
  gemstone?: GemstoneType;
  price: number;
  retailPrice: number;
  discountPercentage: number;
  makingChargeOffer?: string;
  images: {
    primary: string;
    hover?: string;
    altText: string;
  };
  badge?: ProductBadge;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  readyToShip: boolean;
  deliveryDays: number;
  style?: RingStyle;
  occasion?: OccasionType;
  collection?: ProductCollection;
  weightGrams: number;
  weightRange: WeightRange;
  ringSizes?: number[];
  description: string;
  createdAt: string;
}

export interface CatalogueFilterState {
  category?: ProductCategory;
  query?: string;
  priceRanges: PriceBracket[];
  metals: MetalType[];
  purities: GoldPurity[];
  occasions: OccasionType[];
  ringSizes: number[];
  gemstones: GemstoneType[];
  styles: RingStyle[];
  weightRanges: WeightRange[];
  collections: ProductCollection[];
  readyToShipOnly: boolean;
  sort: SortOptionKey;
}

export interface FilterFacetOption<T = string> {
  value: T;
  label: string;
  count: number;
  selected: boolean;
}

export interface FilterFacetGroup<T = string> {
  id: string;
  title: string;
  priority: "P0" | "P1" | "P2";
  options: FilterFacetOption<T>[];
  expandedByDefault?: boolean;
}
