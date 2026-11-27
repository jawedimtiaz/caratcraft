/**
 * Phase 6.4 PDP Technical Product Specifications Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { ProductSpecificationSection } from "~/types/product-detail";

interface ProductSpecificationsProps {
  sections: ProductSpecificationSection[];
  isRing?: boolean;
}

export const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  sections,
  isRing: _isRing = false,
}) => {
  return (
    <section
      data-testid="pdp-specifications-section"
      aria-label="Product Specifications"
      className="flex flex-col gap-4 p-5 bg-white border border-[#E2E8F0] rounded-xl shadow-xs"
    >
      <div className="border-b border-[#E2E8F0] pb-2">
        <h2 className="font-serif text-xl font-bold text-[#0F172A]">
          Technical Product Specifications
        </h2>
        <p className="text-xs text-[#64748B]">
          Authentic craftsmanship specifications, dimensions and material composition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section, idx) => (
          <div
            key={idx}
            className="border border-[#E2E8F0] rounded-lg p-3.5 bg-[#FAF8F5]"
            data-testid={`spec-section-${idx}`}
          >
            <h3 className="font-semibold text-xs text-[#B45309] uppercase tracking-wider mb-2.5">
              {section.title}
            </h3>
            <dl className="space-y-1.5 text-xs">
              {section.attributes.map((attr, aIdx) => (
                <div key={aIdx} className="flex justify-between items-baseline gap-2">
                  <dt className="text-[#64748B]">{attr.name}:</dt>
                  <dd className="font-medium text-[#0F172A] text-right font-mono">
                    {attr.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {/* Neutral Craftsmanship & Quality Standards Note (Mandatory Safeguard) */}
      <div
        data-testid="craftsmanship-standards-note"
        className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E2E8F0] text-xs text-[#475569] leading-relaxed"
      >
        <h4 className="font-semibold text-[#0F172A] mb-1 flex items-center gap-1.5">
          <span>✨</span> Jawed Jewellers Craftsmanship & Design Philosophy
        </h4>
        <p>
          Every piece in our catalogue reflects timeless artistry, hand-finished contours, and exacting precious metal standards. Explore our collections for personal showroom consultations and pieces crafted for every milestone.
        </p>
        <p className="text-[10px] text-[#64748B] mt-1.5 italic">
          Demonstration Notice: Independent educational description and fictional atelier markings. Does not constitute an official Bureau of Indian Standards (BIS) hallmarking certificate, government assay stamp, live gemological laboratory report, insurance policy, or commercial warranty.
        </p>
      </div>
    </section>
  );
};
