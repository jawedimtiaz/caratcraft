import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { SeoHead } from "~/components/layout/SeoHead";
import { PREVIOUS_PURCHASE_ORDERS } from "~/components/home/MyOrdersSection";

export function meta() {
  return [
    { title: "Jawed Privilege Rewards & Loyalty Dashboard — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Manage your Jawed Privilege loyalty points balance, review past purchase point earnings, and redeem exclusive fine jewellery vouchers.",
    },
  ];
}

export function loader({ request }: { request: Request }) {
  const reqUrl = new URL(request.url);
  return {
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

function LoyaltyDashboardRoute({
  loaderData,
}: {
  loaderData: { canonicalUrl: string };
}) {
  const [pointsBalance, setPointsBalance] = React.useState(4850);
  const [redeemedVoucher, setRedeemedVoucher] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const rewardTiers = [
    { id: "v1", title: "₹1,000 Fine Jewellery Voucher", cost: 1000, code: "JAWED-LOYALTY-1K" },
    { id: "v2", title: "₹2,500 Solitaire & Ring Discount", cost: 2500, code: "JAWED-LOYALTY-2500" },
    { id: "v3", title: "₹5,000 Heritage Polki & Bridal Credit", cost: 5000, code: "JAWED-LOYALTY-5K" },
    { id: "v4", title: "Complimentary Annual Ultrasonic Spa & Prong Check", cost: 750, code: "JAWED-SPA-VIP" },
  ];

  const handleRedeem = (reward: typeof rewardTiers[0]) => {
    if (pointsBalance < reward.cost) {
      setErrorMessage(`Insufficient points. You need ${reward.cost.toLocaleString("en-IN")} points to redeem "${reward.title}".`);
      return;
    }
    setPointsBalance((prev) => prev - reward.cost);
    setRedeemedVoucher(`Successfully redeemed "${reward.title}"! Voucher Code: ${reward.code}`);
    setErrorMessage(null);
    window.setTimeout(() => setRedeemedVoucher(null), 7000);
  };

  // Calculate points earned per past purchase (1 pt per ₹100 spent)
  const purchaseEarnings = PREVIOUS_PURCHASE_ORDERS.map((order) => {
    const earned = Math.round(order.totalAmount / 100);
    return {
      orderNumber: order.orderNumber,
      purchasedOn: order.purchasedOn,
      itemName: order.items[0]?.title ?? "Fine Jewellery Piece",
      totalAmount: order.totalAmount,
      pointsEarned: earned,
      status: order.statusLabel,
    };
  });

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#0F172A] antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title="Jawed Privilege Rewards & Loyalty Dashboard — Jawed Jewellers"
        description="Manage your Jawed Privilege loyalty points balance, review past purchase point earnings, and redeem exclusive fine jewellery vouchers."
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />

      <GlobalHeader badgeText="Jawed Privilege Club" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <Container size="lg">
          {/* Breadcrumb / Top Bar */}
          <div className="mb-6 flex items-center justify-between">
            <nav aria-label="Breadcrumb" className="text-xs text-neutral-500">
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#064E3B] transition-colors">
                    Home
                  </Link>
                </li>
                <span aria-hidden="true">/</span>
                <li>
                  <Link to="/orders" className="hover:text-[#064E3B] transition-colors">
                    My Orders
                  </Link>
                </li>
                <span aria-hidden="true">/</span>
                <li className="text-neutral-900 font-semibold" aria-current="page">
                  Loyalty Dashboard
                </li>
              </ol>
            </nav>

            <Link
              to="/orders"
              className="text-xs font-semibold text-[#064E3B] hover:text-[#B45309] transition-colors"
            >
              &larr; Back to Order History
            </Link>
          </div>

          {/* Dashboard Hero Card */}
          <div
            data-testid="loyalty-hero-card"
            className="bg-gradient-to-br from-[#064E3B] via-[#043327] to-[#02221A] text-white rounded-2xl p-6 sm:p-10 shadow-2xl border border-amber-500/30 relative overflow-hidden mb-12"
          >
            {/* Ambient Glow */}
            <div
              className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-semibold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  Gold Member Tier · Privileged Status
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white leading-tight">
                  Jawed Privilege Rewards
                </h1>

                <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                  Thank you for your enduring patronage. You earn 1 reward point for every ₹100 spent across all verified BIS hallmarked gold, diamond, and Polki creations.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-neutral-400 font-medium">
                      Current Points Balance
                    </span>
                    <span
                      data-testid="loyalty-dashboard-balance"
                      className="font-mono text-4xl sm:text-5xl font-bold text-amber-300 tracking-tight"
                    >
                      {pointsBalance.toLocaleString("en-IN")}{" "}
                      <span className="text-sm font-normal text-neutral-300">pts</span>
                    </span>
                  </div>

                  <div className="border-l border-white/15 pl-6">
                    <span className="block text-xs uppercase tracking-wider text-neutral-400 font-medium">
                      Next Tier Progress (Platinum)
                    </span>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-white tracking-tight">
                      ₹4,85,000 / ₹10,00,000
                    </span>
                    <div className="mt-2 w-48 h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: "48.5%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions / Summary box */}
              <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/15 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Privilege Club Benefits
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-200">
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-300 font-bold">✓</span>
                    <span>1% cashback equivalent in reward points on every purchase</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-300 font-bold">✓</span>
                    <span>Complimentary annual ultrasonic cleaning &amp; prong inspection</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-300 font-bold">✓</span>
                    <span>Early VIP access to limited-edition Polki &amp; bridal showcases</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-300 font-bold">✓</span>
                    <span>100% insured free Pan-India doorstep delivery</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Success / Error Alerts */}
          {redeemedVoucher && (
            <div
              role="alert"
              data-testid="loyalty-dashboard-success"
              className="mb-8 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-medium flex items-center justify-between shadow-xs"
            >
              <span>✓ {redeemedVoucher}</span>
              <button
                type="button"
                onClick={() => setRedeemedVoucher(null)}
                className="text-xs text-emerald-700 hover:text-emerald-950 font-semibold"
              >
                Dismiss
              </button>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              data-testid="loyalty-dashboard-error"
              className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-sm font-medium flex items-center justify-between shadow-xs"
            >
              <span>⚠ {errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                className="text-xs text-amber-700 hover:text-amber-950 font-semibold"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Points Earning History */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-6">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                      Points Earning History
                    </h2>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Points credited from your verified past purchases and atelier orders.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF8F5] border border-neutral-200 text-[#064E3B]">
                    {purchaseEarnings.length} Transactions
                  </span>
                </div>

                <div
                  className="divide-y divide-neutral-200"
                  data-testid="loyalty-history-list"
                >
                  {purchaseEarnings.map((item) => (
                    <div key={item.orderNumber} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#064E3B]">
                            {item.orderNumber}
                          </span>
                          <span className="text-[11px] text-neutral-400">·</span>
                          <span className="text-xs text-neutral-500">{item.purchasedOn}</span>
                        </div>
                        <h3 className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5">
                          {item.itemName}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Order Total: ₹{item.totalAmount.toLocaleString("en-IN")} ({item.status})
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono font-bold text-sm text-[#B45309] block">
                          +{item.pointsEarned.toLocaleString("en-IN")} pts
                        </span>
                        <span className="text-[10px] text-emerald-700 font-medium">Credited</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Reward Redemption Section & Explanation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="pb-4 border-b border-neutral-200 mb-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                    Redeem Rewards
                  </h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Exchange your accumulated points for instant checkout vouchers.
                  </p>
                </div>

                <div className="space-y-4" data-testid="loyalty-rewards-list">
                  {rewardTiers.map((reward) => {
                    const canAfford = pointsBalance >= reward.cost;
                    return (
                      <div
                        key={reward.id}
                        className="p-4 rounded-xl border border-neutral-200 bg-[#FAF8F5] flex items-center justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-semibold text-sm text-[#0F172A]">{reward.title}</h3>
                          <p className="font-mono text-xs text-[#B45309] font-medium mt-0.5">
                            Cost: {reward.cost.toLocaleString("en-IN")} points
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRedeem(reward)}
                          disabled={!canAfford}
                          data-testid={`loyalty-redeem-btn-${reward.id}`}
                          className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                            canAfford
                              ? "bg-[#064E3B] text-white hover:bg-[#043327] shadow-xs"
                              : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                          }`}
                        >
                          {canAfford ? "Redeem" : "Locked"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <Link
                    to="/rewards-catalog"
                    className="w-full min-h-[44px] flex items-center justify-center rounded-xl border border-[#064E3B] bg-white hover:bg-emerald-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#064E3B] transition-colors shadow-2xs"
                  >
                    Browse Full Rewards Catalog &rarr;
                  </Link>
                </div>

                {/* How It Works Guide */}
                <div className="mt-8 pt-6 border-t border-neutral-200 space-y-3">
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                    How Loyalty Points Work
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-neutral-600 leading-relaxed">
                    <li>
                      <strong className="text-neutral-900">Earn on Purchases:</strong> Every verified order automatically credits 1 point per ₹100 spent upon delivery.
                    </li>
                    <li>
                      <strong className="text-neutral-900">Instant Redemption:</strong> Convert points into discount voucher codes right from this dashboard.
                    </li>
                    <li>
                      <strong className="text-neutral-900">Apply at Checkout:</strong> Enter your reward voucher code during mini-cart checkout to deduct the discount immediately.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default LoyaltyDashboardRoute;
