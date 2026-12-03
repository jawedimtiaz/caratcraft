/**
 * Phase 6.4 Synthetic PDP Product Dataset
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";
import type {
  DiamondQuality,
  ProductDetail,
  ProductImageAngle,
  VariantPricingResult,
} from "~/types/product-detail";
import { INDIAN_RING_SIZES, resolveVariantPricing } from "~/utils/product-pricing";
import { resolveProductVariant } from "~/utils/product-url-state";

function parseCatalogueDiamondQuality(spec?: string): DiamondQuality | undefined {
  if (spec === "FG-SI" || spec === "GH-VS" || spec === "VVS" || spec === "VVS-EF") {
    return spec;
  }
  return undefined;
}

function generateGalleryForProduct(assetKey: string, title: string): ProductImageAngle[] {
  return [
    {
      id: "img-1",
      url: `/jawedjeweller/assets/products/${assetKey}-pedestal.webp`,
      altText: `${title} - Studio Pedestal Presentation`,
      label: "Studio View",
      viewType: "pedestal",
    },
    {
      id: "img-2",
      url: `/jawedjeweller/assets/products/${assetKey}-angle.webp`,
      altText: `${title} - 45-Degree Profile Angle`,
      label: "Profile Angle",
      viewType: "angle",
    },
    {
      id: "img-3",
      url: `/jawedjeweller/assets/products/${assetKey}-model.webp`,
      altText: `${title} - Full Studio Perspective`,
      label: "On-Body View",
      viewType: "model",
    },
    {
      id: "img-4",
      url: `/jawedjeweller/assets/products/${assetKey}-macro.webp`,
      altText: `${title} - High-Resolution Craftsmanship & Prong Macro`,
      label: "Macro Detail",
      viewType: "macro",
    },
  ];
}

function createProductImageMedia(
  imageAssetKey: string,
  title: string,
  altText: string
): {
  imageAssetKey: string;
  images: { primary: string; altText: string };
  gallery: ProductImageAngle[];
} {
  return {
    imageAssetKey,
    images: {
      primary: `/jawedjeweller/assets/products/${imageAssetKey}-pedestal.webp`,
      altText,
    },
    gallery: generateGalleryForProduct(imageAssetKey, title),
  };
}

/**
 * Flagship Representative Products for Phase 6.4 PDP
 */
