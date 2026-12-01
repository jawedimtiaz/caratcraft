import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { getProductDetailBySlug } from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";
import type { SelectedConfiguration } from "~/types/commerce";

export type OrderStatusFilter = "all" | "delivered" | "in-transit" | "crafting";

export interface OrderedJewelleryLineItem {
  productId: string;
  slug: string;
  title: string;
  sku: string;
  specification: string;
  huidCode: string;
  quantity: number;
  unitPrice: number;
  imageSrc: string;
  imageAlt: string;
  catalogueProduct: CatalogueProduct;
}

export interface PreviousPurchaseOrder {
  orderNumber: string;
  purchasedOn: string;
  statusCategory: Exclude<OrderStatusFilter, "all">;
  statusLabel: string;
  statusDetail: string;
  courierOrAtelierRef: string;
  paymentMethod: string;
  shippingCity: string;
  totalAmount: number;
  items: OrderedJewelleryLineItem[];
}

function resolveCatalogueProductById(id: string, fallbackIndex = 0): CatalogueProduct {
  return (
    SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === id) ??
    SYNTHETIC_CATALOGUE_PRODUCTS[fallbackIndex] ??
    SYNTHETIC_CATALOGUE_PRODUCTS[0]
  );
}

function buildLineItem(
  productId: string,
  fallbackIndex: number,
  quantity: number,
  huidCode: string,
  customPrice?: number,
): OrderedJewelleryLineItem {
  const product = resolveCatalogueProductById(productId, fallbackIndex);
  const specParts = [
    `${product.purity} ${product.metal}`,
    product.gemstone && product.gemstone !== "None" ? product.gemstone : null,
    `${product.weightGrams.toFixed(1)}g`,
  ].filter(Boolean);

  return {
    productId: product.id,
    slug: product.slug,
    title: product.title,
    sku: product.sku,
    specification: specParts.join(" · "),
    huidCode,
    quantity,
    unitPrice: customPrice ?? product.price,
    imageSrc: product.images.primary,
    imageAlt: product.images.altText || product.title,
    catalogueProduct: product,
  };
}

export const PREVIOUS_PURCHASE_ORDERS: PreviousPurchaseOrder[] = [
  {
    orderNumber: "JJ-ORD-1042",
    purchasedOn: "28 Nov 2026",
    statusCategory: "in-transit",
    statusLabel: "In Insured Vault Transit",
    statusDetail: "Expected delivery within 24–48 hours · New Delhi",
    courierOrAtelierRef: "Sequel Logistics #JJ-88412",
    paymentMethod: "Insured Bank Wire",
    shippingCity: "Defence Colony, New Delhi",
    totalAmount: 73619,
    items: [buildLineItem("prod-r01", 0, 1, "HUID-84K9M2", 73619)],
  },
  {
    orderNumber: "JJ-ORD-2089",
    purchasedOn: "25 Nov 2026",
    statusCategory: "crafting",
    statusLabel: "Atelier Crafting & Assay",
    statusDetail: "Final BIS hallmarking & ultrasonic polish · Mumbai Studio",
    courierOrAtelierRef: "Bench Dossier #AT-409",
    paymentMethod: "Split Showroom Deposit",
    shippingCity: "Indiranagar, Bengaluru",
    totalAmount: 138500,
    items: [
      buildLineItem("prod-r02", 1, 1, "HUID-91P4L8", 76500),
      buildLineItem("prod-r04", 3, 1, "HUID-91P4L9", 62000),
    ],
  },
  {
    orderNumber: "JJ-ORD-3115",
    purchasedOn: "14 Nov 2026",
    statusCategory: "delivered",
    statusLabel: "Delivered & Signed",
    statusDetail: "Handed over on 17 Nov 2026 · OTP Verified",
    courierOrAtelierRef: "Sequel Logistics #JJ-77109",
    paymentMethod: "UPI / NetBanking",
    shippingCity: "Bandra West, Mumbai",
    totalAmount: 49800,
    items: [buildLineItem("prod-r03", 2, 1, "HUID-62T7V1", 49800)],
  },
  {
    orderNumber: "JJ-ORD-2940",
    purchasedOn: "02 Nov 2026",
    statusCategory: "delivered",
    statusLabel: "Delivered & Signed",
    statusDetail: "Handed over on 05 Nov 2026 · OTP Verified",
    courierOrAtelierRef: "BlueDart Armored #BD-55301",
    paymentMethod: "Credit Card EMI",
    shippingCity: "Jubilee Hills, Hyderabad",
    totalAmount: 115200,
    items: [
      buildLineItem("prod-e01", 16, 1, "HUID-33N8Q4"),
      buildLineItem("prod-n01", 32, 1, "HUID-33N8Q5"),
    ],
  },
  {
    orderNumber: "JJ-ORD-2718",
    purchasedOn: "19 Oct 2026",
    statusCategory: "delivered",
    statusLabel: "Delivered & Signed",
    statusDetail: "Handed over on 22 Oct 2026 · Flagship Pickup",
    courierOrAtelierRef: "Zaveri Bazaar Vault Receipt #ZB-118",
    paymentMethod: "Gold Exchange + Card",
    shippingCity: "South Mumbai Flagship",
    totalAmount: 94600,
    items: [buildLineItem("prod-b01", 48, 1, "HUID-19W5C7", 94600)],
  },
];

