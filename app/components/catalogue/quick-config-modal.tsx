/**
 * Phase 6.5.5 Catalogue In-Place Quick-Config Modal
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import { DiamondQualitySelector } from "~/components/pdp/diamond-quality-selector";
import { MetalSelector } from "~/components/pdp/metal-selector";
import { PuritySelector } from "~/components/pdp/purity-selector";
import { RingSizeSelector } from "~/components/pdp/ring-size-selector";
import { Modal } from "~/components/ui/modal";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  CatalogueProduct,
  GoldPurity,
  MetalType,
} from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";
import type {
  ActiveVariantSelection,
  DiamondQuality,
} from "~/types/product-detail";
import { calculatePriceBreakup, formatCurrencyINR } from "~/utils/product-pricing";
import {
  DIAMOND_TO_SLUG_MAP,
  METAL_TO_SLUG_MAP,
  PURITY_TO_SLUG_MAP,
} from "~/utils/product-url-state";

export interface QuickConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: CatalogueProduct | null;
  initialSelection?: Partial<SelectedConfiguration>;
  onSuccess?: () => void;
  openDrawerOnSuccess?: boolean;
}

export const QuickConfigModal: React.FC<QuickConfigModalProps> = ({
  isOpen,
  onClose,
  product,
  initialSelection,
  onSuccess,
  openDrawerOnSuccess = true,
}) => {
  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();

  // Canonical product detail lookup
  const detail = React.useMemo(() => {
    if (!product) return null;
    return getProductDetailBySlug(product.slug) || null;
  }, [product]);

  // Variant selection state
  const [selection, setSelection] = React.useState<ActiveVariantSelection>({
    metal: "Yellow Gold",
    purity: "18 KT",
    diamondQuality: undefined,
    ringSize: undefined,
  });

  const [hasRingSizeError, setHasRingSizeError] = React.useState(false);
  const [cartError, setCartError] = React.useState<string | null>(null);

  // Initialize selection when product changes or modal opens
  React.useEffect(() => {
    if (detail) {
      setSelection({
        metal: initialSelection?.metal || detail.defaultMetal,
        purity: initialSelection?.purity || detail.defaultPurity,
        diamondQuality: initialSelection?.diamondQuality || detail.defaultDiamondQuality,
        ringSize: initialSelection?.ringSize !== undefined ? initialSelection.ringSize : undefined,
      });
      setHasRingSizeError(false);
      setCartError(null);
    }
  }, [detail, initialSelection, isOpen]);

  if (!isOpen || !product || !detail) {
    return null;
  }

  // Active variant matching current selection
  const activeVariant =
    detail.variants.find((v) => {
      const matchMetal = v.metal === selection.metal;
      const matchPurity = v.purity === selection.purity;
      const matchDiamond =
        !selection.diamondQuality ||
        !v.diamondQuality ||
        v.diamondQuality === selection.diamondQuality;
      return matchMetal && matchPurity && matchDiamond;
    }) || detail.variants[0];

  const currentVariantExists = detail.variants.length === 0 || detail.variants.some((v) => {
    const matchMetal = v.metal === selection.metal;
    const matchPurity = v.purity === selection.purity;
    const matchDiamond =
      !selection.diamondQuality ||
      !v.diamondQuality ||
      v.diamondQuality === selection.diamondQuality;
    return matchMetal && matchPurity && matchDiamond;
  });

  // Calculate pricing breakdown
  const priceBreakup = calculatePriceBreakup(activeVariant, selection.ringSize);

  // Available purities based on currently selected metal
  const availablePurities = detail.variants.filter((v) => v.metal === selection.metal);
  const filteredPurities =
    availablePurities.length > 0
      ? detail.supportedPurities.filter((p) => availablePurities.some((v) => v.purity === p))
      : detail.supportedPurities;

  // Available metals based on currently selected purity
  const availableMetals = detail.variants.filter((v) => v.purity === selection.purity);
  const filteredMetals =
    availableMetals.length > 0
      ? detail.supportedMetals.filter((m) => availableMetals.some((v) => v.metal === m))
      : detail.supportedMetals;

  const handleSelectMetal = (metal: MetalType) => {
    const matching = detail.variants.filter((v) => v.metal === metal);
    let newPurity = selection.purity;
    if (matching.length > 0 && !matching.some((v) => v.purity === selection.purity)) {
      newPurity = matching[0].purity;
    }
    setSelection({ ...selection, metal, purity: newPurity });
    setCartError(null);
  };

  const handleSelectPurity = (purity: GoldPurity) => {
    const matching = detail.variants.filter((v) => v.purity === purity);
    let newMetal = selection.metal;
    if (matching.length > 0 && !matching.some((v) => v.metal === selection.metal)) {
      newMetal = matching[0].metal;
    }
    setSelection({ ...selection, metal: newMetal, purity });
    setCartError(null);
  };

  const handleSelectDiamondQuality = (diamondQuality: DiamondQuality) => {
    setSelection({ ...selection, diamondQuality });
    setCartError(null);
  };

  const handleSelectRingSize = (ringSize: number) => {
    setSelection({ ...selection, ringSize });
    setHasRingSizeError(false);
    setCartError(null);
  };

  // Add to Bag action handler
  const handleAddToBag = () => {
    if (detail.isRing && !selection.ringSize) {
      setHasRingSizeError(true);
      return;
    }

    setHasRingSizeError(false);
    setCartError(null);

    const res = addToCart(
      {
        id: detail.id,
        slug: detail.slug,
        title: detail.title,
        category: detail.category,
        images: detail.images,
        price: priceBreakup.subtotal,
        retailPrice: activeVariant.retailPrice || detail.retailPrice,
        sku: activeVariant.sku || detail.sku,
        isRing: detail.isRing,
      },
      {
        metal: selection.metal,
        purity: selection.purity,
        diamondQuality: selection.diamondQuality,
        ringSize: selection.ringSize,
      },
      1
    );

    if (res.success) {
      onClose();
      if (openDrawerOnSuccess) {
        openMiniCart();
      }
      onSuccess?.();
    } else {
      setCartError(res.error || "Unable to add creation to shopping bag.");
    }
  };

  // Target PDP link with selected configuration parameters
  const pdpUrl = (() => {
    const params = new URLSearchParams();
    if (selection.metal) params.set("metal", METAL_TO_SLUG_MAP[selection.metal] || "yellow-gold");
    if (selection.purity) params.set("purity", PURITY_TO_SLUG_MAP[selection.purity] || "18kt");
    if (selection.diamondQuality) {
      params.set(
        "diamond",
        DIAMOND_TO_SLUG_MAP[selection.diamondQuality] || selection.diamondQuality.toLowerCase()
      );
    }
    if (selection.ringSize) params.set("size", selection.ringSize.toString());
    const qs = params.toString();
    return qs ? `/product/${detail.slug}?${qs}` : `/product/${detail.slug}`;
  })();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Shopping Bag Demonstration Notice — Quick Customisation"
      description="Configure specifications and add to your demonstration shopping bag."
      maxWidth="lg"
    >
      <div data-testid="quick-config-modal-content" className="flex flex-col gap-5 text-xs text-[#0F172A]">
        {/* Product Snapshot Header */}
        <div className="flex gap-4 p-3.5 bg-[#FAF8F5] border border-[#E2E8F0] rounded-xl items-center">
          <div className="w-20 h-20 shrink-0 rounded-lg overflow-hidden border border-[#CBD5E1] bg-white">
            <img
              src={detail.images.primary}
              alt={detail.title}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-serif font-bold text-sm sm:text-base text-[#0F172A] truncate">
              {detail.title}
            </h4>
            <p className="text-[11px] font-mono text-[#64748B]">
              SKU: {activeVariant.sku || detail.sku}
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-bold text-base text-[#064E3B]">
                {formatCurrencyINR(priceBreakup.subtotal)}
              </span>
              {activeVariant.retailPrice > priceBreakup.subtotal && (
                <span className="text-xs text-[#94A3B8] line-through">
                  {formatCurrencyINR(activeVariant.retailPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Configuration Matrix */}
        <div className="flex flex-col gap-4">
          {/* Metal Selector */}
          {detail.supportedMetals.length > 0 && (
            <MetalSelector
              supportedMetals={detail.supportedMetals}
              selectedMetal={selection.metal}
              onSelectMetal={handleSelectMetal}
              availableMetals={filteredMetals}
            />
          )}

          {/* Purity Selector */}
          {detail.supportedPurities.length > 0 && (
            <PuritySelector
              supportedPurities={detail.supportedPurities}
              selectedPurity={selection.purity}
              onSelectPurity={handleSelectPurity}
              availablePurities={filteredPurities}
            />
          )}

          {/* Diamond Quality Selector */}
          {detail.supportedDiamondQualities &&
            detail.supportedDiamondQualities.length > 0 &&
            selection.diamondQuality && (
              <DiamondQualitySelector
                supportedQualities={detail.supportedDiamondQualities}
                selectedQuality={selection.diamondQuality}
                onSelectQuality={handleSelectDiamondQuality}
              />
            )}

          {/* Ring Size Selector (Rings only) */}
          {detail.isRing && (
            <div>
              <RingSizeSelector
                sizeOptions={detail.ringSizeOptions}
                selectedSize={selection.ringSize}
                onSelectSize={handleSelectRingSize}
                onOpenGuide={() => {}}
                hasValidationError={hasRingSizeError}
              />
              {hasRingSizeError && (
                <p
                  role="alert"
                  data-testid="quick-config-ring-size-error"
                  className="mt-1.5 text-xs font-semibold text-[#DC2626]"
                >
                  Please select a ring size to add this ring to your bag.
                </p>
              )}
            </div>
          )}

          {/* Unsupported variant alert */}
          {!currentVariantExists && (
            <div
              role="alert"
              className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
            >
              This combination is currently unavailable. Please select an alternate purity or metal.
            </div>
          )}

          {cartError && (
            <div
              role="alert"
              data-testid="quick-config-cart-error"
              className="p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg text-xs text-[#DC2626] font-medium"
            >
              {cartError}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9]">
          <Link
            to={pdpUrl}
            onClick={onClose}
            data-testid="quick-config-view-pdp-link"
            className="text-xs font-semibold text-[#064E3B] hover:underline"
          >
            View Full Product Details &rarr;
          </Link>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              data-testid="close-demo-modal"
              className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[#CBD5E1] text-[#334155] hover:bg-neutral-50 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!currentVariantExists}
              data-testid="quick-config-add-btn"
              className={`flex-1 sm:flex-initial min-h-[44px] px-6 py-2 rounded-xl text-white text-xs font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                currentVariantExists
                  ? "bg-[#064E3B] hover:bg-[#064E3B]/90"
                  : "bg-neutral-400 opacity-50 cursor-not-allowed"
              }`}
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