export const DETAILED_PRODUCTS: Record<string, ProductDetail> = {
  // 1. DIAMOND RING: Noor Celestial Diamond Band
  "noor-celestial-diamond-band": {
    id: "prod-r01",
    catalogueProductId: "prod-r01",
    ...createProductImageMedia(
      "prod-r01",
      "Noor Celestial Diamond Band",
      "Noor Celestial Diamond Band in 18KT Yellow Gold"
    ),
    sku: "JJ-RG-101",
    slug: "noor-celestial-diamond-band",
    title: "Noor Celestial Diamond Band",
    subtitle: "Handcrafted eternity band set with brilliant round diamonds in high-polish fine gold",
    category: "rings",
    metal: "Yellow Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 38400,
    retailPrice: 42000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 84,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Eternity",
    occasion: "Daily Wear",
    collection: "Noor",
    weightGrams: 3.2,
    weightRange: "2-4g",
    ringSizes: [10, 11, 12, 13, 14, 15, 16, 17, 18],
    description: "An ethereal celebration of light. The Noor Celestial Diamond Band features forty hand-set brilliant round diamonds pavé-accented across fine gold contours.",
    createdAt: "2026-11-01T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Yellow Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    defaultRingSize: 12,
    supportedMetals: ["Yellow Gold", "Rose Gold", "White Gold"],
    supportedPurities: ["14 KT", "18 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS", "VVS"],
    variants: [
      // Yellow Gold
      {
        id: "var-yg-18k-fgsi",
        sku: "JJ-RG-101-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 38400,
        retailPrice: 42000,
      },
      {
        id: "var-yg-18k-ghvs",
        sku: "JJ-RG-101-18KY-GHVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "GH-VS",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "GH-VS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 42800,
        retailPrice: 46500,
      },
      {
        id: "var-yg-18k-vvs",
        sku: "JJ-RG-101-18KY-VVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "VVS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 49400,
        retailPrice: 53500,
      },
      {
        id: "var-yg-14k-fgsi",
        sku: "JJ-RG-101-14KY-FGSI",
        metal: "Yellow Gold",
        purity: "14 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 2.8,
        grossWeightGrams: 2.92,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 32600,
        retailPrice: 35800,
      },
      // Rose Gold
      {
        id: "var-rg-18k-fgsi",
        sku: "JJ-RG-101-18KR-FGSI",
        metal: "Rose Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: true,
        basePrice: 38400,
        retailPrice: 42000,
      },
      {
        id: "var-rg-14k-fgsi",
        sku: "JJ-RG-101-14KR-FGSI",
        metal: "Rose Gold",
        purity: "14 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 2.8,
        grossWeightGrams: 2.92,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: false,
        basePrice: 32600,
        retailPrice: 35800,
      },
      // White Gold
      {
        id: "var-wg-18k-fgsi",
        sku: "JJ-RG-101-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.32,
        diamondCaratWeight: 0.22,
        diamondPieces: 40,
        diamondSpec: "FG-SI",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 38900,
        retailPrice: 42500,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-RG-101" },
          { name: "Collection", value: "Noor Heritage" },
          { name: "Style", value: "Eternity Band" },
          { name: "Gender", value: "Women" },
          { name: "Occasion", value: "Daily Wear & Celebrations" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Gold Purity", value: "18 KT (75.0% Fine Gold)" },
          { name: "Metal Tone", value: "Yellow Gold" },
          { name: "Net Gold Weight", value: "3.200 g" },
          { name: "Gross Weight", value: "3.320 g" },
        ],
      },
      {
        title: "Diamonds & Gemstones",
        attributes: [
          { name: "Total Diamond Carat", value: "0.220 ct" },
          { name: "Number of Diamonds", value: "40 Brilliant Cut Stones" },
          { name: "Clarity & Colour", value: "FG Colour, SI Clarity" },
          { name: "Setting Style", value: "Micro-Pavé Setting" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Band Width", value: "2.40 mm" },
          { name: "Band Thickness", value: "1.65 mm" },
        ],
      },
    ],
  },

  // 2. GOLD RING: Virasat Fluted Gold Band
  "virasat-fluted-gold-band": {
    id: "prod-r17",
    ...createProductImageMedia(
      "virasat-fluted-gold-band",
      "Virasat Fluted Gold Band",
      "Virasat Fluted Gold Band in 22KT Yellow Gold"
    ),
    sku: "JJ-RG-117",
    slug: "virasat-fluted-gold-band",
    title: "Virasat Fluted Gold Band",
    subtitle: "Architectural fluted gold band celebrating timeless Indian goldsmithing heritage",
    category: "rings",
    metal: "Yellow Gold",
    purity: "22 KT",
    gemstone: "None",
    price: 28500,
    retailPrice: 31000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Staff Pick",
    rating: 4.8,
    reviewCount: 42,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Band",
    occasion: "Office Wear",
    collection: "Virasat",
    weightGrams: 3.5,
    weightRange: "2-4g",
    ringSizes: [10, 12, 14, 16, 18, 20],
    description: "Solid fluted yellow gold band featuring scalloped radial engravings for understated prestige.",
    createdAt: "2026-11-03T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Yellow Gold",
    defaultPurity: "22 KT",
    defaultRingSize: 14,
    supportedMetals: ["Yellow Gold", "Rose Gold"],
    supportedPurities: ["18 KT", "22 KT"],
    variants: [
      {
        id: "var-fluted-yg-22k",
        sku: "JJ-RG-117-22KY",
        metal: "Yellow Gold",
        purity: "22 KT",
        netGoldWeightGrams: 3.5,
        grossWeightGrams: 3.5,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 28500,
        retailPrice: 31000,
      },
      {
        id: "var-fluted-yg-18k",
        sku: "JJ-RG-117-18KY",
        metal: "Yellow Gold",
        purity: "18 KT",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.2,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 24200,
        retailPrice: 26500,
      },
      {
        id: "var-fluted-rg-18k",
        sku: "JJ-RG-117-18KR",
        metal: "Rose Gold",
        purity: "18 KT",
        netGoldWeightGrams: 3.2,
        grossWeightGrams: 3.2,
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: false,
        basePrice: 24500,
        retailPrice: 26800,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-RG-117" },
          { name: "Collection", value: "Virasat" },
          { name: "Style", value: "Fluted Gold Band" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Gold Purity", value: "22 KT (91.6% Pure Gold)" },
          { name: "Net Gold Weight", value: "3.500 g" },
        ],
      },
    ],
  },

  // 3. SOLITAIRE RING: Falak Solitaire Diamond Ring
  "falak-solitaire-diamond-ring": {
    id: "prod-s05",
    ...createProductImageMedia(
      "prod-s01",
      "Falak Solitaire Diamond Ring",
      "Falak Solitaire Diamond Ring in Platinum"
    ),
    sku: "JJ-SL-505",
    slug: "falak-solitaire-diamond-ring",
    title: "Falak Solitaire Diamond Ring",
    subtitle: "Majestic single-stone solitaire ring elevated in fine platinum and white gold prongs",
    category: "solitaires",
    metal: "Platinum",
    purity: "18 KT",
    diamondSpec: "VVS",
    gemstone: "Diamond",
    price: 112000,
    retailPrice: 125000,
    discountPercentage: 10,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Trending",
    rating: 5.0,
    reviewCount: 31,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    style: "Solitaire",
    occasion: "Bridal & Wedding",
    collection: "Falak",
    weightGrams: 4.8,
    weightRange: "4-6g",
    ringSizes: [10, 12, 14, 16],
    description: "A show-stopping 0.75-carat round brilliant solitaire mounted in a cathedral four-prong crown.",
    createdAt: "2026-11-04T10:00:00Z",
    isRing: true,
    ringSizeOptions: INDIAN_RING_SIZES,
    defaultMetal: "Platinum",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "VVS",
    defaultRingSize: 12,
    supportedMetals: ["Platinum", "White Gold", "Yellow Gold"],
    supportedPurities: ["18 KT"],
    supportedDiamondQualities: ["GH-VS", "VVS"],
    variants: [
      {
        id: "var-sol-plat-vvs",
        sku: "JJ-SL-505-PT-VVS",
        metal: "Platinum",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.8,
        grossWeightGrams: 4.95,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: true,
        basePrice: 112000,
        retailPrice: 125000,
      },
      {
        id: "var-sol-plat-ghvs",
        sku: "JJ-SL-505-PT-GHVS",
        metal: "Platinum",
        purity: "18 KT",
        diamondQuality: "GH-VS",
        netGoldWeightGrams: 4.8,
        grossWeightGrams: 4.95,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "GH-VS",
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 98000,
        retailPrice: 109000,
      },
      {
        id: "var-sol-wg-vvs",
        sku: "JJ-SL-505-18KW-VVS",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.2,
        grossWeightGrams: 4.35,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#CBD5E1",
        inStock: true,
        readyToShip: true,
        basePrice: 104000,
        retailPrice: 116000,
      },
      {
        id: "var-sol-yg-vvs",
        sku: "JJ-SL-505-18KY-VVS",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "VVS",
        netGoldWeightGrams: 4.2,
        grossWeightGrams: 4.35,
        diamondCaratWeight: 0.75,
        diamondPieces: 1,
        diamondSpec: "VVS",
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 104000,
        retailPrice: 116000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-SL-505" },
          { name: "Collection", value: "Falak Solitaires" },
          { name: "Style", value: "Classic 4-Prong Solitaire" },
        ],
      },
      {
        title: "Solitaire Specifications",
        attributes: [
          { name: "Carat Weight", value: "0.75 ct Center Stone" },
          { name: "Cut Grade", value: "Excellent Round Brilliant" },
          { name: "Clarity", value: "VVS Clarity Grade" },
        ],
      },
    ],
  },

  // 4. EARRINGS: Noor Cascade Diamond Earrings
  "noor-cascade-diamond-earrings": {
    id: "prod-e09",
    ...createProductImageMedia(
      "noor-cascade-diamond-earrings",
      "Noor Cascade Diamond Earrings",
      "Noor Cascade Diamond Earrings in 18KT Rose Gold"
    ),
    sku: "JJ-ER-209",
    slug: "noor-cascade-diamond-earrings",
    title: "Noor Cascade Diamond Earrings",
    subtitle: "Flowing drop earrings with hand-matched graduated round diamonds",
    category: "earrings",
    metal: "Rose Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 45600,
    retailPrice: 49000,
    discountPercentage: 7,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 52,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Party & Evening",
    collection: "Noor",
    weightGrams: 4.6,
    weightRange: "4-6g",
    description: "Delicate cascading drops designed to capture the ambient shimmer of celebratory evening soirees.",
    createdAt: "2026-11-05T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "Rose Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    supportedMetals: ["Rose Gold", "Yellow Gold", "White Gold"],
    supportedPurities: ["14 KT", "18 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS"],
    variants: [
      {
        id: "var-er-rg-18k-fgsi",
        sku: "JJ-ER-209-18KR-FGSI",
        metal: "Rose Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#F43F5E",
        inStock: true,
        readyToShip: true,
        basePrice: 45600,
        retailPrice: 49000,
      },
      {
        id: "var-er-yg-18k-fgsi",
        sku: "JJ-ER-209-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 45600,
        retailPrice: 49000,
      },
      {
        id: "var-er-wg-18k-fgsi",
        sku: "JJ-ER-209-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 4.6,
        grossWeightGrams: 4.82,
        diamondCaratWeight: 0.35,
        diamondPieces: 28,
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: false,
        basePrice: 46200,
        retailPrice: 49800,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-ER-209" },
          { name: "Collection", value: "Noor" },
          { name: "Fastening Type", value: "Secure Push Back Post" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Drop Length", value: "32.0 mm" },
          { name: "Motif Width", value: "8.5 mm" },
        ],
      },
    ],
  },

  // 5. NECKLACE: Rani Sahiba Emerald Choker
  "rani-sahiba-emerald-choker": {
    id: "prod-n09",
    ...createProductImageMedia(
      "prod-n01",
      "Rani Sahiba Emerald Choker",
      "Rani Sahiba Emerald Choker in 22KT Yellow Gold"
    ),
    sku: "JJ-NK-309",
    slug: "rani-sahiba-emerald-choker",
    title: "Rani Sahiba Emerald Choker",
    subtitle: "Regal choker necklace featuring emerald-tone cabochons and polki motifs (Demo model)",
    category: "necklaces",
    metal: "Yellow Gold",
    purity: "22 KT",
    gemstone: "Emerald",
    price: 185000,
    retailPrice: 205000,
    discountPercentage: 9,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Trending",
    rating: 5.0,
    reviewCount: 28,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Bridal & Wedding",
    collection: "Rani Sahiba",
    weightGrams: 28.5,
    weightRange: ">6g",
    description: "An opulent royal choker handcrafted in authentic-look 22KT gold adorned with hand-carved emerald-tone stones (Fictional demonstration piece).",
    createdAt: "2026-11-06T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "Yellow Gold",
    defaultPurity: "22 KT",
    supportedMetals: ["Yellow Gold"],
    supportedPurities: ["22 KT", "18 KT"],
    variants: [
      {
        id: "var-nk-yg-22k",
        sku: "JJ-NK-309-22KY",
        metal: "Yellow Gold",
        purity: "22 KT",
        netGoldWeightGrams: 28.5,
        grossWeightGrams: 34.2,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 185000,
        retailPrice: 205000,
      },
      {
        id: "var-nk-yg-18k",
        sku: "JJ-NK-309-18KY",
        metal: "Yellow Gold",
        purity: "18 KT",
        netGoldWeightGrams: 25.0,
        grossWeightGrams: 30.5,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: false,
        basePrice: 162000,
        retailPrice: 179000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-NK-309" },
          { name: "Collection", value: "Rani Sahiba Royal" },
          { name: "Choker Fit", value: "Adjustable Dori Cord" },
        ],
      },
      {
        title: "Gemstones",
        attributes: [
          { name: "Primary Stone", value: "Emerald-tone gemstone · Fictional demonstration specification" },
          { name: "Gemstone Weight", value: "5.70 ct (Simulated)" },
        ],
      },
    ],
  },

  // 6. BRACELET: Noor Tennis Diamond Bracelet
  "noor-tennis-diamond-bracelet": {
    id: "prod-b06",
    ...createProductImageMedia(
      "prod-b01",
      "Noor Tennis Diamond Bracelet",
      "Noor Tennis Diamond Bracelet in 18KT White Gold"
    ),
    sku: "JJ-BR-406",
    slug: "noor-tennis-diamond-bracelet",
    title: "Noor Tennis Diamond Bracelet",
    subtitle: "Continuous line bracelet set with fifty-two precision-set round brilliant diamonds",
    category: "bracelets",
    metal: "White Gold",
    purity: "18 KT",
    diamondSpec: "FG-SI",
    gemstone: "Diamond",
    price: 88000,
    retailPrice: 96000,
    discountPercentage: 8,
    makingChargeOffer: "Flat 50% off Making Charges",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 37,
    inStock: true,
    readyToShip: true,
    deliveryDays: 2,
    occasion: "Party & Evening",
    collection: "Noor",
    weightGrams: 9.8,
    weightRange: ">6g",
    description: "The quintessential luxury tennis bracelet. Fifty-two brilliant diamonds mounted in flexible articulated box prongs.",
    createdAt: "2026-11-07T10:00:00Z",
    isRing: false, // NO RING SIZE!
    defaultMetal: "White Gold",
    defaultPurity: "18 KT",
    defaultDiamondQuality: "FG-SI",
    supportedMetals: ["White Gold", "Yellow Gold", "Rose Gold"],
    supportedPurities: ["18 KT", "14 KT"],
    supportedDiamondQualities: ["FG-SI", "GH-VS"],
    variants: [
      {
        id: "var-br-wg-18k-fgsi",
        sku: "JJ-BR-406-18KW-FGSI",
        metal: "White Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 9.8,
        grossWeightGrams: 10.2,
        diamondCaratWeight: 1.15,
        diamondPieces: 52,
        colorHex: "#94A3B8",
        inStock: true,
        readyToShip: true,
        basePrice: 88000,
        retailPrice: 96000,
      },
      {
        id: "var-br-yg-18k-fgsi",
        sku: "JJ-BR-406-18KY-FGSI",
        metal: "Yellow Gold",
        purity: "18 KT",
        diamondQuality: "FG-SI",
        netGoldWeightGrams: 9.8,
        grossWeightGrams: 10.2,
        diamondCaratWeight: 1.15,
        diamondPieces: 52,
        colorHex: "#D97706",
        inStock: true,
        readyToShip: true,
        basePrice: 88000,
        retailPrice: 96000,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: "JJ-BR-406" },
          { name: "Collection", value: "Noor" },
          { name: "Clasp", value: "Double Safety Box Clasp" },
        ],
      },
      {
        title: "Dimensions",
        attributes: [
          { name: "Wrist Length", value: "7.0 inches (17.8 cm)" },
          { name: "Width", value: "3.2 mm" },
        ],
      },
    ],
  },
};

