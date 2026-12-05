/**
 * Phase 6.4 Synthetic Jewellery Pricing & Ring Sizing Mathematical Engine
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * NOTE: All rates and formulas are deterministic synthetic demonstration calculations.
 * Not a live bullion quotation or financial billing calculation.
 */

import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { GemstoneType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  PriceBreakupDetails,
  ProductDetail,
  ProductVariantOption,
  RingSizeOption,
  VariantPricingResult,
} from "~/types/product-detail";
import { isSupportedRingSize } from "~/utils/product-url-state";

/**
 * Reconciled Indian Standard Ring Sizing Table (Sizes 5 through 25).
 * Standardised sizing benchmark for demonstration ring configuration.
 * Distinguishes Inner Circumference (mm circ.) and Inner Diameter (mm dia.).
 * Core in-stock sizes are 10 through 18. Outer sizes (5-9, 19-25) are made-to-order.
 */
export const INDIAN_RING_SIZES: RingSizeOption[] = [
  { size: 5, circumferenceMm: 44.8, diameterMm: 14.3, inStock: false, status: "made-to-order" },
  { size: 6, circumferenceMm: 45.9, diameterMm: 14.6, inStock: false, status: "made-to-order" },
  { size: 7, circumferenceMm: 46.8, diameterMm: 14.9, inStock: false, status: "made-to-order" },
  { size: 8, circumferenceMm: 48.0, diameterMm: 15.3, inStock: false, status: "made-to-order" },
  { size: 9, circumferenceMm: 49.0, diameterMm: 15.6, inStock: false, status: "made-to-order" },
  { size: 10, circumferenceMm: 50.0, diameterMm: 15.9, inStock: true, status: "in-stock" },
  { size: 11, circumferenceMm: 50.9, diameterMm: 16.2, inStock: true, status: "in-stock" },
  { size: 12, circumferenceMm: 51.8, diameterMm: 16.5, inStock: true, status: "in-stock" },
  { size: 13, circumferenceMm: 52.8, diameterMm: 16.8, inStock: true, status: "in-stock" },
  { size: 14, circumferenceMm: 54.0, diameterMm: 17.2, inStock: true, status: "in-stock" },
  { size: 15, circumferenceMm: 55.0, diameterMm: 17.5, inStock: true, status: "in-stock" },
  { size: 16, circumferenceMm: 56.0, diameterMm: 17.8, inStock: true, status: "in-stock" },
  { size: 17, circumferenceMm: 57.0, diameterMm: 18.1, inStock: true, status: "in-stock" },
  { size: 18, circumferenceMm: 58.0, diameterMm: 18.5, inStock: true, status: "in-stock" },
  { size: 19, circumferenceMm: 59.0, diameterMm: 18.8, inStock: false, status: "made-to-order" },
  { size: 20, circumferenceMm: 60.0, diameterMm: 19.1, inStock: false, status: "made-to-order" },
  { size: 21, circumferenceMm: 61.0, diameterMm: 19.4, inStock: false, status: "made-to-order" },
  { size: 22, circumferenceMm: 62.0, diameterMm: 19.7, inStock: false, status: "made-to-order" },
  { size: 23, circumferenceMm: 63.0, diameterMm: 20.0, inStock: false, status: "made-to-order" },
  { size: 24, circumferenceMm: 64.0, diameterMm: 20.4, inStock: false, status: "made-to-order" },
  { size: 25, circumferenceMm: 64.7, diameterMm: 20.6, inStock: false, status: "made-to-order" },
];

export const DEMO_GST_RATE = 0.03;

/**
 * International Ring Size Conversion Reference
 */
export interface RingSizeConversion {
  indian: number;
  circumferenceMm: number;
  diameterMm: number;
  us: string;
  uk: string;
  eu: string;
}

