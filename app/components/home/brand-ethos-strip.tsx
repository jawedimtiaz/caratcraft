import * as React from "react";
import { Container } from "~/components/layout/container";
import { BRAND_PILLARS } from "~/data/homepage";

export const BrandEthosStrip: React.FC = () => {
  return (
    <section
      aria-label="Brand Ethos & Core Values"
      className="border-b border-neutral-200 bg-[#fffbeb] py-8 text-[#0f172a]"
      data-testid="brand-ethos-strip"
    >
      <Container size="lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col items-center text-center p-3 rounded-lg hover:bg-amber-100/50 transition-colors"
            >
              <div
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-amber-200/60 shadow-xs mb-3 text-2xl"
                aria-hidden="true"
              >
                {pillar.icon}
              </div>

              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#064e3b]">
                {pillar.title}
              </h2>

              <p className="mt-1 text-[11px] sm:text-xs text-neutral-600 leading-relaxed max-w-[220px]">
                {pillar.description}
              </p>

              <span className="mt-2 text-[10px] font-medium tracking-widest uppercase text-[#b45309]">
                {pillar.tagline}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
