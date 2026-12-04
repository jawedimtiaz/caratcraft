/**
 * Phase 6.5.5 Dedicated Shopping Bag Route (/bag)
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { Link } from "react-router";
import { CartEmptyState } from "~/components/cart/cart-empty-state";
import { CartLineItem } from "~/components/cart/cart-line-item";
import { CartSummary } from "~/components/cart/cart-summary";
import { FooterFoundation } from "~/components/layout/footer-foundation";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Modal } from "~/components/ui/modal";
import { useCart } from "~/context/cart-context";
import { formatCurrencyINR } from "~/utils/product-pricing";

export function meta() {
  return [
    { title: "Shopping Bag — Jawed Jewellers Luxury Collection" },
    {
      name: "description",
      content:
        "Review your handcrafted fine jewellery selections, verify custom configurations, and preview demonstration order totals.",
    },
  ];
}

export default function ShoppingBagRoute() {
  const { items, summary, isHydrated, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = React.useState(false);
  const isCheckoutBlocked = summary.hasUnavailableItems || summary.subtotal <= 0;

  React.useEffect(() => {
    if (isCheckoutBlocked && isCheckoutModalOpen) {
      setIsCheckoutModalOpen(false);
    }
  }, [isCheckoutBlocked, isCheckoutModalOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased">
      <GlobalHeader />

      <main
        id="main-content"
        data-testid="shopping-bag-page"
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      >
        {/* Semantic Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          data-testid="bag-breadcrumbs"
          className="flex items-center gap-2 text-xs text-[#64748B] mb-6"
        >
          <Link to="/" className="hover:text-[#064E3B] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-semibold" aria-current="page">
            Shopping Bag
          </span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
          <div>
            <h1
              data-testid="bag-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight"
            >
              Shopping Bag
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Review your handcrafted fine jewellery designs and preview illustrative order totals.
            </p>
          </div>

          {/* Right Header Actions */}
          {isHydrated && items.length > 0 && (
            <div className="flex items-center gap-3">
              <span
                data-testid="bag-count-badge"
                className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2E8F0] text-xs font-semibold text-[#064E3B]"
              >
                {summary.totalQuantity} {summary.totalQuantity === 1 ? "Piece" : "Pieces"} (
                {summary.uniqueLineCount} {summary.uniqueLineCount === 1 ? "Design" : "Designs"})
              </span>
              <button
                type="button"
                onClick={clearCart}
                data-testid="bag-clear-all"
                className="min-h-[44px] px-3 inline-flex items-center justify-center text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors focus:outline-none focus:underline"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Content Section (Hydration Safe) */}
        {!isHydrated ? (
          /* Neutral Loading Shell */
          <div
            data-testid="bag-loading-state"
            className="flex flex-col items-center justify-center py-20 text-xs text-[#64748B]"
          >
            <div className="w-8 h-8 border-2 border-[#064E3B]/20 border-t-[#064E3B] rounded-full animate-spin mb-3" />
            Loading your shopping bag creations...
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag State */
          <div data-testid="bag-empty-state">
            <CartEmptyState />
          </div>
        ) : (
          /* Populated Asymmetric Desktop / Stacked Mobile Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Line Items (65% width) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div
                data-testid="bag-items-list"
                className="flex flex-col gap-3.5"
              >
                {items.map((item) => (
                  <CartLineItem
                    key={item.lineItemKey}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>

              {/* Navigation Back to Catalogue */}
              <div className="pt-4 flex items-center justify-between text-xs text-[#64748B]">
                <Link
                  to="/catalogue"
                  data-testid="bag-continue-shopping-link"
                  className="inline-flex items-center gap-1 font-semibold text-[#064E3B] hover:underline"
                >
                  &larr; Continue Shopping Fine Jewellery
                </Link>
                <span>Insured demonstration showroom transit</span>
              </div>
            </div>

            {/* Right Column: Sticky Order Summary (35% width) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <CartSummary
                summary={summary}
                onClearCart={clearCart}
                showClearCart={true}
                primaryAction={
                  <div className="flex flex-col gap-2.5">
                    {summary.hasUnavailableItems && (
                      <div
                        role="alert"
                        data-testid="bag-unavailable-checkout-notice"
                        className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-[11px] font-medium text-[#DC2626] leading-relaxed"
                      >
                        Checkout is disabled while unavailable items remain in your bag. Remove all unavailable items to recalculate totals and proceed.
                      </div>
                    )}
                    <button
                      type="button"
                      disabled={isCheckoutBlocked}
                      aria-disabled={isCheckoutBlocked}
                      onClick={() => {
                        if (!isCheckoutBlocked) {
                          setIsCheckoutModalOpen(true);
                        }
                      }}
                      data-testid="btn-proceed-checkout"
                      className={`w-full min-h-[48px] py-3 px-6 rounded-xl font-semibold text-xs sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                        isCheckoutBlocked
                          ? "bg-neutral-300 text-neutral-600 cursor-not-allowed shadow-none"
                          : "bg-[#064E3B] hover:bg-[#064E3B]/90 text-white shadow-md cursor-pointer"
                      }`}
                    >
                      {summary.hasUnavailableItems
                        ? "Remove Unavailable Items to Checkout"
                        : "Proceed to Demonstration Checkout \u2192"}
                    </button>
                  </div>
                }
              />
            </div>
          </div>
        )}
      </main>

      {/* Demonstration Confirmation Dialog */}
      <Modal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        title="Demonstration Checkout Review"
        description="Jawed Jewellers Demonstration Platform Notice"
        maxWidth="md"
      >
        <div data-testid="demo-checkout-dialog" className="space-y-4 text-xs text-[#475569]">
          <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 font-medium space-y-1">
            <p className="font-bold text-sm text-amber-900">
              Illustrative Order Total: {formatCurrencyINR(summary.finalTotal)}
            </p>
            <p className="text-[11px] text-amber-800">
              Includes {summary.totalQuantity} handcrafted fine jewellery {summary.totalQuantity === 1 ? "piece" : "pieces"} with simulated 3% GST.
            </p>
          </div>

          <div className="space-y-2 leading-relaxed">
            <p>
              <strong>Fictional Demonstration Notice:</strong> This is a portfolio demonstration storefront created by Jawed Web Studio.
            </p>
            <ul className="list-disc list-inside space-y-1 text-[#64748B] pl-1">
              <li>No real order is placed or recorded in any production system.</li>
              <li>No payment is collected, charged, or processed.</li>
              <li>No showroom appointment is booked or scheduled.</li>
              <li>This application does not connect to billing, payment gateways, live inventory, or banking systems.</li>
            </ul>
            <p>
              Thank you for exploring the CaratCraft luxury jewellery commerce demonstration.
            </p>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => setIsCheckoutModalOpen(false)}
              data-testid="close-checkout-modal"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold shadow-xs focus:outline-none focus:ring-2 focus:ring-[#B45309]"
            >
              Close Notice
            </button>
          </div>
        </div>
      </Modal>

      <FooterFoundation />
    </div>
  );
}
