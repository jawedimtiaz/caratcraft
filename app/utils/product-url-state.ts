/**
 * Phase 6.4 PDP URL State & Query Parameter Synchronization
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type { GoldPurity, MetalType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  ParsedVariantUrlState,
  ProductDetail,
  VariantResolutionResult,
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
  "vvs-ef": "VVS-EF",
};

export const DIAMOND_TO_SLUG_MAP: Record<DiamondQuality, string> = {
  "FG-SI": "fg-si",
  "GH-VS": "gh-vs",
  VVS: "vvs",
  "VVS-EF": "vvs-ef",
};

/**
 * Checks whether a ring size is valid for the given product (and optional variant).
 */
export function isSupportedRingSize(
  product: ProductDetail,
  ringSize: number | undefined,
  variantSupportedSizes?: number[]
): boolean {
  if (ringSize === undefined || !Number.isInteger(ringSize)) {
    return false;
  }
  if (variantSupportedSizes && variantSupportedSizes.length > 0) {
    if (!variantSupportedSizes.includes(ringSize)) return false;
  }
  if (product.ringSizeOptions && product.ringSizeOptions.length > 0) {
    return product.ringSizeOptions.some((opt) => opt.size === ringSize);
  }
  return ringSize >= 5 && ringSize <= 25;
}

/**
 * Strictly resolves a configuration against explicitly defined product variants.
 * Never falls back to variants[0]. Validates ring size separately from variant identity.
 */
export function resolveProductVariant(
  product: ProductDetail,
  selection: Partial<ActiveVariantSelection>,
  options?: {
    requireRingSize?: boolean;
    hasUnsupportedUrlParam?: boolean;
  }
): VariantResolutionResult {
  if (!product.inStock) {
    return { variant: null, isAvailable: false, reason: "product-unavailable" };
  }

  if (options?.hasUnsupportedUrlParam) {
    return { variant: null, isAvailable: false, reason: "invalid-url-param" };
  }

  const requiresDiamondGrade = Boolean(
    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
  );

  const matchedVariant = product.variants.find((v) => {
    if (v.metal !== selection.metal || v.purity !== selection.purity) {
      return false;
    }
    if (requiresDiamondGrade || v.diamondQuality !== undefined) {
      return Boolean(selection.diamondQuality) && v.diamondQuality === selection.diamondQuality;
    }
    return selection.diamondQuality === undefined && v.diamondQuality === undefined;
  });

  if (!matchedVariant) {
    return { variant: null, isAvailable: false, reason: "unsupported-combination" };
  }

  if (!matchedVariant.inStock) {
    return { variant: null, isAvailable: false, reason: "variant-out-of-stock" };
  }

  if (product.isRing) {
    if (selection.ringSize === undefined) {
      if (options?.requireRingSize) {
        return { variant: null, isAvailable: false, reason: "missing-ring-size" };
      }
    } else if (!isSupportedRingSize(product, selection.ringSize, matchedVariant.supportedSizes)) {
      return { variant: null, isAvailable: false, reason: "invalid-ring-size" };
    }
  }

  return { variant: matchedVariant, isAvailable: true };
}

/**
 * Computes available axis choices backed by actual product variants.
 */
export function getAvailableVariantOptions(
  product: ProductDetail,
  selection: Partial<ActiveVariantSelection>
): {
  availableMetals: MetalType[];
  availablePurities: GoldPurity[];
  availableDiamondQualities: DiamondQuality[];
} {
  const metalsForPurity = product.variants
    .filter((v) => !selection.purity || v.purity === selection.purity)
    .map((v) => v.metal);
  const availableMetals = product.supportedMetals.filter((m) =>
    new Set(metalsForPurity).has(m)
  );

  const puritiesForMetal = product.variants
    .filter((v) => !selection.metal || v.metal === selection.metal)
    .map((v) => v.purity);
  const availablePurities = product.supportedPurities.filter((p) =>
    new Set(puritiesForMetal).has(p)
  );

  const diamondQualitiesForCombo = product.variants
    .filter(
      (v) =>
        (!selection.metal || v.metal === selection.metal) &&
        (!selection.purity || v.purity === selection.purity) &&
        v.diamondQuality !== undefined
    )
    .map((v) => v.diamondQuality as DiamondQuality);

  const availableDiamondQualities = (product.supportedDiamondQualities ?? []).filter((q) =>
    new Set(diamondQualitiesForCombo).has(q)
  );

  return {
    availableMetals,
    availablePurities,
    availableDiamondQualities,
  };
}

