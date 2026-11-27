import { useState } from "react";
import type { Route } from "./+types/poc.product";
import { Link } from "react-router";

export function meta() {
  return [
    { title: "Noor Diamond Band — Jawed Jewellers POC" },
    {
      name: "description",
      content:
        "Noor Diamond Band in 18KT Yellow Gold with Round Brilliant VVS-VS Diamonds.",
    },
  ];
}

interface ProductVariant {
  id: string;
  name: string;
  metal: string;
  karat: string;
  color: string;
  purityPct: number;
  grossWeight: number; // in grams
  netGoldWeight: number; // in grams
  diamondWeightCt: number;
  diamondPieces: number;
  goldRatePerGram: number; // in INR
  metalValue: number;
  diamondValue: number;
  makingCharges: number;
  subtotal: number;
  gstAmount: number;
  totalPrice: number;
}

const VARIANTS: Record<string, ProductVariant> = {
  "14k-yellow": {
    id: "14k-yellow",
    name: "14KT Yellow Gold",
    metal: "Gold",
    karat: "14KT",
    color: "Yellow",
    purityPct: 58.33,
    grossWeight: 3.82,
    netGoldWeight: 3.75,
    diamondWeightCt: 0.35,
    diamondPieces: 14,
    goldRatePerGram: 5850,
    metalValue: 21938,
    diamondValue: 31500,
    makingCharges: 4500,
    subtotal: 57938,
    gstAmount: 1738,
    totalPrice: 59676,
  },
  "18k-yellow": {
    id: "18k-yellow",
    name: "18KT Yellow Gold",
    metal: "Gold",
    karat: "18KT",
    color: "Yellow",
    purityPct: 75.0,
    grossWeight: 4.32,
    netGoldWeight: 4.25,
    diamondWeightCt: 0.35,
    diamondPieces: 14,
    goldRatePerGram: 7500,
    metalValue: 31875,
    diamondValue: 34500,
    makingCharges: 5100,
    subtotal: 71475,
    gstAmount: 2144,
    totalPrice: 74850,
  },
  "18k-rose": {
    id: "18k-rose",
    name: "18KT Rose Gold",
    metal: "Gold",
    karat: "18KT",
    color: "Rose",
    purityPct: 75.0,
    grossWeight: 4.32,
    netGoldWeight: 4.25,
    diamondWeightCt: 0.35,
    diamondPieces: 14,
    goldRatePerGram: 7500,
    metalValue: 31875,
    diamondValue: 36500,
    makingCharges: 5500,
    subtotal: 73875,
    gstAmount: 2216,
    totalPrice: 76091,
  },
};

export function loader() {
  return {
    product: {
      sku: "JJ-RNG-042",
      title: "Noor Diamond Band",
      tagline: "Handcrafted eternity band set with brilliant cut diamonds",
      category: "Rings",
      collection: "Noor Heritage",
      defaultVariantId: "18k-yellow",
    },
    variants: VARIANTS,
  };
}

export default function ProductPOC({ loaderData }: Route.ComponentProps) {
  const { product, variants } = loaderData;
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.defaultVariantId
  );

  const activeVariant = variants[selectedVariantId] || variants["18k-yellow"];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm font-semibold text-neutral-600 hover:text-neutral-900">
            &larr; Back to POC Overview
          </Link>
          <span className="text-xs font-semibold tracking-widest text-amber-700 uppercase">
            Jawed Jewellers — Product POC
          </span>
        </div>
      </header>

      {/* Main product showcase */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Product Media Column */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 flex flex-col items-center justify-center min-h-[380px] shadow-xs">
            <div className="h-48 w-48 rounded-full bg-linear-to-tr from-amber-100 via-amber-200 to-yellow-50 flex items-center justify-center ring-8 ring-amber-50">
              <span className="text-4xl select-none" role="img" aria-label="Diamond Ring">
                💍
              </span>
            </div>
            <div className="mt-6 text-center">
              <span className="text-xs font-mono uppercase text-neutral-500">
                SKU: {product.sku}
              </span>
              <p className="text-sm font-medium text-neutral-700 mt-1">
                {activeVariant.name} &bull; {activeVariant.diamondWeightCt} ct
              </p>
            </div>
          </div>

          {/* Product Details & Variant Configuration Column */}
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              {product.collection} &bull; {product.category}
            </span>
            <h1
              data-testid="product-title"
              className="mt-2 text-3xl font-serif font-bold text-neutral-900"
            >
              {product.title}
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
              {product.tagline}
            </p>

            {/* Price Presentation */}
            <div className="mt-6 rounded-xl bg-amber-50/60 border border-amber-200/80 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Transparent All-Inclusive Price
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span
                  data-testid="product-price"
                  className="text-3xl font-bold tracking-tight text-neutral-900"
                >
                  ₹{activeVariant.totalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-neutral-500">
                  (Incl. of 3% GST & Making Charges)
                </span>
              </div>
            </div>

            {/* Variant Selector Pills */}
            <div className="mt-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                Select Metal & Purity:
              </label>
              <div className="grid grid-cols-3 gap-2" role="radiogroup">
                {Object.values(variants).map((v) => {
                  const isSelected = v.id === selectedVariantId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      data-testid={`variant-pill-${v.id}`}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`cursor-pointer rounded-lg border py-3 px-3 text-center text-xs font-semibold transition-all ${
                        isSelected
                          ? "border-amber-600 bg-amber-600 text-white shadow-xs"
                          : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400"
                      }`}
                    >
                      {v.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Pricing Breakdown */}
            <div className="mt-6 rounded-lg border border-neutral-200 bg-white p-4 text-xs">
              <h4 className="font-bold text-neutral-800 mb-2 uppercase tracking-wider text-[11px]">
                Transparent Price Breakdown
              </h4>
              <div className="space-y-1.5 text-neutral-600">
                <div className="flex justify-between">
                  <span>
                    Gold Value ({activeVariant.karat}, {activeVariant.netGoldWeight}g @ ₹{activeVariant.goldRatePerGram.toLocaleString("en-IN")}/g):
                  </span>
                  <span className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.metalValue.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Diamond Value ({activeVariant.diamondPieces} pcs, {activeVariant.diamondWeightCt} ct):
                  </span>
                  <span className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.diamondValue.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Making Charges:</span>
                  <span className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.makingCharges.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-t border-neutral-100 pt-1.5">
                  <span>Subtotal:</span>
                  <span className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>GST (3%):</span>
                  <span className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.gstAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-1.5 font-bold text-neutral-900 text-sm">
                  <span>Total Payable:</span>
                  <span className="font-mono text-amber-800">
                    ₹{activeVariant.totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                className="flex-1 cursor-pointer rounded-lg bg-neutral-900 py-3 text-center text-sm font-semibold text-white shadow-xs hover:bg-neutral-800 transition-colors"
              >
                Book Showroom Appointment
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-lg border border-neutral-300 bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                Enquire
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
