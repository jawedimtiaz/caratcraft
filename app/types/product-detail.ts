/**
 * Phase 6.4 Product Detail Page (PDP) Strongly Typed Domain Models
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  CatalogueProduct,
  MetalType,
  GoldPurity,
} from "~/types/catalogue";

export type DiamondQuality = "FG-SI" | "GH-VS" | "VVS";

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
  grossWeightGrams: number;
  diamondCaratWeight?: number;
  diamondPieces?: number;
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

export interface PincodeDeliveryResult {
  pincode: string;
  isValid: boolean;
  isMetro: boolean;
  estimatedDate: string;
  deliveryType: "express" | "standard";
  tryAtHomeAvailable: boolean;
  showroomAvailabilityCount: number;
}
