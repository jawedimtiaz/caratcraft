import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { Container } from "~/components/layout/container";

export interface OrderTrackingMilestone {
  step: number;
  title: string;
  timestamp: string;
  location: string;
  detail: string;
  state: "completed" | "current" | "upcoming";
}

export interface OrderShippingUpdate {
  id: string;
  timestamp: string;
  location: string;
  eventTitle: string;
  custodyNote: string;
  isLatest?: boolean;
}

export interface DemonstrationOrderRecord {
  orderNumber: string;
  placedDate: string;
  statusLabel: string;
  statusTone: "emerald" | "amber" | "slate";
  itemName: string;
  itemSpec: string;
  amountFormatted: string;
  originAtelier: string;
  destinationCity: string;
  estimatedDeliveryDate: string;
  estimatedDelivery: string;
  insuredCourierRef: string;
  carrierPartner: string;
  vaultSealCode: string;
  currentStep: number;
  milestones: OrderTrackingMilestone[];
  shippingUpdates: OrderShippingUpdate[];
}

export const SAMPLE_ORDERS: Record<string, DemonstrationOrderRecord> = {
  "JJ-ORD-1042": {
    orderNumber: "JJ-ORD-1042",
    placedDate: "28 Nov 2026",
    statusLabel: "In Insured Vault Transit",
    statusTone: "emerald",
    itemName: "Noor Celestial Diamond Band",
    itemSpec: "18KT Yellow Gold · 0.35 ct FG-SI · Size 12",
    amountFormatted: "₹73,619",
    originAtelier: "Mumbai Zaveri Bazaar Flagship Atelier",
    destinationCity: "Defence Colony, New Delhi",
    estimatedDeliveryDate: "02 Dec 2026 by 18:00 IST",
    estimatedDelivery: "Expected within 24–48 Hours",
    insuredCourierRef: "SEQUEL-JJ-88412",
    carrierPartner: "Sequel Global Precious Cargo",
    vaultSealCode: "SEAL-9941-MUM",
    currentStep: 3,
    milestones: [
      {
        step: 1,
        title: "Order Confirmed & Reserved",
        timestamp: "28 Nov 2026, 10:15 IST",
        location: "Mumbai Flagship Concierge",
        detail: "Specification locked and assigned to master goldsmith bench.",
        state: "completed",
      },
      {
        step: 2,
        title: "BIS Hallmark & Gemological Assay",
        timestamp: "29 Nov 2026, 16:40 IST",
        location: "Mumbai Assay & Hallmarking Centre",
        detail: "6-digit HUID (HUID-84K9M2) laser-inscribed and diamond clarity verified.",
        state: "completed",
      },
      {
        step: 3,
        title: "In Insured Armored Transit",
        timestamp: "30 Nov 2026, 09:20 IST",
        location: "New Delhi IGI Vault Hub",
        detail: "Dispatched in tamper-evident sealed vault box via insured logistics.",
        state: "current",
      },
      {
        step: 4,
        title: "Signature Delivery",
        timestamp: "Scheduled · 02 Dec 2026",
        location: "Defence Colony, New Delhi",
        detail: "OTP-verified white-glove handover at recipient address.",
        state: "upcoming",
      },
    ],
    shippingUpdates: [
      {
        id: "upd-1042-4",
        timestamp: "30 Nov 2026 · 14:45 IST",
        location: "New Delhi IGI Precious Cargo Hub",
        eventTitle: "Arrived at Destination City Vault Facility",
        custodyNote: "Tamper-evident seal SEAL-9941-MUM scanned intact; assigned to South Delhi armored route.",
        isLatest: true,
      },
      {
        id: "upd-1042-3",
        timestamp: "30 Nov 2026 · 09:20 IST",
        location: "Mumbai CSIA Air Cargo Terminal",
        eventTitle: "Dispatched via Insured Air Freight",
        custodyNote: "Handed over to Sequel Global Precious Cargo (AWB #SEQUEL-JJ-88412) with 100% transit cover.",
      },
      {
        id: "upd-1042-2",
        timestamp: "29 Nov 2026 · 16:40 IST",
        location: "Zaveri Bazaar Assay Lab, Mumbai",
        eventTitle: "BIS Hallmarking & Ultrasonic Finishing Complete",
        custodyNote: "Certified 18KT gold purity and diamond dossier enclosed inside velvet presentation box.",
      },
      {
        id: "upd-1042-1",
        timestamp: "28 Nov 2026 · 10:15 IST",
        location: "Mumbai Flagship Atelier",
        eventTitle: "Order Verified & Allocated to Bench",
        custodyNote: "Payment and ring size 12 specification confirmed by concierge.",
      },
    ],
  },
  "JJ-ORD-2089": {
    orderNumber: "JJ-ORD-2089",
    placedDate: "25 Nov 2026",
    statusLabel: "Atelier Crafting & Assay",
    statusTone: "amber",
    itemName: "Rani Sahiba Heritage Polki Ring & Falak Open Ring",
    itemSpec: "22KT & 18KT Gold · 2 Certified Pieces · Bridal Suite",
    amountFormatted: "₹1,38,500",
    originAtelier: "Jaipur & Mumbai Heritage Studio",
    destinationCity: "Indiranagar, Bengaluru",
    estimatedDeliveryDate: "05 Dec 2026 by 17:00 IST",
    estimatedDelivery: "Estimated Dispatch in 2 Days",
    insuredCourierRef: "Pending Vault Seal",
    carrierPartner: "Sequel Global Precious Cargo",
    vaultSealCode: "Pending Assay Seal",
    currentStep: 2,
    milestones: [
      {
        step: 1,
        title: "Order Confirmed & Reserved",
        timestamp: "25 Nov 2026, 14:05 IST",
        location: "Jaipur Heritage Desk",
        detail: "Bridal suite dossier initialized with bespoke sizing.",
        state: "completed",
      },
      {
        step: 2,
        title: "BIS Hallmark & Gemological Assay",
        timestamp: "In Progress · 30 Nov 2026",
        location: "Mumbai Master Goldsmith Studio",
        detail: "Undergoing final ultrasonic bath, prong check, and HUID hallmarking.",
        state: "current",
      },
      {
        step: 3,
        title: "In Insured Armored Transit",
        timestamp: "Expected 02 Dec 2026",
        location: "Mumbai → Bengaluru Vault Hub",
        detail: "Armored courier dispatch with 100% transit insurance coverage.",
        state: "upcoming",
      },
      {
        step: 4,
        title: "Signature Delivery",
        timestamp: "Estimated 05 Dec 2026",
        location: "Indiranagar, Bengaluru",
        detail: "White-glove delivery with certificate dossier.",
        state: "upcoming",
      },
    ],
    shippingUpdates: [
      {
        id: "upd-2089-3",
        timestamp: "30 Nov 2026 · 11:10 IST",
        location: "Mumbai Master Goldsmith Studio",
        eventTitle: "Submitted for BIS HUID Laser Hallmarking",
        custodyNote: "Meenakari enamel curing verified; pieces logged at assay bench (HUID-91P4L8 / HUID-91P4L9).",
        isLatest: true,
      },
      {
        id: "upd-2089-2",
        timestamp: "27 Nov 2026 · 17:30 IST",
        location: "Jaipur Heritage Polki Workshop",
        eventTitle: "Hand-Set Kundan & Polki Framing Completed",
        custodyNote: "Transferred via internal atelier vault shuttle to Mumbai finishing bench.",
      },
      {
        id: "upd-2089-1",
        timestamp: "25 Nov 2026 · 14:05 IST",
        location: "Mumbai Flagship Concierge",
        eventTitle: "Bespoke Bridal Order Registered",
        custodyNote: "Dossier #AT-409 opened for 2 handcrafted pieces.",
      },
    ],
  },
  "JJ-ORD-3115": {
    orderNumber: "JJ-ORD-3115",
    placedDate: "14 Nov 2026",
    statusLabel: "Delivered & Signed",
    statusTone: "slate",
    itemName: "Virasat Classic Kundan Band",
    itemSpec: "22KT Yellow Gold · 5.1g · Burma Ruby & Kundan",
    amountFormatted: "₹49,800",
    originAtelier: "Mumbai Flagship Atelier",
    destinationCity: "Bandra West, Mumbai",
    estimatedDeliveryDate: "Delivered on 17 Nov 2026 at 17:10 IST",
    estimatedDelivery: "Delivered on Nov 17, 17:10 IST",
    insuredCourierRef: "SEQUEL-JJ-77109",
    carrierPartner: "Sequel Boutique Armored Courier",
    vaultSealCode: "SEAL-7710-MUM",
    currentStep: 4,
    milestones: [
      {
        step: 1,
        title: "Order Confirmed & Reserved",
        timestamp: "14 Nov 2026, 11:30 IST",
        location: "Mumbai Flagship Atelier",
        detail: "Order verified and allocated from vault.",
        state: "completed",
      },
      {
        step: 2,
        title: "BIS Hallmark & Gemological Assay",
        timestamp: "15 Nov 2026, 15:00 IST",
        location: "Mumbai Assay Centre",
        detail: "Passed 4-point quality inspection and hallmark verification (HUID-62T7V1).",
        state: "completed",
      },
      {
        step: 3,
        title: "In Insured Armored Transit",
        timestamp: "17 Nov 2026, 08:45 IST",
        location: "Mumbai Western Suburbs Dispatch",
        detail: "Out for insured boutique courier delivery.",
        state: "completed",
      },
      {
        step: 4,
        title: "Signature Delivery",
        timestamp: "17 Nov 2026, 17:10 IST",
        location: "Bandra West, Mumbai",
        detail: "Delivered and signed by recipient with OTP verification.",
        state: "current",
      },
    ],
    shippingUpdates: [
      {
        id: "upd-3115-3",
        timestamp: "17 Nov 2026 · 17:10 IST",
        location: "Bandra West, Mumbai",
        eventTitle: "Delivered & Signed via Biometric / OTP Handover",
        custodyNote: "Vault box SEAL-7710-MUM verified intact by recipient at delivery.",
        isLatest: true,
      },
      {
        id: "upd-3115-2",
        timestamp: "17 Nov 2026 · 08:45 IST",
        location: "Mumbai South Hub",
        eventTitle: "Out for Insured White-Glove Delivery",
        custodyNote: "Assigned to escorted boutique courier van (Ref #SEQUEL-JJ-77109).",
      },
      {
        id: "upd-3115-1",
        timestamp: "15 Nov 2026 · 15:00 IST",
        location: "Mumbai Assay Centre",
        eventTitle: "Quality Assay & BIS HUID Verification Passed",
        custodyNote: "Sealed in tamper-evident luxury travel case.",
      },
    ],
  },
  "JJ-ORD-2940": {
    orderNumber: "JJ-ORD-2940",
    placedDate: "02 Nov 2026",
    statusLabel: "Delivered & Signed",
    statusTone: "slate",
    itemName: "Earrings & Necklace Heritage Suite (2 Pieces)",
    itemSpec: "18KT & 22KT Gold · BIS Hallmarked · Insured Suite",
    amountFormatted: "₹1,15,200",
    originAtelier: "Mumbai Zaveri Bazaar Flagship Atelier",
    destinationCity: "Jubilee Hills, Hyderabad",
    estimatedDeliveryDate: "Delivered on 05 Nov 2026 at 15:25 IST",
    estimatedDelivery: "Delivered on Nov 05, 15:25 IST",
    insuredCourierRef: "BD-55301",
    carrierPartner: "BlueDart Armored Valuable Cargo",
    vaultSealCode: "SEAL-5530-HYD",
    currentStep: 4,
    milestones: [
      {
        step: 1,
        title: "Order Confirmed & Reserved",
        timestamp: "02 Nov 2026, 09:50 IST",
        location: "Mumbai Flagship Atelier",
        detail: "2-piece suite reserved and verified.",
        state: "completed",
      },
      {
        step: 2,
        title: "BIS Hallmark & Gemological Assay",
        timestamp: "03 Nov 2026, 18:10 IST",
        location: "Mumbai Assay Lab",
        detail: "Dual HUID certificates (HUID-33N8Q4 / HUID-33N8Q5) issued.",
        state: "completed",
      },
      {
        step: 3,
        title: "In Insured Armored Transit",
        timestamp: "04 Nov 2026, 11:00 IST",
        location: "Hyderabad Begumpet Vault",
        detail: "In armored transit to Jubilee Hills recipient address.",
        state: "completed",
      },
      {
        step: 4,
        title: "Signature Delivery",
        timestamp: "05 Nov 2026, 15:25 IST",
        location: "Jubilee Hills, Hyderabad",
        detail: "Delivered with OTP confirmation.",
        state: "current",
      },
    ],
    shippingUpdates: [
      {
        id: "upd-2940-2",
        timestamp: "05 Nov 2026 · 15:25 IST",
        location: "Jubilee Hills, Hyderabad",
        eventTitle: "Delivered to Recipient with OTP Verification",
        custodyNote: "Handover completed; digital warranty certificates activated.",
        isLatest: true,
      },
      {
        id: "upd-2940-1",
        timestamp: "04 Nov 2026 · 11:00 IST",
        location: "Hyderabad Vault Hub",
        eventTitle: "Received at Regional Armored Hub",
        custodyNote: "Dispatched from Mumbai Flagship via insured air courier.",
      },
    ],
  },
  "JJ-ORD-2718": {
    orderNumber: "JJ-ORD-2718",
    placedDate: "19 Oct 2026",
    statusLabel: "Delivered & Signed",
    statusTone: "slate",
    itemName: "Noor Classic Diamond Tennis Bracelet & Iris Emerald Drop Earrings",
    itemSpec:
      "18 KT White Gold · Diamond · 8.5g (JJ-BR-401, HUID-19W5C7) & 18 KT Rose Gold · Emerald · 4.8g (JJ-ER-203, HUID-19W5C9)",
    amountFormatted: "₹1,48,200",
    originAtelier: "South Mumbai Flagship Showroom",
    destinationCity: "South Mumbai Flagship Pickup",
    estimatedDeliveryDate: "Collected on 22 Oct 2026 at 16:00 IST",
    estimatedDelivery: "Collected on Oct 22, 16:00 IST",
    insuredCourierRef: "ZB-118",
    carrierPartner: "Flagship Private Viewing Room Handover",
    vaultSealCode: "SEAL-1180-ZB",
    currentStep: 4,
    milestones: [
      {
        step: 1,
        title: "Order Confirmed & Reserved",
        timestamp: "19 Oct 2026, 12:15 IST",
        location: "Zaveri Bazaar Flagship",
        detail: "Gold exchange & bespoke order registered.",
        state: "completed",
      },
      {
        step: 2,
        title: "BIS Hallmark & Gemological Assay",
        timestamp: "20 Oct 2026, 17:45 IST",
        location: "Mumbai Assay Centre",
        detail:
          "18KT White & Rose Gold purity verified; dual BIS HUIDs (HUID-19W5C7 / HUID-19W5C9) laser hallmarked.",
        state: "completed",
      },
      {
        step: 3,
        title: "In Insured Armored Transit",
        timestamp: "21 Oct 2026, 14:00 IST",
        location: "South Mumbai Flagship Vault",
        detail: "Transferred to private salon vault for client appointment.",
        state: "completed",
      },
      {
        step: 4,
        title: "Signature Delivery",
        timestamp: "22 Oct 2026, 16:00 IST",
        location: "South Mumbai Flagship",
        detail: "Handed over in private viewing salon.",
        state: "current",
      },
    ],
    shippingUpdates: [
      {
        id: "upd-2718-2",
        timestamp: "22 Oct 2026 · 16:00 IST",
        location: "South Mumbai Flagship Showroom",
        eventTitle: "Private Salon Handover Complete",
        custodyNote: "Assay certificate and invoice dossier signed in showroom.",
        isLatest: true,
      },
      {
        id: "upd-2718-1",
        timestamp: "20 Oct 2026 · 17:45 IST",
        location: "Mumbai Assay Centre",
        eventTitle: "BIS Hallmarking Completed",
        custodyNote:
          "HUID-19W5C7 (JJ-BR-401) and HUID-19W5C9 (JJ-ER-203) laser-etched and verified.",
      },
    ],
  },
};

