/**
 * Phase 6.5.5 Mini-Cart Slide-In Drawer Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import { Drawer } from "~/components/ui/drawer";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { formatCurrencyINR } from "~/utils/product-pricing";
import { CartEmptyState } from "./cart-empty-state";
import { CartLineItem } from "./cart-line-item";
import { LoyaltyBadge } from "~/components/home/LoyaltyBadge";

export const MiniCartDrawer: React.FC = () => {
  const { items, summary, isHydrated, updateQuantity, removeFromCart } = useCart();
  const { isMiniCartOpen, closeMiniCart } = useCartUI();

  const titleText = React.useMemo(() => {
    if (!isHydrated || summary.totalQuantity === 0) return "Your Shopping Bag (0 Items)";
    return `Your Shopping Bag (${summary.totalQuantity} ${
      summary.totalQuantity === 1 ? "Item" : "Items"
    })`;
  }, [isHydrated, summary.totalQuantity]);

  return (
    <Drawer
      isOpen={isMiniCartOpen}
      onClose={closeMiniCart}
      title={titleText}
      description="Review your handcrafted jewellery selection before proceeding."
      position="right"
      data-testid="mini-cart-drawer"
      footer={
          isHydrated && items.length > 0 ? (
            <div className="flex flex-col gap-3 w-full">
              {/* Loyalty Reward Prompt Badge */}
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-2.5 flex items-center justify-between text-xs">
                <span className="font-medium text-amber-900">Jawed Privilege Club</span>
                <LoyaltyBadge points={4850} tierName="Gold Tier" variant="compact" />
              </div>

              {/* Summary Metrics */}
              <div className="flex flex-col gap-1.5 text-xs text-[#475569] border-b border-[#F1F5F9] pb-2.5">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span
                    data-testid="mini-cart-subtotal"
                    className="font-semibold text-[#0F172A]"
                  >
                    {formatCurrencyINR(summary.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    <span>Simulated GST (3%)</span>
                    <span className="text-[10px] text-[#B45309] font-medium">(Demo)</span>
                  </span>
                  <span
                    data-testid="mini-cart-gst"
                    className="font-semibold text-[#0F172A]"
                  >
                    {formatCurrencyINR(summary.simulatedGst)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-1 font-serif text-sm font-bold text-[#0F172A]">
                  <span>Estimated Total</span>
                  <span
                    data-testid="mini-cart-final-total"
                    className="text-base text-[#064E3B]"
                  >
                    {formatCurrencyINR(summary.finalTotal)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <Link
                  to="/bag"
                  onClick={closeMiniCart}
                  data-testid="mini-cart-view-bag-btn"
                  className="w-full min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#064E3B]/90 text-white text-xs sm:text-sm font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                >
                  View Shopping Bag &rarr;
                </Link>

                <button
                  type="button"
                  onClick={closeMiniCart}
                  data-testid="mini-cart-continue-btn"
                  className="w-full min-h-[44px] flex items-center justify-center px-4 py-2 rounded-xl border border-[#CBD5E1] hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : undefined
        }
      >
        {!isHydrated ? (
          /* Neutral Skeleton Loader */
          <div
            data-testid="mini-cart-loading"
            className="flex flex-col items-center justify-center py-16 text-xs text-[#64748B]"
          >
            <div className="w-8 h-8 border-2 border-[#064E3B]/20 border-t-[#064E3B] rounded-full animate-spin mb-3" />
            Loading your shopping bag...
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag Presentation */
          <CartEmptyState isCompact onCloseDrawer={closeMiniCart} />
        ) : (
          /* Populated Items List */
          <div
            data-testid="mini-cart-items-list"
            className="flex flex-col gap-3 p-1"
          >
            {items.map((item) => (
              <CartLineItem
                key={item.lineItemKey}
                item={item}
                isCompact
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        )}
      </Drawer>
  );
};
