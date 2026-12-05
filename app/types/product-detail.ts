/**
 * Phase 6.4 Product Detail Page (PDP) Strongly Typed Domain Models
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  CatalogueProduct,
  MetalType,
  GoldPurity,
} from "~/types/catalogue";

export type DiamondQuality = "FG-SI" | "GH-VS" | "VVS" | "VVS-EF";

export interface ProductImageAngle {
  id: string;
  url: string;
  altText: string;
  label: string;
  viewType: "pedestal" | "angle" | "model" | "macro" | "detail";
}

export interface RingSizeOption {
  size: number;
  circumferenceMm: number;
  diameterMm: number;
  inStock: boolean;
  status: "in-stock" | "made-to-order";
}

export interface ProductVariantOption {
  id: string;
  sku: string;
  metal: MetalType;
  purity: GoldPurity;
  diamondQuality?: DiamondQuality;
  netGoldWeightGrams: number;
  grossWeightGrams?: number;
  diamondCaratWeight?: number;
  diamondPieces?: number;
  /**
   * @deprecated Temporary Stage 2 internal pricing-only input for rated non-VVS-EF fallback items.
   * Never display as a verified product specification. Remove in Stage 3 Option A pricing.
   */
  pricingOnlyCaratFallback?: number;
  diamondSpec?: string;
  colorHex: string;
  inStock: boolean;
  readyToShip: boolean;
  basePrice: number;
  retailPrice: number;
  supportedSizes?: number[];
  images?: ProductImageAngle[];
}

export interface PriceBreakupDetails {
  metalValue: number;
  diamondValue: number;
  gemstoneValue: number;
  makingChargesGross: number;
  makingChargesDiscount: number;
  makingChargesNet: number;
  subtotal: number;
  gstAmount: number;
  totalPrice: number;
  goldRatePerGram: number;
  purityPct: number;
  netGoldWeight: number;
}

export interface ProductSpecificationSection {
  title: string;
  attributes: {
    name: string;
    value: string;
  }[];
}

export interface ProductDetail extends CatalogueProduct {
  subtitle: string;
  /** Explicit canonical catalogue product ID when backed by SYNTHETIC_CATALOGUE_PRODUCTS. */
  catalogueProductId?: string;
  /** Stable media asset key decoupled from canonical product ID. */
  imageAssetKey?: string;
  gallery: ProductImageAngle[];
  supportedMetals: MetalType[];
  supportedPurities: GoldPurity[];
  supportedDiamondQualities?: DiamondQuality[];
  variants: ProductVariantOption[];
  specifications: ProductSpecificationSection[];
  isRing: boolean;
  ringSizeOptions?: RingSizeOption[];
  defaultMetal: MetalType;
  defaultPurity: GoldPurity;
  defaultDiamondQuality?: DiamondQuality;
  defaultRingSize?: number;
}

export interface ActiveVariantSelection {
  metal: MetalType;
  purity: GoldPurity;
  diamondQuality?: DiamondQuality;
  ringSize?: number;
}

export type VariantResolutionReason =
  | "product-unavailable"
  | "invalid-url-param"
  | "unsupported-combination"
  | "missing-ring-size"
  | "invalid-ring-size"
  | "variant-out-of-stock";

export interface VariantResolutionResult {
  variant: ProductVariantOption | null;
  isAvailable: boolean;
  reason?: VariantResolutionReason;
}

export interface ParsedVariantUrlState {
  selection: ActiveVariantSelection;
  hasUnsupportedUrlParam: boolean;
  unsupportedParams: ("metal" | "purity" | "diamond" | "size")[];
  requestedSummary?: string;
}

export type VariantPricingSource =
  | "formula"
  | "catalogue-default"
  | "variant-explicit"
  | "catalogue-vvs-ef-default"
  | "unsupported-variant"
  | "price-unavailable";

export interface VariantPricingResult {
  pricingSource: VariantPricingSource;
  isPurchasable: boolean;
  isPreGst: boolean;
  sellingPricePreGst: number | null;
  gstAmount: number | null;
  totalWithGst: number | null;
  retailPrice: number | null;
  breakup: PriceBreakupDetails | null;
  priceLabel: string;
  unavailableReason?: string;
}

export interface PincodeDeliveryResult {
  pincode: string;
  isValid: boolean;
  isMetro: boolean;
  estimatedDate: string;
  deliveryType: "express" | "standard";
  tryAtHomeAvailable: boolean;
  showroomAvailabilityCount: number;
}