export function resolveOrderLookup(rawInput: string): {
  error?: string;
  record?: DemonstrationOrderRecord;
} {
  const trimmed = rawInput.trim().toUpperCase();

  if (!trimmed) {
    return {
      error: "Please enter an order number (for example, JJ-ORD-1042).",
    };
  }

  // Must contain at least 4 alphanumeric characters and at least one digit
  if (trimmed.length < 4 || !/^[A-Z0-9-]+$/.test(trimmed) || !/\d/.test(trimmed)) {
    return {
      error:
        "Invalid order number format. Use letters, numbers, and hyphens (e.g., JJ-ORD-1042).",
    };
  }

  if (SAMPLE_ORDERS[trimmed]) {
    return { record: SAMPLE_ORDERS[trimmed] };
  }

  // Match shorthand numeric suffixes like "1042", "2089", "3115", "2940", "2718"
  for (const [key, sample] of Object.entries(SAMPLE_ORDERS)) {
    if (key.endsWith(trimmed)) {
      return { record: sample };
    }
  }

  // For any other valid-format order number, return a deterministic simulated tracking record
  return {
    record: {
      orderNumber: trimmed,
      placedDate: "29 Nov 2026",
      statusLabel: "Atelier Quality & Hallmark Assay",
      statusTone: "emerald",
      itemName: "Empress Round Solitaire Ring",
      itemSpec: "18KT White Gold · 0.50 ct EF-VVS Solitaire",
      amountFormatted: "₹1,12,500",
      originAtelier: "Mumbai Zaveri Bazaar Flagship Atelier",
      destinationCity: "Insured Domestic Dispatch",
      estimatedDeliveryDate: "04 Dec 2026 by 18:00 IST",
      estimatedDelivery: "Estimated Delivery in 2–3 Business Days",
      insuredCourierRef: `SEQUEL-${trimmed.replace(/[^A-Z0-9]/g, "").slice(-6)}`,
      carrierPartner: "Sequel Global Precious Cargo",
      vaultSealCode: `SEAL-${trimmed.replace(/[^A-Z0-9]/g, "").slice(-4)}-MUM`,
      currentStep: 2,
      milestones: [
        {
          step: 1,
          title: "Order Confirmed & Reserved",
          timestamp: "29 Nov 2026, 11:00 IST",
          location: "Mumbai Flagship Atelier",
          detail: "Jewellery order registered in our demonstration atelier.",
          state: "completed",
        },
        {
          step: 2,
          title: "BIS Hallmark & Gemological Assay",
          timestamp: "Active Stage · 30 Nov 2026",
          location: "Mumbai Assay & Hallmarking Centre",
          detail: "Final hallmark verification and diamond certificate sealing.",
          state: "current",
        },
        {
          step: 3,
          title: "In Insured Armored Transit",
          timestamp: "Pending Dispatch",
          location: "Insured Air Cargo Hub",
          detail: "Tamper-evident vault packaging and insured courier handoff.",
          state: "upcoming",
        },
        {
          step: 4,
          title: "Signature Delivery",
          timestamp: "Scheduled · 04 Dec 2026",
          location: "Recipient Address",
          detail: "OTP-verified recipient delivery.",
          state: "upcoming",
        },
      ],
      shippingUpdates: [
        {
          id: `upd-${trimmed}-2`,
          timestamp: "30 Nov 2026 · 12:30 IST",
          location: "Mumbai Assay & Hallmarking Centre",
          eventTitle: "Gemological Assay & BIS HUID Verification in Progress",
          custodyNote: "Solitaire certificate and 18KT hallmark inspection underway prior to vault sealing.",
          isLatest: true,
        },
        {
          id: `upd-${trimmed}-1`,
          timestamp: "29 Nov 2026 · 11:00 IST",
          location: "Mumbai Zaveri Bazaar Flagship Atelier",
          eventTitle: "Order Confirmed & Allocated to Master Goldsmith Bench",
          custodyNote: "Order specification verified and scheduled for insured dispatch.",
        },
      ],
    },
  };
}

