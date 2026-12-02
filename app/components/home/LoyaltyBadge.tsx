import * as React from "react";
import { Link } from "react-router";

export interface LoyaltyBadgeProps {
  points?: number;
  tierName?: string;
  variant?: "compact" | "default" | "pill";
  className?: string;
}

export const LoyaltyBadge: React.FC<LoyaltyBadgeProps> = ({
  points = 4850,
  tierName = "Gold Tier",
  variant = "default",
  className = "",
}) => {
  if (variant === "compact") {
    return (
      <Link
        to="/loyalty"
        data-testid="loyalty-badge-compact"
        className={`group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300/80 text-amber-900 text-xs font-semibold hover:bg-amber-100 transition-colors shadow-2xs ${className}`}
        title={`${points.toLocaleString("en-IN")} pts (${tierName}) — Click to open Jawed Privilege Club`}
      >
        <span
          className="w-2 h-2 rounded-full bg-[#B45309] animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="font-mono tabular-nums font-bold text-[#064E3B]">
          {points.toLocaleString("en-IN")} pts
        </span>
      </Link>
    );
  }

  if (variant === "pill") {
    return (
      <Link
        to="/loyalty"
        data-testid="loyalty-badge-pill"
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#064E3B] to-[#043327] text-amber-200 border border-amber-400/40 text-xs font-semibold shadow-xs hover:border-amber-400 transition-all ${className}`}
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
        <span>{tierName}</span>
        <span className="text-white/40">|</span>
        <span className="font-mono font-bold text-amber-300 tabular-nums">
          {points.toLocaleString("en-IN")} pts
        </span>
      </Link>
    );
  }

  return (
    <Link
      to="/loyalty"
      data-testid="loyalty-badge-default"
      className={`group flex items-center gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#064E3B] via-[#043327] to-[#02221A] text-white border border-amber-500/30 shadow-md hover:border-amber-400 transition-all cursor-pointer ${className}`}
    >
      <div className="w-10 h-10 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold shrink-0">
        👑
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
            {tierName}
          </span>
          <span className="w-1 h-1 rounded-full bg-amber-400" />
          <span className="text-[11px] text-neutral-300">Privilege Club</span>
        </div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span
            data-testid="loyalty-badge-points-val"
            className="font-mono text-lg font-bold text-white tracking-tight"
          >
            {points.toLocaleString("en-IN")} pts
          </span>
          <span className="text-xs text-amber-200/90 group-hover:underline">
            Redeem rewards &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LoyaltyBadge;
