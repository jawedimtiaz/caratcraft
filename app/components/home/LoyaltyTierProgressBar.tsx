import * as React from "react";
import { Link } from "react-router";

export type LoyaltyTierName = "Bronze" | "Silver" | "Gold" | "Platinum";

export interface TierThreshold {
  name: LoyaltyTierName;
  minPoints: number;
  maxPoints: number;
}

export const TIER_THRESHOLDS: TierThreshold[] = [
  { name: "Bronze", minPoints: 0, maxPoints: 1000 },
  { name: "Silver", minPoints: 1000, maxPoints: 3000 },
  { name: "Gold", minPoints: 3000, maxPoints: 10000 },
  { name: "Platinum", minPoints: 10000, maxPoints: 25000 },
];

export function calculateTierProgress(points: number) {
  const currentTierObj =
    TIER_THRESHOLDS.slice().reverse().find((t) => points >= t.minPoints) ??
    TIER_THRESHOLDS[0];

  const currentTierIndex = TIER_THRESHOLDS.findIndex(
    (t) => t.name === currentTierObj.name,
  );
  const nextTierObj = TIER_THRESHOLDS[currentTierIndex + 1] ?? null;

  if (!nextTierObj) {
    return {
      currentTier: currentTierObj.name,
      nextTier: null,
      pointsInTier: points - currentTierObj.minPoints,
      pointsNeededForNext: 0,
      progressPercent: 100,
      isMaxTier: true,
    };
  }

  const span = nextTierObj.minPoints - currentTierObj.minPoints;
  const currentInSpan = points - currentTierObj.minPoints;
  const rawPercent = Math.round((currentInSpan / span) * 100);
  const progressPercent = Math.min(Math.max(rawPercent, 0), 100);
  const pointsNeededForNext = Math.max(nextTierObj.minPoints - points, 0);

  return {
    currentTier: currentTierObj.name,
    nextTier: nextTierObj.name,
    pointsInTier: currentInSpan,
    pointsNeededForNext,
    progressPercent,
    isMaxTier: false,
  };
}

export interface LoyaltyTierProgressBarProps {
  points?: number;
  compact?: boolean;
  className?: string;
}

export const LoyaltyTierProgressBar: React.FC<LoyaltyTierProgressBarProps> = ({
  points = 4850,
  compact = false,
  className = "",
}) => {
  const info = React.useMemo(() => calculateTierProgress(points), [points]);

  if (compact) {
    return (
      <Link
        to="/loyalty"
        data-testid="loyalty-tier-progress-compact"
        className={`group block bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-3 text-white transition-all ${className}`}
      >
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold text-amber-200">
            {info.currentTier} Tier
          </span>
          {info.nextTier ? (
            <span className="text-neutral-300 font-mono text-[11px]">
              {info.pointsNeededForNext.toLocaleString("en-IN")} pts to {info.nextTier}
            </span>
          ) : (
            <span className="text-amber-300 font-semibold text-[11px]">Max Tier Reached</span>
          )}
        </div>
        <div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-amber-200 rounded-full transition-all duration-500"
            style={{ width: `${info.progressPercent}%` }}
          />
        </div>
      </Link>
    );
  }

  return (
    <div
      data-testid="loyalty-tier-progress-card"
      className={`bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-3 font-sans ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#064E3B] animate-pulse" />
          <span className="font-semibold text-sm text-[#0F172A]">
            Jawed Privilege Status: <span className="text-[#B45309]">{info.currentTier}</span>
          </span>
        </div>

        {info.nextTier ? (
          <span className="text-xs text-neutral-600 font-mono">
            <strong className="text-[#0F172A]">{info.pointsNeededForNext.toLocaleString("en-IN")} pts</strong> needed to reach{" "}
            <strong className="text-[#064E3B]">{info.nextTier} Tier</strong>
          </span>
        ) : (
          <span className="text-xs text-amber-700 font-semibold font-mono">
            Maximum Platinum Tier Unlocked 👑
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[11px] font-mono text-neutral-500">
          <span>{info.currentTier}</span>
          <span className="font-semibold text-[#064E3B]">{info.progressPercent}% progress</span>
          <span>{info.nextTier ?? "Max"}</span>
        </div>
        <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden p-0.5 border border-neutral-200/80">
          <div
            className="h-full bg-gradient-to-r from-[#064E3B] via-emerald-600 to-amber-500 rounded-full transition-all duration-700 shadow-2xs"
            style={{ width: `${info.progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoyaltyTierProgressBar;
