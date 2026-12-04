import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { resolveDefaultProductConfiguration } from "~/data/product-detail";
import type { CatalogueProduct } from "~/types/catalogue";

export type OrderStatusFilter = "all" | "delivered" | "in-transit" | "crafting";

export interface HistoricalOrderLineItemSnapshot {
  productId: string;
  slug: string;
  title: string;
  sku: string;
  specification: string;
  huidCode: string;
  quantity: number;
  unitPrice: number | null;
  imageSrc: string;
  imageAlt: string;
}

export interface OrderedJewelleryLineItem extends HistoricalOrderLineItemSnapshot {
  catalogueProduct?: CatalogueProduct;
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

export function resolveExactCatalogueProductById(
  productId: string,
  catalogueProducts: readonly CatalogueProduct[] = SYNTHETIC_CATALOGUE_PRODUCTS,
): CatalogueProduct | undefined {
  return catalogueProducts.find((p) => p.id === productId);
}

export function createHistoricalOrderLineItem(
  snapshot: HistoricalOrderLineItemSnapshot,
  catalogueProducts: readonly CatalogueProduct[] = SYNTHETIC_CATALOGUE_PRODUCTS,
): OrderedJewelleryLineItem {
  return {
    ...snapshot,
    catalogueProduct: resolveExactCatalogueProductById(
      snapshot.productId,
      catalogueProducts,
    ),
  };
}

export function resolveOrderItemDefaultConfiguration(
  item: Pick<OrderedJewelleryLineItem, "productId">,
  catalogueProducts: readonly CatalogueProduct[] = SYNTHETIC_CATALOGUE_PRODUCTS,
) {
  const exactProduct = resolveExactCatalogueProductById(
    item.productId,
    catalogueProducts,
  );

  if (!exactProduct) {
    return {
      isAvailable: false,
      isPurchasable: false,
      unavailableReason: "This historical item is no longer in the active catalogue.",
    } as const;
  }

  return resolveDefaultProductConfiguration(exactProduct);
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
    totalAmount: 138419,
    items: [
      createHistoricalOrderLineItem({
        productId: "prod-r01",
        slug: "noor-celestial-diamond-band",
        title: "Noor Celestial Diamond Band",
        sku: "JJ-RG-101",
        specification: "18 KT Yellow Gold · Diamond · 3.2g",
        huidCode: "HUID-84K9M2",
        quantity: 1,
        unitPrice: 73619,
        imageSrc: "/jawedjeweller/assets/products/prod-r01.webp",
        imageAlt: "Noor Celestial Diamond Band in 18KT Yellow Gold",
      }),
      createHistoricalOrderLineItem({
        productId: "prod-e02",
        slug: "rani-sahiba-chandbalis",
        title: "Rani Sahiba Regal Chandbalis",
        sku: "JJ-ER-202",
        specification: "22 KT Yellow Gold · Pearl · 14.2g",
        huidCode: "HUID-84K9M5",
        quantity: 2,
        unitPrice: 32400,
        imageSrc: "/jawedjeweller/assets/products/prod-e02.webp",
        imageAlt: "Rani Sahiba Regal Chandbalis in 22KT Gold with Pearls",
      }),
    ],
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
      createHistoricalOrderLineItem({
        productId: "prod-r02",
        slug: "rani-sahiba-heritage-polki-ring",
        title: "Rani Sahiba Heritage Polki Ring",
        sku: "JJ-RG-102",
        specification: "22 KT Yellow Gold · Diamond · 7.4g",
        huidCode: "HUID-91P4L8",
        quantity: 1,
        unitPrice: 76500,
        imageSrc: "/jawedjeweller/assets/products/prod-r02.webp",
        imageAlt: "Rani Sahiba Heritage Polki Ring in 22KT Gold",
      }),
      createHistoricalOrderLineItem({
        productId: "prod-r04",
        slug: "falak-solitaire-open-ring",
        title: "Falak Solitaire Open Ring",
        sku: "JJ-RG-104",
        specification: "18 KT Rose Gold · Diamond · 2.8g",
        huidCode: "HUID-91P4L9",
        quantity: 1,
        unitPrice: 62000,
        imageSrc: "/jawedjeweller/assets/products/prod-r04.webp",
        imageAlt: "Falak Solitaire Open Ring in 18KT Rose Gold",
      }),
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
    totalAmount: 99600,
    items: [
      createHistoricalOrderLineItem({
        productId: "prod-r03",
        slug: "virasat-classic-kundan-band",
        title: "Virasat Classic Kundan Band",
        sku: "JJ-RG-103",
        specification: "22 KT Yellow Gold · Ruby · 5.1g",
        huidCode: "HUID-62T7V1",
        quantity: 2,
        unitPrice: 49800,
        imageSrc: "/jawedjeweller/assets/products/prod-r03.webp",
        imageAlt: "Virasat Classic Kundan Band in 22KT Yellow Gold",
      }),
    ],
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
      createHistoricalOrderLineItem({
        productId: "prod-e01",
        slug: "noor-solitaire-stud-earrings",
        title: "Noor Solitaire Stud Earrings",
        sku: "JJ-ER-201",
        specification: "18 KT Yellow Gold · Diamond · 2.1g",
        huidCode: "HUID-33N8Q4",
        quantity: 1,
        unitPrice: null,
        imageSrc: "/jawedjeweller/assets/products/prod-e01.webp",
        imageAlt: "Noor Solitaire Stud Earrings in 18KT Yellow Gold",
      }),
      createHistoricalOrderLineItem({
        productId: "prod-n01",
        slug: "rani-sahiba-heritage-polki-choker",
        title: "Rani Sahiba Heritage Polki Choker",
        sku: "JJ-NK-301",
        specification: "22 KT Yellow Gold · Pearl · 32.5g",
        huidCode: "HUID-33N8Q5",
        quantity: 1,
        unitPrice: null,
        imageSrc: "/jawedjeweller/assets/products/prod-n01.webp",
        imageAlt: "Rani Sahiba Heritage Polki Choker in 22KT Pure Gold",
      }),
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
    totalAmount: 148200,
    items: [
      createHistoricalOrderLineItem({
        productId: "prod-b01",
        slug: "noor-classic-diamond-tennis-bracelet",
        title: "Noor Classic Diamond Tennis Bracelet",
        sku: "JJ-BR-401",
        specification: "18 KT White Gold · Diamond · 8.5g",
        huidCode: "HUID-19W5C7",
        quantity: 1,
        unitPrice: 94600,
        imageSrc: "/jawedjeweller/assets/products/prod-b01.webp",
        imageAlt: "Noor Classic Diamond Tennis Bracelet in 18KT White Gold",
      }),
      createHistoricalOrderLineItem({
        productId: "prod-e03",
        slug: "iris-emerald-drop-earrings",
        title: "Iris Emerald Drop Earrings",
        sku: "JJ-ER-203",
        specification: "18 KT Rose Gold · Emerald · 4.8g",
        huidCode: "HUID-19W5C9",
        quantity: 1,
        unitPrice: 53600,
        imageSrc: "/jawedjeweller/assets/products/prod-e03.webp",
        imageAlt: "Iris Emerald Drop Earrings in 18KT Rose Gold",
      }),
    ],
  },
];