/**
 * Parses URL search params against a product's supported configurations without silently
 * coercing invalid/unsupported query parameters into a different purchasable configuration.
 */
export function parseVariantUrlState(
  searchParams: URLSearchParams,
  product: ProductDetail
): ParsedVariantUrlState {
  const unsupportedParams: ("metal" | "purity" | "diamond" | "size")[] = [];
  const requestedParts: string[] = [];

  // Metal
  const rawMetal = searchParams.get("metal");
  const metalParam = rawMetal?.trim().toLowerCase();
  let metal: MetalType = product.defaultMetal;
  if (metalParam !== undefined && metalParam !== "") {
    const parsedMetal = METAL_SLUG_MAP[metalParam];
    if (parsedMetal && product.supportedMetals.includes(parsedMetal)) {
      metal = parsedMetal;
    } else {
      unsupportedParams.push("metal");
      requestedParts.push(`metal=${rawMetal}`);
      if (parsedMetal) metal = parsedMetal;
    }
  }

  // Purity
  const rawPurity = searchParams.get("purity");
  const purityParam = rawPurity?.trim().toLowerCase();
  let purity: GoldPurity = product.defaultPurity;
  if (purityParam !== undefined && purityParam !== "") {
    const parsedPurity = PURITY_SLUG_MAP[purityParam];
    if (parsedPurity && product.supportedPurities.includes(parsedPurity)) {
      purity = parsedPurity;
    } else {
      unsupportedParams.push("purity");
      requestedParts.push(`purity=${rawPurity}`);
      if (parsedPurity) purity = parsedPurity;
    }
  }

  // Diamond Quality
  const rawDiamond = searchParams.get("diamond");
  const diamondParam = rawDiamond?.trim().toLowerCase();
  const hasSupportedDiamonds = Boolean(
    product.supportedDiamondQualities && product.supportedDiamondQualities.length > 0
  );
  let diamondQuality: DiamondQuality | undefined = hasSupportedDiamonds
    ? product.defaultDiamondQuality || product.supportedDiamondQualities![0]
    : undefined;

  if (diamondParam !== undefined && diamondParam !== "") {
    const parsedDiamond = DIAMOND_SLUG_MAP[diamondParam];
    if (
      hasSupportedDiamonds &&
      parsedDiamond &&
      product.supportedDiamondQualities!.includes(parsedDiamond)
    ) {
      diamondQuality = parsedDiamond;
    } else {
      unsupportedParams.push("diamond");
      requestedParts.push(`diamond=${rawDiamond}`);
      if (parsedDiamond) diamondQuality = parsedDiamond;
    }
  }

  // Ring Size (if product is a ring)
  let ringSize: number | undefined;
  if (product.isRing) {
    const rawSize = searchParams.get("size");
    const sizeParam = rawSize?.trim();
    if (sizeParam !== undefined && sizeParam !== "") {
      const isDigitsOnly = /^\d+$/.test(sizeParam);
      const parsedSize = isDigitsOnly ? Number.parseInt(sizeParam, 10) : Number.NaN;
      if (isSupportedRingSize(product, parsedSize)) {
        ringSize = parsedSize;
      } else {
        unsupportedParams.push("size");
        requestedParts.push(`size=${rawSize}`);
      }
    } else if (product.defaultRingSize !== undefined) {
      ringSize = product.defaultRingSize;
    }
  }

  return {
    selection: {
      metal,
      purity,
      diamondQuality,
      ringSize,
    },
    hasUnsupportedUrlParam: unsupportedParams.length > 0,
    unsupportedParams,
    requestedSummary: requestedParts.length > 0 ? requestedParts.join(", ") : undefined,
  };
}

/**
 * Parses URL search params into ActiveVariantSelection.
 */
export function parseVariantParams(
  searchParams: URLSearchParams,
  product: ProductDetail
): ActiveVariantSelection {
  return parseVariantUrlState(searchParams, product).selection;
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
