import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { SeoHead } from "~/components/layout/SeoHead";
import { SAMPLE_ORDERS, type DemonstrationOrderRecord } from "~/components/home/TrackOrderSection";

export function meta() {
  return [
    { title: "Insured Order Tracking & Vault Dispatch — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Track your fine jewellery shipment in real time with insured vault transit logs, BIS hallmarking confirmation, and OTP verification status.",
    },
  ];
}

export function loader({ request }: { request: Request }) {
  const reqUrl = new URL(request.url);
  const paramOrder = reqUrl.searchParams.get("order")?.trim().toUpperCase();
  return {
    initialOrderNumber: paramOrder && SAMPLE_ORDERS[paramOrder] ? paramOrder : "JJ-ORD-1042",
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

export default function OrderTrackingRoute({
  loaderData,
}: {
  loaderData: { initialOrderNumber: string; canonicalUrl: string };
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryOrder = searchParams.get("order")?.trim().toUpperCase();

  const [orderNumberInput, setOrderNumberInput] = React.useState(
    queryOrder || loaderData.initialOrderNumber,
  );
  const [activeOrder, setActiveOrder] = React.useState<DemonstrationOrderRecord>(
    SAMPLE_ORDERS[queryOrder || loaderData.initialOrderNumber] ?? SAMPLE_ORDERS["JJ-ORD-1042"],
  );
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [copiedSeal, setCopiedSeal] = React.useState(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = orderNumberInput.trim().toUpperCase();
    if (!clean) {
      setErrorMessage("Please enter a valid order number (e.g. JJ-ORD-1042).");
      return;
    }

    const found = SAMPLE_ORDERS[clean];
    if (found) {
      setActiveOrder(found);
      setErrorMessage(null);
      setSearchParams({ order: clean }, { replace: true });
    } else {
      setErrorMessage(
        `Order "${clean}" was not found in our demonstration registry. Try JJ-ORD-1042, JJ-ORD-2089, or JJ-ORD-3115.`,
      );
    }
  };

  const handleSelectPreset = (ordNum: string) => {
    setOrderNumberInput(ordNum);
    const found = SAMPLE_ORDERS[ordNum];
    if (found) {
      setActiveOrder(found);
      setErrorMessage(null);
      setSearchParams({ order: ordNum }, { replace: true });
    }
  };

  const handleCopySeal = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(activeOrder.vaultSealCode);
      setCopiedSeal(true);
      window.setTimeout(() => setCopiedSeal(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#0F172A] antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title="Insured Order Tracking & Vault Dispatch — Jawed Jewellers"
        description="Track your fine jewellery shipment in real time with insured vault transit logs, BIS hallmarking confirmation, and OTP verification status."
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />

      <GlobalHeader badgeText="Secure Vault Tracking" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <Container size="lg">
          {/* Header Banner */}
          <div className="border-b border-neutral-200/80 pb-6 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#B45309] uppercase">
                  Armored Courier &amp; Vault Telemetry
                </span>
                <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight">
                  Real-Time Order Tracking
                </h1>
                <p className="mt-2 text-sm text-neutral-600 max-w-2xl leading-relaxed">
                  Enter your secure order reference number below to review complete courier custody logs, vault seal codes, and estimated delivery timelines.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/orders"
                  className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] shadow-xs transition-colors"
                >
                  &larr; Return to My Orders
                </Link>
              </div>
            </div>

            {/* Quick Presets Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold text-neutral-500 mr-1">Sample Demo Orders:</span>
              {Object.keys(SAMPLE_ORDERS).map((ord) => {
                const isSelected = activeOrder.orderNumber === ord;
                return (
                  <button
                    key={ord}
                    type="button"
                    onClick={() => handleSelectPreset(ord)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#064E3B] text-white shadow-xs"
                        : "bg-white text-neutral-700 border border-neutral-300 hover:border-[#064E3B] hover:text-[#064E3B]"
                    }`}
                  >
                    {ord}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Form Card */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-8 shadow-sm mb-8">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="order-number-input" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  Secure Order Number
                </label>
                <div className="relative">
                  <input
                    id="order-number-input"
                    type="text"
                    value={orderNumberInput}
                    onChange={(e) => {
                      setOrderNumberInput(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="e.g. JJ-ORD-1042"
                    aria-invalid={Boolean(errorMessage)}
                    className="w-full min-h-[46px] pl-4 pr-4 rounded-lg border border-neutral-300 bg-neutral-50/50 text-sm font-mono text-[#0F172A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#B45309] focus:bg-white"
                  />
                </div>
              </div>

              <div className="sm:self-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider shadow-xs transition-colors cursor-pointer"
                >
                  Track Shipment
                </button>
              </div>
            </form>

            {errorMessage && (
              <p role="alert" className="mt-3 text-center text-xs font-medium text-rose-600">
                {errorMessage}
              </p>
            )}
          </div>

          {/* Active Order Details & Timeline */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-8 shadow-sm space-y-8">
            {/* Top Order Overview Banner */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-neutral-200">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono font-bold text-lg text-[#0F172A]">
                    {activeOrder.orderNumber}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      activeOrder.statusTone === "emerald"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : activeOrder.statusTone === "amber"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-slate-100 text-slate-800 border-slate-200"
                    }`}
                  >
                    {activeOrder.statusLabel}
                  </span>
                </div>
                <h2 className="font-serif text-xl text-[#0F172A]">{activeOrder.itemName}</h2>
                <p className="text-xs text-neutral-500">{activeOrder.itemSpec}</p>
              </div>

              <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200/80 space-y-1.5 min-w-[260px]">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-500">Carrier Partner:</span>
                  <span className="font-semibold text-neutral-800">{activeOrder.carrierPartner}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-500">AWB Reference:</span>
                  <span className="font-mono text-neutral-800">{activeOrder.insuredCourierRef}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-500">Destination:</span>
                  <span className="text-neutral-800">{activeOrder.destinationCity}</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-neutral-200">
                  <span className="font-medium text-[#064E3B]">Estimated Delivery:</span>
                  <span className="font-semibold text-[#064E3B]">{activeOrder.estimatedDelivery}</span>
                </div>
              </div>
            </div>

            {/* Vault Seal & Security Banner */}
            <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-900 block">Tamper-Evident Vault Security Seal</span>
                  <span className="font-mono text-xs text-neutral-700">{activeOrder.vaultSealCode}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySeal}
                className="min-h-[38px] px-4 rounded-md bg-white border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedSeal ? "Seal Code Copied!" : "Copy Seal Reference"}
              </button>
            </div>

            {/* Timeline Milestones */}
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#0F172A] mb-6">
                Shipment Milestones
              </h3>

              <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                {activeOrder.milestones.map((milestone) => {
                  const isCompleted = milestone.state === "completed";
                  const isCurrent = milestone.state === "current";

                  return (
                    <div key={milestone.step} className="relative flex items-start gap-4">
                      {/* Node Bullet */}
                      <div
                        className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white ${
                          isCompleted
                            ? "bg-[#064E3B] text-white"
                            : isCurrent
                              ? "bg-amber-500 text-white animate-pulse"
                              : "bg-neutral-200 text-neutral-500"
                        }`}
                      >
                        {isCompleted ? "✓" : milestone.step}
                      </div>

                      <div className="bg-neutral-50/80 p-4 rounded-xl border border-neutral-200/80 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h4 className="font-semibold text-sm text-[#0F172A]">{milestone.title}</h4>
                          <span className="font-mono text-[11px] text-neutral-500">{milestone.timestamp}</span>
                        </div>
                        <p className="text-xs text-[#B45309] font-medium mt-0.5">{milestone.location}</p>
                        <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{milestone.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Chain of Custody Log */}
            <div className="pt-6 border-t border-neutral-200">
              <h3 className="font-serif text-lg font-semibold text-[#0F172A] mb-4">
                Chain of Custody Log
              </h3>

              <div className="space-y-3">
                {activeOrder.shippingUpdates.map((update) => (
                  <div key={update.id} className="p-4 rounded-lg bg-white border border-neutral-200 text-xs space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-semibold text-[#0F172A]">{update.eventTitle}</span>
                      <span className="font-mono text-neutral-500">{update.timestamp}</span>
                    </div>
                    <p className="text-neutral-500">{update.location}</p>
                    <p className="text-neutral-700 font-medium pt-1 border-t border-neutral-100">{update.custodyNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