export const RING_SIZE_CONVERSIONS: RingSizeConversion[] = [
  { indian: 5, circumferenceMm: 44.8, diameterMm: 14.3, us: "3.5", uk: "G", eu: "44.8" },
  { indian: 8, circumferenceMm: 48.0, diameterMm: 15.3, us: "4.5", uk: "I 1/2", eu: "48.0" },
  { indian: 10, circumferenceMm: 50.0, diameterMm: 15.9, us: "5.25", uk: "K 1/2", eu: "50.0" },
  { indian: 12, circumferenceMm: 51.8, diameterMm: 16.5, us: "6", uk: "L 1/2", eu: "51.8" },
  { indian: 14, circumferenceMm: 54.0, diameterMm: 17.2, us: "7", uk: "N 1/2", eu: "54.0" },
  { indian: 16, circumferenceMm: 56.0, diameterMm: 17.8, us: "7.75", uk: "P", eu: "56.0" },
  { indian: 18, circumferenceMm: 58.0, diameterMm: 18.5, us: "8.5", uk: "Q 1/2", eu: "58.0" },
  { indian: 20, circumferenceMm: 60.0, diameterMm: 19.1, us: "9.25", uk: "S", eu: "60.0" },
  { indian: 22, circumferenceMm: 62.0, diameterMm: 19.7, us: "10", uk: "T 1/2", eu: "62.0" },
  { indian: 25, circumferenceMm: 64.7, diameterMm: 20.6, us: "11", uk: "V 1/2", eu: "64.7" },
];

/**
 * Synthetic commodity benchmark rates per gram (INR)
 */
export const SYNTHETIC_METAL_RATES: Record<string, { ratePerGram: number; purityPct: number }> = {
  "14 KT": { ratePerGram: 5850, purityPct: 58.33 },
  "18 KT": { ratePerGram: 7500, purityPct: 75.0 },
  "22 KT": { ratePerGram: 9160, purityPct: 91.67 },
  "Platinum": { ratePerGram: 4200, purityPct: 95.0 },
};

/**
 * Synthetic diamond quality multipliers per carat (INR)
 * Note: VVS-EF intentionally has no synthetic rate here (Option B Stage 2 contract).
 */
export const SYNTHETIC_DIAMOND_RATES: Partial<Record<DiamondQuality, number>> = {
  "FG-SI": 95000,
  "GH-VS": 115000,
  VVS: 145000,
};

export interface CalculatePriceBreakupOptions {
  gemstone?: GemstoneType;
  gemstoneValue?: number;
}

function resolveBreakupGemstoneValue(
  variant: ProductVariantOption,
  effectiveCaratWeight: number | undefined,
  gemstoneInput?: number | CalculatePriceBreakupOptions
): number {
  const rawGemstoneValue =
    typeof gemstoneInput === "number"
      ? gemstoneInput
      : gemstoneInput?.gemstoneValue;
  const gemstone =
    typeof gemstoneInput === "object" && gemstoneInput !== null
      ? gemstoneInput.gemstone
      : undefined;

  if (rawGemstoneValue !== undefined) {
    if (
      typeof rawGemstoneValue !== "number" ||
      !Number.isFinite(rawGemstoneValue) ||
      rawGemstoneValue < 0
    ) {
      throw new Error(`Invalid synthetic gemstone value "${rawGemstoneValue}".`);
    }
    if (
      gemstone !== undefined &&
      gemstone !== "None" &&
      gemstone !== "Diamond" &&
      rawGemstoneValue <= 0
    ) {
      throw new Error(
        `Verified non-zero gemstone valuation is required for ${gemstone} pieces.`
      );
    }
    return rawGemstoneValue;
  }

  if (gemstone === "None") {
    return 0;
  }

  if (gemstone === "Diamond") {
    if (
      !variant.diamondQuality ||
      SYNTHETIC_DIAMOND_RATES[variant.diamondQuality] === undefined ||
      !effectiveCaratWeight ||
      effectiveCaratWeight <= 0
    ) {
      throw new Error(
        "Verified diamond grade and carat weight are required for Diamond pieces."
      );
    }
    return 0;
  }

  if (gemstone !== undefined) {
    throw new Error(
      `Gemstone valuation is required for ${gemstone} pieces and cannot be omitted.`
    );
  }

  throw new Error(
    "Gemstone valuation was omitted; explicit gemstoneValue or non-gemstone classification is required."
  );
}

