/**
 * Phase 6.4 PDP Educational Buying Guidance Cards
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";

export const ProductGuidance: React.FC = () => {
  const guides = [
    {
      title: "Diamond Buying Guide (The 4Cs)",
      desc: "Understand Cut, Color, Clarity, and Carat weight to choose your perfect diamond.",
      icon: "💎",
    },
    {
      title: "Precious Metal Care",
      desc: "Maintain the radiant luster of your 14KT, 18KT, and 22KT gold fine jewellery.",
      icon: "✨",
    },
    {
      title: "Jewellery Gifting & Sizing",
      desc: "How to select rings, earrings, and necklaces for special celebrations.",
      icon: "🎁",
    },
  ];

  return (
    <section
      data-testid="pdp-guidance-section"
      aria-label="Jewellery Education & Guides"
      className="flex flex-col gap-3 p-5 bg-[#FAF8F5] border border-[#E2E8F0] rounded-xl"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg font-bold text-[#0F172A]">
          Jewellery Guidance & Care
        </h3>
        <span className="text-xs text-[#64748B]">Jawed Jewellers Atelier</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {guides.map((g, idx) => (
          <div
            key={idx}
            className="p-3 bg-white rounded-lg border border-[#E2E8F0] shadow-2xs flex flex-col gap-1.5"
          >
            <div className="text-xl" aria-hidden="true">{g.icon}</div>
            <h4 className="font-semibold text-xs text-[#0F172A]">{g.title}</h4>
            <p className="text-[11px] text-[#64748B] leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
