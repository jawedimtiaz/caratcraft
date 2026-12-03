/**
 * Phase 6.4 PDP Product Configurator Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { GoldPurity, MetalType } from "~/types/catalogue";
import type {
  ActiveVariantSelection,
  DiamondQuality,
  ProductDetail,
  VariantPricingResult,
} from "~/types/product-detail";
import {
  getAvailableVariantOptions,
  resolveProductVariant,
} from "~/utils/product-url-state";
import { DiamondQualitySelector } from "./diamond-quality-selector";
import { MetalSelector } from "./metal-selector";
import { PuritySelector } from "./purity-selector";
import { RingSizeGuideModal } from "./ring-size-guide-modal";
import { RingSizeSelector } from "./ring-size-selector";

interface ProductConfiguratorProps {
  product: ProductDetail;
  selection: ActiveVariantSelection;
  onChangeSelection: (newSelection: ActiveVariantSelection) => void;
  onAddToBag: () => void;
  onAddToWishlist: () => void;
  isWishlisted?: boolean;
  hasRingSizeError?: boolean;
  hasUnsupportedUrlParam?: boolean;
  requestedUrlSummary?: string;
  pricing?: VariantPricingResult;
}

export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
  product,
  selection,
  onChangeSelection,
  onAddToBag,
  onAddToWishlist,
  isWishlisted = false,
  hasRingSizeError = false,
  hasUnsupportedUrlParam = false,
  requestedUrlSummary,
  pricing,
}) => {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const sizeGuideTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  const { availableMetals, availablePurities, availableDiamondQualities } =
    React.useMemo(
      () => getAvailableVariantOptions(product, selection),
      [product, selection]
    );

  const variantResolution = React.useMemo(
    () =>
      resolveProductVariant(product, selection, {
        hasUnsupportedUrlParam,
      }),
    [product, selection, hasUnsupportedUrlParam]
  );

  const currentVariantExists = variantResolution.isAvailable;
  const canAddToBag =
    currentVariantExists && (pricing ? pricing.isPurchasable : true);
  const canSaveToWishlist = isWishlisted || currentVariantExists;

  const handleSelectMetal = (metal: MetalType) => {
    const newMatching = product.variants.filter((v) => v.metal === metal);
    let newPurity = selection.purity;
    if (newMatching.length > 0 && !newMatching.some((v) => v.purity === selection.purity)) {
      newPurity = newMatching[0].purity;
    }

    const comboMatching = newMatching.filter((v) => v.purity === newPurity);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }

    onChangeSelection({
      ...selection,
      metal,
      purity: newPurity,
      diamondQuality: newDiamond,
    });
  };

  const handleSelectPurity = (purity: GoldPurity) => {
    const newMatching = product.variants.filter((v) => v.purity === purity);
    let newMetal = selection.metal;
    if (newMatching.length > 0 && !newMatching.some((v) => v.metal === selection.metal)) {
      newMetal = newMatching[0].metal;
    }

    const comboMatching = newMatching.filter((v) => v.metal === newMetal);
    let newDiamond = selection.diamondQuality;
    if (
      comboMatching.length > 0 &&
      newDiamond &&
      !comboMatching.some((v) => v.diamondQuality === newDiamond)
    ) {
      newDiamond = comboMatching[0].diamondQuality;
    }

    onChangeSelection({
      ...selection,
      metal: newMetal,
      purity,
      diamondQuality: newDiamond,
    });
  };

  const handleSelectDiamondQuality = (diamondQuality: DiamondQuality) => {
    onChangeSelection({
      ...selection,
      diamondQuality,
    });
  };

  const handleSelectRingSize = (ringSize: number) => {
    onChangeSelection({
      ...selection,
      ringSize,
    });
  };

  return (
    <section
      data-testid="pdp-configurator-section"
      aria-label="Product Customisation & Options"
      className="flex flex-col gap-4 p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-xs"
    >
      <div className="border-b border-[#F1F5F9] pb-2">
        <h2 className="font-serif text-lg font-bold text-[#0F172A]">
          Configure Your Piece
        </h2>
        <p className="text-xs text-[#64748B]">
          Select metal tone, karat purity, and specifications.
        </p>
      </div>

      {/* 1. Metal Selector */}
      {product.supportedMetals.length > 0 && (
        <MetalSelector
          supportedMetals={product.supportedMetals}
          selectedMetal={selection.metal}
          onSelectMetal={handleSelectMetal}
          availableMetals={availableMetals}
        />
      )}

      {/* 2. Purity Selector */}
      {product.supportedPurities.length > 0 && (
        <PuritySelector
          supportedPurities={product.supportedPurities}
          selectedPurity={selection.purity}
          onSelectPurity={handleSelectPurity}
          availablePurities={availablePurities}
        />
      )}

      {/* 3. Diamond Quality Selector (Only for products supporting diamonds) */}
      {product.supportedDiamondQualities &&
        product.supportedDiamondQualities.length > 0 &&
        selection.diamondQuality && (
          <DiamondQualitySelector
            supportedQualities={product.supportedDiamondQualities}
            selectedQuality={selection.diamondQuality}
            onSelectQuality={handleSelectDiamondQuality}
            availableQualities={availableDiamondQualities}
          />
        )}

      {/* 4. Ring Size Selector (For rings only) */}
      {product.isRing && (
        <RingSizeSelector
          sizeOptions={product.ringSizeOptions}
          selectedSize={selection.ringSize}
          onSelectSize={handleSelectRingSize}
          onOpenGuide={() => setIsSizeGuideOpen(true)}
          hasValidationError={hasRingSizeError}
        />
      )}

      {/* Unsupported variant or unavailable pricing alert */}
      {(!currentVariantExists || (pricing && !pricing.isPurchasable)) && (
        <div
          role="alert"
          data-testid="unsupported-variant-alert"
          className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
        >
          {!currentVariantExists
            ? `This specific configuration combination${requestedUrlSummary ? ` (${requestedUrlSummary})` : ""} is currently unavailable. Please select a supported metal, purity, diamond grade, or ring size.`
            : pricing?.unavailableReason ||
              "Pricing is unavailable for this configuration."}
        </div>
      )}

      {/* 5. Desktop Purchase Action Buttons */}
      <div className="flex items-center gap-3 pt-3 border-t border-[#F1F5F9]">
        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={onAddToWishlist}
          disabled={!canSaveToWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          data-testid="pdp-wishlist-button"
          className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] shrink-0 ${
            !canSaveToWishlist
              ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8] opacity-50 cursor-not-allowed"
              : isWishlisted
              ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
              : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626] hover:border-[#DC2626]/30"
          }`}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "fill-current text-[#DC2626]" : "fill-none stroke-current"}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Primary Add to Bag */}
        <button
          type="button"
          onClick={onAddToBag}
          disabled={!canAddToBag}
          data-testid="pdp-add-to-bag-button"
          className={`flex-1 h-12 px-6 rounded-xl text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            canAddToBag
              ? "bg-[#064E3B] hover:bg-[#064E3B]/90 active:scale-98"
              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
          }`}
        >
          <span>🛍️</span> Add to Bag
        </button>
      </div>

      {/* Ring Size Guide Modal */}
      <RingSizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        triggerRef={sizeGuideTriggerRef}
      />
    </section>
  );
};
