/**
 * Phase 6.4 PDP Ring Size Guide Modal Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { INDIAN_RING_SIZES, RING_SIZE_CONVERSIONS } from "~/utils/product-pricing";

interface RingSizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const RingSizeGuideModal: React.FC<RingSizeGuideModalProps> = ({
  isOpen,
  onClose,
  triggerRef,
}) => {
  const modalRef = React.useRef<HTMLDivElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  // Focus trap & Escape key dismissal
  React.useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        triggerRef?.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef?.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ring-size-guide-title"
      data-testid="ring-size-guide-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
    >
      <div
        ref={modalRef}
        className="relative max-w-2xl w-full max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#FAF8F5]">
          <div>
            <h2
              id="ring-size-guide-title"
              data-testid="ring-size-guide-title"
              className="font-serif text-xl font-bold text-[#0F172A]"
            >
              Jawed Jewellers Ring Size Guide
            </h2>
            <p className="text-xs text-[#64748B]">
              Accurate millimetric measurements: Inner Circumference (mm circ.) & Inner Diameter (mm dia.)
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close size guide modal"
            data-testid="size-guide-close-button"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
          >
            <svg className="w-5 h-5 fill-none stroke-currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-6 text-sm">
          {/* Method 1: Ribbon / String Method */}
          <section className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E2E8F0]">
            <h3 className="font-semibold text-[#0F172A] text-sm mb-2 flex items-center gap-1.5">
              <span>🧵</span> How to Measure Your Finger at Home
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#475569] leading-relaxed">
              <li>Wrap a narrow strip of paper or non-stretchy ribbon around the base of the intended finger.</li>
              <li>Mark the exact spot where the ribbon overlaps using a fine pen or pencil.</li>
              <li>Lay the ribbon flat and measure the distance in millimeters with a standard ruler.</li>
              <li>That measurement is your <strong>Inner Circumference (mm circ.)</strong>. Match it in the chart below!</li>
            </ol>
          </section>

          {/* Sizing Table (Dual Column mm circ. and mm dia.) */}
          <section>
            <h3 className="font-semibold text-[#0F172A] text-sm mb-3">
              Standard Indian Ring Size Chart (Sizes 5 to 25)
            </h3>
            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
              <table className="w-full text-xs text-left" data-testid="ring-size-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2.5">Indian Size</th>
                    <th className="p-2.5">Inner Circumference (mm circ.)</th>
                    <th className="p-2.5">Inner Diameter (mm dia.)</th>
                    <th className="p-2.5">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {INDIAN_RING_SIZES.map((row) => (
                    <tr
                      key={row.size}
                      className={row.size === 12 ? "bg-[#FEF3C7]/40 font-semibold" : "hover:bg-[#FAF8F5]"}
                    >
                      <td className="p-2.5 font-bold text-[#0F172A]">
                        Size {row.size} {row.size === 12 && "(Standard Default)"}
                      </td>
                      <td className="p-2.5 font-mono text-[#0F172A]">{row.circumferenceMm} mm</td>
                      <td className="p-2.5 font-mono text-[#64748B]">{row.diameterMm} mm</td>
                      <td className="p-2.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            row.inStock
                              ? "bg-[#064E3B]/10 text-[#064E3B]"
                              : "bg-[#B45309]/10 text-[#B45309]"
                          }`}
                        >
                          {row.inStock ? "Demo stock (Illustrative)" : "Simulated Order"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* International Conversions */}
          <section>
            <h3 className="font-semibold text-[#0F172A] text-sm mb-3">
              International Size Cross-Reference
            </h3>
            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
              <table className="w-full text-xs text-left" data-testid="international-size-table">
                <thead className="bg-[#FAF8F5] text-[#0F172A] font-semibold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-2">Indian</th>
                    <th className="p-2">Circumference</th>
                    <th className="p-2">US</th>
                    <th className="p-2">UK</th>
                    <th className="p-2">EU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {RING_SIZE_CONVERSIONS.map((conv) => (
                    <tr key={conv.indian} className="hover:bg-[#FAF8F5]">
                      <td className="p-2 font-bold text-[#0F172A]">{conv.indian}</td>
                      <td className="p-2 font-mono">{conv.circumferenceMm} mm</td>
                      <td className="p-2">{conv.us}</td>
                      <td className="p-2">{conv.uk}</td>
                      <td className="p-2">{conv.eu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3 border-t border-[#E2E8F0] bg-[#FAF8F5]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#064E3B] hover:bg-[#064E3B]/90 text-white text-xs font-semibold shadow-xs focus:outline-none focus:ring-2 focus:ring-[#B45309]"
          >
            Got it, Return to Product
          </button>
        </div>
      </div>
    </div>
  );
};
