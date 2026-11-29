/**
 * Phase 6.4 Synthetic Jewellery Pricing & Ring Sizing Mathematical Engine
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * NOTE: All rates and formulas are deterministic synthetic demonstration calculations.
 * Not a live bullion quotation or financial billing calculation.
 */

import type {
  DiamondQuality,
  PriceBreakupDetails,
  ProductVariantOption,
  RingSizeOption,
} from "~/types/product-detail";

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
 */
export const SYNTHETIC_DIAMOND_RATES: Record<DiamondQuality, number> = {
  "FG-SI": 95000,
  "GH-VS": 115000,
  "VVS": 145000,
};

/**
 * Calculates deterministic synthetic price breakup based on variant and optional ring size.
 */
export function calculatePriceBreakup(
  variant: ProductVariantOption,
  ringSize?: number,
  gemstoneValue: number = 0
): PriceBreakupDetails {
  // Purity & metal info
  const metalInfo =
    variant.metal === "Platinum"
      ? SYNTHETIC_METAL_RATES["Platinum"]
      : SYNTHETIC_METAL_RATES[variant.purity] || SYNTHETIC_METAL_RATES["18 KT"];

  // Size weight adjustment (benchmark Size 12 = base weight, ~0.06g delta per size index)
  let adjustedGoldWeight = variant.netGoldWeightGrams;
  if (ringSize && ringSize !== 12) {
    const sizeDelta = ringSize - 12;
    adjustedGoldWeight = Math.max(1.5, Math.round((variant.netGoldWeightGrams + sizeDelta * 0.065) * 1000) / 1000);
  }

  // Metal Value = Net Gold Weight * Rate per gram
  const metalValue = Math.round(adjustedGoldWeight * metalInfo.ratePerGram);

  // Diamond Value
  let diamondValue = 0;
  if (variant.diamondCaratWeight && variant.diamondCaratWeight > 0) {
    const quality = variant.diamondQuality || "FG-SI";
    const caratRate = SYNTHETIC_DIAMOND_RATES[quality] || 95000;
    diamondValue = Math.round(variant.diamondCaratWeight * caratRate);
  }

  // Making charges: based on metal weight, with 50% promotional discount
  const grossMakingChargePerGram = 1600;
  const makingChargesGross = Math.round(adjustedGoldWeight * grossMakingChargePerGram);
  const makingChargesDiscount = Math.round(makingChargesGross * 0.5); // 50% promotional offer
  const makingChargesNet = makingChargesGross - makingChargesDiscount;

  // Subtotal before taxes
  const subtotal = metalValue + diamondValue + gemstoneValue + makingChargesNet;

  // Simulated GST (3% illustrative demonstration rate modeling fine jewellery)
  const gstAmount = Math.round(subtotal * 0.03);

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
