/**
 * Phase 6.4 PDP Demonstration Feedback Modal
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { ActiveVariantSelection, ProductDetail } from "~/types/product-detail";
import { formatCurrencyINR } from "~/utils/product-pricing";

interface DemonstrationFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionType: "bag" | "wishlist";
  product: ProductDetail;
  selection: ActiveVariantSelection;
  activePrice: number;
}

export const DemonstrationFeedbackModal: React.FC<DemonstrationFeedbackModalProps> = ({
  isOpen,
  onClose,
  actionType,
  product,
  selection,
  activePrice,
}) => {
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-feedback-title"
      data-testid="pdp-demo-feedback-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
    >
      <div className="relative max-w-md w-full bg-white rounded-2xl shadow-2xl p-6 flex flex-col gap-4 border border-[#E2E8F0]">
        {/* Header Icon & Title */}
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${
              actionType === "bag"
                ? "bg-[#064E3B]/10 text-[#064E3B]"
                : "bg-[#DC2626]/10 text-[#DC2626]"
            }`}
          >
            {actionType === "bag" ? "🛍️" : "❤️"}
          </div>
          <div>
            <h3
              id="demo-feedback-title"
              data-testid="demo-feedback-title"
              className="font-serif text-lg font-bold text-[#0F172A]"
            >
              {actionType === "bag" ? "Added to Demonstration Bag" : "Saved to Demonstration Wishlist"}
            </h3>
            <p className="text-xs text-[#64748B]">Jawed Jewellers Demonstration Storefront</p>
          </div>
        </div>

        {/* Selected Product Configuration Snapshot */}
        <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E2E8F0] text-xs flex flex-col gap-1.5">
          <span className="font-semibold text-[#0F172A]">{product.title}</span>
          <div className="flex items-center gap-2 text-[#475569] flex-wrap">
            <span>Metal: <strong>{selection.metal}</strong></span>
            <span>•</span>
            <span>Purity: <strong>{selection.purity}</strong></span>
            {selection.diamondQuality && (
              <>
                <span>•</span>
                <span>Diamond: <strong>{selection.diamondQuality}</strong></span>
              </>
            )}
            {product.isRing && selection.ringSize && (
              <>
                <span>•</span>
                <span>Size: <strong>{selection.ringSize}</strong></span>
              </>
            )}
          </div>
          <div className="text-sm font-bold text-[#064E3B] pt-1">
            {formatCurrencyINR(activePrice)}
          </div>
        </div>

        {/* Phase 6.5 Notice */}
        <div
          data-testid="phase-6-5-notice"
          className="p-3 bg-[#FEF3C7]/50 rounded-lg border border-[#FDE68A] text-xs text-[#92400E] leading-relaxed"
        >
          <strong>Demonstration Storefront Notice:</strong> Full persistent shopping bag, wishlist drawers, and order checkout are scheduled for <strong>Phase 6.5</strong>. No live purchase or payment will be made.
        </div>

        {/* Close CTA */}
        <div className="flex justify-end pt-2">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            data-testid="feedback-modal-close-button"
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold shadow-xs focus:outline-none focus:ring-2 focus:ring-[#B45309]"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
};
