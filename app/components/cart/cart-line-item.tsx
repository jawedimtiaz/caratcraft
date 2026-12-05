/**
 * Phase 6.5.5 Reusable Cart Line Item Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import type { CartItem } from "~/types/commerce";
import { formatCurrencyINR } from "~/utils/product-pricing";
import {
  DIAMOND_TO_SLUG_MAP,
  METAL_TO_SLUG_MAP,
  PURITY_TO_SLUG_MAP,
} from "~/utils/product-url-state";

export interface CartLineItemProps {
  item: CartItem;
  onUpdateQuantity: (lineItemKey: string, nextQuantity: number) => void;
  onRemove: (lineItemKey: string) => void;
  isCompact?: boolean;
}

export const CartLineItem: React.FC<CartLineItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
  isCompact = false,
}) => {
  // Construct URL with query parameters preserving the exact configuration
  const productUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (item.configuration.metal) {
      params.set(
        "metal",
        METAL_TO_SLUG_MAP[item.configuration.metal] || "yellow-gold"
      );
    }
    if (item.configuration.purity) {
      params.set(
        "purity",
        PURITY_TO_SLUG_MAP[item.configuration.purity] || "18kt"
      );
    }
    if (item.configuration.diamondQuality) {
      params.set(
        "diamond",
        DIAMOND_TO_SLUG_MAP[item.configuration.diamondQuality] ||
          item.configuration.diamondQuality.toLowerCase()
      );
    }
    if (item.configuration.ringSize) {
      params.set("size", item.configuration.ringSize.toString());
    }
    const qs = params.toString();
    return qs ? `/product/${item.productSlug}?${qs}` : `/product/${item.productSlug}`;
  }, [item]);

  const lineTotal = item.canonicalUnitPrice * item.quantity;
  const isMaxQuantity = item.quantity >= 5;
  const hasDiscount = item.retailPriceSnapshot > item.canonicalUnitPrice;

  return (
    <article
      data-testid={`cart-line-item-${item.lineItemKey}`}
      className={`relative flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-[#E2E8F0] rounded-xl transition-all ${
        !item.isAvailable ? "opacity-75 bg-neutral-50/80" : ""
      }`}
    >
      {/* 1. Thumbnail Media */}
      <div
        className={`relative shrink-0 rounded-lg overflow-hidden bg-[#FAF8F5] border border-[#E2E8F0] ${
          isCompact ? "w-20 h-20" : "w-24 h-24 sm:w-28 sm:h-28"
        }`}
      >
        <img
          src={item.primaryImage}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        {!item.isAvailable && (
          <span className="absolute inset-0 bg-neutral-900/60 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider text-center px-1">
            Unavailable
          </span>
        )}
      </div>

      {/* 2. Item Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          {/* Header Row: Title and Remove */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="font-serif font-bold text-sm sm:text-base text-[#0F172A] truncate">
                <Link
                  to={productUrl}
                  className="hover:text-[#B45309] transition-colors focus:outline-none focus:underline"
                >
                  {item.title}
                </Link>
              </h4>
              {item.sku && (
                <p className="text-[11px] font-mono text-[#64748B] mt-0.5">
                  SKU: {item.sku}
                </p>
              )}
              {item.isAvailable && (
                <p
                  data-testid={`cart-pre-gst-label-${item.lineItemKey}`}
                  className="text-[10px] font-medium text-[#64748B] mt-0.5"
                >
                  Pre-GST Demo Price
                </p>
              )}
            </div>

            {/* Remove Action Button */}
            <button
              type="button"
              onClick={() => onRemove(item.lineItemKey)}
              aria-label={`Remove ${item.title} from shopping bag`}
              data-testid={`cart-item-remove-${item.lineItemKey}`}
              className="cursor-pointer p-2 -mr-1 -mt-1 min-w-[44px] min-h-[44px] flex items-center justify-center text-neutral-400 hover:text-[#DC2626] transition-colors rounded-lg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B45309]"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>

          {/* Configuration Specs Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[11px] text-[#475569]">
            <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2E8F0] rounded font-medium">
              {item.configuration.purity} {item.configuration.metal}
            </span>
            {item.configuration.diamondQuality && (
              <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2E8F0] rounded font-medium">
                {item.configuration.diamondQuality} Diamond
              </span>
            )}
            {item.configuration.ringSize !== undefined && (
              <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2E8F0] rounded font-medium">
                Size {item.configuration.ringSize}
              </span>
            )}
          </div>

          {/* Price Drift and Availability Warnings */}
          {item.priceChangeStatus === "increased" && (
            <div
              role="status"
              data-testid="price-increase-alert"
              className="mt-2 p-1.5 px-2 bg-amber-50 border border-amber-200 rounded text-[11px] font-medium text-amber-900"
            >
              Price revised from {formatCurrencyINR(item.unitPriceSnapshot)} to{" "}
              {formatCurrencyINR(item.canonicalUnitPrice)} as the current demo price.
            </div>
          )}

          {item.priceChangeStatus === "decreased" && (
            <div
              role="status"
              data-testid="price-drop-alert"
              className="mt-2 p-1.5 px-2 bg-emerald-50 border border-emerald-200 rounded text-[11px] font-medium text-[#064E3B]"
            >
              Price dropped by{" "}
              {formatCurrencyINR(item.unitPriceSnapshot - item.canonicalUnitPrice)}!
            </div>
          )}

          {!item.isAvailable && (
            <div
              role="alert"
              data-testid="item-unavailable-alert"
              className="mt-2 p-1.5 px-2 bg-red-50 border border-red-200 rounded text-[11px] font-medium text-[#DC2626]"
            >
              This creation is currently unavailable or out of stock. It is excluded from payable totals.
            </div>
          )}
        </div>

        {/* 3. Footer Row: Pricing & Stepper */}
        <div className="flex items-end justify-between gap-2 mt-3 pt-2.5 border-t border-[#F1F5F9]">
          {/* Price Column */}
          <div className="flex flex-col">
            {item.isAvailable ? (
              <>
                <div className="flex items-baseline gap-1.5">
                  <span
                    data-testid={`line-total-${item.lineItemKey}`}
                    className="font-bold text-sm sm:text-base text-[#0F172A]"
                  >
                    {formatCurrencyINR(lineTotal)}
                  </span>
                  {hasDiscount && (
                    <span className="text-[11px] text-[#94A3B8] line-through">
                      {formatCurrencyINR(item.retailPriceSnapshot * item.quantity)}
                    </span>
                  )}
                </div>
                {item.quantity > 1 && (
                  <span className="text-[11px] text-[#64748B]">
                    {formatCurrencyINR(item.canonicalUnitPrice)} each
                  </span>
                )}
              </>
            ) : (
              <span
                data-testid={`line-total-${item.lineItemKey}`}
                className="font-bold text-sm sm:text-base text-[#DC2626]"
              >
                Unavailable
              </span>
            )}
          </div>

          {/* Stepper Controls (Enforcing >= 44x44px touch target on mobile & desktop) */}
          <div className="flex items-center border border-[#CBD5E1] rounded-lg overflow-hidden bg-white shadow-2xs">
            <button
              type="button"
              disabled={!item.isAvailable}
              onClick={() => onUpdateQuantity(item.lineItemKey, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.title}`}
              aria-disabled={!item.isAvailable}
              data-testid={`qty-decrease-${item.lineItemKey}`}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                !item.isAvailable
                  ? "opacity-30 cursor-not-allowed text-neutral-400 bg-neutral-50"
                  : "cursor-pointer text-neutral-600 hover:text-[#064E3B] hover:bg-neutral-50"
              }`}
            >
              <span className="text-base font-bold leading-none">&minus;</span>
            </button>

            <span
              data-testid={`cart-item-qty-${item.lineItemKey}`}
              className="min-w-[36px] sm:min-w-[40px] min-h-[44px] flex items-center justify-center text-xs sm:text-sm font-semibold text-[#0F172A] border-x border-[#CBD5E1] bg-[#FAF8F5]"
            >
              {item.quantity}
            </span>

            <button
              type="button"
              disabled={!item.isAvailable || isMaxQuantity}
              onClick={() => onUpdateQuantity(item.lineItemKey, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
              aria-disabled={!item.isAvailable || isMaxQuantity}
              title={
                !item.isAvailable
                  ? "Unavailable item cannot be updated"
                  : isMaxQuantity
                  ? "Maximum limit of 5 units reached"
                  : undefined
              }
              data-testid={`qty-increase-${item.lineItemKey}`}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                !item.isAvailable || isMaxQuantity
                  ? "opacity-30 cursor-not-allowed text-neutral-400 bg-neutral-50"
                  : "cursor-pointer text-neutral-600 hover:text-[#064E3B] hover:bg-neutral-50"
              }`}
            >
              <span className="text-base font-bold leading-none">&#43;</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