/**
 * Calculates deterministic synthetic price breakup based on variant and optional ring size.
 * Rejects unrated diamond grades (such as VVS-EF) instead of falling back to ₹95,000,
 * and rejects omitted or unverified gemstone valuations instead of defaulting to ₹0.
 */
export function calculatePriceBreakup(
  variant: ProductVariantOption,
  ringSize?: number,
  gemstoneInput?: number | CalculatePriceBreakupOptions
): PriceBreakupDetails {
  // Purity & metal info
  const metalInfo =
    variant.metal === "Platinum"
      ? SYNTHETIC_METAL_RATES["Platinum"]
      : SYNTHETIC_METAL_RATES[variant.purity] || SYNTHETIC_METAL_RATES["18 KT"];

  // Size weight adjustment (benchmark Size 12 = base weight, ~0.065g delta per size index)
  let adjustedGoldWeight = variant.netGoldWeightGrams;
  if (ringSize && ringSize !== 12) {
    const sizeDelta = ringSize - 12;
    adjustedGoldWeight = Math.max(1.5, Math.round((variant.netGoldWeightGrams + sizeDelta * 0.065) * 1000) / 1000);
  }

  // Metal Value = Net Gold Weight * Rate per gram
  const metalValue = Math.round(adjustedGoldWeight * metalInfo.ratePerGram);

  // Diamond Value (supports internal Stage 2 pricing-only fallback for rated grades only)
  let diamondValue = 0;
  const effectiveCaratWeight = variant.diamondCaratWeight ?? variant.pricingOnlyCaratFallback;
  if (effectiveCaratWeight && effectiveCaratWeight > 0) {
    const quality = variant.diamondQuality;
    const caratRate = quality ? SYNTHETIC_DIAMOND_RATES[quality] : undefined;
    if (caratRate === undefined) {
      throw new Error(
        `No synthetic diamond rate is defined for quality "${quality ?? "unspecified"}".`
      );
    }
    diamondValue = Math.round(effectiveCaratWeight * caratRate);
  }

  // Making charges: based on metal weight, with 50% promotional discount
  const grossMakingChargePerGram = 1600;
  const makingChargesGross = Math.round(adjustedGoldWeight * grossMakingChargePerGram);
  const makingChargesDiscount = Math.round(makingChargesGross * 0.5); // 50% promotional offer
  const makingChargesNet = makingChargesGross - makingChargesDiscount;

  // Gemstone value validation (never silently defaults omitted gemstone valuation to 0)
  const gemstoneValue = resolveBreakupGemstoneValue(
    variant,
    effectiveCaratWeight,
    gemstoneInput
  );

  // Subtotal before taxes
  const subtotal = metalValue + diamondValue + gemstoneValue + makingChargesNet;

  // Simulated GST (3% illustrative demonstration rate modeling fine jewellery)
  const gstAmount = Math.round(subtotal * DEMO_GST_RATE);

  // Final all-inclusive selling price
  const totalPrice = subtotal + gstAmount;

  return {
    metalValue,
    diamondValue,
    gemstoneValue,
    makingChargesGross,
    makingChargesDiscount,
    makingChargesNet,
    subtotal,
    gstAmount,
    totalPrice,
    goldRatePerGram: metalInfo.ratePerGram,
    purityPct: metalInfo.purityPct,
    netGoldWeight: adjustedGoldWeight,
  };
}

