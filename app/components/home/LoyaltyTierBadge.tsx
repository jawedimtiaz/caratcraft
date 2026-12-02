import * as React from "react";
import { Link } from "react-router";

export type LoyaltyTier = "Bronze" | "Silver" | "Gold" | "Platinum";

export interface LoyaltyTierBadgeProps {
  tier?: LoyaltyTier | string;
  points?: number;
  showPoints?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LoyaltyTierBadge: React.FC<LoyaltyTierBadgeProps> = ({
  tier = "Gold",
  points,
  showPoints = true,
  size = "md",
  className = "",
}) => {
  const normalizedTier = (
    ["Bronze", "Silver", "Gold", "Platinum"].includes(tier) ? tier : "Gold"
  ) as LoyaltyTier;

  const tierConfig: Record<
    LoyaltyTier,
    {
      bgGradient: string;
      borderColor: string;
      textColor: string;
      accentColor: string;
      minSpend: string;
      icon: React.ReactNode;
    }
  > = {
    Bronze: {
      bgGradient: "from-amber-900/10 via-amber-800/5 to-transparent",
      borderColor: "border-amber-700/40",
      textColor: "text-amber-900",
      accentColor: "#b45309",
      minSpend: "₹0 – ₹1,00,000",
      icon: (
        <svg className="w-4 h-4 fill-current text-amber-700" viewBox="0 0 24 24">
          <path d="M12 2L15 8L21 9L17 14L18 20L12 17L6 20L7 14L3 9L9 8L12 2Z" />
        </svg>
      ),
    },
    Silver: {
      bgGradient: "from-slate-200/40 via-slate-100/20 to-transparent",
      borderColor: "border-slate-300",
      textColor: "text-slate-800",
      accentColor: "#64748b",
      minSpend: "₹1,00,000 – ₹3,00,000",
      icon: (
        <svg className="w-4 h-4 fill-current text-slate-600" viewBox="0 0 24 24">
          <path d="M12 2L2 7L12 12L22 7L12 2Z M2 17L12 22L22 17 M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    },
    Gold: {
      bgGradient: "from-amber-400/20 via-amber-300/10 to-transparent",
      borderColor: "border-amber-400/60",
      textColor: "text-amber-950",
      accentColor: "#d97706",
      minSpend: "₹3,00,000 – ₹10,00,000",
      icon: (
        <svg className="w-4 h-4 fill-current text-amber-600" viewBox="0 0 24 24">
          <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5Z M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z" />
        </svg>
      ),
    },
    Platinum: {
      bgGradient: "from-emerald-900/15 via-[#064E3B]/10 to-transparent",
      borderColor: "border-emerald-500/50",
      textColor: "text-[#064E3B]",
      accentColor: "#064e3b",
      minSpend: "₹10,00,000+",
      icon: (
        <svg className="w-4 h-4 fill-current text-[#064E3B]" viewBox="0 0 24 24">
          <path d="M12 2L19 8V16L12 22L5 16V8L12 2Z" />
        </svg>
      ),
    },
  };

  const currentConfig = tierConfig[normalizedTier];

  const sizeClasses =
    size === "sm"
      ? "px-2.5 py-1 text-[11px]"
      : size === "lg"
        ? "px-4 py-2.5 text-sm"
        : "px-3.5 py-1.5 text-xs";

  return (
    <Link
      to="/loyalty"
      data-testid={`loyalty-tier-badge-${normalizedTier.toLowerCase()}`}
      className={`group inline-flex items-center gap-2 rounded-full border bg-gradient-to-r ${currentConfig.bgGradient} ${currentConfig.borderColor} ${currentConfig.textColor} font-semibold shadow-2xs hover:shadow-md transition-all cursor-pointer ${sizeClasses} ${className}`}
      title={`Jawed Privilege ${normalizedTier} Tier — Click to open Loyalty Dashboard`}
    >
      <span
        className="flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-xs shrink-0"
        style={{ color: currentConfig.accentColor }}
      >
        {currentConfig.icon}
      </span>

      <span className="flex items-center gap-1.5">
        <span className="tracking-tight">{normalizedTier} Tier</span>
        {showPoints && typeof points === "number" && (
          <>
            <span className="text-neutral-300" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums font-bold text-[#064E3B]">
              {points.toLocaleString("en-IN")} pts
            </span>
          </>
        )}
      </span>
    </Link>
  );
};

export default LoyaltyTierBadge;
