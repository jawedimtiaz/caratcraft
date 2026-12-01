import { useState } from "react";
import type { Route } from "./+types/poc.product";
import { Link } from "react-router";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import {
  MetaTags,
  buildMetaFromLoaderData,
  createLoaderMetaTags,
  type LoaderMetaTagsPayload,
} from "~/components/layout/MetaTags";
import { ProductShareButton } from "~/components/pdp/ProductShareButton";

export function meta({
  loaderData,
  data,
}: {
  loaderData?: { metaTags?: LoaderMetaTagsPayload };
  data?: { metaTags?: LoaderMetaTagsPayload };
} = {}) {
  return buildMetaFromLoaderData(loaderData ?? data, {
    title: "Noor Diamond Band — Jawed Jewellers POC",
    description:
      "Noor Diamond Band in 18KT Yellow Gold with Round Brilliant VVS-VS Diamonds.",
    ogType: "product",
  });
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

interface ProductVariantInput {
  id: string;
  name: string;
  metal: string;
  karat: string;
  color: string;
  purityPct: number;
  grossWeight: number;
  netGoldWeight: number;
  diamondWeightCt: number;
  diamondPieces: number;
  goldRatePerGram: number;
  diamondValue: number;
  makingCharges: number;
}

function buildPocVariant(input: ProductVariantInput): ProductVariant {
  const metalValue = Math.round(input.netGoldWeight * input.goldRatePerGram);
  const subtotal = metalValue + input.diamondValue + input.makingCharges;
  const gstAmount = Math.round(subtotal * 0.03);
  const totalPrice = subtotal + gstAmount;

  return {
    ...input,
    metalValue,
    subtotal,
    gstAmount,
    totalPrice,
  };
}

const VARIANTS: Record<string, ProductVariant> = {
  "14k-yellow": buildPocVariant({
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
    diamondValue: 31500,
    makingCharges: 4500,
  }),
  "18k-yellow": buildPocVariant({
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
    diamondValue: 34500,
    makingCharges: 5100,
  }),
  "18k-rose": buildPocVariant({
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
    diamondValue: 36500,
    makingCharges: 5500,
  }),
};

export function loader({ request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const defaultVariant = VARIANTS["18k-yellow"];
  const product = {
    sku: "JJ-RNG-042",
    title: "Noor Diamond Band",
    tagline: "Handcrafted eternity band set with brilliant cut diamonds",
    category: "Rings",
    collection: "Noor Heritage",
    defaultVariantId: "18k-yellow",
  };

  const metaTags = createLoaderMetaTags({
    title: `${product.title} — Jawed Jewellers POC`,
    description: `${product.tagline} in ${defaultVariant.name} with Round Brilliant VVS-VS Diamonds.`,
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
    ogType: "product",
    ogImage: "/jawedjeweller/assets/products/prod-r01.webp",
    ogImageAlt: `${product.title} in ${defaultVariant.name}`,
    priceAmount: defaultVariant.totalPrice,
    priceCurrency: "INR",
    sku: product.sku,
    category: product.category,
    collection: product.collection,
    inStock: true,
  });

  return {
    product,
    variants: VARIANTS,
    metaTags,
  };
}

export default function ProductPOC({ loaderData }: Route.ComponentProps) {
  const { product, variants, metaTags } = loaderData;
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.defaultVariantId
  );
  const [activeActionModal, setActiveActionModal] = useState<
    "appointment" | "enquiry" | null
  >(null);

  const activeVariant = variants[selectedVariantId] || variants["18k-yellow"];
  const activeImageUrl =
    activeVariant.color === "Rose"
      ? "/jawedjeweller/assets/products/prod-r16.webp"
      : "/jawedjeweller/assets/products/prod-r01.webp";

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      <MetaTags
        title={`${product.title} (${activeVariant.name}) — Jawed Jewellers POC`}
        description={`${product.tagline} in ${activeVariant.name} (${activeVariant.diamondWeightCt} ct Round Brilliant VVS-VS Diamonds) priced at ₹${activeVariant.totalPrice.toLocaleString("en-IN")}.`}
        loaderMeta={metaTags}
        ogType="product"
        ogImage={activeImageUrl}
        ogImageAlt={`${product.title} in ${activeVariant.name}`}
        priceAmount={activeVariant.totalPrice}
        priceCurrency="INR"
        sku={product.sku}
        category={product.category}
        inStock
      />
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

      <Breadcrumbs variant="light" testId="poc-product-breadcrumbs" />

      {/* Main product showcase */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Product Media Column */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 flex flex-col items-center justify-center shadow-xs">
            <div className="w-full max-w-[320px] aspect-square rounded-xl overflow-hidden border border-neutral-100 bg-[#FAF8F5] shadow-xs">
              <img
                src={
                  activeVariant.color === "Rose"
                    ? "/jawedjeweller/assets/products/prod-r16.webp"
                    : "/jawedjeweller/assets/products/prod-r01.webp"
                }
                alt={`${product.title} in ${activeVariant.name}`}
                data-testid="poc-product-image"
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
            </div>
            <div className="mt-5 text-center">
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
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {product.collection} &bull; {product.category}
              </span>
              <ProductShareButton
                productTitle={product.title}
                productSubtitle={`${activeVariant.name} • ${product.tagline}`}
                productUrl="/poc/product"
                productImageUrl={
                  activeVariant.color === "Rose"
                    ? "/jawedjeweller/assets/products/prod-r16.webp"
                    : "/jawedjeweller/assets/products/prod-r01.webp"
                }
                priceFormatted={`₹${activeVariant.totalPrice.toLocaleString("en-IN")}`}
                sku={product.sku}
                testIdPrefix="pdp-share"
              />
            </div>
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
                  <span data-testid="poc-metal-value" className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.metalValue.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Diamond Value ({activeVariant.diamondPieces} pcs, {activeVariant.diamondWeightCt} ct):
                  </span>
                  <span data-testid="poc-diamond-value" className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.diamondValue.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Making Charges:</span>
                  <span data-testid="poc-making-charges" className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.makingCharges.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-t border-neutral-100 pt-1.5">
                  <span>Subtotal:</span>
                  <span data-testid="poc-subtotal" className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>GST (3%):</span>
                  <span data-testid="poc-gst" className="font-mono font-medium text-neutral-900">
                    ₹{activeVariant.gstAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-1.5 font-bold text-neutral-900 text-sm">
                  <span>Total Payable:</span>
                  <span data-testid="poc-total-payable" className="font-mono text-amber-800">
                    ₹{activeVariant.totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                data-testid="poc-book-appointment-btn"
                onClick={() => setActiveActionModal("appointment")}
                className="flex-1 min-h-[44px] cursor-pointer rounded-lg bg-neutral-900 py-3 px-4 text-center text-sm font-semibold text-white shadow-xs hover:bg-neutral-800 transition-colors"
              >
                Book Showroom Appointment
              </button>
              <button
                type="button"
                data-testid="poc-enquire-btn"
                onClick={() => setActiveActionModal("enquiry")}
                className="min-h-[44px] cursor-pointer rounded-lg border border-neutral-300 bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                Enquire
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Demonstration Action Feedback Modal */}
      {activeActionModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveActionModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poc-action-modal-title"
            data-testid="poc-action-dialog"
            className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
              Simulated Demonstration Action
            </span>
            <h2
              id="poc-action-modal-title"
              className="mt-3 font-serif text-xl font-bold text-neutral-900"
            >
              {activeActionModal === "appointment"
                ? "Showroom Appointment Request (Demo)"
                : "Product Consultation Enquiry (Demo)"}
            </h2>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              {activeActionModal === "appointment"
                ? `Your simulated private viewing request for ${product.title} (${activeVariant.name}, ₹${activeVariant.totalPrice.toLocaleString("en-IN")}) at our Mumbai, New Delhi, or Bengaluru demo boutiques has been captured locally.`
                : `Your simulated consultation enquiry for ${product.title} (SKU: ${product.sku} • ${activeVariant.name} • ₹${activeVariant.totalPrice.toLocaleString("en-IN")}) has been previewed.`}
            </p>
            <div className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-600">
              <strong>Demonstration Safeguard:</strong> No live booking, CRM, SMS, WhatsApp, or payment system is connected. All showroom details are fictional.
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Link
                to="/catalogue"
                className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                Explore Full Catalogue
              </Link>
              <button
                type="button"
                data-testid="poc-action-dialog-close"
                onClick={() => setActiveActionModal(null)}
                className="min-h-[44px] cursor-pointer rounded-lg bg-neutral-900 px-5 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