function createUnavailablePricingResult(
  pricingSource: "unsupported-variant" | "price-unavailable",
  unavailableReason: string
): VariantPricingResult {
  return {
    pricingSource,
    isPurchasable: false,
    isPreGst: true,
    sellingPricePreGst: null,
    gstAmount: null,
    totalWithGst: null,
    retailPrice: null,
    breakup: null,
    priceLabel:
      pricingSource === "unsupported-variant"
        ? "Configuration Unavailable"
        : "Price unavailable",
    unavailableReason,
  };
}

function createPreGstPricingResult(
  pricingSource:
    | "catalogue-default"
    | "variant-explicit"
    | "catalogue-vvs-ef-default",
  sellingPricePreGst: number,
  retailPrice: number | null
): VariantPricingResult {
  const gstAmount = Math.round(sellingPricePreGst * DEMO_GST_RATE);
  return {
    pricingSource,
    isPurchasable: true,
    isPreGst: true,
    sellingPricePreGst,
    gstAmount,
    totalWithGst: sellingPricePreGst + gstAmount,
    retailPrice:
      retailPrice !== null && Number.isFinite(retailPrice) && retailPrice > sellingPricePreGst
        ? retailPrice
        : null,
    breakup: null,
    priceLabel: "Pre-GST Demo Price",
  };
}

/**
 * Narrow Option B Stage 2 pricing resolver with explicit provenance.
 * - Uses matching CatalogueProduct.price (pre-GST) strictly for verified default VVS-EF variants.
 * - Never invents a VVS-EF rate or falls back to ₹95,000.
 * - Preserves existing formula pricing for rated diamond grades and non-diamond variants.
 */
