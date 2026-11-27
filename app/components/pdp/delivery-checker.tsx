/**
 * Phase 6.4 PDP Simulated Indian Pincode Delivery Estimator
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { PincodeDeliveryResult } from "~/types/product-detail";

export const DeliveryChecker: React.FC = () => {
  const [pincode, setPincode] = React.useState("");
  const [result, setResult] = React.useState<PincodeDeliveryResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isChecking, setIsChecking] = React.useState(false);

  // Common Indian metro prefix ranges (Delhi, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad)
  const isMetroPincode = (code: string): boolean => {
    const prefix2 = code.slice(0, 2);
    const prefix3 = code.slice(0, 3);
    return (
      ["11", "40", "56", "70", "60", "50"].includes(prefix2) ||
      ["110", "400", "560", "700", "600", "500"].includes(prefix3)
    );
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = pincode.trim();

    // 6-digit Indian PIN code validation
    if (!/^\d{6}$/.test(cleanCode)) {
      setError("Please enter a valid 6-digit Indian PIN code.");
      setResult(null);
      return;
    }

    setError(null);
    setIsChecking(true);

    setTimeout(() => {
      const isMetro = isMetroPincode(cleanCode);
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + (isMetro ? 2 : 4));

      const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "short",
      });

      setResult({
        pincode: cleanCode,
        isValid: true,
        isMetro,
        estimatedDate: formattedDate,
        deliveryType: isMetro ? "express" : "standard",
        tryAtHomeAvailable: true,
        showroomAvailabilityCount: isMetro ? 2 : 1,
      });
      setIsChecking(false);
    }, 150);
  };

  return (
    <div
      data-testid="pdp-delivery-checker"
      className="flex flex-col gap-3 p-4 bg-white border border-[#E2E8F0] rounded-xl shadow-xs"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
          <span>🚚</span> Check Delivery & Showroom Trial
        </span>
        <span className="text-[11px] text-[#64748B]">Across India</span>
      </div>

      {/* Form Input */}
      <form onSubmit={handleCheck} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            name="pincode"
            maxLength={6}
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, ""));
              if (error) setError(null);
            }}
            placeholder="Enter 6-digit PIN code (e.g. 110001)"
            data-testid="pincode-input"
            aria-label="Enter 6-digit PIN code"
            aria-invalid={!!error}
            aria-describedby={error ? "pincode-error" : undefined}
            className={`w-full px-3 py-2 text-xs rounded-lg border font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#B45309] min-h-[44px] ${
              error ? "border-[#DC2626] bg-[#FEF2F2]" : "border-[#E2E8F0] bg-[#FAF8F5]"
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={isChecking}
          data-testid="pincode-check-button"
          className="px-5 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold min-h-[44px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          {isChecking ? "Checking..." : "Check"}
        </button>
      </form>

      {/* Error message */}
      {error && (
        <p
          id="pincode-error"
          role="alert"
          data-testid="pincode-error-message"
          className="text-xs font-medium text-[#DC2626]"
        >
          {error}
        </p>
      )}

      {/* Results Box */}
      {result && (
        <div
          data-testid="pincode-result-box"
          className="flex flex-col gap-2 p-3 bg-[#FAF8F5] rounded-lg border border-[#E2E8F0] text-xs text-[#0F172A]"
        >
          <div className="flex items-center gap-1.5 font-semibold text-[#064E3B]">
            <span>✓</span>
            <span data-testid="delivery-date-text">
              {result.deliveryType === "express"
                ? `⚡ Express Delivery by ${result.estimatedDate} (Simulated)`
                : `Standard Delivery by ${result.estimatedDate} (Simulated)`}
            </span>
          </div>

          <div className="flex flex-col gap-1 text-[11px] text-[#475569] border-t border-[#E2E8F0] pt-2">
            <span className="flex items-center gap-1">
              <span>🏠</span> Try at Home available in PIN {result.pincode} (Up to 5 designs)
            </span>
            <span className="flex items-center gap-1">
              <span>🏛️</span> Available for private viewing in {result.showroomAvailabilityCount} Jawed Jewellers showroom(s)
            </span>
          </div>
        </div>
      )}

      {/* Mandatory Demonstration Notice */}
      <p
        data-testid="delivery-simulation-notice"
        className="text-[11px] text-[#64748B] italic bg-[#FAF8F5] p-2 rounded border border-[#E2E8F0]"
      >
        Demonstration estimate only. No live courier or inventory service is connected.
      </p>
    </div>
  );
};