/**
 * Fallback generator for any catalogue product not explicitly in the detailed flagship record.
 * Preserves canonical catalogue identity, supported metal/purity, and distinct diamond grades
 * without fabricating unsupported variants or synthetic diamond/gross-weight specifications.
 */
export function getProductDetailBySlug(slug: string): ProductDetail | undefined {
  if (DETAILED_PRODUCTS[slug]) {
    return DETAILED_PRODUCTS[slug];
  }

  const catalogProduct = SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.slug === slug);
  if (!catalogProduct) return undefined;

  const isRing = catalogProduct.category === "rings" || catalogProduct.category === "solitaires";
  const parsedDiamondQuality = parseCatalogueDiamondQuality(catalogProduct.diamondSpec);
  const defaultRingSize = isRing
    ? catalogProduct.ringSizes && catalogProduct.ringSizes.length > 0
      ? catalogProduct.ringSizes.includes(12)
        ? 12
        : catalogProduct.ringSizes[0]
      : 12
    : undefined;

  const colorHex =
    catalogProduct.metal === "Platinum"
      ? "#CBD5E1"
      : catalogProduct.metal.includes("Rose")
        ? "#F43F5E"
        : catalogProduct.metal.includes("White")
          ? "#94A3B8"
          : "#D97706";

  const isRatedFallbackDiamond =
    parsedDiamondQuality !== undefined && parsedDiamondQuality !== "VVS-EF";
  const imageAssetKey = catalogProduct.id;

  return {
    ...catalogProduct,
    catalogueProductId: catalogProduct.id,
    imageAssetKey,
    subtitle: `${catalogProduct.title} crafted in fine ${catalogProduct.metal} (${catalogProduct.purity})`,
    isRing,
    ringSizeOptions: isRing ? INDIAN_RING_SIZES : undefined,
    defaultMetal: catalogProduct.metal,
    defaultPurity: catalogProduct.purity,
    defaultDiamondQuality: parsedDiamondQuality,
    defaultRingSize,
    supportedMetals: [catalogProduct.metal],
    supportedPurities: [catalogProduct.purity],
    supportedDiamondQualities: parsedDiamondQuality ? [parsedDiamondQuality] : undefined,
    gallery: generateGalleryForProduct(imageAssetKey, catalogProduct.title),
    variants: [
      {
        id: `var-${catalogProduct.id}-default`,
        sku: `${catalogProduct.sku}-DEF`,
        metal: catalogProduct.metal,
        purity: catalogProduct.purity,
        diamondQuality: parsedDiamondQuality,
        diamondSpec: catalogProduct.diamondSpec,
        netGoldWeightGrams: catalogProduct.weightGrams,
        pricingOnlyCaratFallback: isRatedFallbackDiamond ? 0.2 : undefined,
        colorHex,
        inStock: catalogProduct.inStock,
        readyToShip: catalogProduct.readyToShip,
        basePrice: catalogProduct.price,
        retailPrice: catalogProduct.retailPrice,
      },
    ],
    specifications: [
      {
        title: "Product Summary",
        attributes: [
          { name: "SKU", value: catalogProduct.sku },
          { name: "Category", value: catalogProduct.category.toUpperCase() },
          { name: "Occasion", value: catalogProduct.occasion || "Celebration" },
        ],
      },
      {
        title: "Precious Metal",
        attributes: [
          { name: "Metal Tone", value: catalogProduct.metal },
          { name: "Gold Purity", value: catalogProduct.purity },
          { name: "Weight", value: `${catalogProduct.weightGrams} g` },
          ...(parsedDiamondQuality
            ? [{ name: "Diamond Grade", value: parsedDiamondQuality }]
            : []),
        ],
      },
    ],
  };
}