export function resolveVariantPricing(
  product: ProductDetail,
  variant: ProductVariantOption | null,
  selection?: Partial<ActiveVariantSelection>,
  options?: { hasUnsupportedUrlParam?: boolean }
): VariantPricingResult {
  if (options?.hasUnsupportedUrlParam || !variant || !product.inStock || !variant.inStock) {
    return createUnavailablePricingResult(
      "unsupported-variant",
      "The selected configuration is not supported for this piece."
    );
  }

  const requestedVariant = variant;
  const canonicalVariant = product.variants.find(
    (storedVariant) =>
      storedVariant.id === requestedVariant.id &&
      storedVariant.sku === requestedVariant.sku &&
      storedVariant.metal === requestedVariant.metal &&
      storedVariant.purity === requestedVariant.purity &&
      storedVariant.diamondQuality === requestedVariant.diamondQuality
  );
  if (!canonicalVariant) {
    return createUnavailablePricingResult(
      "unsupported-variant",
      "The selected variant is not explicitly supported."
    );
  }

  // Price and eligibility inputs always come from the product's stored variant record.
  variant = canonicalVariant;

  if (
    product.isRing &&
    selection?.ringSize !== undefined &&
    !isSupportedRingSize(product, selection.ringSize, variant.supportedSizes)
  ) {
    return createUnavailablePricingResult(
      "unsupported-variant",
      "The selected ring size is not supported for this piece."
    );
  }

  if (selection !== undefined) {
    const hasConfigAxes =
      selection.metal !== undefined ||
      selection.purity !== undefined ||
      selection.diamondQuality !== undefined;

    if (hasConfigAxes) {
      const selectionMatchesVariant =
        selection.metal === variant.metal &&
        selection.purity === variant.purity &&
        (variant.diamondQuality !== undefined
          ? selection.diamondQuality === variant.diamondQuality
          : selection.diamondQuality === undefined);

      if (!selectionMatchesVariant) {
        return createUnavailablePricingResult(
          "unsupported-variant",
          "The selected configuration does not match the resolved variant."
        );
      }
    } else if (!(product.isRing && selection.ringSize !== undefined)) {
      return createUnavailablePricingResult(
        "unsupported-variant",
        "The selected configuration is incomplete."
      );
    }
  }

  // Stage 3D-0: Require explicit gemstone classification and block non-diamond gemstone items
  // (including mixed Sapphire + VVS-EF items such as prod-e07 / prod-b05) until verified gemstone valuation is established.
  if (!product.gemstone) {
    return createUnavailablePricingResult(
      "price-unavailable",
      "Verified gemstone classification is currently unavailable for this piece."
    );
  }

  if (product.gemstone !== "None" && product.gemstone !== "Diamond") {
    return createUnavailablePricingResult(
      "price-unavailable",
      `Verified ${product.gemstone.toLowerCase()} gemstone pricing is currently unavailable for this piece.`
    );
  }

  // Stage 3D-0: Block Diamond-designated items lacking a diamond grade or carat weight
  // (e.g., prod-r02 Polki ring without diamondSpec/carat input) so diamondValue never defaults to 0.
  if (product.gemstone === "Diamond") {
    if (!variant.diamondQuality) {
      return createUnavailablePricingResult(
        "price-unavailable",
        "Verified diamond grade and valuation are currently unavailable for this piece."
      );
    }
    if (SYNTHETIC_DIAMOND_RATES[variant.diamondQuality] !== undefined) {
      const effectiveCaratWeight = variant.diamondCaratWeight ?? variant.pricingOnlyCaratFallback;
      if (!effectiveCaratWeight || effectiveCaratWeight <= 0) {
        return createUnavailablePricingResult(
          "price-unavailable",
          "Verified diamond carat weight is currently unavailable for this piece."
        );
      }
    }
  }

  if (variant.diamondQuality && SYNTHETIC_DIAMOND_RATES[variant.diamondQuality] === undefined) {
    if (variant.diamondQuality !== "VVS-EF") {
      return createUnavailablePricingResult(
        "price-unavailable",
        `No verified pricing source is available for diamond grade ${variant.diamondQuality}.`
      );
    }

    // Strict canonical identity, variant SKU, and selection verification for narrow Option B VVS-EF pricing
    const catalogProduct = product.catalogueProductId
      ? SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === product.catalogueProductId)
      : undefined;

    const expectedDefaultVariantId = catalogProduct
      ? `var-${catalogProduct.id}-default`
      : undefined;
    const expectedDefaultVariantSku = catalogProduct
      ? `${catalogProduct.sku}-DEF`
      : undefined;

    const selectionMatchesVvsEfDefault =
      selection === undefined ||
      (product.isRing &&
        selection.metal === undefined &&
        selection.purity === undefined &&
        selection.diamondQuality === undefined &&
        selection.ringSize !== undefined) ||
      (catalogProduct !== undefined &&
        selection.metal === catalogProduct.metal &&
        selection.purity === catalogProduct.purity &&
        selection.diamondQuality === "VVS-EF");

    const isVerifiedDefaultVvsEf =
      Boolean(catalogProduct) &&
      catalogProduct !== undefined &&
      (catalogProduct.gemstone === "None" || catalogProduct.gemstone === "Diamond") &&
      product.catalogueProductId === catalogProduct.id &&
      product.id === catalogProduct.id &&
      product.sku === catalogProduct.sku &&
      product.slug === catalogProduct.slug &&
      product.diamondSpec === "VVS-EF" &&
      product.defaultMetal === catalogProduct.metal &&
      product.defaultPurity === catalogProduct.purity &&
      product.defaultDiamondQuality === "VVS-EF" &&
      catalogProduct.diamondSpec === "VVS-EF" &&
      variant.id === expectedDefaultVariantId &&
      variant.sku === expectedDefaultVariantSku &&
      variant.metal === catalogProduct.metal &&
      variant.purity === catalogProduct.purity &&
      variant.diamondQuality === "VVS-EF" &&
      (variant.diamondSpec === undefined || variant.diamondSpec === "VVS-EF") &&
      selectionMatchesVvsEfDefault &&
      typeof catalogProduct.price === "number" &&
      Number.isFinite(catalogProduct.price) &&
      catalogProduct.price > 0;

    if (!isVerifiedDefaultVvsEf || !catalogProduct) {
      return createUnavailablePricingResult(
        "price-unavailable",
        "VVS-EF catalogue pricing applies only to the verified default catalogue configuration."
      );
    }

    const sellingPricePreGst = catalogProduct.price;
    const gstAmount = Math.round(sellingPricePreGst * DEMO_GST_RATE);
    return {
      pricingSource: "catalogue-vvs-ef-default",
      isPurchasable: true,
      isPreGst: true,
      sellingPricePreGst,
      gstAmount,
      totalWithGst: sellingPricePreGst + gstAmount,
      retailPrice: null,
      breakup: null,
      priceLabel: "Pre-GST Demo Price",
    };
  }

  const defaultVariant = product.variants.find(
    (candidate) =>
      candidate.metal === product.defaultMetal &&
      candidate.purity === product.defaultPurity &&
      candidate.diamondQuality === product.defaultDiamondQuality
  );
  const selectionMatchesDefault =
    selection === undefined ||
    ((selection.metal === undefined || selection.metal === product.defaultMetal) &&
      (selection.purity === undefined || selection.purity === product.defaultPurity) &&
      (selection.diamondQuality === undefined ||
        selection.diamondQuality === product.defaultDiamondQuality));
  const isDefaultVariant =
    defaultVariant?.id === variant.id && selectionMatchesDefault;

  if (isDefaultVariant && product.catalogueProductId) {
    const catalogueProduct = SYNTHETIC_CATALOGUE_PRODUCTS.find(
      (candidate) => candidate.id === product.catalogueProductId
    );
    const hasCanonicalIdentity =
      catalogueProduct !== undefined &&
      product.id === catalogueProduct.id &&
      product.sku === catalogueProduct.sku &&
      product.slug === catalogueProduct.slug &&
      product.metal === catalogueProduct.metal &&
      product.purity === catalogueProduct.purity &&
      typeof catalogueProduct.price === "number" &&
      Number.isFinite(catalogueProduct.price) &&
      catalogueProduct.price > 0;

    if (!hasCanonicalIdentity || !catalogueProduct) {
      return createUnavailablePricingResult(
        "price-unavailable",
        "Canonical catalogue pricing is unavailable for this default configuration."
      );
    }

    return createPreGstPricingResult(
      "catalogue-default",
      catalogueProduct.price,
      catalogueProduct.retailPrice > catalogueProduct.price
        ? catalogueProduct.retailPrice
        : null
    );
  }

  if (
    typeof variant.basePrice === "number" &&
    Number.isFinite(variant.basePrice) &&
    variant.basePrice > 0
  ) {
    return createPreGstPricingResult(
      "variant-explicit",
      variant.basePrice,
      variant.retailPrice
    );
  }

  // Retain the existing approved deterministic calculation for explicitly
  // supported variants whose required pricing inputs passed the safeguards above.
  try {
    const breakup = calculatePriceBreakup(variant, selection?.ringSize, {
      gemstone: product.gemstone,
    });
    return {
      pricingSource: "formula",
      isPurchasable: true,
      isPreGst: true,
      sellingPricePreGst: breakup.subtotal,
      gstAmount: breakup.gstAmount,
      totalWithGst: breakup.totalPrice,
      retailPrice:
        variant.retailPrice !== undefined &&
        Number.isFinite(variant.retailPrice) &&
        variant.retailPrice > breakup.subtotal
          ? variant.retailPrice
          : null,
      breakup,
      priceLabel: "Pre-GST Demo Price",
    };
  } catch (error) {
    return createUnavailablePricingResult(
      "price-unavailable",
      error instanceof Error
        ? error.message
        : "No valid demo price is available for this configuration."
    );
  }

}

/**
 * Format currency in Indian Rupees
 */
export function formatCurrencyINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
