import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { SeoHead } from "~/components/layout/SeoHead";
import {
  PREVIOUS_PURCHASE_ORDERS,
  resolveExactCatalogueProductById,
  resolveOrderItemDefaultConfiguration,
  type PreviousPurchaseOrder,
  type OrderedJewelleryLineItem,
  type OrderStatusFilter,
} from "~/components/home/MyOrdersSection";
import { LoyaltyPointsCard } from "~/components/home/LoyaltyPointsCard";
import { LoyaltyBadge } from "~/components/home/LoyaltyBadge";
import { LoyaltyTierBadge } from "~/components/home/LoyaltyTierBadge";
import { LoyaltyTierProgressBar } from "~/components/home/LoyaltyTierProgressBar";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";

type SortField = "date" | "total" | "orderNumber";
type SortDirection = "asc" | "desc";

export function meta() {
  return [
    { title: "Order History & Purchase Archive — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Comprehensive purchase history and insured vault shipment tracking for Jawed Jewellers fine jewellery orders.",
    },
  ];
}

export function loader({ request }: { request: Request }) {
  const reqUrl = new URL(request.url);
  return {
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

export default function OrderHistoryRoute({ loaderData }: { loaderData: { canonicalUrl: string } }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = (searchParams.get("status") as OrderStatusFilter) || "all";
  const [statusFilter, setStatusFilter] = React.useState<OrderStatusFilter>(
    ["all", "delivered", "in-transit", "crafting"].includes(initialStatus) ? initialStatus : "all",
  );
  const [searchQuery, setSearchQuery] = React.useState(searchParams.get("q") || "");
  const [sortField, setSortField] = React.useState<SortField>("date");
  const [sortDirection, setSortDirection] = React.useState<SortDirection>("desc");
  const [expandedOrders, setExpandedOrders] = React.useState<Record<string, boolean>>({
    [PREVIOUS_PURCHASE_ORDERS[0]?.orderNumber ?? ""]: true,
  });
  const [reorderedItemKeys, setReorderedItemKeys] = React.useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();

  const handleToggleExpand = (orderNumber: string) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderNumber]: !prev[orderNumber],
    }));
  };

  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection(field === "date" ? "desc" : "asc");
    }
  };

  const filteredAndSortedOrders = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PREVIOUS_PURCHASE_ORDERS.filter((order) => {
      if (statusFilter !== "all" && order.statusCategory !== statusFilter) {
        return false;
      }
      if (!q) return true;

      const matchesOrderNum = order.orderNumber.toLowerCase().includes(q);
      const matchesCourier = order.courierOrAtelierRef.toLowerCase().includes(q);
      const matchesCity = order.shippingCity.toLowerCase().includes(q);
      const matchesItem = order.items.some(
        (item) => item.title.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q),
      );

      return matchesOrderNum || matchesCourier || matchesCity || matchesItem;
    });

    return [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === "date") {
        // Parse dates or fallback to string comparison
        comparison = new Date(b.purchasedOn).getTime() - new Date(a.purchasedOn).getTime();
      } else if (sortField === "total") {
        comparison = a.totalAmount - b.totalAmount;
      } else if (sortField === "orderNumber") {
        comparison = a.orderNumber.localeCompare(b.orderNumber);
      }
      return sortDirection === "asc" ? -comparison : comparison;
    });
  }, [statusFilter, searchQuery, sortField, sortDirection]);

  const handleReorderItem = (order: PreviousPurchaseOrder, item: OrderedJewelleryLineItem) => {
    const key = `${order.orderNumber}-${item.productId}`;
    const exactProduct = resolveExactCatalogueProductById(item.productId);
    const resolvedDefault = resolveOrderItemDefaultConfiguration(item);
    if (!exactProduct || !resolvedDefault.isPurchasable || !resolvedDefault.configuration) {
      return;
    }

    const res = addToCart(exactProduct, resolvedDefault.configuration, 1);
    if (!res.success) {
      return;
    }
    setReorderedItemKeys((prev) => ({ ...prev, [key]: true }));
    openMiniCart();

    window.setTimeout(() => {
      setReorderedItemKeys((prev) => ({ ...prev, [key]: false }));
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#0F172A] antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title="Order History & Purchase Archive — Jawed Jewellers"
        description="Comprehensive purchase history and insured vault shipment tracking for Jawed Jewellers fine jewellery orders."
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />

      <GlobalHeader badgeText="Insured Vault Orders" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <Container size="lg">
          {/* Page Header */}
          <div className="border-b border-neutral-200/80 pb-6 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#B45309] uppercase">
                  Client Account &amp; Vault Registry
                </span>
                <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight">
                  Order History &amp; Purchase Archive
                </h1>
                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  <LoyaltyBadge points={4850} tierName="Gold Tier" variant="pill" />
                  <LoyaltyTierBadge tier="Gold" points={4850} />
                </div>
                <p className="mt-2 text-sm text-neutral-600 max-w-2xl leading-relaxed">
                  Review complete historical records, BIS hallmarking details, HUID numbers, and insured courier tracking for all your fine jewellery orders.
                </p>
                <div className="mt-4 max-w-xl">
                  <LoyaltyTierProgressBar points={4850} />
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/track-order"
                  className="min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#064E3B] hover:bg-[#043327] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-xs transition-colors"
                >
                  Track Active Order &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Loyalty Points Rewards Section */}
          <div className="mb-8">
            <LoyaltyPointsCard initialPoints={4850} tierName="Jawed Privilege Gold Tier" lifetimeSpent={485000} />
          </div>

          {/* Filter Tabs & Search Bar */}
          <div className="mt-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-1.5 bg-neutral-100 p-1 rounded-lg border border-neutral-200/80"
                role="tablist"
                aria-label="Order status filter tabs"
              >
                {[
                  { id: "all", label: "All Orders" },
                  { id: "delivered", label: "Delivered" },
                  { id: "in-transit", label: "In Transit" },
                  { id: "crafting", label: "Crafting" },
                ].map((tab) => {
                  const isActive = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setStatusFilter(tab.id as OrderStatusFilter);
                        const nextParams = new URLSearchParams(searchParams);
                        if (tab.id === "all") nextParams.delete("status");
                        else nextParams.set("status", tab.id);
                        setSearchParams(nextParams, { replace: true });
                      }}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-[#064E3B] shadow-xs font-bold"
                          : "text-neutral-600 hover:text-[#0F172A] hover:bg-white/50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search order #, item, city..."
                  className="w-full min-h-[42px] pl-9 pr-4 rounded-lg border border-neutral-300 bg-white text-xs text-[#0F172A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                />
                <svg
                  className="absolute left-3 top-3 w-4 h-4 text-neutral-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

          {/* Sort Controls Bar */}
          <div className="flex items-center justify-between bg-white border border-neutral-200/90 rounded-t-xl px-4 sm:px-6 py-3 text-xs text-neutral-600">
            <span className="font-semibold text-neutral-800">
              Showing {filteredAndSortedOrders.length} of {PREVIOUS_PURCHASE_ORDERS.length} Orders
            </span>

            <div className="flex items-center gap-3">
              <span className="text-neutral-500">Sort by:</span>
              <button
                type="button"
                onClick={() => handleSortChange("date")}
                className={`font-semibold hover:text-[#064E3B] transition-colors ${
                  sortField === "date" ? "text-[#064E3B] underline underline-offset-4" : ""
                }`}
              >
                Date {sortField === "date" && (sortDirection === "desc" ? "↓" : "↑")}
              </button>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <button
                type="button"
                onClick={() => handleSortChange("total")}
                className={`font-semibold hover:text-[#064E3B] transition-colors ${
                  sortField === "total" ? "text-[#064E3B] underline underline-offset-4" : ""
                }`}
              >
                Total Amount {sortField === "total" && (sortDirection === "desc" ? "↓" : "↑")}
              </button>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <button
                type="button"
                onClick={() => handleSortChange("orderNumber")}
                className={`font-semibold hover:text-[#064E3B] transition-colors ${
                  sortField === "orderNumber" ? "text-[#064E3B] underline underline-offset-4" : ""
                }`}
              >
                Order # {sortField === "orderNumber" && (sortDirection === "desc" ? "↓" : "↑")}
              </button>
            </div>
          </div>

          {/* Orders Table / List */}
          {filteredAndSortedOrders.length === 0 ? (
            <div className="bg-white border border-t-0 border-neutral-200/90 rounded-b-xl p-12 text-center">
              <p className="font-serif text-lg text-neutral-700">No purchase orders found matching your criteria.</p>
              <p className="mt-1 text-xs text-neutral-500">Try adjusting your search query or status filter above.</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setSearchQuery("");
                  setSearchParams(new URLSearchParams(), { replace: true });
                }}
                className="mt-5 min-h-[40px] px-4 rounded-md bg-[#064E3B] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="bg-white border border-t-0 border-neutral-200/90 rounded-b-xl divide-y divide-neutral-200/80 shadow-sm">
              {filteredAndSortedOrders.map((order) => {
                const isExpanded = Boolean(expandedOrders[order.orderNumber]);
                const badgeColor =
                  order.statusCategory === "delivered"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : order.statusCategory === "in-transit"
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-blue-50 text-blue-800 border-blue-200";

                return (
                  <div key={order.orderNumber} className="p-6 transition-colors hover:bg-neutral-50/50">
                    {/* Order Summary Row */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                        <div>
                          <span className="text-[11px] text-neutral-500 block">Order Number</span>
                          <span className="font-mono font-bold text-sm text-[#0F172A]">
                            {order.orderNumber}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-neutral-500 block">Purchased On</span>
                          <span className="text-xs font-medium text-neutral-800">
                            {order.purchasedOn}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-neutral-500 block">Shipping Destination</span>
                          <span className="text-xs font-medium text-neutral-800">
                            {order.shippingCity}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-neutral-500 block">Total Amount</span>
                          <span className="font-mono font-semibold text-xs text-[#064E3B]">
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between lg:justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border ${badgeColor}`}
                        >
                          {order.statusLabel}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleToggleExpand(order.orderNumber)}
                          aria-expanded={isExpanded}
                          className="min-h-[38px] px-3.5 rounded-md border border-neutral-300 bg-white hover:bg-neutral-100 text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "Hide Details" : `View ${order.items.length} Items`}</span>
                          <svg
                            className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Expandable Order Items & Tracking Details */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-neutral-200/80 bg-[#FCFBF9] -mx-6 -mb-6 p-6 rounded-b-xl space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-neutral-600 bg-white p-4 rounded-lg border border-neutral-200/80">
                          <div>
                            <span className="font-semibold text-neutral-800 block mb-0.5">Fulfillment &amp; Courier:</span>
                            <span className="font-mono text-neutral-700">{order.courierOrAtelierRef}</span>
                            <p className="mt-1 text-[11px] text-neutral-500">{order.statusDetail}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-neutral-800 block mb-0.5">Payment Method:</span>
                            <span>{order.paymentMethod} (Verified Insured)</span>
                            <p className="mt-1 text-[11px] text-neutral-500">Includes BIS Hallmarking Certificate &amp; Vault Warranty</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-serif text-sm font-semibold text-[#0F172A]">
                            Ordered Jewellery Pieces ({order.items.length})
                          </h4>

                          <div className="divide-y divide-neutral-200 bg-white rounded-lg border border-neutral-200 overflow-hidden">
                            {order.items.map((item) => {
                              const imgKey = `${order.orderNumber}-${item.productId}`;
                              const isImgFailed = failedImages[imgKey];
                              const reorderKey = `${order.orderNumber}-${item.productId}`;
                              const isReordered = reorderedItemKeys[reorderKey];

                              return (
                                <div key={item.productId} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                  <div className="flex items-start sm:items-center gap-4">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-neutral-100 border border-neutral-200 shrink-0 overflow-hidden">
                                      {isImgFailed ? (
                                        <div className="w-full h-full flex items-center justify-center p-1 text-[10px] text-center text-neutral-500">
                                          {item.title}
                                        </div>
                                      ) : (
                                        <img
                                          src={item.imageSrc}
                                          alt={item.imageAlt}
                                          loading="lazy"
                                          onError={() => setFailedImages((prev) => ({ ...prev, [imgKey]: true }))}
                                          className="w-full h-full object-cover object-center"
                                        />
                                      )}
                                    </div>

                                    <div className="min-w-0">
                                      <Link
                                        to={`/product/${item.slug}`}
                                        className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#064E3B] transition-colors block truncate"
                                      >
                                        {item.title}
                                      </Link>
                                      <p className="text-xs text-neutral-500 mt-0.5">{item.specification}</p>
                                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                                        <span className="font-mono bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-700">
                                          SKU: {item.sku}
                                        </span>
                                        <span className="font-mono bg-amber-50 text-amber-900 px-1.5 py-0.5 rounded border border-amber-200/60">
                                          {item.huidCode}
                                        </span>
                                        <span>Qty: {item.quantity}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                                    <div className="text-right">
                                      <span className="font-mono font-semibold text-sm text-[#0F172A] block">
                                        {item.unitPrice !== null
                                          ? `₹${(item.unitPrice * item.quantity).toLocaleString("en-IN")}`
                                          : "Not recorded"}
                                      </span>
                                      <span className="text-[11px] text-neutral-500">
                                        {item.unitPrice !== null
                                          ? `₹${item.unitPrice.toLocaleString("en-IN")} each`
                                          : "Not recorded"}
                                      </span>
                                    </div>

                                    {(() => {
                                      const isItemPurchasable =
                                        resolveOrderItemDefaultConfiguration(item).isPurchasable;
                                      return (
                                        <button
                                          type="button"
                                          disabled={!isItemPurchasable}
                                          onClick={() => handleReorderItem(order, item)}
                                          className={`min-h-[40px] px-4 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 ${
                                            !isItemPurchasable
                                              ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                                              : isReordered
                                                ? "bg-emerald-700 text-white cursor-pointer"
                                                : "bg-[#064E3B] hover:bg-[#043327] text-white cursor-pointer"
                                          }`}
                                        >
                                          {!isItemPurchasable ? (
                                            <span>Unavailable</span>
                                          ) : isReordered ? (
                                            <>
                                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                              </svg>
                                              <span>Added to Bag</span>
                                            </>
                                          ) : (
                                            <span>Reorder Item</span>
                                          )}
                                        </button>
                                      );
                                    })()}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  );
}
