import * as React from "react";
import { Link } from "react-router";

export interface LoyaltyPointsCardProps {
  initialPoints?: number;
  tierName?: string;
  lifetimeSpent?: number;
}

export const LoyaltyPointsCard: React.FC<LoyaltyPointsCardProps> = ({
  initialPoints = 4850,
  tierName = "Jawed Privilege Gold Tier",
  lifetimeSpent = 485000,
}) => {
  const [points, setPoints] = React.useState<number>(initialPoints);
  const [redeemedVoucher, setRedeemedVoucher] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const redemptionOptions = [
    { id: "v1", pointsCost: 1000, discountValue: "₹1,000 Off Any Fine Jewellery Order", code: "JAWED-REWARD-1K" },
    { id: "v2", pointsCost: 2500, discountValue: "₹2,500 Off Diamond Solitaires & Rings", code: "JAWED-REWARD-25" },
    { id: "v3", pointsCost: 5000, discountValue: "₹5,000 Off 22KT Polki & Heritage Sets", code: "JAWED-REWARD-5K" },
  ];

  const handleRedeem = (opt: typeof redemptionOptions[0]) => {
    if (points < opt.pointsCost) {
      setErrorMessage(`Insufficient points. You need ${opt.pointsCost.toLocaleString("en-IN")} points to redeem this voucher.`);
      return;
    }

    setPoints((prev) => prev - opt.pointsCost);
    setRedeemedVoucher(`Successfully redeemed ${opt.discountValue}! Voucher Code: ${opt.code}`);
    setErrorMessage(null);

    window.setTimeout(() => {
      setRedeemedVoucher(null);
    }, 6000);
  };

  return (
    <div
      data-testid="loyalty-points-card"
      className="bg-gradient-to-br from-[#064E3B] via-[#043327] to-[#02221A] text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-amber-500/30 relative overflow-hidden"
    >
      {/* Decorative Gold Watermark */}
      <div
        className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        {/* Left Side: Points Balance & Tier Info */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            {tierName}
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-white">
            Jawed Privilege Rewards
          </h2>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Earn 1 privilege point for every ₹100 spent across all verified fine gold, diamond, and Polki purchases. Redeem points instantly for checkout vouchers or complimentary atelier services.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                Available Balance
              </span>
              <span
                data-testid="loyalty-points-balance"
                className="font-mono text-3xl sm:text-4xl font-bold text-amber-300 tracking-tight"
              >
                {points.toLocaleString("en-IN")} <span className="text-xs font-normal text-neutral-300">pts</span>
              </span>
            </div>

            <div className="border-l border-white/10 pl-6">
              <span className="block text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                Lifetime Qualified Spend
              </span>
              <span className="font-mono text-xl sm:text-2xl font-semibold text-white tracking-tight">
                ₹{lifetimeSpent.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="pt-1">
            <Link
              to="/loyalty"
              className="inline-flex items-center text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 transition-colors"
            >
              Open Full Loyalty Points Dashboard &rarr;
            </Link>
          </div>
        </div>

        {/* Right Side: Redemption Options */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/15 lg:max-w-md w-full space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-white">
              Instant Voucher Redemption
            </h3>
            <span className="text-[11px] font-mono text-amber-300">No Expiry</span>
          </div>

          {redeemedVoucher && (
            <div
              role="alert"
              data-testid="loyalty-success-alert"
              className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-400 text-emerald-100 text-xs font-medium leading-relaxed"
            >
              ✓ {redeemedVoucher}
            </div>
          )}

          {errorMessage && (
            <p role="alert" data-testid="loyalty-error-alert" className="text-xs text-amber-300 font-medium">
              {errorMessage}
            </p>
          )}

          <div className="space-y-2.5">
            {redemptionOptions.map((opt) => {
              const canAfford = points >= opt.pointsCost;
              return (
                <div
                  key={opt.id}
                  className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between gap-3 hover:bg-white/10 transition-colors"
                >
                  <div>
                    <span className="block text-xs font-semibold text-white">{opt.discountValue}</span>
                    <span className="block text-[11px] font-mono text-amber-200/90 mt-0.5">
                      Cost: {opt.pointsCost.toLocaleString("en-IN")} points
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRedeem(opt)}
                    disabled={!canAfford}
                    data-testid={`loyalty-redeem-${opt.id}`}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      canAfford
                        ? "bg-amber-400 text-neutral-950 hover:bg-amber-300 shadow-xs"
                        : "bg-white/10 text-neutral-400 cursor-not-allowed opacity-60"
                    }`}
                  >
                    {canAfford ? "Redeem" : "Locked"}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-neutral-400 text-center">
            Vouchers can be applied instantly in your shopping bag or mini-cart checkout.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyPointsCard;