function resolveDefaultConfiguration(product: CatalogueProduct): SelectedConfiguration {
  const detail = getProductDetailBySlug(product.slug);
  const firstVariant = detail?.variants.find((v) => v.inStock) ?? detail?.variants[0];
  const isRing = detail
    ? detail.isRing
    : product.category === "rings" || product.category === "solitaires";

  return {
    metal: firstVariant?.metal ?? detail?.defaultMetal ?? product.metal,
    purity: firstVariant?.purity ?? detail?.defaultPurity ?? product.purity,
    diamondQuality: firstVariant?.diamondQuality ?? detail?.defaultDiamondQuality,
    ringSize: isRing
      ? (detail?.defaultRingSize ?? detail?.ringSizeOptions?.[0]?.size ?? 12)
      : undefined,
  };
}

const FILTER_TABS: { id: OrderStatusFilter; label: string }[] = [
  { id: "all", label: "All Purchases" },
  { id: "delivered", label: "Delivered" },
  { id: "in-transit", label: "In Transit" },
  { id: "crafting", label: "Atelier Crafting" },
];

export const MyOrdersSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = React.useState<OrderStatusFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [expandedOrderId, setExpandedOrderId] = React.useState<string | null>(
    "JJ-ORD-1042",
  );
  const [reorderedIds, setReorderedIds] = React.useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const { addToCart } = useCart();
  const { openMiniCart } = useCartUI();

  const filteredOrders = React.useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PREVIOUS_PURCHASE_ORDERS.filter((order) => {
      if (statusFilter !== "all" && order.statusCategory !== statusFilter) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        order.orderNumber,
        order.purchasedOn,
        order.statusLabel,
        order.shippingCity,
        ...order.items.map((it) => `${it.title} ${it.specification} ${it.sku}`),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [statusFilter, searchQuery]);

  const handleReorderOrder = (order: PreviousPurchaseOrder) => {
    let addedAny = false;
    for (const lineItem of order.items) {
      const config = resolveDefaultConfiguration(lineItem.catalogueProduct);
      const res = addToCart(lineItem.catalogueProduct, config, lineItem.quantity);
      if (res.success) {
        addedAny = true;
      }
    }

    if (addedAny) {
      setReorderedIds((prev) => ({ ...prev, [order.orderNumber]: true }));
      openMiniCart();
      window.setTimeout(() => {
        setReorderedIds((prev) => ({ ...prev, [order.orderNumber]: false }));
      }, 2000);
    }
  };

  const toggleExpandOrder = (orderNumber: string) => {
    setExpandedOrderId((prev) => (prev === orderNumber ? null : orderNumber));
  };

  const totalSpent = React.useMemo(
    () =>
      PREVIOUS_PURCHASE_ORDERS.reduce(
        (acc, ord) =>
          acc +
          ord.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
        0,
      ),
    [],
  );

  return (
    <section
      id="my-orders"
      aria-labelledby="my-orders-heading"
      data-testid="my-orders-section"
      className="py-14 sm:py-16 bg-white border-t border-neutral-200 font-sans scroll-mt-24"
    >
      <Container size="lg">
        {/* Section Heading & Summary Ledger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#b45309]">
              Client Purchase Archive · BIS Hallmarked Jewellery Dossier
            </p>
            <h2
              id="my-orders-heading"
              data-testid="my-orders-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#064e3b] mt-1 text-balance"
            >
              My Orders
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 max-w-2xl">
              Review your previous fine jewellery purchases, live atelier hallmarking and insured dispatch statuses, and itemized piece specifications.
            </p>
          </div>

          {/* Unboxed Summary Metrics */}
          <div
            data-testid="my-orders-summary-metrics"
            className="flex flex-wrap items-center gap-3 text-xs text-neutral-600 border-t lg:border-t-0 pt-3 lg:pt-0 border-neutral-200"
          >
            <span>
              <strong className="font-mono tabular-nums text-[#0f172a]">
                {PREVIOUS_PURCHASE_ORDERS.length}
              </strong>{" "}
              Previous Purchases
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-mono tabular-nums text-[#0f172a]">
                {PREVIOUS_PURCHASE_ORDERS.reduce(
                  (count, o) => count + o.items.length,
                  0,
                )}
              </strong>{" "}
              Certified Pieces
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Archive Value{" "}
              <strong className="font-mono tabular-nums text-[#064e3b]">
                ₹{totalSpent.toLocaleString("en-IN")}
              </strong>
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-neutral-200">
          {/* Interactive Status Segmented Tabs */}
          <div
            role="group"
            aria-label="Filter orders by status"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF8F5] border border-neutral-200 rounded-lg"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  aria-pressed={isActive}
                  data-testid={`my-orders-filter-${tab.id}`}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                    isActive
                      ? "bg-[#064e3b] text-white shadow-2xs"
                      : "text-neutral-700 hover:text-[#064e3b] hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Filter by Order ID or Item Name */}
          <div className="relative w-full sm:w-64">
            <label htmlFor="my-orders-search-input" className="sr-only">
              Filter orders by order number or item name
            </label>
            <input
              id="my-orders-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by order # or item..."
              data-testid="my-orders-search-input"
              className="w-full min-h-[40px] pl-3.5 pr-8 py-1.5 text-xs rounded-lg border border-neutral-300 bg-[#FAF8F5] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:bg-white focus:border-[#064e3b] focus:ring-2 focus:ring-[#b45309]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear order filter"
                data-testid="my-orders-search-clear"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Clean Responsive Orders Table */}
        <div className="mt-4 rounded-xl border border-neutral-200 bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table
              data-testid="my-orders-table"
              className="w-full text-left border-collapse min-w-[760px]"
            >
              <thead>
                <tr className="border-b border-neutral-200 bg-[#FAF8F5] text-[11px] font-semibold text-neutral-600 tracking-wide">
                  <th scope="col" className="py-3.5 px-4 sm:px-5 w-[170px]">
                    Order &amp; Date
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5">
                    Items Ordered
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 w-[230px]">
                    Order Status
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 text-right w-[130px]">
                    Total Amount
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 text-right w-[170px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      data-testid="my-orders-empty"
                      className="py-10 px-6 text-center text-neutral-500"
                    >
                      <p className="text-sm font-medium text-neutral-800">
                        No matching orders found
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">
                        Try clearing your search filter or switching status tabs.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStatusFilter("all");
                          setSearchQuery("");
                        }}
                        data-testid="my-orders-reset-filters"
                        className="mt-3 inline-flex items-center min-h-[38px] px-4 py-1.5 rounded-lg bg-[#064e3b] text-white text-xs font-medium hover:bg-[#043327] transition-colors cursor-pointer"
                      >
                        Show All Orders
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const isExpanded = expandedOrderId === order.orderNumber;
                    const isReordered = Boolean(reorderedIds[order.orderNumber]);
                    const computedTotal = order.items.reduce(
                      (sum, item) => sum + item.unitPrice * item.quantity,
                      0,
                    );

                    return (
                      <React.Fragment key={order.orderNumber}>
                        <tr
                          data-testid={`my-orders-row-${order.orderNumber}`}
                          className="hover:bg-[#FAF8F5]/70 transition-colors align-top"
                        >
                          {/* 1. Order ID & Purchase Date */}
                          <td className="py-4 px-4 sm:px-5">
                            <div
                              data-testid={`my-orders-id-${order.orderNumber}`}
                              className="font-mono tabular-nums font-bold text-sm text-[#0f172a]"
                            >
                              {order.orderNumber}
                            </div>
                            <div className="font-mono tabular-nums text-[11px] text-neutral-500 mt-0.5">
                              {order.purchasedOn}
                            </div>
                            <div className="text-[11px] text-neutral-500 mt-1">
                              {order.paymentMethod}
                            </div>
                          </td>

                          {/* 2. Items Ordered */}
                          <td
                            data-testid={`my-orders-items-${order.orderNumber}`}
                            className="py-4 px-4 sm:px-5"
                          >
                            <ul className="space-y-3" role="list">
                              {order.items.map((item) => {
                                const imgKey = `${order.orderNumber}-${item.productId}`;
                                const hasImgFailed = Boolean(failedImages[imgKey]);

                                return (
                                  <li
                                    key={imgKey}
                                    className="flex items-start gap-3"
                                  >
                                    {hasImgFailed ? (
                                      <div
                                        aria-label={item.imageAlt}
                                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-50 to-emerald-50 border border-neutral-200 flex items-center justify-center shrink-0 text-[#064e3b] font-serif text-xs font-bold"
                                      >
                                        JJ
                                      </div>
                                    ) : (
                                      <img
                                        src={item.imageSrc}
                                        alt={item.imageAlt}
                                        width={48}
                                        height={48}
                                        loading="lazy"
                                        decoding="async"
                                        referrerPolicy="no-referrer"
                                        onError={() =>
                                          setFailedImages((prev) => ({
                                            ...prev,
                                            [imgKey]: true,
                                          }))
                                        }
                                        className="w-12 h-12 rounded-lg object-cover bg-[#FAF8F5] border border-neutral-200 shrink-0"
                                      />
                                    )}
                                    <div className="min-w-0 flex-1">
                                      <Link
                                        to={`/product/${item.slug}`}
                                        className="font-serif text-sm font-semibold text-[#0f172a] hover:text-[#064e3b] hover:underline transition-colors block"
                                      >
                                        {item.title}
                                      </Link>
                                      <div className="text-[11px] text-neutral-500 mt-0.5 flex flex-wrap items-center gap-1.5">
                                        <span>{item.specification}</span>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-mono tabular-nums">
                                          Qty {item.quantity}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-mono tabular-nums text-neutral-700">
                                          ₹{item.unitPrice.toLocaleString("en-IN")}
                                        </span>
                                      </div>
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>
                          </td>

                          {/* 3. Order Status (paired text + semantic icon, zero decorative dots) */}
                          <td
                            data-testid={`my-orders-status-${order.orderNumber}`}
                            className="py-4 px-4 sm:px-5"
                          >
                            <div
                              className={`font-semibold text-xs flex items-center gap-1.5 ${
                                order.statusCategory === "delivered"
                                  ? "text-[#064e3b]"
                                  : order.statusCategory === "in-transit"
                                    ? "text-[#b45309]"
                                    : "text-neutral-800"
                              }`}
                            >
                              <span aria-hidden="true" className="font-mono">
                                {order.statusCategory === "delivered"
                                  ? "✓"
                                  : order.statusCategory === "in-transit"
                                    ? "↗"
                                    : "✦"}
                              </span>
                              <span>{order.statusLabel}</span>
                            </div>
                            <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                              {order.statusDetail}
                            </p>
                            <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                              {order.courierOrAtelierRef}
                            </p>
                          </td>

                          {/* 4. Total Amount */}
                          <td
                            data-testid={`my-orders-total-${order.orderNumber}`}
                            className="py-4 px-4 sm:px-5 text-right font-mono tabular-nums"
                          >
                            <div className="text-sm font-bold text-[#0f172a]">
                              ₹{computedTotal.toLocaleString("en-IN")}
                            </div>
                            <div className="text-[11px] text-neutral-500 mt-0.5">
                              {order.items.length}{" "}
                              {order.items.length === 1 ? "item" : "items"} · Insured
                            </div>
                          </td>

                          {/* 5. Actions */}
                          <td className="py-4 px-4 sm:px-5 text-right">
                            <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => toggleExpandOrder(order.orderNumber)}
                                aria-expanded={isExpanded}
                                data-testid={`my-orders-toggle-${order.orderNumber}`}
                                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-[#0f172a] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
                              >
                                {isExpanded ? "Hide Details" : "View Details"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleReorderOrder(order)}
                                data-testid={`my-orders-reorder-${order.orderNumber}`}
                                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                                  isReordered
                                    ? "bg-[#b45309] text-white"
                                    : "bg-[#064e3b] hover:bg-[#043327] text-white"
                                }`}
                              >
                                {isReordered ? "Added ✓" : "Reorder"}
                              </button>
                            </div>
                          </td>
                        </tr>

                        {/* Expandable Order Receipt & BIS Hallmark Dossier Row */}
                        {isExpanded && (
                          <tr
                            data-testid={`my-orders-details-${order.orderNumber}`}
                            className="bg-[#FAF8F5] border-t border-neutral-200/80"
                          >
                            <td colSpan={5} className="p-4 sm:px-6">
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-700">
                                <div className="space-y-1">
                                  <p className="font-semibold text-[#0f172a]">
                                    Atelier &amp; Assay Certificate Dossier — {order.orderNumber}
                                  </p>
                                  <p className="text-neutral-600">
                                    Destination: {order.shippingCity} · Reference:{" "}
                                    <span className="font-mono">{order.courierOrAtelierRef}</span>
                                  </p>
                                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-neutral-600">
                                    {order.items.map((item, idx) => (
                                      <React.Fragment key={item.huidCode}>
                                        {idx > 0 && <span aria-hidden="true">·</span>}
                                        <span>
                                          {item.title} (SKU:{" "}
                                          <strong className="font-mono">{item.sku}</strong>, BIS:{" "}
                                          <strong className="font-mono text-[#064e3b]">
                                            {item.huidCode}
                                          </strong>
                                          )
                                        </span>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                  <Link
                                    to={`/track-order?order=${encodeURIComponent(order.orderNumber)}`}
                                    data-testid={`my-orders-track-link-${order.orderNumber}`}
                                    className="inline-flex items-center min-h-[38px] px-3.5 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-xs font-semibold text-[#064e3b] transition-colors whitespace-nowrap"
                                  >
                                    Track Order Timeline &rarr;
                                  </Link>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default MyOrdersSection;
