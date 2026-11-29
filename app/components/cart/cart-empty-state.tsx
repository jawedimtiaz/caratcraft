/**
 * Phase 6.5.5 Shopping Bag Luxury Empty State
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";

export interface CartEmptyStateProps {
  onCloseDrawer?: () => void;
  isCompact?: boolean;
}

export const CartEmptyState: React.FC<CartEmptyStateProps> = ({
  onCloseDrawer,
  isCompact = false,
}) => {
  return (
    <div
      data-testid="cart-empty-state"
      className={`flex flex-col items-center justify-center text-center ${
        isCompact ? "py-10 px-4" : "py-16 sm:py-24 px-4 max-w-md mx-auto"
      }`}
    >
      <div
        className={`rounded-full bg-[#FAF8F5] border border-[#E2E8F0] flex items-center justify-center text-[#B45309] shadow-xs mb-4 ${
          isCompact ? "w-14 h-14 text-2xl" : "w-16 h-16 text-3xl"
        }`}
        aria-hidden="true"
      >
        🛍️
      </div>

      <h3
        data-testid="cart-empty-title"
        className={`font-serif font-bold text-[#0F172A] ${
          isCompact ? "text-base sm:text-lg mb-1.5" : "text-xl sm:text-2xl mb-2"
        }`}
      >
        Your Demonstration Bag is Empty
      </h3>

      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-6 max-w-xs sm:max-w-sm">
        You have not added any fine jewellery pieces to your bag yet. Explore our handcrafted
        solid gold, platinum, and brilliant diamond designs to curate your selection.
      </p>

      <Link
        to="/catalogue"
        onClick={onCloseDrawer}
        data-testid="cart-empty-browse-btn"
        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#064E3B]/90 text-white font-semibold text-xs sm:text-sm shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309]"
      >
        Explore Full Catalogue &rarr;
      </Link>
    </div>
  );
};
