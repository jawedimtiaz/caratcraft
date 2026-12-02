import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { SeoHead } from "~/components/layout/SeoHead";
import { LoyaltyBadge } from "~/components/home/LoyaltyBadge";

export function meta() {
  return [
    { title: "Loyalty Rewards Catalog & Voucher Redemption — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Browse and redeem exclusive fine jewellery vouchers, complimentary atelier spa services, and signature heirloom pieces using your Jawed Privilege points.",
    },
  ];
}

export function loader({ request }: { request: Request }) {
  const reqUrl = new URL(request.url);
  return {
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

interface RewardItem {
  id: string;
  category: "vouchers" | "atelier-services" | "signature-pieces";
  title: string;
  description: string;
  pointsCost: number;
  valueLabel: string;
  badgeTag: string;
  imageUrl?: string;
  code: string;
}

const REWARDS_CATALOG: RewardItem[] = [
  {
    id: "rw-1",
    category: "vouchers",
    title: "₹1,000 Fine Jewellery Voucher",
    description: "Instant discount voucher applicable on any 18KT gold band, pendant, or everyday necklace in your shopping bag.",
    pointsCost: 1000,
    valueLabel: "₹1,000 Value",
    badgeTag: "Instant Voucher",
    code: "JAWED-REWARD-1K",
  },
  {
    id: "rw-2",
    category: "vouchers",
    title: "₹2,500 Solitaire & Diamond Ring Credit",
    description: "Exclusive credit applicable toward any diamond solitaire ring, engagement band, or bridal halo setting.",
    pointsCost: 2500,
    valueLabel: "₹2,500 Value",
    badgeTag: "Solitaire Special",
    code: "JAWED-REWARD-25",
  },
  {
    id: "rw-3",
    category: "vouchers",
    title: "₹5,000 Heritage Polki & Bridal Set Voucher",
    description: "Premium voucher discount for heavy 22KT uncut Polki chokers, Kundan necklaces, and temple heritage sets.",
    pointsCost: 5000,
    valueLabel: "₹5,000 Value",
    badgeTag: "Bridal Tier",
    code: "JAWED-REWARD-5K",
  },
  {
    id: "rw-4",
    category: "atelier-services",
    title: "Complimentary Annual Ultrasonic Spa & 6-Prong Check",
    description: "Professional ultrasonic deep cleaning, steam sterilization, and tension testing by certified gemologists at any showroom.",
    pointsCost: 750,
    valueLabel: "Complimentary Service",
    badgeTag: "Atelier Care",
    code: "JAWED-SPA-VIP",
  },
  {
    id: "rw-5",
    category: "atelier-services",
    title: "Complimentary Ring Sizing & Laser Engraving",
    description: "One-time precision ring sizing (+/- 2 sizes) and custom personal laser engraving inside the shank.",
    pointsCost: 1200,
    valueLabel: "Bespoke Service",
    badgeTag: "Custom Service",
    code: "JAWED-ENGRAVE-FREE",
  },
  {
    id: "rw-6",
    category: "signature-pieces",
    title: "Exclusive 18KT Gold Minimalist Pendant (Demo Specimen)",
    description: "Handcrafted geometric pendant featuring a flush-set 0.05ct accent diamond on an 16-inch delicate cable chain.",
    pointsCost: 12500,
    valueLabel: "Worth ₹18,500",
    badgeTag: "Physical Reward",
    imageUrl: "/jawedjeweller/assets/products/prod-n01.webp",
    code: "JAWED-GIFT-PENDANT",
  },
];

function RewardsCatalogRoute({ loaderData }: { loaderData: { canonicalUrl: string } }) {
  const [pointsBalance, setPointsBalance] = React.useState(4850);
  const [activeCategory, setActiveCategory] = React.useState<string>("all");
  const [redeemedAlert, setRedeemedAlert] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const filteredRewards = React.useMemo(() => {
    if (activeCategory === "all") return REWARDS_CATALOG;
    return REWARDS_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleRedeem = (item: RewardItem) => {
    if (pointsBalance < item.pointsCost) {
      setErrorMessage(`Insufficient points. You need ${item.pointsCost.toLocaleString("en-IN")} points to claim "${item.title}".`);
      return;
    }

    setPointsBalance((prev) => prev - item.pointsCost);
    setRedeemedAlert(`Successfully claimed "${item.title}"! Your reward voucher code is: ${item.code}`);
    setErrorMessage(null);

    window.setTimeout(() => {
      setRedeemedAlert(null);
    }, 7000);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#0F172A] antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title="Loyalty Rewards Catalog & Voucher Redemption — Jawed Jewellers"
        description="Browse and redeem exclusive fine jewellery vouchers, complimentary atelier spa services, and signature heirloom pieces using your Jawed Privilege points."
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />

      <GlobalHeader badgeText="Jawed Privilege Rewards Catalog" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <Container size="lg">
          {/* Breadcrumb & Header Banner */}
          <div className="mb-8 border-b border-neutral-200/80 pb-6">
            <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 mb-3">
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#064E3B] transition-colors">
                    Home
                  </Link>
                </li>
                <span aria-hidden="true">/</span>
                <li>
                  <Link to="/loyalty" className="hover:text-[#064E3B] transition-colors">
                    Loyalty Dashboard
                  </Link>
                </li>
                <span aria-hidden="true">/</span>
                <li className="text-neutral-900 font-semibold" aria-current="page">
                  Rewards Catalog
                </li>
              </ol>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#B45309] uppercase">
                  Privilege Club Exclusives
                </span>
                <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight">
                  Rewards Catalog &amp; Redemptions
                </h1>
                <p className="mt-2 text-sm text-neutral-600 max-w-2xl leading-relaxed">
                  Redeem your accumulated Jawed Privilege points for checkout discounts, complimentary showroom spa cleaning, or signature physical heirlooms.
                </p>
              </div>

              <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-neutral-200 shadow-xs shrink-0">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-neutral-400 font-medium">
                    Available Balance
                  </span>
                  <span
                    data-testid="rewards-catalog-balance"
                    className="font-mono text-2xl font-bold text-[#064E3B]"
                  >
                    {pointsBalance.toLocaleString("en-IN")} pts
                  </span>
                </div>
                <LoyaltyBadge points={pointsBalance} tierName="Gold Tier" variant="compact" />
              </div>
            </div>
          </div>

          {/* Alert Banners */}
          {redeemedAlert && (
            <div
              role="alert"
              data-testid="rewards-success-alert"
              className="mb-8 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-medium flex items-center justify-between shadow-xs"
            >
              <span>✓ {redeemedAlert}</span>
              <button
                type="button"
                onClick={() => setRedeemedAlert(null)}
                className="text-xs text-emerald-700 hover:text-emerald-950 font-semibold"
              >
                Dismiss
              </button>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              data-testid="rewards-error-alert"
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

          {/* Category Filter Tabs */}
          <div className="mb-8 flex flex-wrap items-center gap-2" data-testid="rewards-filter-tabs">
            {[
              { id: "all", label: "All Rewards" },
              { id: "vouchers", label: "Discount Vouchers" },
              { id: "atelier-services", label: "Atelier Services" },
              { id: "signature-pieces", label: "Signature Pieces" },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  data-testid={`rewards-tab-${tab.id}`}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#064E3B] text-white shadow-xs"
                      : "bg-white text-neutral-700 border border-neutral-200 hover:border-[#064E3B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Rewards Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-testid="rewards-catalog-grid"
          >
            {filteredRewards.map((reward) => {
              const canAfford = pointsBalance >= reward.pointsCost;

              return (
                <div
                  key={reward.id}
                  data-testid={`reward-card-${reward.id}`}
                  className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:border-amber-400 transition-all group"
                >
                  <div className="space-y-4">
                    {reward.imageUrl && (
                      <div className="aspect-square rounded-xl bg-neutral-950 overflow-hidden relative border border-neutral-200">
                        <img
                          src={reward.imageUrl}
                          alt={reward.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-neutral-900/80 text-amber-300 text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-xs">
                          {reward.badgeTag}
                        </span>
                      </div>
                    )}

                    {!reward.imageUrl && (
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold">
                          {reward.badgeTag}
                        </span>
                        <span className="font-mono text-xs font-bold text-emerald-800">
                          {reward.valueLabel}
                        </span>
                      </div>
                    )}

                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0F172A] group-hover:text-[#064E3B] transition-colors">
                        {reward.title}
                      </h2>
                      <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                        {reward.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-neutral-400">
                        Required Points
                      </span>
                      <span
                        data-testid={`reward-cost-${reward.id}`}
                        className="font-mono text-lg font-bold text-[#B45309]"
                      >
                        {reward.pointsCost.toLocaleString("en-IN")} pts
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRedeem(reward)}
                      disabled={!canAfford}
                      data-testid={`reward-redeem-btn-${reward.id}`}
                      className={`min-h-[44px] px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                        canAfford
                          ? "bg-[#064E3B] text-white hover:bg-[#043327] shadow-xs"
                          : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                      }`}
                    >
                      {canAfford ? "Redeem Reward" : "Points Needed"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default RewardsCatalogRoute;