/**
 * Legacy pre-DEF-003 Stage 2 standalone IDs mapped by preserved public product slug.
 * Used strictly to migrate/resolve persisted client records (such as Wishlist items)
 * that reference both an old standalone ID and the preserved standalone slug.
 */
export const LEGACY_STANDALONE_DETAIL_IDS: Record<string, string> = {
  "virasat-fluted-gold-band": "prod-r06",
  "falak-solitaire-diamond-ring": "prod-s01",
  "noor-cascade-diamond-earrings": "prod-e01",
  "rani-sahiba-emerald-choker": "prod-n01",
  "noor-tennis-diamond-bracelet": "prod-b01",
};

export interface DefaultProductConfigResolution {
  detail?: ProductDetail;
  configuration?: SelectedConfiguration;
  pricing?: VariantPricingResult;
  isAvailable: boolean;
  isPurchasable: boolean;
  unavailableReason?: string;
}

/**
 * Resolves and strictly validates the explicit default configuration for a product
 * without falling back to `variants[0]` or inventing an unsupported ring size.
 */
export function resolveDefaultProductConfiguration(
  product: Pick<CatalogueProduct, "slug" | "inStock">,
  options?: { requireRingSize?: boolean }
): DefaultProductConfigResolution {
  const detail = getProductDetailBySlug(product.slug);
  if (!detail || !product.inStock || !detail.inStock) {
    return {
      detail,
      isAvailable: false,
      isPurchasable: false,
      unavailableReason: "This creation is currently unavailable.",
    };
  }

  const requireRingSize = options?.requireRingSize ?? detail.isRing;
  const candidateConfig: SelectedConfiguration = {
    metal: detail.defaultMetal,
    purity: detail.defaultPurity,
    diamondQuality: detail.defaultDiamondQuality,
    ringSize: detail.isRing ? detail.defaultRingSize : undefined,
  };

  const variantResolution = resolveProductVariant(detail, candidateConfig, {
    requireRingSize,
  });

  if (!variantResolution.isAvailable || !variantResolution.variant) {
    return {
      detail,
      isAvailable: false,
      isPurchasable: false,
      unavailableReason: variantResolution.reason
        ? `Default configuration unavailable (${variantResolution.reason}).`
        : "Default configuration is currently unavailable.",
    };
  }

  const pricing = resolveVariantPricing(
    detail,
    variantResolution.variant,
    candidateConfig
  );

  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
    return {
      detail,
      configuration: candidateConfig,
      pricing,
      isAvailable: true,
      isPurchasable: false,
      unavailableReason:
        pricing.unavailableReason ||
        "Pricing is unavailable for the default configuration.",
    };
  }

  return {
    detail,
    configuration: candidateConfig,
    pricing,
    isAvailable: true,
    isPurchasable: true,
  };
}