export interface TrackOrderSectionProps {
  initialOrderNumber?: string;
  variant?: "section" | "page";
}

export const TrackOrderSection: React.FC<TrackOrderSectionProps> = ({
  initialOrderNumber,
  variant = "section",
}) => {
  const [searchParams] = useSearchParams();
  const queryOrderParam = searchParams.get("order")?.trim();
  const resolvedInitialOrder =
    initialOrderNumber?.trim() || queryOrderParam || "JJ-ORD-1042";

  const initialLookup = React.useMemo(
    () => resolveOrderLookup(resolvedInitialOrder),
    [resolvedInitialOrder],
  );

  const [orderInput, setOrderInput] = React.useState<string>(
    initialLookup.record?.orderNumber ?? resolvedInitialOrder,
  );
  const [error, setError] = React.useState<string | null>(null);
  const [activeRecord, setActiveRecord] = React.useState<DemonstrationOrderRecord>(
    initialLookup.record ?? SAMPLE_ORDERS["JJ-ORD-1042"],
  );

  // Keep synced when URL ?order= or initialOrderNumber changes
  React.useEffect(() => {
    const nextOrder = initialOrderNumber?.trim() || queryOrderParam;
    if (!nextOrder) return;
    const lookup = resolveOrderLookup(nextOrder);
    if (lookup.record) {
      setOrderInput(lookup.record.orderNumber);
      setActiveRecord(lookup.record);
      setError(null);
    }
  }, [initialOrderNumber, queryOrderParam]);

  const handleTrackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = resolveOrderLookup(orderInput);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.record) {
      setError(null);
      setActiveRecord(result.record);
    }
  };

  const handleSelectSample = (sampleId: string) => {
    setOrderInput(sampleId);
    setError(null);
    const sample = SAMPLE_ORDERS[sampleId];
    if (sample) {
      setActiveRecord(sample);
    }
  };

  const isDedicatedPage = variant === "page";

  return (
    <section
      id="track-order"
      aria-labelledby="track-order-heading"
      data-testid="track-order-section"
      className={`py-12 sm:py-16 bg-[#FAF8F5] ${
        isDedicatedPage ? "" : "border-t border-neutral-200"
      } font-sans`}
    >
      <Container size="lg">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#b45309]">
                Insured Dispatch &amp; Vault Concierge
              </p>
              {isDedicatedPage ? (
                <h1
                  id="track-order-heading"
                  data-testid="track-order-page-heading"
                  className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1 text-balance"
                >
                  Order Tracking &amp; Shipment Timeline
                </h1>
              ) : (
                <h2
                  id="track-order-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#064e3b] mt-1 text-balance"
                >
                  Track Your Order
                </h2>
              )}
              <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 max-w-2xl">
                Enter your order number to inspect real-time atelier hallmarking, estimated delivery date, 4-stage progress timeline, and insured vault shipping updates.
              </p>
            </div>

            {!isDedicatedPage ? (
              <Link
                to={`/track-order?order=${encodeURIComponent(activeRecord.orderNumber)}`}
                data-testid="track-order-dedicated-page-link"
                className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-xs font-semibold text-[#064e3b] transition-colors whitespace-nowrap shrink-0"
              >
                Open Full Order Tracking Page &rarr;
              </Link>
            ) : (
              <Link
                to="/orders"
                data-testid="track-order-back-to-orders-link"
                className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] text-xs font-semibold text-[#0f172a] transition-colors whitespace-nowrap shrink-0"
              >
                &larr; View All My Orders
              </Link>
            )}
          </div>

          {/* Search Form & Sample Order Selector */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 shadow-xs">
            <form
              onSubmit={handleTrackSubmit}
              noValidate
              data-testid="track-order-form"
              className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3"
            >
              <div className="flex-1">
                <label htmlFor="track-order-input" className="sr-only">
                  Order Number
                </label>
                <input
                  id="track-order-input"
                  type="text"
                  value={orderInput}
                  onChange={(e) => {
                    setOrderInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter order number (e.g., JJ-ORD-1042)"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "track-order-error" : undefined}
                  data-testid="track-order-input"
                  className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-mono uppercase tracking-wider text-neutral-900 placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-colors ${
                    error
                      ? "border-[#DC2626] bg-rose-50/40 focus:ring-[#DC2626]"
                      : "border-neutral-300 bg-[#FAF8F5] focus:border-[#064e3b] focus:ring-[#b45309]"
                  }`}
                />
                {error && (
                  <p
                    id="track-order-error"
                    role="alert"
                    data-testid="track-order-error"
                    className="mt-1.5 text-xs font-medium text-[#DC2626]"
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                data-testid="track-order-submit"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold tracking-wide transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer shrink-0 whitespace-nowrap"
              >
                Track Order
              </button>
            </form>

            {/* Sample Demonstration Order Numbers */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span className="font-medium text-neutral-600">
                Select an order to inspect:
              </span>
              {Object.keys(SAMPLE_ORDERS).map((sampleId) => {
                const isSelected = activeRecord.orderNumber === sampleId;
                return (
                  <button
                    key={sampleId}
                    type="button"
                    onClick={() => handleSelectSample(sampleId)}
                    data-testid={`track-order-sample-${sampleId}`}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md font-mono tabular-nums text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "bg-[#064e3b] border-[#064e3b] text-white"
                        : "bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-[#b45309]"
                    }`}
                  >
                    {sampleId}
                  </button>
                );
              })}
            </div>

            {/* Active Order Status Result Container */}
            <div
              data-testid="track-order-result"
              aria-live="polite"
              className="mt-6 pt-6 border-t border-neutral-200"
            >
              {/* Summary Top Bar: Order Number, Status, Piece Specification & Estimated Delivery Date */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-[#FAF8F5] border border-neutral-200/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      data-testid="track-order-result-id"
                      className="font-mono tabular-nums text-sm font-bold text-[#0f172a]"
                    >
                      Order #{activeRecord.orderNumber}
                    </span>
                    <span aria-hidden="true" className="text-neutral-400">
                      ·
                    </span>
                    <span className="text-neutral-600 font-mono tabular-nums">
                      Placed {activeRecord.placedDate}
                    </span>
                    <span aria-hidden="true" className="text-neutral-400">
                      ·
                    </span>
                    <span
                      data-testid="track-order-result-status"
                      className={`font-semibold ${
                        activeRecord.statusTone === "emerald"
                          ? "text-[#064e3b]"
                          : activeRecord.statusTone === "amber"
                            ? "text-[#b45309]"
                            : "text-neutral-800"
                      }`}
                    >
                      {activeRecord.statusTone === "emerald"
                        ? "↗ "
                        : activeRecord.statusTone === "amber"
                          ? "✦ "
                          : "✓ "}
                      {activeRecord.statusLabel}
                    </span>
                  </div>
                  <p
                    data-testid="track-order-result-item"
                    className="font-serif text-base sm:text-lg font-bold text-[#0f172a] mt-1"
                  >
                    {activeRecord.itemName}{" "}
                    <span className="font-sans text-xs font-normal text-neutral-600">
                      ({activeRecord.itemSpec})
                    </span>
                  </p>
                  <p className="text-xs text-neutral-600 mt-1">
                    Origin: <strong className="font-medium text-neutral-800">{activeRecord.originAtelier}</strong> &rarr; Destination:{" "}
                    <strong className="font-medium text-neutral-800">{activeRecord.destinationCity}</strong>
                  </p>
                </div>

                {/* Estimated Delivery Date & Carrier Summary */}
                <div className="lg:text-right border-t lg:border-t-0 pt-3 lg:pt-0 border-neutral-200/80 shrink-0">
                  <div className="text-[11px] font-medium text-neutral-500">
                    Estimated Delivery Date
                  </div>
                  <div
                    data-testid="track-order-delivery-date"
                    className="font-mono tabular-nums text-sm font-bold text-[#064e3b] mt-0.5"
                  >
                    {activeRecord.estimatedDeliveryDate}
                  </div>
                  <div
                    data-testid="track-order-result-eta"
                    className="text-xs font-medium text-[#b45309] mt-0.5"
                  >
                    {activeRecord.estimatedDelivery}
                  </div>
                  <div className="text-[11px] text-neutral-500 font-mono tabular-nums mt-0.5">
                    Value: {activeRecord.amountFormatted} · Ref: {activeRecord.insuredCourierRef}
                  </div>
                </div>
              </div>

              {/* 4-Stage Order Progress Timeline */}
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xs font-semibold text-neutral-800 tracking-wide">
                    Order Progress Milestones (Stage {activeRecord.currentStep} of 4)
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-neutral-500">
                    Vault Seal: {activeRecord.vaultSealCode}
                  </span>
                </div>

                <ol
                  data-testid="track-order-timeline"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  {activeRecord.milestones.map((milestone) => {
                    const isDone = milestone.state === "completed";
                    const isCurrent = milestone.state === "current";

                    return (
                      <li
                        key={milestone.step}
                        data-testid={`track-order-step-${milestone.step}`}
                        data-step-state={milestone.state}
                        className={`rounded-xl border p-4 transition-all ${
                          isCurrent
                            ? "border-[#b45309] bg-amber-50/40 ring-1 ring-[#b45309]/30"
                            : isDone
                              ? "border-emerald-800/25 bg-emerald-50/25"
                              : "border-neutral-200 bg-white opacity-80"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-mono tabular-nums font-bold ${
                              isCurrent
                                ? "bg-[#b45309] text-white"
                                : isDone
                                  ? "bg-[#064e3b] text-white"
                                  : "bg-neutral-200 text-neutral-600"
                            }`}
                          >
                            {isDone ? "✓" : milestone.step}
                          </span>
                          <span className="text-[10px] font-mono tabular-nums text-neutral-500">
                            {milestone.timestamp}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-[#0f172a]">
                          {milestone.title}
                        </h4>
                        <p className="text-[11px] font-medium text-[#064e3b] mt-0.5">
                          {milestone.location}
                        </p>
                        <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                          {milestone.detail}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Detailed Chronological Shipping & Vault Custody Updates Log */}
              <div
                data-testid="track-order-shipping-updates"
                className="mt-7 pt-6 border-t border-neutral-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#0f172a]">
                      Detailed Shipping &amp; Vault Custody Updates
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Carrier Partner: <strong className="text-neutral-700">{activeRecord.carrierPartner}</strong> · Tracking Waybill:{" "}
                      <span className="font-mono tabular-nums text-neutral-800">{activeRecord.insuredCourierRef}</span>
                    </p>
                  </div>
                  <span className="text-xs text-[#064e3b] font-medium">
                    100% Transit Insurance Active
                  </span>
                </div>

                <ol className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-[#FAF8F5]/60">
                  {activeRecord.shippingUpdates.map((update, idx) => (
                    <li
                      key={update.id}
                      data-testid={`track-order-shipping-update-${idx}`}
                      className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#0f172a]">
                            {update.isLatest ? "Latest Scan — " : ""}
                            {update.eventTitle}
                          </span>
                          <span aria-hidden="true" className="text-neutral-400">
                            ·
                          </span>
                          <span className="text-[#064e3b] font-medium">
                            {update.location}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                          {update.custodyNote}
                        </p>
                      </div>

                      <div className="font-mono tabular-nums text-[11px] text-neutral-500 sm:text-right shrink-0">
                        {update.timestamp}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-4 text-[11px] text-neutral-500 text-center">
                Fictional demonstration order tracker — simulated statuses and insured logistics events for preview purposes only.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TrackOrderSection;
