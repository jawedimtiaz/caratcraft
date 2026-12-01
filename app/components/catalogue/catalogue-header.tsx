import * as React from "react";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { CATEGORY_LABELS } from "~/utils/catalogue-filters";
import type { ProductCategory } from "~/types/catalogue";

interface CatalogueHeaderProps {
  category?: ProductCategory;
  totalDesigns: number;
}

export const CatalogueHeader: React.FC<CatalogueHeaderProps> = ({
  category,
  totalDesigns,
}) => {
  const categoryTitle = category ? CATEGORY_LABELS[category] : "All Fine Jewellery";

  return (
    <header className="mb-6 pt-4 pb-2" data-testid="catalogue-header">
      {/* Unified Semantic Breadcrumbs with Schema.org JSON-LD */}
      <Breadcrumbs
        variant="inline"
        testId="catalogue-breadcrumbs"
        className="mb-4"
      />

      {/* Main Title and Design Counter */}
      <div className="flex flex-wrap items-baseline gap-3">
        <h1
          className="font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight"
          data-testid="catalogue-heading"
        >
          {categoryTitle}
        </h1>
        <span
          className="text-sm sm:text-base font-sans font-medium text-[#64748B]"
          data-testid="design-counter"
        >
          ({totalDesigns} {totalDesigns === 1 ? "Design" : "Designs"})
        </span>
      </div>

      <p className="mt-1 text-sm text-[#64748B] max-w-2xl font-sans">
        Discover handcrafted demonstration luxury jewellery by Jawed Jewellers. Meticulously designed with solid gold, precious gemstones, and conflict-free diamonds.
      </p>
    </header>
  );
};
