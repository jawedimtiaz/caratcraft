/**
 * Phase 6.4 PDP URL State & Query Parameter Synchronization
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type { GoldPurity, MetalType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  ProductDetail,
} from "~/types/product-detail";

export const METAL_SLUG_MAP: Record<string, MetalType> = {
  "yellow-gold": "Yellow Gold",
  "rose-gold": "Rose Gold",
  "white-gold": "White Gold",
  platinum: "Platinum",
};

export const METAL_TO_SLUG_MAP: Record<MetalType, string> = {
  "Yellow Gold": "yellow-gold",
  "Rose Gold": "rose-gold",
  "White Gold": "white-gold",
  Platinum: "platinum",
};

export const PURITY_SLUG_MAP: Record<string, GoldPurity> = {
  "14kt": "14 KT",
  "18kt": "18 KT",
  "22kt": "22 KT",
};

export const PURITY_TO_SLUG_MAP: Record<GoldPurity, string> = {
  "14 KT": "14kt",
  "18 KT": "18kt",
  "22 KT": "22kt",
};

export const DIAMOND_SLUG_MAP: Record<string, DiamondQuality> = {
  "fg-si": "FG-SI",
  "gh-vs": "GH-VS",
  vvs: "VVS",
};

export const DIAMOND_TO_SLUG_MAP: Record<DiamondQuality, string> = {
  "FG-SI": "fg-si",
  "GH-VS": "gh-vs",
  VVS: "vvs",
};

/**
 * Parses URL search params against a product's supported configurations.
 * Gracefully falls back to product defaults if param is missing or invalid.
 */
export function parseVariantParams(
  searchParams: URLSearchParams,
  product: ProductDetail
): ActiveVariantSelection {
  // Metal
  const metalParam = searchParams.get("metal")?.toLowerCase();
  const parsedMetal = metalParam ? METAL_SLUG_MAP[metalParam] : undefined;
  const metal =
    parsedMetal && product.supportedMetals.includes(parsedMetal)
      ? parsedMetal
      : product.defaultMetal;

  // Purity
  const purityParam = searchParams.get("purity")?.toLowerCase();
  const parsedPurity = purityParam ? PURITY_SLUG_MAP[purityParam] : undefined;
  const purity =
    parsedPurity && product.supportedPurities.includes(parsedPurity)
      ? parsedPurity
      : product.defaultPurity;

  // Diamond Quality (if product supports it)
  let diamondQuality: DiamondQuality | undefined;
  if (product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0) {
    const diamondParam = searchParams.get("diamond")?.toLowerCase();
    const parsedDiamond = diamondParam ? DIAMOND_SLUG_MAP[diamondParam] : undefined;
    diamondQuality =
      parsedDiamond && product.supportedDiamondQualities.includes(parsedDiamond)
        ? parsedDiamond
        : product.defaultDiamondQuality || product.supportedDiamondQualities[0];
  }

  // Ring Size (if product is a ring)
  let ringSize: number | undefined;
  if (product.isRing) {
    const sizeParam = searchParams.get("size");
    if (sizeParam) {
      const parsedSize = parseInt(sizeParam, 10);
      if (!isNaN(parsedSize) && parsedSize >= 5 && parsedSize <= 25) {
        ringSize = parsedSize;
      }
    }
    // Default ring size if valid
    if (ringSize === undefined && product.defaultRingSize) {
      ringSize = product.defaultRingSize;
    }
  }

  return {
    metal,
    purity,
    diamondQuality,
    ringSize,
  };
}

/**
 * Builds URL search params representing the active variant configuration.
 */
export function buildVariantSearchParams(
  selection: ActiveVariantSelection,
  isRing: boolean
): URLSearchParams {
  const params = new URLSearchParams();

  if (selection.metal) {
    const metalSlug = METAL_TO_SLUG_MAP[selection.metal];
    if (metalSlug) params.set("metal", metalSlug);
  }

  if (selection.purity) {
    const puritySlug = PURITY_TO_SLUG_MAP[selection.purity];
    if (puritySlug) params.set("purity", puritySlug);
  }

  if (selection.diamondQuality) {
    const diamondSlug = DIAMOND_TO_SLUG_MAP[selection.diamondQuality];
    if (diamondSlug) params.set("diamond", diamondSlug);
  }

  if (isRing && selection.ringSize !== undefined) {
    params.set("size", selection.ringSize.toString());
  }

  return params;
}
