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
} from "~/types/product-detail";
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
}

export const ProductConfigurator: React.FC<ProductConfiguratorProps> = ({
  product,
  selection,
  onChangeSelection,
  onAddToBag,
  onAddToWishlist,
  isWishlisted = false,
  hasRingSizeError = false,
}) => {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const sizeGuideTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  // Compute available purities based on currently selected metal
  const availablePurities = React.useMemo(() => {
    const matchingVariants = product.variants.filter((v) => v.metal === selection.metal);
    if (matchingVariants.length === 0) return product.supportedPurities;
    const purities = new Set(matchingVariants.map((v) => v.purity));
    return product.supportedPurities.filter((p) => purities.has(p));
  }, [product, selection.metal]);

  // Compute available metals based on currently selected purity
  const availableMetals = React.useMemo(() => {
    const matchingVariants = product.variants.filter((v) => v.purity === selection.purity);
    if (matchingVariants.length === 0) return product.supportedMetals;
    const metals = new Set(matchingVariants.map((v) => v.metal));
    return product.supportedMetals.filter((m) => metals.has(m));
  }, [product, selection.purity]);

  // Check if current variant combination is valid
  const currentVariantExists = React.useMemo(() => {
    if (product.variants.length === 0) return true;
    return product.variants.some((v) => {
      const matchMetal = v.metal === selection.metal;
      const matchPurity = v.purity === selection.purity;
      const matchDiamond =
        !selection.diamondQuality ||
        !v.diamondQuality ||
        v.diamondQuality === selection.diamondQuality;
      return matchMetal && matchPurity && matchDiamond;
    });
  }, [product.variants, selection]);

  const handleSelectMetal = (metal: MetalType) => {
    // If current purity is not available in new metal, choose first available
    const newMatching = product.variants.filter((v) => v.metal === metal);
    let newPurity = selection.purity;
    if (newMatching.length > 0 && !newMatching.some((v) => v.purity === selection.purity)) {
      newPurity = newMatching[0].purity;
    }

    onChangeSelection({
      ...selection,
      metal,
      purity: newPurity,
    });
  };

  const handleSelectPurity = (purity: GoldPurity) => {
    // If current metal is not available in new purity, choose first available
    const newMatching = product.variants.filter((v) => v.purity === purity);
    let newMetal = selection.metal;
    if (newMatching.length > 0 && !newMatching.some((v) => v.metal === selection.metal)) {
      newMetal = newMatching[0].metal;
    }

    onChangeSelection({
      ...selection,
      metal: newMetal,
      purity,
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

      {/* Unsupported variant alert if combination is blocked */}
      {!currentVariantExists && (
        <div
          role="alert"
          data-testid="unsupported-variant-alert"
          className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
        >
          This specific configuration combination is currently unavailable. Please select an alternate purity or metal.
        </div>
      )}

      {/* 5. Desktop Purchase Action Buttons */}
      <div className="flex items-center gap-3 pt-3 border-t border-[#F1F5F9]">
        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={onAddToWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          data-testid="pdp-wishlist-button"
          className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309] shrink-0 ${
            isWishlisted
              ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
              : "border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#DC2626] hover:border-[#DC2626]/30"
          }`}
        >
          <svg
            className={`w-5 h-5 ${isWishlisted ? "fill-current text-[#DC2626]" : "fill-none stroke-currentColor"}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Primary Add to Bag */}
        <button
          type="button"
          onClick={onAddToBag}
          disabled={!currentVariantExists}
          data-testid="pdp-add-to-bag-button"
          className={`flex-1 h-12 px-6 rounded-xl text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
            currentVariantExists
              ? "bg-[#064E3B] hover:bg-[#064E3B]/90 active:scale-98"
              : "bg-[#94A3B8] opacity-50 cursor-not-allowed"
          }`}
        >
          <span>🛍️</span> Add to Demonstration Bag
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