const FILTER_TABS: { id: OrderStatusFilter; label: string }[] = [
  { id: "all", label: "All Purchases" },
  { id: "delivered", label: "Delivered" },
  { id: "in-transit", label: "In Transit" },
  { id: "crafting", label: "Atelier Crafting" },
];

export const MyOrdersSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = React.useState<OrderStatusFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [expandedOrders, setExpandedOrders] = React.useState<Record<string, boolean>>({
    "JJ-ORD-1042": true,
  });
  const [reorderedIds, setReorderedIds] = React.useState<Record<string, boolean>>({});
  const [reorderedItemKeys, setReorderedItemKeys] = React.useState<Record<string, boolean>>(
    {},
  );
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
      const exactProduct = resolveExactCatalogueProductById(lineItem.productId);
      const resolvedDefault = resolveOrderItemDefaultConfiguration(lineItem);
      if (
        !exactProduct ||
        !resolvedDefault.isPurchasable ||
        !resolvedDefault.configuration
      ) {
        continue;
      }
      const res = addToCart(
        exactProduct,
        resolvedDefault.configuration,
        lineItem.quantity,
      );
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

  const handleReorderSingleItem = (
    orderNumber: string,
    lineItem: OrderedJewelleryLineItem,
  ) => {
    const exactProduct = resolveExactCatalogueProductById(lineItem.productId);
    const resolvedDefault = resolveOrderItemDefaultConfiguration(lineItem);
    if (
      !exactProduct ||
      !resolvedDefault.isPurchasable ||
      !resolvedDefault.configuration
    ) {
      return;
    }
    const res = addToCart(
      exactProduct,
      resolvedDefault.configuration,
      lineItem.quantity,
    );
    if (res.success) {
      const itemKey = `${orderNumber}-${lineItem.productId}`;
      setReorderedItemKeys((prev) => ({ ...prev, [itemKey]: true }));
      openMiniCart();
      window.setTimeout(() => {
        setReorderedItemKeys((prev) => ({ ...prev, [itemKey]: false }));
      }, 2000);
    }
  };

  const toggleExpandOrder = (orderNumber: string) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderNumber]: !prev[orderNumber],
    }));
  };

  const handleRowClick = (
    event: React.MouseEvent<HTMLTableRowElement>,
    orderNumber: string,
  ) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest("a, button, input, select, textarea")) {
      return;
    }
    toggleExpandOrder(orderNumber);
  };

  const areAllFilteredExpanded =
    filteredOrders.length > 0 &&
    filteredOrders.every((order) => Boolean(expandedOrders[order.orderNumber]));

  const handleToggleAllRows = () => {
    if (areAllFilteredExpanded) {
      setExpandedOrders({});
    } else {
      const next: Record<string, boolean> = {};
      for (const order of filteredOrders) {
        next[order.orderNumber] = true;
      }
      setExpandedOrders(next);
    }
  };

  const totalSpent = React.useMemo(
    () =>
      PREVIOUS_PURCHASE_ORDERS.reduce(
        (acc, ord) => acc + ord.totalAmount,
        0,
      ),
    [],
  );

  const totalCertifiedPieces = React.useMemo(
    () =>
      PREVIOUS_PURCHASE_ORDERS.reduce(
        (count, o) => count + o.items.reduce((sum, item) => sum + item.quantity, 0),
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
              Review your previous fine jewellery purchases, live atelier hallmarking and insured dispatch statuses, and click any order row to inspect individual items, studio imagery, and quantities.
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
                {totalCertifiedPieces}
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

          {/* Search Filter + Expand/Collapse All Rows */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleToggleAllRows}
              data-testid="my-orders-expand-all"
              className="min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-[#0f172a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              {areAllFilteredExpanded ? "Collapse All Rows" : "Expand All Rows"}
            </button>

            <div className="relative flex-1 sm:w-64">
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
        </div>

        {/* Clean Responsive Orders Table with Expandable Rows */}
        <div className="mt-4 rounded-xl border border-neutral-200 bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table
              data-testid="my-orders-table"
              className="w-full text-left border-collapse min-w-[780px]"
            >
              <thead>
                <tr className="border-b border-neutral-200 bg-[#FAF8F5] text-[11px] font-semibold text-neutral-600 tracking-wide">
                  <th scope="col" className="py-3.5 px-4 sm:px-5 w-[185px]">
                    Order &amp; Date
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5">
                    Items Ordered
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 w-[220px]">
                    Order Status
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 text-right w-[135px]">
                    Total Amount
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-5 text-right w-[175px]">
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
                    const isExpanded = Boolean(expandedOrders[order.orderNumber]);
                    const isReordered = Boolean(reorderedIds[order.orderNumber]);
                    const computedTotal = order.totalAmount;
                    const totalOrderQuantity = order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0,
                    );

                    return (
                      <React.Fragment key={order.orderNumber}>
                        <tr
                          onClick={(e) => handleRowClick(e, order.orderNumber)}
                          aria-expanded={isExpanded}
                          data-testid={`my-orders-row-${order.orderNumber}`}
                          className={`transition-colors align-top cursor-pointer ${
                            isExpanded
                              ? "bg-[#FAF8F5]/80 hover:bg-[#FAF8F5]"
                              : "hover:bg-[#FAF8F5]/70"
                          }`}
                        >
                          {/* 1. Order ID & Purchase Date + Expand Indicator */}
                          <td className="py-4 px-4 sm:px-5">
                            <div className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded border text-[10px] font-bold transition-transform shrink-0 ${
                                  isExpanded
                                    ? "bg-[#064e3b] text-white border-[#064e3b] rotate-90"
                                    : "bg-white text-neutral-600 border-neutral-300"
                                }`}
                              >
                                &rsaquo;
                              </span>
                              <div>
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
                              </div>
                            </div>
                          </td>

                          {/* 2. Items Ordered Summary */}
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
                                        <span className="font-mono tabular-nums font-medium text-[#0f172a]">
                                          Qty {item.quantity}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-mono tabular-nums text-neutral-700">
                                          {item.unitPrice !== null
                                            ? `₹${item.unitPrice.toLocaleString("en-IN")}`
                                            : "Not recorded"}
                                        </span>
                                      </div>
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>
                            <p className="text-[11px] font-medium text-[#064e3b] mt-2.5 flex items-center gap-1">
                              <span>
                                {isExpanded
                                  ? `Showing itemized breakdown (${order.items.length} ${order.items.length === 1 ? "item" : "items"}, ${totalOrderQuantity} ${totalOrderQuantity === 1 ? "piece" : "pieces"})`
                                  : `Click row to expand ${order.items.length} ${order.items.length === 1 ? "item" : "items"} (${totalOrderQuantity} ${totalOrderQuantity === 1 ? "piece" : "pieces"})`}
                              </span>
                            </p>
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
                              {order.items.length === 1 ? "item" : "items"} ·{" "}
                              {totalOrderQuantity} qty
                            </div>
                          </td>

                          {/* 5. Actions */}
                          <td className="py-4 px-4 sm:px-5 text-right">
                            <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => toggleExpandOrder(order.orderNumber)}
                                aria-expanded={isExpanded}
                                aria-controls={`my-orders-details-panel-${order.orderNumber}`}
                                data-testid={`my-orders-toggle-${order.orderNumber}`}
                                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-[#0f172a] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
                              >
                                {isExpanded ? "Hide Items" : "View Items"}
                              </button>

                              {(() => {
                                const hasPurchasableOrderItem = order.items.some(
                                  (it) =>
                                    resolveOrderItemDefaultConfiguration(it)
                                      .isPurchasable,
                                );
                                return (
                                  <button
                                    type="button"
                                    disabled={!hasPurchasableOrderItem}
                                    onClick={() => handleReorderOrder(order)}
                                    data-testid={`my-orders-reorder-${order.orderNumber}`}
                                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                                      !hasPurchasableOrderItem
                                        ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                                        : isReordered
                                          ? "bg-[#b45309] text-white cursor-pointer"
                                          : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
                                    }`}
                                  >
                                    {!hasPurchasableOrderItem
                                      ? "Unavailable"
                                      : isReordered
                                        ? "Added ✓"
                                        : "Reorder"}
                                  </button>
                                );
                              })()}
                            </div>
                          </td>
                        </tr>

                        {/* Expandable Row: Individual Ordered Items, Images, Quantities & Hallmarking Dossier */}
                        {isExpanded && (
                          <tr
                            id={`my-orders-details-panel-${order.orderNumber}`}
                            data-testid={`my-orders-details-${order.orderNumber}`}
                            className="bg-[#FAF8F5] border-t border-neutral-200/80"
                          >
                            <td colSpan={5} className="p-4 sm:p-6">
                              {/* Expandable Row Header */}
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-neutral-200">
                                <div className="space-y-1">
                                  <p className="text-xs font-semibold text-[#0f172a]">
                                    Ordered Jewellery Items &amp; BIS Hallmark Breakdown —{" "}
                                    <span className="font-mono">{order.orderNumber}</span>
                                  </p>
                                  <p className="text-[11px] text-neutral-600">
                                    Destination: {order.shippingCity} · Dispatch Reference:{" "}
                                    <span className="font-mono text-neutral-800">
                                      {order.courierOrAtelierRef}
                                    </span>{" "}
                                    · Total Quantity:{" "}
                                    <strong className="font-mono tabular-nums text-[#064e3b]">
                                      {totalOrderQuantity}{" "}
                                      {totalOrderQuantity === 1 ? "Piece" : "Pieces"}
                                    </strong>
                                  </p>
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

                              {/* Individual Items Grid/List */}
                              <div
                                data-testid={`my-orders-expanded-items-${order.orderNumber}`}
                                className="mt-4 space-y-3"
                              >
                                {order.items.map((item, idx) => {
                                  const imgKey = `expanded-${order.orderNumber}-${item.productId}`;
                                  const hasImgFailed = Boolean(
                                    failedImages[imgKey] ||
                                      failedImages[`${order.orderNumber}-${item.productId}`],
                                  );
                                  const lineSubtotal =
                                    item.unitPrice !== null ? item.unitPrice * item.quantity : null;
                                  const singleReorderKey = `${order.orderNumber}-${item.productId}`;
                                  const isItemReordered = Boolean(
                                    reorderedItemKeys[singleReorderKey],
                                  );

                                  return (
                                    <div
                                      key={item.huidCode}
                                      data-testid={`my-orders-expanded-item-${order.orderNumber}-${item.productId}`}
                                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 sm:p-4 rounded-xl bg-white border border-neutral-200"
                                    >
                                      {/* Left: Studio Product Image + Piece Details */}
                                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                                        <span className="font-mono tabular-nums text-[11px] font-semibold text-neutral-400 w-5 shrink-0">
                                          #{idx + 1}
                                        </span>

                                        {hasImgFailed ? (
                                          <div
                                            aria-label={item.imageAlt}
                                            className="w-16 h-16 rounded-lg bg-gradient-to-br from-amber-50 to-emerald-50 border border-neutral-200 flex items-center justify-center shrink-0 text-[#064e3b] font-serif text-sm font-bold"
                                          >
                                            JJ
                                          </div>
                                        ) : (
                                          <img
                                            src={item.imageSrc}
                                            alt={item.imageAlt}
                                            width={64}
                                            height={64}
                                            loading="lazy"
                                            decoding="async"
                                            referrerPolicy="no-referrer"
                                            data-testid={`my-orders-expanded-image-${order.orderNumber}-${item.productId}`}
                                            onError={() =>
                                              setFailedImages((prev) => ({
                                                ...prev,
                                                [imgKey]: true,
                                              }))
                                            }
                                            className="w-16 h-16 rounded-lg object-cover bg-[#FAF8F5] border border-neutral-200 shrink-0"
                                          />
                                        )}

                                        <div className="min-w-0 flex-1">
                                          <Link
                                            to={`/product/${item.slug}`}
                                            className="font-serif text-sm sm:text-base font-bold text-[#0f172a] hover:text-[#064e3b] hover:underline transition-colors block"
                                          >
                                            {item.title}
                                          </Link>
                                          <p className="text-xs text-neutral-600 mt-0.5">
                                            {item.specification}
                                          </p>
                                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-neutral-500">
                                            <span>
                                              SKU:{" "}
                                              <strong className="font-mono text-neutral-800">
                                                {item.sku}
                                              </strong>
                                            </span>
                                            <span aria-hidden="true">·</span>
                                            <span>
                                              BIS Hallmark:{" "}
                                              <strong className="font-mono text-[#064e3b]">
                                                {item.huidCode}
                                              </strong>
                                            </span>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Right: Quantity, Unit Price, Line Subtotal & Item Action */}
                                      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-100 shrink-0">
                                        {/* Explicit Quantity Column */}
                                        <div
                                          data-testid={`my-orders-expanded-quantity-${order.orderNumber}-${item.productId}`}
                                          className="text-left sm:text-center px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-neutral-200"
                                        >
                                          <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                                            Quantity
                                          </div>
                                          <div className="font-mono tabular-nums text-xs font-bold text-[#0f172a] mt-0.5">
                                            Qty: {item.quantity}
                                          </div>
                                        </div>

                                        {/* Unit Price & Line Subtotal */}
                                        <div className="text-right font-mono tabular-nums min-w-[110px]">
                                          <div
                                            data-testid={`my-orders-expanded-subtotal-${order.orderNumber}-${item.productId}`}
                                            className="text-sm font-bold text-[#064e3b]"
                                          >
                                            {lineSubtotal !== null
                                              ? `₹${lineSubtotal.toLocaleString("en-IN")}`
                                              : "Not recorded"}
                                          </div>
                                          <div className="text-[11px] text-neutral-500 mt-0.5">
                                            {item.unitPrice !== null
                                              ? `₹${item.unitPrice.toLocaleString("en-IN")} × ${item.quantity}`
                                              : "Not recorded"}
                                          </div>
                                        </div>

                                        {/* Per-Item Reorder / View Actions */}
                                        <div className="flex items-center gap-2">
                                          <Link
                                            to={`/product/${item.slug}`}
                                            className="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-xs font-medium text-[#0f172a] transition-colors whitespace-nowrap"
                                          >
                                            View Piece
                                          </Link>
                                          {(() => {
                                            const isItemPurchasable =
                                              resolveOrderItemDefaultConfiguration(
                                                item,
                                              ).isPurchasable;
                                            return (
                                              <button
                                                type="button"
                                                disabled={!isItemPurchasable}
                                                onClick={() =>
                                                  handleReorderSingleItem(
                                                    order.orderNumber,
                                                    item,
                                                  )
                                                }
                                                data-testid={`my-orders-expanded-add-${order.orderNumber}-${item.productId}`}
                                                className={`inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                                                  !isItemPurchasable
                                                    ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                                                    : isItemReordered
                                                      ? "bg-[#b45309] text-white cursor-pointer"
                                                      : "bg-[#064e3b] hover:bg-[#043327] text-white cursor-pointer"
                                                }`}
                                              >
                                                {!isItemPurchasable
                                                  ? "Unavailable"
                                                  : isItemReordered
                                                    ? "Added ✓"
                                                    : "Buy Again"}
                                              </button>
                                            );
                                          })()}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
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
